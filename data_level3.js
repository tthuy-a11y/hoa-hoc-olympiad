/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO — CẤP ĐỘ 3 (LỚP 10–11 CHUYÊN THPT & OLYMPIC KHU VỰC)
   8 Chuyên đề (301..308) × 4 Bài thực chiến = 32 Bài toán hoàn chỉnh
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
      topic: 'Chuyên đề 01: Hình Học Phân Tử VSEPR, Lai Hóa Obitan & Ô Mạng Tinh Thể Lập Phương',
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Tinh thể kim loại là sự lặp lại tịnh tiến tuần hoàn trong không gian 3 chiều của một <i>ô mạng cơ sở</i> (<i>unit cell</i>) nhỏ nhất mang đầy đủ tính đối xứng của toàn mạng. Do đó, khối lượng riêng vĩ mô <code>ρ</code> của cả khối đồng tinh khiết đúng bằng tỉ số giữa khối lượng thực sự nằm gọn bên trong 6 mặt biên của một ô lập phương cạnh <code>a</code> và thể tích hình học <code>a³</code> của ô đó. Công thức lắp ghép máy móc dễ thất bại nếu học sinh không xác định đúng <b>trục tiếp xúc đặc khít nhất</b> (nơi các mặt cầu cứng thực sự chạm nhau) hoặc đổi sai bậc lũy thừa từ picomet/angstrom sang xentimet khi lập phương thể tích.</p>
        <ol>
          <li><b>Mở khóa 1 (Đếm số nguyên tử hiệu dụng Z thuộc riêng một ô mạng FCC):</b> Cắt dọc theo 6 mặt phẳng biên của hình lập phương: mỗi đỉnh là giao điểm của <code>8</code> ô mạng kề nhau nên chỉ để lại <code>1/8</code> quả cầu trong ô; mỗi tâm mặt là vách chung của <code>2</code> ô mạng nên để lại <code>1/2</code> quả cầu ⇒ Tổng cộng <code>Z = 8 × (1/8) + 6 × (1/2) = 4</code> nguyên tử <code>Cu</code> trên một ô cơ sở.</li>
          <li><b>Mở khóa 2 (Định vị phương tiếp xúc cầu cứng trên mặt bên):</b> Trong mạng FCC, quả cầu tâm mặt chèn vào giữa làm 2 đỉnh kề nhau trên cạnh tách xa nhau (<code>a &gt; 2r</code>); hướng tiếp xúc khít duy nhất là đường chéo mặt vuông có độ dài <code>d = a√2</code> đi xuyên qua 1 đường kính quả cầu tâm mặt (<code>2r</code>) và 2 bán kính ở hai đỉnh đối diện (<code>r + r</code>), cho phương trình khóa <code>a√2 = 4r ⇒ a = 2√2 · r</code>.</li>
          <li><b>Mở khóa 3 (Đồng bộ thứ nguyên Å / pm → cm trước khi lập phương):</b> Vì khối lượng riêng yêu cầu đơn vị <code>g/cm³</code>, ta chuyển ngay bán kính <code>r = 128 pm = 1.28 Å = 1.28 × 10⁻⁸ cm</code> ngay từ Bước 1 để khi tính <code>a³</code> ra thẳng đơn vị <code>cm³</code> mà không trượt bậc mũ <code>10⁶</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Thông số ô mạng a ★',
          title: 'Phương pháp chuẩn từ cạnh ô mạng cơ sở FCC và quy đổi thứ nguyên CGS',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Đổi đơn vị chuẩn SI/CGS &amp; Thiết lập mô hình gốc):</b></p>
            <ul>
              <li>Khối lượng mol nguyên tử của đồng: <code>M(Cu) = 64.0 g/mol</code>; hằng số Avogadro: <code>Nₐ = 6.022 × 10²³ mol⁻¹</code>.</li>
              <li>Đổi đơn vị bán kính nguyên tử sang xentimet (qua trung gian mét và Angstrom để kiểm soát bậc mũ): vì <code>1 pm = 10⁻¹² m = 10⁻² Å</code> và <code>1 Å = 10⁻⁸ cm</code> (tức <code>1 pm = 10⁻¹⁰ cm</code>), ta có <code>r = 128 pm = 1.28 Å = 128 × 10⁻¹⁰ cm = 1.28 × 10⁻⁸ cm</code>.</li>
              <li>Mô hình hình học: Ô mạng cơ sở lập phương tâm diện (FCC) là hình lập phương cạnh <code>a</code> (đơn vị <code>cm</code>), thể tích <code>V<sub>ô</sub> = a³</code>, có các tâm nguyên tử <code>Cu</code> đặt tại <code>8</code> đỉnh và <code>6</code> tâm mặt bên.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Đã đồng bộ bán kính <code>r = 1.28 × 10⁻⁸ cm</code> sang hệ đơn vị mục tiêu <code>g – cm</code> của khối lượng riêng <code>g/cm³</code>.</p>

            <p><b>Bước 2 (Áp dụng định luật tịnh tiến tinh thể &amp; Lập hệ thức chữ tường minh):</b></p>
            <p>Xét phần thể tích thuộc riêng một ô mạng cơ sở FCC (mỗi nút đỉnh chia đều cho <code>8</code> ô lập phương hội tụ tại đỉnh đó; mỗi nút tâm mặt chia đôi cho <code>2</code> ô lập phương chung mặt) và xét lát cắt phẳng trên một mặt hình vuông cạnh <code>a</code> nơi 3 quả cầu tiếp xúc liên tiếp dọc đường chéo mặt <code>d = a√2</code>:</p>
            <div class="math-block"><code>Z</code> = 8 × ${frac('1', '8')} + 6 × ${frac('1', '2')} = 1 + 3 = 4 (nguyên tử/ô); &nbsp;&nbsp; <code>a√2 = r + 2r + r = 4r</code> ⇒ <code>a</code> = ${frac('4r', '√2')} = 2√2 · <code>r</code></div>
            <p>Khối lượng của <code>1</code> nguyên tử <code>Cu</code> là <code>m₁ = M ÷ Nₐ</code>, suy ra khối lượng vật chất chứa trong 1 ô cơ sở là <code>m<sub>ô</sub> = Z × (M ÷ Nₐ)</code>. Chia cho thể tích ô cơ sở <code>V<sub>ô</sub> = a³</code>, ta thiết lập được phương trình chữ tổng quát:</p>
            <div class="math-block"><code>ρ</code> = ${frac('m<sub>ô</sub>', 'V<sub>ô</sub>')} = ${frac('Z × M', 'Nₐ × a³')}</div>
            <ul>
              <li><code>Z = 4</code> là số nguyên tử <code>Cu</code> hiệu dụng nằm trọn trong một ô cơ sở FCC (không thứ nguyên).</li>
              <li><code>M = 64.0 g/mol</code> và <code>Nₐ = 6.022 × 10²³ mol⁻¹</code> bảo đảm tỉ số <code>M ÷ Nₐ</code> mang đơn vị chuẩn <code>g</code> trên mỗi nguyên tử.</li>
              <li><code>a³</code> là thể tích một ô mạng cơ sở tính theo <code>cm³</code> khi thay <code>a</code> bằng <code>cm</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Hệ thức định lượng hoàn chỉnh là <code>ρ = (Z × M) ÷ (Nₐ × a³)</code> với <code>Z = 4</code> và <code>a = 2√2 · r</code>.</p>

            <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
            <p>Trước hết, tính tường minh hằng số mạng <code>a</code> và thể tích một ô cơ sở <code>V<sub>ô</sub> = a³</code> từ <code>r = 1.28 × 10⁻⁸ cm</code> (với <code>√2 ≈ 1.4142136</code>):</p>
            <div class="math-block"><code>a</code> = 2 × 1.4142136 × (1.28 × 10⁻⁸ cm) = 3.620387 × 10⁻⁸ cm (tức 362.04 pm = 3.6204 Å)<br/><code>V<sub>ô</sub></code> = <code>a³</code> = (3.620387 × 10⁻⁸ cm)³ = 47.45314 × 10⁻²⁴ cm³ = 4.745314 × 10⁻²³ cm³</div>
            <p>Tiếp theo, tính khối lượng của <code>Z = 4</code> nguyên tử đồng trong ô mạng rồi chia cho <code>V<sub>ô</sub></code>:</p>
            <div class="math-block"><code>ρ</code> = ${frac('4 × 64.0 g/mol', '(6.022 × 10²³ mol⁻¹) × (4.745314 × 10⁻²³ cm³)')} = ${frac('256.0 g', '28.57628 cm³')} = 8.95848 g/cm³ ≈ <b>8.96 g/cm³</b></div>
            <p>✅ <b>Chốt Bước 3:</b> Phép thế số tuần tự không làm tròn sớm cho giá trị chính xác <code>ρ = 8.9585 g/cm³</code>, làm tròn 2 chữ số thập phân được <code>8.96 g/cm³</code>.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra thứ nguyên / Giới hạn vật lí &amp; Kết luận):</b></p>
            <ul>
              <li><b>Kiểm tra thứ nguyên:</b> Tử số có đơn vị <code>(1) × (g · mol⁻¹) = g · mol⁻¹</code>; mẫu số có đơn vị <code>(mol⁻¹) × (cm³)</code> ⇒ rút gọn <code>mol⁻¹</code> còn đúng <code>g/cm³</code>.</li>
              <li><b>Thử ngược lại giả thiết &amp; kiểm tra không chồng lấn:</b> Từ <code>ρ = 8.96 g/cm³</code> suy ngược ra <code>a = ∛[256.0 ÷ (8.96 × 6.022 × 10²³)] = 3.6202 × 10⁻⁸ cm = 362.0 pm</code>, kéo theo <code>r = a√2 ÷ 4 = 128.0 pm</code> (khớp 100% đề gốc). Đồng thời dọc theo cạnh ô mạng: <code>2r = 256.0 pm &lt; a = 362.0 pm</code>, chứng tỏ các quả cầu ở hai đỉnh kề nhau thực sự không chồng lấn lên nhau và giá trị <code>8.96 g/cm³</code> trùng khít sổ tay hóa lý CRC Handbook ở <code>25 °C</code>.</li>
            </ul>
            <p><b>Kết luận:</b> Khối lượng riêng của tinh thể đồng là <code>ρ = 8.96 g/cm³</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Qua độ đặc khít P',
          title: 'Phương pháp bất biến độ đặc khít không gian 74.05% của mạng đóng gói cầu FCC',
          bodyHtml: `
            <p><b>Bước 1 (Chứng minh hằng số độ đặc khít bất biến P<sub>FCC</sub> của mọi mạng lập phương tâm diện):</b> Trong một ô cơ sở cạnh <code>a = 2√2 · r</code> (suy ra <code>a³ = (2√2)³ · r³ = 16√2 · r³</code>), tổng thể tích thực sự bị chiếm bởi <code>Z = 4</code> quả cầu cứng bán kính <code>r</code> chia cho thể tích ô mạng là một hằng số hình học thuần túy không phụ thuộc vào bản chất kim loại:</p>
            <div class="math-block"><code>P<sub>FCC</sub></code> = ${frac('Z × (4/3)πr³', 'a³')} = ${frac('4 × (4/3)πr³', '16√2 · r³')} = ${frac('16π', '48√2')} = ${frac('π', '3√2')} = ${frac('π√2', '6')} ≈ 0.740480 (tức 74.05%)</div>

            <p><b>Bước 2 (Tính khối lượng riêng riêng lẻ của 1 quả cầu nguyên tử Cu rồi nhân hệ số lấp đầy):</b> Khối lượng của riêng 1 nguyên tử đồng là <code>m₁ = 64.0 ÷ (6.022 × 10²³) = 1.062770 × 10⁻²² g</code>, chiếm thể tích hình cầu riêng <code>V₁ = (4/3)πr³ = (4/3) × 3.14159265 × (1.28 × 10⁻⁸ cm)³ = 8.784529 × 10⁻²⁴ cm³</code>. Tỉ số khối lượng riêng "đặc" bên trong một quả cầu nhân với phần trăm không gian được lấp đầy cho ngay khối lượng riêng tinh thể:</p>
            <div class="math-block"><code>ρ<sub>cầu</sub></code> = ${frac('m₁', 'V₁')} = ${frac('1.062770 × 10⁻²² g', '8.784529 × 10⁻²⁴ cm³')} = 12.09820 g/cm³ ⇒ <code>ρ</code> = <code>ρ<sub>cầu</sub> × P<sub>FCC</sub></code> = 12.09820 × 0.740480 = <b>8.96 g/cm³</b></div>

            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Nếu khử <code>π</code> giữa <code>V₁</code> và <code>P<sub>FCC</sub></code>, hai cách rút gọn về cùng biểu thức đóng duy nhất <code>ρ = M ÷ (4√2 · Nₐ · r³)</code>. Trong phòng thi Olympiad có bấm giờ (USNCO, Olympic 30/4), <b>Cách 2 cực kỳ lợi hại</b> khi đề bài so sánh chuyển pha đa hình giữa mạng <b>FCC</b> và mạng <b>lục phương đặc khít (HCP)</b> (ví dụ <code>Co</code>, <code>Ti</code>): vì cả FCC lẫn HCP đều có cùng số phối trí <code>12</code> và cùng độ đặc khít cực đại Kepler <code>P = π√2 ÷ 6 ≈ 74.05%</code>, học sinh tính được ngay khối lượng riêng mạng HCP mà không cần dựng hình lăng trụ lục giác tính chiều cao <code>c = a√(8/3)</code>!</p>
          `
        },
        {
          tab: 'Cách 3: Rút gọn đại số trực tiếp',
          title: 'Khử trung gian làm tròn bằng biểu thức giải tích đóng theo bán kính cầu cứng r',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập biểu thức giải tích đóng bất biến theo r cho mạng lập phương tâm diện FCC):</b> Thay vì tính số trị trung gian của cạnh ô mạng <code>a</code> rồi lập phương (dễ tích lũy sai số làm tròn bậc ba <code>Δρ/ρ ≈ 3·Δa/a</code>), ta thế trực tiếp hệ thức hình học <code>a = 2√2 · r ⇒ a³ = (2√2)³ · r³ = 16√2 · r³</code> cùng số đơn vị cấu trúc <code>Z = 4</code> vào phương trình khối lượng riêng tinh thể để triệt tiêu trước các thừa số nguyên:</p>
            <div class="math-block"><code>ρ</code> = ${frac('Z × M', 'Nₐ × a³')} = ${frac('4 × M', 'Nₐ × (16√2 · r³)')} = ${frac('M', '4√2 · Nₐ · r³')}</div>

            <p><b>Bước 2 (Thay số định lượng một bước duy nhất không qua trung gian làm tròn):</b> Quy đổi bán kính nguyên tử về hệ CGS chuẩn <code>r = 128 pm = 1.28 × 10⁻⁸ cm</code> (suy ra <code>r³ = 2.097152 × 10⁻²⁴ cm³</code>) và thế đồng thời <code>M = 64.0 g/mol</code>, <code>Nₐ = 6.022 × 10²³ mol⁻¹</code> vào phân thức giải tích đóng:</p>
            <div class="math-block"><code>ρ</code> = ${frac('64.0 g/mol', '4√2 × (6.022 × 10²³ mol⁻¹) × (1.28 × 10⁻⁸ cm)³')} = ${frac('64.0 g', '7.144070 cm³')} = 8.95848 g/cm³ ≈ <b>8.96 g/cm³</b></div>

            <p><b>Bước 3 (Đối chiếu với Cách 1–2 &amp; Khi nào nên ưu tiên Cách 3 trong phòng thi IChO / USNCO / HSGQG):</b> Ba phương pháp hoàn toàn đồng nhất về mặt đại số (Cách 2 khử <code>π</code> giữa <code>V₁ = (4/3)πr³</code> và <code>P<sub>FCC</sub> = π√2/6</code> cũng hội tụ về đúng <code>M ÷ (4√2 · Nₐ · r³)</code>). Tuy nhiên về mặt giải tích sai số, nếu ở Cách 1 thí sinh làm tròn sớm <code>a ≈ 3.62 × 10⁻⁸ cm</code> rồi mới bấm <code>a³</code> thì kết quả vọt lên <code>8.97 g/cm³</code> (lệch <code>0.01 g/cm³</code> do khuếch đại sai số bậc 3). Do đó trong phòng thi IChO / USNCO / HSGQG, <b>Cách 3 (rút gọn chữ hoàn toàn trước khi bấm máy một dòng duy nhất)</b> là chuẩn mực vàng để triệt tiêu sai số cắt cụt và lập nhanh họ công thức tổng quát <code>ρ<sub>FCC</sub> = M/(4√2 Nₐr³)</code>, <code>ρ<sub>BCC</sub> = 3√3 M/(16 Nₐr³)</code>, <code>ρ<sub>SC</sub> = M/(8 Nₐr³)</code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Khối lượng riêng của tinh thể đồng FCC là <code>ρ = 8.96 g/cm³</code>.',
      answerCalcHtml: '<code>Z = 8×(1/8) + 6×(1/2) = 4</code>; <code>r = 128 pm = 1.28 × 10⁻⁸ cm</code> ⇒ <code>a = 2√2 · r = 3.6204 × 10⁻⁸ cm</code> ⇒ <code>ρ = (4 × 64.0) ÷ [6.022 × 10²³ × (3.6204 × 10⁻⁸)³] = 8.9585 ≈ 8.96 g/cm³</code>.',
      answerVerifyHtml: 'Kiểm chứng ngược bán kính từ <code>ρ = 8.96 g/cm³</code>: <code>a = ∛[256.0 ÷ (8.96 × 6.022 × 10²³)] = 3.6202 × 10⁻⁸ cm = 362.0 pm ⇒ r = a√2 ÷ 4 = 128.0 pm</code> (khớp 100% dữ kiện gốc và trùng khít khối lượng riêng chuẩn của đồng tinh khiết ở 25 °C).',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp trong đề Olympic 30/4 &amp; USNCO</div>
        <ul>
          <li><b>Bẫy 1 (Nhầm trục tiếp xúc sang cạnh ô mạng <code>a = 2r</code> hoặc đường chéo chính <code>a√3 = 4r</code>):</b> Hệ thức <code>a = 2r</code> chỉ đúng cho mạng lập phương đơn giản (SC, <code>Z = 1</code>, nếu áp nhầm với <code>Z = 4</code> sẽ dẫn tới đáp số sai <code>25.34 g/cm³</code>), còn <code>a√3 = 4r</code> chỉ đúng cho mạng lập phương tâm khối (BCC, <code>Z = 2</code>, nếu áp nhầm công thức <code>a = 4r/√3</code> cho <code>Z = 4</code> sẽ dẫn tới đáp số sai <code>16.46 g/cm³</code>, hoặc kèm <code>Z = 2</code> ra <code>8.23 g/cm³</code>). Với FCC bắt buộc dùng đường chéo mặt <code>a√2 = 4r</code>.</li>
          <li><b>Bẫy 2 (Đổi nhầm bậc lũy thừa đơn vị <code>pm → cm</code>):</b> Vì <code>1 m = 100 cm = 10² cm</code> và <code>1 pm = 10⁻¹² m</code> nên <code>1 pm = 10⁻¹⁰ cm</code> (tương đương <code>128 pm = 1.28 Å = 1.28 × 10⁻⁸ cm</code>). Học sinh đổi nhầm <code>1 pm = 10⁻¹² cm</code> sẽ làm <code>a³</code> hụt đi <code>(10⁻²)³ = 10⁻⁶</code> lần, dẫn tới đáp số sai lệch khổng lồ <code>8.96 × 10⁶ g/cm³</code>!</li>
          <li><b>Bẫy 3 (Quên chia phần đóng góp biên nên đếm tổng số nút <code>Z = 8 + 6 = 14</code>):</b> Đếm cả nguyên quả cầu ở đỉnh và mặt thay vì phần thể tích cắt bên trong ô mạng sẽ làm kết quả vọt sai lên <code>(14/4) × 8.96 = 31.36 g/cm³</code>.</li>
        </ul>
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
          <p><b>Giải nghĩa bản chất từ gốc:</b> Khác với các nguyên tố chu kỳ 2 (<code>C, N, O, F</code>) bị khóa chặt bởi quy tắc bát tử tối đa 8 electron, nguyên tử Xenon thuộc chu kỳ 5 (cấu hình vỏ ngoài <code>5s²5p⁶</code>, lớp vỏ lớn và năng lượng ion hóa thấp) dễ dàng mở rộng vỏ hóa trị khi liên kết với các phối tử có độ âm điện cực lớn như <code>F</code> và <code>O</code>. Trong mô hình <b>VSEPR</b> (Gillespie–Nyholm) dạng <code>AXₙEₘ</code>, hình học thực của phân tử được quyết định bởi tổng số miền không gian electron <code>SN = n + m</code>, nhưng để đếm đúng số cặp tự do <code>m = E</code> trên nguyên tử trung tâm <code>A</code>, ta phải phân biệt rạch ròi giữa <b>số miền không gian VSEPR</b> (một nối đôi tính là 1 miền) và <b>số electron hóa trị thực tế mà Xe đã bỏ ra góp chung</b> (một nối đôi tiêu tốn 2 electron của <code>Xe</code>)!</p>
          <ol>
            <li><b>Mở khóa 1 (Kiểm toán quỹ 8 electron hóa trị của Xe với liên kết đơn Xe–F):</b> Mỗi nguyên tử <code>F</code> có <code>7</code> electron hóa trị nên chỉ cần góp chung <code>1</code> electron với <code>Xe</code> để đạt bát tử bền ⇒ <code>XeF₂</code> tiêu tốn <code>2 e</code> của <code>Xe</code> (còn dư <code>6 e = 3</code> cặp tự do), và <code>XeF₄</code> tiêu tốn <code>4 e</code> của <code>Xe</code> (còn dư <code>4 e = 2</code> cặp tự do).</li>
            <li><b>Mở khóa 2 (Kiểm toán liên kết đôi Xe:O tối thiểu hóa điện tích hình thức):</b> Mỗi nguyên tử <code>O</code> có <code>6</code> electron hóa trị nên cần tạo liên kết đôi 4 electron dùng chung với <code>Xe</code> (tiêu tốn <code>2 e</code> của <code>Xe</code> cho mỗi nguyên tử <code>O</code> để điện tích hình thức trên cả <code>Xe</code> lẫn <code>O</code> đều bằng <code>0</code>) ⇒ <code>XeO₃</code> tiêu tốn <code>3 × 2 = 6 e</code> của <code>Xe</code>, còn dư <code>2 e = 1</code> cặp tự do.</li>
            <li><b>Mở khóa 3 (Mã hóa và kiểm tra hình học lập thể 3D):</b> Đối chiếu <code>E₁ = 3</code> (<code>AX₂E₃</code> thẳng), <code>E₂ = 2</code> (<code>AX₄E₂</code> vuông phẳng), <code>E₃ = 1</code> (<code>AX₃E₁</code> chóp tam giác) trước khi thay vào <code>S = 100·E₁ + 10·E₂ + E₃</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Quy ước hóa trị Lewis &amp; Thiết lập mô hình VSEPR AXₙEₘ):</b></p>
          <ul>
            <li>Nguyên tử trung tâm Xenon (<code>Xe</code>, nhóm VIIIA/18) sở hữu tổng số electron hóa trị ban đầu là <code>V<sub>Xe</sub> = 8</code> electron và tất cả các phân tử <code>XeF₂, XeF₄, XeO₃</code> đều trung hòa điện (tổng điện tích <code>q = 0</code>).</li>
            <li>Phối tử Flo (<code>F</code>, nhóm VIIA/17, <code>7</code> electron hóa trị): luôn tạo <code>1</code> liên kết đơn cộng hóa trị <code>Xe–F</code>, tức lấy đúng <code>b<sub>F</sub> = 1</code> electron từ quỹ hóa trị của <code>Xe</code>.</li>
            <li>Phối tử Oxy (<code>O</code>, nhóm VIA/16, <code>6</code> electron hóa trị): tạo liên kết đôi bốn electron dùng chung <code>Xe:O</code> (gồm <code>1σ + 1π</code>) để triệt tiêu điện tích hình thức, tức lấy đúng <code>b<sub>O</sub> = 2</code> electron từ quỹ hóa trị của <code>Xe</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Quỹ gốc trên nguyên tử trung tâm là <code>V<sub>Xe</sub> = 8 e</code>; mỗi phối tử <code>–F</code> trừ đi <code>1 e</code>, mỗi phối tử <code>=O</code> trừ đi <code>2 e</code>.</p>

          <p><b>Bước 2 (Áp dụng bảo toàn electron hóa trị trên nguyên tử trung tâm &amp; Lập hệ thức chữ tường minh):</b></p>
          <p>Đối với một phân tử cộng hóa trị trung hòa dạng <code>AXₙ</code> mà nguyên tử trung tâm <code>A</code> có <code>V<sub>A</sub></code> electron hóa trị và liên kết với <code>n</code> phối tử biên (phối tử thứ <code>i</code> cần <code>bᵢ</code> electron từ <code>A</code> để hoàn thành vỏ 8 electron của riêng phối tử đó), số electron không liên kết còn lại trên <code>A</code> phải là số chẵn và chia thành <code>E</code> cặp electron tự do (<i>lone pairs</i>):</p>
          <div class="math-block"><code>E</code> = ${frac('V<sub>A</sub> − ∑(nᵢ × bᵢ)', '2')} = ${frac('8 − N<sub>e,liên kết của Xe</sub>', '2')}; &nbsp;&nbsp; <code>SN = n + E</code></div>
          <ul>
            <li><code>n</code> là tổng số nguyên tử phối tử gắn trực tiếp vào <code>Xe</code> (cũng chính là số miền liên kết <code>σ</code> vì liên kết <code>π</code> đi kèm cùng trục với liên kết <code>σ</code> nên không tạo miền VSEPR mới).</li>
            <li><code>E</code> là số cặp electron không liên kết định xứ riêng trên <code>Xe</code> (mỗi cặp gồm <code>2</code> electron đối spin).</li>
            <li><code>SN = n + E</code> là chỉ số lập thể (<i>steric number</i>) quyết định dạng đa diện sắp xếp các miền electron.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Công thức định lượng cho <code>Xe</code> trung hòa là <code>E = (8 − n<sub>F</sub> − 2·n<sub>O</sub>) ÷ 2</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số cho từng phân tử):</b></p>
          <p>Áp dụng tuần tự biểu thức vừa chứng minh cho ba phân tử <code>XeF₂</code> (<code>n<sub>F</sub> = 2, n<sub>O</sub> = 0</code>), <code>XeF₄</code> (<code>n<sub>F</sub> = 4, n<sub>O</sub> = 0</code>) và <code>XeO₃</code> (<code>n<sub>F</sub> = 0, n<sub>O</sub> = 3</code>):</p>
          <div class="math-block">• Với <code>XeF₂</code>: &nbsp; <code>E₁</code> = ${frac('8 − 2 × 1', '2')} = ${frac('6', '2')} = 3 &nbsp; (kiểu <code>AX₂E₃</code>, <code>SN = 5</code>, lưỡng tháp tam giác → phân tử thẳng <code>180°</code>)<br/>• Với <code>XeF₄</code>: &nbsp; <code>E₂</code> = ${frac('8 − 4 × 1', '2')} = ${frac('4', '2')} = 2 &nbsp; (kiểu <code>AX₄E₂</code>, <code>SN = 6</code>, bát diện → phân tử vuông phẳng <code>90°</code>)<br/>• Với <code>XeO₃</code>: &nbsp; <code>E₃</code> = ${frac('8 − 3 × 2', '2')} = ${frac('2', '2')} = 1 &nbsp; (kiểu <code>AX₃E₁</code>, <code>SN = 4</code>, tứ diện → phân tử chóp tam giác <code>≈ 103°</code>)</div>
          <p>Thay bộ ba giá trị <code>(E₁, E₂, E₃) = (3, 2, 1)</code> vào biểu thức mã cấu trúc <code>S</code>:</p>
          <div class="math-block"><code>S</code> = 100 · <code>E₁</code> + 10 · <code>E₂</code> + <code>E₃</code> = 100 × 3 + 10 × 2 + 1 = 300 + 20 + 1 = <b>321</b></div>
          <p>✅ <b>Chốt Bước 3:</b> Ba số cặp tự do lần lượt là <code>E₁ = 3, E₂ = 2, E₃ = 1</code>, ghép thành mã cấu trúc <code>S = 321</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra điện tích hình thức / Thực nghiệm lưỡng cực &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra điện tích hình thức (Formal Charge):</b> <code>FC(Xe) = V<sub>Xe</sub> − 2·E − N<sub>liên kết cộng hóa trị</sub></code>. Kiểm tra: ở <code>XeF₂</code> có <code>FC = 8 − 2(3) − 2 = 0</code>; ở <code>XeF₄</code> có <code>FC = 8 − 2(2) − 4 = 0</code>; ở <code>XeO₃</code> có <code>FC = 8 − 2(1) − 6 = 0</code> (đạt cấu trúc cộng hưởng bền tối ưu).</li>
            <li><b>Kiểm chứng thực nghiệm phổ hồng ngoại &amp; mô-men lưỡng cực:</b> Thực nghiệm đo mô-men lưỡng cực cho <code>μ(XeF₂) = 0 D</code> (3 cặp tự do đối xứng 120° ở mặt xích đạo), <code>μ(XeF₄) = 0 D</code> (2 cặp tự do ở vị trí <i>trans</i> đối đỉnh bát diện triệt tiêu nhau), còn <code>μ(XeO₃) &gt; 0</code> rất lớn do <code>E₃ = 1</code> cặp tự do ở đỉnh chóp không bị triệt tiêu — hoàn toàn khớp với <code>(3, 2, 1)</code>.</li>
          </ul>
          <p><b>Kết luận:</b> Giá trị biểu thức mã cấu trúc là <code>S = 321</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Thiết lập quy tắc kiểm toán tổng electron hóa trị toàn phân tử):</b> Thay vì tách riêng electron của nguyên tử trung tâm, phương pháp Lewis tổng quát của chương trình USNCO tính tổng toàn bộ electron hóa trị <code>∑V</code> của mọi nguyên tử trong phân tử, sau đó cấp phát đủ <code>8</code> electron (bát tử đầy đủ, gồm cả cặp liên kết và cặp tự do biên) cho mỗi một phối tử biên (<code>F</code> hoặc <code>O</code>). Toàn bộ phần electron dôi dư còn lại bắt buộc phải nằm dưới dạng các cặp electron tự do <code>E</code> trên nguyên tử trung tâm <code>Xe</code>:</p>
          <div class="math-block"><code>E</code> = ${frac('∑V<sub>toàn phân tử</sub> − 8 × n<sub>phối tử biên</sub>', '2')}</div>

          <p><b>Bước 2 (Áp dụng đồng loạt công thức tổng electron cho XeF₂, XeF₄ và XeO₃):</b> Biết <code>V(Xe) = 8</code>, <code>V(F) = 7</code>, <code>V(O) = 6</code>:</p>
          <div class="math-block">• <code>XeF₂</code> (2 phối tử): <code>∑V = 8 + 2(7) = 22 e</code> ⇒ <code>E₁</code> = ${frac('22 − 8 × 2', '2')} = ${frac('6', '2')} = 3<br/>• <code>XeF₄</code> (4 phối tử): <code>∑V = 8 + 4(7) = 36 e</code> ⇒ <code>E₂</code> = ${frac('36 − 8 × 4', '2')} = ${frac('4', '2')} = 2<br/>• <code>XeO₃</code> (3 phối tử): <code>∑V = 8 + 3(6) = 26 e</code> ⇒ <code>E₃</code> = ${frac('26 − 8 × 3', '2')} = ${frac('2', '2')} = 1 ⇒ <code>S</code> = <b>321</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Điểm xuất sắc tuyệt đối của <b>Cách 2</b> là bạn <b>không cần bận tâm liên kết giữa nguyên tử trung tâm và phối tử là liên kết đơn, liên kết đôi hay liên kết cho – nhận</b> (vì dù <code>Xe–O</code> viết dưới dạng liên kết đôi <code>Xe=O</code> với 2 cặp tự do trên <code>O</code> hay liên kết đơn phân cực <code>Xe⁺–O⁻</code> với 3 cặp tự do trên <code>O</code>, tổng electron quanh mỗi phối tử <code>O</code> bao gồm cả liên kết vẫn luôn là <code>8</code>!). Đặc biệt trong các câu hỏi ion đa nguyên tử phức tạp của USNCO/UKChO như <code>ICl₄⁻</code>, <code>XeF₅⁻</code>, <code>IO₂F₂⁻</code> hay <code>SOF₄</code>, chỉ cần cộng/trừ thêm điện tích ion vào <code>∑V</code> rồi trừ <code>8·n</code> là ra đáp số trong 10 giây không bao giờ nhầm!</p>
        `,
        finalAnswerHtml: '<code>E₁ = 3, E₂ = 2, E₃ = 1</code> ⇒ Mã cấu trúc <code>S = 321</code>.',
        answerCalcHtml: '<code>E₁(XeF₂) = (8 − 2×1) ÷ 2 = 3</code>; <code>E₂(XeF₄) = (8 − 4×1) ÷ 2 = 2</code>; <code>E₃(XeO₃) = (8 − 3×2) ÷ 2 = 1</code> ⇒ <code>S = 100×3 + 10×2 + 1 = 321</code>.',
        answerVerifyHtml: 'Kiểm chứng độc lập bằng phương pháp tổng electron toàn phân tử: <code>E₁ = (22 − 16)/2 = 3</code>; <code>E₂ = (36 − 32)/2 = 2</code>; <code>E₃ = (26 − 24)/2 = 1</code> (cả hai phương pháp đều cho điện tích hình thức trên Xe bằng 0 và <code>S = 321</code>).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Phân tích các bẫy VSEPR thường gặp trong đề USNCO &amp; UKChO</div>
          <ul>
            <li><b>Bẫy 1 (Đếm nhầm nối đôi <code>Xe:O</code> chỉ tiêu tốn 1 electron của <code>Xe</code> giống nối đơn):</b> Trong VSEPR, một liên kết đôi <code>Xe:O</code> (<code>1σ + 1π</code>) chỉ được tính là <b>1 miền không gian</b> khi xác định lai hóa <code>SN = 3 + 1 = 4</code> (<code>sp³</code>), nhưng về số lượng electron thì mỗi nguyên tử <code>O</code> đã lấy <b>2 electron</b> của <code>Xe</code>! Học sinh trừ nhầm <code>(8 − 3×1)/2</code> sẽ ra số bán nguyên vô nghĩa <code>2.5</code> hoặc làm tròn sai thành <code>E₃ = 2</code> (dẫn tới đáp số sai <code>322</code>).</li>
            <li><b>Bẫy 2 (Cộng gộp cả các cặp electron tự do nằm trên các nguyên tử biên <code>F</code> và <code>O</code>):</b> Đề bài hỏi rõ số cặp không liên kết <i>định xứ riêng trên nguyên tử trung tâm <code>Xe</code></i>. Nếu cộng nhầm thêm <code>3</code> cặp tự do trên mỗi nguyên tử <code>F</code> (<code>2×3 = 6</code> ở <code>XeF₂</code>) và <code>2</code> cặp tự do trên mỗi nguyên tử <code>O</code> sẽ phá hỏng hoàn toàn mô hình <code>AXₙEₘ</code>.</li>
            <li><b>Bẫy 3 (Áp máy móc quy tắc bát tử 8 electron cho <code>Xe</code>):</b> Nếu tưởng <code>Xe</code> chỉ có tối đa 4 cặp electron quanh mình (<code>SN ≤ 4</code>) sẽ kết luận sai <code>XeF₂</code> có <code>E₁ = 2</code> và <code>XeF₄</code> có <code>E₂ = 0</code> (dẫn tới đáp số sai <code>201</code>).</li>
          </ul>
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
          <p><b>Giải nghĩa bản chất từ gốc:</b> Trong mạng lập phương tâm khối (<b>BCC</b>, số phối trí <code>CN = 8</code>), nguyên tử nằm chính giữa tâm khối lập phương đóng vai trò như một "trụ chống 3 chiều" đẩy nhẹ 8 nguyên tử ở 8 đỉnh ra xa nhau. Hệ quả vật lý cực kỳ quan trọng là hai nguyên tử nằm trên cùng một cạnh hình lập phương <b>không chạm tới nhau</b> (<code>a &gt; 2r</code>), và hai nguyên tử trên đường chéo mặt cũng <b>không chạm nhau</b> (vì mặt bên BCC không có nguyên tử tâm mặt!). Nếu học sinh nhầm công thức <code>a = 2r</code> hay <code>a√2 = 4r</code> của mạng khác vào đây sẽ tính sai hoàn toàn kích thước nguyên tử sắt.</p>
          <ol>
            <li><b>Mở khóa 1 (Dựng lát cắt chéo 3D chứa trục tiếp xúc thật sự):</b> Cắt hình lập phương cạnh <code>a</code> bằng mặt phẳng chéo đi qua hai cạnh đứng đối diện: ta thu được một hình chữ nhật có chiều cao bằng cạnh đứng <code>a</code> và chiều rộng bằng đường chéo mặt đáy <code>d<sub>đáy</sub> = a√2</code>.</li>
            <li><b>Mở khóa 2 (Định lý Pythagore không gian tính đường chéo chính D):</b> Đường chéo của hình chữ nhật lát cắt nói trên chính là đường chéo chính xuyên tâm khối lập phương: <code>D = √[a² + (a√2)²] = √(3a²) = a√3</code>.</li>
            <li><b>Mở khóa 3 (Khớp chuỗi cầu cứng tiếp xúc dọc đường chéo chính):</b> Dọc theo đoạn <code>D</code> có tâm đỉnh đầu (đóng góp <code>r</code>) chạm mặt cầu tâm khối (đóng góp trọn đường kính <code>2r</code>) rồi chạm tiếp tâm đỉnh đối diện (đóng góp <code>r</code>) ⇒ <code>4r = a√3 ⇒ r = (a√3) ÷ 4</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra sự tương thích đơn vị pm / Å &amp; Thiết lập mô hình BCC):</b></p>
          <ul>
            <li>Dạng thù hình khảo sát: Sắt nhiệt độ thường <code>α-Fe</code>, kiểu mạng lập phương tâm khối (<b>BCC</b>, <code>Z = 8 × (1/8) + 1 = 2</code> nguyên tử/ô mạng, số phối trí <code>CN = 8</code>).</li>
            <li>Hằng số mạng thực nghiệm từ nhiễu xạ tia X: <code>a = 286.6 pm</code> (tương đương <code>a = 2.866 Å = 2.866 × 10⁻⁸ cm</code> vì <code>1 Å = 100 pm = 10⁻¹⁰ m</code>).</li>
            <li>Vì đại lượng cần tìm là bán kính nguyên tử <code>r</code> cũng yêu cầu đơn vị <code>pm</code> và hệ thức hình học thuần nhất bậc 1 theo độ dài, ta giữ nguyên đơn vị <code>pm</code> xuyên suốt phép tính để tránh mọi sai số chuyển đổi trung gian.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Giữ đồng nhất đơn vị <code>pm</code> cho cả <code>a = 286.6 pm</code> và bán kính mục tiêu <code>r (pm)</code> trên ô lập phương BCC.</p>

          <p><b>Bước 2 (Áp dụng hình học Euclid 3 chiều &amp; Lập phương trình tiếp xúc cầu cứng tường minh):</b></p>
          <p>Xét hình lập phương <code>ABCD.A'B'C'D'</code> cạnh <code>a</code> có tâm khối <code>I</code>. Trong tam giác vuông phẳng <code>ABC</code> tại mặt đáy (vuông tại <code>B</code>, hai cạnh góc vuông <code>AB = BC = a</code>), đường chéo mặt đáy là <code>AC = √(a² + a²) = a√2</code>. Tiếp tục xét tam giác vuông không gian <code>ACC'</code> (vuông tại <code>C</code> vì cạnh đứng <code>CC' = a</code> vuông góc với mặt đáy), đường chéo chính <code>AC' = D</code> đi xuyên qua tâm khối <code>I</code> thỏa mãn:</p>
          <div class="math-block"><code>D</code> = <code>AC'</code> = √(<code>AC² + CC'²</code>) = √(<code>(a√2)² + a²</code>) = √(<code>2a² + a²</code>) = <code>a√3</code></div>
          <p>Theo điều kiện tiếp xúc cầu cứng của mạng BCC, quả cầu tâm <code>I</code> chạm trực tiếp cả quả cầu tâm <code>A</code> lẫn quả cầu tâm <code>C'</code> trên cùng đường thẳng <code>AC'</code>, do đó tổng các đoạn bán kính dọc theo <code>AC'</code> bằng:</p>
          <div class="math-block"><code>D = AI + IC' = (r + r) + (r + r) = 4r</code> &nbsp; ⇔ &nbsp; <code>4r = a√3</code> &nbsp; ⇒ &nbsp; <code>r</code> = ${frac('a√3', '4')}</div>
          <ul>
            <li><code>D = a√3</code> là khoảng cách giữa hai đỉnh đối diện xa nhất qua tâm khối của ô lập phương cạnh <code>a</code>.</li>
            <li><code>2r = AI = a√3 ÷ 2</code> chính là khoảng cách gần nhất giữa hai tâm nguyên tử sắt lân cận trong tinh thể <code>α-Fe</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Biểu thức chữ chính xác xác định bán kính nguyên tử mạng BCC là <code>r = (a√3) ÷ 4</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
          <p>Thay giá trị <code>a = 286.6 pm</code> và hằng số vô tỉ <code>√3 ≈ 1.7320508</code> vào công thức vừa chứng minh:</p>
          <div class="math-block"><code>D = a√3</code> = 286.6 pm × 1.7320508 = 496.40576 pm</div>
          <p>Chia độ dài đường chéo chính <code>D</code> cho <code>4</code> để thu được bán kính hiệu dụng <code>r</code>:</p>
          <div class="math-block"><code>r</code> = ${frac('496.40576 pm', '4')} = 124.10144 pm ≈ <b>124.1 pm</b> (tức 1.241 Å)</div>
          <p>✅ <b>Chốt Bước 3:</b> Bán kính nguyên tử hiệu dụng của sắt trong mạng <code>α-Fe</code> là <code>r = 124.1 pm</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra điều kiện hình học không chồng lấn &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra điều kiện không chồng lấn trên cạnh và mặt bên:</b> Đường kính một quả cầu sắt là <code>2r = 2 × 124.1 = 248.2 pm</code>. Ta thấy <code>2r = 248.2 pm &lt; a = 286.6 pm</code> (khe hở giữa hai quả cầu dọc theo cạnh là <code>286.6 − 248.2 = 38.4 pm &gt; 0</code>) và <code>2r = 248.2 pm &lt; a√2 = 405.3 pm</code>, chứng tỏ các quả cầu đỉnh hoàn toàn không lấn vào nhau.</li>
            <li><b>Kiểm chứng chéo khối lượng riêng thực nghiệm của sắt:</b> Với <code>a = 2.866 × 10⁻⁸ cm</code>, <code>Z = 2</code> và <code>M(Fe) = 55.85 g/mol</code>, khối lượng riêng tính ra là <code>ρ = (2 × 55.85) ÷ [6.022 × 10²³ × (2.866 × 10⁻⁸)³] = 7.874 g/cm³</code> — trùng khớp 100% với khối lượng riêng chuẩn của sắt nguyên chất ngoài thực tế!</li>
          </ul>
          <p><b>Kết luận:</b> Bán kính nguyên tử sắt trong tinh thể <code>α-Fe</code> là <code>r = 124.1 pm</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Gán hệ trục tọa độ vuông góc Descartes 3 chiều lên ô mạng tinh thể):</b> Đặt gốc tọa độ <code>O(0, 0, 0)</code> tại tâm của một nguyên tử sắt ở đỉnh góc dưới ô lập phương, ba tia <code>Ox, Oy, Oz</code> trùng với ba cạnh vuông góc của ô lập phương cạnh <code>a</code>. Khi đó tám đỉnh có tọa độ thuộc tập <code>{0, a}³</code>, còn nguyên tử sắt nằm chính giữa tâm khối có tọa độ phân số tinh thể học <code>(½, ½, ½)</code>, ứng với tọa độ thực <code>I(a/2, a/2, a/2)</code>.</p>

          <p><b>Bước 2 (Áp dụng công thức khoảng cách Euclid 3 chiều giữa hai tâm tiếp xúc gần nhất O và I):</b> Hai mặt cầu cứng bằng nhau bán kính <code>r</code> đặt tại <code>O</code> và <code>I</code> tiếp xúc ngoài với nhau nên khoảng cách giữa hai tâm đúng bằng <code>OI = r + r = 2r</code>:</p>
          <div class="math-block"><code>2r = OI</code> = √[<code>(a/2 − 0)² + (a/2 − 0)² + (a/2 − 0)²</code>] = √(3 × ${frac('a²', '4')}) = ${frac('a√3', '2')}<br/>⇒ <code>r</code> = ${frac('a√3', '4')} = ${frac('286.6 × 1.7320508', '4')} = 124.101 pm ≈ <b>124.1 pm</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cách 1 trực quan bằng lát cắt hình học sơ cấp, trong khi <b>Cách 2 (Phương pháp tọa độ phân số tinh thể học)</b> là công cụ giải tích mạnh nhất của đấu trường UKChO / IChO: không cần vẽ hay tưởng tượng lát cắt chéo 3D phức tạp, chỉ cần đọc tọa độ nút mạng (ví dụ đỉnh <code>(0,0,0)</code>, tâm khối <code>(½,½,½)</code>, tâm mặt <code>(½,½,0)</code>, hốc tứ diện <code>(¼,¼,¼)</code>) và lấy căn bậc hai tổng bình phương hiệu tọa độ là tìm được mọi khoảng cách liên kết và bán kính hốc kẽ trong vài giây mà không bao giờ sợ nhầm <code>√2</code> với <code>√3</code>!</p>
        `,
        finalAnswerHtml: 'Bán kính nguyên tử sắt trong mạng BCC là <code>r = 124.1 pm</code>.',
        answerCalcHtml: '<code>D = a√3 = 286.6 × 1.73205 = 496.406 pm</code>; tiếp xúc tâm khối <code>4r = D ⇒ r = 496.406 ÷ 4 = 124.101 pm ≈ 124.1 pm</code>.',
        answerVerifyHtml: 'Kiểm tra điều kiện không chồng lấn dọc cạnh ô mạng: <code>2r = 248.2 pm &lt; a = 286.6 pm</code> (hở <code>38.4 pm</code>); kiểm tra khối lượng riêng suy ra từ <code>a = 286.6 pm</code> và <code>Z = 2</code> cho <code>ρ = 7.874 g/cm³</code> khớp tuyệt đối sổ tay vật lý.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Phân tích các bẫy tinh thể học thường gặp trong đề Duyên Hải &amp; Cambridge C3L6</div>
          <ul>
            <li><b>Bẫy 1 (Áp nhầm công thức đường chéo mặt FCC <code>4r = a√2</code> cho sắt <code>α-Fe</code>):</b> Sắt có tính đa hình theo nhiệt độ — ở nhiệt độ thường <code>α-Fe</code> là mạng <b>BCC</b> (<code>4r = a√3</code>), chỉ khi nung trên <code>912 °C</code> mới chuyển thành <code>γ-Fe</code> mạng <b>FCC</b> (<code>4r = a√2</code>). Dùng nhầm <code>r = a√2 ÷ 4</code> sẽ dẫn tới đáp số sai <code>101.3 pm</code>!</li>
            <li><b>Bẫy 2 (Tưởng hai quả cầu ở hai đỉnh kề nhau trên cạnh chạm nhau <code>2r = a</code>):</b> Nếu viết <code>r = a ÷ 2 = 286.6 ÷ 2</code> sẽ dẫn tới đáp số sai <code>143.3 pm</code> (khi đó hai quả cầu đỉnh đã phình to đến mức ép vỡ quả cầu nằm ở tâm khối vì <code>4 × 143.3 = 573.2 pm &gt; a√3 = 496.4 pm</code>!).</li>
            <li><b>Bẫy 3 (Quên cộng hai bán kính ở hai đầu mút nên viết <code>2r = a√3</code> thay vì <code>4r = a√3</code>):</b> Nhầm tổng đoạn nối tâm từ đỉnh này qua tâm khối tới đỉnh đối diện chỉ gồm <code>2r</code> sẽ làm kết quả bị nhân đôi sai thành <code>248.2 pm</code> (đây là đường kính <code>d = 2r</code> chứ không phải bán kính <code>r</code>!).</li>
          </ul>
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
          <p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao Silic bán dẫn (và cả nước đá tinh thể lục phương) khi nóng chảy lại <b>co thể tích</b> — tức chất lỏng nặng hơn chất rắn ở lân cận nhiệt độ nóng chảy, ngược hẳn với đa số kim loại? Câu trả lời nằm ở bản chất liên kết cộng hóa trị định hướng cứng <code>sp³</code>: thay vì nhồi nhét tới 12 láng giềng xung quanh như kim loại đồng FCC, mỗi nguyên tử <code>Si</code> chỉ chấp nhận liên kết với đúng <b>4 láng giềng</b> ở 4 đỉnh tứ diện đều (góc <code>109.47°</code>), để lại những khoảng rỗng khổng lồ bên trong ô mạng! Bài toán yêu cầu định lượng chính xác tỉ phần thể tích bị chiếm chỗ <code>P</code> mà không hề cho giá trị số của <code>a</code> hay <code>r</code>, vì <code>a³</code> tất yếu phải triệt tiêu hoàn toàn giữa tử số và mẫu số.</p>
          <ol>
            <li><b>Mở khóa 1 (Kiểm đếm hai phân mạng lồng nhau để tìm Z):</b> Khung nền FCC đóng góp <code>8×(1/8) + 6×(1/2) = 4</code> nguyên tử; cộng thêm <code>4</code> nguyên tử ở 4 hốc tứ diện nằm trọn <code>100%</code> trong lòng ô mạng (không chia sẻ với ô lân cận nào) ⇒ <code>Z = 4 + 4 = 8</code> nguyên tử <code>Si</code>/ô cơ sở.</li>
            <li><b>Mở khóa 2 (Biểu diễn bán kính cầu cứng r theo hằng số mạng a):</b> Nguyên tử hốc tứ diện đặt tại tọa độ <code>(a/4, a/4, a/4)</code> chạm trực tiếp nguyên tử đỉnh <code>(0, 0, 0)</code> ở khoảng cách <code>2r = √[3 × (a/4)²] = (a√3) ÷ 4</code>, suy ra <code>r = (a√3) ÷ 8</code>.</li>
            <li><b>Mở khóa 3 (Lập phương bán kính cẩn trọng không trượt hệ số 8³ = 512):</b> Thay <code>r³ = (3√3 ÷ 512) · a³</code> vào <code>V<sub>cầu</sub> = 8 × (4/3)πr³</code>, khử sạch <code>a³</code> để thu được hằng số hình học tuyệt đối của mạng kim cương.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Phân tách phân mạng cấu trúc &amp; Thiết lập ẩn hình học a):</b></p>
          <ul>
            <li>Cấu trúc tinh thể khảo sát: Mạng lập phương kiểu kim cương của <code>Si</code> trong ô cơ sở hình lập phương cạnh <code>a</code> (<code>V<sub>ô</sub> = a³</code>, với <code>a &gt; 0</code> tính theo đơn vị độ dài bất kỳ như <code>pm</code>, <code>Å</code> hoặc <code>cm</code>).</li>
            <li>Phân bố nút mạng trong 1 ô cơ sở: gồm toàn bộ nút mạng FCC (<code>8</code> đỉnh + <code>6</code> tâm mặt) và thêm <code>4</code> nút nội khối tại tâm của 4 hốc tứ diện xen kẽ.</li>
            <li>Điều kiện tiếp xúc liên kết cộng hóa trị <code>sp³</code>: khoảng cách tâm – tâm ngắn nhất giữa hai nguyên tử <code>Si</code> tiếp xúc là <code>d<sub>min</sub> = 2r = (a√3) ÷ 4</code>; lấy <code>π = 3.14159</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Ô mạng cạnh <code>a</code> có thể tích <code>V<sub>ô</sub> = a³</code> và bán kính nguyên tử khóa chặt theo <code>a</code> bởi hệ thức <code>2r = (a√3) ÷ 4</code>.</p>

          <p><b>Bước 2 (Đếm số nguyên tử hiệu dụng Z &amp; Lập biểu thức độ đặc khít chữ tường minh):</b></p>
          <p>Cộng phần đóng góp của các nguyên tử biên trên khung FCC với 4 nguyên tử nằm hoàn toàn bên trong thể tích nội khối của ô mạng:</p>
          <div class="math-block"><code>Z</code> = 8 × ${frac('1', '8')} + 6 × ${frac('1', '2')} + 4 × 1 = 1 + 3 + 4 = 8 (nguyên tử <code>Si</code>/ô cơ sở)</div>
          <p>Mỗi nguyên tử <code>Si</code> được mô hình hóa là một quả cầu cứng thể tích <code>V₁ = (4/3)πr³</code>. Độ đặc khít không gian <code>P</code> (tính theo <code>%</code>) được định nghĩa bằng tỉ số giữa tổng thể tích <code>Z</code> quả cầu nguyên tử nằm trong ô cơ sở và thể tích hình lập phương <code>V<sub>ô</sub> = a³</code>:</p>
          <div class="math-block"><code>P</code> = ${frac('V<sub>chiếm chỗ</sub>', 'V<sub>ô</sub>')} × 100% = ${frac('Z × (4/3)πr³', 'a³')} × 100% = ${frac('32π · r³', '3a³')} × 100%</div>
          <ul>
            <li><code>V<sub>chiếm chỗ</sub> = (32π ÷ 3) · r³</code> là tổng thể tích của <code>8</code> quả cầu <code>Si</code> thuộc riêng một ô cơ sở.</li>
            <li>Để rút gọn tỉ số không thứ nguyên <code>r³ ÷ a³</code>, ta cần lập phương chính xác biểu thức <code>r</code> theo <code>a</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Đã xác lập <code>Z = 8</code> và công thức tổng quát <code>P = [(32π ÷ 3) · (r ÷ a)³] × 100%</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số tính P):</b></p>
          <p>Từ điều kiện tiếp xúc <code>2r = (a√3) ÷ 4</code>, chia cả hai vế cho <code>2</code> rồi nâng lên lũy thừa bậc ba từng thừa số ở tử và mẫu (chú ý <code>(√3)³ = 3√3</code> và <code>8³ = 512</code>):</p>
          <div class="math-block">${frac('r', 'a')} = ${frac('√3', '8')} &nbsp; ⇒ &nbsp; ${frac('r³', 'a³')} = (${frac('√3', '8')})³ = ${frac('(√3)³', '8³')} = ${frac('3√3', '512')}</div>
          <p>Thế tỉ số <code>r³ ÷ a³ = 3√3 ÷ 512</code> vào biểu thức của <code>P</code> và rút gọn phân số tối giản trước khi bấm số thập phân (chú ý <code>3</code> rút gọn hết cho <code>3</code>, còn <code>32 ÷ 512 = 1 ÷ 16</code>):</p>
          <div class="math-block"><code>P</code> = ${frac('32π', '3')} × ${frac('3√3', '512')} × 100% = ${frac('π√3', '16')} × 100% = ${frac('3.14159 × 1.7320508', '16')} × 100% = 34.0087% ≈ <b>34.0%</b></div>
          <p>✅ <b>Chốt Bước 3:</b> Biểu thức giải tích chính xác của độ đặc khít mạng kim cương là <code>P = (π√3 ÷ 16) × 100% ≈ 34.0%</code>.</p>

          <p><b>Bước 4 (Thử lại bằng quy luật số phối trí, Kiểm tra bất biến tỉ lệ &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra tính bất biến thứ nguyên:</b> Đại lượng <code>a³</code> đã triệt tiêu hoàn toàn, nên <code>P = π√3 ÷ 16 ≈ 34.0%</code> là hằng số phổ quát đúng cho mọi tinh thể kết tinh kiểu kim cương (Cacbon kim cương <code>a = 356.7 pm</code>, Silic <code>a = 543.1 pm</code>, Germani <code>a = 565.8 pm</code>, Thiếc xám <code>α-Sn</code>).</li>
            <li><b>Đối chiếu trật tự vật lý theo số phối trí (CN):</b> Khi số phối trí giảm thì mạng càng rỗng và độ đặc khít phải giảm đơn điệu nghiêm ngặt: FCC/HCP (<code>CN = 12 → 74.05%</code>) &gt; BCC (<code>CN = 8 → 68.02%</code>) &gt; Lập phương đơn giản SC (<code>CN = 6 → 52.36%</code>) &gt; Kiểu kim cương (<code>CN = 4 → 34.01%</code>). Hơn nữa, <code>66.0%</code> thể tích ô mạng Silic là khoảng trống, giải thích trọn vẹn vì sao khi Silic nóng chảy (phá vỡ khung tứ diện <code>sp³</code> cứng), khối lượng riêng của <code>Si</code> lỏng tăng từ <code>2.33 g/cm³</code> lên <code>2.57 g/cm³</code>!</li>
          </ul>
          <p><b>Kết luận:</b> Độ đặc khít không gian của tinh thể Silic là <code>P = 34.0%</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Chia nhỏ ô mạng lớn cạnh a thành 8 khối lập phương con octant cạnh b = a/2):</b> Dùng 3 mặt phẳng đi qua tâm đối xứng song song với các mặt bên để cắt ô cơ sở lớn thành <code>8</code> khối lập phương con bằng nhau có cạnh <code>b = a ÷ 2</code> (thể tích mỗi ô con là <code>V<sub>con</sub> = b³</code>). Theo cấu trúc kim cương, <code>4</code> ô con xen kẽ chứa thêm nguyên tử tâm khối và <code>4</code> ô con xen kẽ để trống tâm khối; xét trung bình trên toàn tinh thể, mỗi ô con thể tích <code>b³</code> chứa đúng <code>Z<sub>TB</sub> = 8 ÷ 8 = 1</code> nguyên tử <code>Si</code>!</p>

          <p><b>Bước 2 (So sánh trực tiếp với độ đặc khít mạng BCC trên cùng khối lập phương con cạnh b):</b> Trong mỗi ô con có chứa nguyên tử ở tâm, nguyên tử tâm khối đó chạm 4 đỉnh tứ diện dọc theo nửa đường chéo chính của ô con: <code>2r = ½ · (b√3) ⇒ 4r = b√3 ⇒ r = (b√3) ÷ 4</code>! Nhận thấy công thức bán kính <code>r = (b√3) ÷ 4</code> trên ô con cạnh <code>b</code> <b>giống hệt 100%</b> công thức bán kính của mạng BCC, nhưng mạng BCC có <code>Z<sub>BCC</sub> = 2</code> nguyên tử trên thể tích <code>b³</code> trong khi mạng kim cương trung bình chỉ có <code>Z<sub>TB</sub> = 1</code> nguyên tử trên thể tích <code>b³</code>:</p>
          <div class="math-block"><code>P<sub>kim cương</sub></code> = ${frac('1', '2')} × <code>P<sub>BCC</sub></code> = ${frac('1', '2')} × (${frac('π√3', '8')} × 100%) = ${frac('π√3', '16')} × 100% ≈ <b>34.0%</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Phép quy chiếu về khối lập phương con <code>b = a/2</code> ở <b>Cách 2</b> bóc trần một mối liên hệ đối xứng tuyệt đẹp ít sách giáo khoa nêu rõ: nếu điền nốt <code>4</code> hốc tứ diện còn trống của mạng kim cương bằng nguyên tử cùng loại, mạng kim cương (<code>Z = 8</code> trên ô cạnh <code>a</code>, tức <code>Z = 1</code> trên ô con <code>a/2</code>) sẽ biến thành <code>8</code> ô con mạng <b>BCC</b> (<code>Z = 16</code> trên ô cạnh <code>a</code>, tức <code>Z = 2</code> trên ô con <code>a/2</code>)! Nhờ nhớ bất biến <code>P<sub>kim cương</sub> = ½ P<sub>BCC</sub> = ½ × 68.02% = 34.01%</code>, thí sinh UKChO / VChO có thể nhẩm chính xác đáp số trong 3 giây mà không sợ tính nhầm <code>8³ = 512</code>!</p>
        `,
        finalAnswerHtml: 'Độ đặc khít của mạng tinh thể Silic kiểu kim cương là <code>P = 34.0%</code>.',
        answerCalcHtml: '<code>Z = 4 (FCC) + 4 (hốc tứ diện) = 8</code>; <code>r = a√3 ÷ 8 ⇒ r³/a³ = 3√3 ÷ 512</code> ⇒ <code>P = [8 × (4/3)π × (3√3 ÷ 512)] × 100% = (π√3 ÷ 16) × 100% = 34.01% ≈ 34.0%</code>.',
        answerVerifyHtml: 'Kiểm chứng độc lập qua bất biến ô con octant cạnh <code>b = a/2</code>: <code>P<sub>kim cương</sub> = ½ P<sub>BCC</sub> = ½ × (π√3 ÷ 8) = π√3 ÷ 16 = 34.009%</code>; đồng thời phù hợp chuỗi giảm dần theo số phối trí FCC (74.0%) &gt; BCC (68.0%) &gt; SC (52.4%) &gt; Kim cương (34.0%).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Phân tích các bẫy mạng kiểu kim cương thường gặp trong đề UKChO &amp; VChO</div>
          <ul>
            <li><b>Bẫy 1 (Tưởng cả 8 hốc tứ diện của mạng FCC đều được lấp đầy bởi <code>Si</code>):</b> Một ô mạng FCC có tất cả <code>8</code> hốc tứ diện, nhưng trong cấu trúc kim cương (và sphalerit <code>ZnS</code>) chỉ có <b>4 hốc xen kẽ</b> chứa nguyên tử (nếu điền cả 8 hốc sẽ thành cấu trúc kiểu fluorit <code>CaF₂</code> với phối trí 8 chứ không còn tứ diện <code>sp³</code>!). Đếm nhầm <code>Z = 4 + 8 = 12</code> sẽ dẫn tới đáp số sai <code>51.0%</code>!</li>
            <li><b>Bẫy 2 (Quên chia đôi đường kính liên kết <code>2r = a√3 / 4</code> nên lấy luôn <code>r = a√3 / 4</code>):</b> Khoảng cách <code>¼</code> đường chéo chính nối tâm đỉnh <code>(0,0,0)</code> tới tâm hốc tứ diện <code>(a/4,a/4,a/4)</code> là tổng hai bán kính <code>2r</code> chứ không phải <code>1r</code>! Quên chia 2 làm <code>r³</code> bị phóng đại gấp <code>2³ = 8</code> lần, ra kết quả vô lý <code>272.1% &gt; 100%</code> (giúp phát hiện lỗi ngay lập tức nếu biết kiểm tra giới hạn vật lý!).</li>
            <li><b>Bẫy 3 (Quên cộng 4 nguyên tử nội khối nên vẫn dùng <code>Z = 4</code> của FCC thuần):</b> Chỉ tính <code>Z = 4</code> với <code>r = a√3 / 8</code> sẽ làm độ đặc khít tụt xuống một nửa, dẫn tới đáp số sai <code>17.0%</code>.</li>
          </ul>
        `
      }
    },

    /* ======================================================================
       308: GIẢN ĐỒ ORBITAL PHÂN TỬ (MO), TỪ TÍNH & CHU TRÌNH NHIỆT BORN–HABER
       ====================================================================== */
    {
      id: 308,
      grade: 3,
      domain: 'atom',
      curriculumRank: 2,
      traditions: ['asia', 'uk_eu', 'intl'],
      topic: 'Chuyên đề 02: Giản Đồ Orbital Phân Tử (MO), Từ Tính Spin & Chu Trình Nhiệt Động Born–Haber',
      shortTitle: 'Giản Đồ Orbital Phân Tử (MO), Từ Tính & Chu Trình Nhiệt Born–Haber',
      title: 'Xác Định Bậc Liên Kết Ion Superoxit O₂⁻ Trong Bình Dưỡng Khí Tàu Ngầm Bằng Thuyết MO',
      exam: 'Chinese Chemistry Olympiad (CChO) & Indian National Chemistry Olympiad (INChO — HBCSE)',
      stars: 4,
      vizId: 'chem_308_moborn',
      vizTitle: 'Giản Đồ Mức Năng Lượng MO Chu Kỳ 2 (B₂ → O₂⁻) & Thang Enthalpy Chu Trình Born–Haber',
      vizGuideHtml: 'Chuyển chế độ giữa <b>MO không trộn s–p (O₂, O₂⁻, O₂²⁻)</b>, <b>MO có trộn 2s–2p (B₂, C₂, N₂)</b> và <b>Chu trình nhiệt Born–Haber (MgO, MgCl)</b> để quan sát sự lấp đầy orbital, số spin độc thân và mũi tên enthalpy mạng lưới.',
      answerUnit: '',
      answerTolerance: { value: 1.5, relTol: 0.005, absTol: 0.01 },
      answerPlaceholder: 'Nhập bậc liên kết BO (VD: 1.5)...',
      acceptedAnswers: ['1.5', '3/2'],
      statementHtml: `
        <p>Trong hệ thống tái tạo không khí khép kín trên tàu ngầm và trạm vũ trụ, kali superoxit rắn <code>KO₂</code> (chứa cation <code>K⁺</code> và anion superoxit <code>O₂⁻</code>) hấp thụ khí <code>CO₂</code> thở ra để giải phóng khí <code>O₂</code>. Theo thuyết <b>Orbital Phân Tử (MO)</b>, cấu hình electron hóa trị của phân tử <code>O₂</code> trung hòa (<code>12</code> electron hóa trị) ở trạng thái cơ bản là:</p>
        <div class="math-block"><code>(σ<sub>2s</sub>)² (σ*<sub>2s</sub>)² (σ<sub>2p<sub>z</sub></sub>)² (π<sub>2p<sub>x</sub></sub>, π<sub>2p<sub>y</sub></sub>)⁴ (π*<sub>2p<sub>x</sub></sub>, π*<sub>2p<sub>y</sub></sub>)²</code></div>
        <p>Khi một phân tử <code>O₂</code> nhận thêm <code>1</code> electron để tạo thành ion superoxit <code>O₂⁻</code>, electron mới điền vào mức orbital phân tử còn chỗ trống có năng lượng thấp nhất.</p>
        <p>Hãy tính bậc liên kết (<i>Bond Order</i>) giữa hai nguyên tử oxy trong ion <code>O₂⁻</code>.</p>
      `,
      hints: [
        'Mỗi nguyên tử <code>O</code> (nhóm VIA) có <code>6</code> electron hóa trị, cộng thêm <code>1</code> electron từ điện tích âm <code>−1</code> nên ion <code>O₂⁻</code> có tổng cộng <code>13</code> electron hóa trị.',
        'Mức suy biến kép <code>(π*<sub>2p<sub>x</sub></sub>, π*<sub>2p<sub>y</sub></sub>)</code> chứa được tối đa <code>4</code> electron; trong <code>O₂</code> mới có <code>2</code> electron nên electron thứ <code>13</code> điền tiếp vào chính mức phản liên kết <code>π*<sub>2p</sub></code> này!',
        'Áp dụng công thức bậc liên kết MO: <code>BO = (N<sub>b</sub> − N<sub>a</sub>) ÷ 2</code>, với <code>N<sub>b</sub></code> là tổng electron liên kết và <code>N<sub>a</sub></code> là tổng electron phản liên kết (có dấu sao <code>*</code>).'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Công thức chấm electron Lewis cổ điển bó tay hoàn toàn trước cả sự thuận từ của oxy lỏng <code>O₂</code> lẫn các bậc liên kết bán nguyên của ion superoxit <code>O₂⁻</code>! Thuyết <b>Orbital Phân Tử (MO — Mulliken &amp; Hund)</b> giải quyết triệt để điều này bằng cách tổ hợp tuyến tính các orbital nguyên tử (LCAO) thành hai họ đối lập trên toàn phân tử: các <b>MO liên kết</b> (<code>σ, π</code> — tăng mật độ mây electron ở vùng giữa hai hạt nhân, kéo hai hạt nhân lại gần nhau) và các <b>MO phản liên kết</b> (<code>σ*, π*</code> — có mặt phẳng nút cắt vuông góc giữa hai hạt nhân, đẩy hai hạt nhân ra xa nhau). Khi <code>O₂</code> nhận thêm <code>1</code> electron thành <code>O₂⁻</code>, electron thứ 13 không có chỗ ở các mức liên kết đã bão hòa mà buộc phải nhảy vào mức <b>phản liên kết <code>π*<sub>2p</sub></code></b>, đóng vai trò như một "cái nêm phản liên kết" làm yếu bớt nối đôi <code>O=O</code>!</p>
        <ol>
          <li><b>Mở khóa 1 (Kiểm đếm tổng quỹ electron hóa trị của anion O₂⁻):</b> Hai nguyên tử Oxy đóng góp <code>2 × 6 = 12</code> electron hóa trị, cộng thêm <code>1</code> electron ứng với điện tích <code>1−</code> của anion ⇒ <code>O₂⁻</code> có đúng <code>13</code> electron hóa trị (hay tổng <code>17</code> electron nếu tính cả vỏ lõi <code>1s</code>).</li>
          <li><b>Mở khóa 2 (Điền electron thứ 13 theo nguyên lý vững bền Aufbau &amp; Pauli):</b> Cặp orbital suy biến <code>(π*<sub>2p<sub>x</sub></sub>, π*<sub>2p<sub>y</sub></sub>)</code> có sức chứa tối đa <code>2 × 2 = 4</code> electron; từ <code>(π*<sub>2p</sub>)²</code> của <code>O₂</code> nhận thêm <code>1 e</code> sẽ thành <code>(π*<sub>2p</sub>)³</code> (cụ thể <code>(π*<sub>2p<sub>x</sub></sub>)²(π*<sub>2p<sub>y</sub></sub>)¹</code>).</li>
          <li><b>Mở khóa 3 (Phân loại rạch ròi N<sub>b</sub> với N<sub>a</sub> để tính BO):</b> Tổng electron trong các MO liên kết không sao là <code>N<sub>b</sub> = 2 + 2 + 4 = 8</code>; tổng electron trong các MO phản liên kết có sao <code>*</code> là <code>N<sub>a</sub> = 2 + 3 = 5</code> ⇒ <code>BO = (8 − 5) ÷ 2 = 1.5</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Cấu hình MO đầy đủ ★',
          title: 'Kiểm đếm trực tiếp electron liên kết N_b và phản liên kết N_a từ cấu hình MO của O₂⁻',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm toán số electron hóa trị &amp; Thiết lập trật tự mức năng lượng MO của họ oxy):</b></p>
            <ul>
              <li>Cấu hình electron nguyên tử Oxy (<code>Z = 8</code>): <code>1s² 2s² 2p⁴</code> ⇒ mỗi nguyên tử <code>O</code> đóng góp <code>6</code> electron hóa trị ở lớp <code>n = 2</code> (lớp lõi <code>1s²</code> nằm sát hạt nhân tạo cặp <code>(σ<sub>1s</sub>)²(σ*<sub>1s</sub>)²</code> tự triệt tiêu hoàn toàn).</li>
              <li>Tổng số electron hóa trị của anion superoxit <code>O₂⁻</code>: <code>N<sub>e,ht</sub> = 6 + 6 + 1 = 13</code> electron.</li>
              <li>Ở nửa cuối chu kỳ 2 (<code>O₂, F₂</code> có <code>Z ≥ 8</code>), chênh lệch năng lượng <code>E(2p) − E(2s)</code> rất lớn nên không có sự đảo mức <code>s–p</code>; trật tự mức MO hóa trị tăng dần là: <code>σ<sub>2s</sub> &lt; σ*<sub>2s</sub> &lt; σ<sub>2p<sub>z</sub></sub> &lt; (π<sub>2p<sub>x</sub></sub> = π<sub>2p<sub>y</sub></sub>) &lt; (π*<sub>2p<sub>x</sub></sub> = π*<sub>2p<sub>y</sub></sub>) &lt; σ*<sub>2p<sub>z</sub></sub></code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Ion <code>O₂⁻</code> sở hữu <code>13</code> electron hóa trị cần phân bố vào giản đồ MO chuẩn không đảo mức của oxy.</p>

            <p><b>Bước 2 (Xây dựng cấu hình electron MO của O₂⁻ &amp; Lập công thức bậc liên kết tường minh):</b></p>
            <p>Điền tuần tự <code>13</code> electron hóa trị từ mức thấp lên mức cao (mỗi MO đơn chứa tối đa <code>2 e</code>, cặp MO suy biến <code>π</code> chứa tối đa <code>4 e</code>): 12 electron đầu lấp giống hệt <code>O₂</code>, còn electron thứ <code>13</code> điền vào cặp orbital phản liên kết suy biến <code>(π*<sub>2p<sub>x</sub></sub>, π*<sub>2p<sub>y</sub></sub>)</code> đang còn trống 2 chỗ:</p>
            <div class="math-block"><code>O₂⁻</code> (13 e hóa trị): &nbsp; <code>(σ<sub>2s</sub>)² (σ*<sub>2s</sub>)² (σ<sub>2p<sub>z</sub></sub>)² (π<sub>2p<sub>x</sub></sub>, π<sub>2p<sub>y</sub></sub>)⁴ (π*<sub>2p<sub>x</sub></sub>)² (π*<sub>2p<sub>y</sub></sub>)¹</code></div>
            <p>Theo thuyết Orbital Phân Tử, bậc liên kết cộng hóa trị (<i>Bond Order</i> — <code>BO</code>) giữa hai nguyên tử bằng một nửa hiệu số giữa tổng số electron trên các MO liên kết (<code>N<sub>b</sub></code>) và tổng số electron trên các MO phản liên kết có dấu sao <code>*</code> (<code>N<sub>a</sub></code>):</p>
            <div class="math-block"><code>BO</code> = ${frac('N<sub>b</sub> − N<sub>a</sub>', '2')}</div>
            <ul>
              <li>Các MO liên kết hóa trị gồm: <code>σ<sub>2s</sub></code>, <code>σ<sub>2p<sub>z</sub></sub></code>, <code>π<sub>2p<sub>x</sub></sub></code> và <code>π<sub>2p<sub>y</sub></sub></code>.</li>
              <li>Các MO phản liên kết hóa trị đã có electron gồm: <code>σ*<sub>2s</sub></code>, <code>π*<sub>2p<sub>x</sub></sub></code> và <code>π*<sub>2p<sub>y</sub></sub></code> (mức cao nhất <code>σ*<sub>2p<sub>z</sub></sub></code> hoàn toàn trống <code>0 e</code>).</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Cấu hình biên của <code>O₂⁻</code> kết thúc tại <code>(π*<sub>2p</sub>)³</code> (còn <code>1</code> electron độc thân nên <code>O₂⁻</code> vẫn có tính thuận từ!).</p>

            <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số tính BO):</b></p>
            <p>Cộng tường minh số electron trong từng nhóm orbital từ cấu hình MO vừa xác lập:</p>
            <div class="math-block"><code>N<sub>b</sub></code> = 2(từ <code>σ<sub>2s</sub></code>) + 2(từ <code>σ<sub>2p<sub>z</sub></sub></code>) + 4(từ <code>π<sub>2p</sub></code>) = 8 electron<br/><code>N<sub>a</sub></code> = 2(từ <code>σ*<sub>2s</sub></code>) + 3(từ <code>π*<sub>2p</sub></code>) = 5 electron</div>
            <p>Thay <code>N<sub>b</sub> = 8</code> và <code>N<sub>a</sub> = 5</code> vào biểu thức bậc liên kết <code>BO</code>:</p>
            <div class="math-block"><code>BO(O₂⁻)</code> = ${frac('8 − 5', '2')} = ${frac('3', '2')} = <b>1.5</b></div>
            <p>✅ <b>Chốt Bước 3:</b> Bậc liên kết giữa hai nguyên tử oxy trong ion superoxit <code>O₂⁻</code> bằng <code>1.5</code> (hay <code>3/2</code>).</p>

            <p><b>Bước 4 (Thử lại tính cả vỏ lõi 1s, Đối chiếu phổ Raman / Độ dài liên kết thực nghiệm &amp; Kết luận):</b></p>
            <ul>
              <li><b>Kiểm tra bất biến khi tính đủ cả 17 electron toàn ion:</b> Nếu cộng thêm <code>(σ<sub>1s</sub>)²(σ*<sub>1s</sub>)²</code> thì <code>N<sub>b,toàn phần</sub> = 8 + 2 = 10</code> và <code>N<sub>a,toàn phần</sub> = 5 + 2 = 7</code> ⇒ <code>BO = (10 − 7) ÷ 2 = 1.5</code> (bất biến tuyệt đối!).</li>
              <li><b>Đối chiếu dãy thực nghiệm tinh thể học tia X &amp; phổ dao động Raman họ Dioxygen:</b> Khi đi dọc chuỗi khử từng electron vào <code>π*<sub>2p</sub></code>: <code>O₂⁺</code> (<code>BO = 2.5</code>, <code>d = 112 pm</code>) → <code>O₂</code> (<code>BO = 2.0</code>, <code>d = 121 pm</code>) → <b><code>O₂⁻</code> (<code>BO = 1.5</code>, <code>d = 134 pm</code>)</b> → <code>O₂²⁻</code> peroxit (<code>BO = 1.0</code>, <code>d = 149 pm</code>) → <code>2O²⁻</code> (<code>BO = 0</code>, đứt liên kết). Giá trị <code>BO = 1.5</code> nằm chính giữa nối đôi <code>O=O</code> và nối đơn <code>O–O</code>, khớp hoàn hảo với độ dài liên kết trung gian <code>134 pm</code> đo được trong mạng tinh thể <code>KO₂</code>!</li>
            </ul>
            <p><b>Kết luận:</b> Bậc liên kết trong ion superoxit <code>O₂⁻</code> bằng <code>1.5</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Nhiễu loạn quỹ đạo biên ΔBO & Cộng hưởng 3e',
          title: 'Phương pháp đạo hàm bậc liên kết từ phân tử gốc O₂ và mô hình liên kết π ba-electron của Pauling',
          bodyHtml: `
            <p><b>Bước 1 (Quy luật biến thiên vi phân bậc liên kết ΔBO theo bản chất orbital biên HOMO/LUMO):</b> Xuất phát từ phân tử chuẩn <code>O₂</code> đã biết rõ có liên kết đôi <code>BO(O₂) = 2.0</code>: theo công thức <code>BO = ½(N<sub>b</sub> − N<sub>a</sub>)</code>, cứ mỗi <code>1</code> electron thêm vào orbital <b>liên kết</b> làm tăng <code>BO</code> thêm <code>+0.5</code>, còn mỗi <code>1</code> electron thêm vào orbital <b>phản liên kết (<code>*</code>)</b> làm giảm <code>BO</code> đi đúng <code>−0.5</code> (và ngược lại, bứt <code>1 e</code> khỏi orbital phản liên kết làm tăng <code>BO</code> thêm <code>+0.5</code>!):</p>
            <div class="math-block"><code>BO(ion) = BO(O₂) + 0.5 · ΔN<sub>b</sub> − 0.5 · ΔN<sub>a</sub></code></div>

            <p><b>Bước 2 (Áp dụng ngay cho quá trình khử 1 electron O₂ + 1e ⟶ O₂⁻ và đối chiếu cộng hưởng Pauling):</b> Vì mức biên đang lấp dở của <code>O₂</code> là mức phản liên kết <code>π*<sub>2p</sub></code> nên <code>ΔN<sub>b</sub> = 0</code> và <code>ΔN<sub>a</sub> = +1</code>:</p>
            <div class="math-block"><code>BO(O₂⁻)</code> = 2.0 − 0.5 × 1 = <b>1.5</b> &nbsp;&nbsp; (tương ứng trung bình cộng của 2 cấu trúc cộng hưởng <code>[·O–O:⁻ ↔ ⁻:O–O·]</code> gồm <code>1</code> liên kết <code>σ</code> và <code>1</code> liên kết <code>π</code> ba-electron bậc <code>0.5</code>)</div>

            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Trong các câu hỏi so sánh chuỗi 4–5 tiểu phân liên tiếp của đề thi CChO và INChO (ví dụ sắp xếp độ bền liên kết hoặc tần số dao động hồng ngoại/Raman của <code>O₂²⁺, O₂⁺, O₂, O₂⁻, O₂²⁻</code> hay <code>NO⁺, NO, NO⁻</code>), bạn không cần viết lại 5 lần cấu hình 17 electron như Cách 1! Chỉ cần nhớ mốc chuẩn <code>14 e</code> đẳng điện tử với <code>N₂</code> (<code>N₂, CO, NO⁺, CN⁻, O₂²⁺</code>) luôn đạt đỉnh cực đại <code>BO = 3.0</code>, và mỗi electron lệch khỏi mốc <code>14 e</code> (dù tăng lên 15, 16, 17, 18 hay giảm xuống 13, 12, 11) đều làm giảm bậc liên kết <code>0.5</code> đơn vị: <code>BO = 3.0 − 0.5 × |N<sub>e,tổng</sub> − 14|</code> (với <code>O₂⁻</code> có <code>17 e</code>: <code>BO = 3.0 − 0.5 × |17 − 14| = 1.5</code> trong 3 giây!). </p>
          `
        }
      ],
      finalAnswerHtml: 'Bậc liên kết giữa hai nguyên tử oxy trong ion superoxit <code>O₂⁻</code> là <code>BO = 1.5</code>.',
      answerCalcHtml: '<code>O₂⁻</code> có <code>12 + 1 = 13</code> electron hóa trị: <code>(σ<sub>2s</sub>)²(σ*<sub>2s</sub>)²(σ<sub>2p<sub>z</sub></sub>)²(π<sub>2p</sub>)⁴(π*<sub>2p</sub>)³</code> ⇒ <code>N<sub>b</sub> = 2 + 2 + 4 = 8</code>, <code>N<sub>a</sub> = 2 + 3 = 5</code> ⇒ <code>BO = (8 − 5) ÷ 2 = 1.5</code>.',
      answerVerifyHtml: 'Kiểm chứng qua quy luật mốc đẳng điện tử <code>14 e</code> (<code>BO = 3.0</code>): ion <code>O₂⁻</code> có tổng <code>8 + 8 + 1 = 17 e</code> (dư <code>3 e</code> phản liên kết trong <code>π*<sub>2p</sub></code> so với hệ <code>14 e</code>) ⇒ <code>BO = 3.0 − 3 × 0.5 = 1.5</code>, nằm chính giữa <code>O₂ (2.0)</code> và <code>O₂²⁻ (1.0)</code>.',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thuyết MO thường gặp trong đề CChO &amp; INChO</div>
        <ul>
          <li><b>Bẫy 1 (Nhầm dấu điện tích âm <code>O₂⁻</code> là mất 1 electron thay vì nhận thêm 1 electron!):</b> Rất nhiều học sinh nhầm <code>O₂⁻</code> có <code>12 − 1 = 11</code> electron hóa trị (đó là cation đioxyl <code>O₂⁺</code> trong hợp chất <code>O₂⁺[PtF₆]⁻</code> của Neil Bartlett!), từ đó tính ra đáp số sai <code>BO = (8 − 3) ÷ 2 = 2.5</code>!</li>
          <li><b>Bẫy 2 (Quên chia <code>2</code> trong công thức định nghĩa bậc liên kết <code>(N<sub>b</sub> − N<sub>a</sub>) ÷ 2</code>):</b> Một liên kết cộng hóa trị chuẩn tương ứng với <b>một cặp (2) electron</b>. Quên chia <code>2</code> ở bước cuối <code>8 − 5 = 3</code> sẽ dẫn tới đáp số sai gấp đôi là <code>3</code>!</li>
          <li><b>Bẫy 3 (Cộng nhầm electron trên <code>π*<sub>2p</sub></code> vào nhóm liên kết hoặc bỏ sót <code>(σ*<sub>2s</sub>)²</code>):</b> Nếu quên trừ <code>2</code> electron phản liên kết ở <code>(σ*<sub>2s</sub>)²</code> mà vẫn cộng <code>2</code> electron ở <code>(σ<sub>2s</sub>)²</code> sẽ tính sai <code>(8 − 3) ÷ 2 = 2.5</code>.</li>
        </ul>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Toàn bộ các phân tử/ion hai nguyên tử chu kỳ 2 có tổng số electron <code>N ∈ [14 .. 20]</code> tuân theo công thức hình tam giác tuyệt đẹp quanh đỉnh <code>N = 14</code> (<code>N₂, CO, CN⁻, NO⁺</code> có <code>BO = 3.0</code>): <code>BO = 3.0 − 0.5 × (N − 14)</code>, kéo dài mượt mà tới khí hiếm giả định <code>Ne₂</code> (<code>N = 20 ⇒ BO = 0</code>, không tồn tại liên kết hóa học!).</p>
      `,

      exam2: {
        title: 'Hiệu Ứng Trộn Lẫn Orbital 2s–2p & Mômen Từ Spin Của Phân Tử Đibo B₂',
        exam: 'Indian National Chemistry Olympiad (INChO — HBCSE) & USNCO National (ACS Mỹ)',
        twistSummary: 'Khám phá hiện tượng đảo mức lượng tử nổi tiếng nhất của thuyết MO đầu chu kỳ 2: sự trộn lẫn s–p đẩy σ₂p lên cao hơn cặp suy biến π₂p, biến B₂ từ nghịch từ giả định thành phân tử thuận từ có 2 spin độc thân!',
        answerUnit: 'μB',
        answerTolerance: { value: 2.83, relTol: 0.008, absTol: 0.02 },
        answerPlaceholder: 'Nhập mômen từ spin μ_s theo μ_B (VD: 2.83)...',
        acceptedAnswers: ['2.83'],
        statementHtml: `
          <p>Ở các nguyên tố đầu chu kỳ <code>2</code> từ liti đến nitơ (tổng số electron phân tử <code>≤ 14</code>), khoảng cách năng lượng giữa phân lớp <code>2s</code> và <code>2p</code> còn nhỏ nên xảy ra <b>hiệu ứng trộn lẫn đối xứng <code>2s–2p</code></b>, đẩy orbital liên kết <code>σ<sub>2p<sub>z</sub></sub></code> lên cao hơn cặp orbital suy biến <code>π<sub>2p<sub>x</sub></sub> = π<sub>2p<sub>y</sub></sub></code>. Xét phân tử đibo <code>B₂</code> ở pha khí (mỗi nguyên tử Bo có <code>Z = 5</code>, phân tử có tổng cộng <code>10</code> electron, tức <code>6</code> electron hóa trị) với <code>n</code> electron độc thân ở trạng thái cơ bản.</p>
          <p>Hãy tính mômen từ chỉ do spin <code>μ<sub>s</sub> = √(n(n + 2))</code> của phân tử <code>B₂</code> theo đơn vị magneton Bohr (<code>μ<sub>B</sub></code>, làm tròn đến <code>2</code> chữ số thập phân).</p>
        `,
        hints: [
          'Viết trật tự mức năng lượng MO hóa trị có trộn lẫn <code>2s–2p</code> của <code>B₂</code>: <code>σ<sub>2s</sub> &lt; σ*<sub>2s</sub> &lt; (π<sub>2p<sub>x</sub></sub> = π<sub>2p<sub>y</sub></sub>) &lt; σ<sub>2p<sub>z</sub></sub></code>.',
          'Điền <code>6</code> electron hóa trị vào giản đồ trên: <code>4</code> electron đầu lấp đầy <code>(σ<sub>2s</sub>)²(σ*<sub>2s</sub>)²</code>; còn lại <code>2</code> electron đi vào cặp mức suy biến <code>(π<sub>2p<sub>x</sub></sub>, π<sub>2p<sub>y</sub></sub>)</code> — áp dụng <b>quy tắc Hund</b> để xác định số electron độc thân <code>n</code>!',
          'Thay <code>n</code> vào công thức <code>μ<sub>s</sub> = √[n(n + 2)]</code> (lưu ý <code>√8 = 2√2 ≈ 2.8284</code>).'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Phân tử đibo <code>B₂</code> ở pha khí là một trong những chiến thắng thực nghiệm lẫy lừng nhất của cơ học lượng tử hiện đại! Nếu không có sự lai trộn đối xứng cùng loại (<i>symmetry mixing</i>) giữa hai orbital <code>σ<sub>g</sub>(2s)</code> và <code>σ<sub>g</sub>(2p<sub>z</sub>)</code>, mức <code>σ<sub>2p<sub>z</sub></sub></code> sẽ nằm thấp hơn <code>π<sub>2p</sub></code> giống như ở <code>O₂</code>; khi đó 2 electron cuối cùng của <code>B₂</code> sẽ ghép đôi kín mít trong <code>(σ<sub>2p<sub>z</sub></sub>)²</code> cho <code>n = 0</code> (nghịch từ). Thế nhưng vì hạt nhân Bo (<code>Z = 5</code>) có điện tích hạt nhân hiệu dụng nhỏ, mức <code>2s</code> và <code>2p</code> nằm gần nhau nên đẩy nhau mạnh: <code>σ<sub>2s</sub></code> hạ thấp xuống còn <code>σ<sub>2p<sub>z</sub></sub></code> bị đẩy bật vọt lên trên cặp <code>(π<sub>2p<sub>x</sub></sub> = π<sub>2p<sub>y</sub></sub>)</code>! Nhờ hai orbital <code>π<sub>2p<sub>x</sub></sub></code> và <code>π<sub>2p<sub>y</sub></sub></code> có cùng mức năng lượng, theo <b>quy tắc Hund</b> hai electron cuối cùng chia nhau đứng riêng trên hai mặt phẳng vuông góc với spin song song cùng chiều (<code>↑</code> và <code>↑</code>), tạo nên mômen từ khác không đo được trên phổ cộng hưởng spin electron (ESR)!</p>
          <ol>
            <li><b>Mở khóa 1 (Sắp xếp đúng giản đồ MO có trộn 2s–2p cho hệ ≤ 14 e):</b> Trật tự hóa trị bắt buộc là <code>σ<sub>2s</sub> &lt; σ*<sub>2s</sub> &lt; (π<sub>2p<sub>x</sub></sub> = π<sub>2p<sub>y</sub></sub>) &lt; σ<sub>2p<sub>z</sub></sub></code>.</li>
            <li><b>Mở khóa 2 (Áp dụng quy tắc Hund cực đại độ bội spin trên cặp suy biến π<sub>2p</sub>):</b> Với <code>6</code> electron hóa trị, sau khi điền <code>(σ<sub>2s</sub>)²(σ*<sub>2s</sub>)²</code> còn dư <code>2</code> electron phân bố thành <code>(π<sub>2p<sub>x</sub></sub>)¹(π<sub>2p<sub>y</sub></sub>)¹</code> ⇒ có đúng <code>n = 2</code> electron độc thân (bậc liên kết <code>BO = (4 − 2) ÷ 2 = 1</code>, một liên kết đơn thuần túy kiểu <code>π</code> không có liên kết <code>σ</code> ròng!).</li>
            <li><b>Mở khóa 3 (Tính chính xác mômen từ spin μ<sub>s</sub>):</b> Thay <code>n = 2</code> vào <code>μ<sub>s</sub> = √[2(2 + 2)] = √8 = 2√2 ≈ 2.8284 μ<sub>B</sub> ≈ 2.83 μ<sub>B</sub></code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm đếm electron hóa trị của B₂ &amp; Xác lập giản đồ MO có trộn 2s–2p):</b></p>
          <ul>
            <li>Nguyên tử Bo (<code>B</code>, số hiệu nguyên tử <code>Z = 5</code>) có cấu hình electron nguyên tử <code>1s² 2s² 2p¹</code> ⇒ mỗi nguyên tử Bo có <code>3</code> electron hóa trị.</li>
            <li>Phân tử <code>B₂</code> có tổng cộng <code>2 × 5 = 10</code> electron, gồm <code>4</code> electron vỏ lõi <code>(σ<sub>1s</sub>)²(σ*<sub>1s</sub>)²</code> và <code>N<sub>e,ht</sub> = 2 × 3 = 6</code> electron hóa trị.</li>
            <li>Do hiệu ứng trộn lẫn năng lượng <code>2s–2p</code> (áp dụng cho <code>Li₂, Be₂, B₂, C₂, N₂</code> có tổng electron <code>≤ 14</code>), trật tự các orbital phân tử hóa trị xếp theo năng lượng tăng dần là: <code>σ<sub>2s</sub> &lt; σ*<sub>2s</sub> &lt; (π<sub>2p<sub>x</sub></sub> = π<sub>2p<sub>y</sub></sub>) &lt; σ<sub>2p<sub>z</sub></sub> &lt; (π*<sub>2p<sub>x</sub></sub> = π*<sub>2p<sub>y</sub></sub>) &lt; σ*<sub>2p<sub>z</sub></sub></code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Phân tử <code>B₂</code> có <code>6</code> electron hóa trị điền vào giản đồ MO có đảo mức <code>(π<sub>2p<sub>x</sub></sub> = π<sub>2p<sub>y</sub></sub>) &lt; σ<sub>2p<sub>z</sub></sub></code>.</p>

          <p><b>Bước 2 (Điền electron theo nguyên lý Aufbau, Pauli, quy tắc Hund &amp; Lập biểu thức mômen từ spin):</b></p>
          <p>Phân bố tuần tự <code>6</code> electron hóa trị từ mức thấp nhất lên cao: <code>2</code> electron đầu ghép đôi ở <code>σ<sub>2s</sub></code>; <code>2</code> electron kế tiếp ghép đôi ở <code>σ*<sub>2s</sub></code>; <code>2</code> electron cuối cùng gặp hai orbital suy biến có năng lượng bằng hệt nhau là <code>π<sub>2p<sub>x</sub></sub></code> và <code>π<sub>2p<sub>y</sub></sub></code>. Theo <b>quy tắc Hund</b> (hệ bền nhất khi tổng spin cực đại để giảm lực đẩy tĩnh điện Coulomb giữa hai electron), hai electron này chiếm riêng từng orbital với spin song song cùng chiều:</p>
          <div class="math-block"><code>B₂</code> (6 e hóa trị): &nbsp; <code>(σ<sub>2s</sub>)² (σ*<sub>2s</sub>)² (π<sub>2p<sub>x</sub></sub>)¹ (π<sub>2p<sub>y</sub></sub>)¹</code> &nbsp; ⇒ &nbsp; số electron độc thân <code>n = 2</code></div>
          <p>Mômen từ chỉ do chuyển động spin của các electron độc thân gây ra (<i>spin-only magnetic moment</i>) tính theo đơn vị magneton Bohr (<code>μ<sub>B</sub> = eħ ÷ 2m<sub>e</sub> = 9.274 × 10⁻²⁴ J/T</code>) được cho bởi công thức lượng tử:</p>
          <div class="math-block"><code>μ<sub>s</sub></code> = √[<code>n(n + 2)</code>] · <code>μ<sub>B</sub></code></div>
          <ul>
            <li>Lưu ý bậc liên kết của <code>B₂</code> là <code>BO = (4 − 2) ÷ 2 = 1.0</code>, và điều kỳ thú là liên kết đơn giữa hai nguyên tử Bo được tạo thành hoàn toàn bởi <b>hai nửa liên kết <code>π</code> vuông góc nhau</b> chứ không có liên kết <code>σ</code> ròng!</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Trạng thái cơ bản của <code>B₂</code> là trạng thái thuận từ bội ba (<i>triplet</i> <code>³Σ<sub>g</sub>⁻</code>) có chính xác <code>n = 2</code> electron độc thân.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
          <p>Thay giá trị <code>n = 2</code> vào biểu thức dưới dấu căn bậc hai:</p>
          <div class="math-block"><code>n(n + 2)</code> = 2 × (2 + 2) = 2 × 4 = 8</div>
          <p>Khai căn bậc hai của <code>8</code> (với <code>√2 ≈ 1.4142136</code>) và làm tròn đến 2 chữ số thập phân:</p>
          <div class="math-block"><code>μ<sub>s</sub></code> = √8 · <code>μ<sub>B</sub></code> = 2√2 · <code>μ<sub>B</sub></code> = 2 × 1.4142136 · <code>μ<sub>B</sub></code> = 2.828427 <code>μ<sub>B</sub></code> ≈ <b>2.83 μ<sub>B</sub></b></div>
          <p>✅ <b>Chốt Bước 3:</b> Mômen từ chỉ do spin của phân tử <code>B₂</code> ở trạng thái cơ bản là <code>μ<sub>s</sub> = 2.83 μ<sub>B</sub></code>.</p>

          <p><b>Bước 4 (Thử lại bằng bảng tra nhanh mômen từ spin chuẩn, Đối chiếu C₂ lân cận &amp; Kết luận):</b></p>
          <ul>
            <li><b>Đối chiếu bảng hằng số chuẩn của hóa học lượng tử &amp; phức chất:</b> Các giá trị đặc trưng của <code>√[n(n+2)]</code> là: <code>n = 1 → √3 ≈ 1.73 μ<sub>B</sub></code>; <b><code>n = 2 → √8 ≈ 2.83 μ<sub>B</sub></code></b>; <code>n = 3 → √15 ≈ 3.87 μ<sub>B</sub></code>; <code>n = 4 → √24 ≈ 4.90 μ<sub>B</sub></code>; <code>n = 5 → √35 ≈ 5.92 μ<sub>B</sub></code>. Giá trị <code>2.83 μ<sub>B</sub></code> của <code>B₂</code> bằng đúng mômen từ spin của phân tử <code>O₂</code> (vốn cũng có <code>n = 2</code> electron độc thân nhưng nằm ở <code>π*<sub>2p</sub></code>!).</li>
            <li><b>Kiểm chứng thực nghiệm lân cận trên phân tử <code>C₂</code> (<code>8</code> e hóa trị):</b> Đi tiếp thêm 2 electron sang <code>C₂</code> cho cấu hình <code>(σ<sub>2s</sub>)²(σ*<sub>2s</sub>)²(π<sub>2p<sub>x</sub></sub>)²(π<sub>2p<sub>y</sub></sub>)²</code> có <code>n = 0</code> (nghịch từ, hai liên kết đều là liên kết <code>π</code>!), một lần nữa xác nhận trật tự trộn <code>2s–2p</code> là hoàn toàn chính xác.</li>
          </ul>
          <p><b>Kết luận:</b> Mômen từ chỉ do spin của phân tử <code>B₂</code> là <code>2.83 μ<sub>B</sub></code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Xuất phát từ số lượng tử spin tổng cộng S và hệ số hồi chuyển từ Dirac g<sub>e</sub> = 2):</b> Trong vật lý nguyên tử – phân tử, thay vì nhớ công thức rút gọn theo <code>n</code>, mômen từ spin bắt nguồn trực tiếp từ độ lớn cơ học lượng tử của vectơ mômen động lượng spin tổng <code>|<b>S</b>| = √[S(S + 1)] · ħ</code> nhân với hệ số Landé của electron tự do <code>g<sub>e</sub> ≈ 2.000</code>:</p>
          <div class="math-block"><code>μ<sub>s</sub> = g<sub>e</sub> · √[S(S + 1)] · μ<sub>B</sub> = 2√[S(S + 1)] · μ<sub>B</sub></code></div>

          <p><b>Bước 2 (Tính số lượng tử spin tổng S cho trạng thái triplet của B₂ và thay số):</b> Hai electron độc thân trên <code>(π<sub>2p<sub>x</sub></sub>)¹(π<sub>2p<sub>y</sub></sub>)¹</code> có hình chiếu spin cùng dấu <code>m<sub>s1</sub> = +½</code> và <code>m<sub>s2</sub> = +½</code> nên tổng số lượng tử spin là <code>S = ½ + ½ = 1</code> (độ bội spin <code>M = 2S + 1 = 3</code>, trạng thái <i>triplet</i>):</p>
          <div class="math-block"><code>μ<sub>s</sub></code> = 2 × √[1 × (1 + 1)] · <code>μ<sub>B</sub></code> = 2√2 · <code>μ<sub>B</sub></code> ≈ <b>2.83 μ<sub>B</sub></b> &nbsp;&nbsp; (chứng minh tổng quát: thay <code>S = n/2</code> vào <code>2√[(n/2)(n/2 + 1)]</code> đưa thừa số <code>2 = √4</code> vào trong căn được chính xác <code>√[n(n + 2)]</code>!)</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cách viết qua số lượng tử spin tổng <code>S</code> và độ bội spin <code>2S + 1</code> ở <b>Cách 2</b> là ngôn ngữ chuẩn quốc tế của đề thi IChO và INChO khi đề bài cho sẵn <b>ký hiệu số hạng quang phổ phân tử (<i>Molecular Term Symbol</i>)</b> như <code>³Σ<sub>g</sub>⁻</code> (của <code>B₂</code> và <code>O₂</code>) hoặc <code>²Π<sub>g</sub></code> (của <code>O₂⁻</code>): chỉ cần nhìn chỉ số mũ bên trái <code>2S + 1 = 3 ⇒ S = 1</code> là bấm ra ngay <code>μ<sub>s</sub> = 2√2 = 2.83 μ<sub>B</sub></code> mà không cần vẽ lại giản đồ orbital!</p>
        `,
        finalAnswerHtml: 'Phân tử <code>B₂</code> có <code>n = 2</code> electron độc thân, mômen từ spin là <code>μ<sub>s</sub> = 2.83 μ<sub>B</sub></code>.',
        answerCalcHtml: '<code>B₂</code> (6 e hóa trị, trộn <code>2s–2p</code>): <code>(σ<sub>2s</sub>)²(σ*<sub>2s</sub>)²(π<sub>2p<sub>x</sub></sub>)¹(π<sub>2p<sub>y</sub></sub>)¹</code> ⇒ <code>n = 2</code> ⇒ <code>μ<sub>s</sub> = √[2 × (2 + 2)] = √8 = 2.8284 ≈ 2.83 μ<sub>B</sub></code>.',
        answerVerifyHtml: 'Kiểm chứng qua độ bội spin trạng thái cơ bản triplet <code>³Σ<sub>g</sub>⁻</code>: <code>2S + 1 = 3 ⇒ S = 1</code> ⇒ <code>μ<sub>s</sub> = g<sub>e</sub>√[S(S + 1)] μ<sub>B</sub> = 2√(1 × 2) μ<sub>B</sub> = 2√2 μ<sub>B</sub> = 2.83 μ<sub>B</sub></code>.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Phân tích các bẫy MO &amp; từ tính của B₂ thường gặp trong đề INChO &amp; USNCO</div>
          <ul>
            <li><b>Bẫy 1 (Quên hiệu ứng trộn lẫn <code>2s–2p</code> nên xếp <code>σ<sub>2p<sub>z</sub></sub></code> thấp hơn <code>π<sub>2p</sub></code> giống <code>O₂</code>):</b> Nếu xếp sai <code>σ<sub>2p<sub>z</sub></sub></code> xuống dưới, 2 electron cuối sẽ chui hết vào <code>(σ<sub>2p<sub>z</sub></sub>)²</code> ghép đôi kín, dẫn tới kết luận sai <code>n = 0</code> và <code>μ<sub>s</sub> = 0 μ<sub>B</sub></code> (nghịch từ)!</li>
            <li><b>Bẫy 2 (Ghép đôi cả 2 electron vào chung một orbital <code>(π<sub>2p<sub>x</sub></sub>)²(π<sub>2p<sub>y</sub></sub>)⁰</code> vi phạm quy tắc Hund):</b> Hai orbital <code>π<sub>2p<sub>x</sub></sub></code> và <code>π<sub>2p<sub>y</sub></sub></code> suy biến năng lượng nên electron bắt buộc đứng độc thân trước khi ghép đôi!</li>
            <li><b>Bẫy 3 (Nhầm giá trị mômen từ spin <code>μ<sub>s</sub> = √[n(n + 2)]</code> thành tổng spin đơn thuần <code>n × 1 = 2.00 μ<sub>B</sub></code> hoặc <code>n/2 = 1.00 μ<sub>B</sub></code>):</b> Trong không gian lượng tử 3 chiều, do nguyên lý bất định Heisenberg cho các thành phần <code>S<sub>x</sub>, S<sub>y</sub></code>, độ lớn toàn phần của vectơ spin luôn lớn hơn hình chiếu cực đại <code>n = 2S</code> (<code>√8 ≈ 2.83 &gt; 2.00</code>)!</li>
          </ul>
        `
      },

      exam3: {
        title: 'Chu Trình Born–Haber Tính Năng Lượng Phân Ly Mạng Lưới Tinh Thể MgO & Bẫy Electron Thứ Hai',
        exam: 'UKChO (RSC Anh Quốc) & Olympic 30/4',
        twistSummary: 'Khép kín chu trình nhiệt hóa học 7 bước của vật liệu gốm chịu lửa MgO: giải mã nghịch lý vì sao quá trình O⁻ + e⁻ → O²⁻ thu nhiệt dữ dội (+798 kJ/mol) nhưng tinh thể MgO vẫn bền vững phi thường.',
        answerUnit: 'kJ/mol',
        answerTolerance: { value: 3845, relTol: 0.003, absTol: 3 },
        answerPlaceholder: 'Nhập năng lượng phân ly mạng lưới U_L theo kJ/mol (VD: 3845)...',
        acceptedAnswers: ['3845'],
        statementHtml: `
          <p>Magie oxit <code>MgO</code> (nhiệt độ nóng chảy <code>2852 °C</code>) là vật liệu gốm chịu lửa cốt lõi lót thành lò luyện thép nhờ năng lượng mạng lưới tinh thể ion cực lớn. Xét năng lượng phân ly mạng lưới tinh thể <code>U<sub>L</sub></code> được định nghĩa theo chiều tách <code>1 mol</code> tinh thể rắn thành các ion tự do ở pha khí: <code>MgO(r)</code> ${rxn('')} <code>Mg²⁺(k) + O²⁻(k)</code> (<code>ΔH° = +U<sub>L</sub></code>). Cho bộ dữ liệu nhiệt động chuẩn ở <code>298 K</code>:</p>
          <ul>
            <li>Nhiệt tạo thành chuẩn của magie oxit: <code>Δ<sub>f</sub>H°(MgO, r) = −602 kJ/mol</code>; nhiệt thăng hoa của magie kim loại: <code>Δ<sub>sub</sub>H°(Mg) = +148 kJ/mol</code>.</li>
            <li>Năng lượng ion hóa thứ nhất và thứ hai của magie: <code>I₁(Mg) = +738 kJ/mol</code>; <code>I₂(Mg) = +1451 kJ/mol</code>.</li>
            <li>Năng lượng phân ly liên kết đôi phân tử oxy: <code>D(O=O) = +498 kJ/mol</code>.</li>
            <li>Enthalpy gắn electron thứ nhất và thứ hai của nguyên tử oxy: <code>Δ<sub>eg</sub>H₁(O ⟶ O⁻) = −141 kJ/mol</code> và <code>Δ<sub>eg</sub>H₂(O⁻ ⟶ O²⁻) = +798 kJ/mol</code>.</li>
          </ul>
          <p>Tính năng lượng phân ly mạng lưới tinh thể <code>U<sub>L</sub></code> của magie oxit <code>MgO</code> (theo đơn vị <code>kJ/mol</code>).</p>
        `,
        hints: [
          'Để tạo <code>1 mol MgO(r)</code> từ các đơn chất bền (<code>Mg(r) + ½O₂(k) ⟶ MgO(r)</code>), chỉ cần nguyên tử hóa <b><code>1/2 mol</code> phân tử <code>O₂(k)</code></b>, nên nhiệt nguyên tử hóa oxy là <code>½ × D(O=O) = ½ × 498 = +249 kJ/mol</code>!',
          'Giữ nguyên đúng dấu của mọi quá trình sơ cấp: chú ý <code>Δ<sub>eg</sub>H₁ = −141 kJ/mol</code> (tỏa nhiệt) nhưng <code>Δ<sub>eg</sub>H₂ = +798 kJ/mol</code> (<b>thu nhiệt mạnh</b> do lực đẩy tĩnh điện giữa <code>O⁻</code> và <code>e⁻</code>).',
          'Theo định luật Hess: <code>Δ<sub>f</sub>H°(MgO) = Δ<sub>sub</sub>H° + ½D(O=O) + I₁ + I₂ + Δ<sub>eg</sub>H₁ + Δ<sub>eg</sub>H₂ − U<sub>L</sub></code> (vì quá trình kết tụ <code>Mg²⁺(k) + O²⁻(k) ⟶ MgO(r)</code> tỏa nhiệt <code>−U<sub>L</sub></code>).'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Không một thiết bị nào có thể nung bay hơi trực tiếp tinh thể <code>MgO(r)</code> ở <code>298 K</code> thành đám mây ion nguyên chất <code>Mg²⁺(k) + O²⁻(k)</code> để đo trực tiếp <code>U<sub>L</sub></code> (khi nung cực nóng, <code>MgO</code> chủ yếu hóa hơi thành phân tử trung hòa và nguyên tử!). Năm 1919, Max Born và Fritz Haber đã ứng dụng tính chất hàm trạng thái của Enthalpy (Định luật Hess) để thiết kế một "đường vòng khép kín": đi từ đơn chất chuẩn <code>Mg(r) + ½O₂(k)</code> lên đỉnh núi ion khí <code>Mg²⁺(k) + O²⁻(k)</code> qua 6 bước đo được bằng quang phổ và nhiệt lượng kế, rồi thả rơi thẳng đứng xuống đáy giếng tinh thể <code>MgO(r)</code>! Đặc biệt thú vị: ở pha khí tự do, anion <code>O²⁻(k)</code> hoàn toàn không bền (gắn electron thứ hai vào <code>O⁻</code> tốn tới <code>+798 kJ/mol</code> vì hai điện tích âm đẩy nhau kịch liệt); ion <code>O²⁻</code> chỉ tồn tại được nhờ giếng thế hút tĩnh điện khổng lồ <code>−U<sub>L</sub></code> của mạng tinh thể bao quanh!</p>
          <ol>
            <li><b>Mở khóa 1 (Kiểm soát hệ số hợp thức 1/2 trước năng lượng liên kết D(O=O)):</b> Phản ứng tạo thành chuẩn <code>1 mol MgO(r)</code> chỉ dùng <code>1/2 mol O₂(k)</code> để sinh <code>1 mol O(k)</code> ⇒ enthalpy nguyên tử hóa oxy là <code>Δ<sub>at</sub>H°(O) = ½ × (+498) = +249 kJ/mol</code>.</li>
            <li><b>Mở khóa 2 (Kiểm soát dấu ngược chiều giữa U<sub>L</sub> phân ly và Δ<sub>lat</sub>H° kết tụ):</b> Đề định nghĩa <code>U<sub>L</sub> &gt; 0</code> theo chiều <b>phân ly</b> <code>MgO(r) → Mg²⁺(k) + O²⁻(k)</code>, nên chiều <b>kết tụ mạng lưới</b> trong chu trình tạo thành từ ion khí có enthalpy bằng <code>−U<sub>L</sub></code>.</li>
            <li><b>Mở khóa 3 (Cộng chính xác tổng chi phí tạo ion khí rồi trừ Δ<sub>f</sub>H°):</b> Tổng chi phí tạo <code>Mg²⁺(k) + O²⁻(k)</code> từ đơn chất là <code>148 + 249 + 738 + 1451 − 141 + 798 = +3243 kJ/mol</code> ⇒ <code>U<sub>L</sub> = 3243 − (−602) = 3845 kJ/mol</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra hệ số hợp thức nguyên tử hóa oxy &amp; Quy ước dấu chu trình):</b></p>
          <ul>
            <li>Phương trình nhiệt tạo thành chuẩn của <code>1 mol MgO(r)</code> từ các đơn chất bền ở <code>298 K, 1 bar</code>: <code>Mg(r) + ½O₂(k)</code> ${rxn('')} <code>MgO(r)</code> có <code>Δ<sub>f</sub>H° = −602 kJ/mol</code>.</li>
            <li>Chuỗi quá trình tạo cation khí <code>Mg²⁺(k)</code> từ <code>1 mol Mg(r)</code>: thăng hoa <code>Δ<sub>sub</sub>H° = +148 kJ/mol</code>; ion hóa lần 1 và lần 2: <code>I₁ = +738 kJ/mol</code>, <code>I₂ = +1451 kJ/mol</code>.</li>
            <li>Chuỗi quá trình tạo anion khí <code>O²⁻(k)</code> từ <code>½ mol O₂(k)</code>: nhiệt nguyên tử hóa tạo <code>1 mol O(k)</code> bằng một nửa năng lượng phân ly liên kết <code>O=O</code>: <code>Δ<sub>at</sub>H°(O) = ½ · D(O=O) = ½ × (+498 kJ/mol) = +249 kJ/mol</code>; gắn electron lần 1 và lần 2: <code>Δ<sub>eg</sub>H₁ = −141 kJ/mol</code>, <code>Δ<sub>eg</sub>H₂ = +798 kJ/mol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Nhiệt nguyên tử hóa tạo <code>1 mol O(k)</code> là <code>+249 kJ/mol</code> và quá trình kết tụ mạng <code>Mg²⁺(k) + O²⁻(k) ⟶ MgO(r)</code> có biến thiên enthalpy là <code>−U<sub>L</sub></code>.</p>

          <p><b>Bước 2 (Áp dụng định luật Hess khép kín chu trình Born–Haber &amp; Lập phương trình chữ tường minh):</b></p>
          <p>Đi từ trạng thái đầu <code>Mg(r) + ½O₂(k)</code> tới trạng thái cuối <code>MgO(r)</code> theo hai con đường độc lập (đường trực tiếp <code>Δ<sub>f</sub>H°</code> và đường vòng 7 bước qua trạng thái trung gian <code>Mg²⁺(k) + O²⁻(k)</code>):</p>
          <div class="math-block"><code>Δ<sub>f</sub>H°(MgO, r) = Δ<sub>sub</sub>H°(Mg) + I₁ + I₂ +</code> ${frac('1', '2')}<code>D(O=O) + Δ<sub>eg</sub>H₁ + Δ<sub>eg</sub>H₂ − U<sub>L</sub></code></div>
          <p>Chuyển vế <code>−U<sub>L</sub></code> sang trái và <code>Δ<sub>f</sub>H°(MgO, r)</code> sang phải để cô lập đại lượng cần tìm <code>U<sub>L</sub></code>:</p>
          <div class="math-block"><code>U<sub>L</sub> = [Δ<sub>sub</sub>H°(Mg) + I₁ + I₂ +</code> ${frac('1', '2')}<code>D(O=O) + Δ<sub>eg</sub>H₁ + Δ<sub>eg</sub>H₂] − Δ<sub>f</sub>H°(MgO, r)</code></div>
          <ul>
            <li>Cụm ngoặc vuông <code>ΔH<sub>ion khí</sub></code> biểu diễn tổng năng lượng cần cung cấp để biến <code>Mg(r) + ½O₂(k)</code> thành cặp ion khí cô lập <code>Mg²⁺(k) + O²⁻(k)</code> (trong đó 2 electron nhường từ <code>Mg</code> vừa khít với 2 electron nhận bởi <code>O</code>!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Phương trình giải <code>U<sub>L</sub></code> hoàn toàn tường minh là <code>U<sub>L</sub> = ΔH<sub>ion khí</sub> − Δ<sub>f</sub>H°(MgO, r)</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
          <p>Trước tiên, tính riêng enthalpy tạo cation khí <code>Mg²⁺(k)</code> và enthalpy tạo anion khí <code>O²⁻(k)</code> từ các đơn chất chuẩn để kiểm soát chặt dấu âm – dương:</p>
          <div class="math-block"><code>ΔH(Mg(r) → Mg²⁺(k) + 2e⁻)</code> = (+148) + (+738) + (+1451) = +2337 kJ/mol<br/><code>ΔH(½O₂(k) + 2e⁻ → O²⁻(k))</code> = (+249) + (−141) + (+798) = +906 kJ/mol<br/>⇒ <code>ΔH<sub>ion khí</sub></code> = (+2337) + (+906) = +3243 kJ/mol</div>
          <p>Thay <code>ΔH<sub>ion khí</sub> = +3243 kJ/mol</code> và <code>Δ<sub>f</sub>H°(MgO, r) = −602 kJ/mol</code> vào biểu thức của <code>U<sub>L</sub></code>:</p>
          <div class="math-block"><code>U<sub>L</sub></code> = (+3243 kJ/mol) − (−602 kJ/mol) = 3243 + 602 = <b>+3845 kJ/mol</b> = <b>3845 kJ/mol</b></div>
          <p>✅ <b>Chốt Bước 3:</b> Năng lượng phân ly mạng lưới tinh thể của magie oxit là <code>U<sub>L</sub> = 3845 kJ/mol</code>.</p>

          <p><b>Bước 4 (Thử lại khép kín vòng tổng bằng 0, Đối chiếu định luật Coulomb Born–Landé &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra tổng vòng kín Hess (<code>∮ ΔH = 0</code>):</b> Đi hết một vòng khép kín <code>Mg(r)+½O₂(k) → Mg²⁺(k)+O²⁻(k) → MgO(r) → Mg(r)+½O₂(k)</code> có tổng biến thiên enthalpy là <code>(+3243) + (−3845) + (+602) = 0 kJ/mol</code> (chính xác tuyệt đối!).</li>
            <li><b>Kiểm chứng quy mô vật lý theo điện tích ion (Born–Landé):</b> Mạng <code>MgO</code> và mạng <code>NaF</code> có cùng kiểu cấu trúc lập phương kiểu <code>NaCl</code> và tổng bán kính ion gần như bằng nhau (<code>r(Mg²⁺) + r(O²⁻) ≈ 212 pm</code> so với <code>r(Na⁺) + r(F⁻) ≈ 235 pm</code>), nhưng vì tích điện tích <code>|z₊ · z₋|</code> của <code>Mg²⁺O²⁻</code> bằng <code>2 × 2 = 4</code> gấp <code>4</code> lần của <code>Na⁺F⁻</code> (<code>1 × 1 = 1</code>, <code>U<sub>L</sub> ≈ 923 kJ/mol</code>), nên <code>U<sub>L</sub>(MgO) = 3845 kJ/mol ≈ 4.17 × U<sub>L</sub>(NaF)</code> — hoàn toàn tương thích định luật Coulomb tinh thể và giải thích vì sao <code>MgO</code> không tan trong nước và chịu nhiệt tới <code>2852 °C</code>!</li>
          </ul>
          <p><b>Kết luận:</b> Năng lượng phân ly mạng lưới tinh thể của <code>MgO</code> là <code>U<sub>L</sub> = 3845 kJ/mol</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Thang Mức Enthalpy Tuyệt Đối lấy mốc H = 0 tại các đơn chất bền):</b> Đây là cách trình bày đồ thị thang năng lượng đặc sản của kỳ thi UKChO (Hội Hóa học Hoàng gia Anh — RSC) giúp triệt tiêu 100% lỗi nhầm dấu giữa <code>U<sub>L</sub></code> và <code>Δ<sub>lat</sub>H°</code>! Gán mức enthalpy gốc <code>H₀ = 0 kJ/mol</code> cho hỗn hợp đơn chất chuẩn <code>[Mg(r) + ½O₂(k)]</code>:</p>
          <ul>
            <li><b>Đáy giếng thế tinh thể <code>MgO(r)</code>:</b> nằm thấp hơn mức gốc một đoạn bằng nhiệt tạo thành chuẩn ⇒ <code>H<sub>đáy</sub> = −602 kJ/mol</code>.</li>
            <li><b>Đỉnh đồi ion khí <code>[Mg²⁺(k) + O²⁻(k)]</code>:</b> nằm cao hơn mức gốc một đoạn bằng tổng các nấc leo lên ⇒ <code>H<sub>đỉnh</sub> = 148 + 738 + 1451 + 249 − 141 + 798 = +3243 kJ/mol</code>.</li>
          </ul>

          <p><b>Bước 2 (Đo khoảng cách thẳng đứng từ Đáy lên Đỉnh chính là năng lượng phân ly mạng lưới U<sub>L</sub>):</b> Theo đúng định nghĩa đề bài <code>MgO(r) [Đáy] ⟶ Mg²⁺(k) + O²⁻(k) [Đỉnh]</code>, biến thiên enthalpy luôn bằng tọa độ mức cuối trừ tọa độ mức đầu:</p>
          <div class="math-block"><code>U<sub>L</sub> = H<sub>đỉnh</sub> − H<sub>đáy</sub></code> = (+3243 kJ/mol) − (−602 kJ/mol) = <b>3845 kJ/mol</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Trong phòng thi UKChO và IChO, đề bài lúc thì hỏi <i>Lattice Dissociation Enthalpy</i> (<code>U<sub>L</sub> &gt; 0</code>, từ Đáy lên Đỉnh), lúc thì hỏi <i>Lattice Formation Enthalpy</i> (<code>Δ<sub>lat</sub>H° &lt; 0</code>, từ Đỉnh xuống Đáy). Với phương pháp đặt hệ tọa độ <code>H<sub>đáy</sub></code> và <code>H<sub>đỉnh</sub></code> của <b>Cách 2</b>, bạn nhìn rõ mồn một tinh thể rắn nằm ở <code>−602</code> và ion khí nằm ở <code>+3243</code>: đi lên là <code>+3845 kJ/mol</code>, đi xuống là <code>−3845 kJ/mol</code>, không bao giờ có chuyện trừ nhầm <code>3243 − 602 = 2641</code>!</p>
        `,
        finalAnswerHtml: 'Năng lượng phân ly mạng lưới tinh thể của <code>MgO</code> là <code>U<sub>L</sub> = 3845 kJ/mol</code>.',
        answerCalcHtml: '<code>ΔH<sub>ion khí</sub> = 148 + 738 + 1451 + (498 ÷ 2) − 141 + 798 = 3243 kJ/mol</code> ⇒ <code>U<sub>L</sub> = 3243 − (−602) = 3845 kJ/mol</code>.',
        answerVerifyHtml: 'Kiểm chứng vòng kín Born–Haber: <code>Δ<sub>f</sub>H°(MgO) = ΔH<sub>ion khí</sub> − U<sub>L</sub> = +3243 − 3845 = −602 kJ/mol</code> (trùng khít nhiệt tạo thành chuẩn của <code>MgO(r)</code> ở 298 K).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Phân tích các bẫy chu trình Born–Haber của MgO trong đề UKChO &amp; Olympic 30/4</div>
          <ul>
            <li><b>Bẫy 1 (Quên chia đôi năng lượng liên kết <code>D(O=O) = +498 kJ/mol</code> cho <code>½ mol O₂</code>):</b> Nếu cộng nguyên <code>+498</code> thay vì <code>+249 kJ/mol</code> sẽ bị dư mất <code>1 mol</code> nguyên tử oxy, dẫn tới đáp số sai <code>4094 kJ/mol</code>!</li>
            <li><b>Bẫy 2 (Đảo dấu sai enthalpy gắn electron thứ hai <code>Δ<sub>eg</sub>H₂ = +798 kJ/mol</code> thành <code>−798</code>, hoặc nhầm giữa <i>ái lực electron EA</i> và <i>enthalpy gắn electron Δ<sub>eg</sub>H</i>):</b> Học sinh quen tay nghĩ "nhận electron luôn tỏa nhiệt" nên đổi <code>+798</code> thành <code>−798</code>, làm sai lệch mất <code>2 × 798 = 1596 kJ/mol</code> dẫn tới đáp số sai <code>2249 kJ/mol</code>!</li>
            <li><b>Bẫy 3 (Cộng thay vì trừ <code>Δ<sub>f</sub>H° = −602 kJ/mol</code> khi chuyển vế):</b> Nếu lấy <code>3243 + (−602)</code> thay vì <code>3243 − (−602)</code> sẽ dẫn tới đáp số sai <code>2641 kJ/mol</code>!</li>
          </ul>
        `
      },

      exam4: {
        title: 'Nghịch Lý Nhiệt Động Muối Giả Định MgCl(r) & Phản Ứng Tự Oxi Hóa – Khử Phân Hủy',
        exam: 'Cambridge Chemistry Challenge (C3L6) & UKChO (RSC Anh Quốc)',
        twistSummary: 'Phá vỡ một ngộ nhận kinh điển của hóa học phổ thông: hợp chất hóa trị I giả định MgCl(r) thực chất có nhiệt tạo thành TỎA NHIỆT (−125 kJ/mol), nhưng vẫn không thể tồn tại vì sụp đổ tự oxi hóa – khử xuống hố thế sâu gấp bội của MgCl₂(r)!',
        answerUnit: 'kJ/mol',
        answerTolerance: { value: -392, relTol: 0.005, absTol: 2 },
        answerPlaceholder: 'Nhập Δ_r H° kèm dấu âm (VD: -392)...',
        acceptedAnswers: ['-392'],
        statementHtml: `
          <p>Nhiều học sinh lầm tưởng rằng muối magie(I) clorua <code>MgCl(r)</code> không tồn tại ở điều kiện thường vì phản ứng tạo thành nó từ đơn chất bị thu nhiệt. Thực tế, khi ước tính chu trình Born–Haber cho phản ứng giả định <code>Mg(r) + ½Cl₂(k)</code> ${rxn('')} <code>MgCl(r)</code> (giả sử mạng kiểu <code>NaCl</code>) từ dữ liệu thực nghiệm gồm: nhiệt thăng hoa <code>Δ<sub>sub</sub>H°(Mg) = +148 kJ/mol</code>, năng lượng ion hóa thứ nhất <code>I₁(Mg) = +738 kJ/mol</code>, nhiệt nguyên tử hóa clo <code>½D(Cl–Cl) = +121 kJ/mol</code>, enthalpy gắn electron của clo <code>Δ<sub>eg</sub>H(Cl) = −349 kJ/mol</code> và enthalpy kết tụ mạng lưới <code>Δ<sub>lat</sub>H°(MgCl) = −783 kJ/mol</code>, ta lại thu được <code>Δ<sub>f</sub>H°(MgCl, r) &lt; 0</code>! Tuy nhiên, biết nhiệt tạo thành chuẩn của muối hóa trị II quen thuộc là <code>Δ<sub>f</sub>H°(MgCl₂, r) = −642 kJ/mol</code>.</p>
          <p>Hãy tính biến thiên enthalpy chuẩn <code>Δ<sub>r</sub>H°</code> (theo đơn vị <code>kJ/mol</code>, ghi rõ dấu âm nếu tỏa nhiệt) của phản ứng tự oxi hóa – khử <code>2MgCl(r) ⟶ Mg(r) + MgCl₂(r)</code> giải thích vì sao <code>MgCl(r)</code> phân hủy tức thời.</p>
        `,
        hints: [
          'Bước đầu tiên, cộng thẳng 5 đại lượng của chu trình Born–Haber để tìm <code>Δ<sub>f</sub>H°(MgCl, r)</code> — chú ý đề đã cho sẵn <code>½D(Cl–Cl) = +121 kJ/mol</code> (đừng chia 2 lần nữa!) và <code>Δ<sub>lat</sub>H°(MgCl) = −783 kJ/mol</code> (đã mang dấu âm của quá trình kết tụ mạng!).',
          'Nhiệt tạo thành chuẩn của đơn chất bền <code>Mg(r)</code> ở <code>298 K</code> bằng <code>0 kJ/mol</code>.',
          'Áp dụng hệ quả định luật Hess cho phản ứng <code>2MgCl(r) ⟶ Mg(r) + MgCl₂(r)</code>: <code>Δ<sub>r</sub>H° = [0 + Δ<sub>f</sub>H°(MgCl₂, r)] − 2 · Δ<sub>f</sub>H°(MgCl, r)</code> (cẩn thận nhân hệ số <code>2</code> cho <code>MgCl</code>!).'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Đây là một trong những bài toán tư duy hóa vô cơ sâu sắc và nổi tiếng nhất của đề thi <b>Cambridge Chemistry Challenge (C3L6)</b>! Vì sao magie tốn thêm tới <code>I₂ = +1451 kJ/mol</code> để bứt electron thứ hai mà tự nhiên vẫn chọn <code>MgCl₂</code> chứ tuyệt đối không dừng lại ở <code>MgCl</code>? Nếu chỉ so sánh <code>MgCl(r)</code> với các đơn chất <code>Mg(r) + ½Cl₂(k)</code>, phép cộng Born–Haber cho thấy <code>Δ<sub>f</sub>H°(MgCl, r) = −125 kJ/mol &lt; 0</code> — nghĩa là <code>MgCl(r)</code> <b>bền hơn đơn chất</b> và hoàn toàn không tự phân hủy ngược về <code>Mg + ½Cl₂</code>! Nhưng trong nhiệt động học, một pha trung gian chỉ thực sự sống sót nếu nó nằm thấp hơn <b>dây cung nối hai pha lân cận</b> (điều kiện lồi nhiệt động / giản đồ Frost): khi hai phân tử <code>Mg⁺Cl⁻</code> đứng cạnh nhau trong mạng rắn, chỉ cần một ion <code>Mg⁺</code> nhường nốt electron cho ion <code>Mg⁺</code> bên cạnh (<code>2Mg⁺ → Mg⁰ + Mg²⁺</code>), năng lượng mạng lưới khổng lồ của <code>Mg²⁺(Cl⁻)₂</code> sẽ giải phóng một lượng nhiệt cực lớn đè bẹp hoàn toàn trạng thái <code>MgCl</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Đọc kỹ ký hiệu đề cho để tính đúng Δ<sub>f</sub>H°(MgCl, r) = −125 kJ/mol):</b> Đề đã cho sẵn <code>½D(Cl–Cl) = +121 kJ/mol</code> (không chia 2 nữa!) và <code>Δ<sub>lat</sub>H°(MgCl) = −783 kJ/mol</code> (chiều tạo mạng âm) ⇒ <code>Δ<sub>f</sub>H°(MgCl, r) = 148 + 738 + 121 − 349 − 783 = −125 kJ/mol</code>.</li>
            <li><b>Mở khóa 2 (Áp dụng định luật Hess cho phản ứng tự oxi hóa – khử 2MgCl → Mg + MgCl₂):</b> Nhớ hệ số hợp thức <code>2</code> đứng trước <code>MgCl(r)</code> và <code>Δ<sub>f</sub>H°(Mg, r) = 0</code> ⇒ <code>Δ<sub>r</sub>H° = Δ<sub>f</sub>H°(MgCl₂, r) − 2 · Δ<sub>f</sub>H°(MgCl, r)</code>.</li>
            <li><b>Mở khóa 3 (Kiểm soát dấu trừ hai số âm):</b> <code>Δ<sub>r</sub>H° = (−642) − 2 × (−125) = −642 + 250 = −392 kJ/mol</code> (tỏa nhiệt cực mạnh!).</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra định nghĩa dấu của từng số hạng Born–Haber &amp; Đơn chất chuẩn):</b></p>
          <ul>
            <li>Các số hạng sơ cấp tạo thành <code>1 mol</code> muối giả định <code>MgCl(r)</code> từ <code>Mg(r) + ½Cl₂(k)</code> (tất cả theo <code>kJ/mol</code>): <code>Δ<sub>sub</sub>H°(Mg) = +148</code>; <code>I₁(Mg) = +738</code>; nhiệt nguyên tử hóa tạo <code>1 mol Cl(k)</code> đã cho trực tiếp là <code>½D(Cl–Cl) = +121</code>; enthalpy gắn electron <code>Δ<sub>eg</sub>H(Cl) = −349</code>; enthalpy <b>tạo mạng lưới</b> (chiều kết tụ <code>Mg⁺(k) + Cl⁻(k) ⟶ MgCl(r)</code>) đã mang dấu âm <code>Δ<sub>lat</sub>H°(MgCl) = −783</code>.</li>
            <li>Nhiệt tạo thành chuẩn đã biết ở <code>298 K</code>: <code>Δ<sub>f</sub>H°(MgCl₂, r) = −642 kJ/mol</code> và đối với đơn chất kim loại ở trạng thái bền <code>Δ<sub>f</sub>H°(Mg, r) = 0 kJ/mol</code>.</li>
            <li>Phản ứng tự oxi hóa – khử (<i>disproportionation</i>) cần xét: <code>2MgCl(r)</code> ${rxn('')} <code>Mg(r) + MgCl₂(r)</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Mọi đại lượng tạo <code>1 mol MgCl(r)</code> đã ở đúng chiều thuận tạo thành (không chia đôi lại <code>+121</code> và giữ nguyên dấu âm của <code>−783</code>).</p>

          <p><b>Bước 2 (Thiết lập biểu thức chu trình Born–Haber cho MgCl(r) &amp; Hệ thức Hess cho phản ứng tự phân hủy):</b></p>
          <p>Áp dụng định luật Hess cộng toàn bộ 5 bước sơ cấp của chu trình Born–Haber từ <code>Mg(r) + ½Cl₂(k)</code> đến <code>MgCl(r)</code>:</p>
          <div class="math-block"><code>Δ<sub>f</sub>H°(MgCl, r) = Δ<sub>sub</sub>H°(Mg) + I₁(Mg) +</code> ${frac('1', '2')}<code>D(Cl–Cl) + Δ<sub>eg</sub>H(Cl) + Δ<sub>lat</sub>H°(MgCl)</code></div>
          <p>Tiếp theo, áp dụng công thức tính biến thiên enthalpy chuẩn của phản ứng từ nhiệt tạo thành chuẩn của các sản phẩm trừ đi các chất đầu (nhân đúng hệ số hợp thức <code>2</code> của <code>MgCl</code>):</p>
          <div class="math-block"><code>Δ<sub>r</sub>H° = [Δ<sub>f</sub>H°(Mg, r) + Δ<sub>f</sub>H°(MgCl₂, r)] − 2 · Δ<sub>f</sub>H°(MgCl, r)</code></div>
          <ul>
            <li>Lưu ý biến thiên entropy <code>Δ<sub>r</sub>S°</code> của phản ứng pha rắn toàn phần <code>2MgCl(r) ⟶ Mg(r) + MgCl₂(r)</code> rất nhỏ (<code>TΔ<sub>r</sub>S° ≈ 0</code> ở <code>298 K</code>), nên <code>Δ<sub>r</sub>G° ≈ Δ<sub>r</sub>H°</code> quyết định toàn bộ chiều tự diễn biến!</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Hai phương trình nối tiếp xác định trọn vẹn cả tính bền so với đơn chất lẫn tính bất bền tự oxi hóa – khử của <code>MgCl(r)</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm dấu):</b></p>
          <p>Trước tiên, tính nhiệt tạo thành chuẩn của muối giả định <code>MgCl(r)</code> (gom nhóm các bước thu nhiệt và các bước tỏa nhiệt để tránh nhầm lẫn):</p>
          <div class="math-block"><code>Δ<sub>f</sub>H°(MgCl, r)</code> = (+148 + 738 + 121) + (−349 − 783) = (+1007) + (−1132) = −125 kJ/mol</div>
          <p>Kết quả <code>−125 kJ/mol &lt; 0</code> xác nhận sự tạo thành <code>MgCl(r)</code> từ đơn chất là tỏa nhiệt. Bây giờ thay <code>Δ<sub>f</sub>H°(MgCl, r) = −125 kJ/mol</code>, <code>Δ<sub>f</sub>H°(Mg, r) = 0</code> và <code>Δ<sub>f</sub>H°(MgCl₂, r) = −642 kJ/mol</code> vào biểu thức <code>Δ<sub>r</sub>H°</code>:</p>
          <div class="math-block"><code>Δ<sub>r</sub>H°</code> = [0 + (−642 kJ/mol)] − 2 × (−125 kJ/mol) = −642 + 250 = <b>−392 kJ/mol</b></div>
          <p>✅ <b>Chốt Bước 3:</b> Phản ứng tự oxi hóa – khử <code>2MgCl(r) ⟶ Mg(r) + MgCl₂(r)</code> tỏa nhiệt cực mạnh với <code>Δ<sub>r</sub>H° = −392 kJ/mol</code>.</p>

          <p><b>Bước 4 (Thử lại bằng so sánh mức năng lượng 2 mol hệ, Giải thích toàn diện nghịch lý &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm chứng trực quan trên cùng hệ quy chiếu khối lượng <code>(2 mol Mg + 1 mol Cl₂)</code>:</b> Nếu <code>2 mol Mg(r) + 1 mol Cl₂(k)</code> dừng ở trạng thái <code>2 mol MgCl(r)</code>, hệ chỉ hạ năng lượng xuống mức <code>2 × (−125) = −250 kJ</code>. Nhưng nếu hệ chuyển sang trạng thái <code>[1 mol Mg(r) + 1 mol MgCl₂(r)]</code> (cùng chứa đúng <code>2 Mg</code> và <code>2 Cl</code>!), năng lượng của hệ hạ sâu xuống tận mức <code>0 + (−642) = −642 kJ</code>! Khoảng sụt năng lượng thêm là <code>(−642) − (−250) = −392 kJ</code>.</li>
            <li><b>Ý nghĩa hóa học cốt lõi:</b> Ngay cả khi tổng hợp được <code>MgCl(r)</code> ở trung gian, nó nằm trên một "sườn dốc không rào cản" cao hơn sản phẩm tự phân hủy tới <code>392 kJ/mol</code> (tức <code>196 kJ</code> trên mỗi mol <code>MgCl</code>), nên lập tức tự oxi hóa – khử thành bụi kim loại <code>Mg</code> và tinh thể <code>MgCl₂</code> bền vững!</li>
          </ul>
          <p><b>Kết luận:</b> Biến thiên enthalpy chuẩn của phản ứng là <code>Δ<sub>r</sub>H° = −392 kJ/mol</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Tổ hợp tuyến tính hai phương trình phản ứng để khử trực tiếp khí Cl₂ mà không cần nhớ quy tắc sản phẩm trừ chất đầu):</b> Viết tường minh hai phương trình nhiệt hóa học chứa <code>Cl₂(k)</code>:</p>
          <div class="math-block">(1) <code>Mg(r) + ½Cl₂(k) ⟶ MgCl(r)</code> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <code>ΔH₁ = 148 + 738 + 121 − 349 − 783 = −125 kJ/mol</code><br/>(2) <code>Mg(r) + Cl₂(k) ⟶ MgCl₂(r)</code> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <code>ΔH₂ = −642 kJ/mol</code></div>

          <p><b>Bước 2 (Thực hiện phép tổ hợp đại số (2) − 2 × (1) để triệt tiêu hoàn toàn Cl₂(k)):</b> Đảo ngược phương trình (1) và nhân hệ số <code>2</code> được <code>2MgCl(r) ⟶ 2Mg(r) + Cl₂(k)</code> có <code>ΔH = −2 · ΔH₁ = −2 × (−125) = +250 kJ/mol</code>; cộng trực tiếp với phương trình (2) (rút gọn <code>Cl₂(k)</code> ở hai vế và rút gọn <code>1 Mg(r)</code> ở vế trái với <code>2 Mg(r)</code> ở vế phải còn <code>1 Mg(r)</code>):</p>
          <div class="math-block"><code>2MgCl(r) ⟶ Mg(r) + MgCl₂(r)</code> &nbsp; ⇒ &nbsp; <code>Δ<sub>r</sub>H° = ΔH₂ − 2 · ΔH₁</code> = (−642) + (+250) = <b>−392 kJ/mol</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Phép khử đại số <code>(2) − 2×(1)</code> của <b>Cách 2</b> là quy chuẩn trình bày an toàn tuyệt đối trong các bài toán nhiệt động hợp chất giả định của Cambridge C3L6 &amp; UKChO (như xét tính bền của <code>CaF(r)</code>, <code>AlCl(r)</code>, <code>CuF(r)</code> hay giải thích vì sao <code>MgCl₃(r)</code> không tồn tại do <code>I₃(Mg) = +7733 kJ/mol</code> phá vỡ vỏ khí hiếm Neon!). Bằng cách viết tường minh phép đảo chiều <code>+250 kJ/mol</code> trước khi cộng <code>−642 kJ/mol</code>, bạn không bao giờ bị vấp lỗi dấu trừ kép <code>− 2 × (−125)</code>!</p>
        `,
        finalAnswerHtml: 'Biến thiên enthalpy chuẩn của phản ứng tự oxi hóa – khử là <code>Δ<sub>r</sub>H° = −392 kJ/mol</code>.',
        answerCalcHtml: '<code>Δ<sub>f</sub>H°(MgCl, r) = 148 + 738 + 121 − 349 − 783 = −125 kJ/mol</code>; <code>Δ<sub>r</sub>H° = Δ<sub>f</sub>H°(MgCl₂) − 2·Δ<sub>f</sub>H°(MgCl) = −642 − 2 × (−125) = −392 kJ/mol</code>.',
        answerVerifyHtml: 'Kiểm chứng trên cùng <code>2 mol Mg + 1 mol Cl₂</code>: trạng thái <code>2 MgCl(r)</code> ở mức <code>−250 kJ</code>, trạng thái <code>Mg(r) + MgCl₂(r)</code> ở mức <code>−642 kJ</code> ⇒ chuyển từ <code>2 MgCl(r)</code> sang <code>Mg(r) + MgCl₂(r)</code> giải phóng <code>−642 − (−250) = −392 kJ/mol</code>.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Phân tích các bẫy nhiệt động muối giả định MgCl trong đề Cambridge C3L6 &amp; UKChO</div>
          <ul>
            <li><b>Bẫy 1 (Quên nhân hệ số <code>2</code> cho <code>Δ<sub>f</sub>H°(MgCl, r)</code> trong phản ứng <code>2MgCl ⟶ Mg + MgCl₂</code>):</b> Nếu tính <code>(−642) − (−125)</code> mà quên hệ số <code>2</code> của <code>MgCl</code> sẽ dẫn tới đáp số sai <code>−517 kJ/mol</code>!</li>
            <li><b>Bẫy 2 (Chia đôi một lần nữa giá trị <code>½D(Cl–Cl) = +121 kJ/mol</code> thành <code>+60.5 kJ/mol</code>):</b> Khác với Bài 3 cho <code>D(O=O) = +498</code>, ở bài này đề đã ghi rõ <code>1/2 D(Cl–Cl) = +121 kJ/mol</code> (vì <code>D(Cl–Cl) = +242 kJ/mol</code>)! Nếu chia đôi thêm lần nữa sẽ làm <code>Δ<sub>f</sub>H°(MgCl) = −185.5</code>, dẫn tới đáp số sai <code>−271 kJ/mol</code>!</li>
            <li><b>Bẫy 3 (Quên ghi dấu âm <code>−</code> của phản ứng tỏa nhiệt hoặc đảo dấu sai <code>Δ<sub>lat</sub>H° = −783 kJ/mol</code>):</b> Đề yêu cầu rõ "ghi rõ dấu âm nếu tỏa nhiệt" nên điền <code>392</code> dương là sai quy ước nhiệt động (<code>+392 kJ/mol</code> sẽ mang ý nghĩa <code>MgCl</code> bền vững không tự phân hủy!).</li>
          </ul>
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
      curriculumRank: 3,
      traditions: ['vn', 'ru_eu'],
      topic: 'Chuyên đề 03: Bảo Toàn Electron & Quy Đổi Nguyên Tử Hỗn Hợp Fe–Cu–O–S Với Axit Oxi Hóa',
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Khi oxi hóa không hoàn toàn bột sắt trong không khí rồi hòa tan hỗn hợp <code>4</code> chất rắn (<code>Fe, FeO, Fe₃O₄, Fe₂O₃</code>) vào <code>HNO₃</code> loãng dư, nếu viết 4 phương trình phân tử độc lập ta sẽ rơi vào bẫy thiếu phương trình (4 ẩn số mol rắn nhưng chỉ có 2 dữ kiện định lượng!). Bản chất vật lý sâu xa ở đây là <b>tổng số electron trao đổi là một hàm trạng thái</b>: nó chỉ phụ thuộc vào mức số oxi hóa đầu (<code>Fe⁰, O₂⁰, N⁺⁵</code>) và mức số oxi hóa cuối (<code>Fe⁺³, O⁻², N⁺²</code>), hoàn toàn độc lập với việc oxy phân bố thành những oxit sắt trung gian nào trong hỗn hợp <code>X</code>.</p>
        <ol>
          <li><b>Mở khóa 1 (Quy đổi nguyên tử bảo toàn thành phần nguyên tố):</b> Tưởng tượng tách toàn bộ liên kết hóa học trong <code>m gam</code> hỗn hợp <code>X</code> thành hai "kho nguyên tử" ở số oxi hóa <code>0</code>: kho <code>Fe⁰</code> (giữ nguyên <code>16.8 ÷ 56 = 0.30 mol</code> ban đầu) và kho nguyên tử <code>O⁰</code> đã hấp thụ từ không khí (gọi là <code>x mol</code>, nên <code>m = 16.8 + 16x</code>).</li>
          <li><b>Mở khóa 2 (Kiểm tra trạng thái oxi hóa kịch trần của sắt):</b> Vì <code>HNO₃</code> loãng được dùng <b>dư</b> và đun nóng, không còn kim loại dư khử ngược nên <code>100%</code> nguyên tử sắt bắt buộc kết thúc ở mức cao nhất <code>Fe⁺³</code> trong muối <code>Fe(NO₃)₃</code>.</li>
          <li><b>Mở khóa 3 (Thiết lập cán cân thu – phát electron toàn trình):</b> Xét xuyên suốt cả 2 giai đoạn, nguồn phát electron duy nhất là <code>0.30 mol Fe⁰ → Fe⁺³ + 3e</code> (<code>0.90 mol e</code>), được chia trọn cho hai chất nhận là oxy không khí (<code>O⁰ + 2e → O⁻²</code>) và nitơ axit (<code>N⁺⁵ + 3e → N⁺²</code> trong <code>NO</code>).</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Quy đổi (Fe, O) + BTe ★',
          title: 'Phương pháp quy đổi nguyên tử và bảo toàn electron toàn trình 2 giai đoạn',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Đổi đơn vị chuẩn IUPAC 25 °C – 1 bar &amp; Thiết lập mô hình quy đổi):</b></p>
            <ul>
              <li>Số mol sắt kim loại ban đầu: <code>n(Fe) = 16.8 g ÷ 56 g/mol = 0.30 mol</code> (bảo toàn nguyên tố Sắt cho thấy tổng số mol nguyên tử <code>Fe</code> nằm trong hỗn hợp <code>X</code> cũng bằng đúng <code>0.30 mol</code>).</li>
              <li>Số mol khí <code>NO</code> thoát ra ở điều kiện chuẩn mới (<code>25 °C = 298.15 K, 1 bar = 100 kPa</code> với thể tích mol chuẩn <code>V<sub>m</sub> = 24.79 L/mol</code>): <code>n(NO) = 2.479 L ÷ 24.79 L/mol = 0.10 mol</code>.</li>
              <li>Quy đổi hỗn hợp <code>X</code> (gồm <code>Fe, FeO, Fe₃O₄, Fe₂O₃</code>) về hai đơn chất nguyên tử tương đương là <code>Fe⁰ (0.30 mol)</code> và <code>O⁰ (x mol, x &gt; 0)</code>. Theo định luật bảo toàn khối lượng: <code>m<sub>X</sub> = m<sub>Fe</sub> + m<sub>O</sub> = 16.8 + 16x</code> (gam).</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Hỗn hợp <code>X</code> gồm <code>0.30 mol Fe</code> và <code>x mol O</code>; sản phẩm khử duy nhất của <code>HNO₃</code> là <code>0.10 mol NO</code>.</p>

            <p><b>Bước 2 (Áp dụng định luật bảo toàn electron toàn trình &amp; Lập hệ thức chữ tường minh):</b></p>
            <p>Vì dung dịch <code>HNO₃</code> dùng dư nên toàn bộ sắt sau cùng tồn tại duy nhất ở dạng cation <code>Fe³⁺</code>, toàn bộ oxy từ không khí nằm ở mức <code>O⁻²</code> (trong <code>H₂O</code> sau khi oxit tan hết), còn <code>NO</code> là sản phẩm khử duy nhất của <code>N⁺⁵</code>. Xét các bán phản ứng thay đổi số oxi hóa từ đầu thí nghiệm 1 đến cuối thí nghiệm 2:</p>
            <div class="math-block">• Quá trình nhường electron: &nbsp; <code>Fe⁰</code> ${rxn('')} <code>Fe⁺³ + 3e</code> &nbsp;&nbsp; ⇒ &nbsp; <code>n<sub>e</sub>(nhường) = 3 · n(Fe)</code><br/>• Quá trình nhận electron: &nbsp; <code>O⁰ + 2e</code> ${rxn('')} <code>O⁻²</code> &nbsp; và &nbsp; <code>N⁺⁵ + 3e</code> ${rxn('')} <code>N⁺² (NO)</code></div>
            <p>Theo định luật bảo toàn electron toàn trình (<code>∑n<sub>e</sub>(nhường) = ∑n<sub>e</sub>(nhận)</code>), ta thiết lập được phương trình chữ khóa chặt ba đại lượng:</p>
            <div class="math-block">3 · <code>n(Fe)</code> = 2 · <code>n(O)</code> + 3 · <code>n(NO)</code></div>
            <ul>
              <li><code>3 · n(Fe)</code> là tổng quỹ electron tối đa mà bột sắt ban đầu nhường khi tiến lên <code>Fe³⁺</code>.</li>
              <li><code>2 · n(O) = 2x</code> là phần electron đã chuyển cho oxy không khí ở giai đoạn đốt nóng tạo các oxit sắt.</li>
              <li><code>3 · n(NO)</code> là phần electron còn lại trong <code>X</code> chuyển tiếp cho <code>HNO₃</code> ở giai đoạn hòa tan axit.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Phương trình bảo toàn electron là <code>3 · n(Fe) = 2x + 3 · n(NO)</code>.</p>

            <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
            <p>Rút ẩn <code>x = n(O)</code> từ phương trình bảo toàn electron và thay các giá trị số mol <code>n(Fe) = 0.30 mol</code>, <code>n(NO) = 0.10 mol</code>:</p>
            <div class="math-block">2<code>x</code> = 3 · <code>n(Fe)</code> − 3 · <code>n(NO)</code> = 3 × 0.30 − 3 × 0.10 = 0.90 − 0.30 = 0.60 mol<br/>⇒ <code>x</code> = ${frac('0.60', '2')} = 0.30 mol (nguyên tử <code>O</code>)</div>
            <p>Thay <code>x = 0.30 mol</code> (với khối lượng mol nguyên tử oxy <code>M<sub>O</sub> = 16.0 g/mol</code>) vào biểu thức bảo toàn khối lượng của hỗn hợp <code>X</code>:</p>
            <div class="math-block"><code>m</code> = <code>m(Fe) + m(O)</code> = 16.8 g + (0.30 mol × 16.0 g/mol) = 16.8 g + 4.8 g = <b>21.6 g</b></div>
            <p>✅ <b>Chốt Bước 3:</b> Lượng oxy đã kết hợp với sắt là <code>0.30 mol</code> (<code>4.8 g</code>), cho khối lượng hỗn hợp rắn <code>m = 21.6 g</code>.</p>

            <p><b>Bước 4 (Thử lại bằng ngân sách proton H⁺, Kiểm tra tổ hợp oxit thực tế &amp; Kết luận):</b></p>
            <ul>
              <li><b>Kiểm tra chéo bằng bảo toàn Nitơ và phân bổ proton <code>H⁺</code>:</b> Tổng số mol <code>HNO₃</code> đã phản ứng bằng <code>n(NO₃⁻ trong Fe(NO₃)₃) + n(NO) = 3(0.30) + 0.10 = 1.00 mol H⁺</code>. Mặt khác, công thức phân bổ <code>H⁺</code> hòa tan oxit tạo <code>NO</code> yêu cầu <code>n(H⁺) = 2·n(O<sub>oxit</sub>) + 4·n(NO) = 2(0.30) + 4(0.10) = 0.60 + 0.40 = 1.00 mol</code> (khớp 100%!).</li>
              <li><b>Thử với một tổ hợp 4 chất rắn thực tế của hỗn hợp <code>X</code>:</b> Xét mẫu cụ thể gồm <code>0.07 mol Fe</code> + <code>0.05 mol FeO</code> + <code>0.04 mol Fe₃O₄</code> + <code>0.03 mol Fe₂O₃</code>. Kiểm toán: tổng sắt <code>n(Fe) = 0.07 + 0.05 + 3(0.04) + 2(0.03) = 0.30 mol</code> (ứng với <code>16.8 g Fe</code> đầu); tổng oxy <code>n(O) = 0.05 + 4(0.04) + 3(0.03) = 0.30 mol</code>; tổng khối lượng <code>m = 0.07(56) + 0.05(72) + 0.04(232) + 0.03(160) = 3.92 + 3.60 + 9.28 + 4.80 = 21.60 g</code>; và khi hòa tan vào <code>HNO₃</code> loãng dư nhường <code>3(0.07) + 1(0.05) + 1(0.04) + 0(0.03) = 0.30 mol e</code>, giải phóng chính xác <code>0.30 ÷ 3 = 0.10 mol NO</code>!</li>
            </ul>
            <p><b>Kết luận:</b> Khối lượng của hỗn hợp rắn <code>X</code> là <code>m = 21.6 g</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Ghép hợp thức tương đương',
          title: 'Phương pháp số oxi hóa trung bình của sắt và công thức tuyến tính 0.7m + 5.6nₑ',
          bodyHtml: `
            <p><b>Bước 1 (Xác định số oxi hóa trung bình của nguyên tố Sắt trong hỗn hợp X):</b> Khi hòa tan <code>X</code> vào <code>HNO₃</code> dư, chỉ riêng giai đoạn 2 trao đổi đúng <code>n<sub>e</sub>(GĐ2) = 3 · n(NO) = 3 × 0.10 = 0.30 mol e</code> để đẩy toàn bộ <code>0.30 mol</code> nguyên tử sắt từ mức oxi hóa trung bình <code>+k̄</code> trong <code>X</code> lên mức <code>+3</code>. Do đó độ tăng số oxi hóa trung bình mỗi mol sắt ở giai đoạn 2 là <code>3 − k̄ = 0.30 ÷ 0.30 = 1.00 ⇒ k̄ = +2.00</code>!</p>

            <p><b>Bước 2 (Quy hỗn hợp X về công thức hợp thức tương đương duy nhất FeO):</b> Vì sắt trong <code>X</code> có số oxi hóa trung bình đúng bằng <code>+2</code> còn oxy ở mức <code>−2</code>, tỉ lệ mol nguyên tử toàn cục trong <code>X</code> là <code>n(Fe) : n(O) = 1 : 1</code>. Nghĩa là toàn bộ hỗn hợp 4 chất rắn <code>X</code> tương đương hoàn toàn về mặt khối lượng và thành phần nguyên tố với <code>0.30 mol FeO</code> (<code>M = 56 + 16 = 72 g/mol</code>):</p>
            <div class="math-block"><code>m<sub>X</sub></code> = <code>n(Fe) × M(FeO)</code> = 0.30 mol × 72.0 g/mol = <b>21.6 g</b><br/>(Hoặc từ hệ thức tổng quát: <code>m<sub>Fe</sub> = 0.7 · m<sub>X</sub> + 5.6 · n<sub>e</sub></code> ⇒ <code>m<sub>X</sub></code> = ${frac('16.8 − 5.6 × 0.30', '0.7')} = ${frac('15.12', '0.7')} = <b>21.6 g</b>)</div>

            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Công thức bất biến <code>m<sub>Fe</sub> = 0.7 · m<sub>X</sub> + 5.6 · n<sub>e</sub>(khí)</code> ở <b>Cách 2</b> được chứng minh trực tiếp từ Cách 1 bằng cách thế <code>n(O) = (m<sub>X</sub> − m<sub>Fe</sub>) ÷ 16</code> vào <code>3(m<sub>Fe</sub> ÷ 56) = 2[(m<sub>X</sub> − m<sub>Fe</sub>) ÷ 16] + n<sub>e</sub></code>, chuyển vế gom <code>m<sub>Fe</sub></code> được <code>(3/56 + 1/8) · m<sub>Fe</sub> = (1/8) · m<sub>X</sub> + n<sub>e</sub> ⇔ (10/56) · m<sub>Fe</sub> = (1/8) · m<sub>X</sub> + n<sub>e</sub></code>; nhân cả hai vế với <code>5.6 = 56/10</code> thu được chính xác <code>m<sub>Fe</sub> = 0.7 · m<sub>X</sub> + 5.6 · n<sub>e</sub></code>. Trong các vòng thi trắc nghiệm tốc độ cao hoặc kiểm tra đáp án tự luận Olympic 30/4, hệ thức tuyến tính này giúp bấm máy ra kết quả chính xác chỉ trong 5 giây!</p>
          `
        },
        {
          tab: 'Cách 3: Bảo toàn H⁺ và nguyên tố',
          title: 'Phương pháp bất biến phân bổ proton H⁺ và bảo toàn nguyên tố Nitơ – Sắt',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập bất biến bảo toàn nguyên tố N và phân bổ proton H⁺ trong môi trường HNO₃ dư):</b> Vì toàn bộ <code>n(Fe) = 16.8 ÷ 56 = 0.30 mol</code> chuyển định lượng thành muối duy nhất <code>Fe(NO₃)₃</code> (<code>0.30 mol</code>, khóa <code>3 × 0.30 = 0.90 mol</code> gốc <code>NO₃⁻</code>) và <code>N⁺⁵</code> chỉ tạo sản phẩm khử duy nhất là <code>n(NO) = 2.479 ÷ 24.79 = 0.10 mol</code>, bảo toàn nguyên tố Nitơ xác định chính xác tổng lượng axit đã tham gia phản ứng là <code>n(HNO₃)<sub>pư</sub> = n(H⁺)<sub>pư</sub> = 3·n(Fe) + n(NO)</code>. Mặt khác, toàn bộ proton <code>H⁺</code> phản ứng chỉ đi vào hai kênh tạo nước (<code>O<sub>(oxit)</sub> + 2H⁺ ⟶ H₂O</code> và <code>4H⁺ + NO₃⁻ + 3e ⟶ NO↑ + 2H₂O</code>), thiết lập đẳng thức đóng không cần đếm số oxi hóa của sắt:</p>
            <div class="math-block"><code>n(H⁺)<sub>pư</sub></code> = 3·<code>n(Fe)</code> + <code>n(NO)</code> = 2·<code>n(O<sub>oxit</sub>)</code> + 4·<code>n(NO)</code> &nbsp; ⇒ &nbsp; <code>n(O<sub>oxit</sub>)</code> = ${frac('3·n(Fe) − 3·n(NO)', '2')}</div>

            <p><b>Bước 2 (Thay số định lượng tìm số mol nguyên tử Oxy trong X và tổng khối lượng m):</b> Thế <code>n(Fe) = 0.30 mol</code> và <code>n(NO) = 0.10 mol</code> trực tiếp vào hệ thức phân bổ proton ở Bước 1, không qua bất kỳ bước làm tròn trung gian nào:</p>
            <div class="math-block"><code>n(H⁺)<sub>pư</sub></code> = 3 × 0.30 + 0.10 = 1.00 mol &nbsp; ⇒ &nbsp; <code>n(O<sub>oxit</sub>)</code> = ${frac('1.00 − 4 × 0.10', '2')} = 0.30 mol<br/>⇒ <code>m<sub>X</sub></code> = <code>m<sub>Fe</sub></code> + 16 × <code>n(O<sub>oxit</sub>)</code> = 16.8 g + 16.0 g/mol × 0.30 mol = 16.8 + 4.8 = <b>21.6 g</b></div>

            <p><b>Bước 3 (Đối chiếu với Cách 1–2 &amp; Khi nào nên ưu tiên Cách 3 trong phòng thi IChO / USNCO / HSGQG):</b> Nếu trừ vế theo vế <code>n(NO)</code> ở hai biểu thức của <code>n(H⁺)<sub>pư</sub></code>, đẳng thức proton rút gọn chính xác về phương trình bảo toàn electron <code>3·n(Fe) = 2·n(O) + 3·n(NO)</code> của Cách 1 và hệ thức <code>m<sub>Fe</sub> = 0.7m<sub>X</sub> + 5.6n<sub>e</sub></code> của Cách 2. Trong các đề thi HSGQG / Olympic 30/4 có <b>hỗn hợp nhiều axit</b> (như hòa tan oxit sắt trong <code>HCl + KNO₃</code> hoặc <code>H₂SO₄ + KNO₃</code> giới hạn lượng <code>H⁺</code>) hoặc khi đề bài cho biết số mol <code>HNO₃</code> phản ứng thay vì thể tích khí, <b>Cách 3 (kiểm toán quỹ proton <code>n(H⁺) = 2n<sub>O</sub> + 4n<sub>NO</sub> + 2n<sub>NO₂</sub> + 10n<sub>N₂O</sub> + 12n<sub>N₂</sub> + 10n<sub>NH₄⁺</sub></code>)</b> là công cụ duy nhất khóa chặt chất thiếu – chất dư mà bảo toàn electron đơn thuần không nhìn thấy!</p>
          `
        }
      ],
      finalAnswerHtml: 'Khối lượng hỗn hợp oxit và sắt <code>X</code> là <code>m = 21.6 g</code>.',
      answerCalcHtml: '<code>n(Fe) = 16.8 ÷ 56 = 0.30 mol</code>; <code>n(NO) = 2.479 ÷ 24.79 = 0.10 mol</code>; bảo toàn electron <code>2·n(O) = 3(0.30) − 3(0.10) = 0.60 ⇒ n(O) = 0.30 mol ⇒ m = 16.8 + 0.30 × 16 = 21.6 g</code>.',
      answerVerifyHtml: 'Kiểm tra ngược bằng hệ thức tuyến tính <code>m<sub>Fe</sub> = 0.7·m<sub>X</sub> + 5.6·n<sub>e</sub> = 0.7(21.6) + 5.6(0.30) = 15.12 + 1.68 = 16.80 g</code> và bảo toàn <code>H⁺</code>: <code>n(HNO₃) = 3(0.30) + 0.10 = 1.00 mol = 2(0.30) + 4(0.10)</code> (khớp tuyệt đối 100%).',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp trong đề Olympic 30/4 &amp; Chuyên THPT</div>
        <ul>
          <li><b>Bẫy 1 (Chia thể tích khí ở đkc mới <code>25 °C, 1 bar</code> cho hằng số cũ <code>22.4 L/mol</code>):</b> Theo chuẩn IUPAC và Chương trình GDPT 2018, ở <code>25 °C, 1 bar</code> một mol khí lý tưởng chiếm <code>24.79 L/mol</code>. Nếu chia nhầm <code>2.479 ÷ 22.4 = 0.11067 mol NO</code> sẽ tính ra <code>n(O) = 0.284 mol</code>, dẫn tới đáp số sai <code>21.34 g</code>!</li>
          <li><b>Bẫy 2 (Nhầm hệ số trao đổi electron của nguyên tử <code>O</code> với phân tử <code>O₂</code>):</b> Khi đã quy đổi khối lượng theo nguyên tử <code>O</code> (<code>m = 16.8 + 16x</code>), mỗi <b>1 nguyên tử</b> <code>O⁰</code> chỉ nhận <b>2 electron</b> (<code>O⁰ + 2e → O⁻²</code>). Nhiều học sinh viết <code>4x</code> (của phân tử <code>O₂ + 4e</code>) nhưng lại nhân khối lượng với <code>16</code> thay vì <code>32</code>, làm lượng oxy hụt một nửa và dẫn tới đáp số sai <code>19.2 g</code>!</li>
          <li><b>Bẫy 3 (Quên kiểm tra xem <code>HNO₃</code> dư hay sắt dư):</b> Ở bài này <code>HNO₃</code> dư nên toàn bộ sắt lên <code>Fe³⁺</code> (<code>3e</code>); nhưng nếu đề đổi thành <i>"sau phản ứng còn 2.8 g kim loại không tan"</i> thì dung dịch cuối chỉ chứa muối <code>Fe²⁺</code> (<code>2e</code>) do <code>Fe + 2Fe³⁺ → 3Fe²⁺</code>!</li>
        </ul>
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
          <p><b>Giải nghĩa bản chất từ gốc:</b> Hỗn hợp <code>Y</code> chứa tới <code>5</code> chất rắn có số oxi hóa nội phân tử rắc rối (như pirit <code>FeS₂</code> có <code>S⁻¹</code>, cancozit <code>Cu₂S</code> có <code>Cu⁺¹</code> và <code>S⁻²</code>), đồng thời nguyên tố Lưu huỳnh đóng vai trò kép vừa có trong chất khử ban đầu vừa có trong chất oxi hóa <code>H₂SO₄</code> đặc nóng và cùng đi tới sản phẩm khí <code>SO₂ (+4)</code> hoặc muối sunfat <code>SO₄²⁻ (+6)</code>. Mọi sự lúng túng về cơ chế vi mô đều được hóa giải triệt để nhờ tính độc lập đường đi của bảo toàn electron: nếu ta chọn <b>một mốc quy chiếu số oxi hóa cuối duy nhất</b> cho toàn bộ lưu huỳnh của <code>Y</code> là <code>S⁺⁶</code>, thì mọi phân tử <code>SO₂</code> bay ra đều được gom gọn vào một bán phản ứng khử duy nhất <code>S⁺⁶ + 2e → S⁺⁴</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Quy đổi 5 khoáng vật về 3 nguyên tử Fe⁰, Cu⁰, S⁰):</b> Tổng khối lượng <code>25.6 g</code> trừ đi khối lượng của <code>0.20 mol Fe</code> và <code>0.10 mol Cu</code> cho ngay khối lượng và số mol nguyên tử lưu huỳnh nằm trong <code>Y</code>.</li>
            <li><b>Mở khóa 2 (Chọn mốc quy chiếu kịch trần S⁺⁶ chống bỏ sót khí):</b> Đưa toàn bộ ba nguyên tử trong <code>Y</code> từ mức <code>0</code> lên đỉnh số oxi hóa trong dung dịch muối sunfat: <code>Fe⁰ → Fe⁺³ (+3e)</code>, <code>Cu⁰ → Cu⁺² (+2e)</code>, và <code>S⁰ → S⁺⁶ (+6e)</code>.</li>
            <li><b>Mở khóa 3 (Quy toàn bộ khí thoát ra về kênh nhận 2e duy nhất):</b> Khi mọi nguyên tử <code>S</code> của <code>Y</code> đã được đưa lên bể chung <code>S⁺⁶</code> cùng với <code>H₂SO₄</code>, toàn bộ lượng khí <code>SO₂</code> thoát ra chỉ nhận electron từ bể <code>S⁺⁶</code> theo tỉ lệ <code>2 · n(SO₂) = ∑n<sub>e</sub>(nhường)</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Quy đổi nguyên tử 3 thành phần &amp; Bảo toàn khối lượng tìm n(S)):</b></p>
          <ul>
            <li>Thành phần kim loại đã biết trong <code>25.6 g</code> hỗn hợp khoáng vật <code>Y</code>: <code>n(Fe) = 0.20 mol</code> (<code>M = 56 g/mol</code>) và <code>n(Cu) = 0.10 mol</code> (<code>M = 64 g/mol</code>).</li>
            <li>Quy đổi tương đương toàn bộ hỗn hợp <code>Y</code> (<code>FeS, FeS₂, CuS, Cu₂S, S</code>) thành ba tập hợp nguyên tử ở trạng thái số oxi hóa không: <code>{0.20 mol Fe⁰; 0.10 mol Cu⁰; z mol S⁰}</code> (với <code>M<sub>S</sub> = 32 g/mol</code>).</li>
            <li>Áp dụng bảo toàn khối lượng cho hỗn hợp <code>Y</code>: <code>m(S) = m<sub>Y</sub> − [m(Fe) + m(Cu)] = 25.6 − (0.20 × 56 + 0.10 × 64) = 25.6 − (11.2 + 6.4) = 25.6 − 17.6 = 8.0 g</code>, suy ra <code>z = n(S) = 8.0 ÷ 32 = 0.25 mol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Hỗn hợp <code>Y</code> tương đương chính xác với <code>0.20 mol Fe⁰</code>, <code>0.10 mol Cu⁰</code> và <code>0.25 mol S⁰</code>.</p>

          <p><b>Bước 2 (Áp dụng bảo toàn electron với mốc quy chiếu S⁺⁶ &amp; Lập phương trình chữ tường minh):</b></p>
          <p>Vì <code>H₂SO₄</code> đặc, nóng dùng dư nên sau phản ứng toàn bộ sắt lên <code>Fe⁺³</code>, toàn bộ đồng lên <code>Cu⁺²</code>. Chọn mốc quy chiếu thống nhất trong đó toàn bộ nguyên tử <code>S⁰</code> từ hỗn hợp <code>Y</code> cũng bị oxi hóa lên <code>S⁺⁶</code> (nhập chung vào quỹ <code>SO₄²⁻</code> của dung dịch), còn toàn bộ phân tử <code>SO₂</code> thoát ra đều hình thành từ sự khử <code>S⁺⁶</code> xuống <code>S⁺⁴</code>:</p>
          <div class="math-block">• Các bán phản ứng nhường e: &nbsp; <code>Fe⁰ → Fe⁺³ + 3e</code>; &nbsp;&nbsp; <code>Cu⁰ → Cu⁺² + 2e</code>; &nbsp;&nbsp; <code>S⁰ → S⁺⁶ + 6e</code><br/>• Bán phản ứng nhận e duy nhất: &nbsp; <code>S⁺⁶ + 2e → S⁺⁴ (SO₂↑)</code></div>
          <p>Cân bằng tổng số mol electron nhường và nhận cho ta phương trình định lượng khép kín:</p>
          <div class="math-block">2 · <code>n(SO₂)</code> = 3 · <code>n(Fe)</code> + 2 · <code>n(Cu)</code> + 6 · <code>n(S<sub>trong Y</sub>)</code></div>
          <ul>
            <li><code>3 · n(Fe)</code> và <code>2 · n(Cu)</code> là lượng electron nhường từ hai kim loại lên trạng thái muối sunfat cao nhất.</li>
            <li><code>6 · n(S<sub>trong Y</sub>)</code> là lượng electron ảo + thực khi đưa lưu huỳnh của khoáng vật lên cùng mốc <code>S⁺⁶</code> với axit.</li>
            <li>Hệ số <code>2</code> trước <code>n(SO₂)</code> ứng với bước nhảy số oxi hóa từ <code>+6</code> xuống <code>+4</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Hệ thức chuẩn không bao giờ sót nguồn khí là <code>n(SO₂) = [3·n(Fe) + 2·n(Cu) + 6·n(S)] ÷ 2</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
          <p>Thay <code>n(Fe) = 0.20 mol</code>, <code>n(Cu) = 0.10 mol</code> và <code>n(S) = 0.25 mol</code> vào vế phải để tính tổng số mol electron quy chiếu:</p>
          <div class="math-block">∑<code>n<sub>e</sub>(nhường lên đỉnh +6)</code> = 3 × 0.20 + 2 × 0.10 + 6 × 0.25 = 0.60 + 0.20 + 1.50 = 2.30 mol</div>
          <p>Chia tổng số mol electron cho <code>2</code> để tìm tổng số mol khí <code>SO₂</code> thoát ra khỏi dung dịch:</p>
          <div class="math-block"><code>n(SO₂)</code> = ${frac('2.30 mol', '2')} = <b>1.15 mol</b></div>
          <p>✅ <b>Chốt Bước 3:</b> Tổng lượng khí lưu huỳnh đioxit thoát ra là <code>n(SO₂) = 1.15 mol</code>.</p>

          <p><b>Bước 4 (Thử lại bằng phương trình phân tử mẫu cụ thể, Bảo toàn nguyên tố S – H – O &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra bằng bảo toàn toàn diện Lưu huỳnh – Hiđro – Oxy:</b> Trong muối cuối có <code>0.10 mol Fe₂(SO₄)₃</code> và <code>0.10 mol CuSO₄</code> ⇒ tổng gốc <code>SO₄²⁻</code> tạo muối là <code>3(0.10) + 0.10 = 0.40 mol</code>. Bảo toàn nguyên tố <code>S</code>: <code>n(H₂SO₄ pư) = n(SO₄²⁻ muối) + n(SO₂) − n(S<sub>trong Y</sub>) = 0.40 + 1.15 − 0.25 = 1.30 mol</code> (sinh ra <code>1.30 mol H₂O</code>). Kiểm tra bảo toàn nguyên tố Oxy: vế trái có <code>4 × 1.30 = 5.20 mol O</code>; vế phải có <code>4(0.40) [muối] + 2(1.15) [SO₂] + 1(1.30) [H₂O] = 1.60 + 2.30 + 1.30 = 5.20 mol O</code> (khớp tuyệt đối đến từng nguyên tử Oxy!).</li>
            <li><b>Thử lại trực tiếp trên phương trình phân tử khoáng vật thực tế:</b> Nhận thấy trong họ <code>{FeS, FeS₂, CuS, Cu₂S, S}</code>, mỗi mol <code>Fe</code> mang ít nhất <code>1 mol S</code> và mỗi mol <code>Cu</code> mang ít nhất <code>0.5 mol S</code>, nên cận dưới lưu huỳnh là <code>1(0.20) + 0.5(0.10) = 0.25 mol S</code> — khớp đúng bằng <code>n(S) = 0.25 mol</code>, khóa thành phần thực của <code>Y</code> gồm <code>0.20 mol FeS</code> (<code>17.6 g</code>) và <code>0.05 mol Cu₂S</code> (<code>8.0 g</code>, tổng <code>25.6 g</code>). Viết trực tiếp hai phương trình phân tử: <code>2FeS + 10H₂SO₄ ⟶ Fe₂(SO₄)₃ + 9SO₂↑ + 10H₂O</code> (sinh <code>0.90 mol SO₂</code>) và <code>Cu₂S + 6H₂SO₄ ⟶ 2CuSO₄ + 5SO₂↑ + 6H₂O</code> (sinh <code>0.25 mol SO₂</code>), cộng lại thu được chính xác <code>0.90 + 0.25 = 1.15 mol SO₂</code>!</li>
          </ul>
          <p><b>Kết luận:</b> Tổng số mol khí <code>SO₂</code> thoát ra là <code>1.15 mol</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Tách riêng hai nguồn gốc sinh khí SO₂ bằng mốc dừng trung gian S⁰ → S⁺⁴):</b> Thay vì đẩy lưu huỳnh của hỗn hợp <code>Y</code> vượt lên <code>S⁺⁶</code> rồi lại kéo xuống <code>S⁺⁴</code>, ta có thể mô hình hóa trực tiếp rằng toàn bộ <code>z = 0.25 mol S⁰</code> trong <code>Y</code> dừng lại ngay ở bậc <code>S⁺⁴</code> để biến thành <code>n₁(SO₂) = 0.25 mol</code> (quá trình này nhường <code>0.25 × 4 = 1.00 mol e</code> cho axit <code>H₂SO₄</code>).</p>

          <p><b>Bước 2 (Tính phần SO₂ thứ hai sinh ra từ sự khử axit H₂SO₄ rồi cộng gộp hai nguồn):</b> Tổng số mol electron mà cả ba nguyên tố trong <code>Y</code> chuyển giao thực sự cho phân tử <code>H₂SO₄</code> là <code>n<sub>e</sub>(Y → H₂SO₄) = 3(0.20) + 2(0.10) + 4(0.25) = 0.60 + 0.20 + 1.00 = 1.80 mol</code>. Lượng electron này khử <code>H₂SO₄</code> sinh ra nguồn khí thứ hai <code>n₂(SO₂) = 1.80 ÷ 2 = 0.90 mol</code>. Cộng hai nguồn khí thoát ra cùng một ống dẫn:</p>
          <div class="math-block"><code>n(SO₂)<sub>tổng</sub></code> = <code>n₁(từ S trong Y) + n₂(từ H₂SO₄ bị khử)</code> = 0.25 + ${frac('3(0.20) + 2(0.10) + 4(0.25)', '2')} = 0.25 + 0.90 = <b>1.15 mol</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Về mặt đại số, công thức ở Cách 2 là <code>z + (3x + 2y + 4z)/2 = (3x + 2y + 6z)/2</code> — đồng nhất thức 100% với Cách 1! Tuy nhiên trong áp lực phòng thi Olympiad, <b>Cách 1 an toàn hơn gấp bội</b> khi chỉ hỏi tổng <code>SO₂</code> (vì học sinh dùng Cách 2 cực kỳ dễ quên cộng số hạng <code>+ 0.25 mol</code> ngoài phân số!). Ngược lại, <b>Cách 2 lại vô giá</b> khi đề bài nâng cấp dùng đồng vị phóng xạ đánh dấu <code>H₂³⁵SO₄</code> để hỏi riêng tỉ lệ phần trăm phân tử <code>SO₂</code> mang nguyên tử <code>³⁵S</code> từ axit so với <code>³²S</code> từ quặng!</p>
        `,
        finalAnswerHtml: 'Số mol khí <code>SO₂</code> thoát ra là <code>1.15 mol</code>.',
        answerCalcHtml: '<code>m(S) = 25.6 − (0.20×56 + 0.10×64) = 8.0 g ⇒ n(S) = 0.25 mol</code>; bảo toàn electron lên mốc <code>+6</code>: <code>n(SO₂) = [3(0.20) + 2(0.10) + 6(0.25)] ÷ 2 = 2.30 ÷ 2 = 1.15 mol</code>.',
        answerVerifyHtml: 'Kiểm chứng qua bảo toàn nguyên tố Oxy và Lưu huỳnh: <code>n(H₂SO₄ pư) = 0.40 + 1.15 − 0.25 = 1.30 mol</code> ⇒ tổng Oxy vế trái <code>4 × 1.30 = 5.20 mol</code> bằng chính xác tổng Oxy vế phải <code>4(0.40) + 2(1.15) + 1.30 = 5.20 mol</code>.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Phân tích các bẫy quy đổi sunfua thường gặp trong đề Hùng Vương &amp; IMChO</div>
          <ul>
            <li><b>Bẫy 1 (Trộn lẫn hai hệ quy chiếu — viết <code>S⁰ → S⁺⁴ + 4e</code> nhưng quên cộng <code>0.25 mol SO₂</code> của chính <code>S⁰</code> đó):</b> Nếu học sinh chỉ tính <code>[3(0.20) + 2(0.10) + 4(0.25)] ÷ 2 = 1.80 ÷ 2</code> mà bỏ quên <code>0.25 mol SO₂</code> sinh trực tiếp từ lưu huỳnh trong quặng sẽ dẫn tới đáp số sai kinh điển <code>0.90 mol</code>!</li>
            <li><b>Bẫy 2 (Tưởng lưu huỳnh trong muối sunfua đang ở mức <code>S⁻²</code> nên viết <code>S⁻² → S⁺⁶ + 8e</code> sau khi đã quy đổi nguyên tử):</b> Khi bạn đã tách hỗn hợp thành <code>Fe⁰, Cu⁰, S⁰</code> (trong đó kim loại bắt đầu từ số oxi hóa <code>0</code> chứ không phải <code>+2</code>), thì lưu huỳnh bắt buộc cũng phải xuất phát từ số oxi hóa <code>0</code> (nhường <code>6e</code>). Nếu cho cả <code>Fe⁰ → +3 (+3e)</code> lẫn <code>S⁻² → +6 (+8e)</code> là tính trùng 2 lần electron nội phân tử, dẫn tới đáp số sai <code>1.40 mol</code>!</li>
            <li><b>Bẫy 3 (Cho sắt chỉ lên <code>Fe²⁺</code> trong <code>H₂SO₄</code> đặc nóng dư):</b> Với <code>H₂SO₄</code> đặc nóng lấy <b>dư</b>, sắt bắt buộc bị oxi hóa hoàn toàn lên muối sắt(III) <code>Fe₂(SO₄)₃</code>; nếu viết nhầm <code>2·n(Fe)</code> thay vì <code>3·n(Fe)</code> sẽ dẫn tới đáp số sai <code>1.05 mol</code>.</li>
          </ul>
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
          <p><b>Giải nghĩa bản chất từ gốc:</b> Đây là "cạm bẫy ngôn từ" tinh vi bậc nhất của Hóa học vô cơ Olympiad: đề bài viết <i>"không còn chất khí nào khác thoát ra"</i> chứ <b>tuyệt nhiên không nói</b> <i>"NO và N₂O là các sản phẩm khử duy nhất của N⁺⁵"</i>! Khi các kim loại có tính khử rất mạnh (<code>Mg, Al, Zn</code>) phản ứng với <code>HNO₃</code> loãng, một phần đáng kể ion <code>NO₃⁻</code> bị khử sâu một mạch từ <code>N⁺⁵</code> xuống mức thấp nhất <code>N⁻³</code> dưới dạng ion amoni <code>NH₄⁺</code> nằm im lìm ngay trong dung dịch muối <code>Z</code> mà không sủi một bọt khí nào! Mọi công thức tính nhanh <code>m<sub>muối</sub> = m<sub>KL</sub> + 62 · n<sub>e</sub>(khí)</code> nếu áp vào mà không kiểm toán cán cân electron trước đều sập bẫy ngay lập tức.</p>
          <ol>
            <li><b>Mở khóa 1 (Kiểm toán tổng quỹ electron kim loại nhường):</b> Từ <code>11.3 g</code> trừ đi khối lượng <code>0.20 mol Mg</code> (<code>4.8 g</code>) tìm được <code>0.10 mol Zn</code> ⇒ Tổng electron hai kim loại hóa trị II nhường là <code>0.20×2 + 0.10×2 = 0.60 mol e</code>.</li>
            <li><b>Mở khóa 2 (Phát hiện độ hụt electron phần khí để bắt quả tang NH₄NO₃):</b> Mỗi phân tử <code>NO</code> nhận <code>3e</code>, mỗi phân tử <code>N₂O</code> (có <b>2</b> nguyên tử <code>N⁺¹</code>) nhận <code>2×4 = 8e</code> ⇒ Hai khí mới chỉ nhận <code>3(0.04) + 8(0.04) = 0.44 mol e &lt; 0.60 mol e</code>! Độ hụt <code>0.16 mol e</code> chứng minh đanh thép có <code>0.16 ÷ 8 = 0.02 mol NH₄NO₃</code> trong dung dịch <code>Z</code>!</li>
            <li><b>Mở khóa 3 (Tính đủ cả hai phần đóng góp vào khối lượng muối khan):</b> Gốc <code>NO₃⁻</code> tạo muối với cation kim loại phải bằng tổng electron của <b>kim loại</b> (<code>0.60 mol</code> chứ không phải <code>0.44 mol</code>!), cộng thêm khối lượng của chính muối <code>NH₄NO₃</code> (<code>M = 80 g/mol</code>).</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Tính số mol từng kim loại &amp; Quỹ electron nhường):</b></p>
          <ul>
            <li>Khối lượng của <code>0.20 mol Mg</code> trong hỗn hợp ban đầu: <code>m(Mg) = 0.20 mol × 24.0 g/mol = 4.8 g</code>.</li>
            <li>Khối lượng và số mol bột kẽm <code>Zn</code>: <code>m(Zn) = 11.3 − 4.8 = 6.5 g ⇒ n(Zn) = 6.5 g ÷ 65.0 g/mol = 0.10 mol</code>.</li>
            <li>Cả <code>Mg</code> và <code>Zn</code> đều tan hoàn toàn tạo cation hóa trị II không đổi (<code>Mg²⁺</code> và <code>Zn²⁺</code>), còn phần khí thoát ra chỉ gồm <code>n(NO) = 0.04 mol</code> và <code>n(N₂O) = 0.04 mol</code>; dung dịch <code>Z</code> không còn <code>HNO₃</code> dư.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Hỗn hợp đầu gồm <code>0.20 mol Mg</code> và <code>0.10 mol Zn</code> (tổng khối lượng <code>11.3 g</code>).</p>

          <p><b>Bước 2 (Kiểm toán bảo toàn electron chứng minh sự tạo thành NH₄NO₃ &amp; Lập hệ thức muối khan):</b></p>
          <p>So sánh tổng số mol electron do hai kim loại nhường với tổng số mol electron mà hai sản phẩm khí đã nhận (chú ý <code>N₂O</code> chứa <code>2</code> nguyên tử Nitơ giảm từ <code>+5</code> xuống <code>+1</code> nên mỗi phân tử <code>N₂O</code> nhận <code>2 × 4 = 8e</code>):</p>
          <div class="math-block">∑<code>n<sub>e</sub>(KL nhường)</code> = 2 · <code>n(Mg)</code> + 2 · <code>n(Zn)</code> = 2(0.20) + 2(0.10) = 0.60 mol<br/>∑<code>n<sub>e</sub>(khí nhận)</code> = 3 · <code>n(NO)</code> + 8 · <code>n(N₂O)</code> = 3(0.04) + 8(0.04) = 0.12 + 0.32 = 0.44 mol &lt; 0.60 mol</div>
          <p>Vì <code>∑n<sub>e</sub>(khí nhận) &lt; ∑n<sub>e</sub>(KL nhường)</code> mà không còn khí nào khác thoát ra và kim loại đã tan hết, phần chênh lệch electron <code>Δn<sub>e</sub> = 0.60 − 0.44 = 0.16 mol</code> bắt buộc đã khử <code>N⁺⁵</code> tạo muối amoni <code>NH₄NO₃</code> hòa tan trong dung dịch <code>Z</code> theo bán phản ứng <code>N⁺⁵ + 8e ⟶ N⁻³ (NH₄⁺)</code>. Bảo toàn điện tích cho thấy số mol gốc <code>NO₃⁻</code> gắn với cation kim loại đúng bằng <code>∑n<sub>e</sub>(KL nhường)</code>, dẫn tới công thức tổng khối lượng muối khan:</p>
          <div class="math-block"><code>n(NH₄NO₃)</code> = ${frac('∑n<sub>e</sub>(KL) − ∑n<sub>e</sub>(khí)', '8')}; &nbsp;&nbsp; <code>m<sub>muối khan</sub></code> = <code>m<sub>KL</sub></code> + 62 · ∑<code>n<sub>e</sub>(KL)</code> + 80 · <code>n(NH₄NO₃)</code></div>
          <ul>
            <li><code>62 g/mol</code> là khối lượng mol của ion nitrat <code>NO₃⁻</code> (<code>14 + 3×16 = 62</code>) kết hợp với <code>Mg²⁺</code> và <code>Zn²⁺</code>.</li>
            <li><code>80 g/mol</code> là khối lượng mol phân tử của muối amoni nitrat <code>NH₄NO₃</code> (<code>14 + 4 + 14 + 48 = 80</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Dung dịch <code>Z</code> chứa muối nitrat kim loại và <code>n(NH₄NO₃) = Δn<sub>e</sub> ÷ 8</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
          <p>Tính số mol muối <code>NH₄NO₃</code> ẩn trong dung dịch <code>Z</code> từ độ lệch <code>Δn<sub>e</sub> = 0.16 mol</code>:</p>
          <div class="math-block"><code>n(NH₄NO₃)</code> = ${frac('0.60 − 0.44', '8')} = ${frac('0.16', '8')} = 0.02 mol</div>
          <p>Thay đầy đủ các số hạng vào biểu thức khối lượng muối khan <code>m</code>:</p>
          <div class="math-block"><code>m</code> = [11.3 g + (62.0 g/mol × 0.60 mol)] + (80.0 g/mol × 0.02 mol) = (11.3 + 37.2) + 1.6 = 48.5 + 1.6 = <b>50.1 g</b></div>
          <p>✅ <b>Chốt Bước 3:</b> Tổng khối lượng muối khan sau khi cô cạn áp suất thấp là <code>m = 50.1 g</code>.</p>

          <p><b>Bước 4 (Thử lại bằng bảo toàn nguyên tố Nitơ, Hiđro, Khối lượng toàn phần &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra chéo ngân sách <code>HNO₃</code> và Bảo toàn Nitơ:</b> Theo công thức phân bổ <code>H⁺</code>: <code>n(HNO₃ pư) = 4·n(NO) + 10·n(N₂O) + 10·n(NH₄NO₃) = 4(0.04) + 10(0.04) + 10(0.02) = 0.16 + 0.40 + 0.20 = 0.76 mol</code>. Đối chiếu tổng nguyên tử Nitơ ở sản phẩm: <code>n(N<sub>muối KL</sub>) + n(N<sub>NH₄NO₃</sub>) + n(N<sub>khí</sub>) = 0.60 + 2(0.02) + [1(0.04) + 2(0.04)] = 0.60 + 0.04 + 0.12 = 0.76 mol</code> (khớp 100%!).</li>
            <li><b>Kiểm tra bằng Bảo toàn khối lượng toàn phương trình:</b> Bảo toàn Hiđro cho <code>0.76 mol HNO₃ = 4(0.02) [trong NH₄⁺] + 2·n(H₂O) ⇒ n(H₂O) = (0.76 − 0.08) ÷ 2 = 0.34 mol</code>. Khi đó <code>m<sub>trước</sub> = m<sub>KL</sub> + m<sub>HNO₃</sub> = 11.3 + 0.76×63 = 11.3 + 47.88 = 59.18 g</code>; còn <code>m<sub>sau</sub> = m<sub>muối</sub> + m<sub>NO</sub> + m<sub>N₂O</sub> + m<sub>H₂O</sub> = 50.1 + 0.04(30) + 0.04(44) + 0.34(18) = 50.1 + 1.20 + 1.76 + 6.12 = 59.18 g</code> (trùng khít tới <code>0.00 g</code>!).</li>
          </ul>
          <p><b>Kết luận:</b> Tổng khối lượng muối khan thu được trong dung dịch <code>Z</code> là <code>m = 50.1 g</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Liệt kê tường minh từng hợp chất muối độc lập có mặt trong dung dịch Z):</b> Thay vì dùng công thức gộp gốc <code>NO₃⁻</code>, ta liệt kê rõ 3 chất tan tồn tại trong dung dịch <code>Z</code> sau khi phản ứng vừa đủ kết thúc: muối magie nitrat <code>Mg(NO₃)₂</code> (<code>0.20 mol</code>), muối kẽm nitrat <code>Zn(NO₃)₂</code> (<code>0.10 mol</code>) và muối amoni nitrat <code>NH₄NO₃</code> (<code>0.02 mol</code>, tìm từ bảo toàn electron <code>(0.60 − 0.44) ÷ 8</code>).</p>

          <p><b>Bước 2 (Tính phân tử khối từng muối và cộng tổng khối lượng trực tiếp):</b> Với <code>M[Mg(NO₃)₂] = 24 + 2(62) = 148 g/mol</code>, <code>M[Zn(NO₃)₂] = 65 + 2(62) = 189 g/mol</code> và <code>M[NH₄NO₃] = 18 + 62 = 80 g/mol</code>:</p>
          <div class="math-block"><code>m</code> = 0.20 × 148 + 0.10 × 189 + 0.02 × 80 = 29.6 g + 18.9 g + 1.6 g = <b>50.1 g</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Khi đề bài cho biết số mol cụ thể của từng kim loại (như <code>0.20 mol Mg</code> và <code>0.10 mol Zn</code> ở bài này), <b>Cách 2 (cộng trực tiếp từng muối)</b> cực kỳ minh bạch và miễn nhiễm hoàn toàn với lỗi nhầm lẫn giữa <code>62 · n<sub>e</sub>(KL)</code> với <code>62 · n<sub>e</sub>(khí)</code>! Ngược lại, nếu đề bài nâng cấp lên hỗn hợp 4 kim loại <code>Mg, Al, Zn, Fe</code> mà chỉ cho tổng khối lượng <code>m<sub>KL</sub></code> và tổng số mol electron (hoặc tổng <code>HNO₃</code> phản ứng) không thể giải riêng số mol từng kim loại, công thức tổng quát <code>m<sub>muối</sub> = m<sub>KL</sub> + 62 · n<sub>e</sub>(KL) + 80 · n(NH₄NO₃)</code> của <b>Cách 1</b> là con đường duy nhất giải được bài toán!</p>
        `,
        finalAnswerHtml: 'Tổng khối lượng muối khan thu được là <code>m = 50.1 g</code>.',
        answerCalcHtml: '<code>n(Zn) = (11.3 − 0.20×24) ÷ 65 = 0.10 mol</code> ⇒ <code>n<sub>e</sub>(KL) = 0.60 mol &gt; n<sub>e</sub>(khí) = 3(0.04) + 8(0.04) = 0.44 mol</code> ⇒ <code>n(NH₄NO₃) = 0.16 ÷ 8 = 0.02 mol</code> ⇒ <code>m = 11.3 + 62(0.60) + 80(0.02) = 50.1 g</code>.',
        answerVerifyHtml: 'Kiểm chứng độc lập bằng bảo toàn khối lượng toàn phương trình: <code>n(HNO₃) = 0.76 mol</code>, <code>n(H₂O) = 0.34 mol</code> ⇒ <code>m<sub>muối</sub> = 11.3 + 0.76×63 − [0.04×30 + 0.04×44 + 0.34×18] = 59.18 − 9.08 = 50.10 g</code> (khớp 100%).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Phân tích các bẫy muối amoni ẩn thường gặp trong đề Duyên Hải &amp; Olympic 30/4</div>
          <ul>
            <li><b>Bẫy 1 (Áp máy móc <code>m<sub>muối</sub> = m<sub>KL</sub> + 62 · n<sub>e</sub>(khí)</code> mà không kiểm tra electron kim loại):</b> Nếu bỏ qua bước kiểm toán <code>n<sub>e</sub>(KL) = 0.60 mol</code> mà lấy thẳng <code>11.3 + 62 × 0.44</code>, học sinh vừa làm mất <code>0.16 mol NO₃⁻</code> của muối kim loại vừa làm mất <code>0.02 mol NH₄NO₃</code>, dẫn tới đáp số sai thảm hại <code>38.58 g</code>!</li>
            <li><b>Bẫy 2 (Nhớ được <code>62 · n<sub>e</sub>(KL)</code> nhưng quên cộng khối lượng <code>80 · n(NH₄NO₃)</code>):</b> Một số bạn tính đúng khối lượng hai muối nitrat kim loại là <code>11.3 + 62 × 0.60 = 48.5 g</code> nhưng quên rằng bản thân <code>NH₄NO₃</code> cũng là một muối rắn nằm lại khi cô cạn áp suất thấp, dẫn tới đáp số sai <code>48.5 g</code>!</li>
            <li><b>Bẫy 3 (Đếm nhầm số electron nhận của 1 phân tử <code>N₂O</code> là <code>4e</code> thay vì <code>8e</code>):</b> Từ <code>N⁺⁵</code> xuống <code>N⁺¹</code> giảm <code>4</code> đơn vị, nhưng mỗi phân tử <code>N₂O</code> chứa <b>2 nguyên tử Nitơ</b> nên phải nhận <code>2 × 4 = 8e</code>! Nếu tính nhầm <code>4e</code> sẽ làm <code>n<sub>e</sub>(khí) = 0.28 mol</code>, suy sai <code>n(NH₄NO₃) = 0.04 mol</code> và dẫn tới đáp số sai <code>51.7 g</code>.</li>
          </ul>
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
          <p><b>Giải nghĩa bản chất từ gốc:</b> Đây là bài toán phân loại Huy chương Vàng kinh điển của Hóa vô cơ Việt Nam vì nó đánh trúng "điểm mù phương trình phân tử". Khi viết theo phân tử, học sinh tưởng <code>AgNO₃</code> cho vào dung dịch <code>X</code> chỉ thực hiện hai việc là <code>Ag⁺ + Cl⁻ → AgCl↓</code> và <code>Ag⁺ + Fe²⁺ → Fe³⁺ + Ag↓</code>. Nhưng trong dung dịch điện li, <code>AgNO₃</code> dư chính là một nguồn bơm <b>ion <code>NO₃⁻</code> dư</b> mới! Nếu sau giai đoạn 1 trong dung dịch <code>X</code> vẫn còn tồn tại đồng thời <code>Fe²⁺</code> và một lượng nhỏ <b><code>H⁺</code> còn dư</b>, thì ngay khoảnh khắc <code>AgNO₃</code> nhỏ xuống, tổ hợp ba ion <code>{Fe²⁺ + H⁺ + NO₃⁻}</code> lập tức được tái kích hoạt (thế chuẩn <code>E°(NO₃⁻,H⁺/NO) = +0.96 V &gt; E°(Ag⁺/Ag) = +0.80 V</code>), bắn ra đợt khí <code>NO</code> thứ hai và "ăn bớt" một phần <code>Fe²⁺</code> làm lượng bạc kim loại <code>Ag↓</code> giảm xuống!</p>
          <ol>
            <li><b>Mở khóa 1 (Kiểm toán ngân sách H⁺ ở Giai đoạn 1 để tìm H⁺ dư):</b> Ở giai đoạn 1 có <code>n(O) = 4×0.12 = 0.48 mol</code> (cần <code>0.96 mol H⁺</code> tạo nước) và <code>n(NO₃⁻)₁ = 2×0.05 = 0.10 mol</code> (cần <code>0.40 mol H⁺</code> tạo <code>0.10 mol NO</code>). Tổng <code>H⁺</code> mới tiêu thụ <code>1.36 mol &lt; 1.40 mol</code> ⇒ Trong <code>X</code> chắc chắn còn <code>0.04 mol H⁺</code> dư!</li>
            <li><b>Mở khóa 2 (Gộp tổng khí NO của cả 2 giai đoạn):</b> Sang giai đoạn 2, với <code>NO₃⁻</code> dư từ <code>AgNO₃</code> và lượng <code>Fe²⁺</code> dồi dào, <code>0.04 mol H⁺</code> dư phản ứng hết tạo thêm <code>0.04 ÷ 4 = 0.01 mol NO</code> ⇒ Tổng khí <code>NO</code> của cả thí nghiệm là <code>0.10 + 0.01 = 0.11 mol</code>.</li>
            <li><b>Mở khóa 3 (Bảo toàn electron toàn cục xuyên hai giai đoạn trong 1 dòng):</b> Cuối thí nghiệm (<code>AgNO₃</code> dư), mọi sắt đều dừng ở <code>Fe³⁺</code> và mọi đồng dừng ở <code>Cu²⁺</code>. Tổng vốn electron của 3 chất rắn ban đầu nhường lên cực đại trừ đi phần cấp cho <code>0.11 mol NO</code> chính là số mol kết tủa <code>Ag</code>!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm toán ngân sách H⁺ – NO₃⁻ qua 2 giai đoạn &amp; Tìm tổng n(NO)):</b></p>
          <ul>
            <li>Thành phần ban đầu: <code>0.12 mol Fe₃O₄</code> (chứa <code>n(O) = 4 × 0.12 = 0.48 mol</code>), <code>0.15 mol Cu</code>, <code>0.05 mol Fe(NO₃)₂</code> (chứa <code>n(NO₃⁻)₁ = 2 × 0.05 = 0.10 mol</code>) hòa tan hoàn toàn vào <code>1.40 mol HCl</code> (cung cấp <code>1.40 mol H⁺</code> và <code>1.40 mol Cl⁻</code>).</li>
            <li>Xét giai đoạn 1 (tạo dung dịch <code>X</code>): Để hòa tan hết <code>0.48 mol O</code> trong oxit cần <code>2 × 0.48 = 0.96 mol H⁺</code>; nếu khử hết <code>0.10 mol NO₃⁻</code> thành <code>0.10 mol NO</code> cần thêm <code>4 × 0.10 = 0.40 mol H⁺</code> (và cần <code>0.30 mol e</code>, trong khi chỉ riêng <code>0.15 mol Cu</code> và <code>0.12 mol Fe₃O₄</code> đã dư sức cấp <code>0.42 mol e</code>!). Vậy ở giai đoạn 1 ion <code>NO₃⁻</code> hết sạch trước, tiêu tốn <code>n(H⁺)₁ = 0.96 + 0.40 = 1.36 mol &lt; 1.40 mol</code>, để lại trong dung dịch <code>X</code> lượng axit dư <code>n(H⁺)<sub>dư</sub> = 1.40 − 1.36 = 0.04 mol</code>.</li>
            <li>Xét giai đoạn 2 (nhỏ <code>AgNO₃</code> dư vào <code>X</code>): Dung dịch <code>AgNO₃</code> dư bổ sung lượng dư cả <code>Ag⁺</code> lẫn <code>NO₃⁻</code>, nên <code>0.04 mol H⁺</code> dư lập tức tham gia phản ứng <code>3Fe²⁺ + 4H⁺ + NO₃⁻ ⟶ 3Fe³⁺ + NO↑ + 2H₂O</code> tạo thêm <code>n(NO)₂ = 0.04 ÷ 4 = 0.01 mol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Tổng số mol khí <code>NO</code> thoát ra ở cả hai giai đoạn là <code>n(NO)<sub>tổng</sub> = 0.10 + 0.01 = 0.11 mol</code>, còn toàn bộ <code>1.40 mol Cl⁻</code> kết tủa hết thành <code>1.40 mol AgCl</code>.</p>

          <p><b>Bước 2 (Áp dụng bảo toàn electron toàn trình đầu – cuối &amp; Lập hệ thức chữ tường minh):</b></p>
          <p>Vì cuối giai đoạn 2 có mặt <code>Ag⁺</code> dư (<code>Fe²⁺ + Ag⁺ ⟶ Fe³⁺ + Ag↓</code> xảy ra hoàn toàn trong môi trường nitrat khi <code>Ag⁺</code> rất dư) và <code>H⁺</code> đã hết, trạng thái oxi hóa cuối cùng của toàn bộ kim loại ban đầu được xác định duy nhất là <code>Fe³⁺</code> và <code>Cu²⁺</code>:</p>
          <div class="math-block">• Nhường e lên đỉnh: &nbsp; <code>Fe₃O₄ → 3Fe⁺³ + 1e</code>; &nbsp;&nbsp; <code>Cu⁰ → Cu⁺² + 2e</code>; &nbsp;&nbsp; <code>Fe⁺²[trong Fe(NO₃)₂] → Fe⁺³ + 1e</code><br/>• Nhận e toàn trình: &nbsp; <code>N⁺⁵ + 3e → N⁺² (NO)</code> &nbsp; và &nbsp; <code>Ag⁺ + 1e → Ag⁰↓</code></div>
          <p>Cân bằng tổng electron nhường và nhận từ lúc bắt đầu thí nghiệm tới khi kết thúc hoàn toàn cho ta hệ thức:</p>
          <div class="math-block">1 · <code>n(Fe₃O₄)</code> + 2 · <code>n(Cu)</code> + 1 · <code>n(Fe(NO₃)₂)</code> = 3 · <code>n(NO)<sub>tổng</sub></code> + 1 · <code>n(Ag)</code></div>
          <ul>
            <li>Lưu ý mỗi phân tử <code>Fe₃O₄</code> (tổ hợp <code>FeO·Fe₂O₃</code>) chỉ chứa đúng <code>1</code> nguyên tử <code>Fe⁺²</code> cần nhường <code>1e</code> để lên <code>3Fe⁺³</code> (còn <code>2</code> nguyên tử <code>Fe⁺³</code> đã ở sẵn mức tối đa).</li>
            <li>Tổng khối lượng kết tủa bằng <code>m = m(AgCl) + m(Ag)</code> với <code>n(AgCl) = n(Cl⁻) = n(HCl)</code> theo bảo toàn nguyên tố Clo.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Số mol bạc kim loại là <code>n(Ag) = [n(Fe₃O₄) + 2·n(Cu) + n(Fe(NO₃)₂)] − 3·n(NO)<sub>tổng</sub></code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
          <p>Tính tổng số mol electron cực đại do hỗn hợp rắn ban đầu nhường và suy ra số mol bạc kim loại <code>n(Ag)</code>:</p>
          <div class="math-block">∑<code>n<sub>e</sub>(nhường)</code> = 1(0.12) + 2(0.15) + 1(0.05) = 0.12 + 0.30 + 0.05 = 0.47 mol<br/><code>n(Ag)</code> = 0.47 − 3 × 0.11 = 0.47 − 0.33 = 0.14 mol</div>
          <p>Với phân tử khối <code>M(AgCl) = 108.0 + 35.5 = 143.5 g/mol</code> (<code>n(AgCl) = 1.40 mol</code>) và <code>M(Ag) = 108.0 g/mol</code>, tổng khối lượng kết tủa thu được là:</p>
          <div class="math-block"><code>m</code> = <code>m(AgCl) + m(Ag)</code> = (1.40 mol × 143.5 g/mol) + (0.14 mol × 108.0 g/mol) = 200.90 g + 15.12 g = <b>216.02 g</b></div>
          <p>✅ <b>Chốt Bước 3:</b> Kết tủa thu được gồm <code>200.90 g AgCl</code> và <code>15.12 g Ag</code>, tổng cộng <code>m = 216.02 g</code>.</p>

          <p><b>Bước 4 (Thử lại điều kiện đủ Fe²⁺ ở Giai đoạn 2, Kiểm tra thứ tự thế điện cực &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra điều kiện <code>H⁺</code> thực sự là chất hết trước ở đợt khí <code>NO</code> thứ hai:</b> Sau giai đoạn 1 đã trao đổi <code>3 × 0.10 = 0.30 mol e</code> (trong tổng quỹ <code>0.47 mol e</code>), nên trong dung dịch <code>X</code> đang tích trữ lượng khử tương đương <code>0.47 − 0.30 = 0.17 mol Fe²⁺</code>. Để tiêu thụ hết <code>0.04 mol H⁺</code> dư chỉ cần <code>(3/4) × 0.04 = 0.03 mol Fe²⁺ &lt; 0.17 mol Fe²⁺</code>! Điều này chứng minh khẳng định <code>H⁺</code> hết sạch tạo <code>0.01 mol NO</code> và còn dư <code>0.14 mol Fe²⁺</code> để khử <code>Ag⁺</code> là hợp lệ chặt chẽ 100%!</li>
            <li><b>Kiểm tra nhiệt động điện hóa:</b> Dãy thế điện cực chuẩn ở <code>25 °C</code> là <code>E°(NO₃⁻,4H⁺/NO) = +0.96 V &gt; E°(Ag⁺/Ag) = +0.80 V &gt; E°(Fe³⁺/Fe²⁺) = +0.77 V</code>, xác nhận cả hai quá trình oxi hóa <code>Fe²⁺</code> bởi <code>(H⁺ + NO₃⁻)</code> và bởi <code>Ag⁺</code> dư đều có <code>ΔE° &gt; 0</code> tiến tới hoàn toàn.</li>
          </ul>
          <p><b>Kết luận:</b> Tổng khối lượng kết tủa thu được ở cuối thí nghiệm là <code>m = 216.02 g</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Giải tường minh thành phần từng ion trong dung dịch trung gian X bằng bảo toàn điện tích):</b> Tổng số mol sắt trong dung dịch <code>X</code> là <code>n(Fe)<sub>tổng</sub> = 3(0.12) + 0.05 = 0.41 mol</code>, chia thành <code>x mol Fe²⁺</code> và <code>y mol Fe³⁺</code>; ngoài ra trong <code>X</code> còn có <code>0.15 mol Cu²⁺</code> (vì <code>Cu</code> tan hết không còn rắn dư), <code>0.04 mol H⁺</code> dư và <code>1.40 mol Cl⁻</code> (<code>NO₃⁻</code> giai đoạn 1 đã hết). Giải hệ bảo toàn nguyên tố Sắt và bảo toàn điện tích của dung dịch <code>X</code>:</p>
          <div class="math-block"><code>x + y = 0.41</code> &nbsp; và &nbsp; <code>2x + 3y + 2(0.15) + 1(0.04) = 1.40</code> &nbsp; ⇔ &nbsp; <code>2x + 3y = 1.06</code><br/>⇒ <code>y = 1.06 − 2(0.41) = 0.24 mol Fe³⁺</code>; &nbsp;&nbsp; <code>x = 0.41 − 0.24 = 0.17 mol Fe²⁺</code></div>

          <p><b>Bước 2 (Theo dõi tuần tự 3 phản ứng ion thu gọn khi nhỏ AgNO₃ dư vào dung dịch X):</b> Khi cho <code>AgNO₃</code> dư vào <code>X</code>, ba phản ứng ion xảy ra định lượng hoàn toàn: (i) <code>Ag⁺ + Cl⁻ ⟶ AgCl↓</code> tạo <code>1.40 mol AgCl</code>; (ii) <code>3Fe²⁺ + 4H⁺ + NO₃⁻ ⟶ 3Fe³⁺ + NO↑ + 2H₂O</code> (với <code>0.04 mol H⁺</code> là chất giới hạn, tiêu thụ mất <code>(3/4) × 0.04 = 0.03 mol Fe²⁺</code>); và (iii) lượng <code>Fe²⁺</code> còn lại là <code>0.17 − 0.03 = 0.14 mol</code> phản ứng với <code>Ag⁺</code> dư theo <code>Fe²⁺ + Ag⁺ ⟶ Fe³⁺ + Ag↓</code> tạo đúng <code>0.14 mol Ag</code>:</p>
          <div class="math-block"><code>m</code> = 1.40 × 143.5 + (0.17 − 0.03) × 108.0 = 200.90 + 15.12 = <b>216.02 g</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> <b>Cách 1 (Bảo toàn electron xuyên hai giai đoạn)</b> nhanh gấp đôi vì bỏ qua hoàn toàn việc lập hệ hai ẩn tìm <code>Fe²⁺ / Fe³⁺</code> ở trạng thái trung gian <code>X</code>. Tuy nhiên <b>Cách 2 (Phân tích tường minh thành phần dung dịch X)</b> lại là tấm lưới bảo hiểm bắt buộc khi đề thi VChO nâng độ khó bằng cách cho <code>HCl</code> ban đầu rất dư (ví dụ <code>1.70 mol HCl</code> làm <code>H⁺<sub>dư</sub> = 0.34 mol</code>): khi đó toàn bộ <code>0.17 mol Fe²⁺</code> bị cặp <code>(H⁺ + NO₃⁻)</code> oxi hóa sạch sành sanh (chỉ tốn <code>(4/3)×0.17 = 0.2267 mol H⁺ &lt; 0.34 mol</code>) nên <b><code>n(Ag) = 0 mol</code></b>! Nhờ kiểm tra rõ <code>x = 0.17 mol Fe²⁺</code> so với <code>(3/4)n(H⁺)<sub>dư</sub></code>, bạn sẽ không bao giờ bị âm số mol bạc!</p>
        `,
        finalAnswerHtml: 'Tổng khối lượng kết tủa <code>AgCl</code> và <code>Ag</code> là <code>m = 216.02 g</code>.',
        answerCalcHtml: '<code>n(H⁺)<sub>dư GĐ1</sub> = 1.40 − [2(0.48) + 4(0.10)] = 0.04 mol</code> ⇒ <code>n(NO)<sub>tổng</sub> = 0.10 + 0.04/4 = 0.11 mol</code> ⇒ <code>n(Ag) = [0.12 + 2(0.15) + 0.05] − 3(0.11) = 0.14 mol</code> ⇒ <code>m = 1.40×143.5 + 0.14×108 = 216.02 g</code>.',
        answerVerifyHtml: 'Hai phương pháp độc lập (Bảo toàn electron toàn trình 1 dòng và Giải hệ bảo toàn điện tích dung dịch trung gian X tìm <code>0.17 mol Fe²⁺</code> trừ <code>0.03 mol Fe²⁺</code> do <code>H⁺</code> dư oxi hóa) hội tụ chính xác tuyệt đối tại <code>n(Ag) = 0.14 mol</code> và <code>m = 216.02 g</code>.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Phân tích bẫy tử huyệt tái sinh (H⁺ + NO₃⁻) trong đề Olympic 30/4 &amp; Dự tuyển VChO</div>
          <ul>
            <li><b>Bẫy 1 (Quên <code>0.04 mol H⁺</code> dư tái kết hợp với <code>NO₃⁻</code> từ <code>AgNO₃</code> sinh khí <code>NO</code> đợt 2):</b> Hơn 90% thí sinh giải đúng trong <code>X</code> có <code>0.17 mol Fe²⁺</code> rồi cho toàn bộ <code>0.17 mol Fe²⁺</code> này khử <code>Ag⁺</code> tạo <code>0.17 mol Ag</code>, dẫn tới đáp số bẫy kinh điển <code>200.90 + 0.17 × 108 = 219.26 g</code>!</li>
            <li><b>Bẫy 2 (Bỏ quên luôn phản ứng oxi hóa – khử <code>Fe²⁺ + Ag⁺ ⟶ Fe³⁺ + Ag↓</code>):</b> Một số học sinh chỉ nhớ phản ứng trao đổi ion kết tủa <code>Ag⁺ + Cl⁻ → AgCl↓</code> mà quên mất bạc ion oxi hóa được muối sắt(II), chỉ tính riêng <code>1.40 × 143.5</code> dẫn tới đáp số sai <code>200.90 g</code>!</li>
            <li><b>Bẫy 3 (Đếm sai số electron nhường của <code>Fe₃O₄</code> lên <code>3Fe³⁺</code> là <code>3e</code> thay vì <code>1e</code>):</b> Trong phân tử <code>Fe₃O₄</code> (tức <code>FeO·Fe₂O₃</code>, số oxi hóa trung bình <code>+8/3</code>), tổng <code>3</code> nguyên tử sắt tăng từ <code>+8</code> lên <code>3 × (+3) = +9</code> nên cả phân tử <code>Fe₃O₄</code> chỉ nhường đúng <b><code>1 electron</code></b>! Nếu nhân nhầm <code>3 × 0.12 = 0.36</code> sẽ ra <code>n(Ag) = 0.38 mol</code> và đáp số sai <code>241.94 g</code>.</li>
          </ul>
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
      topic: 'Chuyên đề 04: Chu Trình Nhiệt Hóa Học Hess, Năng Lượng Tự Do Gibbs ΔG° & Cân Bằng Kp – Kc',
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Phản ứng phân hủy nhiệt đá vôi <code>CaCO₃(r) ⇌ CaO(r) + CO₂(k)</code> là cuộc giằng co kinh điển giữa hai khuynh hướng đối nghịch của tự nhiên: một mặt là <b>rào cản liên kết Enthalpy</b> (<code>ΔH° = +178.3 kJ/mol &gt; 0</code> — thu nhiệt rất mạnh để bẻ gãy mạng ion cacbonat, cản trở phản ứng); mặt kia là <b>động lực hỗn loạn Entropy</b> (<code>ΔS° = +160.5 J/(mol·K) &gt; 0</code> — sinh ra 1 mol khí <code>CO₂</code> tự do từ pha rắn trật tự, thúc đẩy phản ứng). Trong hàm thế nhiệt động đẳng áp <code>ΔG°(T) = ΔH° − T · ΔS°</code>, nhiệt độ tuyệt đối <code>T</code> đóng vai trò "đòn bẩy khuếch đại" cho số hạng entropy: ở nhiệt độ thường <code>298 K</code> thì <code>ΔH°</code> áp đảo nên đá vôi bền vững vĩnh cửu, nhưng khi tăng <code>T</code> vượt qua điểm nút <code>ΔG°(T) = 0</code>, số hạng <code>−TΔS°</code> chiến thắng và lò vôi bắt đầu nhả khí <code>CO₂</code> mãnh liệt ở áp suất <code>1 bar</code>!</p>
        <ol>
          <li><b>Mở khóa 1 (Chuẩn hóa thứ nguyên năng lượng kJ → J trước mọi phép chia):</b> Trong bảng dữ liệu nhiệt động quốc tế, <code>ΔH°</code> luôn ghi theo <code>kJ/mol</code> còn <code>ΔS°</code> ghi theo <code>J/(mol·K)</code> — lệch nhau đúng <code>10³</code> lần! Bước sống còn đầu tiên là đổi <code>ΔH° = +178,300 J/mol</code>.</li>
          <li><b>Mở khóa 2 (Giải bất phương trình tự diễn biến kèm kiểm tra dấu của ΔS°):</b> Từ <code>ΔH° − T · ΔS° ≤ 0 ⇔ T · ΔS° ≥ ΔH°</code>; vì <code>ΔS° = +160.5 &gt; 0</code> nên chia hai vế cho số dương giữ nguyên chiều bất đẳng thức, cho cận dưới <code>T ≥ T<sub>min</sub> = ΔH° ÷ ΔS°</code>.</li>
          <li><b>Mở khóa 3 (Kiểm tra xấp xỉ Ellingham và quy tắc làm tròn ngưỡng):</b> Trong xấp xỉ <code>ΔH°, ΔS°</code> không đổi theo <code>T</code>, đường <code>ΔG°(T)</code> là đường thẳng cắt trục hoành tại <code>1110.90 K</code>, làm tròn đến hàng đơn vị Kelvin được <code>1111 K</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Phương trình Gibbs ΔG° ≤ 0 ★',
          title: 'Xác định nhiệt độ ngưỡng đảo chiều tự diễn biến bằng phương trình Gibbs – Helmholtz',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Đồng nhất đơn vị chuẩn SI Jun – Kelvin &amp; Thiết lập mô hình nhiệt động):</b></p>
            <ul>
              <li>Phản ứng cân bằng dị thể khảo sát tại áp suất chuẩn <code>p° = 1 bar</code>: <code>CaCO₃(r)</code> ${eqRxn('t°')} <code>CaO(r) + CO₂(k)</code>.</li>
              <li>Đổi biến thiên enthalpy chuẩn về đơn vị <code>J/mol</code> để đồng bộ tuyệt đối với entropy chuẩn (<code>1 kJ = 1000 J</code>): <code>ΔH° = +178.3 kJ/mol = +178.3 × 10³ J/mol = +178,300 J/mol</code>; biến thiên entropy chuẩn: <code>ΔS° = +160.5 J/(mol·K)</code>.</li>
              <li>Giả thiết xấp xỉ Ellingham (nhiệt dung mol hiệu dụng <code>ΔC<sub>p</sub> ≈ 0</code>): cả <code>ΔH°</code> và <code>ΔS°</code> được xem là hằng số không phụ thuộc vào nhiệt độ tuyệt đối <code>T (K)</code> trên dải nhiệt độ từ <code>298 K</code> đến nhiệt độ lò nung.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Hai thông số nhiệt động đã đồng nhất đơn vị chuẩn SI là <code>ΔH° = +178,300 J/mol</code> và <code>ΔS° = +160.5 J/(mol·K)</code>.</p>

            <p><b>Bước 2 (Áp dụng tiêu chuẩn tự diễn biến Gibbs &amp; Lập bất phương trình nhiệt độ tường minh):</b></p>
            <p>Ở nhiệt độ tuyệt đối <code>T</code> và áp suất chuẩn không đổi <code>P(CO₂) = p° = 1 bar</code>, biến thiên năng lượng tự do Gibbs chuẩn của phản ứng được xác định bởi hệ thức cơ bản:</p>
            <div class="math-block"><code>ΔG°(T) = ΔH° − T · ΔS°</code></div>
            <p>Điều kiện nhiệt động để phản ứng phân hủy bắt đầu tự diễn biến theo chiều thuận ở áp suất chuẩn <code>1 bar</code> là <code>ΔG°(T) ≤ 0</code> (trong đó dấu bằng <code>ΔG°(T<sub>min</sub>) = 0</code> ứng với trạng thái cân bằng chuyển tiếp). Vì <code>ΔS° = +160.5 J/(mol·K) &gt; 0</code>, phép chia hai vế bất đẳng thức cho <code>ΔS°</code> bảo toàn chiều:</p>
            <div class="math-block"><code>ΔH° − T · ΔS° ≤ 0</code> &nbsp; ⇔ &nbsp; <code>T · ΔS° ≥ ΔH°</code> &nbsp; ⇔ &nbsp; <code>T ≥ T<sub>min</sub></code> = ${frac('ΔH°', 'ΔS°')}</div>
            <ul>
              <li>Tại mọi <code>T &lt; T<sub>min</sub></code>: <code>ΔG°(T) &gt; 0</code>, chiều nghịch (<code>CaO + CO₂ → CaCO₃</code>) tự diễn biến ở <code>1 bar</code>.</li>
              <li>Tại <code>T ≥ T<sub>min</sub></code>: <code>ΔG°(T) ≤ 0</code>, đá vôi tự phân hủy giải phóng khí <code>CO₂</code> thắng được áp suất chuẩn <code>1 bar</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Nhiệt độ tuyệt đối tối thiểu được xác định bởi tỉ số <code>T<sub>min</sub> = ΔH° ÷ ΔS°</code>.</p>

            <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
            <p>Thay các giá trị đã đồng bộ đơn vị SI vào biểu thức <code>T<sub>min</sub></code>:</p>
            <div class="math-block"><code>T<sub>min</sub></code> = ${frac('+178,300 J/mol', '+160.5 J/(mol·K)')} = 1110.9034 K</div>
            <p>Làm tròn kết quả đến hàng đơn vị Kelvin theo đúng yêu cầu của đề bài (đồng thời quy đổi tham khảo sang thang Celsius <code>t = T − 273.15</code>):</p>
            <div class="math-block"><code>T<sub>min</sub></code> ≈ <b>1111 K</b> &nbsp;&nbsp; (tương đương <code>t ≈ 1110.90 − 273.15 = 837.8 °C</code>)</div>
            <p>✅ <b>Chốt Bước 3:</b> Nhiệt độ tuyệt đối tối thiểu để nung vôi tự diễn biến ở áp suất chuẩn <code>1 bar</code> là <code>T = 1111 K</code>.</p>

            <p><b>Bước 4 (Thử lại vào phương trình gốc, Kiểm tra thứ nguyên / Giới hạn công nghiệp &amp; Kết luận):</b></p>
            <ul>
              <li><b>Kiểm tra thứ nguyên:</b> <code>[J · mol⁻¹] ÷ [J · mol⁻¹ · K⁻¹] = 1 ÷ K⁻¹ = K</code> (khớp hoàn toàn thứ nguyên nhiệt độ tuyệt đối Kelvin).</li>
              <li><b>Thử lại hai phía điểm biên <code>1110 K</code> và <code>1111 K</code>:</b> Ở <code>T = 1110 K</code>, <code>ΔG°(1110) = 178,300 − 1110 × 160.5 = 178,300 − 178,155 = +145 J/mol &gt; 0</code> (chưa đạt tự diễn biến chuẩn); sang <code>T = 1111 K</code>, <code>ΔG°(1111) = 178,300 − 1111 × 160.5 = 178,300 − 178,315.5 = −15.5 J/mol &lt; 0</code> (đã vượt sang miền tự diễn biến chuẩn!). Thực tế các lò nung vôi công nghiệp luôn vận hành ở <code>900 – 1000 °C</code> (<code>1173 – 1273 K &gt; 1111 K</code>) để đảm bảo cả nhiệt động lực học lẫn tốc độ truyền nhiệt cao.</li>
            </ul>
            <p><b>Kết luận:</b> Nhiệt độ tuyệt đối tối thiểu cần tìm là <code>T = 1111 K</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Qua áp suất phân li Kp = 1 bar',
          title: 'Phương pháp cân bằng dị thể Kp = P(CO₂) và đẳng nhiệt Van\'t Hoff',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập biểu thức hằng số cân bằng áp suất Kp của hệ dị thể Rắn – Khí):</b> Trong cân bằng <code>CaCO₃(r) ⇌ CaO(r) + CO₂(k)</code>, hai chất rắn <code>CaCO₃(r)</code> và <code>CaO(r)</code> tạo thành hai pha rắn nguyên chất riêng biệt nên hoạt độ của chúng đều bằng đơn vị (<code>a = 1</code>). Do đó hằng số cân bằng nhiệt động chỉ phụ thuộc duy nhất vào áp suất cân bằng của khí <code>CO₂</code> chia cho áp suất chuẩn <code>p° = 1 bar</code>:</p>
            <div class="math-block"><code>K<sub>p</sub>(T)</code> = ${frac('P<sub>cb</sub>(CO₂)', 'p°')}; &nbsp;&nbsp; mặt khác &nbsp; ln <code>K<sub>p</sub>(T)</code> = −${frac('ΔG°(T)', 'R · T')} = −${frac('ΔH°', 'R · T')} + ${frac('ΔS°', 'R')}</div>

            <p><b>Bước 2 (Giải điều kiện áp suất phân li cân bằng P<sub>cb</sub>(CO₂) chạm ngưỡng 1 bar):</b> Để phản ứng tự diễn biến đẩy được khí <code>CO₂</code> thoát ra chống lại áp suất chuẩn <code>P(CO₂) = 1 bar</code>, áp suất phân li cân bằng của đá vôi phải đạt <code>P<sub>cb</sub>(CO₂) ≥ 1 bar ⇔ K<sub>p</sub>(T) ≥ 1 ⇔ ln K<sub>p</sub>(T) ≥ 0</code> (với <code>R = 8.314 J/(mol·K) &gt; 0</code> và <code>T &gt; 0</code>):</p>
            <div class="math-block">−${frac('ΔH°', 'R · T')} + ${frac('ΔS°', 'R')} ≥ 0 &nbsp; ⇔ &nbsp; ${frac('ΔS°', 'R')} ≥ ${frac('ΔH°', 'R · T')} &nbsp; ⇔ &nbsp; <code>T</code> ≥ ${frac('ΔH°', 'ΔS°')} = ${frac('178,300', '160.5')} = 1110.90 K ≈ <b>1111 K</b></div>

            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Khi đề bài hỏi tại áp suất chuẩn <code>P(CO₂) = 1 bar</code> (<code>ln 1 = 0</code>), hai cách rút gọn về cùng phép chia <code>ΔH° ÷ ΔS°</code>. Tuy nhiên trong đề thi USNCO National / IChO, người ra đề rất hay nâng cấp câu hỏi thành: <i>"Đá vôi bắt đầu tự phân hủy ở nhiệt độ nào ngoài không khí thoáng có phân áp suất <code>P(CO₂) = 4.0 × 10⁻⁴ bar</code>?"</i> — lúc đó tiêu chuẩn <code>ΔG° ≤ 0</code> của Cách 1 <b>không dùng được nữa</b>, còn phương trình <code>ln[P(CO₂)/p°] = −ΔH°/(RT) + ΔS°/R</code> của <b>Cách 2</b> giải ra ngay lập tức <code>T = 178,300 ÷ [160.5 − 8.314·ln(4×10⁻⁴)] ≈ 791 K (518 °C)</code>!</p>
          `
        },
        {
          tab: 'Cách 3: Entropy tổng cộng Vũ trụ',
          title: 'Thiết lập từ Nguyên lý II Nhiệt động lực học ΔS(vũ trụ) = ΔS(hệ) + ΔS(môi trường) ≥ 0',
          bodyHtml: `
            <p><b>Bước 1 (Biểu diễn biến thiên entropy của môi trường lò nung đẳng áp – đẳng nhiệt):</b> Xét hệ nhiệt động là <code>1 mol CaCO₃(r)</code> đặt tiếp xúc nhiệt thuận nghịch với bầu nhiệt lò nung ở nhiệt độ tuyệt đối <code>T (K)</code> và áp suất không đổi <code>P = 1 bar</code>. Khi phản ứng phân hủy thu một lượng nhiệt đẳng áp <code>q<sub>hệ,P</sub> = ΔH° &gt; 0</code> từ lò nung, môi trường xung quanh bị mất đi đúng lượng nhiệt <code>q<sub>mt</sub> = −q<sub>hệ,P</sub> = −ΔH°</code> ở nhiệt độ không đổi <code>T</code>, làm entropy của môi trường giảm đi <code>ΔS<sub>mt</sub> = q<sub>mt</sub> ÷ T = −ΔH° ÷ T</code>. Theo Nguyên lý II Nhiệt động lực học, tiêu chuẩn tự diễn biến tổng quát của mọi quá trình thực tế là tổng entropy của Vũ trụ (hệ + môi trường) không giảm:</p>
            <div class="math-block"><code>ΔS<sub>vũ trụ</sub></code> = <code>ΔS<sub>hệ</sub></code> + <code>ΔS<sub>mt</sub></code> = <code>ΔS°</code> − ${frac('ΔH°', 'T')} ≥ 0 &nbsp;&nbsp; (tại áp suất chuẩn <code>P(CO₂) = 1 bar</code>)</div>

            <p><b>Bước 2 (Đồng bộ thứ nguyên J/(mol·K) và giải bất phương trình ngưỡng nhiệt độ T<sub>min</sub>):</b> Đổi <code>ΔH° = +178.3 kJ/mol = +178,300 J/mol</code> để đồng nhất đơn vị năng lượng với <code>ΔS° = +160.5 J/(mol·K)</code>. Vì <code>T &gt; 0</code> và <code>ΔS° &gt; 0</code>, biến đổi tương đương bất phương trình không làm đổi chiều:</p>
            <div class="math-block">160.5 J/(mol·K) − ${frac('178,300 J/mol', 'T')} ≥ 0 &nbsp; ⇔ &nbsp; <code>T</code> ≥ ${frac('ΔH°', 'ΔS°')} = ${frac('178,300 J/mol', '160.5 J/(mol·K)')} = 1110.903 K ≈ <b>1111 K</b></div>

            <p><b>Bước 3 (Đối chiếu với Cách 1–2 &amp; Khi nào nên ưu tiên Cách 3 trong phòng thi IChO / USNCO / HSGQG):</b> Nếu nhân cả hai vế của bất đẳng thức <code>ΔS<sub>vũ trụ</sub> ≥ 0</code> với nhân tử âm <code>−T &lt; 0</code>, ta thu hồi chính xác hàm thế Gibbs <code>−T·ΔS<sub>vũ trụ</sub> = ΔH° − T·ΔS° = ΔG° ≤ 0</code> của Cách 1 (và đẳng nhiệt Van't Hoff của Cách 2), chứng minh rằng "cực tiểu hóa năng lượng tự do Gibbs ở <code>(T, P)</code> không đổi" thực chất chỉ là cách viết quy chiếu về riêng hệ của định luật tăng entropy Vũ trụ! Trong các đề thi lý thuyết IChO / USNCO / HSGQG có câu hỏi biện luận bản chất nhiệt động (như giải thích vì sao phản ứng <b>thu nhiệt</b> <code>ΔH° &gt; 0</code> vẫn tự xảy ra được, hay tính sản sinh entropy bất thuận nghịch khi nung đá vôi trong lò có nhiệt độ <code>T<sub>lò</sub> &gt; 1111 K</code>), <b>Cách 3</b> là con đường duy nhất giải thích trực diện từ gốc Nguyên lý II mà không mắc lỗi tuần hoàn khái niệm.</p>
          `
        }
      ],
      finalAnswerHtml: 'Nhiệt độ tối thiểu để phản ứng tự diễn biến ở <code>1 bar</code> là <code>T = 1111 K</code> (<code>≈ 838 °C</code>).',
      answerCalcHtml: 'Đổi <code>ΔH° = +178.3 kJ/mol = +178,300 J/mol</code>; từ <code>ΔG°(T) = ΔH° − T·ΔS° ≤ 0</code> với <code>ΔS° = +160.5 J/(mol·K) &gt; 0</code> ⇒ <code>T<sub>min</sub> = 178,300 ÷ 160.5 = 1110.903 K ≈ 1111 K</code>.',
      answerVerifyHtml: 'Thử lại hai phía điểm ngưỡng: tại <code>T = 1110 K</code> có <code>ΔG° = 178.3 − 1110 × 0.1605 = +0.145 kJ/mol &gt; 0</code>; tại <code>T = 1111 K</code> có <code>ΔG° = 178.3 − 1111 × 0.1605 = −0.0155 kJ/mol ≤ 0</code> (xác nhận <code>1111 K</code> là số nguyên Kelvin nhỏ nhất tự diễn biến).',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy nhiệt động học thường gặp trong đề USNCO &amp; Olympic 30/4</div>
        <ul>
          <li><b>Bẫy 1 (Không đồng nhất đơn vị <code>kJ</code> và <code>J</code> trước khi chia — lệch đúng 1000 lần):</b> Trong hầu hết mọi bảng dữ liệu hóa lý, <code>ΔH°</code> có đơn vị <code>kJ/mol</code> còn <code>ΔS°</code> có đơn vị <code>J/(mol·K)</code>. Nếu lấy thẳng <code>178.3 ÷ 160.5</code> sẽ dẫn tới đáp số sai nực cười <code>1.11 K</code> (lạnh gần độ không tuyệt đối mà đá vôi tự phân hủy!)!</li>
          <li><b>Bẫy 2 (Trừ 273 để đổi sang <code>°C</code> khi đề bài hỏi rõ nhiệt độ tuyệt đối <code>T</code> theo đơn vị <code>K</code>):</b> Sau khi tính đúng <code>1111 K</code>, một số học sinh theo thói quen đổi sang độ bách phân và điền <code>838</code>, dẫn tới mất điểm oan uổng vì sai đơn vị quy định <code>K</code>.</li>
          <li><b>Bẫy 3 (Quên kiểm tra dấu của <code>ΔS°</code> khi chia bất phương trình):</b> Ở bài nung vôi <code>ΔS° &gt; 0</code> nên tìm được <code>T<sub>min</sub></code>; nhưng nếu gặp phản ứng tỏa nhiệt giảm số mol khí như <code>N₂ + 3H₂ ⇌ 2NH₃</code> (<code>ΔH° &lt; 0, ΔS° &lt; 0</code>), khi chia cho số âm <code>ΔS° &lt; 0</code> bất đẳng thức phải <b>đảo chiều</b> thành cận trên <code>T ≤ T<sub>max</sub></code>!</li>
        </ul>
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
          <p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao nhiệt hóa học có thể đo được hiệu ứng nhiệt của những phản ứng không bao giờ thực hiện tinh khiết được trong bom nhiệt lượng kế? Vì Enthalpy <code>H = U + PV</code> là một <b>hàm trạng thái</b> — độ biến thiên <code>ΔH°</code> chỉ phụ thuộc vào bậc năng lượng của trạng thái đầu và trạng thái cuối, giống hệt độ chênh lệch độ cao địa hình không phụ thuộc đường leo núi (<b>Định luật Hess, 1840</b>). Khi đi từ đỉnh đồi <code>[C(graphit) + O₂(k)]</code> xuống thẳng chân đồi <code>[CO₂(k)]</code> hệ tỏa <code>393.5 kJ</code>; còn đi từ lưng chừng đồi <code>[CO(k) + ½ O₂(k)]</code> xuống chân đồi <code>[CO₂(k)]</code> hệ tỏa <code>283.0 kJ</code>. Vậy bước từ đỉnh đồi xuống lưng chừng đồi tất yếu phải là một bước đi xuống (tỏa nhiệt, dấu âm!) có độ chênh đúng bằng <code>−393.5 − (−283.0) = −110.5 kJ/mol</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Viết chuẩn phương trình định nghĩa IUPAC cho Δ<sub>f</sub> H°₂₉₈):</b> Phải tạo ra đúng <b><code>1 mol CO(k)</code></b> ở vế phải từ các đơn chất ở dạng thù hình bền vững nhất tại <code>298 K, 1 bar</code> là <code>C(graphit)</code> và <code>½ O₂(k)</code>.</li>
            <li><b>Mở khóa 2 (Định vị chất neo duy nhất để chọn hệ số nhân đại số):</b> <code>C(graphit)</code> chỉ xuất hiện ở vế trái của (1) với hệ số <code>1</code> ⇒ giữ nguyên <code>+1 × (1)</code>; <code>CO(k)</code> chỉ xuất hiện ở vế trái của (2) với hệ số <code>1</code> trong khi ta cần nó ở vế phải ⇒ nhân <code>−1 × (2)</code> (đảo chiều phương trình và đổi dấu <code>ΔH°₂</code>).</li>
            <li><b>Mở khóa 3 (Kiểm tra tự triệt tiêu chất trung gian CO₂ và giữ chặt dấu âm −):</b> Khi cộng <code>(1) + (−2)</code>, <code>1 mol CO₂(k)</code> hai vế tự khử sạch và <code>O₂(k) − ½ O₂(k)</code> còn đúng <code>½ O₂(k)</code>!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Viết phương trình mục tiêu chuẩn IUPAC &amp; Kiểm tra trạng thái chuẩn):</b></p>
          <ul>
            <li>Theo định nghĩa IUPAC, enthalpy tạo thành chuẩn <code>Δ<sub>f</sub> H°₂₉₈(CO, k)</code> là biến thiên enthalpy của phản ứng tạo thành đúng <code>1 mol CO(k)</code> từ các đơn chất ở dạng thù hình bền nhất tại <code>298 K, 1 bar</code>: phương trình mục tiêu là <code>C(graphit) + ½ O₂(k) ⟶ CO(k)</code>.</li>
            <li>Hai phương trình thực nghiệm đã biết ở cùng điều kiện chuẩn <code>298 K, 1 bar</code>: (1) <code>C(graphit) + O₂(k) ⟶ CO₂(k)</code> với <code>ΔH°₁ = −393.5 kJ/mol</code>; và (2) <code>CO(k) + ½ O₂(k) ⟶ CO₂(k)</code> với <code>ΔH°₂ = −283.0 kJ/mol</code>.</li>
            <li>Cả hai dữ kiện đều đã cùng đơn vị <code>kJ/mol</code> và cùng pha trạng thái của từng cấu tử (<code>C(graphit)</code>, <code>O₂(k)</code>, <code>CO(k)</code>, <code>CO₂(k)</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Phương trình mục tiêu cần tổ hợp là <code>C(graphit) + ½ O₂(k) ⟶ CO(k)</code> với cùng đơn vị <code>kJ/mol</code>.</p>

          <p><b>Bước 2 (Áp dụng Định luật Hess &amp; Tổ hợp đại số tuyến tính các phương trình nhiệt hóa học):</b></p>
          <p>Để xuất hiện <code>1 mol C(graphit)</code> ở vế trái và <code>1 mol CO(k)</code> ở vế phải như phương trình mục tiêu, ta giữ nguyên phương trình (1) (nhân hệ số <code>+1</code>) và đảo ngược chiều phương trình (2) (nhân hệ số <code>−1</code>, theo tính chất hàm trạng thái thì biến thiên enthalpy đổi dấu từ <code>ΔH°₂</code> thành <code>−ΔH°₂</code>):</p>
          <div class="math-block">(+1) × (1): &nbsp; <code>C(graphit) + O₂(k)</code> ${rxn('')} <code>CO₂(k)</code> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <code>ΔH°<sub>a</sub> = +ΔH°₁</code><br/>(−1) × (2): &nbsp; <code>CO₂(k)</code> ${rxn('')} <code>CO(k) + ½ O₂(k)</code> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <code>ΔH°<sub>b</sub> = −ΔH°₂</code></div>
          <p>Cộng vế theo vế hai phương trình nhiệt hóa học trên: <code>CO₂(k)</code> ở hai vế triệt tiêu hoàn toàn, còn <code>1 O₂(k)</code> ở vế trái rút gọn với <code>½ O₂(k)</code> ở vế phải còn lại đúng <code>½ O₂(k)</code> ở vế trái. Theo Định luật Hess:</p>
          <div class="math-block"><code>C(graphit) + ½ O₂(k)</code> ${rxn('')} <code>CO(k)</code>; &nbsp;&nbsp;&nbsp; <code>Δ<sub>f</sub> H°₂₉₈(CO, k) = ΔH°<sub>a</sub> + ΔH°<sub>b</sub> = ΔH°₁ − ΔH°₂</code></div>
          <ul>
            <li><code>ΔH°₁</code> là enthalpy đốt cháy hoàn toàn 1 mol than chì thành <code>CO₂(k)</code>.</li>
            <li><code>−ΔH°₂ &gt; 0</code> là enthalpy thu vào khi phân tích ngược <code>1 mol CO₂(k)</code> trở lại <code>CO(k) + ½ O₂(k)</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Hệ thức chữ chính xác theo Định luật Hess là <code>Δ<sub>f</sub> H°₂₉₈(CO, k) = ΔH°₁ − ΔH°₂</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm dấu nhiệt động):</b></p>
          <p>Thay giá trị có dấu <code>ΔH°₁ = −393.5 kJ/mol</code> và <code>ΔH°₂ = −283.0 kJ/mol</code> vào công thức (đặt ngoặc đơn cẩn thận quanh số âm để tránh lỗi dấu trừ hai lần):</p>
          <div class="math-block"><code>Δ<sub>f</sub> H°₂₉₈(CO, k)</code> = (−393.5 kJ/mol) − (−283.0 kJ/mol) = −393.5 + 283.0 = <b>−110.5 kJ/mol</b></div>
          <p>Lưu ý giữ nguyên dấu âm <code>−</code> trong kết quả cuối cùng vì phản ứng tạo thành <code>CO(k)</code> từ than chì và khí oxy là phản ứng tỏa nhiệt:</p>
          <div class="math-block"><code>Δ<sub>f</sub> H°₂₉₈(CO, k) = −110.5 kJ/mol &lt; 0</code> (quá trình tỏa nhiệt)</div>
          <p>✅ <b>Chốt Bước 3:</b> Enthalpy tạo thành chuẩn của khí cacbon monoxit ở <code>298 K</code> là <code>−110.5 kJ/mol</code>.</p>

          <p><b>Bước 4 (Thử lại khép kín chu trình nhiệt động, Kiểm chứng năng lượng liên kết ba C≡O &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra khép kín chu trình Hess (<code>∮ dH = 0</code>):</b> Đi theo con đường 2 chặng nối tiếp từ <code>C(graphit) + O₂(k)</code> → tạo <code>CO(k) + ½ O₂(k)</code> (<code>ΔH° = −110.5 kJ/mol</code>) → đốt tiếp <code>CO(k) + ½ O₂(k)</code> thành <code>CO₂(k)</code> (<code>ΔH°₂ = −283.0 kJ/mol</code>): tổng nhiệt 2 chặng là <code>(−110.5) + (−283.0) = −393.5 kJ/mol</code>, trùng khớp tuyệt đối với <code>ΔH°₁ = −393.5 kJ/mol</code>!</li>
            <li><b>Kiểm chứng bản chất liên kết hóa học:</b> Sự hình thành liên kết ba siêu bền <code>:C≡O:</code> (năng lượng phân li liên kết lên tới <code>1072 kJ/mol</code> — liên kết hai nguyên tử bền nhất trong toàn bộ Hóa học!) vượt xa tổng năng lượng thăng hoa than chì (<code>+717 kJ/mol</code>) và một nửa liên kết <code>O=O</code> (<code>+249 kJ/mol</code>): <code>717 + 249 − 1072 ≈ −106 kJ/mol</code>, hoàn toàn nhất quán về dấu và độ lớn với <code>−110.5 kJ/mol</code>!</li>
          </ul>
          <p><b>Kết luận:</b> Enthalpy tạo thành chuẩn của khí <code>CO(k)</code> là <code>−110.5 kJ/mol</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Thiết lập hệ quả hàm trạng thái Δ<sub>r</sub> H° theo nhiệt tạo thành chuẩn của các chất đầu và sản phẩm):</b> Mọi phản ứng hóa học bất kỳ đều thỏa mãn đồng nhất thức <code>Δ<sub>r</sub> H° = ∑ν<sub>sp</sub> · Δ<sub>f</sub> H°(sản phẩm) − ∑ν<sub>cđ</sub> · Δ<sub>f</sub> H°(chất đầu)</code>, trong đó nhiệt tạo thành chuẩn của các đơn chất bền vững bằng không: <code>Δ<sub>f</sub> H°₂₉₈(C, graphit) = 0</code> và <code>Δ<sub>f</sub> H°₂₉₈(O₂, k) = 0</code>. Nhìn vào phản ứng (1), chính nó là phương trình định nghĩa nhiệt tạo thành của <code>CO₂(k)</code> nên ta đọc được ngay <code>Δ<sub>f</sub> H°₂₉₈(CO₂, k) = ΔH°₁ = −393.5 kJ/mol</code>.</p>

          <p><b>Bước 2 (Áp dụng công thức hiệu nhiệt tạo thành trực tiếp vào phản ứng (2) để giải ẩn x = Δ<sub>f</sub> H°(CO)):</b> Áp dụng công thức trên cho phản ứng (2): <code>CO(k) + ½ O₂(k) ⟶ CO₂(k)</code> có <code>ΔH°₂ = −283.0 kJ/mol</code>:</p>
          <div class="math-block"><code>ΔH°₂ = Δ<sub>f</sub> H°(CO₂, k) − [Δ<sub>f</sub> H°(CO, k) + ½ · Δ<sub>f</sub> H°(O₂, k)]</code><br/>⇒ −283.0 = (−393.5) − [<code>x</code> + 0] &nbsp; ⇒ &nbsp; <code>x = Δ<sub>f</sub> H°₂₉₈(CO, k)</code> = −393.5 + 283.0 = <b>−110.5 kJ/mol</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cách 1 (tổ hợp cộng trừ phương trình) rất trực quan khi chỉ có 2–3 phản ứng đơn giản. Nhưng khi gặp bài toán nhiệt hóa học lớn trong USNCO / UKChO gồm <b>4–6 phản ứng đốt cháy hợp chất hữu cơ C–H–O–N</b> với hệ số lớn (<code>6CO₂, 7H₂O...</code>), việc ngồi xoay chiều và nhân chéo từng phương trình rất dễ nhầm hệ số; lúc đó đặt ẩn <code>x = Δ<sub>f</sub> H°</code> và viết thẳng một dòng <code>Δ<sub>c</sub> H° = ∑Δ<sub>f</sub> H°(CO₂, H₂O) − x</code> theo <b>Cách 2</b> giảm 80% thời gian nháp và triệt tiêu mọi lỗi cộng nhầm vế!</p>
        `,
        finalAnswerHtml: 'Enthalpy tạo thành chuẩn của <code>CO(k)</code> là <code>Δ<sub>f</sub> H°₂₉₈ = −110.5 kJ/mol</code>.',
        answerCalcHtml: 'Tổ hợp <code>(1) − (2)</code> cho <code>C(graphit) + ½ O₂(k) ⟶ CO(k)</code> ⇒ <code>Δ<sub>f</sub> H°₂₉₈(CO, k) = ΔH°₁ − ΔH°₂ = (−393.5) − (−283.0) = −110.5 kJ/mol</code>.',
        answerVerifyHtml: 'Kiểm chứng khép kín chu trình 2 bước đốt cháy than chì qua <code>CO</code> trung gian: <code>Δ<sub>f</sub> H°(CO) + Δ<sub>c</sub> H°(CO) = (−110.5) + (−283.0) = −393.5 kJ/mol = Δ<sub>c</sub> H°(C, graphit)</code> (sai số <code>0.0 kJ/mol</code>).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Phân tích các bẫy Định luật Hess thường gặp trong đề USNCO &amp; UKChO</div>
          <ul>
            <li><b>Bẫy 1 (Đánh mất dấu âm <code>−</code> hoặc đảo ngược phép trừ <code>ΔH°₂ − ΔH°₁</code>):</b> Trong nhiệt hóa học, dấu <code>−</code> và <code>+</code> chỉ hai chiều trao đổi năng lượng trái ngược nhau hoàn toàn! Lấy <code>(−283.0) − (−393.5)</code> hoặc bỏ dấu âm sẽ dẫn tới đáp số sai <code>+110.5 kJ/mol</code> (tưởng lầm phản ứng đốt than tạo khí <code>CO</code> thu nhiệt!).</li>
            <li><b>Bẫy 2 (Cộng trực tiếp hai số âm mà quên đảo dấu phương trình (2)):</b> Học sinh không viết phương trình mục tiêu mà cộng bừa <code>(−393.5) + (−283.0)</code> sẽ dẫn tới đáp số sai <code>−676.5 kJ/mol</code> (ứng với phương trình vô nghĩa <code>C + CO + 1.5 O₂ → 2CO₂</code>!).</li>
            <li><b>Bẫy 3 (Quên quy chuẩn về đúng <code>1 mol</code> sản phẩm khi đề biến tấu phương trình <code>2CO + O₂ → 2CO₂</code>):</b> Nếu đề bài viết phương trình (2) với hệ số nguyên <code>2CO(k) + O₂(k) → 2CO₂(k)</code> (<code>ΔH° = −566.0 kJ</code>), bắt buộc phải chia đôi thành <code>−283.0 kJ/mol</code> trước khi trừ để tạo đúng <b>1 mol</b> <code>CO(k)</code>!</li>
          </ul>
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
          <p><b>Giải nghĩa bản chất từ gốc:</b> Nghịch lý làm bối rối 80% học sinh giỏi Hóa lớp 10–11 ở bài này là: <i>"Tại sao <code>Δ<sub>r</sub> G° = +4.73 kJ/mol &gt; 0</code> (dấu dương!) mà <code>N₂O₄</code> tinh khiết nạp vào bình vẫn tự phân li tạo màu nâu đỏ <code>NO₂</code> tới gần 19%?"</i>. Chìa khóa nhận thức nằm ở sự khác biệt tuyệt đối giữa <b><code>Δ<sub>r</sub> G°</code> (hiệu thế chuẩn cố định tại điểm <code>Q = 1</code>)</b> và <b><code>Δ<sub>r</sub> G = Δ<sub>r</sub> G° + RT ln Q</code> (độ dốc thế tức thời quyết định chiều dịch chuyển thật sự)</b>! Lúc mới nạp <code>N₂O₄</code> tinh khiết thì <code>P(NO₂) = 0 ⇒ Q = 0</code>, khiến <code>RT ln Q → −∞</code> nên <code>Δ<sub>r</sub> G &lt; 0</code> cực mạnh — phản ứng luôn tiến theo chiều thuận cho đến khi thương số phản ứng <code>Q</code> tăng lên chạm hằng số cân bằng <code>K<sub>p</sub> = exp(−Δ<sub>r</sub> G°/RT) ≈ 0.148</code> (tại đó <code>Δ<sub>r</sub> G = 0</code>)!</p>
          <ol>
            <li><b>Mở khóa 1 (Vượt qua cầu nối nhiệt động Δ<sub>r</sub> G° → K<sub>p</sub>):</b> Đổi <code>Δ<sub>r</sub> G° = +4730 J/mol</code> đồng bộ với <code>R = 8.314 J/(mol·K)</code> để giải hằng số cân bằng không thứ nguyên <code>K<sub>p</sub> = exp[−4730 ÷ (8.314 × 298)] ≈ 0.14821</code>.</li>
            <li><b>Mở khóa 2 (Kiểm soát sự giãn nở tổng số mol khí n<sub>tổng</sub> = n₀(1 + α)):</b> Cứ <code>1</code> phân tử <code>N₂O₄</code> tách ra lại sinh <code>2</code> phân tử <code>NO₂</code>, làm tổng số mol khí tại cân bằng tăng từ <code>n₀</code> lên <code>n₀(1 − α) + 2n₀α = n₀(1 + α)</code>.</li>
            <li><b>Mở khóa 3 (Biểu diễn áp suất riêng phần Dalton và rút gọn hằng đẳng thức 1 − α²):</b> Thay <code>P(NO₂) = [2α/(1+α)]P</code> và <code>P(N₂O₄) = [(1−α)/(1+α)]P</code> vào <code>K<sub>p</sub></code>, nhân tử <code>(1−α)(1+α)</code> ở mẫu tự ghép thành hằng đẳng thức cực gọn <code>1 − α²</code>!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Đổi đơn vị chuẩn SI kJ → J &amp; Thiết lập bảng số mol theo độ phân li α):</b></p>
          <ul>
            <li>Nhiệt độ tuyệt đối <code>T = 298 K</code>; hằng số khí <code>R = 8.314 J/(mol·K)</code>; đổi năng lượng tự do Gibbs chuẩn sang Jun: <code>Δ<sub>r</sub> G°₂₉₈ = +4.73 kJ/mol = +4730 J/mol</code> (ứng với áp suất chuẩn <code>p° = 1.00 bar</code>); áp suất tổng lúc cân bằng <code>P = 1.00 bar</code>.</li>
            <li>Gọi <code>n₀ (mol)</code> là lượng <code>N₂O₄</code> tinh khiết nạp vào xi-lanh ban đầu và <code>α</code> (<code>0 &lt; α &lt; 1</code>) là độ phân li cân bằng của <code>N₂O₄</code>. Tại trạng thái cân bằng của phản ứng <code>N₂O₄(k) ⇌ 2NO₂(k)</code>: số mol <code>N₂O₄</code> còn lại là <code>n(N₂O₄) = n₀(1 − α)</code>, số mol <code>NO₂</code> sinh ra là <code>n(NO₂) = 2n₀α</code>.</li>
            <li>Tổng số mol hỗn hợp khí tại cân bằng là <code>n<sub>tổng</sub> = n₀(1 − α) + 2n₀α = n₀(1 + α)</code>, suy ra phần mol hai khí lần lượt là <code>x(N₂O₄) = (1 − α) ÷ (1 + α)</code> và <code>x(NO₂) = 2α ÷ (1 + α)</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Đã đồng bộ <code>Δ<sub>r</sub> G° = +4730 J/mol</code> và xác định phần mol khí tại cân bằng với mẫu số <code>(1 + α)</code>.</p>

          <p><b>Bước 2 (Áp dụng đẳng nhiệt Van't Hoff &amp; Định luật phân áp suất Dalton lập hệ thức chữ tường minh):</b></p>
          <p>Hằng số cân bằng nhiệt động <code>K<sub>p</sub></code> liên hệ với <code>Δ<sub>r</sub> G°</code> qua phương trình đẳng nhiệt Van't Hoff:</p>
          <div class="math-block"><code>Δ<sub>r</sub> G° = −R · T · ln K<sub>p</sub></code> &nbsp; ⇔ &nbsp; <code>K<sub>p</sub></code> = exp(−${frac('Δ<sub>r</sub> G°', 'R · T')})</div>
          <p>Theo định luật Dalton, áp suất riêng phần mỗi khí bằng phần mol nhân áp suất tổng <code>P</code>: <code>P(NO₂) = [2α ÷ (1 + α)] · P</code> và <code>P(N₂O₄) = [(1 − α) ÷ (1 + α)] · P</code>. Thế vào định nghĩa không thứ nguyên của <code>K<sub>p</sub></code> (chia mỗi phân áp suất cho <code>p° = 1.00 bar</code>):</p>
          <div class="math-block"><code>K<sub>p</sub></code> = ${frac('[P(NO₂) / p°]²', 'P(N₂O₄) / p°')} = ${frac('[2α ÷ (1 + α)]²', '(1 − α) ÷ (1 + α)')} · ${frac('P', 'p°')} = ${frac('4α²', '(1 − α)(1 + α)')} · ${frac('P', 'p°')} = ${frac('4α²', '1 − α²')} · ${frac('P', 'p°')}</div>
          <ul>
            <li>Khi <code>P = p° = 1.00 bar</code> thì tỉ số <code>P ÷ p° = 1.00</code>, phương trình thu gọn thành <code>4α² ÷ (1 − α²) = K<sub>p</sub></code>.</li>
            <li>Giải phương trình bậc hai khuyết bậc nhất đối với <code>α &gt; 0</code> cho nghiệm đóng: <code>α = √[K<sub>p</sub> ÷ (4 + K<sub>p</sub>)]</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Hai phương trình khóa bài toán là <code>K<sub>p</sub> = exp[−Δ<sub>r</sub> G° ÷ (RT)]</code> và <code>α = √[K<sub>p</sub> ÷ (4 + K<sub>p</sub>)]</code> (tại <code>P = 1.00 bar</code>).</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
          <p>Tính tích nhiệt năng <code>R · T</code> và hằng số cân bằng <code>K<sub>p</sub></code> ở <code>298 K</code>:</p>
          <div class="math-block"><code>R · T</code> = 8.314 J/(mol·K) × 298 K = 2477.572 J/mol<br/>ln <code>K<sub>p</sub></code> = −${frac('4730 J/mol', '2477.572 J/mol')} = −1.909127 &nbsp; ⇒ &nbsp; <code>K<sub>p</sub></code> = e⁻¹·⁹⁰⁹¹²⁷ = 0.1482097</div>
          <p>Giải phương trình <code>4α² ÷ (1 − α²) = 0.1482097</code> tuần tự từng bước để tìm <code>α</code>:</p>
          <div class="math-block">4<code>α²</code> = 0.1482097 × (1 − <code>α²</code>) &nbsp; ⇔ &nbsp; (4 + 0.1482097)<code>α²</code> = 0.1482097 &nbsp; ⇔ &nbsp; <code>α²</code> = ${frac('0.1482097', '4.1482097')} = 0.0357286<br/>⇒ <code>α</code> = √(0.0357286) = 0.189020 = 18.902% ≈ <b>18.9%</b></div>
          <p>✅ <b>Chốt Bước 3:</b> Độ phân li cân bằng của khí <code>N₂O₄</code> ở <code>298 K, 1.00 bar</code> là <code>α = 18.9%</code>.</p>

          <p><b>Bước 4 (Thử lại bằng phân áp suất thực tế, Kiểm tra nguyên lý Le Chatelier &amp; Kết luận):</b></p>
          <ul>
            <li><b>Thử lại trực tiếp các phân áp suất vào định nghĩa <code>K<sub>p</sub></code>:</b> Với <code>α = 0.189020</code> và <code>P = 1.00 bar</code>, ta có <code>P(NO₂) = [2(0.189020) ÷ 1.189020] × 1.00 = 0.317942 bar</code> và <code>P(N₂O₄) = [(1 − 0.189020) ÷ 1.189020] × 1.00 = 0.682058 bar</code>. Kiểm tra tổng: <code>0.317942 + 0.682058 = 1.000000 bar</code>; kiểm tra thương số cân bằng: <code>(0.317942)² ÷ 0.682058 = 0.101087 ÷ 0.682058 = 0.148209 = K<sub>p</sub></code> (trùng khớp tới chữ số thập phân thứ 6!).</li>
            <li><b>Kiểm tra giới hạn vật lý Le Chatelier:</b> Từ biểu thức tổng quát <code>α = √[K<sub>p</sub> ÷ (4(P/p°) + K<sub>p</sub>)]</code>, khi nén tăng áp suất <code>P → ∞</code> thì <code>α → 0</code> (cân bằng dịch sang phía ít mol khí <code>N₂O₄</code>); khi hút chân không <code>P → 0</code> thì <code>α → 1</code> (<code>100%</code> phân li thành <code>NO₂</code>).</li>
          </ul>
          <p><b>Kết luận:</b> Độ phân li cân bằng của <code>N₂O₄</code> là <code>α = 18.9%</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Đặt ẩn trực tiếp theo phân áp suất x = P(NO₂) không cần lập bảng phần mol 1 + α):</b> Vì bình chỉ chứa hai khí <code>NO₂</code> và <code>N₂O₄</code> chịu tổng áp suất cố định <code>P = 1.00 bar</code>, nếu đặt <code>x = P(NO₂)</code> (đơn vị <code>bar</code>, <code>0 &lt; x &lt; 1</code>) thì áp suất riêng phần của <code>N₂O₄</code> lúc cân bằng đơn giản là <code>P(N₂O₄) = 1.00 − x</code> (<code>bar</code>). Thay vào <code>K<sub>p</sub> = 0.14821</code> ta được ngay phương trình bậc hai chuẩn:</p>
          <div class="math-block">${frac('x²', '1.00 − x')} = 0.14821 &nbsp; ⇔ &nbsp; <code>x² + 0.14821x − 0.14821 = 0</code><br/>⇒ <code>x = P(NO₂)</code> = ${frac('−0.14821 + √[(0.14821)² + 4(0.14821)]', '2')} = 0.31794 bar; &nbsp;&nbsp; <code>P(N₂O₄)</code> = 0.68206 bar</div>

          <p><b>Bước 2 (Bảo toàn nguyên tử Nitơ để chuyển thẳng tỉ số phân áp suất sang độ phân li α):</b> Trong cùng thể tích và nhiệt độ của bình cân bằng, số mol mỗi khí tỉ lệ thuận với phân áp suất của nó. Vì cứ <code>2 mol NO₂</code> sinh ra từ <code>1 mol N₂O₄</code> đã bị phân li, nên lượng <code>N₂O₄</code> đã phân li tỉ lệ với <code>½ · P(NO₂)</code>, còn tổng lượng <code>N₂O₄</code> quy về ban đầu tỉ lệ với <code>P(N₂O₄) + ½ · P(NO₂)</code>:</p>
          <div class="math-block"><code>α</code> = ${frac('½ · P(NO₂)', 'P(N₂O₄) + ½ · P(NO₂)')} × 100% = ${frac('0.5 × 0.31794', '0.68206 + 0.5 × 0.31794')} × 100% = ${frac('0.15897', '0.84103')} × 100% = <b>18.9%</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Với bài toán xuất phát từ 1 chất tinh khiết <code>A ⇌ 2B</code>, công thức <code>K<sub>p</sub> = 4α²P ÷ (1 − α²)</code> ở Cách 1 cho phép giải không cần công thức nghiệm bậc hai. Tuy nhiên <b>Cách 2 (Đặt ẩn trực tiếp theo phân áp suất <code>Pᵢ</code>)</b> lại vượt trội hoàn toàn khi đề thi Cambridge C3L6 / VChO cho <b>hỗn hợp đầu không tinh khiết</b> (ví dụ nạp sẵn cả <code>N₂O₄</code>, <code>NO₂</code> và thêm khí trơ <code>Ar</code> ở áp suất tổng cố định) — khi đó công thức <code>4α²/(1−α²)</code> hết hiệu lực, còn phương pháp phân áp suất + bảo toàn nguyên tử Nitơ của Cách 2 vẫn giải gọn nhẹ trong 2 dòng!</p>
        `,
        finalAnswerHtml: 'Độ phân li cân bằng của <code>N₂O₄</code> ở <code>298 K, 1.00 bar</code> là <code>α = 18.9%</code>.',
        answerCalcHtml: '<code>K<sub>p</sub> = exp[−4730 ÷ (8.314 × 298)] = 0.14821</code>; từ <code>4α² ÷ (1 − α²) = 0.14821</code> ⇒ <code>α = √(0.14821 ÷ 4.14821) = 0.18902 = 18.9%</code>.',
        answerVerifyHtml: 'Kiểm chứng ngược qua phân áp suất Dalton: <code>P(NO₂) = 0.31794 bar</code>, <code>P(N₂O₄) = 0.68206 bar</code> ⇒ tổng áp suất <code>1.00000 bar</code> và <code>Δ<sub>r</sub> G° = −8.314 × 298 × ln(0.31794² ÷ 0.68206) = +4730 J/mol = +4.73 kJ/mol</code>.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Phân tích các bẫy phân li cân bằng khí thường gặp trong đề Cambridge C3L6 &amp; Duyên Hải</div>
          <ul>
            <li><b>Bẫy 1 (Quên tổng số mol khí tăng lên <code>1 + α</code> nên viết <code>P(NO₂) = 2α·P</code> và <code>P(N₂O₄) = (1 − α)·P</code>):</b> Đây là lỗi sai phổ biến số 1! Quên mẫu số <code>(1 + α)</code> dẫn tới phương trình sai <code>4α² ÷ (1 − α) = 0.14821</code>, giải ra đáp số sai <code>α = 17.5%</code> (và nếu kiểm tra lại tổng phân áp suất sẽ thấy <code>2αP + (1−α)P = (1+α)P ≠ P</code>!).</li>
            <li><b>Bẫy 2 (Không đổi <code>+4.73 kJ/mol</code> ra <code>+4730 J/mol</code> hoặc quên dấu trừ trong <code>−ΔG°/(RT)</code>):</b> Nếu bấm <code>exp(−4.73 / 2477.6) = 0.9981</code> sẽ tính sai <code>α = 44.7%</code>; nếu quên dấu trừ bấm <code>exp(+4730 / 2477.6) = 6.747</code> sẽ tính sai <code>α = 79.2%</code>!</li>
            <li><b>Bẫy 3 (Quên hệ số bình phương <code>2² = 4</code> của <code>[2α]²</code> trên tử số <code>P(NO₂)²</code>):</b> Bình phương mỗi <code>α²</code> mà quên bình phương hệ số <code>2</code> (viết <code>2α²/(1−α²) = K<sub>p</sub></code>) sẽ dẫn tới đáp số sai <code>α = 26.3%</code>.</li>
          </ul>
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
          <p><b>Giải nghĩa bản chất từ gốc:</b> Cả hai hằng số <code>K<sub>c</sub></code> và <code>K<sub>p</sub></code> cùng mô tả đúng một trạng thái cân bằng hóa học duy nhất trong tháp Haber–Bosch ở <code>773 K</code>, nhưng chúng đo mật độ phân tử bằng hai cây thước khác nhau: <code>K<sub>c</sub></code> đo bằng nồng độ mol thể tích <code>Cᵢ = nᵢ ÷ V (mol/L)</code>, trong khi <code>K<sub>p</sub></code> đo bằng phân áp suất <code>Pᵢ = Cᵢ · R · T (bar)</code>. Ở nhiệt độ cao <code>773 K</code>, mỗi <code>1 mol/L</code> nồng độ khí gây ra áp suất lên tới <code>R·T ≈ 64.3 bar</code>! Vì phản ứng tổng hợp amoniac làm giảm số mol khí từ <code>4 mol</code> xuống <code>2 mol</code> (<code>Δn = −2</code>), mẫu số của <code>K<sub>p</sub></code> chứa bậc <code>4</code> của áp suất còn tử số chỉ chứa bậc <code>2</code>, khiến giá trị số của <code>K<sub>p</sub></code> bị nén nhỏ đi đúng <code>(64.3)² ≈ 4130</code> lần so với <code>K<sub>c</sub></code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Chứng minh từ gốc Pᵢ = Cᵢ·RT tránh học vẹt nhầm dấu số mũ Δn):</b> Thay <code>Pᵢ = [i] · (RT)</code> trực tiếp vào thương số <code>P<sub>NH₃</sub>² ÷ (P<sub>N₂</sub> · P<sub>H₂</sub>³)</code> để thấy ngay nhân tử <code>(RT)<sup>2 − (1 + 3)</sup> = (RT)⁻²</code>.</li>
            <li><b>Mở khóa 2 (Chọn đúng giá trị hằng số khí R tương thích với cặp đơn vị L/mol và bar):</b> Vì <code>K<sub>c</sub></code> tính theo <code>L/mol</code> và <code>K<sub>p</sub></code> tính theo <code>bar</code>, bắt buộc dùng <code>R = 0.08314 L·bar/(mol·K)</code> (tuyệt đối không dùng <code>8.314 J/(mol·K)</code> hay <code>0.08206 L·atm/(mol·K)</code>!).</li>
            <li><b>Mở khóa 3 (Đọc đúng định dạng khoa học a × 10⁻⁵):</b> Sau khi tính ra <code>K<sub>p</sub> ≈ 1.4527 × 10⁻⁵ bar⁻²</code>, đối chiếu định dạng đề bài yêu cầu nhập riêng phần định trị <code>a = 1.45</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra sự tương thích hệ đơn vị L – bar – K &amp; Xác định hệ số khí):</b></p>
          <ul>
            <li>Phương trình hợp thức ở pha khí hoàn toàn: <code>1 N₂(k) + 3 H₂(k)</code> ${eqRxn('Fe, 773 K')} <code>2 NH₃(k)</code> (cả 3 chất đều ở pha khí; chất xúc tác sắt rắn <code>Fe</code> không tham gia vào biểu thức hằng số cân bằng).</li>
            <li>Nhiệt độ tuyệt đối: <code>T = 500 + 273 = 773 K</code>; hằng số cân bằng nồng độ: <code>K<sub>c</sub> = 6.00 × 10⁻² (L/mol)² = 0.0600 L²·mol⁻²</code>.</li>
            <li>Hằng số khí lý tưởng tương thích với đơn vị thể tích <code>L</code> và áp suất <code>bar</code>: <code>R = 0.08314 L·bar/(mol·K)</code> (chú ý <code>1 L·bar = 10⁻³ m³ × 10⁵ Pa = 100 J</code>, nên <code>8.314 J ÷ 100 = 0.08314 L·bar</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Bộ ba đại lượng đã đồng bộ hoàn toàn thứ nguyên là <code>T = 773 K</code>, <code>R = 0.08314 L·bar/(mol·K)</code> và <code>K<sub>c</sub> = 0.0600 (L/mol)²</code>.</p>

          <p><b>Bước 2 (Chứng minh hệ thức chuyển đổi Kp ↔ Kc từ phương trình khí lý tưởng &amp; Tính Δn):</b></p>
          <p>Áp dụng phương trình trạng thái khí lý tưởng cho cấu tử khí thứ <code>i</code> trong hỗn hợp cân bằng: <code>Pᵢ · V = nᵢ · R · T ⇒ Pᵢ = (nᵢ ÷ V) · R · T = [i] · R · T</code>. Thay trực tiếp vào biểu thức định nghĩa của <code>K<sub>p</sub></code> cho phản ứng tổng hợp <code>NH₃</code>:</p>
          <div class="math-block"><code>K<sub>p</sub></code> = ${frac('(P<sub>NH₃</sub>)²', 'P<sub>N₂</sub> · (P<sub>H₂</sub>)³')} = ${frac('([NH₃] · RT)²', '([N₂] · RT) · ([H₂] · RT)³')} = ${frac('[NH₃]²', '[N₂] · [H₂]³')} · (<code>R · T</code>)<sup>2 − (1 + 3)</sup></div>
          <p>Đặt <code>Δn = ∑ν<sub>khí</sub>(sản phẩm) − ∑ν<sub>khí</sub>(chất đầu) = 2 − (1 + 3) = −2</code>, ta thu được công thức chuyển đổi tường minh:</p>
          <div class="math-block"><code>K<sub>p</sub> = K<sub>c</sub> · (R · T)<sup>Δn</sup> = K<sub>c</sub> · (R · T)⁻²</code> = ${frac('K<sub>c</sub>', '(R · T)²')}</div>
          <ul>
            <li>Dấu âm của <code>Δn = −2</code> đẩy nhân tử <code>(R · T)²</code> xuống mẫu số.</li>
            <li>Thứ nguyên của <code>(R · T)²</code> là <code>L² · bar² · mol⁻²</code>, khi chia vào <code>K<sub>c</sub> (L² · mol⁻²)</code> sẽ khử sạch <code>L² · mol⁻²</code> để lại đúng <code>bar⁻²</code>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Hệ thức định lượng chính xác là <code>K<sub>p</sub> = K<sub>c</sub> ÷ (R · T)²</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số tìm hệ số a):</b></p>
          <p>Trước tiên tính giá trị của tích số <code>R · T</code> và bình phương <code>(R · T)²</code> tại <code>T = 773 K</code>:</p>
          <div class="math-block"><code>R · T</code> = 0.08314 L·bar/(mol·K) × 773 K = 64.26722 L·bar/mol<br/>(<code>R · T</code>)² = (64.26722)² = 4130.2756 (L·bar/mol)²</div>
          <p>Chia <code>K<sub>c</sub> = 0.0600 (L/mol)²</code> cho <code>(R · T)²</code> và đưa về dạng ký hiệu khoa học <code>a × 10⁻⁵ bar⁻²</code>:</p>
          <div class="math-block"><code>K<sub>p</sub></code> = ${frac('0.0600 (L/mol)²', '4130.2756 (L·bar/mol)²')} = 1.45269 × 10⁻⁵ bar⁻² &nbsp; ⇒ &nbsp; <code>a</code> = 1.4527 ≈ <b>1.45</b></div>
          <p>✅ <b>Chốt Bước 3:</b> Hằng số cân bằng áp suất là <code>K<sub>p</sub> = 1.45 × 10⁻⁵ bar⁻²</code>, ứng với hệ số <code>a = 1.45</code>.</p>

          <p><b>Bước 4 (Thử lại bằng phép biến đổi ngược, Kiểm tra chuẩn không thứ nguyên IUPAC &amp; Kết luận):</b></p>
          <ul>
            <li><b>Thử ngược lại <code>K<sub>c</sub></code> từ <code>K<sub>p</sub></code>:</b> <code>K<sub>c</sub> = K<sub>p</sub> × (R · T)² = (1.45269 × 10⁻⁵ bar⁻²) × 4130.2756 L²·bar²·mol⁻² = 0.06000 (L/mol)² = 6.00 × 10⁻² (L/mol)²</code> (khớp 100% dữ kiện gốc!).</li>
            <li><b>Đối chiếu chuẩn nhiệt động không thứ nguyên IUPAC:</b> Nếu viết dưới dạng hằng số cân bằng nhiệt động chuẩn không thứ nguyên (với <code>c° = 1 mol/L</code> và <code>p° = 1 bar</code>) thì <code>K°<sub>p</sub> = K°<sub>c</sub> · (R·T·c°/p°)<sup>Δn</sup> = 1.45 × 10⁻⁵</code>, từ đó suy ra <code>Δ<sub>r</sub> G°₇₇₃ = −RT ln K°<sub>p</sub> = +71.6 kJ/mol</code> — giải thích vì sao công nghiệp Haber–Bosch phải nén áp suất rất cao (<code>200 bar</code>) để kéo cân bằng sang phải!</li>
          </ul>
          <p><b>Kết luận:</b> Giá trị của hệ số <code>a</code> là <code>1.45</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Dựng một trạng thái cân bằng mẫu cụ thể thỏa mãn K<sub>c</sub> = 0.0600 để tránh mọi nhầm lẫn công thức mũ):</b> Trong phòng thi căng thẳng, nếu phân vân không chắc công thức là nhân <code>(RT)²</code> hay chia <code>(RT)²</code>, ta chỉ cần chọn một bình mẫu thể tích <code>1.00 L</code> ở <code>773 K</code> đang đạt cân bằng với nồng độ đơn vị <code>[N₂] = 1.00 mol/L</code> và <code>[H₂] = 1.00 mol/L</code>. Khi đó theo <code>K<sub>c</sub> = [NH₃]² ÷ ([N₂][H₂]³) = 0.0600</code>, nồng độ amoniac cân bằng trong bình mẫu là <code>[NH₃] = √0.0600 = 0.244949 mol/L</code>.</p>

          <p><b>Bước 2 (Tính trực tiếp phân áp suất Pᵢ = Cᵢ·RT của từng khí trong bình mẫu rồi thay vào định nghĩa K<sub>p</sub>):</b> Ở <code>773 K</code>, áp suất của <code>1.00 mol/L</code> khí là <code>P(N₂) = P(H₂) = 1.00 × 0.08314 × 773 = 64.26722 bar</code>, còn áp suất của amoniac là <code>P(NH₃) = 0.244949 × 64.26722 = 15.74220 bar</code>:</p>
          <div class="math-block"><code>K<sub>p</sub></code> = ${frac('[P(NH₃)]²', 'P(N₂) · [P(H₂)]³')} = ${frac('(15.74220 bar)²', '(64.26722 bar) × (64.26722 bar)³')} = ${frac('247.8169', '1.705918 × 10⁷')} = 1.4527 × 10⁻⁵ bar⁻² &nbsp; ⇒ &nbsp; <code>a</code> = <b>1.45</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cách 1 dùng giải tích chữ ngắn gọn chuẩn mực cho bài trình bày tự luận. Trong khi đó <b>Cách 2 (Phương pháp thử nghiệm trạng thái nồng độ đơn vị <code>1 M</code>)</b> là kỹ thuật tự kiểm chứng bất khả chiến bại của các tuyển thủ IMChO: chỉ mất 10 giây bấm máy từ định nghĩa gốc <code>P = CRT</code>, bạn loại bỏ <code>100%</code> nguy cơ nhớ ngược dấu của <code>Δn</code> (nhất là khi phương trình có lẫn chất rắn/lỏng hoặc viết dưới dạng hệ số phân số <code>½ N₂ + 3/2 H₂ ⇌ NH₃</code> làm <code>Δn = −1</code>)!</p>
        `,
        finalAnswerHtml: '<code>K<sub>p</sub> = 1.45 × 10⁻⁵ bar⁻²</code> (hệ số <code>a = 1.45</code>).',
        answerCalcHtml: '<code>Δn = 2 − (1 + 3) = −2</code>; <code>R·T = 0.08314 × 773 = 64.2672 L·bar/mol</code> ⇒ <code>K<sub>p</sub> = 0.0600 ÷ (64.2672)² = 1.4527 × 10⁻⁵ bar⁻² ⇒ a = 1.45</code>.',
        answerVerifyHtml: 'Kiểm chứng ngược từ trạng thái mẫu <code>[N₂] = [H₂] = 1.00 M, [NH₃] = √0.0600 M</code> cho <code>P(N₂) = P(H₂) = 64.267 bar</code>, <code>P(NH₃) = 15.742 bar</code> ⇒ <code>K<sub>p</sub> = 15.742² ÷ 64.267⁴ = 1.4527 × 10⁻⁵ bar⁻²</code> (khớp tuyệt đối).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Phân tích các bẫy chuyển đổi Kp ↔ Kc thường gặp trong đề Olympic 30/4 &amp; IMChO</div>
          <ul>
            <li><b>Bẫy 1 (Thay nhầm hằng số <code>R = 8.314 J/(mol·K)</code> hoặc <code>R = 0.08206 L·atm/(mol·K)</code>):</b> Nếu thay <code>R = 8.314</code> (lệch gấp <code>100</code> lần vì <code>1 L·bar = 100 J</code>) sẽ làm <code>(RT)²</code> lớn gấp <code>10⁴</code> lần, ra sai <code>1.45 × 10⁻⁹</code>; còn nếu thay thói quen cũ <code>R = 0.08206</code> (của đơn vị <code>atm</code> thay vì <code>bar</code>!) sẽ tính ra <code>0.0600 ÷ (0.08206 × 773)² = 1.49 × 10⁻⁵</code>, dẫn tới đáp số sai <code>a = 1.49</code>!</li>
            <li><b>Bẫy 2 (Lấy nhầm dấu dương <code>Δn = +2</code> thay vì <code>Δn = −2</code> hoặc dùng độ C <code>t = 500</code> thay vì <code>T = 773 K</code>):</b> Nếu tính <code>Δn = 4 − 2 = +2</code> rồi nhân <code>0.0600 × (64.27)²</code> sẽ vọt lên kết quả sai khổng lồ <code>247.8 bar²</code>; nếu quên đổi Kelvin mà dùng <code>0.08314 × 500 = 41.57</code> sẽ dẫn tới đáp số sai <code>a = 3.47</code>!</li>
            <li><b>Bẫy 3 (Tính gộp cả chất xúc tác rắn <code>Fe(r)</code> vào <code>Δn</code>):</b> Chỉ các cấu tử ở <b>pha khí</b> mới tuân theo <code>Pᵢ = Cᵢ·RT</code> và được tính trong <code>Δn</code>; mọi chất rắn và lỏng nguyên chất (kể cả xúc tác <code>Fe</code>) đều không được cộng vào tổng hệ số mol khí.</li>
          </ul>
        `
      }
    },

    /* ======================================================================
       307: TÍNH CHẤT TẬP HỢP DUNG DỊCH (ΔTf, Π), HỆ SỐ VAN 'T HOFF & ĐIME HÓA
       ====================================================================== */
    {
      id: 307,
      grade: 3,
      domain: 'phys',
      curriculumRank: 5,
      traditions: ['us', 'asia', 'eu_cont'],
      topic: 'Chuyên đề 05: Tính Chất Tập Hợp Dung Dịch (ΔTf, Π), Hệ Số Van \'t Hoff & Đime Hóa',
      shortTitle: 'Tính Chất Tập Hợp Dung Dịch (ΔTf, Π), Hệ Số Van \'t Hoff & Đime Hóa',
      title: 'Phối Chế Chất Chống Đông Etylen Glicol Cho Két Nước Ô Tô Qua Độ Hạ Điểm Đông Đặc',
      exam: 'Waterloo Chem 13 News (Canada) & USNCO National (ACS Mỹ)',
      stars: 4,
      vizId: 'chem_307_collig',
      vizTitle: 'Mô Phỏng Nghiệm Lạnh ΔTf, Áp Suất Thẩm Thấu Π & Cân Bằng Điện Ly – Đime Hóa Van \'t Hoff',
      vizGuideHtml: 'Kéo thanh trượt nồng độ molan <code>b</code> hoặc chọn chế độ <b>Không điện ly (i = 1) / Điện ly axit yếu (i &gt; 1) / Đime hóa trong benzen (i &lt; 1)</b> để quan sát sự dịch chuyển điểm đóng băng <code>T<sub>f</sub></code> và cột áp suất thẩm thấu <code>Π</code>.',
      answerUnit: 'g',
      answerTolerance: { value: 155, relTol: 0.005, absTol: 0.5 },
      answerPlaceholder: 'Nhập khối lượng etylen glicol theo g (VD: 155)...',
      acceptedAnswers: ['155', '155.0'],
      statementHtml: `
        <p>Tại các vùng mùa đông lạnh ở Bắc Mỹ, nước làm mát động cơ ô tô được pha thêm chất chống đông etylen glicol <code>HO–CH₂–CH₂–OH</code> (<code>C₂H₆O₂</code>, khối lượng mol <code>M = 62.0 g/mol</code>, là chất không điện ly <code>i = 1</code> và hầu như không bay hơi). Người ta hòa tan một lượng etylen glicol tinh khiết vào <code>500 g</code> (<code>0.500 kg</code>) nước nguyên chất (điểm đông đặc chuẩn <code>T°<sub>f</sub> = 0.00 °C</code>, hằng số nghiệm lạnh <code>K<sub>f</sub> = 1.86 °C·kg/mol</code>) để dung dịch thu được chỉ bắt đầu đóng băng ở nhiệt độ <code>T<sub>f</sub> = −9.30 °C</code>.</p>
        <p>Tính khối lượng etylen glicol <code>C₂H₆O₂</code> cần hòa tan (theo đơn vị <code>g</code>).</p>
      `,
      hints: [
        'Tính độ hạ điểm đông đặc (luôn mang dấu dương): <code>ΔT<sub>f</sub> = T°<sub>f</sub>(H₂O) − T<sub>f</sub>(dung dịch) = 0.00 − (−9.30) = 9.30 °C</code>.',
        'Áp dụng định luật nghiệm lạnh Raoult – Van \'t Hoff cho chất không điện ly (<code>i = 1</code>): <code>ΔT<sub>f</sub> = i · K<sub>f</sub> · b</code> để suy ra nồng độ molan <code>b</code> (số mol chất tan trên <code>1 kg</code> dung môi nước).',
        'Lưu ý <code>m<sub>dung môi</sub> = 500 g = 0.500 kg</code>: tính số mol <code>n = b × m<sub>dung môi</sub></code> rồi nhân với <code>M = 62.0 g/mol</code>.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao hòa tan etylen glicol vào nước lại ngăn két nước ô tô đóng băng vỡ lốc máy dưới trời tuyết âm độ? Ở mức nhiệt động lực học, khi dung dịch bắt đầu đông đặc, chỉ có các phân tử nước kết tinh tách ra thành mạng tinh thể băng tinh khiết (<code>H₂O(r)</code>), còn etylen glicol ở lại pha lỏng. Sự có mặt của các phân tử chất tan làm tăng entropy trộn lẫn và <b>hạ thấp thế hóa học</b> của nước lỏng (<code>μ<sub>lỏng</sub> = μ°<sub>lỏng</sub> + RT ln x<sub>H₂O</sub> &lt; μ°<sub>lỏng</sub></code>), buộc hệ phải hạ nhiệt độ xuống thấp hơn <code>0.00 °C</code> một khoảng <code>ΔT<sub>f</sub></code> thì đường thế hóa học của nước lỏng mới cắt lại đường thế hóa học của tinh thể băng! Sai lầm chí mạng khi lắp công thức máy móc là nhầm mẫu số của <b>nồng độ molan <code>b</code> (mol chất tan / kg dung môi nguyên chất)</b> sang thể tích dung dịch (lít) hoặc tổng khối lượng dung dịch, hoặc quên đổi <code>500 g</code> nước ra <code>0.500 kg</code>.</p>
        <ol>
          <li><b>Mở khóa 1 (Định nghĩa độ hạ điểm đông đặc ΔT<sub>f</sub> dương &amp; đồng bộ kg dung môi):</b> Nước nguyên chất đông đặc ở <code>T°<sub>f</sub> = 0.00 °C</code>, dung dịch đông đặc ở <code>T<sub>f</sub> = −9.30 °C</code> ⇒ độ hạ điểm đông đặc là <code>ΔT<sub>f</sub> = 0.00 − (−9.30) = 9.30 °C</code>; khối lượng dung môi nước là <code>m<sub>dm</sub> = 500 g = 0.500 kg</code>.</li>
          <li><b>Mở khóa 2 (Giải nồng độ molan b từ định luật nghiệm lạnh Raoult):</b> Vì etylen glicol là điol cộng hóa trị không phân ly thành ion trong nước (<code>i = 1</code>) và không bay hơi, ta có <code>ΔT<sub>f</sub> = K<sub>f</sub> · b ⇒ b = 9.30 ÷ 1.86 = 5.00 mol/kg</code>.</li>
          <li><b>Mở khóa 3 (Quy từ nồng độ molan sang số mol và khối lượng chất tan):</b> Trong <code>0.500 kg</code> nước cần đúng <code>n = 5.00 × 0.500 = 2.50 mol C₂H₆O₂</code>, nhân phân tử khối <code>62.0 g/mol</code> thu được <code>155 g</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Qua nồng độ molan b ★',
          title: 'Phương pháp chuẩn từ định luật nghiệm lạnh Raoult – Van \'t Hoff và nồng độ molan',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Đổi đơn vị chuẩn SI kg dung môi &amp; Thiết lập mô hình nghiệm lạnh):</b></p>
            <ul>
              <li>Chất tan: Etylen glicol <code>C₂H₆O₂</code> (<code>HO–CH₂–CH₂–OH</code>), có khối lượng mol <code>M = 2(12.0) + 6(1.0) + 2(16.0) = 62.0 g/mol</code>; là chất hữu cơ cộng hóa trị không điện ly nên hệ số Van 't Hoff <code>i = 1</code>.</li>
              <li>Dung môi: Nước nguyên chất có điểm đông đặc chuẩn <code>T°<sub>f</sub> = 0.00 °C</code>, hằng số nghiệm lạnh <code>K<sub>f</sub> = 1.86 °C·kg/mol</code>, và khối lượng đổi sang đơn vị chuẩn kilôgam (<code>1 kg = 1000 g</code>): <code>m<sub>dm</sub> = 500 g = 500 ÷ 1000 = 0.500 kg</code>.</li>
              <li>Độ hạ điểm đông đặc yêu cầu của hệ làm mát: <code>ΔT<sub>f</sub> = T°<sub>f</sub> − T<sub>f</sub> = 0.00 °C − (−9.30 °C) = +9.30 °C</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Đã chuẩn hóa khối lượng dung môi <code>m<sub>dm</sub> = 0.500 kg</code>, hệ số <code>i = 1</code> và độ hạ điểm đông đặc <code>ΔT<sub>f</sub> = 9.30 °C</code>.</p>

            <p><b>Bước 2 (Áp dụng định luật nghiệm lạnh Raoult – Van \'t Hoff &amp; Lập hệ thức chữ tường minh):</b></p>
            <p>Với chất tan không bay hơi, không tạo dung dịch rắn với băng khi kết tinh, độ hạ điểm đông đặc <code>ΔT<sub>f</sub></code> tỉ lệ thuận với tổng nồng độ molan của các tiểu phân chất tan trong dung môi:</p>
            <div class="math-block"><code>ΔT<sub>f</sub> = i · K<sub>f</sub> · b</code>; &nbsp;&nbsp;&nbsp;&nbsp; trong đó &nbsp; <code>b</code> = ${frac('n<sub>ct</sub>', 'm<sub>dm</sub>')} = ${frac('m<sub>ct</sub>', 'M · m<sub>dm</sub>')}</div>
            <p>Kết hợp hai phương trình trên với <code>i = 1</code>, ta rút ra biểu thức chữ xác định nồng độ molan <code>b</code> và khối lượng etylen glicol cần hòa tan <code>m<sub>ct</sub></code>:</p>
            <div class="math-block"><code>b</code> = ${frac('ΔT<sub>f</sub>', 'i · K<sub>f</sub>')}; &nbsp;&nbsp;&nbsp;&nbsp; <code>m<sub>ct</sub> = n<sub>ct</sub> · M = (b · m<sub>dm</sub>) · M</code></div>
            <ul>
              <li><code>b</code> là nồng độ molan (đơn vị <code>mol/kg</code> dung môi, hoàn toàn độc lập với sự giãn nở nhiệt thể tích khi nhiệt độ hạ xuống <code>−9.30 °C</code>!).</li>
              <li><code>m<sub>dm</sub> = 0.500 kg</code> là khối lượng riêng phần dung môi nước nguyên chất (không cộng khối lượng etylen glicol vào mẫu số!).</li>
              <li><code>m<sub>ct</sub></code> là khối lượng etylen glicol tính ra đơn vị <code>g</code> khi <code>M</code> mang đơn vị <code>g/mol</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Hệ thức định lượng hai chặng là <code>b = ΔT<sub>f</sub> ÷ K<sub>f</sub></code> và <code>m<sub>ct</sub> = b · m<sub>dm</sub> · M</code>.</p>

            <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
            <p>Trước hết, tính nồng độ molan <code>b</code> của etylen glicol trong dung dịch làm mát và suy ra số mol chất tan <code>n<sub>ct</sub></code> ứng với <code>0.500 kg</code> nước:</p>
            <div class="math-block"><code>b</code> = ${frac('9.30 °C', '1 × 1.86 °C·kg/mol')} = 5.00 mol/kg<br/><code>n<sub>ct</sub> = b · m<sub>dm</sub></code> = (5.00 mol/kg) × (0.500 kg) = 2.50 mol</div>
            <p>Nhân số mol <code>n<sub>ct</sub> = 2.50 mol</code> với khối lượng mol phân tử <code>M = 62.0 g/mol</code> để thu được khối lượng etylen glicol cần dùng:</p>
            <div class="math-block"><code>m(C₂H₆O₂) = n<sub>ct</sub> · M</code> = (2.50 mol) × (62.0 g/mol) = <b>155.0 g</b> = <b>155 g</b></div>
            <p>✅ <b>Chốt Bước 3:</b> Khối lượng etylen glicol cần hòa tan vào <code>500 g</code> nước là <code>155 g</code>.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra thứ nguyên / Tỉ lệ thực tế kỹ thuật ô tô &amp; Kết luận):</b></p>
            <ul>
              <li><b>Kiểm tra thứ nguyên:</b> <code>[°C] ÷ [°C · kg · mol⁻¹] × [kg] × [g · mol⁻¹] = [mol · kg⁻¹] × [kg] × [g · mol⁻¹] = g</code> (khớp tuyệt đối đơn vị khối lượng gam).</li>
              <li><b>Thử ngược lại vào phương trình gốc &amp; đối chiếu thực tiễn:</b> Hòa tan <code>155 g C₂H₆O₂</code> (<code>155 ÷ 62.0 = 2.50 mol</code>) vào <code>0.500 kg</code> nước tạo nồng độ molan <code>b = 2.50 ÷ 0.500 = 5.00 mol/kg</code>, hạ điểm đông đặc xuống <code>T<sub>f</sub> = 0.00 − 1.86 × 5.00 = −9.30 °C</code> (khớp 100% đề gốc). Về mặt kỹ thuật ô tô, dung dịch thu được có nồng độ phần trăm khối lượng <code>C% = 155 ÷ (155 + 500) × 100% = 23.7%</code> (tương ứng ~<code>22%</code> thể tích nước làm mát thương mại, hoàn toàn nằm trong miền dung dịch chống đông chuẩn của sổ tay SAE!).</li>
            </ul>
            <p><b>Kết luận:</b> Cần hòa tan <code>155 g</code> etylen glicol vào <code>500 g</code> nước.</p>
          `
        },
        {
          tab: 'Cách 2: Biểu thức giải tích đóng & Tỉ lệ chuẩn hóa 1 kg',
          title: 'Khử biến trung gian bằng công thức giải tích một bước và phương pháp chuẩn hóa 1000 g dung môi',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập hệ số tải chất tan trên 1 kg dung môi chuẩn):</b> Thay vì tách riêng bước tìm nồng độ molan và số mol, ta rút trực tiếp khối lượng chất tan <code>m<sub>ct</sub> (g)</code> theo khối lượng dung môi <code>m<sub>dm(g)</sub></code> tính bằng gam (<code>m<sub>dm(kg)</sub> = m<sub>dm(g)</sub> ÷ 1000</code>):</p>
            <div class="math-block"><code>ΔT<sub>f</sub></code> = <code>K<sub>f</sub></code> × ${frac('1000 · m<sub>ct</sub>', 'M · m<sub>dm(g)</sub>')} &nbsp; ⇒ &nbsp; <code>m<sub>ct</sub></code> = ${frac('M · m<sub>dm(g)</sub> · ΔT<sub>f</sub>', '1000 · K<sub>f</sub>')}</div>

            <p><b>Bước 2 (Thay số trực tiếp trên một phân thức duy nhất):</b> Nhận thấy tỉ số <code>ΔT<sub>f</sub> ÷ K<sub>f</sub> = 9.30 ÷ 1.86 = 5.00</code> và tỉ số <code>m<sub>dm(g)</sub> ÷ 1000 = 500 ÷ 1000 = 0.500</code> đều là các bội số thập phân tròn trịa:</p>
            <div class="math-block"><code>m<sub>ct</sub></code> = ${frac('(62.0 g/mol) × (500 g) × (9.30 °C)', '1000 (g/kg) × (1.86 °C·kg/mol)')} = 62.0 × 0.500 × 5.00 = <b>155 g</b></div>

            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Công thức giải tích đóng <code>M = (1000 · K<sub>f</sub> · m<sub>ct</sub>) ÷ (ΔT<sub>f</sub> · m<sub>dm(g)</sub>)</code> ở <b>Cách 2</b> chính là phương trình kinh điển của <b>phép đo khối lượng mol bằng nghiệm lạnh (<i>Cryoscopy</i> — phương pháp Beckmann)</b> trong các kỳ thi Waterloo Chem 13 News và USNCO: chỉ cần một dòng biến đổi duy nhất, bạn vừa tìm được <code>m<sub>ct</sub></code> khi biết <code>M</code>, vừa đảo vế tìm ngay được phân tử khối <code>M</code> của hợp chất hữu cơ chưa biết mà không phát sinh bất kỳ sai số làm tròn trung gian nào!</p>
          `
        }
      ],
      finalAnswerHtml: 'Khối lượng etylen glicol cần hòa tan là <code>m = 155 g</code>.',
      answerCalcHtml: '<code>ΔT<sub>f</sub> = 0.00 − (−9.30) = 9.30 °C</code>; <code>b = 9.30 ÷ 1.86 = 5.00 mol/kg</code> ⇒ <code>n(C₂H₆O₂) = 5.00 × 0.500 kg = 2.50 mol</code> ⇒ <code>m = 2.50 × 62.0 = 155 g</code>.',
      answerVerifyHtml: 'Kiểm chứng ngược từ <code>155 g C₂H₆O₂</code>: <code>n = 155 ÷ 62.0 = 2.50 mol</code> hòa tan trong <code>0.500 kg H₂O</code> cho <code>b = 5.00 mol/kg</code> ⇒ <code>T<sub>f</sub> = 0.00 − 1.86 × 5.00 = −9.30 °C</code> (khớp 100% dữ kiện gốc).',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp trong đề Waterloo Chem 13 News &amp; USNCO</div>
        <ul>
          <li><b>Bẫy 1 (Quên đổi <code>500 g</code> nước sang <code>0.500 kg</code> khi nhân nồng độ molan <code>b</code>):</b> Hằng số <code>K<sub>f</sub> = 1.86 °C·kg/mol</code> mang thứ nguyên <b>kilôgam dung môi</b>. Nếu lấy <code>n = 5.00 × 500 = 2500 mol</code> sẽ dẫn tới đáp số sai gấp <code>1000</code> lần là <code>155,000 g</code>!</li>
          <li><b>Bẫy 2 (Tưởng <code>HO–CH₂–CH₂–OH</code> có 2 nhóm <code>–OH</code> nên điện ly ra ion <code>OH⁻</code> với <code>i = 3</code>):</b> Etylen glicol là ancol hai chức cộng hóa trị trung tính (<code>pK<sub>a</sub> ≈ 15.1</code>), hoàn toàn không phân ly thành bazơ <code>OH⁻</code> như <code>Ca(OH)₂</code>! Nếu gán nhầm <code>i = 3</code> sẽ chia ba kết quả dẫn tới đáp số sai <code>51.7 g</code>!</li>
          <li><b>Bẫy 3 (Nhầm mẫu số nồng độ molan là tổng khối lượng dung dịch <code>m<sub>ct</sub> + 500</code> thay vì riêng khối lượng dung môi <code>500 g</code>):</b> Nếu giải nhầm phương trình <code>(m ÷ 62) ÷ [(500 + m) ÷ 1000] = 5.00</code> sẽ dẫn tới đáp số sai <code>224.6 g</code>! Mẫu số của <code>b</code> luôn chỉ tính riêng khối lượng dung môi nguyên chất.</li>
        </ul>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Trong bài toán thực tế kỹ thuật ô tô Bắc Mỹ, người ta không pha etylen glicol nguyên chất <code>100%</code> (vốn tự đông đặc ở <code>−12.9 °C</code>!), mà pha hỗn hợp eutectic <code>60% C₂H₆O₂ + 40% H₂O</code> đạt điểm chống đông cực tiểu xuống tận <code>−49 °C</code> nhờ sự phá vỡ mạng liên kết hiđro đối xứng của cả hai cấu tử.</p>
      `,

      exam2: {
        title: 'Xác Định Phân Tử Khối Enzyme Tinh Khiết Bằng Phép Đo Áp Suất Thẩm Thấu (Osmometry)',
        exam: 'USNCO National (ACS Mỹ) & Kagaku Grand Prix (CSJ Nhật Bản)',
        twistSummary: 'Chuyển sang tính chất tập hợp nhạy nhất cho đại phân tử sinh học (protein, enzyme, polime): đo áp suất thẩm thấu Π = C·R·T để tìm khối lượng mol theo kilodalton (kDa).',
        answerUnit: 'kDa',
        answerTolerance: { value: 36, relTol: 0.008, absTol: 0.2 },
        answerPlaceholder: 'Nhập khối lượng mol enzyme theo kDa (VD: 36)...',
        acceptedAnswers: ['36', '36.0'],
        statementHtml: `
          <p>Để xác định khối lượng mol phân tử của một enzyme sinh học mới phân lập mà không làm biến tính cấu trúc bậc ba của nó, nhà hóa sinh hòa tan hoàn toàn <code>1.80 g</code> enzyme tinh khiết (xem là chất không điện ly, <code>i = 1</code>) vào dung dịch đệm loãng định mức thành đúng <code>100.0 mL</code> (<code>0.100 L</code>) dung dịch. Ở nhiệt độ phòng thí nghiệm <code>27 °C</code> (<code>T = 300 K</code>), áp suất thẩm thấu cân bằng của dung dịch đo qua màng bán thấm chỉ cho dung môi đi qua là <code>Π = 0.0123 atm</code>. Cho hằng số khí lý tưởng <code>R = 0.0820 L·atm·mol⁻¹·K⁻¹</code> và đơn vị khối lượng nguyên tử thống nhất <code>1 kDa = 1000 g/mol</code>.</p>
          <p>Tính khối lượng mol phân tử <code>M</code> của enzyme trên theo đơn vị <code>kDa</code>.</p>
        `,
        hints: [
          'Áp dụng phương trình áp suất thẩm thấu Van \'t Hoff cho dung dịch loãng không điện ly (<code>i = 1</code>): <code>Π = C · R · T</code> để tính nồng độ mol/L <code>C</code> của enzyme.',
          'Từ nồng độ <code>C</code> và thể tích dung dịch <code>V = 100.0 mL = 0.100 L</code>, tính số mol enzyme <code>n = C × V</code> rồi suy ra <code>M = m ÷ n</code> (đơn vị <code>g/mol</code>).',
          'Chia giá trị <code>M (g/mol)</code> cho <code>1000</code> để quy đổi sang đơn vị hóa sinh quốc tế <code>kDa</code> (<code>1 Da = 1 g/mol</code>).'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao các phòng thí nghiệm Hóa sinh &amp; Polime trên thế giới luôn dùng <b>áp suất thẩm thấu <code>Π</code></b> chứ tuyệt đối không dùng độ hạ điểm đông đặc <code>ΔT<sub>f</sub></code> hay độ tăng điểm sôi <code>ΔT<sub>b</sub></code> để đo phân tử khối protein hàng chục nghìn <code>g/mol</code>? Thứ nhất, đun sôi sẽ làm biến tính đông tụ enzyme ngay lập tức. Thứ hai và quan trọng hơn về mặt vật lý đo lường: với dung dịch protein rất loãng cỡ <code>5 × 10⁻⁴ M</code>, độ hạ điểm đông đặc chỉ vỏn vẹn <code>ΔT<sub>f</sub> ≈ 1.86 × 5 × 10⁻⁴ ≈ 0.00093 °C</code> (nhỏ hơn nhiễu nhiệt kế!), trong khi áp suất thẩm thấu <code>Π = 0.0123 atm</code> nâng cột nước trong ống mao quản thẩm thấu kế lên độ cao <code>h ≈ 0.0123 × 1033 cm ≈ 12.7 cm</code> — đọc chính xác tới từng milimet bằng mắt thường! Thí sinh dễ trượt bài này nếu quên đổi <code>27 °C → 300 K</code>, dùng sai hằng số <code>R = 8.314</code> khi áp suất đang ở <code>atm</code>, hoặc quên quy đổi từ <code>g/mol</code> sang <code>kDa</code>.</p>
          <ol>
            <li><b>Mở khóa 1 (Đồng bộ tam giác đơn vị L – atm – K quanh hằng số R = 0.0820):</b> Thể tích <code>V = 100.0 mL = 0.100 L</code>, nhiệt độ tuyệt đối <code>T = 27 + 273 = 300 K</code>, áp suất thẩm thấu <code>Π = 0.0123 atm</code> khớp hoàn toàn với <code>R = 0.0820 L·atm·mol⁻¹·K⁻¹</code>.</li>
            <li><b>Mở khóa 2 (Giải nồng độ mol C từ định luật thẩm thấu Van \'t Hoff):</b> Với <code>RT = 0.0820 × 300 = 24.60 L·atm/mol</code>, nồng độ mol của enzyme là <code>C = Π ÷ (RT) = 0.0123 ÷ 24.60 = 5.00 × 10⁻⁴ mol/L</code>.</li>
            <li><b>Mở khóa 3 (Tính M theo g/mol rồi chuẩn hóa sang kilodalton kDa):</b> Trong <code>0.100 L</code> có <code>n = 5.00 × 10⁻⁵ mol</code> ứng với <code>1.80 g ⇒ M = 36,000 g/mol = 36.0 kDa</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Đồng bộ hệ đơn vị L – atm – K &amp; Thiết lập mô hình thẩm thấu màng):</b></p>
          <ul>
            <li>Khối lượng mẫu enzyme tinh khiết hòa tan: <code>m = 1.80 g</code> (chất không điện ly trong điều kiện khảo sát nên hệ số Van 't Hoff <code>i = 1</code>).</li>
            <li>Đổi thể tích dung dịch sang lít: <code>V = 100.0 mL = 100.0 × 10⁻³ L = 0.100 L</code>; đổi nhiệt độ sang thang tuyệt đối Kelvin: <code>T = 27 + 273 = 300 K</code>.</li>
            <li>Áp suất thẩm thấu đo được tại cân bằng thủy tĩnh qua màng bán thấm: <code>Π = 0.0123 atm</code>; hằng số khí tương thích thứ nguyên là <code>R = 0.0820 L·atm·mol⁻¹·K⁻¹</code>; hệ số đổi đơn vị phân tử khối hóa sinh: <code>1 kDa = 1000 Da = 1000 g/mol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Toàn bộ thông số đã đồng bộ chuẩn với <code>R = 0.0820 L·atm·mol⁻¹·K⁻¹</code>: <code>V = 0.100 L</code>, <code>T = 300 K</code>, <code>Π = 0.0123 atm</code>.</p>

          <p><b>Bước 2 (Áp dụng định luật áp suất thẩm thấu Van \'t Hoff &amp; Lập hệ thức chữ tường minh):</b></p>
          <p>Đối với dung dịch loãng lý tưởng của chất tan đại phân tử không lọt qua lỗ màng bán thấm (với <code>i = 1</code>), áp suất dư tối thiểu cần tác dụng lên mặt dung dịch để ngăn dòng dung môi thẩm thấu ròng đi vào tuân theo phương trình Van 't Hoff:</p>
          <div class="math-block"><code>Π = i · C · R · T = C · R · T</code>; &nbsp;&nbsp;&nbsp;&nbsp; trong đó &nbsp; <code>C</code> = ${frac('n', 'V')} = ${frac('m', 'M · V')}</div>
          <p>Từ đó ta rút được chuỗi công thức xác định nồng độ mol <code>C</code>, số mol enzyme <code>n</code> và khối lượng mol phân tử <code>M</code>:</p>
          <div class="math-block"><code>C</code> = ${frac('Π', 'R · T')}; &nbsp;&nbsp;&nbsp;&nbsp; <code>n = C · V</code>; &nbsp;&nbsp;&nbsp;&nbsp; <code>M</code> = ${frac('m', 'n')} &nbsp; (g/mol)</div>
          <ul>
            <li>Khác với định luật nghiệm lạnh dùng nồng độ molan <code>b (mol/kg)</code>, phương trình áp suất thẩm thấu dùng <b>nồng độ mol thể tích <code>C (mol/L)</code></b> đo trực tiếp tại đúng nhiệt độ thí nghiệm <code>T = 300 K</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Lộ trình giải tuần tự là tính tích <code>R · T</code> → tìm nồng độ <code>C = Π ÷ (RT)</code> → tìm <code>M = m ÷ (C · V)</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
          <p>Tính tích nhiệt năng khí <code>R · T</code> ở <code>300 K</code>, suy ra nồng độ mol/L <code>C</code> và số mol <code>n</code> của enzyme trong <code>0.100 L</code> dung dịch:</p>
          <div class="math-block"><code>R · T</code> = (0.0820 L·atm·mol⁻¹·K⁻¹) × (300 K) = 24.60 L·atm/mol<br/><code>C</code> = ${frac('0.0123 atm', '24.60 L·atm/mol')} = 0.000500 mol/L = 5.00 × 10⁻⁴ mol/L<br/><code>n = C · V</code> = (5.00 × 10⁻⁴ mol/L) × (0.100 L) = 5.00 × 10⁻⁵ mol</div>
          <p>Chia khối lượng mẫu <code>m = 1.80 g</code> cho số mol <code>n</code> rồi quy đổi từ <code>g/mol</code> sang đơn vị kilodalton (<code>kDa</code>):</p>
          <div class="math-block"><code>M</code> = ${frac('1.80 g', '5.00 × 10⁻⁵ mol')} = 36,000 g/mol = ${frac('36,000', '1000')} kDa = <b>36.0 kDa</b> = <b>36 kDa</b></div>
          <p>✅ <b>Chốt Bước 3:</b> Khối lượng mol phân tử của enzyme tinh khiết là <code>M = 36,000 g/mol = 36.0 kDa</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra thứ nguyên / Quy mô sinh học phân tử &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra thứ nguyên:</b> <code>[g] × [L · atm · mol⁻¹ · K⁻¹] × [K] ÷ ([atm] × [L]) = g · mol⁻¹</code>, chia <code>1000 (g·mol⁻¹ / kDa)</code> ra đúng <code>kDa</code>.</li>
            <li><b>Thử ngược lại &amp; kiểm tra tính hợp lý hóa sinh:</b> Một chuỗi polipeptit điển hình có khối lượng trung bình ~<code>110 Da</code> mỗi gốc axit amin, nên phân tử khối <code>36.0 kDa</code> ứng với một enzyme đơn chuỗi gồm khoảng <code>325 – 330</code> axit amin (cỡ enzyme <i>pepsin</i> <code>34.6 kDa</code> hoặc tiểu đơn vị <i>lactate dehydrogenase</i> <code>36.0 kDa</code>!). Thay ngược <code>M = 36,000 g/mol</code> cho <code>Π = [1.80 ÷ (36,000 × 0.100)] × 0.0820 × 300 = 0.0123 atm</code> (trùng khít 100%).</li>
          </ul>
          <p><b>Kết luận:</b> Khối lượng mol phân tử của enzyme là <code>M = 36 kDa</code> (<code>36.0 kDa</code>).</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Thiết lập phương trình thẩm thấu rút gọn theo nồng độ khối lượng ρ<sub>m</sub> = m / V):</b> Trong thực hành hóa lý cao phân tử (phương trình thẩm thấu virial Zimm – Van 't Hoff), người ta không tính số mol trung gian mà định nghĩa trực tiếp <b>nồng độ khối lượng</b> <code>ρ<sub>m</sub> = m ÷ V</code> (đơn vị <code>g/L</code>). Thế <code>C = ρ<sub>m</sub> ÷ M</code> vào <code>Π = C · R · T</code> cho ngay biểu thức giải tích đóng:</p>
          <div class="math-block"><code>Π</code> = ${frac('ρ<sub>m</sub> · R · T', 'M')} &nbsp; ⇔ &nbsp; <code>M</code> = ${frac('ρ<sub>m</sub> · R · T', 'Π')}</div>

          <p><b>Bước 2 (Tính nhanh nồng độ khối lượng ρ<sub>m</sub> và thế số một dòng):</b> Hòa tan <code>1.80 g</code> trong <code>0.100 L</code> cho nồng độ khối lượng cực tròn <code>ρ<sub>m</sub> = 1.80 ÷ 0.100 = 18.0 g/L</code>:</p>
          <div class="math-block"><code>M</code> = ${frac('(18.0 g/L) × (0.0820 L·atm·mol⁻¹·K⁻¹) × (300 K)', '0.0123 atm')} = ${frac('442.8', '0.0123')} = 36,000 g/mol = <b>36.0 kDa</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Khi đề thi USNCO Part II hoặc Kagaku Grand Prix cho một bảng gồm 3–4 cặp số liệu <code>(ρ<sub>m</sub>, Π)</code> ở các độ pha loãng khác nhau của polime/protein không lý tưởng, công thức <code>Π ÷ ρ<sub>m</sub> = (RT ÷ M) + B₂ · ρ<sub>m</sub></code> của <b>Cách 2</b> cho phép học sinh ngoại suy tung độ gốc tại <code>ρ<sub>m</sub> → 0</code> để tìm chính xác khối lượng mol trung bình số <code>M<sub>n</sub></code> ngay cả khi dung dịch có tương tác lực cản thể tích virial <code>B₂ ≠ 0</code>!</p>
        `,
        finalAnswerHtml: 'Khối lượng mol phân tử của enzyme là <code>M = 36 kDa</code> (<code>36,000 g/mol</code>).',
        answerCalcHtml: '<code>C = Π ÷ (RT) = 0.0123 ÷ (0.0820 × 300) = 5.00 × 10⁻⁴ M</code>; <code>n = 5.00 × 10⁻⁴ × 0.100 = 5.00 × 10⁻⁵ mol</code> ⇒ <code>M = 1.80 ÷ (5.00 × 10⁻⁵) = 36,000 g/mol = 36.0 kDa</code>.',
        answerVerifyHtml: 'Kiểm chứng qua phương trình trạng thái thẩm thấu <code>Π·V = (m/M)·R·T</code>: vế trái <code>0.0123 × 0.100 = 1.23 × 10⁻³ L·atm</code>; vế phải <code>(1.80 ÷ 36,000) × 0.0820 × 300 = 5.00 × 10⁻⁵ × 24.60 = 1.23 × 10⁻³ L·atm</code> (bằng nhau tuyệt đối).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Phân tích các bẫy đo áp suất thẩm thấu đại phân tử trong đề USNCO &amp; Kagaku Grand Prix</div>
          <ul>
            <li><b>Bẫy 1 (Quên đổi đơn vị cuối từ <code>g/mol</code> sang <code>kDa</code>):</b> Rất nhiều thí sinh tính đúng <code>M = 36,000 g/mol</code> nhưng điền thẳng <code>36000</code> vào ô đáp số có đơn vị <code>kDa</code>! Nhớ kỹ <code>1 Da = 1 u = 1 g/mol</code> nên <code>1 kDa = 1000 g/mol</code> (<code>36,000 g/mol = 36 kDa</code>).</li>
            <li><b>Bẫy 2 (Thay trực tiếp nhiệt độ Celsius <code>t = 27 °C</code> thay vì <code>T = 300 K</code> vào <code>Π = CRT</code>):</b> Nếu thay <code>27</code> thay cho <code>300</code> sẽ làm tích <code>RT</code> nhỏ đi <code>300 ÷ 27 = 11.11</code> lần, dẫn tới đáp số sai <code>3.24 kDa</code>!</li>
            <li><b>Bẫy 3 (Dùng nhầm hằng số <code>R = 8.314 J·mol⁻¹·K⁻¹</code> khi <code>Π</code> đang tính bằng <code>atm</code> và <code>V</code> tính bằng <code>L</code>):</b> Nếu thay <code>R = 8.314</code> mà không đổi <code>0.0123 atm</code> ra Pascal (<code>1246.3 Pa</code>) và <code>0.100 L</code> ra <code>10⁻⁴ m³</code> sẽ dẫn tới đáp số sai gấp ~<code>101.3</code> lần là <code>3650 kDa</code>!</li>
          </ul>
        `
      },

      exam3: {
        title: 'Xác Định Độ Điện Ly α Của Axit Yếu Đơn Chức Từ Độ Hạ Điểm Đông Đặc Nghiệm Lạnh',
        exam: 'Waterloo Chem 13 News (Canada) & Korean Chemistry Olympiad (KChO)',
        twistSummary: 'Đưa cân bằng phân ly ion HA ⇌ H⁺ + A⁻ vào định luật nghiệm lạnh: hệ số Van \'t Hoff i = 1 + α > 1 trở thành "chiếc cầu nhiệt động" đo trực tiếp độ điện ly α.',
        answerUnit: '%',
        answerTolerance: { value: 5.0, relTol: 0.01, absTol: 0.05 },
        answerPlaceholder: 'Nhập độ điện ly α theo % (VD: 5.0)...',
        acceptedAnswers: ['5', '5.0'],
        statementHtml: `
          <p>Một dung dịch nước của axit yếu đơn chức <code>HA</code> có nồng độ molan danh nghĩa <code>b = 0.200 mol/kg</code> được đưa vào buồng nghiệm lạnh Beckmann dưới áp suất chuẩn <code>1 atm</code> (nơi nước nguyên chất đông đặc tại đúng <code>T°<sub>f</sub> = 0.0000 °C</code> với hằng số nghiệm lạnh <code>K<sub>f</sub>(H₂O) = 1.86 °C·kg/mol</code>). Do một phần phân tử <code>HA</code> điện ly thuận nghịch thành các ion hiđrat hóa theo cân bằng <code>HA</code> ${eqRxn('')} <code>H⁺ + A⁻</code>, tổng số tiểu phân chất tan thực tế tăng lên và dung dịch bắt đầu đông đặc ở nhiệt độ <code>T<sub>f</sub> = −0.3906 °C</code>.</p>
          <p>Tính độ điện ly <code>α</code> của axit yếu <code>HA</code> trong dung dịch này (theo đơn vị <code>%</code>).</p>
        `,
        hints: [
          'Tính độ hạ điểm đông đặc thực nghiệm <code>ΔT<sub>f</sub> = 0.0000 − (−0.3906) = 0.3906 °C</code> và độ hạ điểm đông đặc giả định nếu không điện ly <code>ΔT<sub>f,0</sub> = K<sub>f</sub> · b = 1.86 × 0.200 = 0.3720 °C</code>.',
          'Tính hệ số Van \'t Hoff thực nghiệm: <code>i = ΔT<sub>f</sub> ÷ (K<sub>f</sub> · b)</code>.',
          'Với chất điện ly 1–1 phân ly ra <code>ν = 2</code> ion (<code>HA ⇌ H⁺ + A⁻</code>), tổng số mol hạt ứng với <code>1 mol HA</code> ban đầu là <code>(1 − α) + α + α = 1 + α</code>, suy ra <code>i = 1 + α</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Mọi tính chất tập hợp của dung dịch loãng (<i>colligative properties</i> — từ gốc Latin <i>colligatus</i> nghĩa là "gắn kết cùng nhau bởi số lượng") đều hoàn toàn "mù" trước bản chất hóa học hay kích thước của hạt tan: <code>1</code> ion <code>H⁺</code>, <code>1</code> anion <code>A⁻</code> hay <code>1</code> phân tử trung hòa <code>HA</code> chưa phân ly đều đóng góp một quyền biểu quyết ngang nhau vào sự hạ điểm đông đặc! Vì vậy, nếu axit <code>HA</code> không hề điện ly, nồng độ hạt chỉ là <code>0.200 mol/kg</code> làm hạ điểm đông <code>1.86 × 0.200 = 0.3720 °C</code>; việc thực nghiệm đo được độ hạ lớn hơn (<code>0.3906 °C</code>) chính là bằng chứng định lượng trực tiếp đo phần hạt dôi dư sinh ra từ cân bằng <code>HA ⇌ H⁺ + A⁻</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Đo hệ số khuếch đại số lượng hạt Van \'t Hoff i từ thực nghiệm):</b> Tỉ số giữa độ hạ điểm đông thực tế và độ hạ điểm đông danh nghĩa (khi chưa điện ly) cho ngay <code>i = ΔT<sub>f</sub> ÷ (K<sub>f</sub> · b) = 0.3906 ÷ 0.3720 = 1.050</code>.</li>
            <li><b>Mở khóa 2 (Lập bảng ICE theo 1 mol gốc để nối i với độ điện ly α):</b> Khi <code>1 mol HA</code> phân ly đi một lượng <code>α</code>, nó mất đi <code>α mol HA</code> nhưng sinh ra <code>α mol H⁺</code> và <code>α mol A⁻</code> ⇒ tổng số mol tiểu phân lúc cân bằng là <code>(1 − α) + α + α = 1 + α</code>, tức <code>i = 1 + α</code>.</li>
            <li><b>Mở khóa 3 (Giải α và đổi sang phần trăm):</b> Từ <code>1 + α = 1.050</code> rút ngay ra <code>α = 0.050 = 5.0%</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Xác định độ hạ điểm đông đặc thực nghiệm &amp; Thiết lập cân bằng phân ly):</b></p>
          <ul>
            <li>Nồng độ molan danh nghĩa (trước khi điện ly) của axit yếu đơn chức <code>HA</code>: <code>b = 0.200 mol/kg</code>; hằng số nghiệm lạnh của nước: <code>K<sub>f</sub> = 1.86 °C·kg/mol</code>.</li>
            <li>Điểm đông đặc của nước nguyên chất <code>T°<sub>f</sub> = 0.0000 °C</code> và của dung dịch <code>T<sub>f</sub> = −0.3906 °C</code> ⇒ độ hạ điểm đông đặc đo được là <code>ΔT<sub>f</sub> = T°<sub>f</sub> − T<sub>f</sub> = 0.0000 − (−0.3906) = 0.3906 °C</code>.</li>
            <li>Quá trình phân ly thuận nghịch trong nước tạo <code>ν = 2</code> ion từ <code>1</code> phân tử: <code>HA(dd)</code> ${eqRxn('')} <code>H⁺(dd) + A⁻(dd)</code>, gọi <code>α</code> (<code>0 ≤ α ≤ 1</code>) là độ điện ly của <code>HA</code> ở nồng độ khảo sát.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Đã xác định <code>ΔT<sub>f</sub> = 0.3906 °C</code> tại <code>b = 0.200 mol/kg</code> cho chất điện ly nhị phân (<code>ν = 2</code>).</p>

          <p><b>Bước 2 (Thiết lập bảng cân bằng molan tiểu phân &amp; Chứng minh hệ thức Van \'t Hoff i = 1 + α):</b></p>
          <p>Xét cân bằng phân ly của <code>HA</code> tính trên <code>1 kg</code> dung môi nước (ban đầu có <code>b</code> mol <code>HA</code>; lượng phân ly là <code>bα</code> mol):</p>
          <div class="math-block">Nồng độ molan cân bằng: &nbsp; <code>b(HA) = b(1 − α)</code>; &nbsp;&nbsp; <code>b(H⁺) = bα</code>; &nbsp;&nbsp; <code>b(A⁻) = bα</code><br/>⇒ Tổng nồng độ molan mọi tiểu phân: &nbsp; <code>b<sub>tổng</sub> = b(1 − α) + bα + bα = b(1 + α)</code></div>
          <p>Theo định nghĩa hệ số Van 't Hoff <code>i = b<sub>tổng</sub> ÷ b</code> và phương trình nghiệm lạnh <code>ΔT<sub>f</sub> = K<sub>f</sub> · b<sub>tổng</sub> = i · K<sub>f</sub> · b</code>:</p>
          <div class="math-block"><code>i = 1 + (ν − 1)α = 1 + α</code> = ${frac('ΔT<sub>f</sub>', 'K<sub>f</sub> · b')} &nbsp; ⇒ &nbsp; <code>α</code> = ${frac('ΔT<sub>f</sub>', 'K<sub>f</sub> · b')} − 1</div>
          <ul>
            <li>Lưu ý công thức tổng quát cho chất điện ly phân ly thành <code>ν</code> ion là <code>i = 1 + (ν − 1)α</code>; vì <code>HA</code> là axit <b>đơn chức</b> nên <code>ν = 2</code>, rút gọn thành <code>i = 1 + α</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Độ điện ly được xác định tường minh bởi <code>α = [ΔT<sub>f</sub> ÷ (K<sub>f</sub> · b)] − 1</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
          <p>Tính độ hạ điểm đông đặc lý thuyết giả sử axit không điện ly <code>ΔT<sub>f,0</sub> = K<sub>f</sub> · b</code>, từ đó suy ra hệ số Van 't Hoff thực nghiệm <code>i</code>:</p>
          <div class="math-block"><code>ΔT<sub>f,0</sub> = K<sub>f</sub> · b</code> = (1.86 °C·kg/mol) × (0.200 mol/kg) = 0.3720 °C<br/><code>i</code> = ${frac('ΔT<sub>f</sub>', 'ΔT<sub>f,0</sub>')} = ${frac('0.3906 °C', '0.3720 °C')} = 1.050</div>
          <p>Trừ đi <code>1</code> để thu được độ điện ly dạng số thập phân và nhân <code>100%</code> chuyển sang phần trăm:</p>
          <div class="math-block"><code>α = i − 1</code> = 1.050 − 1.000 = 0.050 &nbsp; ⇒ &nbsp; <code>α(%)</code> = 0.050 × 100% = <b>5.0%</b></div>
          <p>✅ <b>Chốt Bước 3:</b> Độ điện ly của axit yếu <code>HA</code> trong dung dịch <code>0.200 mol/kg</code> là <code>α = 5.0%</code>.</p>

          <p><b>Bước 4 (Thử lại bằng bảng nồng độ cân bằng từng dạng, Ước lượng K<sub>a</sub> &amp; Kết luận):</b></p>
          <ul>
            <li><b>Thử ngược từng cấu tử trong 1 kg nước:</b> Với <code>α = 5.0% = 0.050</code>, lúc cân bằng có <code>b(HA) = 0.200 × 0.950 = 0.1900 mol/kg</code>, <code>b(H⁺) = 0.200 × 0.050 = 0.0100 mol/kg</code> và <code>b(A⁻) = 0.0100 mol/kg</code>. Cộng cả ba dạng cho <code>b<sub>tổng</sub> = 0.1900 + 0.0100 + 0.0100 = 0.2100 mol/kg</code> ⇒ <code>T<sub>f</sub> = −1.86 × 0.2100 = −0.3906 °C</code> (khớp chính xác đến chữ số thập phân thứ tư!).</li>
            <li><b>Kiểm tra giới hạn vật lý &amp; nhận diện axit thực tế:</b> Giá trị <code>1 &lt; i = 1.050 &lt; 2</code> hoàn toàn nằm trong miền hợp lệ của chất điện ly yếu 1–1; hằng số phân ly axit tương ứng là <code>K<sub>a</sub> ≈ (0.0100)² ÷ 0.1900 = 5.26 × 10⁻⁴</code> (điển hình của axit nitrơ <code>HNO₂</code> hoặc axit flohiđric <code>HF</code>!).</li>
          </ul>
          <p><b>Kết luận:</b> Độ điện ly của axit <code>HA</code> là <code>α = 5.0%</code> (<code>5%</code>).</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp bảo toàn hiệu số hạt dôi dư Δb — không cần đi qua hệ số i):</b> Tính trực tiếp tổng nồng độ molan của toàn bộ các hạt chất tan thực sự có mặt trong dung dịch lúc cân bằng từ phép đo nhiệt kế:</p>
          <div class="math-block"><code>b<sub>tổng</sub></code> = ${frac('ΔT<sub>f</sub>', 'K<sub>f</sub>')} = ${frac('0.3906 °C', '1.86 °C·kg/mol')} = 0.2100 mol/kg</div>

          <p><b>Bước 2 (Đối chiếu độ tăng ròng số mol hạt với lượng axit đã phân ly):</b> Trong phản ứng <code>HA ⇌ H⁺ + A⁻</code>, cứ mỗi <code>1 mol HA</code> bị điện ly (mất 1 hạt phân tử, sinh 2 hạt ion) thì tổng số mol hạt trong dung dịch <b>tăng ròng đúng <code>2 − 1 = 1 mol</code></b>! Nghĩa là nồng độ molan của phần <code>HA</code> đã điện ly (<code>b<sub>điện ly</sub></code>) đúng bằng phần chênh lệch nồng độ hạt <code>Δb = b<sub>tổng</sub> − b</code>:</p>
          <div class="math-block"><code>b<sub>điện ly</sub> = b<sub>tổng</sub> − b</code> = 0.2100 − 0.2000 = 0.0100 mol/kg &nbsp; ⇒ &nbsp; <code>α</code> = ${frac('b<sub>điện ly</sub>', 'b')} × 100% = ${frac('0.0100', '0.2000')} × 100% = <b>5.0%</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Tư duy <b>"Độ tăng ròng số hạt <code>Δb = (ν − 1) · b<sub>pư</sub></code>"</b> của <b>Cách 2</b> là vũ khí tối thượng trong các đề thi KChO (Hàn Quốc) và Waterloo Chem 13 News khi dung dịch chứa <b>hỗn hợp hai chất tan</b> (ví dụ hòa tan đồng thời <code>0.10 mol</code> glucozơ không điện ly và <code>0.20 mol</code> axit yếu <code>HA</code> vào <code>1 kg</code> nước): nếu dùng hệ số <code>i</code> trung bình ở Cách 1 rất dễ rối, nhưng với Cách 2 chỉ cần lấy <code>b<sub>tổng</sub> − (0.10 + 0.20)</code> là ra thẳng số mol <code>HA</code> đã phân ly trong một phép trừ duy nhất!</p>
        `,
        finalAnswerHtml: 'Độ điện ly của axit yếu <code>HA</code> là <code>α = 5.0%</code>.',
        answerCalcHtml: '<code>i = ΔT<sub>f</sub> ÷ (K<sub>f</sub> · b) = 0.3906 ÷ (1.86 × 0.200) = 0.3906 ÷ 0.3720 = 1.050</code>; với axit đơn chức <code>i = 1 + α ⇒ α = 1.050 − 1 = 0.050 = 5.0%</code>.',
        answerVerifyHtml: 'Kiểm chứng qua hiệu số nồng độ hạt: <code>b<sub>tổng</sub> = 0.3906 ÷ 1.86 = 0.2100 mol/kg</code> ⇒ lượng axit đã điện ly <code>b<sub>pư</sub> = 0.2100 − 0.2000 = 0.0100 mol/kg = 5.0% × 0.2000 mol/kg</code> (khớp tuyệt đối).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Phân tích các bẫy tính độ điện ly từ nghiệm lạnh trong đề Waterloo &amp; KChO</div>
          <ul>
            <li><b>Bẫy 1 (Quên trừ số phân tử <code>HA</code> đã mất đi nên viết nhầm <code>i = 1 + 2α</code> thay vì <code>i = 1 + α</code>):</b> Thí sinh thấy sinh ra <code>2</code> ion (<code>H⁺</code> và <code>A⁻</code>) nên cộng thẳng <code>2α</code> vào <code>1</code> mà quên rằng để sinh ra <code>2α</code> ion đó thì đã phải tiêu tốn mất <code>α</code> phân tử <code>HA</code> gốc (<code>1 − α + 2α = 1 + α</code>)! Viết nhầm <code>1 + 2α = 1.050</code> sẽ dẫn tới đáp số sai bị chia đôi là <code>2.5%</code>!</li>
            <li><b>Bẫy 2 (Bỏ quên nhân <code>100%</code> khi đề yêu cầu đơn vị <code>%</code>, hoặc nhầm <code>i = 1.05</code> thành <code>α = 105%</code> / <code>0.05%</code>):</b> Giá trị <code>α = 0.050</code> là tỉ số không thứ nguyên, khi đổi sang đơn vị <code>%</code> bắt buộc phải nhân <code>100</code> thành <code>5.0%</code> (nếu điền <code>0.05</code> là sai thành <code>0.05%</code>, lệch <code>100</code> lần!).</li>
            <li><b>Bẫy 3 (Chia nhầm <code>α = (i − 1) ÷ i = 0.050 ÷ 1.050</code>):</b> Độ điện ly luôn định nghĩa theo lượng chất tan <b>ban đầu</b> (<code>b</code>), không phải chia cho tổng lượng hạt lúc cân bằng (<code>b<sub>tổng</sub></code>); chia nhầm cho <code>i</code> sẽ dẫn tới đáp số sai <code>4.76%</code>.</li>
          </ul>
        `
      },

      exam4: {
        title: 'Giải Mã Cân Bằng Đime Hóa Axit Axetic Trong Benzen Qua Bẫy Hệ Số Van \'t Hoff i < 1',
        exam: 'Kagaku Grand Prix (CSJ Nhật Bản) & Chinese Chemistry Olympiad (CChO)',
        twistSummary: 'Đảo chiều hoàn toàn hiện tượng: trong dung môi không phân cực benzen, hai phân tử CH₃COOH tự ghép đôi bằng cầu liên kết hiđro kép làm giảm gần một nửa số hạt (i = 1 − β/2 < 1)!',
        answerUnit: '%',
        answerTolerance: { value: 90.0, relTol: 0.006, absTol: 0.3 },
        answerPlaceholder: 'Nhập % phân tử CH₃COOH đã đime hóa β (VD: 90)...',
        acceptedAnswers: ['90', '90.0'],
        statementHtml: `
          <p>Trái ngược với sự phân ly ion trong nước, khi hòa tan <code>6.00 g</code> axit axetic khan <code>CH₃COOH</code> (<code>M = 60.0 g/mol</code>) vào <code>200 g</code> (<code>0.200 kg</code>) dung môi không phân cực benzen tinh khiết (<code>K<sub>f</sub>(benzen) = 5.12 °C·kg/mol</code>), một phần lớn các phân tử axit tự kết hợp từng đôi một qua hai liên kết hiđro đối xứng tạo thành phân tử đime vòng tám cạnh bền vững:</p>
          <div class="math-block"><code>2CH₃COOH</code> ${eqRxn('trong C₆H₆')} <code>(CH₃COOH)₂</code></div>
          <p>Phép đo nghiệm lạnh thực nghiệm cho biết độ hạ điểm đông đặc của dung dịch benzen này chỉ bằng <code>ΔT<sub>f</sub> = 1.408 °C</code>.</p>
          <p>Tính phần trăm số phân tử <code>CH₃COOH</code> ban đầu đã tham gia đime hóa (<code>β</code>, theo đơn vị <code>%</code>).</p>
        `,
        hints: [
          'Tính số mol monome <code>CH₃COOH</code> ban đầu <code>n₀ = 6.00 ÷ 60.0 = 0.100 mol</code> và nồng độ molan danh nghĩa <code>b₀ = 0.100 ÷ 0.200 = 0.500 mol/kg</code>.',
          'Tính hệ số Van \'t Hoff thực nghiệm <code>i = ΔT<sub>f</sub> ÷ (K<sub>f</sub> · b₀)</code> — chú ý ở đây <code>i &lt; 1</code> vì sự liên hợp phân tử làm <b>giảm</b> tổng số hạt độc lập!',
          'Cẩn thận hệ số <code>1/2</code>! Khi một tỉ phần <code>β</code> phân tử <code>CH₃COOH</code> tham gia ghép đôi, còn lại <code>(1 − β)</code> monome nhưng chỉ tạo ra <code>β ÷ 2</code> phân tử đime ⇒ tổng hạt là <code>i = (1 − β) + (β ÷ 2) = 1 − (β ÷ 2)</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Trong nước phân cực mạnh, nước bao bọc và cắt đứt liên kết giữa các phân tử axit để tạo ion (<code>i &gt; 1</code>). Ngược lại, benzen (<code>C₆H₆</code>, hằng số điện môi rất nhỏ <code>ε ≈ 2.28</code>, không có khả năng tạo liên kết hiđro) giống như một "sa mạc kỵ nước" buộc hai phân tử <code>CH₃COOH</code> phải quay hai đầu nhóm cacboxyl <code>–COOH</code> úp vào nhau, khóa chặt bằng <b>hai liên kết hiđro <code>O–H···O=C</code></b> tạo vòng phẳng 8 cạnh <code>(CH₃COOH)₂</code>! Đối với dung môi benzen, mỗi cụm đime <code>(CH₃COOH)₂</code> chuyển động nhiệt như <b>một hạt chất tan độc lập duy nhất</b>. Bẫy kinh điển nhất khiến hàng loạt thí sinh CChO và Kagaku Grand Prix mất điểm trắng là quên hệ số chia đôi <code>1/2</code>: cứ <code>2</code> phân tử monome mất đi chỉ đổi lấy được <code>1</code> phân tử đime mới!</p>
          <ol>
            <li><b>Mở khóa 1 (Tính nồng độ molan danh nghĩa b₀ và độ hạ điểm đông giả định nếu 100% là monome):</b> <code>n₀ = 6.00 ÷ 60.0 = 0.100 mol</code> trong <code>0.200 kg</code> benzen ⇒ <code>b₀ = 0.500 mol/kg</code>; nếu không đime hóa thì <code>ΔT<sub>f,0</sub> = 5.12 × 0.500 = 2.560 °C</code>.</li>
            <li><b>Mở khóa 2 (Thiết lập phương trình bảo toàn hạt cho quá trình m-me hóa với m = 2):</b> Thực tế <code>ΔT<sub>f</sub> = 1.408 °C</code> ⇒ hệ số Van 't Hoff <code>i = 1.408 ÷ 2.560 = 0.550</code>. Với cân bằng <code>2A ⇌ A₂</code> và độ đime hóa <code>β</code>: còn <code>1 − β</code> mol <code>A</code> và sinh ra <code>β/2</code> mol <code>A₂</code> ⇒ <code>i = (1 − β) + β/2 = 1 − β/2</code>.</li>
            <li><b>Mở khóa 3 (Giải β không trượt hệ số 2):</b> Từ <code>1 − β/2 = 0.550 ⇒ β/2 = 0.450 ⇒ β = 0.900 = 90.0%</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Đổi đơn vị kg dung môi benzen &amp; Tính nồng độ molan danh nghĩa b₀):</b></p>
          <ul>
            <li>Số mol axit axetic khan <code>CH₃COOH</code> (<code>M₀ = 60.0 g/mol</code>) hòa tan ban đầu (tính theo công thức phân tử đơn lẻ monome): <code>n₀ = 6.00 g ÷ 60.0 g/mol = 0.100 mol</code>.</li>
            <li>Khối lượng dung môi benzen tinh khiết đổi sang kilôgam: <code>m<sub>dm</sub> = 200 g = 0.200 kg</code>; hằng số nghiệm lạnh của benzen: <code>K<sub>f</sub> = 5.12 °C·kg/mol</code>.</li>
            <li>Nồng độ molan danh nghĩa của <code>CH₃COOH</code> trước khi xảy ra sự tự liên hợp: <code>b₀ = n₀ ÷ m<sub>dm</sub> = 0.100 mol ÷ 0.200 kg = 0.500 mol/kg</code>; độ hạ điểm đông đặc thực nghiệm: <code>ΔT<sub>f</sub> = 1.408 °C</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Nồng độ molan danh nghĩa là <code>b₀ = 0.500 mol/kg</code> (tương ứng <code>n₀ = 0.100 mol</code> monome trong <code>0.200 kg</code> benzen).</p>

          <p><b>Bước 2 (Lập bảng cân bằng đime hóa 2CH₃COOH ⇌ (CH₃COOH)₂ &amp; Chứng minh hệ thức i = 1 − β/2):</b></p>
          <p>Gọi <code>β</code> (<code>0 ≤ β ≤ 1</code>) là tỉ phần số phân tử <code>CH₃COOH</code> ban đầu đã tham gia liên hợp tạo đime. Xét trên <code>n₀</code> mol <code>CH₃COOH</code> ban đầu theo đúng tỉ lệ hợp thức <code>2 : 1</code> của cân bằng <code>2CH₃COOH</code> ${eqRxn('')} <code>(CH₃COOH)₂</code>:</p>
          <div class="math-block">• Số mol monome <code>CH₃COOH</code> còn tự do lúc cân bằng: &nbsp; <code>n<sub>mono</sub> = n₀(1 − β)</code><br/>• Số mol đime vòng <code>(CH₃COOH)₂</code> được tạo thành: &nbsp; <code>n<sub>đime</sub></code> = ${frac('1', '2')} · <code>n₀β</code><br/>⇒ Tổng số mol tiểu phân độc lập trong benzen: &nbsp; <code>n<sub>hạt</sub> = n₀(1 − β) +</code> ${frac('1', '2')}<code>n₀β = n₀(1 −</code> ${frac('β', '2')}<code>)</code></div>
          <p>Chia <code>n<sub>hạt</sub></code> cho <code>n₀</code> để thu được hệ số Van 't Hoff của sự đime hóa <code>i = 1 − (β ÷ 2)</code> và kết hợp với phương trình nghiệm lạnh <code>ΔT<sub>f</sub> = i · K<sub>f</sub> · b₀</code>:</p>
          <div class="math-block"><code>i</code> = 1 − ${frac('β', '2')} = ${frac('ΔT<sub>f</sub>', 'K<sub>f</sub> · b₀')} &nbsp; ⇒ &nbsp; <code>β</code> = 2 × (1 − ${frac('ΔT<sub>f</sub>', 'K<sub>f</sub> · b₀')})</div>
          <ul>
            <li>Kiểm tra hai biên vật lý của biểu thức: khi <code>β = 0</code> (không đime hóa) thì <code>i = 1</code>; khi <code>β = 1</code> (đime hóa hoàn toàn <code>100%</code>) thì cứ 2 hạt chập làm 1 nên <code>i = 1 − 1/2 = 0.500</code>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Hệ thức chính xác liên hệ độ đime hóa <code>β</code> với hệ số Van 't Hoff là <code>i = 1 − (β ÷ 2) ⇔ β = 2(1 − i)</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
          <p>Tính độ hạ điểm đông đặc lý thuyết nếu không đime hóa <code>ΔT<sub>f,0</sub> = K<sub>f</sub> · b₀</code> và suy ra hệ số Van 't Hoff thực nghiệm <code>i</code>:</p>
          <div class="math-block"><code>ΔT<sub>f,0</sub> = K<sub>f</sub> · b₀</code> = (5.12 °C·kg/mol) × (0.500 mol/kg) = 2.560 °C<br/><code>i</code> = ${frac('ΔT<sub>f</sub>', 'ΔT<sub>f,0</sub>')} = ${frac('1.408 °C', '2.560 °C')} = 0.550</div>
          <p>Thay <code>i = 0.550</code> vào phương trình <code>β = 2(1 − i)</code> rồi nhân <code>100%</code>:</p>
          <div class="math-block"><code>β</code> = 2 × (1.000 − 0.550) = 2 × 0.450 = 0.900 &nbsp; ⇒ &nbsp; <code>β(%)</code> = 0.900 × 100% = <b>90.0%</b></div>
          <p>✅ <b>Chốt Bước 3:</b> Đã có chính xác <code>90.0%</code> số phân tử <code>CH₃COOH</code> ban đầu tham gia đime hóa trong dung dịch benzen.</p>

          <p><b>Bước 4 (Thử lại bằng kiểm toán khối lượng và số mol từng cấu tử trong 200 g benzen &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm toán bảo toàn khối lượng &amp; số mol hạt:</b> Từ <code>0.100 mol CH₃COOH</code> (<code>6.00 g</code>) ban đầu, có <code>90.0%</code> tức <code>0.090 mol</code> (<code>5.40 g</code>) ghép đôi tạo thành <code>0.090 ÷ 2 = 0.045 mol</code> đime <code>(CH₃COOH)₂</code> (khối lượng <code>0.045 × 120.0 = 5.40 g</code>), và còn lại <code>0.010 mol</code> (<code>0.60 g</code>) monome tự do. Tổng khối lượng là <code>5.40 + 0.60 = 6.00 g</code> (bảo toàn 100%), còn tổng số mol hạt thực tế là <code>0.045 + 0.010 = 0.055 mol</code>.</li>
            <li><b>Thử ngược độ hạ điểm đông đặc:</b> Tổng nồng độ molan hạt trong <code>0.200 kg</code> benzen là <code>b<sub>thực</sub> = 0.055 ÷ 0.200 = 0.275 mol/kg</code> ⇒ <code>ΔT<sub>f</sub> = 5.12 × 0.275 = 1.408 °C</code> (khớp 100% số đo đề bài!). Lưu ý hệ số <code>i = 0.550</code> nằm rất sát giới hạn dưới <code>0.500</code>, phản ánh năng lượng hai liên kết hiđro của đime vòng axit cacboxylic rất bền (~<code>60 kJ/mol</code>).</li>
          </ul>
          <p><b>Kết luận:</b> Phần trăm số phân tử <code>CH₃COOH</code> ban đầu đã đime hóa là <code>β = 90%</code> (<code>90.0%</code>).</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Tính khối lượng mol biểu kiến trung bình số M<sub>bk</sub> và tổng số mol hạt thực tế n<sub>hạt</sub>):</b> Trong thực nghiệm Beckmann cổ điển, nhà hóa học tính trực tiếp khối lượng mol biểu kiến của axit axetic trong benzen: <code>M<sub>bk</sub> = (K<sub>f</sub> · m<sub>ct</sub>) ÷ (ΔT<sub>f</sub> · m<sub>dm</sub>) = (5.12 × 6.00) ÷ (1.408 × 0.200) = 30.72 ÷ 0.2816 = 109.091 g/mol</code> (gần gấp đôi <code>60.0 g/mol</code>!). Suy ra tổng số mol hạt chất tan thực sự đang bơi trong <code>0.200 kg</code> benzen chỉ là:</p>
          <div class="math-block"><code>n<sub>hạt</sub></code> = ${frac('ΔT<sub>f</sub> · m<sub>dm</sub>', 'K<sub>f</sub>')} = ${frac('1.408 × 0.200', '5.12')} = 0.0550 mol &nbsp;&nbsp; (so với <code>n₀ = 0.1000 mol</code> nạp vào)</div>

          <p><b>Bước 2 (Dùng định lý độ hụt số mol hạt Δn = n<sub>đime</sub> để tìm ngay lượng CH₃COOH phản ứng):</b> Xét phương trình <code>2 CH₃COOH ⇌ (CH₃COOH)₂</code>: cứ mỗi <code>1 mol</code> phân tử đime được hình thành thì tổng số mol hạt của hệ <b>hụt đi đúng <code>2 − 1 = 1 mol</code></b>! Do đó số mol đime lúc cân bằng chính bằng độ hụt số mol hạt <code>n₀ − n<sub>hạt</sub></code>, và số mol <code>CH₃COOH</code> đã tham gia tạo đime gấp đôi số mol đime đó:</p>
          <div class="math-block"><code>n<sub>đime</sub> = n₀ − n<sub>hạt</sub></code> = 0.1000 − 0.0550 = 0.0450 mol &nbsp; ⇒ &nbsp; <code>n(CH₃COOH)<sub>đã đime hóa</sub> = 2 · n<sub>đime</sub></code> = 0.0900 mol<br/>⇒ <code>β</code> = ${frac('0.0900 mol', '0.1000 mol')} × 100% = <b>90.0%</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> <b>Cách 2 (Bảo toàn độ hụt hạt <code>Δn = (m − 1) · n<sub>m-me</sub></code>)</b> cực kỳ sáng sủa khi đề thi CChO / IChO nâng cấp lên quá trình <b>trime hóa</b> (<code>3A ⇌ A₃</code>, ví dụ <code>SO₃</code> hoặc anđehit thành trioxan với <code>Δn = 2 · n<sub>trime</sub></code>) hoặc <b>tetrame hóa</b> (<code>4A ⇌ A₄</code> với <code>Δn = 3 · n<sub>tetrame</sub></code>), đồng thời cho bạn ngay số mol từng cấu tử (<code>0.010 mol</code> monome và <code>0.045 mol</code> đime) để tính tiếp hằng số cân bằng đime hóa <code>K<sub>b</sub> = b<sub>đime</sub> ÷ b<sub>mono</sub>² = 0.225 ÷ (0.050)² = 90.0 kg/mol</code> mà không tốn thêm một dòng lập phương trình nào!</p>
        `,
        finalAnswerHtml: 'Phần trăm số phân tử <code>CH₃COOH</code> ban đầu đã tham gia đime hóa là <code>β = 90.0%</code>.',
        answerCalcHtml: '<code>b₀ = (6.00 ÷ 60.0) ÷ 0.200 = 0.500 mol/kg</code>; <code>i = 1.408 ÷ (5.12 × 0.500) = 0.550</code>; từ <code>i = 1 − β/2 = 0.550</code> suy ra <code>β = 2 × (1 − 0.550) = 0.900 = 90.0%</code>.',
        answerVerifyHtml: 'Kiểm chứng qua số mol hạt thực tế: <code>0.100 mol</code> đầu có <code>90%</code> ghép đôi tạo <code>0.045 mol</code> đime + còn <code>0.010 mol</code> monome = <code>0.055 mol</code> hạt trong <code>0.200 kg</code> benzen ⇒ <code>ΔT<sub>f</sub> = 5.12 × (0.055 ÷ 0.200) = 1.408 °C</code> (trùng khít 100%).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Phân tích các bẫy đime hóa kinh điển trong đề Kagaku Grand Prix &amp; CChO</div>
          <ul>
            <li><b>Bẫy 1 (Quên chia <code>2</code> cho lượng đime sinh ra nên viết sai <code>i = 1 − β</code> thay vì <code>i = 1 − β/2</code>):</b> Đây là chiếc bẫy đánh gục hơn một nửa số thí sinh! Nếu giải <code>1 − β = 0.550</code> sẽ kết luận sai <code>β = 45.0%</code> (quên rằng khi <code>90%</code> phân tử mất đi thì vẫn sinh lại <code>45%</code> phân tử đime mới!).</li>
            <li><b>Bẫy 2 (Nội suy tuyến tính sai trên khối lượng mol biểu kiến <code>M<sub>bk</sub> = 109.09 g/mol</code> giữa <code>60</code> và <code>120</code>):</b> Nhiều học sinh dùng quy tắc đường chéo trên <code>M<sub>bk</sub> = 109.09 g/mol</code> tính ra <code>(109.09 − 60) ÷ (120 − 60) = 81.82%</code>! Con số <code>81.82%</code> (<code>= 0.045 ÷ 0.055</code>) là <b>phần trăm mol của đime trong hỗn hợp hạt lúc cân bằng</b>, chứ KHÔNG phải phần trăm <code>CH₃COOH</code> ban đầu đã đime hóa (<code>β = 2 × 0.045 ÷ 0.100 = 90.0%</code>)!</li>
            <li><b>Bẫy 3 (Dùng nhầm hằng số nghiệm lạnh của nước <code>K<sub>f</sub> = 1.86</code> thay vì của benzen <code>K<sub>f</sub> = 5.12 °C·kg/mol</code>):</b> Hằng số <code>K<sub>f</sub></code> là đặc trưng riêng của <b>dung môi</b> chứ không phải của chất tan! Thay nhầm <code>1.86</code> sẽ cho <code>i = 1.51 &gt; 1</code> vô nghĩa vật lý.</li>
          </ul>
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
      curriculumRank: 6,
      traditions: ['us', 'vn', 'asia'],
      topic: 'Chuyên đề 06: Dung Dịch Đệm Henderson–Hasselbalch, Thủy Phân Muối & Đường Cong Chuẩn Độ pH',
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Dung dịch đệm hoạt động như một "bộ giảm xóc proton hai chiều" nhờ chứa đồng thời lượng lớn cả axit yếu <code>HA</code> (lá chắn hấp thụ kiềm mạnh lạ <code>OH⁻</code>) lẫn bazơ liên hợp <code>A⁻</code> (lá chắn hấp thụ axit mạnh lạ <code>H⁺</code>). Sai lầm chí mạng của học sinh mới học Hóa phân tích là gộp chung phản ứng trung hòa một chiều (hằng số cân bằng cực lớn <code>K ≫ 10⁸</code>) vào chung một biểu thức với cân bằng phân li yếu của axit (<code>Kₐ ≈ 10⁻⁵</code>). Quy tắc vàng bất di bất dịch của Hóa phân tích là phải tách rạch ròi <b>Bước phản ứng hoàn toàn (xác định Thành phần giới hạn — TPGH)</b> trước, rồi mới tới <b>Bước đánh giá cân bằng phân li quanh TPGH</b>!</p>
        <ol>
          <li><b>Mở khóa 1 (Giải bài toán Thành phần giới hạn sau trung hòa một chiều):</b> Ion <code>OH⁻</code> từ <code>0.050 mol NaOH</code> tấn công trực diện <code>CH₃COOH</code> theo phản ứng định lượng <code>CH₃COOH + OH⁻ ⟶ CH₃COO⁻ + H₂O</code> (<code>K = Kₐ/K<sub>w</sub> ≈ 1.74 × 10⁹</code>), làm <code>CH₃COOH</code> giảm xuống <code>0.150 mol</code> và đồng thời sinh thêm <code>CH₃COO⁻</code> tăng lên <code>0.250 mol</code>.</li>
          <li><b>Mở khóa 2 (Kiểm tra điều kiện hợp lệ của xấp xỉ Henderson–Hasselbalch):</b> Vì cả hai nồng độ sau phản ứng (<code>0.150 M</code> và <code>0.250 M</code>) đều lớn gấp hơn <code>8000</code> lần hằng số <code>Kₐ = 10⁻⁴·⁷⁶ ≈ 1.74 × 10⁻⁵</code> và rất xa <code>pH = 7</code>, độ dịch chuyển phân li thêm hay thủy phân ngược là vô cùng bé (<code>&lt; 0.01%</code>), cho phép thay trực tiếp nồng độ TPGH vào phương trình Henderson–Hasselbalch.</li>
          <li><b>Mở khóa 3 (Kiểm soát dấu logarit vật lý):</b> Khi thêm kiềm mạnh <code>NaOH</code>, môi trường bắt buộc phải kiềm hơn (<code>pH &gt; pKₐ = 4.76</code>), nghĩa là tỉ số trong <code>log₁₀([Bazơ]/[Axit]) = log₁₀(0.250/0.150)</code> phải mang dấu dương (<code>+0.22</code>).</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Henderson–Hasselbalch ★',
          title: 'Quy trình 2 bước chuẩn Hóa phân tích (Thành phần giới hạn → Cân bằng đệm)',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Tính nồng độ ban đầu &amp; Giải phản ứng hoàn toàn tìm TPGH):</b></p>
            <ul>
              <li>Trong bình đệm thể tích không đổi <code>V = 1.00 L</code> ở <code>25 °C</code> (<code>K<sub>w</sub> = 1.00 × 10⁻¹⁴</code>): nồng độ ban đầu trước khi thêm kiềm là <code>C₀(CH₃COOH) = 0.200 mol ÷ 1.00 L = 0.200 M</code> (với <code>pKₐ = 4.76 ⇒ Kₐ = 10⁻⁴·⁷⁶ ≈ 1.7378 × 10⁻⁵</code>) và <code>C₀(CH₃COO⁻) = 0.200 M</code>; lượng kiềm mạnh thêm vào quy ra nồng độ là <code>C₀(OH⁻) = 0.050 mol ÷ 1.00 L = 0.050 M</code>.</li>
              <li>Phản ứng trung hòa giữa kiềm mạnh và axit yếu: <code>CH₃COOH + OH⁻ ⟶ CH₃COO⁻ + H₂O</code> có hằng số cân bằng <code>K = 1 ÷ K<sub>b</sub> = Kₐ ÷ K<sub>w</sub> ≈ 1.74 × 10⁹ ≫ 10⁷</code> nên xảy ra hoàn toàn (<code>OH⁻</code> là chất hết trước vì <code>0.050 &lt; 0.200</code>).</li>
              <li>Thành phần giới hạn (TPGH) sau phản ứng một chiều: <code>C(CH₃COOH) = 0.200 − 0.050 = 0.150 M</code>; <code>C(CH₃COO⁻) = 0.200 + 0.050 = 0.250 M</code> (và <code>[Na⁺] = 0.200 + 0.050 = 0.250 M</code>).</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Sau phản ứng trung hòa hoàn toàn, hệ trở thành dung dịch đệm mới gồm <code>CH₃COOH 0.150 M</code> và <code>CH₃COO⁻ 0.250 M</code>.</p>

            <p><b>Bước 2 (Thiết lập cân bằng phân li axit, Kiểm tra điều kiện proton &amp; Lập phương trình Henderson–Hasselbalch):</b></p>
            <p>Xét cân bằng chủ đạo trong dung dịch đệm: <code>CH₃COOH</code> ${eqRxn('Kₐ')} <code>CH₃COO⁻ + H⁺</code>. Từ định luật tác dụng khối lượng và điều kiện bảo toàn proton / điện tích chính xác (<code>[CH₃COO⁻] = C<sub>A⁻</sub> + [H⁺] − [OH⁻]</code> và <code>[CH₃COOH] = C<sub>HA</sub> − [H⁺] + [OH⁻]</code>), lấy logarit âm cơ số 10 hai vế biểu thức <code>Kₐ</code>:</p>
            <div class="math-block"><code>Kₐ</code> = ${frac('[H⁺] · [CH₃COO⁻]', '[CH₃COOH]')} &nbsp; ⇔ &nbsp; <code>pH</code> = <code>pKₐ</code> + log₁₀${frac('[CH₃COO⁻]', '[CH₃COOH]')}</div>
            <p>Kiểm tra điều kiện xấp xỉ cổ điển: vì vùng đệm quanh <code>pH ≈ pKₐ = 4.76</code> có <code>[H⁺] ≈ 10⁻⁵ M</code> và <code>[OH⁻] ≈ 10⁻⁹ M</code> đều nhỏ hơn <code>C<sub>HA</sub> = 0.150 M</code> và <code>C<sub>A⁻</sub> = 0.250 M</code> trên <code>10⁴</code> lần, ta thay chính xác nồng độ cân bằng bằng nồng độ TPGH:</p>
            <div class="math-block"><code>pH</code> = <code>pKₐ</code> + log₁₀${frac('C(CH₃COO⁻)', 'C(CH₃COOH)')}</div>
            <ul>
              <li><code>pKₐ = 4.76</code> là tâm vùng đệm (giá trị <code>pH</code> của bình đệm ban đầu khi tỉ lệ <code>0.200 : 0.200 = 1 : 1</code>).</li>
              <li>Tử số <code>C(CH₃COO⁻)</code> luôn là nồng độ dạng <b>bazơ liên hợp</b>, mẫu số <code>C(CH₃COOH)</code> là dạng <b>axit liên hợp</b>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Đủ điều kiện áp dụng chính xác công thức <code>pH = pKₐ + log₁₀[C(CH₃COO⁻) ÷ C(CH₃COOH)]</code>.</p>

            <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
            <p>Thay <code>pKₐ = 4.76</code>, <code>C(CH₃COO⁻) = 0.250 M</code> và <code>C(CH₃COOH) = 0.150 M</code> vào hệ thức và rút gọn phân số dưới dấu logarit:</p>
            <div class="math-block"><code>pH</code> = 4.76 + log₁₀${frac('0.250 M', '0.150 M')} = 4.76 + log₁₀${frac('5', '3')}</div>
            <p>Tính giá trị logarit thập phân <code>log₁₀(5/3) = log₁₀(1.66667) = +0.221849</code> rồi cộng với <code>4.76</code>:</p>
            <div class="math-block"><code>pH</code> = 4.76 + 0.221849 = 4.981849 ≈ <b>4.98</b></div>
            <p>✅ <b>Chốt Bước 3:</b> Sau khi hấp thụ <code>0.050 mol NaOH</code>, giá trị <code>pH</code> của dung dịch đệm chỉ tăng nhẹ lên <code>pH = 4.98</code>.</p>

            <p><b>Bước 4 (Thử lại điều kiện xấp xỉ, Đối chiếu khả năng chống sốc pH với nước nguyên chất &amp; Kết luận):</b></p>
            <ul>
              <li><b>Thử lại sai số xấp xỉ proton:</b> Tại <code>pH = 4.9818</code>, nồng độ <code>[H⁺] = 10⁻⁴·⁹⁸¹⁸ = 1.0427 × 10⁻⁵ M</code> và <code>[OH⁻] = 9.59 × 10⁻¹⁰ M</code>. Tỉ lệ sai số so với nồng độ axit nhỏ hơn là <code>(1.0427 × 10⁻⁵ ÷ 0.150) × 100% = 0.00695% ≪ 5%</code> (nhỏ hơn ngưỡng cho phép của Hóa phân tích gần <code>720</code> lần, đảm bảo kết quả <code>4.98</code> chính xác tuyệt đối!).</li>
              <li><b>Kiểm chứng ý nghĩa vật lý chống sốc pH:</b> Bình đệm ban đầu có <code>pH₀ = 4.76 + log₁₀(0.200/0.200) = 4.76</code>; thêm <code>0.050 mol NaOH</code> chỉ làm <code>ΔpH = +0.22</code> đơn vị. Trong khi đó nếu hòa tan cùng <code>0.050 mol NaOH</code> vào <code>1.00 L</code> nước tinh khiết (<code>pH₀ = 7.00</code>), <code>pH</code> sẽ vọt lên <code>14 + log₁₀(0.050) = 12.70</code> (<code>ΔpH = +5.70</code> đơn vị, gấp <code>26</code> lần!).</li>
            </ul>
            <p><b>Kết luận:</b> Giá trị <code>pH</code> của dung dịch thu được là <code>4.98</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Bảng cân bằng ICE trực tiếp',
          title: 'Giải trực tiếp phương trình phân li Kₐ bằng bảng ICE không cần học thuộc công thức đệm',
          bodyHtml: `
            <p><b>Bước 1 (Đổi pKₐ sang hằng số Kₐ và thiết lập bảng cân bằng ICE từ thành phần giới hạn):</b> Từ <code>pKₐ = 4.76</code> suy ra <code>Kₐ = 10⁻⁴·⁷⁶ = 1.73780 × 10⁻⁵</code>. Sau phản ứng trung hòa hoàn toàn <code>CH₃COOH + OH⁻ ⟶ CH₃COO⁻ + H₂O</code>, đặt <code>x = [H⁺] (M)</code> là nồng độ phân li cân bằng của <code>CH₃COOH (0.150 M)</code> khi có mặt sẵn ion chung <code>CH₃COO⁻ (0.250 M)</code> (bỏ qua phân li nước vì môi trường axit <code>x ≫ 10⁻⁷ M</code>): tại cân bằng có <code>[CH₃COOH] = 0.150 − x</code>, <code>[CH₃COO⁻] = 0.250 + x</code> và <code>[H⁺] = x</code>.</p>

            <p><b>Bước 2 (Giải phương trình tác dụng khối lượng Kₐ tìm [H⁺] và suy ra pH):</b> Thay các nồng độ cân bằng vào định nghĩa hằng số phân li axit <code>Kₐ</code>:</p>
            <div class="math-block"><code>Kₐ</code> = ${frac('x · (0.250 + x)', '0.150 − x')} = 1.73780 × 10⁻⁵ &nbsp; (vì <code>x ≈ 10⁻⁵ ≪ 0.150</code> nên <code>0.250 + x ≈ 0.250</code>, <code>0.150 − x ≈ 0.150</code>)<br/>⇒ <code>x = [H⁺]</code> = 1.73780 × 10⁻⁵ × ${frac('0.150', '0.250')} = 1.04268 × 10⁻⁵ M ⇒ <code>pH</code> = −log₁₀(1.04268 × 10⁻⁵) = 4.98185 ≈ <b>4.98</b></div>

            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Hai cách hoàn toàn tương đương khi dung dịch đệm đủ đặc, nhưng <b>Cách 2 (Bảng cân bằng ICE + giải phương trình bậc hai chính xác <code>x² + (0.250 + Kₐ)x − 0.150·Kₐ = 0</code>)</b> là phao cứu sinh duy nhất trong các đề thi USNCO National / VChO khi đề bài cố tình gài <b>dung dịch đệm pha rất loãng</b> (ví dụ <code>10⁻⁴ M</code>) hoặc <b>đệm của axit trung bình mạnh</b> (như <code>HSO₄⁻ / SO₄²⁻</code> có <code>Kₐ₂ = 1.2 × 10⁻²</code> hay <code>H₃PO₄ / H₂PO₄⁻</code> có <code>Kₐ₁ = 7.1 × 10⁻³</code>): khi đó <code>x</code> không còn nhỏ hơn nồng độ đầu nên công thức Henderson–Hasselbalch ở Cách 1 bị sai lệch lớn, trong khi phương trình bậc hai của Cách 2 vẫn cho nghiệm đúng tuyệt đối!</p>
          `
        },
        {
          tab: 'Cách 3: Quan điểm điểm chuẩn độ tương đương',
          title: 'Tham số hóa bất biến theo tỉ phần chuẩn độ f trên đường cong chuẩn độ 0.400 mol CH₃COOH',
          bodyHtml: `
            <p><b>Bước 1 (Đồng nhất hệ đệm với một điểm tọa độ trên đường cong chuẩn độ axit yếu – bazơ mạnh):</b> Bảo toàn tổng gốc axetat trong bình cho hằng số bất biến <code>n<sub>tổng</sub> = n(CH₃COOH) + n(CH₃COO⁻) = 0.200 + 0.200 = 0.400 mol</code>. Do đó, hệ đệm ban đầu hoàn toàn trùng khít về mặt nhiệt động với dung dịch thu được khi chuẩn độ <code>n₀ = 0.400 mol CH₃COOH</code> nguyên chất bằng <code>0.200 mol NaOH</code> (đúng tại <b>điểm nửa tương đương</b> có tỉ phần chuẩn độ <code>f₀ = n<sub>OH⁻</sub> ÷ n₀ = 0.500</code>, nơi <code>pH₀ = pKₐ = 4.76</code>). Trên toàn bộ miền đệm <code>0.1 ≤ f ≤ 0.9</code> của mọi axit đơn chức yếu, <code>pH</code> chỉ phụ thuộc vào biến không thứ nguyên <code>f</code>:</p>
            <div class="math-block"><code>n(A⁻) = f · n₀</code>; &nbsp; <code>n(HA) = (1 − f) · n₀</code> &nbsp; ⇒ &nbsp; <code>pH</code> = <code>pKₐ</code> + log₁₀${frac('f', '1 − f')}</div>

            <p><b>Bước 2 (Cập nhật tỉ phần chuẩn độ mới f sau khi thêm 0.050 mol NaOH và tính pH không sai số làm tròn):</b> Hòa tan thêm <code>0.050 mol NaOH</code> tương đương với việc đẩy tổng lượng kiềm chuẩn độ tích lũy lên <code>n<sub>NaOH,tổng</sub> = 0.200 + 0.050 = 0.250 mol</code> trên tổng nền <code>n₀ = 0.400 mol</code>:</p>
            <div class="math-block"><code>f</code> = ${frac('0.250 mol', '0.400 mol')} = ${frac('5', '8')} = 0.625 &nbsp; ⇒ &nbsp; ${frac('f', '1 − f')} = ${frac('5/8', '3/8')} = ${frac('5', '3')}<br/>⇒ <code>pH</code> = 4.76 + log₁₀${frac('5', '3')} = 4.76 + 0.22185 = 4.98185 ≈ <b>4.98</b></div>

            <p><b>Bước 3 (Đối chiếu với Cách 1–2 &amp; Khi nào nên ưu tiên Cách 3 trong phòng thi IChO / USNCO / HSGQG):</b> Phép thế <code>f = 5/8</code> khử hoàn toàn cả thể tích bình <code>V</code> lẫn tổng số mol <code>n₀</code> để đưa trực tiếp về phân số nguyên tối giản <code>5/3</code>, khớp tuyệt đối đến chữ số thập phân thứ 5 với Cách 1 và Cách 2 (<code>4.98185</code>). Trong phòng thi IChO / USNCO / HSGQG, <b>Cách 3 (tham số hóa theo <code>f</code>)</b> cực kỳ mạnh khi giải các bài toán <b>đệm năng Van Slyke</b> (<code>β = 2.303 · C₀ · f(1 − f)</code> đạt cực đại tại <code>f = 0.5</code>) hoặc bài toán thêm liên tiếp nhiều đợt <code>NaOH / HCl</code>: thay vì lập lại bảng mol sau mỗi đợt như Cách 1, bạn chỉ cần cộng đại số <code>Δf = (n<sub>OH⁻</sub> − n<sub>H⁺</sub>) ÷ n₀</code> vào <code>f</code> rồi bấm một dòng <code>pKₐ + log₁₀[f/(1 − f)]</code>!</p>
          `
        }
      ],
      finalAnswerHtml: 'Giá trị <code>pH</code> của dung dịch đệm sau khi thêm <code>NaOH</code> là <code>pH = 4.98</code>.',
      answerCalcHtml: 'Sau phản ứng hoàn toàn <code>CH₃COOH + OH⁻ ⟶ CH₃COO⁻ + H₂O</code>: <code>[CH₃COOH] = 0.200 − 0.050 = 0.150 M</code>, <code>[CH₃COO⁻] = 0.200 + 0.050 = 0.250 M</code> ⇒ <code>pH = 4.76 + log₁₀(0.250 ÷ 0.150) = 4.76 + 0.2218 = 4.98</code>.',
      answerVerifyHtml: 'Kiểm chứng ngược qua bảng ICE: <code>[H⁺] = 10⁻⁴·⁹⁸¹⁸ = 1.0427 × 10⁻⁵ M</code>; thế lại vào <code>[H⁺](0.250 + [H⁺]) ÷ (0.150 − [H⁺]) = 1.7380 × 10⁻⁵</code> ⇒ <code>−log₁₀ Kₐ = 4.75995 ≈ 4.76</code> (sai số xấp xỉ dưới <code>0.007%</code>).',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp trong đề USNCO &amp; Olympic 30/4</div>
        <ul>
          <li><b>Bẫy 1 (Viết đảo ngược phân số <code>[Axit] / [Bazơ]</code> trong phương trình Henderson–Hasselbalch):</b> Học sinh viết nhầm <code>pH = 4.76 + log₁₀(0.150 ÷ 0.250) = 4.76 − 0.2218</code> sẽ dẫn tới đáp số sai <code>4.54</code>! Chỉ cần kiểm tra cảm quan vật lý: thêm kiềm mạnh <code>NaOH</code> mà <code>pH</code> lại giảm từ <code>4.76</code> xuống <code>4.54</code> là phi lý ngay lập tức!</li>
          <li><b>Bẫy 2 (Chỉ trừ lượng axit bị trung hòa mà quên cộng lượng muối axetat mới sinh ra):</b> Một số thí sinh tính <code>[CH₃COOH] = 0.200 − 0.050 = 0.150 M</code> nhưng vẫn giữ nguyên <code>[CH₃COO⁻] = 0.200 M</code>, tính <code>4.76 + log₁₀(0.200 ÷ 0.150)</code> dẫn tới đáp số sai <code>4.88</code>.</li>
          <li><b>Bẫy 3 (Dùng logarit tự nhiên <code>ln</code> thay vì logarit thập phân <code>log₁₀</code>):</b> Theo định nghĩa Sørensen, cả <code>pH = −log₁₀[H⁺]</code> lẫn <code>pKₐ = −log₁₀ Kₐ</code> đều dùng cơ số <code>10</code>; nếu bấm nhầm phím <code>ln(5/3) = 0.5108</code> trên máy tính bỏ túi sẽ dẫn tới đáp số sai <code>5.27</code>!</li>
        </ul>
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
          <p><b>Giải nghĩa bản chất từ gốc:</b> Rất nhiều học sinh phổ thông bị ám ảnh bởi từ "trung hòa" nên ngộ nhận mọi điểm tương đương đều có <code>pH = 7.00</code>, hoặc cố ép công thức đệm Henderson–Hasselbalch tại điểm tương đương (dẫn tới mẫu số <code>[HA]₀ = 0</code> không xác định!). Thực chất, tại điểm tương đương khi chuẩn độ axit yếu <code>HCOOH</code> bằng kiềm mạnh <code>NaOH</code>, hai chất đầu đã triệt tiêu vừa khít để biến bình tam giác thành một <b>dung dịch muối natri fomiat <code>HCOONa</code> tinh khiết</b>. Trong đó <code>Na⁺</code> trung tính, còn gốc <code>HCOO⁻</code> là một bazơ Brønsted yếu nhận proton của nước giải phóng <code>OH⁻</code>, kéo <code>pH</code> nhảy sang miền kiềm (<code>pH &gt; 7</code>)!</p>
          <ol>
            <li><b>Mở khóa 1 (Hiệu ứng pha loãng thể tích tại điểm tương đương):</b> Để trung hòa <code>25.0 mL HCOOH 0.100 M</code> cần nhỏ đúng <code>25.0 mL NaOH 0.100 M</code> ⇒ Tổng thể tích dung dịch tăng gấp đôi lên <code>50.0 mL</code>, làm nồng độ muối <code>HCOO⁻</code> giảm còn một nửa: <code>C = 0.0500 M</code>!</li>
            <li><b>Mở khóa 2 (Chuyển đổi hằng số cặp liên hợp Kₐ → K<sub>b</sub>):</b> Ion <code>HCOO⁻</code> thủy phân theo cân bằng bazơ có hằng số <code>K<sub>b</sub> = K<sub>w</sub> ÷ Kₐ = 10⁻¹⁴ ÷ (1.80 × 10⁻⁴) = 5.556 × 10⁻¹¹</code>.</li>
            <li><b>Mở khóa 3 (Kiểm tra điều kiện proton bỏ qua phân li nước):</b> Tích số <code>C · K<sub>b</sub> ≈ 2.78 × 10⁻¹²</code> lớn gấp gần <code>300</code> lần <code>K<sub>w</sub> = 10⁻¹⁴</code> nên lượng <code>OH⁻</code> do muối thủy phân quyết định hoàn toàn môi trường: <code>[OH⁻] = √(C · K<sub>b</sub>)</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Tính thể tích tương đương &amp; Nồng độ muối sau pha loãng):</b></p>
          <ul>
            <li>Số milimol axit fomic ban đầu trong bình tam giác: <code>n(HCOOH) = 25.0 mL × 0.100 mmol/mL = 2.50 mmol</code> (với <code>Kₐ = 1.80 × 10⁻⁴</code> ở <code>25 °C</code>, <code>K<sub>w</sub> = 1.00 × 10⁻¹⁴</code>).</li>
            <li>Tại điểm tương đương của phản ứng <code>HCOOH + OH⁻ ⟶ HCOO⁻ + H₂O</code>: số milimol <code>NaOH</code> nhỏ từ buret bằng đúng <code>2.50 mmol</code>, ứng với thể tích <code>V(NaOH)<sub>tđ</sub> = 2.50 mmol ÷ 0.100 M = 25.0 mL</code>.</li>
            <li>Tổng thể tích dung dịch trong bình tại điểm tương đương là <code>V<sub>tổng</sub> = 25.0 + 25.0 = 50.0 mL</code>. Thành phần giới hạn là dung dịch muối <code>HCOONa</code> phân li hoàn toàn cho nồng độ <code>C = C₀(HCOO⁻) = 2.50 mmol ÷ 50.0 mL = 0.0500 M</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Tại điểm tương đương, thành phần giới hạn là bazơ yếu <code>HCOO⁻</code> có nồng độ thực tế <code>C = 0.0500 M</code>.</p>

          <p><b>Bước 2 (Thiết lập cân bằng thủy phân bazơ liên hợp, Kiểm tra điều kiện proton &amp; Lập hệ thức chữ):</b></p>
          <p>Trong dung dịch tồn tại hai cân bằng sinh <code>OH⁻</code>: cân bằng nhận proton của ion fomiat và sự tự phân li của nước:</p>
          <div class="math-block"><code>HCOO⁻ + H₂O</code> ${eqRxn('K<sub>b</sub>')} <code>HCOOH + OH⁻</code>; &nbsp;&nbsp; với &nbsp; <code>K<sub>b</sub></code> = ${frac('K<sub>w</sub>', 'Kₐ')}</div>
          <p>Điều kiện proton (mức không chọn tại <code>HCOO⁻, H₂O</code>) là <code>[OH⁻] = [HCOOH] + [H⁺]</code>. Vì <code>C · (K<sub>w</sub>/Kₐ) ≈ 2.78 × 10⁻¹² ≫ K<sub>w</sub> = 1.00 × 10⁻¹⁴</code> (bỏ qua được <code>[H⁺]</code> của nước so với <code>[HCOOH]</code>) và <code>K<sub>b</sub> ≈ 5.56 × 10⁻¹¹ ≪ C = 0.0500 M</code> (độ thủy phân cực nhỏ nên <code>[HCOO⁻] = C − [OH⁻] ≈ C</code>), đặt <code>y = [OH⁻] ≈ [HCOOH]</code> ta thu được công thức giải tích:</p>
          <div class="math-block"><code>K<sub>b</sub></code> = ${frac('y²', 'C − y')} ≈ ${frac('y²', 'C')} &nbsp; ⇒ &nbsp; <code>[OH⁻]</code> = √(<code>C · K<sub>b</sub></code>) = √(<code>C ·</code> ${frac('K<sub>w</sub>', 'Kₐ')}); &nbsp;&nbsp; <code>pH = 14.00 + log₁₀[OH⁻]</code></div>
          <ul>
            <li><code>C = 0.0500 M</code> là nồng độ mol/L của bazơ liên hợp <code>HCOO⁻</code> đã hiệu chỉnh cộng thể tích.</li>
            <li><code>K<sub>b</sub> = K<sub>w</sub> ÷ Kₐ</code> là hằng số thủy phân bazơ của cặp liên hợp <code>HCOOH / HCOO⁻</code> ở <code>25 °C</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Hệ thức chuẩn tính <code>pH</code> điểm tương đương là <code>[OH⁻] = √(C · K<sub>w</sub> ÷ Kₐ)</code> và <code>pH = 14.00 − pOH</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
          <p>Tính hằng số bazơ <code>K<sub>b</sub></code> và nồng độ ion hiđroxit cân bằng <code>[OH⁻]</code>:</p>
          <div class="math-block"><code>K<sub>b</sub></code> = ${frac('1.00 × 10⁻¹⁴', '1.80 × 10⁻⁴')} = 5.5556 × 10⁻¹¹<br/><code>[OH⁻]</code> = √(0.0500 × 5.5556 × 10⁻¹¹) = √(2.7778 × 10⁻¹²) = 1.6667 × 10⁻⁶ M</div>
          <p>Tính <code>pOH</code> rồi lấy hiệu số từ <code>pK<sub>w</sub> = 14.00</code> để suy ra giá trị <code>pH</code> tại điểm tương đương:</p>
          <div class="math-block"><code>pOH</code> = −log₁₀(1.6667 × 10⁻⁶) = 5.77815 &nbsp; ⇒ &nbsp; <code>pH</code> = 14.00 − 5.77815 = 8.22185 ≈ <b>8.22</b></div>
          <p>✅ <b>Chốt Bước 3:</b> Tại điểm tương đương, dung dịch có môi trường kiềm yếu với <code>pH = 8.22</code>.</p>

          <p><b>Bước 4 (Thử lại hai giả thiết xấp xỉ, Kiểm chứng chọn chất chỉ thị chuẩn độ &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm định chặt chẽ 2 xấp xỉ đã dùng:</b> (1) Độ thủy phân <code>h = ([OH⁻] ÷ C) × 100% = (1.667 × 10⁻⁶ ÷ 0.0500) × 100% = 0.00333% ≪ 5%</code> ⇒ xấp xỉ <code>0.0500 − y ≈ 0.0500</code> chính xác tuyệt đối; (2) Tại <code>pH = 8.22</code> có <code>[H⁺] = 6.00 × 10⁻⁹ M</code> chỉ bằng <code>0.36%</code> so với <code>[OH⁻] = 1.667 × 10⁻⁶ M</code> ⇒ bỏ qua đóng góp <code>OH⁻</code> của nước hoàn toàn hợp lệ!</li>
            <li><b>Ý nghĩa thực hành phòng lab:</b> Kết quả <code>pH<sub>tđ</sub> = 8.22</code> giải thích vì sao khi chuẩn độ <code>HCOOH</code> bằng <code>NaOH</code> bắt buộc phải dùng chỉ thị <b>phenolphtalein</b> (khoảng đổi màu <code>pH 8.0 – 9.8</code> bao trùm ngay tâm <code>8.22</code>), nếu dùng nhầm metyl da cam (<code>pH 3.1 – 4.4</code>) chỉ thị sẽ đổi màu ngay ở vùng đệm khi mới chuẩn độ được hơn một nửa (sai số hệ thống trên <code>−40%</code>!).</li>
          </ul>
          <p><b>Kết luận:</b> Giá trị <code>pH</code> của dung dịch tại điểm tương đương là <code>8.22</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Chứng minh công thức logarit trực tiếp của pH dung dịch muối bazơ yếu theo pKₐ và C):</b> Từ điều kiện cân bằng <code>Kₐ = [H⁺][HCOO⁻] ÷ [HCOOH]</code> kết hợp <code>[HCOO⁻] ≈ C</code> và <code>[HCOOH] ≈ [OH⁻] = K<sub>w</sub> ÷ [H⁺]</code>, ta rút trực tiếp <code>[H⁺]</code> mà không cần đi vòng qua <code>K<sub>b</sub></code> và <code>pOH</code>:</p>
          <div class="math-block"><code>Kₐ</code> = ${frac('[H⁺] · C', 'K<sub>w</sub> ÷ [H⁺]')} = ${frac('[H⁺]² · C', 'K<sub>w</sub>')} &nbsp; ⇒ &nbsp; <code>[H⁺]</code> = √(${frac('K<sub>w</sub> · Kₐ', 'C')}) &nbsp; ⇒ &nbsp; <code>pH</code> = ${frac('1', '2')}(<code>pK<sub>w</sub> + pKₐ + log₁₀ C</code>)</div>

          <p><b>Bước 2 (Thay số một dòng với pK<sub>w</sub> = 14.00, pKₐ = −log₁₀(1.80×10⁻⁴) và C = 0.0500 M):</b> Tính <code>pKₐ = −log₁₀(1.80 × 10⁻⁴) = 3.74473</code> và <code>log₁₀(0.0500) = −1.30103</code>:</p>
          <div class="math-block"><code>pH</code> = ${frac('1', '2')} × (14.00 + 3.74473 − 1.30103) = 7.00 + ${frac('2.44370', '2')} = 7.00 + 1.22185 = 8.22185 ≈ <b>8.22</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Công thức <code>pH = 7.00 + ½(pKₐ + log₁₀ C)</code> ở <b>Cách 2</b> (và công thức đối ngẫu cho chuẩn độ bazơ yếu bằng axit mạnh: <code>pH = 7.00 − ½(pK<sub>b</sub> + log₁₀ C)</code>) cực kỳ lợi hại trong thi trắc nghiệm tốc độ USNCO / IJSO: nó vừa tiết kiệm 3 phép bấm lũy thừa và khai căn mũ âm (<code>10⁻¹¹</code>), vừa cho thấy ngay lập tức quy luật vật lý: axit càng yếu (<code>pKₐ</code> càng lớn) hoặc dung dịch càng đặc (<code>log₁₀ C</code> càng ít âm) thì điểm tương đương càng lệch mạnh lên trên mốc <code>7.00</code>!</p>
        `,
        finalAnswerHtml: 'Tại điểm tương đương, dung dịch có môi trường kiềm yếu với <code>pH = 8.22</code>.',
        answerCalcHtml: '<code>C(HCOO⁻) = (25.0 × 0.100) ÷ (25.0 + 25.0) = 0.0500 M</code>; <code>K<sub>b</sub> = 10⁻¹⁴ ÷ (1.80×10⁻⁴) = 5.556×10⁻¹¹</code> ⇒ <code>[OH⁻] = √(0.0500 × 5.556×10⁻¹¹) = 1.667×10⁻⁶ M ⇒ pH = 14.00 − 5.778 = 8.22</code>.',
        answerVerifyHtml: 'Kiểm chứng độc lập qua công thức logarit <code>pH = 7.00 + ½(pKₐ + log₁₀ C) = 7.00 + ½(3.7447 − 1.3010) = 8.2218 ≈ 8.22</code>; kiểm tra độ thủy phân <code>h = 0.0033% ≪ 5%</code> và <code>[OH⁻] ≫ [H⁺]</code> đều thỏa mãn nghiêm ngặt.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Phân tích các bẫy điểm tương đương thường gặp trong đề USNCO &amp; IJSO</div>
          <ul>
            <li><b>Bẫy 1 (Quên cộng tổng thể tích hai dung dịch nên lấy nguyên <code>C = 0.100 M</code> thay vì <code>0.0500 M</code>):</b> Khi trộn <code>25.0 mL</code> axit với <code>25.0 mL</code> kiềm, thể tích tăng gấp đôi làm nồng độ muối giảm một nửa! Nếu quên chia 2 mà thay <code>C = 0.100 M</code> sẽ tính ra <code>[OH⁻] = 2.357 × 10⁻⁶ M</code>, dẫn tới đáp số sai <code>pH = 8.37</code> (lệch <code>+0.15</code> đơn vị pH, trượt hoàn toàn khung chấm Olympiad!).</li>
            <li><b>Bẫy 2 (Dùng luôn <code>Kₐ = 1.80 × 10⁻⁴</code> thay cho <code>K<sub>b</sub></code> khi tính <code>[OH⁻]</code> hoặc nhầm thành dung dịch axit):</b> Tại điểm tương đương chỉ còn bazơ liên hợp <code>HCOO⁻</code>; nếu tính nhầm <code>√(0.0500 × 1.80 × 10⁻⁴) = 3.00 × 10⁻³</code> sẽ dẫn tới đáp số sai <code>pH = 2.52</code> (hoặc <code>11.48</code>).</li>
            <li><b>Bẫy 3 (Quên bước cuối <code>pH = 14.00 − pOH</code> nên ghi thẳng giá trị <code>pOH</code> làm đáp án):</b> Sau khi bấm <code>−log₁₀(1.667 × 10⁻⁶) = 5.78</code>, thí sinh hấp tấp điền luôn <code>5.78</code> (môi trường axit!) mà không nhận ra đó mới là <code>pOH</code>!</li>
          </ul>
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
          <p><b>Giải nghĩa bản chất từ gốc:</b> Axit photphoric <code>H₃PO₄</code> là axit ba nấc có tới 4 dạng tồn tại (<code>H₃PO₄, H₂PO₄⁻, HPO₄²⁻, PO₄³⁻</code>) gắn kết qua 3 cân bằng phân li đồng thời — nếu giải hệ 4 ẩn tổng quát sẽ dẫn tới phương trình bậc 4 cực kỳ cồng kềnh! Bí quyết giải tích của Hóa phân tích nằm ở <b>khoảng cách bậc thang <code>ΔpKₐ</code></b>: vì <code>pKₐ₁ = 2.15</code>, <code>pKₐ₂ = 7.20</code> và <code>pKₐ₃ = 12.35</code> cách xa nhau hơn <code>5</code> đơn vị logarit (tức các hằng số <code>Kₐ</code> chênh nhau hơn <code>100,000</code> lần!), tại vùng sinh lý <code>pH = 7.40</code> hai dạng biên <code>H₃PO₄</code> và <code>PO₄³⁻</code> bị triệt tiêu xuống mức phần triệu (<code>&lt; 0.002%</code>), giúp toàn bộ hệ đa chức suy biến hoàn hảo thành một hệ đệm đơn chức duy nhất của nấc 2!</p>
          <ol>
            <li><b>Mở khóa 1 (Định danh đúng vai trò Axit / Bazơ trong cặp nấc 2):</b> Xét cân bằng nấc 2: <code>H₂PO₄⁻ ⇌ H⁺ + HPO₄²⁻</code> (<code>pKₐ₂ = 7.20</code>). Dạng nhiều proton hơn là <code>H₂PO₄⁻</code> (từ <code>NaH₂PO₄</code>) đóng vai trò <b>axit liên hợp</b> ở mẫu số; dạng ít proton hơn là <code>HPO₄²⁻</code> (từ <code>Na₂HPO₄</code>) đóng vai trò <b>bazơ liên hợp</b> ở tử số!</li>
            <li><b>Mở khóa 2 (Giải tỉ số mol r từ độ lệch pH − pKₐ₂ = +0.20):</b> Vì <code>pH = 7.40 &gt; pKₐ₂ = 7.20</code>, dạng bazơ <code>Na₂HPO₄</code> phải chiếm ưu thế theo tỉ số <code>r = n(Na₂HPO₄) ÷ n(NaH₂PO₄) = 10⁰·²⁰ ≈ 1.5849</code>.</li>
            <li><b>Mở khóa 3 (Quy đổi thể tích định mức 500.0 mL = 0.5000 L sang tổng số mol):</b> Tổng lượng photphat trong bình <code>0.5000 L</code> chỉ là <code>0.1000 mol</code> (chứ không phải <code>0.200 mol</code> của 1 lít!), từ đó chia phần theo tỉ số <code>r ÷ (1 + r)</code> và nhân đúng phân tử khối <code>142.0 g/mol</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Đổi đơn vị thể tích mL → L &amp; Kiểm chứng sự tách nấc axit đa chức):</b></p>
          <ul>
            <li>Thể tích bình định mức cần pha: <code>V = 500.0 mL = 0.5000 L</code>; tổng nồng độ photphat <code>C<sub>tổng</sub> = 0.200 M</code> ⇒ Tổng số mol hai muối photphat cần cân là <code>n<sub>tổng</sub> = n(NaH₂PO₄) + n(Na₂HPO₄) = 0.5000 L × 0.200 mol/L = 0.1000 mol</code>.</li>
            <li>Khối lượng mol hai muối khan: <code>M(NaH₂PO₄) = 23.0 + 2(1.0) + 31.0 + 4(16.0) = 120.0 g/mol</code> (cung cấp axit liên hợp <code>H₂PO₄⁻</code>) và <code>M(Na₂HPO₄) = 2(23.0) + 1.0 + 31.0 + 4(16.0) = 142.0 g/mol</code> (cung cấp bazơ liên hợp <code>HPO₄²⁻</code>).</li>
            <li>Kiểm tra sự bỏ qua nấc 1 và nấc 3 tại <code>pH = 7.40</code>: từ <code>pKₐ₁ = 2.15</code> có <code>[H₃PO₄]/[H₂PO₄⁻] = 10<sup>2.15 − 7.40</sup> = 10⁻⁵·²⁵ ≈ 5.6 × 10⁻⁶</code>; từ <code>pKₐ₃ = 12.35</code> có <code>[PO₄³⁻]/[HPO₄²⁻] = 10<sup>7.40 − 12.35</sup> = 10⁻⁴·⁹⁵ ≈ 1.1 × 10⁻⁵</code>. Vậy hơn <code>99.998%</code> photphat nằm trọn trong cặp nấc 2 quanh <code>pKₐ₂ = 7.20</code>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Tổng số mol hai muối là <code>n<sub>tổng</sub> = 0.1000 mol</code> và hệ được quyết định hoàn toàn bởi cân bằng nấc 2 (<code>pKₐ₂ = 7.20</code>).</p>

          <p><b>Bước 2 (Áp dụng phương trình Henderson–Hasselbalch nấc 2 &amp; Lập hệ thức chia tỉ lệ số mol):</b></p>
          <p>Xét cân bằng phân li nấc thứ hai: <code>H₂PO₄⁻</code> ${eqRxn('Kₐ₂')} <code>H⁺ + HPO₄²⁻</code>. Vì hai chất cùng nằm trong bình thể tích <code>V = 0.5000 L</code> nên tỉ số nồng độ mol/L bằng đúng tỉ số số mol <code>r = n(Na₂HPO₄) ÷ n(NaH₂PO₄)</code>:</p>
          <div class="math-block"><code>pH</code> = <code>pKₐ₂</code> + log₁₀${frac('[HPO₄²⁻]', '[H₂PO₄⁻]')} = <code>pKₐ₂</code> + log₁₀${frac('n(Na₂HPO₄)', 'n(NaH₂PO₄)')} &nbsp; ⇒ &nbsp; <code>r</code> = ${frac('n(Na₂HPO₄)', 'n(NaH₂PO₄)')} = 10<sup>(pH − pKₐ₂)</sup></div>
          <p>Kết hợp phương trình bảo toàn tổng số mol photphat <code>n(NaH₂PO₄) + n(Na₂HPO₄) = n<sub>tổng</sub></code>, ta rút ra biểu thức tường minh cho số mol và khối lượng muối <code>Na₂HPO₄</code> cần cân:</p>
          <div class="math-block"><code>n(Na₂HPO₄)</code> = <code>n<sub>tổng</sub></code> × ${frac('r', '1 + r')}; &nbsp;&nbsp; <code>m(Na₂HPO₄)</code> = <code>n(Na₂HPO₄) × M(Na₂HPO₄)</code></div>
          <ul>
            <li><code>r = 10<sup>(pH − pKₐ₂)</sup></code> là tỉ số mol bazơ liên hợp trên axit liên hợp tại độ axit mục tiêu.</li>
            <li><code>r ÷ (1 + r)</code> là phần mol của dạng bazơ <code>HPO₄²⁻</code> trong tổng lượng photphat.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Hệ thức pha chế là <code>m(Na₂HPO₄) = n<sub>tổng</sub> × [r ÷ (1 + r)] × 142.0</code> với <code>r = 10<sup>(7.40 − 7.20)</sup></code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
          <p>Tính tỉ số mol <code>r</code> và số mol muối <code>Na₂HPO₄</code> trong <code>500.0 mL</code> dung dịch:</p>
          <div class="math-block"><code>r</code> = 10<sup>(7.40 − 7.20)</sup> = 10⁰·²⁰ = 1.584893<br/><code>n(Na₂HPO₄)</code> = 0.1000 mol × ${frac('1.584893', '1 + 1.584893')} = 0.1000 × ${frac('1.584893', '2.584893')} = 0.0613137 mol</div>
          <p>Nhân số mol vừa tìm được với khối lượng mol phân tử của <code>Na₂HPO₄</code> khan (<code>142.0 g/mol</code>):</p>
          <div class="math-block"><code>m(Na₂HPO₄)</code> = 0.0613137 mol × 142.0 g/mol = 8.70654 g ≈ <b>8.71 g</b></div>
          <p>✅ <b>Chốt Bước 3:</b> Kỹ thuật viên cần cân chính xác <code>8.71 g</code> muối <code>Na₂HPO₄</code> khan.</p>

          <p><b>Bước 4 (Tính nốt muối còn lại, Thử ngược vào đề gốc &amp; Kết luận):</b></p>
          <ul>
            <li><b>Hoàn tất đơn pha chế thực tế và thử ngược lại <code>pH</code>:</b> Số mol muối axit <code>NaH₂PO₄</code> đi kèm là <code>0.1000 − 0.061314 = 0.038686 mol</code> (ứng với khối lượng cân <code>0.038686 × 120.0 = 4.64 g NaH₂PO₄</code>). Thử ngược lại từ hai con số cân thực tế <code>8.71 g</code> và <code>4.64 g</code> trong <code>0.5000 L</code>: tổng nồng độ <code>[(8.71/142.0) + (4.64/120.0)] ÷ 0.5000 = (0.061338 + 0.038667) ÷ 0.5000 = 0.2000 M</code> và <code>pH = 7.20 + log₁₀(0.061338 ÷ 0.038667) = 7.20 + log₁₀(1.5863) = 7.20 + 0.2004 = 7.40</code> (khớp tuyệt đối 100%!).</li>
            <li><b>Kiểm tra trực giác hóa học:</b> Vì <code>pH = 7.40</code> cao hơn <code>pKₐ₂ = 7.20</code>, phần mol bazơ <code>HPO₄²⁻</code> chiếm <code>61.3% &gt; 50%</code> là hoàn toàn nhất quán về mặt chiều dịch chuyển cân bằng.</li>
          </ul>
          <p><b>Kết luận:</b> Khối lượng muối <code>Na₂HPO₄</code> khan cần cân là <code>8.71 g</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Sử dụng công thức phần mol phân bố α₂([H⁺]) tổng quát của axit 3 nấc H₃PO₄):</b> Trong Hóa phân tích định lượng hiện đại (USNCO / UKChO / IChO), tỉ phần nồng độ của ion <code>HPO₄²⁻</code> trên tổng nồng độ mọi dạng photphat tại nồng độ proton cố định <code>h = [H⁺] = 10⁻⁷·⁴⁰ = 3.98107 × 10⁻⁸ M</code> được cho chính xác bởi hàm phân bố <code>α₂</code> (với <code>K₁ = 10⁻²·¹⁵</code>, <code>K₂ = 10⁻⁷·²⁰ = 6.30957 × 10⁻⁸</code>, <code>K₃ = 10⁻¹²·³⁵</code>):</p>
          <div class="math-block"><code>α₂</code> = ${frac('K₁ · K₂ · h', 'h³ + K₁·h² + K₁·K₂·h + K₁·K₂·K₃')} = ${frac('K₂', 'h²/K₁ + h + K₂ + K₂·K₃/h')}</div>

          <p><b>Bước 2 (Thay số kiểm chứng cả số hạng chính lẫn số hạng nhiễu bậc cao và tính m(Na₂HPO₄)):</b> Tại <code>h = 3.98107 × 10⁻⁸ M</code>, hai số hạng biên ở mẫu số là <code>h²/K₁ = 2.24 × 10⁻¹³</code> và <code>K₂K₃/h = 7.08 × 10⁻¹³</code> nhỏ hơn <code>h + K₂ = 1.02906 × 10⁻⁷</code> tới <code>10⁵</code> lần:</p>
          <div class="math-block"><code>α₂</code> = ${frac('6.30957 × 10⁻⁸', '3.98107 × 10⁻⁸ + 6.30957 × 10⁻⁸')} = 0.613137 &nbsp; ⇒ &nbsp; <code>m(Na₂HPO₄)</code> = (0.1000 × 0.613137) × 142.0 = <b>8.71 g</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Khi các bậc <code>pKₐ</code> tách xa nhau trên 4 đơn vị như <code>H₃PO₄</code>, Cách 1 nhanh gọn và rất dễ nhớ. Nhưng khi gặp các <b>axit đa chức hữu cơ có các bậc <code>pKₐ</code> nằm sát nhau</b> (điển hình trong đề thi UKChO / VChO như axit xitric có <code>pKₐ₁ = 3.13, pKₐ₂ = 4.76, pKₐ₃ = 6.40</code> — chỉ cách nhau <code>1.6</code> đơn vị!), ở một giá trị <code>pH</code> có tới <b>3 dạng ion cùng tồn tại đáng kể</b> nên công thức Henderson–Hasselbalch 2 cấu tử ở Cách 1 sụp đổ, trong khi hàm phân bố <code>αᵢ(h)</code> của <b>Cách 2</b> vẫn tính chính xác tuyệt đối số mol từng dạng!</p>
        `,
        finalAnswerHtml: 'Khối lượng <code>Na₂HPO₄</code> khan cần cân là <code>8.71 g</code> (cùng với <code>4.64 g NaH₂PO₄</code>).',
        answerCalcHtml: '<code>n<sub>tổng</sub> = 0.5000 × 0.200 = 0.1000 mol</code>; <code>r = 10<sup>(7.40 − 7.20)</sup> = 1.5849</code> ⇒ <code>n(Na₂HPO₄) = 0.1000 × (1.5849 ÷ 2.5849) = 0.061314 mol ⇒ m = 0.061314 × 142.0 = 8.707 ≈ 8.71 g</code>.',
        answerVerifyHtml: 'Thay ngược lại khối lượng hai muối (<code>8.71 g Na₂HPO₄</code> và <code>4.64 g NaH₂PO₄</code>) vào công thức đệm: <code>pH = 7.20 + log₁₀[(8.71/142.0) ÷ (4.64/120.0)] = 7.20 + log₁₀(1.5863) = 7.40</code> (khớp 100% mục tiêu sinh lý).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Phân tích các bẫy pha chế đệm đa chức thường gặp trong đề UKChO &amp; Chuyên Hóa – Sinh</div>
          <ul>
            <li><b>Bẫy 1 (Quên đổi thể tích <code>500.0 mL = 0.5000 L</code> nên lấy tổng số mol cho 1 Lít là <code>0.200 mol</code>):</b> Nếu quên nhân <code>0.5000 L</code> mà lấy thẳng <code>n<sub>tổng</sub> = 0.200 mol</code>, khối lượng cân sẽ bị nhân đôi sai thành <code>17.41 g</code>!</li>
            <li><b>Bẫy 2 (Đảo ngược vai trò Axit/Bazơ hoặc nhân nhầm phân tử khối <code>120.0</code> thay vì <code>142.0</code>):</b> Trong cặp <code>H₂PO₄⁻ / HPO₄²⁻</code>, nhiều bạn thấy cả hai đều còn nguyên tử <code>H</code> nên nhầm <code>NaH₂PO₄</code> là bazơ (đặt trên tử số), tính ra <code>n = 0.03869 mol</code> rồi nhân với <code>142.0</code> dẫn tới đáp số sai <code>5.49 g</code> (hoặc lấy đúng <code>0.06131 mol</code> nhưng nhân nhầm <code>M = 120.0</code> dẫn tới đáp số sai <code>7.36 g</code>).</li>
            <li><b>Bẫy 3 (Chọn nhầm hằng số phân li <code>pKₐ₁ = 2.15</code> hoặc <code>pKₐ₃ = 12.35</code> hoặc lấy trung bình cộng 3 hằng số):</b> Phải luôn chọn đúng nấc phân li nối trực tiếp hai muối đem pha (<code>H₂PO₄⁻ ⇌ H⁺ + HPO₄²⁻</code> là nấc thứ <b>2</b> với <code>pKₐ₂ = 7.20</code>).</li>
          </ul>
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
          <p><b>Giải nghĩa bản chất từ gốc:</b> Khi nhỏ từ từ axit mạnh <code>HCl</code> vào hỗn hợp chứa hai bazơ có lực bazơ chênh lệch rõ rệt (<code>OH⁻</code> là bazơ cực mạnh; <code>CO₃²⁻</code> là bazơ hai nấc với <code>pKₐ₂(HCO₃⁻) = 10.33</code> và <code>pKₐ₁(H₂CO₃) = 6.35</code>), proton <code>H⁺</code> không phản ứng hỗn loạn tạo ngay bọt khí <code>CO₂</code> từ giọt đầu tiên, mà tuân theo <b>quy luật bậc thang ái lực proton nghiêm ngặt</b>! Nhờ điểm tương đương trung gian tạo muối lưỡng tính <code>NaHCO₃</code> có <code>pH = ½(6.35 + 10.33) = 8.34</code> trùng khít điểm mất màu của <b>phenolphtalein</b>, và điểm tương đương toàn phần tạo dung dịch bão hòa <code>CO₂</code> có <code>pH ≈ 3.8</code> trùng khít điểm đổi màu của <b>metyl da cam</b>, phương pháp Warder tách bạch hai bazơ chỉ bằng hai lần đọc vạch buret trên cùng một bình tam giác!</p>
          <ol>
            <li><b>Mở khóa 1 (Bóc tách hợp thức proton tại chốt Phenolphtalein pH ≈ 8.3):</b> Từ đầu tới lúc mất màu hồng (<code>V₁ = 30.0 mL</code>), toàn bộ <code>OH⁻</code> nhận <code>1 H⁺</code> tạo <code>H₂O</code> VÀ toàn bộ <code>CO₃²⁻</code> mới chỉ nhận <b>đúng 1 H⁺</b> để dừng ở bậc trung gian <code>HCO₃⁻</code> ⇒ <code>n(H⁺)₁ = n(NaOH) + n(Na₂CO₃)</code>.</li>
            <li><b>Mở khóa 2 (Bóc tách hợp thức proton tại chốt Metyl da cam pH ≈ 3.8):</b> Từ <code>pH ≈ 8.3</code> xuống <code>3.8</code> (nhỏ <b>thêm</b> <code>V₂ = 12.0 mL</code>), chỉ có lượng <code>HCO₃⁻</code> vừa sinh ra ở trên (bằng đúng <code>n(Na₂CO₃)</code> ban đầu!) nhận tiếp proton thứ hai để giải phóng <code>CO₂↑</code> ⇒ <code>n(H⁺)₂ = n(Na₂CO₃)</code>!</li>
            <li><b>Mở khóa 3 (Đối xứng 1 : 1 của hai nấc cacbonat):</b> Vì <code>Na₂CO₃</code> tiêu tốn lượng axit bằng nhau ở cả hai giai đoạn, phép trừ <code>n(H⁺)₁ − n(H⁺)₂</code> khử sạch <code>Na₂CO₃</code> và trả về nguyên vẹn số mol <code>NaOH</code>!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Tính lượng H⁺ ở từng giai đoạn &amp; Đặt ẩn số milimol):</b></p>
          <ul>
            <li>Thể tích mẫu xút kỹ thuật đem chuẩn độ: <code>V<sub>A</sub> = 25.0 mL</code>; gọi <code>n₁ = n(NaOH)</code> (đơn vị <code>mmol</code>) và <code>n₂ = n(Na₂CO₃)</code> (đơn vị <code>mmol</code>) có trong <code>25.0 mL</code> dung dịch <code>A</code>. (Lưu ý: <code>1 mmol ÷ 1 mL = 1 mol/L = 1 M</code>).</li>
            <li>Lượng proton <code>H⁺</code> tiêu tốn ở Giai đoạn 1 (từ đầu đến khi mất màu hồng phenolphtalein tại <code>pH ≈ 8.3</code>): <code>n(H⁺)₁ = V₁ × C<sub>HCl</sub> = 30.0 mL × 0.100 mmol/mL = 3.00 mmol</code>.</li>
            <li>Lượng proton <code>H⁺</code> phải nhỏ <b>thêm</b> ở Giai đoạn 2 (từ <code>pH ≈ 8.3</code> đến khi metyl da cam chuyển đỏ cam tại <code>pH ≈ 3.8</code>): <code>n(H⁺)₂ = V₂ × C<sub>HCl</sub> = 12.0 mL × 0.100 mmol/mL = 1.20 mmol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Giai đoạn 1 tiêu thụ <code>3.00 mmol H⁺</code> và giai đoạn 2 tiêu thụ thêm <code>1.20 mmol H⁺</code> trên cùng mẫu <code>25.0 mL</code>.</p>

          <p><b>Bước 2 (Áp dụng quy luật bậc thang chuẩn độ axit – bazơ &amp; Lập hệ phương trình hợp thức tường minh):</b></p>
          <p>Theo thứ tự lực bazơ giảm dần <code>OH⁻ &gt; CO₃²⁻ (pK<sub>b1</sub> = 3.67) &gt; HCO₃⁻ (pK<sub>b2</sub> = 7.65)</code>, các phản ứng xảy ra nối tiếp qua hai mốc chỉ thị như sau:</p>
          <div class="math-block">• Mốc 1 (tới <code>pH ≈ 8.3</code>): &nbsp; <code>OH⁻ + H⁺ ⟶ H₂O</code> &nbsp; (tốn <code>n₁</code>) &nbsp; và &nbsp; <code>CO₃²⁻ + H⁺ ⟶ HCO₃⁻</code> &nbsp; (tốn <code>n₂</code>)<br/>• Mốc 2 (từ <code>pH 8.3 → 3.8</code>): &nbsp; <code>HCO₃⁻ + H⁺ ⟶ CO₂↑ + H₂O</code> &nbsp; (lượng <code>HCO₃⁻</code> đúng bằng <code>n₂</code>, tốn <code>n₂</code>)</div>
          <p>Từ sơ đồ hợp thức trên, ta thiết lập được hệ hai phương trình đại số tuyến tính theo <code>n₁</code> và <code>n₂</code>:</p>
          <div class="math-block">(I) &nbsp; <code>n₁ + n₂ = V₁ · C<sub>HCl</sub></code>; &nbsp;&nbsp;&nbsp;&nbsp; (II) &nbsp; <code>n₂ = V₂ · C<sub>HCl</sub></code> &nbsp; ⇒ &nbsp; <code>[NaOH]</code> = ${frac('n₁', 'V<sub>A</sub>')} = ${frac('(V₁ − V₂) · C<sub>HCl</sub>', 'V<sub>A</sub>')}</div>
          <ul>
            <li><code>n₁ + n₂</code> bằng số milimol <code>HCl</code> ở giai đoạn 1 vì cả <code>NaOH</code> và <code>Na₂CO₃</code> đều mới phản ứng theo tỉ lệ <code>1 : 1</code> tới <code>pH = 8.3</code>.</li>
            <li><code>n₂</code> bằng riêng số milimol <code>HCl</code> nhỏ thêm ở giai đoạn 2 dùng để chuyển hóa hết <code>HCO₃⁻</code> thành <code>CO₂</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Số mol <code>NaOH</code> được tách sạch bởi hiệu số <code>n(NaOH) = n(H⁺)₁ − n(H⁺)₂</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
          <p>Thay <code>V₁ · C<sub>HCl</sub> = 3.00 mmol</code> và <code>V₂ · C<sub>HCl</sub> = 1.20 mmol</code> vào hệ phương trình để tìm <code>n₂</code> và <code>n₁</code>:</p>
          <div class="math-block"><code>n(Na₂CO₃) = n₂</code> = 1.20 mmol<br/><code>n(NaOH) = n₁</code> = 3.00 mmol − 1.20 mmol = 1.80 mmol</div>
          <p>Chia số milimol <code>NaOH</code> cho thể tích mẫu ban đầu <code>V<sub>A</sub> = 25.0 mL</code> để thu được nồng độ mol/L của <code>NaOH</code>:</p>
          <div class="math-block"><code>[NaOH]</code> = ${frac('1.80 mmol', '25.0 mL')} = <b>0.072 M</b> &nbsp;&nbsp; (và nồng độ <code>[Na₂CO₃]</code> = ${frac('1.20 mmol', '25.0 mL')} = 0.048 M)</div>
          <p>✅ <b>Chốt Bước 3:</b> Nồng độ ban đầu của <code>NaOH</code> trong dung dịch xút kỹ thuật <code>A</code> là <code>0.072 M</code>.</p>

          <p><b>Bước 4 (Thử lại bằng kiềm độ tổng tại pH 3.8, Kiểm tra điều kiện tương thích hóa học &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra bảo toàn đương lượng kiềm toàn phần tại cuối thí nghiệm (<code>pH ≈ 3.8</code>):</b> Tổng thể tích <code>HCl 0.100 M</code> đã nhỏ trong cả 2 giai đoạn là <code>V<sub>tổng</sub> = V₁ + V₂ = 30.0 + 12.0 = 42.0 mL</code>, tương ứng <code>4.20 mmol H⁺</code>. Khi đi thẳng từ đầu xuống <code>pH 3.8</code> (<code>NaOH + HCl → NaCl + H₂O</code> và <code>Na₂CO₃ + 2HCl → 2NaCl + CO₂↑ + H₂O</code>), tổng lượng axit cần theo kết quả vừa tìm là <code>25.0 mL × [0.072 + 2(0.048)] = 25.0 × 0.168 = 4.20 mmol H⁺</code> (trùng khít 100%!).</li>
            <li><b>Kiểm tra dấu hiệu định tính tồn tại cặp bazơ:</b> Điều kiện <code>V₁ = 30.0 mL &gt; V₂ = 12.0 mL &gt; 0</code> là chữ ký đặc trưng duy nhất khẳng định mẫu chứa cặp <code>{NaOH + Na₂CO₃}</code> (vì <code>NaOH</code> không thể cùng tồn tại với <code>NaHCO₃</code> trong cùng dung dịch do phản ứng <code>OH⁻ + HCO₃⁻ → CO₃²⁻ + H₂O</code>!).</li>
          </ul>
          <p><b>Kết luận:</b> Nồng độ mol ban đầu của <code>NaOH</code> trong dung dịch <code>A</code> là <code>0.072 M</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phân hoạch trực tiếp trục thể tích buret HCl theo tính đối xứng của ion CO₃²⁻):</b> Vì cùng một dung dịch chuẩn <code>HCl 0.100 M</code> được dùng cho cả hai giai đoạn trên cùng một bình tam giác, thể tích dung dịch <code>HCl</code> tỉ lệ thuận trực tiếp với số mol proton. Nhận thấy mỗi <code>1 mol Na₂CO₃</code> tiêu tốn hai phần thể tích <code>HCl</code> bằng hệt nhau ở hai giai đoạn: <code>V<sub>CO₃(nấc 1)</sub> = V<sub>HCO₃(nấc 2)</sub> = V₂ = 12.0 mL</code>!</p>

          <p><b>Bước 2 (Trừ trực tiếp thể tích trên buret và áp dụng định luật pha loãng tương đương):</b> Trừ phần thể tích <code>12.0 mL</code> mà <code>Na₂CO₃</code> đã "ăn ké" ra khỏi thể tích giai đoạn 1 (<code>V₁ = 30.0 mL</code>), ta thu được ngay thể tích <code>HCl 0.100 M</code> dùng riêng để trung hòa hoàn toàn <code>NaOH</code> là <code>V<sub>riêng NaOH</sub> = V₁ − V₂ = 30.0 − 12.0 = 18.0 mL</code>:</p>
          <div class="math-block"><code>V<sub>A</sub> · [NaOH] = (V₁ − V₂) · C<sub>HCl</sub></code> &nbsp; ⇒ &nbsp; <code>[NaOH]</code> = 0.100 M × ${frac('30.0 mL − 12.0 mL', '25.0 mL')} = 0.100 × ${frac('18.0', '25.0')} = <b>0.072 M</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Sơ đồ phân hoạch thể tích của <b>Cách 2</b> là "bảng mã nhận diện thần tốc" mọi bài toán chuẩn độ hỗn hợp kiềm – cacbonat trong các kỳ thi IMChO / Duyên Hải Bắc Bộ chỉ qua phép so sánh <code>V₁</code> và <code>V₂</code> (với <code>V₂</code> là thể tích nhỏ thêm): (1) <code>V₂ = 0 ⇒</code> chỉ có <code>NaOH</code>; (2) <code>V₁ &gt; V₂ &gt; 0 ⇒ NaOH + Na₂CO₃</code> (với <code>V<sub>NaOH</sub> = V₁ − V₂</code>); (3) <code>V₁ = V₂ &gt; 0 ⇒</code> chỉ có <code>Na₂CO₃</code> tinh khiết; (4) <code>0 &lt; V₁ &lt; V₂ ⇒ Na₂CO₃ + NaHCO₃</code> (với <code>V<sub>NaHCO₃</sub> = V₂ − V₁</code>); và (5) <code>V₁ = 0, V₂ &gt; 0 ⇒</code> chỉ có <code>NaHCO₃</code>!</p>
        `,
        finalAnswerHtml: 'Nồng độ ban đầu của <code>NaOH</code> trong dung dịch <code>A</code> là <code>0.072 M</code>.',
        answerCalcHtml: '<code>V<sub>HCl(riêng NaOH)</sub> = V₁ − V₂ = 30.0 − 12.0 = 18.0 mL</code> ⇒ <code>n(NaOH) = 18.0 × 0.100 = 1.80 mmol</code> ⇒ <code>[NaOH] = 1.80 mmol ÷ 25.0 mL = 0.072 M</code>.',
        answerVerifyHtml: 'Kiểm chứng tổng axit cả hai nấc: <code>[Na₂CO₃] = (12.0 × 0.100) ÷ 25.0 = 0.048 M</code> ⇒ tổng số mol <code>H⁺</code> cần để trung hòa <code>25.0 mL A</code> về <code>pH 3.8</code> là <code>25.0 × (0.072 + 2 × 0.048) = 4.20 mmol</code>, đúng bằng <code>(30.0 + 12.0) × 0.100 = 4.20 mmol</code>.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Phân tích các bẫy chuẩn độ Warder 2 chỉ thị trong đề Duyên Hải &amp; IMChO</div>
          <ul>
            <li><b>Bẫy 1 (Nhầm giữa thể tích "nhỏ thêm" <code>V₂</code> và "tổng thể tích đọc từ vạch 0 buret" <code>V<sub>tổng</sub></code>):</b> Ở bài này đề nói rõ phải nhỏ <b>thêm</b> <code>V₂ = 12.0 mL</code> nên <code>V<sub>NaOH</sub> = V₁ − V₂ = 18.0 mL</code>. Nếu thí sinh nhầm <code>12.0</code> là tổng thể tích hoặc áp nhầm công thức <code>2V₁ − V₂ = 60 − 12 = 48 mL</code> (công thức chỉ dành cho trường hợp đề cho <code>V<sub>cuối</sub> = 42.0 mL</code> đọc liền từ vạch 0!) sẽ dẫn tới đáp số sai <code>0.192 M</code>!</li>
            <li><b>Bẫy 2 (Tưởng ở điểm mất màu phenolphtalein <code>pH ≈ 8.3</code> toàn bộ <code>CO₃²⁻</code> đã biến hết thành <code>CO₂</code> hoặc chưa phản ứng):</b> Nếu tưởng tại <code>V₁ = 30.0 mL</code> chỉ mới có riêng <code>NaOH</code> phản ứng sẽ tính sai <code>[NaOH] = 3.00 ÷ 25.0 = 0.120 M</code>; ngược lại nếu tưởng <code>CO₃²⁻</code> đã nhận đủ <code>2 H⁺</code> ngay ở giai đoạn 1 sẽ viết sai <code>n₁ + 2n₂ = 3.00</code> dẫn tới đáp số sai <code>0.024 M</code>!</li>
            <li><b>Bẫy 3 (Chia cho tổng thể tích sau chuẩn độ thay vì thể tích mẫu gốc <code>25.0 mL</code>):</b> Đề hỏi nồng độ ban đầu của <code>NaOH</code> trong dung dịch <code>A</code> nên mẫu số bắt buộc là <code>25.0 mL</code> (nếu chia nhầm cho <code>25 + 30 + 12 = 67 mL</code> sẽ dẫn tới đáp số sai <code>0.027 M</code>).</li>
          </ul>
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
      curriculumRank: 7,
      traditions: ['uk_eu', 'vn', 'intl'],
      topic: 'Chuyên đề 07: Hóa Lập Thể (Danh Pháp E/Z, R/S, Đồng Phân Meso) & Cơ Chế SN1 – SN2 – AE',
      shortTitle: 'Đồng Phân Lập Thể (E/Z, R/S) & Cơ Chế Phản Ứng SN1 – SN2 – AE',
      title: 'Đếm Tổng Số Đồng Phân Lập Thể Tổ Hợp Quang Học (R/S) Và Hình Học (E/Z)',
      exam: 'UKChO & Olympic 30/4',
      stars: 5,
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Trong hóa học lập thể 3 chiều, số đồng phân lập thể của một hợp chất hữu cơ mạch hở không chỉ sinh ra từ các nguyên tử cacbon bất đối <code>C*</code> (lai hóa tứ diện <code>sp³</code> gắn với 4 nhóm thế hoàn toàn khác nhau, sinh đồng phân cấu hình <code>R / S</code>) mà còn sinh ra từ các liên kết đôi <code>C=C</code> cản trở quay tự do (mỗi đầu nối đôi gắn 2 nhóm khác nhau, sinh đồng phân hình học phẳng <code>E / Z</code>). Khi và chỉ khi hai đầu khung phân tử <b>hoàn toàn bất đối xứng về mặt cấu tạo</b>, mọi đơn vị lập thể hoạt động như những công tắc nhị phân độc lập đôi một (<code>2</code> trạng thái mỗi tâm), nhân tổng số đồng phân lên theo quy luật cấp số nhân <code>N = 2ⁿ</code> mà không bị sụt giảm do trùng lặp đồng phân <i>meso</i>.</p>
        <ol>
          <li><b>Mở khóa 1 (Quét tuần tự dọc mạch chính C1 → C7 tìm đủ mọi tâm tứ diện C*):</b> Đánh số chuẩn IUPAC từ đầu gần nhóm <code>–OH</code>: chỉ có <code>C2</code> (<code>–CH(OH)–</code>) và <code>C6</code> (<code>–CH(Cl)–</code>) gắn với 4 nhóm thế đôi một khác nhau, đóng góp <code>n₁ = 2</code> tâm quang học.</li>
          <li><b>Mở khóa 2 (Kiểm tra điều kiện hình học a ≠ b và c ≠ d trên nối đôi C3=C4):</b> Tại <code>C3</code> có <code>–H ≠ –CH(OH)CH₃</code>; tại <code>C4</code> có <code>–H ≠ –CH₂CH(Cl)CH₃</code> ⇒ nối đôi <code>C3=C4</code> là một đơn vị lập thể độc lập thứ ba (<code>n₂ = 1</code>, chọn <code>3E</code> hoặc <code>3Z</code>).</li>
          <li><b>Mở khóa 3 (Kiểm định bất đối xứng toàn khung loại trừ đồng phân meso):</b> Đầu trái mang dị tố Oxy (<code>C2–OH</code>), đầu phải mang dị tố Clo kèm thêm mắt xích <code>–C⁵H₂–</code> (<code>C6–Cl</code>), nên không một cấu hình nào có mặt phẳng hay tâm đối xứng ⇒ <code>N = 2<sup>2 + 1</sup> = 8</code> đồng phân.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Quy tắc 2ⁿ tâm bất đối xứng ★',
          title: 'Xác định đầy đủ các đơn vị lập thể CIP trên mạch cacbon bất đối xứng',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt cấu tạo, Đánh số mạch chính IUPAC &amp; Sàng lọc từng nguyên tử C1..C7):</b></p>
            <ul>
              <li>Viết tường minh công thức cấu tạo đánh số của <i>6-clohept-3-en-2-ol</i> (ưu tiên đánh số từ đầu gần nhóm chức chính <code>–OH</code> hơn nối đôi và halogen): <code>C¹H₃–C²H(OH)–C³H=C⁴H–C⁵H₂–C⁶H(Cl)–C⁷H₃</code>.</li>
              <li>Loại trừ các nguyên tử cacbon không mang tính lập thể: <code>C1 (–CH₃)</code> và <code>C7 (–CH₃)</code> mỗi nguyên tử gắn 3 nguyên tử <code>H</code> giống hệt nhau; <code>C5 (–CH₂–)</code> gắn 2 nguyên tử <code>H</code> giống hệt nhau nên đều không phải tâm bất đối.</li>
              <li>Các vị trí còn lại cần thẩm định nghiêm ngặt theo quy tắc Cahn–Ingold–Prelog (CIP) gồm hai cacbon tứ diện <code>C2, C6</code> và một liên kết đôi <code>C3=C4</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Trên bộ khung 7 cacbon chỉ có 3 vùng ứng viên lập thể là <code>C2</code>, nối đôi <code>C3=C4</code> và <code>C6</code>.</p>

            <p><b>Bước 2 (Kiểm định quy tắc CIP cho từng đơn vị lập thể &amp; Chứng minh không suy biến đối xứng):</b></p>
            <p>Xếp hạng độ ưu tiên CIP theo số hiệu nguyên tử <code>Z</code> tại từng vị trí ứng viên:</p>
            <ul>
              <li><b>Tâm bất đối <code>C2*</code> (lai hóa <code>sp³</code>):</b> Liên kết với 4 nhóm khác hẳn nhau: <code>–OH</code> (hạng 1, <code>Z<sub>O</sub> = 8</code>) &gt; <code>–CH=CH–CH₂CH(Cl)CH₃</code> (hạng 2, <code>C</code> nối với <code>(C,C,H)</code>) &gt; <code>–CH₃</code> (hạng 3, <code>C</code> nối với <code>(H,H,H)</code>) &gt; <code>–H</code> (hạng 4, <code>Z<sub>H</sub> = 1</code>) ⇒ có 2 cấu hình <code>(2R)</code> hoặc <code>(2S)</code>.</li>
              <li><b>Đơn vị lập thể nối đôi <code>C3=C4</code> (lai hóa <code>sp²</code>):</b> Tại <code>C3</code> có <code>–CH(OH)CH₃ &gt; –H</code>; tại <code>C4</code> có <code>–CH₂CH(Cl)CH₃ &gt; –H</code> (thỏa mãn <code>a ≠ b</code> và <code>c ≠ d</code>) ⇒ có 2 cấu hình hình học <code>(3E)</code> hoặc <code>(3Z)</code>.</li>
              <li><b>Tâm bất đối <code>C6*</code> (lai hóa <code>sp³</code>):</b> Liên kết với 4 nhóm khác hẳn nhau: <code>–Cl</code> (hạng 1, <code>Z<sub>Cl</sub> = 17</code>) &gt; <code>–CH₂–CH=CH–CH(OH)CH₃</code> (hạng 2, <code>C</code> nối với <code>(C,H,H)</code>) &gt; <code>–CH₃</code> (hạng 3, <code>C</code> nối với <code>(H,H,H)</code>) &gt; <code>–H</code> (hạng 4) ⇒ có 2 cấu hình <code>(6R)</code> hoặc <code>(6S)</code>.</li>
            </ul>
            <p>Vì hai nửa phân tử hoàn toàn bất đối xứng về mặt cấu tạo hóa học (<code>–OH ≠ –Cl</code> và khoảng cách tới nối đôi lệch nhau một nhóm <code>–CH₂–</code>), phân tử không thể có mặt phẳng đối xứng <code>σ</code> hay tâm đối xứng <code>i</code>, do đó tổng số đồng phân lập thể tuân theo công thức tổ hợp nhị phân độc lập:</p>
            <div class="math-block"><code>n = n<sub>C*</sub> + n<sub>E/Z</sub></code>; &nbsp;&nbsp;&nbsp;&nbsp; <code>N = 2ⁿ</code></div>
            <p>✅ <b>Chốt Bước 2:</b> Phân tử bất đối xứng hai đầu sở hữu <code>n = 2 + 1 = 3</code> đơn vị lập thể độc lập, không có đồng phân <i>meso</i>.</p>

            <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Tính số đồng phân N):</b></p>
            <p>Thay <code>n<sub>C*</sub> = 2</code> và <code>n<sub>E/Z</sub> = 1</code> vào công thức tổng số đơn vị lập thể <code>n</code> và tính lũy thừa cơ số 2:</p>
            <div class="math-block"><code>n</code> = 2 + 1 = 3 (đơn vị lập thể độc lập)<br/><code>N</code> = 2³ = 2 × 2 × 2 = <b>8 đồng phân lập thể</b></div>
            <p>✅ <b>Chốt Bước 3:</b> Hợp chất <i>6-clohept-3-en-2-ol</i> có tối đa <code>8</code> đồng phân lập thể khác nhau.</p>

            <p><b>Bước 4 (Kiểm chứng phân hoạch cặp đối quang / đồng phân không đối quang &amp; Kết luận):</b></p>
            <ul>
              <li><b>Kiểm chứng qua phép phản xạ gương phẳng:</b> Phép lấy ảnh qua gương đảo ngược mọi tâm tứ diện (<code>2R ↔ 2S</code>, <code>6R ↔ 6S</code>) nhưng giữ nguyên cấu hình phẳng của nối đôi (<code>3E → 3E</code>, <code>3Z → 3Z</code>). Vì mọi cấu hình đều quang hoạt (không chồng khít ảnh gương), <code>8</code> đồng phân chia khít thành đúng <code>8 ÷ 2 = 4</code> cặp chất đối quang (<i>enantiomers</i>): 2 cặp thuộc họ <code>(3E)</code> và 2 cặp thuộc họ <code>(3Z)</code>.</li>
              <li><b>Kiểm tra số quan hệ lập thể:</b> Trong <code>C(8, 2) = 28</code> cặp đồng phân đôi một, có <code>4</code> cặp đối quang và <code>28 − 4 = 24</code> cặp đồng phân lập thể không đối quang (<i>diastereomers</i>, khác nhau về nhiệt độ sôi, chiết suất và phổ NMR).</li>
            </ul>
            <p><b>Kết luận:</b> Tổng số đồng phân lập thể của hợp chất <code>X</code> là <code>8</code> đồng phân.</p>
          `
        },
        {
          tab: 'Cách 2: Liệt kê tường minh 4 cặp đối quang',
          title: 'Phương pháp ma trận ký hiệu lập thể IUPAC (2R/2S × 3E/3Z × 6R/6S)',
          bodyHtml: `
            <p><b>Bước 1 (Liệt kê không gian tích Descartes của 3 ký hiệu lập thể IUPAC):</b> Mỗi một đồng phân lập thể của <code>X</code> được định danh duy nhất bởi một véc-tơ 3 thành phần <code>(cấu hình C2, cấu hình nối đôi C3, cấu hình C6)</code> thuộc tập tích Descartes <code>{2R, 2S} × {3E, 3Z} × {6R, 6S}</code>. Chia theo hình học của nối đôi <code>C3=C4</code>, ta xây dựng tường minh cả hai họ đồng phân:</p>
            <div class="math-block">• Họ nối đôi <code>3E</code> (4 chất): &nbsp; <code>[(2R,3E,6R) ↔ (2S,3E,6S)]</code> &nbsp; và &nbsp; <code>[(2R,3E,6S) ↔ (2S,3E,6R)]</code><br/>• Họ nối đôi <code>3Z</code> (4 chất): &nbsp; <code>[(2R,3Z,6R) ↔ (2S,3Z,6S)]</code> &nbsp; và &nbsp; <code>[(2R,3Z,6S) ↔ (2S,3Z,6R)]</code><br/>⇒ Tổng cộng: 4 + 4 = <b>8 đồng phân lập thể</b> (4 cặp đối quang)</div>

            <p><b>Bước 2 (Chứng minh 8 tên gọi IUPAC hoàn toàn không suy biến khi quay phân tử trong không gian 3D):</b> Vì chỉ số vị trí <code>C2</code> (mang <code>–OH</code>) và <code>C6</code> (mang <code>–Cl</code>) cố định bởi quy tắc đánh số nhóm chức của IUPAC không thể hoán vị cho nhau khi lật phân tử <code>180°</code>, nên cặp <code>(2R, 3E, 6S)</code> hoàn toàn khác chất với <code>(2S, 3E, 6R)</code> (chúng là ảnh gương không chồng khít của nhau!).</p>

            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Khi mạch bất đối xứng rõ ràng, công thức <code>2ⁿ</code> ở Cách 1 cho đáp số ngay trong 5 giây. Tuy nhiên trong các đề thi UKChO / VChO khi hai đầu mạch <b>đối xứng hoặc gần đối xứng</b> (ví dụ đổi chất <code>X</code> thành <i>hex-3-en-2,5-điol</i> <code>CH₃–CH(OH)–CH=CH–CH(OH)–CH₃</code>), công thức <code>2³ = 8</code> bị sai ngay lập tức, trong khi <b>Cách 2 (viết tường minh bộ ký hiệu <code>(2R/S, 3E/Z, 5R/S)</code> rồi kiểm tra hoán vị hai đầu)</b> phát hiện ra ngay <code>(2R,3E,5S) ≡ (2S,3E,5R)</code> (<i>meso-E</i>) và <code>(2R,3Z,5S) ≡ (2S,3Z,5R)</code> (<i>meso-Z</i>) để chốt chuẩn xác <code>6</code> đồng phân mà không bao giờ đếm thừa!</p>
          `
        },
        {
          tab: 'Cách 3: Sơ đồ cây phân nhánh cấu hình',
          title: 'Phân tích cây quyết định Cahn–Ingold–Prelog (CIP) và kiểm định tính độc lập nhóm điểm C₁',
          bodyHtml: `
            <p><b>Bước 1 (Kiểm định nghiêm ngặt thứ tự ưu tiên CIP tại từng nút phân nhánh trên mạch hept-3-en):</b> Duyệt dọc mạch chính từ <code>C1</code> đến <code>C7</code> của <code>C¹H₃–C²H(OH)–C³H=C⁴H–C⁵H₂–C⁶H(Cl)–C⁷H₃</code>, ta kiểm tra điều kiện tách nhánh nhị phân tại mọi nguyên tử cacbon lai hóa <code>sp³</code> và <code>sp²</code> theo số hiệu nguyên tử <code>Z</code> của quy tắc Cahn–Ingold–Prelog:</p>
            <ul>
              <li><b>Tầng 1 — Tâm tứ diện <code>C2</code>:</b> Gắn 4 nhóm đôi một khác nhau <code>–OH (Z=8, hạng 1) &gt; –CH=CH–R (C nối đôi tương đương C gắn (C,C,H), hạng 2) &gt; –CH₃ (C gắn (H,H,H), hạng 3) &gt; –H (Z=1, hạng 4)</code> ⇒ phân <code>b₁ = 2</code> nhánh <code>{2R, 2S}</code>.</li>
              <li><b>Tầng 2 — Trục nối đôi phẳng <code>C3=C4</code>:</b> Đầu <code>C3</code> có <code>–CH(OH)CH₃ &gt; –H</code>; đầu <code>C4</code> có <code>–CH₂CH(Cl)CH₃ &gt; –H</code> (hai nhóm trên cùng một đầu đều khác nhau) ⇒ phân <code>b₂ = 2</code> nhánh hình học cứng <code>{3E, 3Z}</code>.</li>
              <li><b>Tầng 3 — Tâm tứ diện <code>C6</code>:</b> Gắn 4 nhóm khác nhau <code>–Cl (Z=17, hạng 1) &gt; –CH₂–CH=CH... (hạng 2) &gt; –CH₃ (hạng 3) &gt; –H (hạng 4)</code> ⇒ phân <code>b₃ = 2</code> nhánh <code>{6R, 6S}</code> (các mắt xích <code>C1, C5, C7</code> có <code>≥ 2H</code> giống nhau nên <code>b = 1</code>).</li>
            </ul>

            <p><b>Bước 2 (Áp dụng quy tắc nhân tổ hợp trên cây quyết định không suy biến đối xứng):</b> Vì hai đầu mạch mang hai nhóm chức hoàn toàn khác bản chất (<code>–OH</code> ở <code>C2</code> so với <code>–Cl</code> kèm mắt xích <code>–CH₂–</code> ở <code>C5–C6</code>), phân tử thuộc nhóm điểm <code>C₁</code> (không có mặt phẳng gương <code>σ</code>, tâm nghịch đảo <code>i</code> hay trục quay-phản xạ <code>Sₙ</code>), nên các tầng phân nhánh hoàn toàn độc lập thống kê:</p>
            <div class="math-block"><code>N<sub>tổng</sub> = b₁ × b₂ × b₃</code> = 2 × 2 × 2 = <b>8 đồng phân lập thể</b> &nbsp; (ứng với 8 lá IUPAC phân biệt, chia thành 4 cặp đối quang)</div>

            <p><b>Bước 3 (Đối chiếu với Cách 1–2 &amp; Khi nào nên ưu tiên Cách 3 trong phòng thi IChO / USNCO / HSGQG):</b> Trong khi Cách 1 áp dụng công thức tổng quát <code>2ⁿ</code> và Cách 2 liệt kê trực diện 8 bộ nhãn <code>(2R/S, 3E/Z, 6R/S)</code>, <b>Cách 3 (Cây quyết định CIP phân tầng)</b> là kỹ thuật không thể thay thế trong các đề thi IChO / HSGQG khi gặp <b>cấu trúc cây phân nhánh phụ thuộc</b> — chẳng hạn hợp chất có nối đôi hoặc tâm giả bất đối nằm giữa hai nhánh thủ tính giống nhau như <code>CH₃CH(Cl)–CH=C(CH(Cl)CH₃)₂</code>: tại nhánh hai gốc 1-cloetyl cùng là <code>(R,R)</code> thì nối đôi <b>mất đồng phân <code>E/Z</code></b> (lá cụt <code>b₂ = 1</code>), còn tại nhánh <code>(R,S)</code> thì nối đôi lại <b>tách thành 2 nhánh <code>E/Z</code></b> (<code>b₂ = 2</code>), lúc đó chỉ có sơ đồ cây phân nhánh mới đếm đúng tổng số lá mà không bao giờ sập bẫy <code>2ⁿ</code>!</p>
          `
        }
      ],
      finalAnswerHtml: 'Hợp chất <code>X</code> có tất cả <code>8 đồng phân lập thể</code> (gồm 4 cặp đối quang).',
      answerCalcHtml: 'Đếm đơn vị lập thể trên mạch bất đối xứng: <code>n<sub>C*</sub> = 2</code> (tại <code>C2, C6</code>) + <code>n<sub>E/Z</sub> = 1</code> (tại <code>C3=C4</code>) ⇒ <code>n = 3</code> ⇒ <code>N = 2³ = 8</code> đồng phân lập thể.',
      answerVerifyHtml: 'Liệt kê tường minh 8 cấu hình IUPAC gồm 4 chất họ <code>3E</code> <code>{(2R,3E,6R), (2S,3E,6S), (2R,3E,6S), (2S,3E,6R)}</code> và 4 chất họ <code>3Z</code> tương ứng: không có hai bộ ký hiệu nào trùng nhau qua phép quay không gian 3D.',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy lập thể thường gặp trong đề UKChO &amp; Olympic 30/4</div>
        <ul>
          <li><b>Bẫy 1 (Quên tính đồng phân hình học <code>E/Z</code> của nối đôi <code>C3=C4</code> nên chỉ tính <code>2² = 4</code>):</b> Thói quen phổ thông chỉ tìm dấu hoa thị <code>C*</code> khiến học sinh bỏ sót nối đôi giữa mạch, dẫn tới đáp số sai thiếu một nửa là <code>4 đồng phân</code>!</li>
          <li><b>Bẫy 2 (Đếm nhầm mắt xích metylen <code>C5 (–CH₂–)</code> là cacbon bất đối):</b> Thấy <code>C5</code> kẹp giữa hai nửa phân tử khác nhau nên đếm nhầm <code>C5</code> là tâm <code>C*</code> thứ ba (quên rằng <code>C5</code> gắn với <b>2 nguyên tử <code>H</code> giống nhau</b>!), dẫn tới đáp số sai <code>2⁴ = 16 đồng phân</code>.</li>
          <li><b>Bẫy 3 (Trừ bừa đồng phân <i>meso</i> khi mạch không đối xứng hoặc tưởng gương biến <code>E</code> thành <code>Z</code>):</b> Một số bạn thấy có 2 tâm <code>C*</code> liền áp máy móc công thức axit tartaric trừ đi 1 hoặc 2 chất <i>meso</i> dẫn tới đáp số sai <code>6</code> hoặc <code>7</code>; hãy nhớ đồng phân <i>meso</i> chỉ có thể xuất hiện khi hai đầu phân tử có công thức cấu tạo giống hệt nhau!</li>
        </ul>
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
          <p><b>Giải nghĩa bản chất từ gốc:</b> Trong dung môi phân cực không cho proton (<i>polar aprotic</i>) như <code>DMSO</code>, anion xianua <code>CN⁻</code> không bị vỏ hiđrat hóa bọc kín nên là một tác nhân nucleophin "trần" cực mạnh, tấn công thẳng từ góc <code>180°</code> phía sau liên kết <code>C–Br</code> vào thùy lớn của obitan phản liên kết <code>σ*(C–Br)</code> (cơ chế lưỡng phân tử một giai đoạn <b>S<sub>N</sub>2</b>). Quá trình này lật ngược 3 nhóm thế còn lại qua trạng thái chuyển tiếp 5 phối trí phẳng giống chiếc ô bật ngược trong bão (<b>nghịch đảo Walden</b>). Tuy nhiên, một bẫy lập thể tinh vi mà thí sinh Olympiad luôn phải kiểm tra là: <i>nghịch đảo không gian vật lý</i> chỉ đồng nghĩa với <i>đổi nhãn <code>(R) → (S)</code></i> khi nhóm thế mới vào (<code>–CN</code>) có <b>cùng thứ hạng ưu tiên CIP</b> với nhóm đi ra (<code>–Br</code>); sau đó mới bóc tách rạch ròi giữa <b>phần trăm racemic hóa (<code>8.0%</code>)</b> và <b>phần trăm đồng phân đối lập (<code>4.0%</code>)</b>!</p>
          <ol>
            <li><b>Mở khóa 1 (Kiểm định thứ hạng CIP của nhóm nitril –C≡N so với nhóm etyl –CH₂CH₃):</b> Nguyên tử <code>C</code> của <code>–C≡N</code> quy đổi thành liên kết với ba nguyên tử Nitơ <code>(N, N, N)</code> có <code>Z<sub>N</sub> = 7</code>, thắng nguyên tử <code>C</code> của <code>–CH₂CH₃</code> liên kết với <code>(C, H, H)</code> có <code>Z<sub>C</sub> = 6</code> ⇒ <code>–CN</code> vẫn đứng hạng <code>#1</code> giống <code>–Br</code>, khẳng định 100% con đường S<sub>N</sub>2 cho đồng phân <code>(S)</code>.</li>
            <li><b>Mở khóa 2 (Phân bổ số mol hai kênh thành phần trăm thực tế %(S) và %(R)):</b> Kênh S<sub>N</sub>2 đóng góp <code>92.0% (S)</code>; kênh racemic hóa <code>8.0%</code> chia đôi đều thành <code>4.0% (S)</code> và <code>4.0% (R)</code> ⇒ Trong lọ sản phẩm có <code>96.0% (S)</code> và <code>4.0% (R)</code>!</li>
            <li><b>Mở khóa 3 (Tính độ dư đối quang ee và góc quay cực quan sát [α]):</b> Hai phần <code>4.0% (S)</code> và <code>4.0% (R)</code> tự triệt tiêu góc quay cực của nhau, để lại độ dư đối quang ròng <code>ee = 96.0% − 4.0% = 92.0%</code> nhân với <code>+25.0°</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm định quy tắc xếp hạng CIP trước – sau thế &amp; Mô hình hai kênh phản ứng):</b></p>
          <ul>
            <li>Chất đầu: <code>100% (R)-2-bromobutan</code> (<code>CH₃–C*H(Br)–CH₂CH₃</code>), tại tâm <code>C*</code> có thứ hạng CIP: <code>–Br (#1, Z = 35) &gt; –CH₂CH₃ (#2) &gt; –CH₃ (#3) &gt; –H (#4)</code>.</li>
            <li>Sản phẩm: <i>2-metylbutanenitril</i> (<code>CH₃–C*H(CN)–CH₂CH₃</code>). Theo quy tắc nhân bản liên kết bội CIP, cacbon nhóm <code>–C≡N</code> gắn với bộ ba <code>(N, N, N)</code> (<code>Z<sub>N</sub> = 7</code>), ưu tiên cao hơn cacbon nhóm <code>–CH₂CH₃</code> gắn với <code>(C, H, H)</code> (<code>Z<sub>C</sub> = 6</code>). Vậy thứ hạng ưu tiên tại <code>C*</code> của sản phẩm là <code>–CN (#1) &gt; –CH₂CH₃ (#2) &gt; –CH₃ (#3) &gt; –H (#4)</code> (bảo toàn vị trí hạng #1 của nhóm thế), nên sự tấn công phía sau nghịch đảo Walden biến <code>(R)</code> hoàn toàn thành <code>(S)</code>.</li>
            <li>Phân nhánh sản phẩm: <code>f<sub>SN2</sub> = 92.0%</code> cho thuần <code>(S)</code>; <code>f<sub>rac</sub> = 8.0%</code> cho hỗn hợp tiêu triền <code>50% (S) + 50% (R)</code>; góc quay cực riêng chuẩn của <code>(S)</code> tinh khiết là <code>[α]₀ = +25.0°</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Nhóm <code>–CN</code> giữ nguyên hạng CIP <code>#1</code> nên kênh S<sub>N</sub>2 tạo đồng phân <code>(S)</code> có <code>[α]₀ = +25.0°</code>.</p>

          <p><b>Bước 2 (Thiết lập thành phần đối quang thực tế, Độ dư đối quang ee &amp; Định luật quay cực tuyến tính):</b></p>
          <p>Cộng gộp lượng đồng phân <code>(S)</code> và <code>(R)</code> thu được từ cả hai con đường phản ứng song song:</p>
          <div class="math-block"><code>%(S)</code> = <code>f<sub>SN2</sub></code> + ${frac('1', '2')} · <code>f<sub>rac</sub></code>; &nbsp;&nbsp;&nbsp;&nbsp; <code>%(R)</code> = ${frac('1', '2')} · <code>f<sub>rac</sub></code></div>
          <p>Độ tinh khiết quang học (bằng độ dư đối quang — <i>enantiomeric excess</i> <code>ee</code>) của hỗn hợp hai đối quang và góc quay cực riêng của mẫu sản phẩm được xác định bởi hệ thức:</p>
          <div class="math-block"><code>ee</code> = ${frac('%(S) − %(R)', '%(S) + %(R)')} = <code>%(S) − %(R)</code>; &nbsp;&nbsp;&nbsp;&nbsp; <code>[α]<sub>mẫu</sub> = [α]₀(S) × ee</code></div>
          <ul>
            <li>Khi <code>%(S) &gt; %(R)</code>, mẫu sản phẩm làm quay mặt phẳng ánh sáng phân cực cùng dấu dương (<code>+</code>) với đối quang trội <code>(S)</code>.</li>
            <li>Chú ý đại số thú vị: <code>%(S) − %(R) = (f<sub>SN2</sub> + ½ f<sub>rac</sub>) − ½ f<sub>rac</sub> = f<sub>SN2</sub></code> (phần racemic hóa đóng góp <code>0°</code> vào góc quay cực ròng!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Hệ thức định lượng là <code>%(S) = f<sub>SN2</sub> + ½ f<sub>rac</sub></code>, <code>%(R) = ½ f<sub>rac</sub></code> và <code>[α]<sub>mẫu</sub> = [α]₀ × [%(S) − %(R)]</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
          <p>Tính phần trăm mol thực tế của từng đối quang trong hỗn hợp sản phẩm thu được và suy ra độ dư đối quang <code>ee</code> dưới dạng số thập phân:</p>
          <div class="math-block"><code>%(S)</code> = 92.0% + ${frac('8.0%', '2')} = 92.0% + 4.0% = 96.0%; &nbsp;&nbsp; <code>%(R)</code> = ${frac('8.0%', '2')} = 4.0%<br/><code>ee</code> = 96.0% − 4.0% = 92.0% = 0.920</div>
          <p>Thay <code>[α]₀ = +25.0°</code> và <code>ee = 0.920</code> vào công thức góc quay cực riêng của hỗn hợp sản phẩm:</p>
          <div class="math-block"><code>[α]</code> = (+25.0°) × 0.920 = <b>+23.0°</b></div>
          <p>✅ <b>Chốt Bước 3:</b> Góc quay cực riêng của sản phẩm <i>2-metylbutanenitril</i> là <code>[α] = +23.0°</code>.</p>

          <p><b>Bước 4 (Thử lại bằng hai giới hạn cơ chế SN1 / SN2, Kiểm tra tổng phần mol &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra bảo toàn phần mol:</b> <code>%(S) + %(R) = 96.0% + 4.0% = 100.0%</code>. Thử ngược lại từ <code>[α] = +23.0°</code>: <code>ee = (+23.0°) ÷ (+25.0°) = 0.920 = 92.0%</code>, giải hệ <code>S + R = 100%</code> và <code>S − R = 92%</code> trả lại đúng <code>S = 96.0%, R = 4.0%</code> (tức <code>8.0%</code> hỗn hợp tiêu triền <code>4% S + 4% R</code> và <code>92.0% S</code> thuần S<sub>N</sub>2!).</li>
            <li><b>Kiểm tra biên vật lý:</b> Nếu <code>100%</code> đi qua carbocation phẳng tự do S<sub>N</sub>1 lý tưởng (racemic hóa hoàn toàn) thì <code>[α] = 0.0°</code>; nếu <code>100%</code> S<sub>N</sub>2 lý tưởng thì <code>[α] = +25.0°</code>. Giá trị <code>+23.0°</code> nằm sát biên trên <code>+25.0°</code> phản ánh đúng thực nghiệm thế halogenuankyl bậc hai với nucleophin mạnh <code>CN⁻</code> trong <code>DMSO</code>.</li>
          </ul>
          <p><b>Kết luận:</b> Góc quay cực riêng của hỗn hợp sản phẩm là <code>+23.0°</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Áp dụng định lý Pasteur và nguyên lý cộng tính tuyến tính Biot cho dung dịch chứa nhiều chất quang hoạt):</b> Theo định lý đối xứng Pasteur, hai chất đối quang trong cùng dung môi và nhiệt độ luôn có góc quay cực riêng bằng nhau tuyệt đối về độ lớn nhưng ngược dấu nhau: vì <code>[α]₀(S) = +25.0°</code> nên đối quang của nó bắt buộc có <code>[α]₀(R) = −25.0°</code>. Theo định luật Biot, góc quay cực riêng của hỗn hợp hai đồng phân bất kỳ là tổ hợp lồi tuyến tính theo phần mol <code>x<sub>S</sub></code> và <code>x<sub>R</sub></code> của chúng:</p>
          <div class="math-block"><code>[α]<sub>hỗn hợp</sub> = x<sub>S</sub> · [α]₀(S) + x<sub>R</sub> · [α]₀(R)</code></div>

          <p><b>Bước 2 (Thay trực tiếp phần mol x<sub>S</sub> = 0.960 và x<sub>R</sub> = 0.040 vào tổng đại số có dấu):</b> Với <code>x<sub>S</sub> = 0.920 + 0.040 = 0.960</code> và <code>x<sub>R</sub> = 0.040</code>:</p>
          <div class="math-block"><code>[α]<sub>hỗn hợp</sub></code> = 0.960 × (+25.0°) + 0.040 × (−25.0°) = (+24.0°) + (−1.0°) = <b>+23.0°</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Với cặp đối quang <code>(R/S)</code>, công thức <code>x<sub>S</sub>(+25°) + x<sub>R</sub>(−25°) = (x<sub>S</sub> − x<sub>R</sub>)(+25°)</code> chứng minh trực tiếp bản chất của khái niệm <code>ee</code> ở Cách 1. Tuy nhiên trong các bài nâng cao của Cambridge C3L6 / USNCO National khi hỗn hợp sản phẩm là <b>hai đồng phân lập thể không đối quang (<i>diastereomers</i>)</b> — ví dụ <code>(2R,3S)</code> có <code>[α]₁ = +38.0°</code> và <code>(2R,3R)</code> có <code>[α]₂ = −14.0°</code> (độ lớn không bằng nhau!) — khái niệm <code>ee × [α]₀</code> của Cách 1 <b>hoàn toàn vô nghĩa</b>, và chỉ có công thức cộng tính tổng quát <code>∑xᵢ · [α]ᵢ</code> của <b>Cách 2</b> mới giải đúng được bài toán!</p>
        `,
        finalAnswerHtml: 'Góc quay cực riêng của sản phẩm là <code>[α] = +23.0°</code> (hỗn hợp gồm <code>96% (S)</code> và <code>4% (R)</code>).',
        answerCalcHtml: '<code>%(S) = 92.0% + (8.0% ÷ 2) = 96.0%</code>, <code>%(R) = 4.0%</code> ⇒ <code>ee = 96.0% − 4.0% = 92.0% = 0.920</code> ⇒ <code>[α] = (+25.0°) × 0.920 = +23.0°</code>.',
        answerVerifyHtml: 'Kiểm chứng độc lập bằng nguyên lý cộng tính Biot: <code>[α] = 0.960 × (+25.0°) + 0.040 × (−25.0°) = +24.0° − 1.0° = +23.0°</code> (khớp 100% và thỏa mãn <code>0° &lt; +23.0° &lt; +25.0°</code>).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Phân tích các bẫy độ dư đối quang ee &amp; Walden trong đề USNCO &amp; Cambridge C3L6</div>
          <ul>
            <li><b>Bẫy 1 (Nhầm "8% racemic hóa" thành "8% đồng phân đối lập (R)" rồi trừ hai lần):</b> Một số học sinh hiểu sai rằng lọ sản phẩm chứa <code>92% (S)</code> và <code>8% (R)</code>, từ đó tính <code>ee = 92% − 8% = 84%</code> và nhân <code>25.0° × 0.84</code> dẫn tới đáp số sai <code>+21.0°</code>! Ngược lại, nếu bài khác phát biểu <i>"tạo ra 92% (S) và 8% (R)"</i> mà bạn lại lấy <code>ee = 92%</code> thì mới sập bẫy chiều ngược lại — luôn viết rõ hai dòng <code>%(S)</code> và <code>%(R)</code>!</li>
            <li><b>Bẫy 2 (Nhân thẳng <code>96.0% × (+25.0°)</code> mà quên trừ phần quay ngược <code>−1.0°</code> của <code>4.0% (R)</code>):</b> Quên rằng <code>4.0% (R)</code> không phải tạp chất trơ quang học mà nó quay ngược chiều <code>−25.0°</code>, nếu tính <code>0.960 × 25.0°</code> sẽ dẫn tới đáp số sai <code>+24.0°</code>!</li>
            <li><b>Bẫy 3 (Xếp sai hạng CIP của nhóm <code>–C≡N</code> thấp hơn <code>–CH₂CH₃</code> nên tưởng sản phẩm SN2 vẫn giữ nhãn <code>(R)</code>):</b> Nếu quên quy tắc nhân ba nguyên tử ảo <code>(N,N,N)</code> cho nối ba <code>–C≡N</code> mà chỉ nhìn 1 nguyên tử <code>C</code> đơn lẻ sẽ tưởng cấu hình sau nghịch đảo mang nhãn <code>(R)</code> và đổi dấu sai thành <code>−23.0°</code>!</li>
          </ul>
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
          <p><b>Giải nghĩa bản chất từ gốc:</b> Đây chính là bài toán nền tảng từng giúp Emil Fischer mở khóa cấu trúc lập thể của họ đường Cacbohiđrat (Giải Nobel Hóa học 1902)! Trong phân tử đối xứng hai đầu <code>OHC–C²H(OH)–C³H(OH)–C⁴H(OH)–CHO</code>, nguyên tử cacbon trung tâm <code>C3</code> có hành vi lập thể kỳ diệu bậc nhất Hóa hữu cơ: <code>C3</code> gắn với <code>–H</code>, <code>–OH</code> và <b>hai nhánh có cùng công thức cấu tạo <code>–CH(OH)CHO</code></b>! Vì hai nhánh này giống hệt nhau về cấu tạo, tính bất đối hay không bất đối của <code>C3</code> phụ thuộc hoàn toàn vào cấu hình không gian <code>R / S</code> của hai nhánh đó: khi hai nhánh cùng là <code>(R)</code> hoặc cùng là <code>(S)</code> thì <code>C3</code> vô hiệu (nhưng cả phân tử lại quang hoạt!); ngược lại khi một nhánh là <code>(R)</code> và một nhánh là <code>(S)</code> thì <code>C3</code> bật dậy thành <b>tâm giả bất đối (<i>pseudoasymmetric center</i>, ký hiệu chữ thường <code>3r / 3s</code>)</b> sinh ra đúng <b>2 đồng phân <i>meso</i></b> không quang hoạt!</p>
          <ol>
            <li><b>Mở khóa 1 (Trường hợp hai đầu đồng thủ tính — Homochiral <code>(2R,4R)</code> và <code>(2S,4S)</code>):</b> Hai nhánh gắn vào <code>C3</code> giống hệt nhau cả về cấu tạo lẫn cấu hình 3D nên <code>C3</code> không phải tâm lập thể (lật nhóm <code>–OH</code> ở <code>C3</code> chỉ tương đương quay cả phân tử <code>180°</code>), cho <b>2 đồng phân quang hoạt</b> là một cặp đối quang.</li>
            <li><b>Mở khóa 2 (Trường hợp hai đầu dị thủ tính — Heterochiral một đầu <code>R</code>, một đầu <code>S</code>):</b> Đánh số từ đầu <code>(R)</code> thì mọi phân tử dạng này đều viết chuẩn thành <code>(2R, 4S)</code>. Lúc này theo Quy tắc CIP số 5 (nhánh <code>(R)</code> ưu tiên hơn nhánh <code>(S)</code>), <code>C3</code> gắn 4 nhóm phân biệt <code>–OH (#1) &gt; –(R)-CH(OH)CHO (#2) &gt; –(S)-CH(OH)CHO (#3) &gt; –H (#4)</code>, sinh ra <b>2 đồng phân <i>meso</i> riêng biệt</b> là <code>(2R, 3r, 4S)</code> và <code>(2R, 3s, 4S)</code>!</li>
            <li><b>Mở khóa 3 (Kiểm chứng đanh thép bằng phép quay phẳng 180° trên công thức chiếu Fischer):</b> Cả <code>2³ = 8</code> cách đặt nhóm <code>–OH</code> sang Trái/Phải trên trục đứng Fischer đều ghép cặp 2-đối-1 qua phép quay <code>180°</code> trong mặt phẳng giấy, thu gọn về đúng <code>8 ÷ 2 = 4</code> chất!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt cấu tạo đối xứng, Nhận diện tính chất đặc biệt của nút giữa C3 &amp; Quy tắc CIP mở rộng):</b></p>
          <ul>
            <li>Phân tử khảo sát: <code>O=C¹H–C²H(OH)–C³H(OH)–C⁴H(OH)–C⁵H=O</code> có cấu tạo đối xứng gương hoàn toàn qua nguyên tử trung tâm <code>C3</code> (đổi chiều đánh số <code>1→5</code> hay <code>5→1</code> đều cho cùng tên cấu tạo <i>2,3,4-trihiđroxipentanđial</i>).</li>
            <li>Hai tâm <code>C2</code> và <code>C4</code> luôn là tâm bất đối tứ diện thực thụ với thứ tự ưu tiên CIP: <code>–OH (#1) &gt; –CHO (#2, C gắn (O,O,H)) &gt; –C³H(OH)... (#3, C gắn (O,C,H)) &gt; –H (#4)</code>.</li>
            <li>Tại nguyên tử trung tâm <code>C3</code>: gắn với <code>–OH</code>, <code>–H</code> và hai nhóm thế có cùng cấu tạo <code>G₂ = –C²H(OH)CHO</code> và <code>G₄ = –C⁴H(OH)CHO</code>. Theo Quy tắc CIP số 5 (IUPAC 2013), nếu <code>G₂</code> và <code>G₄</code> có cấu hình giống nhau thì chúng đồng nhất; nếu một nhóm cấu hình <code>(R)</code> và một nhóm cấu hình <code>(S)</code> thì nhóm <code>(R)</code> có độ ưu tiên cao hơn nhóm <code>(S)</code>, biến <code>C3</code> thành tâm giả bất đối ký hiệu bằng chữ in thường <code>r / s</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Số đồng phân phải được xét tách riêng theo quan hệ cấu hình <code>(C2, C4)</code> đồng thủ tính hay dị thủ tính.</p>

          <p><b>Bước 2 (Phân tích đầy đủ hai trường hợp cấu hình &amp; Lập biểu thức tổng số đồng phân lập thể):</b></p>
          <p><b>• Trường hợp I — Hai tâm hai bên cùng cấu hình (<code>(2R, 4R)</code> hoặc <code>(2S, 4S)</code>):</b></p>
          <div class="math-block">Nhánh <code>G₂ ≡ G₄</code> &nbsp; ⇒ &nbsp; <code>C3</code> KHÔNG phải tâm lập thể &nbsp; ⇒ &nbsp; Có <b>2 đồng phân quang hoạt</b>: <code>(2R, 4R)</code> và <code>(2S, 4S)</code></div>
          <p>(Cả hai đều không có mặt phẳng đối xứng <code>σ</code> và là cặp chất đối quang <i>enantiomers</i> của nhau).</p>
          <p><b>• Trường hợp II — Hai tâm hai bên trái cấu hình (một đầu <code>R</code>, một đầu <code>S</code>):</b> Vì hai đầu mạch đều là <code>–CHO</code>, phép quay phân tử trong không gian biến <code>(2S, 4R)</code> trùng khít vào <code>(2R, 4S)</code> (theo quy tắc IUPAC ưu tiên đánh số đầu <code>R</code> là <code>C2</code>). Lúc này tại <code>C3</code> có 4 nhóm khác nhau: <code>–OH (#1) &gt; –(R)-CH(OH)CHO (#2) &gt; –(S)-CH(OH)CHO (#3) &gt; –H (#4)</code>:</p>
          <div class="math-block">Nhánh <code>G₂ = (R) ≠ G₄ = (S)</code> &nbsp; ⇒ &nbsp; <code>C3</code> là tâm giả bất đối &nbsp; ⇒ &nbsp; Có <b>2 đồng phân <i>meso</i></b>: <code>(2R, 3r, 4S)</code> và <code>(2R, 3s, 4S)</code></div>
          <ul>
            <li>Cả <code>(2R, 3r, 4S)</code> (ba nhóm <code>–OH</code> cùng phía trên hình chiếu Fischer) và <code>(2R, 3s, 4S)</code> (nhóm <code>–OH</code> ở <code>C3</code> ngược phía với hai nhóm <code>–OH</code> ở <code>C2, C4</code>) đều có mặt phẳng đối xứng <code>σ</code> đi qua liên kết <code>H–C3–OH</code> nên đều không quang hoạt (<i>achiral meso</i>), và chúng là đồng phân <i>diastereomers</i> của nhau!</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Không gian đồng phân gồm <code>N<sub>quang hoạt</sub> = 2</code> và <code>N<sub>meso</sub> = 2</code>.</p>

          <p><b>Bước 3 (Cộng gộp số lượng từng phân lớp lập thể &amp; Tổng hợp kết quả):</b></p>
          <p>Cộng số đồng phân từ Trường hợp I và Trường hợp II (hai tập hợp rời nhau hoàn toàn vì khác tính quang hoạt và khác cấu hình <code>C2, C4</code>):</p>
          <div class="math-block"><code>N<sub>tổng</sub> = N<sub>quang hoạt</sub> + N<sub>meso</sub></code> = 2 + 2 = <b>4 đồng phân lập thể</b></div>
          <p>✅ <b>Chốt Bước 3:</b> Hợp chất <code>OHC–CH(OH)–CH(OH)–CH(OH)–CHO</code> có chính xác <code>4</code> đồng phân lập thể thực tế.</p>

          <p><b>Bước 4 (Thử lại vét cạn cả 8 tổ hợp chiếu Fischer bằng phép quay phẳng 180° &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm chứng vét cạn 100% trên công thức chiếu Fischer thẳng đứng</b> (hai đầu <code>–CHO</code> ở đỉnh trên và đáy dưới; ký hiệu <code>P</code> = nhóm <code>–OH</code> bên Phải, <code>T</code> = nhóm <code>–OH</code> bên Trái tại <code>(C2, C3, C4)</code>): có <code>2³ = 8</code> chuỗi <code>(a, b, c) ∈ {P, T}³</code>. Phép quay cứng <code>180°</code> trong mặt phẳng tờ giấy (phép biến đổi hợp lệ bảo toàn cấu hình 3D trên hình chiếu Fischer!) đảo đầu trên ↔ dưới đồng thời đổi <code>P ↔ T</code>, tức biến <code>(a, b, c)</code> thành <code>(c̄, b̄, ā)</code>:
              1) <code>(P, P, P) ≡ (T, T, T)</code> → chất số 1: <code>meso-(2R, 3r, 4S)</code>;
              2) <code>(P, T, P) ≡ (T, P, T)</code> → chất số 2: <code>meso-(2R, 3s, 4S)</code>;
              3) <code>(P, P, T) ≡ (P, T, T)</code> → chất số 3: quang hoạt <code>(2R, 4R)</code>;
              4) <code>(T, T, P) ≡ (T, P, P)</code> → chất số 4: quang hoạt <code>(2S, 4S)</code>.</li>
            <li>Cả <code>8</code> hình vẽ Fischer gom vừa khít thành <code>4</code> cặp trùng nhau đôi một, chứng minh không thể thiếu và cũng không thể thừa bất kỳ đồng phân nào!</li>
          </ul>
          <p><b>Kết luận:</b> Tổng số đồng phân lập thể thực sự tồn tại là <code>4</code> đồng phân.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Áp dụng định lý tổ hợp tổng quát cho mạch thẳng đối xứng hai đầu chứa n tâm tứ diện):</b> Trong lý thuyết đồ thị hóa lập thể (Pólya enumeration cho nhóm đối xứng <code>C₂</code> đảo hai đầu mạch), một phân tử mạch không nhánh đối xứng hai đầu chứa một số <b>lẻ</b> <code>n</code> trung tâm tứ diện dọc trục chính (<code>n = 2k + 1</code>, không có nối đôi <code>E/Z</code>) luôn có các công thức đóng cho số đồng phân quang hoạt <code>N<sub>qh</sub></code> và số đồng phân <i>meso</i> <code>N<sub>meso</sub></code>:</p>
          <div class="math-block"><code>N<sub>quang hoạt</sub> = 2<sup>n − 2</sup></code>; &nbsp;&nbsp;&nbsp; <code>N<sub>meso</sub> = 2<sup>(n − 1) / 2</sup></code>; &nbsp;&nbsp;&nbsp; <code>N<sub>tổng</sub> = 2<sup>n − 2</sup> + 2<sup>(n − 1) / 2</sup></code></div>

          <p><b>Bước 2 (Thay n = 3 trung tâm tứ diện C2, C3, C4 vào công thức tổng quát):</b> Với <code>n = 3</code> (số lẻ, <code>k = 1</code>):</p>
          <div class="math-block"><code>N<sub>quang hoạt</sub></code> = 2<sup>3 − 2</sup> = 2¹ = 2; &nbsp;&nbsp; <code>N<sub>meso</sub></code> = 2<sup>(3 − 1) / 2</sup> = 2¹ = 2 &nbsp; ⇒ &nbsp; <code>N<sub>tổng</sub></code> = 2 + 2 = <b>4 đồng phân</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Lưu ý với <code>n = 3</code> thì <code>2<sup>3−2</sup> + 2<sup>(3−1)/2</sup> = 2 + 2 = 4</code> (tình cờ bằng <code>2<sup>n−1</sup></code> chỉ riêng tại <code>n = 3</code>; sang <code>n = 5</code> như các anđoheptitol đối xứng <code>HOCH₂–(CHOH)₅–CH₂OH</code> thì <code>N<sub>qh</sub> = 2³ = 8</code> và <code>N<sub>meso</sub> = 2² = 4 ⇒ N<sub>tổng</sub> = 12 ≠ 16</code>!). Công thức Pólya ở <b>Cách 2</b> (cùng cặp công thức cho <b><code>n</code> chẵn</b> như axit tartaric <code>n = 2</code>: <code>N<sub>qh</sub> = 2<sup>n−1</sup> = 2</code>, <code>N<sub>meso</sub> = 2<sup>n/2 − 1</sup> = 1 ⇒ N<sub>tổng</sub> = 3</code>; glucaric/alđitol 6C <code>n = 4</code>: <code>2³ + 2¹ = 10</code>) giúp thí sinh UKChO / VChO kiểm tra đáp án của mọi chuỗi polyancol đối xứng dài bất kỳ chỉ trong 5 giây!</p>
        `,
        finalAnswerHtml: 'Có đúng <code>4 đồng phân lập thể</code> (gồm 1 cặp đối quang và 2 đồng phân <i>meso</i>).',
        answerCalcHtml: 'Trường hợp <code>(C2, C4)</code> cùng cấu hình cho <code>2</code> chất quang hoạt <code>{(2R,4R), (2S,4S)}</code>; trường hợp <code>(C2, C4)</code> ngược cấu hình làm <code>C3</code> thành tâm giả bất đối cho <code>2</code> chất <i>meso</i> <code>{(2R,3r,4S), (2R,3s,4S)}</code> ⇒ <code>N = 2 + 2 = 4</code>.',
        answerVerifyHtml: 'Kiểm chứng vét cạn trên hình chiếu Fischer: cả <code>2³ = 8</code> tổ hợp Trái/Phải của 3 nhóm <code>–OH</code> ghép thành đúng <code>4</code> cặp trùng khít qua phép quay phẳng <code>180°</code> <code>(a,b,c) ≡ (c̄,b̄,ā)</code>, khớp công thức Pólya <code>2<sup>3−2</sup> + 2<sup>(3−1)/2</sup> = 4</code>.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Phân tích các bẫy tâm giả bất đối &amp; meso trong đề UKChO &amp; VChO</div>
          <ul>
            <li><b>Bẫy 1 (Quên tính đối xứng hai đầu <code>–CHO</code> nên áp thẳng công thức bất đối xứng <code>2³ = 8</code>):</b> Không nhận ra hai đầu mạch giống hệt nhau nên đếm mỗi phân tử thực tế thành 2 lần (do chưa khử phép quay <code>180°</code>), dẫn tới đáp số sai gấp đôi là <code>8 đồng phân</code>!</li>
            <li><b>Bẫy 2 (Tưởng <code>C3</code> luôn gắn với hai nhánh giống nhau nên vô hiệu trong mọi trường hợp — đếm ra <code>3 đồng phân</code> như axit tartaric!):</b> Học sinh thấy <code>C3</code> gắn hai nhóm <code>–CH(OH)CHO</code> liền vội bỏ luôn <code>C3</code> và quy bài toán về 2 tâm <code>(C2, C4)</code> giống axit tartaric (<code>RR, SS, RS</code>), quên mất khi một nhánh là <code>R</code> và một nhánh là <code>S</code> thì <code>C3</code> tạo <b>2 chất <i>meso</i> khác nhau</b> (<i>ribo-meso</i> và <i>xylo-meso</i>), dẫn tới đáp số sai kinh điển <code>3 đồng phân</code>!</li>
            <li><b>Bẫy 3 (Tưởng chất <code>(2R, 3r, 4S)</code> và <code>(2R, 3s, 4S)</code> là một cặp đối quang quang hoạt của nhau):</b> Nhãn <code>3r</code> và <code>3s</code> là <b>bất biến qua gương phẳng</b> (phản xạ gương biến nhánh <code>2R → 2S</code> và <code>4S → 4R</code>, khiến chính <code>(2R, 3r, 4S)</code> trùng khít ảnh gương của chính nó!), nên cả hai đều là chất <i>meso</i> không làm quay ánh sáng phân cực!</li>
          </ul>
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
          <p><b>Giải nghĩa bản chất từ gốc:</b> Nếu chỉ áp dụng máy móc quy tắc Markovnikov sơ cấp ("H cộng vào cacbon nhiều H hơn, Cl cộng vào cacbon ít H hơn của nối đôi"), học sinh sẽ kết luận sản phẩm chính phải là <i>2-clo-3-metylbutan</i> — trái ngược hoàn toàn với thực nghiệm phòng lab! Nguyên nhân sâu xa nằm ở bản chất cơ chế <b>A<sub>E</sub> qua chất trung gian carbocation tự do có obitan <code>2p</code> trống</b>: carbocation bậc hai vừa sinh ra <code>(CH₃)₂CH–C⁺H–CH₃</code> đứng ngay sát nguyên tử <code>C3</code> bậc ba mang nguyên tử <code>H</code>. Lực hút siêu liên hợp cực mạnh của <code>8</code> liên kết <code>C–H</code> kề bên ở carbocation bậc ba <code>(CH₃)₂C⁺–CH₂CH₃</code> (bền hơn bậc hai khoảng <code>55–65 kJ/mol</code>) kéo nguyên tử <code>H</code> cùng cặp electron liên kết (<code>H:⁻</code>) nhảy sang <code>C2</code> với tốc độ nhanh gấp <code>3.00</code> lần tốc độ va chạm với anion <code>Cl⁻</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Định lý phân nhánh động học song song từ chung một chất trung gian I₂⁺):</b> Khi hai hướng bất thuận nghịch cùng xuất phát từ một nút trung gian <code>I₂⁺</code> với tỉ số tốc độ không đổi <code>v<sub>shift</sub> ÷ v<sub>trực tiếp</sub> = 3.00</code>, tỉ số số mol hai sản phẩm tích lũy cuối phản ứng bằng đúng <code>3.00 : 1.00</code>.</li>
            <li><b>Mở khóa 2 (Bảo toàn số mol bộ khung C₅ từ phản ứng hoàn toàn 1 : 1):</b> Toàn bộ <code>0.400 mol</code> anken cộng hoàn toàn với <code>0.400 mol HCl</code> cho tổng hai đồng phân monoclo bằng đúng <code>0.400 mol</code> ⇒ sản phẩm chuyển vị chiếm <code>3 ÷ (3 + 1) = 0.750</code> tổng số mol (<code>0.300 mol</code>).</li>
            <li><b>Mở khóa 3 (Tính chính xác khối lượng mol C₅H₁₁Cl có lẻ 0.5 của Clo):</b> <code>M(C₅H₁₁Cl) = 5(12.0) + 11(1.0) + 35.5 = 106.5 g/mol</code>, nhân với <code>0.300 mol</code> ra chính xác đến phần trăm gam.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Viết sơ đồ phân nhánh cơ chế AE &amp; Tính khối lượng mol sản phẩm):</b></p>
          <ul>
            <li>Lượng chất đầu: <code>n₀(3-metylbut-1-en, C₅H₁₀) = 0.400 mol</code> và <code>n₀(HCl) = 0.400 mol</code> phản ứng vừa đủ hoàn toàn (tỉ lệ hợp thức <code>1 : 1</code>), do đó tổng số mol hai sản phẩm cộng đồng phân <code>C₅H₁₁Cl</code> là <code>n<sub>tổng</sub> = 0.400 mol</code>.</li>
            <li>Hai sản phẩm cạnh tranh từ trung gian carbocation bậc hai <code>I₂⁺ = (CH₃)₂CH–C⁺H–CH₃</code>: sản phẩm không chuyển vị <code>P₁</code> (<i>2-clo-3-metylbutan</i>, <code>(CH₃)₂CH–CHCl–CH₃</code>) và sản phẩm chuyển vị <code>1,2-H⁻</code> <code>P₂</code> (<i>2-clo-2-metylbutan</i>, <code>(CH₃)₂CCl–CH₂CH₃</code>).</li>
            <li>Cả <code>P₁</code> và <code>P₂</code> đều có cùng công thức phân tử <code>C₅H₁₁Cl</code> với khối lượng mol: <code>M(C₅H₁₁Cl) = 5 × 12.0 + 11 × 1.0 + 35.5 = 60.0 + 11.0 + 35.5 = 106.5 g/mol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Tổng số mol hai đồng phân <code>C₅H₁₁Cl</code> (<code>M = 106.5 g/mol</code>) bằng <code>n<sub>P₁</sub> + n<sub>P₂</sub> = 0.400 mol</code>.</p>

          <p><b>Bước 2 (Áp dụng nguyên lý kiểm soát động học song song &amp; Lập hệ thức chia tỉ lệ số mol):</b></p>
          <p>Tại mọi thời điểm phản ứng, cả hai con đường tạo <code>P₂</code> (qua bước quyết định tốc độ chuyển vị <code>1,2-H⁻</code> rồi bắt nhanh <code>Cl⁻</code>) và tạo <code>P₁</code> (bắt trực tiếp <code>Cl⁻</code>) đều chia sẻ chung nồng độ tức thời của carbocation bậc hai <code>[I₂⁺]</code> với tỉ số tốc độ không đổi theo giả thiết:</p>
          <div class="math-block">${frac('dn(P₂) / dt', 'dn(P₁) / dt')} = ${frac('v<sub>shift</sub>', 'v<sub>trực tiếp</sub>')} = 3.00 &nbsp; ⇒ &nbsp; ${frac('n(P₂)', 'n(P₁)')} = ${frac('3.00', '1.00')}</div>
          <p>Kết hợp phương trình bảo toàn số mol khung cacbon <code>n(P₁) + n(P₂) = n₀ = 0.400 mol</code>, ta giải được số mol và khối lượng sản phẩm chuyển vị <code>P₂</code> (<i>2-clo-2-metylbutan</i>):</p>
          <div class="math-block"><code>n(P₂)</code> = <code>n₀</code> × ${frac('3.00', '3.00 + 1.00')}; &nbsp;&nbsp;&nbsp;&nbsp; <code>m(P₂) = n(P₂) × M(C₅H₁₁Cl)</code></div>
          <ul>
            <li>Tỉ số <code>3.00 ÷ (3.00 + 1.00) = 3/4 = 75.0%</code> là hiệu suất chọn lọc lập thể – vùng (<i>regioselectivity</i>) nghiêng về sản phẩm chuyển vị bậc ba.</li>
            <li><code>1.00 ÷ 4.00 = 25.0%</code> còn lại thuộc về sản phẩm cộng Markovnikov thông thường bậc hai <code>P₁</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Số mol sản phẩm chuyển vị <i>2-clo-2-metylbutan</i> chiếm đúng <code>3/4</code> tổng lượng anken ban đầu.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
          <p>Tính số mol sản phẩm chuyển vị <code>n(2-clo-2-metylbutan)</code>:</p>
          <div class="math-block"><code>n(2-clo-2-metylbutan)</code> = 0.400 mol × ${frac('3.00', '4.00')} = 0.400 × 0.750 = 0.300 mol</div>
          <p>Nhân với khối lượng mol phân tử <code>M = 106.5 g/mol</code> để tìm khối lượng <code>m</code> thu được:</p>
          <div class="math-block"><code>m(2-clo-2-metylbutan)</code> = 0.300 mol × 106.5 g/mol = <b>31.95 g</b></div>
          <p>✅ <b>Chốt Bước 3:</b> Khối lượng sản phẩm chuyển vị <i>2-clo-2-metylbutan</i> thu được là <code>31.95 g</code>.</p>

          <p><b>Bước 4 (Thử lại bằng định luật bảo toàn khối lượng toàn phản ứng, Kiểm tra tính bền carbocation &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra bảo toàn khối lượng giữa chất đầu và hỗn hợp sản phẩm:</b> Sản phẩm phụ không chuyển vị <i>2-clo-3-metylbutan</i> có số mol <code>0.400 − 0.300 = 0.100 mol</code> và khối lượng <code>0.100 × 106.5 = 10.65 g</code>. Tổng khối lượng hai sản phẩm là <code>31.95 + 10.65 = 42.60 g</code>; đối chiếu tổng khối lượng chất đầu đem phản ứng: <code>m(C₅H₁₀) + m(HCl) = 0.400 × 70.0 + 0.400 × 36.5 = 28.00 + 14.60 = 42.60 g</code> (trùng khớp tuyệt đối <code>100%</code>!).</li>
            <li><b>Kiểm tra cơ sở hóa lý hữu cơ:</b> Chuyển vị <code>1,2-H⁻</code> ưu tiên áp đảo so với chuyển vị <code>1,2-CH₃⁻</code> vì chỉ có sự dịch chuyển của nguyên tử <code>H</code> ở <code>C3</code> mới biến carbocation bậc hai thành carbocation bậc ba <code>(CH₃)₂C⁺–CH₂CH₃</code> bền nhất!</li>
          </ul>
          <p><b>Kết luận:</b> Khối lượng <i>2-clo-2-metylbutan</i> thu được sau phản ứng là <code>31.95 g</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Áp dụng định luật bảo toàn khối lượng tính tổng khối lượng hỗn hợp đồng phân trước):</b> Vì phản ứng cộng <code>C₅H₁₀ + HCl ⟶ C₅H₁₁Cl</code> có hiệu suất nguyên tử <code>100%</code> (không tách loại sản phẩm phụ nào) và hai chất đầu phản ứng vừa khít hết với nhau, tổng khối lượng hỗn hợp sản phẩm thu được đúng bằng tổng khối lượng anken (<code>M = 70.0 g/mol</code>) và hiđro clorua (<code>M = 36.5 g/mol</code>) nạp vào bình:</p>
          <div class="math-block"><code>m<sub>tổng sản phẩm</sub> = m(C₅H₁₀) + m(HCl)</code> = 0.400 × 70.0 + 0.400 × 36.5 = 28.00 g + 14.60 g = 42.60 g</div>

          <p><b>Bước 2 (Sử dụng bất biến đồng phân — phần trăm khối lượng bằng đúng phần trăm số mol):</b> Hai sản phẩm <i>2-clo-2-metylbutan</i> và <i>2-clo-3-metylbutan</i> là <b>hai đồng phân cấu tạo của nhau</b> (cùng phân tử khối <code>M</code>), nên tỉ lệ khối lượng giữa chúng bằng chính xác tỉ lệ số mol <code>3.00 : 1.00</code>:</p>
          <div class="math-block"><code>m(2-clo-2-metylbutan)</code> = ${frac('3.00', '3.00 + 1.00')} × <code>m<sub>tổng sản phẩm</sub></code> = 0.750 × 42.60 g = <b>31.95 g</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Bất biến <i>"trong một hỗn hợp các chất đồng phân, phần trăm khối lượng của mỗi chất bằng đúng phần trăm số mol của nó"</i> ở <b>Cách 2</b> là mẹo tính toán cực kỳ sắc bén trong các bài tổng hợp hữu cơ nhiều đồng phân của đề thi VChO / IChO Preparatory (ví dụ hỗn hợp 4 đồng phân monoclo hóa ankan hoặc hỗn hợp đồng phân <i>ortho / meta / para</i> khi nitro hóa vòng thơm): nếu đề cho thẳng khối lượng chất đầu (ví dụ <code>28.00 g</code> anken), Cách 2 cho kết quả trực tiếp chỉ bằng một phép nhân tỉ lệ mà không cần tách số mol từng nhánh!</p>
        `,
        finalAnswerHtml: 'Khối lượng sản phẩm chuyển vị <i>2-clo-2-metylbutan</i> là <code>31.95 g</code>.',
        answerCalcHtml: '<code>n(2-clo-2-metylbutan) = 0.400 × [3.00 ÷ (3.00 + 1.00)] = 0.300 mol</code>; <code>M(C₅H₁₁Cl) = 5(12.0) + 11(1.0) + 35.5 = 106.5 g/mol ⇒ m = 0.300 × 106.5 = 31.95 g</code>.',
        answerVerifyHtml: 'Kiểm chứng qua bảo toàn khối lượng tổng: <code>m<sub>tổng</sub> = 0.400 × (70.0 + 36.5) = 42.60 g</code>; trừ đi sản phẩm không chuyển vị <code>0.100 × 106.5 = 10.65 g</code> còn lại đúng <code>42.60 − 10.65 = 31.95 g</code>.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Phân tích các bẫy chuyển vị carbocation &amp; tỉ số động học trong đề VChO &amp; IChO</div>
          <ul>
            <li><b>Bẫy 1 (Chia nhầm cho <code>3.00</code> thay vì tổng số phần <code>3.00 + 1.00 = 4.00</code>):</b> Khi tỉ số tốc độ là <code>3 : 1</code>, phần mol sản phẩm chính là <code>3/(3 + 1) = 75%</code> chứ không phải <code>1 − 1/3 = 66.7%</code>! Nếu nhân nhầm <code>(2/3) × 42.60</code> sẽ dẫn tới đáp số sai <code>28.40 g</code>!</li>
            <li><b>Bẫy 2 (Cộng sai số nguyên tử Hiđro trong dẫn xuất monoclo ankan thành <code>C₅H₁₀Cl</code> hoặc lấy <code>Cl = 35</code>):</b> Ankan 5C là <code>C₅H₁₂</code>, thế 1 nguyên tử <code>H</code> bằng <code>Cl</code> phải là <code>C₅H₁₁Cl</code> (<code>M = 106.5</code>). Nếu tính nhầm <code>C₅H₁₀Cl</code> (<code>M = 105.5</code>) sẽ ra sai <code>31.65 g</code>; lấy <code>Cl = 35</code> sẽ ra sai <code>31.80 g</code>!</li>
            <li><b>Bẫy 3 (Khái quát sai rằng mọi phản ứng cộng vào <i>3-metylbut-1-en</i> đều có chuyển vị 1,2-H⁻):</b> Hãy nhớ chuyển vị chỉ xảy ra khi đi qua <b>carbocation tự do</b> (<code>HX</code>, <code>H₂O/H⁺</code>)! Nếu hiđrat hóa bằng <i>oxy thủy ngân hóa – khử</i> (<code>Hg(OAc)₂/H₂O</code> rồi <code>NaBH₄</code>), <i>hiđrobo hóa – oxi hóa</i> (<code>BH₃/THF</code>) hay cộng <code>Br₂/CCl₄</code> qua ion bromoni cầu 3 cạnh, sẽ có <b><code>0%</code> sản phẩm chuyển vị</b>!</li>
          </ul>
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
      curriculumRank: 8,
      traditions: ['asia', 'us', 'intl'],
      topic: 'Chuyên đề 08: Chuẩn Độ Oxi Hóa – Khử Permanganat & Đo Oxy Hòa Tan Winkler (Iot – Thiosunfat)',
      shortTitle: 'Chuẩn Độ KMnO₄ & Đo Oxy Hòa Tan Winkler (Iot – Thiosunfat)',
      title: 'Xác Định Hàm Lượng Oxy Hòa Tan (DO) Trong Nước Hồ Bằng Phương Pháp Winkler',
      exam: 'IJSO Quốc Tế & ANCQ Senior (Hoàng Gia Úc)',
      stars: 5,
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
        <p><b>Giải nghĩa bản chất từ gốc:</b> Trong hóa học môi trường và thực hành Olympiad quốc tế (IJSO / IChO), không thể chuẩn độ trực tiếp oxy hòa tan <code>O₂(aq)</code> ngoài hiện trường vì <code>O₂</code> phản ứng oxi hóa – khử rất chậm ở nhiệt độ thường và nồng độ sẽ bị xáo trộn ngay khi mở nắp bình tiếp xúc với khí quyển! Quy trình 3 giai đoạn của Lajos Winkler (1888) là một kiệt tác bắc cầu định lượng: dùng kết tủa trắng <code>Mn(OH)₂</code> trong kiềm "bắt giữ" tức thì mọi phân tử <code>O₂</code> thành kết tủa nâu <code>MnO(OH)₂</code> không bay hơi, sau đó hòa tan bằng axit khi có mặt <code>I⁻</code> dư để chuyển toàn bộ khả năng oxi hóa sang lượng <code>I₂</code> tương đương, rồi chuẩn độ siêu nhạy bằng <code>Na₂S₂O₃</code> với hồ tinh bột. Đáng chú ý nhất là hiệu ứng <b>khuếch đại độ nhạy gấp 4 lần</b>: cứ <code>1 mol O₂</code> ban đầu tiêu tốn tới <code>4 mol Na₂S₂O₃</code> trên buret!</p>
        <ol>
          <li><b>Mở khóa 1 (Khử các chất trung gian nối tiếp để tìm hệ số bắc cầu 1 : 4):</b> Ghép hệ số 3 phương trình nối tiếp: <code>1 mol O₂</code> sinh ra <code>2 mol MnO(OH)₂</code> → giải phóng <code>2 mol I₂</code> → phản ứng vừa khít với <code>2 × 2 = 4 mol Na₂S₂O₃</code> ⇒ <code>n(O₂) = ¼ · n(Na₂S₂O₃)</code>.</li>
          <li><b>Mở khóa 2 (Đồng bộ đơn vị mL → L và g → mg theo chuẩn chất lượng nước DO):</b> Chỉ số <code>DO</code> luôn biểu diễn theo <code>mg/L</code> (tương đương <code>ppm</code> trong nước ngọt); đổi <code>V<sub>mẫu</sub> = 100.0 mL = 0.1000 L</code>, <code>V<sub>thio</sub> = 10.50 mL = 0.01050 L</code> và <code>M(O₂) = 32.00 g/mol = 32,000 mg/mol</code>.</li>
          <li><b>Mở khóa 3 (Kiểm tra ngưỡng bão hòa vật lý Henry của nước tự nhiên):</b> Ở <code>20–25 °C, 1 atm</code>, nước hồ tự nhiên cân bằng với không khí chỉ hòa tan khoảng <code>8 – 9 mg/L O₂</code> — bất kỳ kết quả nào vọt lên <code>16.8 mg/L</code> hay <code>33.6 mg/L</code> đều tố cáo ngay lỗi quên chia <code>4</code>!</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Bắc cầu hợp thức 1 : 4 ★',
          title: 'Phương pháp chuẩn nối chuỗi hợp thức 3 phương trình định lượng Winkler',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Đổi đơn vị chuẩn mL → L, g → mg &amp; Tính số mol chất chuẩn Na₂S₂O₃):</b></p>
            <ul>
              <li>Thể tích mẫu nước hồ cố định trong bình Winkler nút nhám: <code>V<sub>mẫu</sub> = 100.0 mL = 0.1000 L</code>; khối lượng mol phân tử oxy: <code>M(O₂) = 2 × 16.00 = 32.00 g/mol = 32,000 mg/mol</code>.</li>
              <li>Thể tích và nồng độ dung dịch chuẩn natri thiosunfat tiêu tốn tại điểm cuối mất màu xanh hồ tinh bột: <code>V(Na₂S₂O₃) = 10.50 mL = 0.01050 L</code> và <code>C(Na₂S₂O₃) = 0.0100 mol/L</code>.</li>
              <li>Số mol <code>Na₂S₂O₃</code> đã tham gia chuẩn độ ở giai đoạn 3: <code>n(Na₂S₂O₃) = 0.01050 L × 0.0100 mol/L = 1.050 × 10⁻⁴ mol</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Mẫu nước <code>V<sub>mẫu</sub> = 0.1000 L</code> tương đương chính xác với <code>n(Na₂S₂O₃) = 1.050 × 10⁻⁴ mol</code>.</p>

            <p><b>Bước 2 (Thiết lập cầu nối hợp thức xuyên 3 giai đoạn &amp; Lập biểu thức DO chữ tường minh):</b></p>
            <p>Vì các thuốc thử <code>MnSO₄, NaOH, KI, H₂SO₄</code> đều được dùng dư nên cả 3 phản ứng nối tiếp đều xảy ra định lượng hoàn toàn <code>100%</code>. Nhân phương trình (2) với <code>2</code> và nhân phương trình (3) với <code>2</code> để khớp khít số mol các chất trung gian <code>MnO(OH)₂</code> và <code>I₂</code>:</p>
            <div class="math-block">(1) &nbsp; <code>1 O₂ + 2Mn(OH)₂</code> ${rxn('')} <code>2MnO(OH)₂↓</code><br/>2×(2) &nbsp; <code>2MnO(OH)₂ + 4I⁻ + 8H⁺</code> ${rxn('')} <code>2Mn²⁺ + 2I₂ + 6H₂O</code><br/>2×(3) &nbsp; <code>2I₂ + 4S₂O₃²⁻</code> ${rxn('')} <code>4I⁻ + 2S₄O₆²⁻</code></div>
            <p>Khử hai chất trung gian <code>2MnO(OH)₂</code> và <code>2I₂</code> qua chuỗi nối tiếp, ta thu được tỉ lệ hợp thức khóa chặt lượng oxy hòa tan với lượng thiosunfat và công thức tính hàm lượng <code>DO (mg/L)</code>:</p>
            <div class="math-block"><code>n(O₂)</code> = ${frac('1', '4')} · <code>n(Na₂S₂O₃)</code>; &nbsp;&nbsp;&nbsp;&nbsp; <code>DO</code> = ${frac('n(O₂) × M(O₂) × 1000', 'V<sub>mẫu</sub>')} (mg/L)</div>
            <ul>
              <li>Hệ số <code>1/4</code> phản ánh việc <code>1</code> phân tử <code>O₂</code> tạo <code>2</code> phân tử <code>I₂</code>, và mỗi phân tử <code>I₂</code> lại cần <code>2</code> ion <code>S₂O₃²⁻</code>.</li>
              <li>Thừa số <code>1000 mg/g</code> chuyển khối lượng oxy từ gam sang miligam theo đúng chuẩn quan trắc nước quốc tế.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Hệ thức chuẩn của phương pháp Winkler là <code>n(O₂) = ¼ · n(Na₂S₂O₃)</code> và <code>DO = [n(O₂) × 32,000] ÷ V<sub>mẫu</sub>(L)</code>.</p>

            <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
            <p>Tính số mol <code>O₂</code> và khối lượng <code>m(O₂)</code> có mặt trong <code>100.0 mL</code> nước hồ:</p>
            <div class="math-block"><code>n(O₂)</code> = ${frac('1.050 × 10⁻⁴ mol', '4')} = 2.625 × 10⁻⁵ mol<br/><code>m(O₂)</code> = (2.625 × 10⁻⁵ mol) × (32.00 g/mol) = 8.400 × 10⁻⁴ g = 0.8400 mg</div>
            <p>Chia khối lượng oxy (<code>mg</code>) cho thể tích mẫu nước hồ (<code>0.1000 L</code>) để thu được nồng độ oxy hòa tan <code>DO</code>:</p>
            <div class="math-block"><code>DO</code> = ${frac('0.8400 mg', '0.1000 L')} = <b>8.40 mg/L</b></div>
            <p>✅ <b>Chốt Bước 3:</b> Hàm lượng oxy hòa tan trong mẫu nước hồ là <code>DO = 8.40 mg/L</code>.</p>

            <p><b>Bước 4 (Thử lại thứ nguyên, Đối chiếu giới hạn bão hòa khí quyển Henry &amp; Kết luận):</b></p>
            <ul>
              <li><b>Kiểm tra thứ nguyên trực tiếp trên một phân thức gộp:</b> <code>[(L × mol·L⁻¹) × (mg·mol⁻¹)] ÷ L = mg/L</code> (khớp hoàn toàn đơn vị yêu cầu).</li>
              <li><b>Kiểm chứng giới hạn thực nghiệm môi trường:</b> Theo định luật Henry ở <code>20–25 °C</code> dưới áp suất khí quyển <code>1 atm</code> (<code>20.95% O₂</code>), độ tan bão hòa của oxy trong nước ngọt sạch là <code>8.26 – 9.09 mg/L</code>. Giá trị <code>DO = 8.40 mg/L</code> nằm ngay tâm vùng nước hồ trong lành giàu oxy tự nhiên, đồng thời thử ngược lại: <code>0.840 mg O₂ → 2.625×10⁻⁵ mol O₂ → 5.25×10⁻⁵ mol I₂ → 1.05×10⁻⁴ mol Na₂S₂O₃</code> ứng đúng <code>10.50 mL</code> dung dịch <code>0.0100 M</code>!</li>
            </ul>
            <p><b>Kết luận:</b> Hàm lượng oxy hòa tan của mẫu nước hồ là <code>DO = 8.40 mg/L</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Bảo toàn electron xuyên trung gian',
          title: 'Phương pháp bảo toàn electron đầu – cuối và đương lượng gam ISO 5813 (E = 8000 mg/đlg)',
          bodyHtml: `
            <p><b>Bước 1 (Chứng minh hai cặp trung gian Mn²⁺/Mn⁴⁺ và I⁻/I₂ có độ biến thiên electron ròng bằng 0):</b> Quan sát trạng thái đầu và trạng thái cuối của toàn bộ quy trình 3 bước trong bình nón: Mangan đi vào ở dạng <code>Mn²⁺</code> (trong <code>MnSO₄</code>), tăng tạm lên <code>Mn⁴⁺</code> rồi cuối bước 2 lại quay về hoàn toàn <code>Mn²⁺</code> (<code>Δn<sub>e</sub>(Mn) = 0</code>); Iot đi vào ở dạng <code>I⁻</code> (trong <code>KI</code>), tăng tạm lên <code>I₂⁰</code> ở bước 2 rồi cuối bước 3 lại bị khử hoàn toàn trở về <code>I⁻</code> (<code>Δn<sub>e</sub>(I) = 0</code>)! Như vậy <code>Mn</code> và <code>I</code> chỉ đóng vai trò "xe trung chuyển electron" từ chất khử cuối cùng <code>S₂O₃²⁻</code> sang chất oxi hóa đầu tiên <code>O₂</code>.</p>

            <p><b>Bước 2 (Cân bằng trực tiếp hai bán phản ứng đầu – cuối và suy ra công thức quan trắc nhanh):</b> Phân tử <code>O₂⁰</code> nhận <code>4e</code> về <code>2O⁻²</code> (trong <code>H₂O</code>, nên khối lượng đương lượng oxy là <code>E<sub>O₂</sub> = 32,000 ÷ 4 = 8000 mg/đlg</code>), còn mỗi ion thiosunfat <code>S₂O₃²⁻</code> (số oxi hóa trung bình của <code>S</code> là <code>+2.0</code>) lên nửa phân tử tetrathionat <code>½ S₄O₆²⁻</code> (số oxi hóa trung bình của <code>S</code> là <code>+2.5</code>) nhường đúng <code>2 × (2.5 − 2.0) = 1e</code>:</p>
            <div class="math-block">4 · <code>n(O₂)</code> = 1 · <code>n(Na₂S₂O₃)</code> &nbsp; ⇒ &nbsp; <code>DO</code> (mg/L) = ${frac('V<sub>thio</sub>(mL) × C<sub>thio</sub>(M) × 8000', 'V<sub>mẫu</sub>(mL)')} = ${frac('10.50 × 0.0100 × 8000', '100.0')} = <b>8.40 mg/L</b></div>

            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cách 1 giúp hiểu rõ vai trò hóa học của từng thuốc thử trong bài thi thực hành. Nhưng trong phòng thi lý thuyết tốc độ cao (IJSO / ANCQ / IChO), <b>Cách 2 (Bảo toàn electron bỏ qua trung gian tuần hoàn)</b> là vũ khí tối thượng cho mọi chuỗi chuẩn độ gián tiếp 3–5 phản ứng nối tiếp (như đo ozon <code>O₃</code>, clo dư <code>ClO⁻</code>, đồng <code>Cu²⁺</code>, cromat <code>Cr₂O₇²⁻</code> bằng iot – thiosunfat): không cần viết hay cân bằng các phương trình trung gian, chỉ cần đếm số electron nhận của chất đầu chia cho <code>1e</code> của <code>Na₂S₂O₃</code> là lập xong tỉ lệ mol chính xác 100% trong 5 giây!</p>
          `
        },
        {
          tab: 'Cách 3: Theo Đương lượng gam (Normality)',
          title: 'Thiết lập công thức định luật đương lượng chuẩn ISO 5813 cho quan trắc môi trường hiện trường',
          bodyHtml: `
            <p><b>Bước 1 (Xác định hệ số đương lượng oxi hóa – khử z và khối lượng đương lượng gam E của O₂ và Na₂S₂O₃):</b> Theo định luật đương lượng trong Hóa phân tích thể tích, trong mọi chuỗi phản ứng định lượng nối tiếp hoàn toàn, số mili-đương lượng gam (<code>mEq</code>) của chất phân tích đầu chuỗi luôn bằng đúng số mili-đương lượng gam của chất chuẩn ở cuối chuỗi: <code>(N · V)<sub>O₂</sub> = (N · V)<sub>thio</sub></code>. Xét riêng số electron trao đổi trên 1 phân tử của hai tác chất đầu – cuối:</p>
            <ul>
              <li>Phân tử oxy hòa tan <code>O₂</code> (<code>M = 32.00 g/mol</code>) bị khử hoàn toàn từ <code>O₂⁰</code> về hai nguyên tử <code>O⁻²</code> nên có hệ số đương lượng <code>z(O₂) = 4 eq/mol</code> ⇒ khối lượng 1 đương lượng gam oxy là <code>E(O₂) = M ÷ z = 32.00 ÷ 4 = 8.00 g/eq = 8000 mg/eq</code>.</li>
              <li>Ion thiosunfat <code>S₂O₃²⁻</code> chuyển thành <code>½ S₄O₆²⁻</code> nhường đúng <code>z(S₂O₃²⁻) = 1 eq/mol</code> ⇒ dung dịch chuẩn <code>Na₂S₂O₃ 0.0100 M</code> có nồng độ đương lượng <code>N<sub>thio</sub> = z · C<sub>M</sub> = 1 × 0.0100 = 0.0100 N (mEq/mL)</code>.</li>
            </ul>

            <p><b>Bước 2 (Thay số vào phương trình đương lượng chuẩn ISO 5813 tính trực tiếp DO theo mg/L):</b> Nhân số mili-đương lượng thiosunfat tiêu tốn <code>N<sub>thio</sub> · V<sub>thio</sub> (mEq)</code> với <code>E(O₂) = 8.00 mg/mEq</code> ra khối lượng oxy (<code>mg</code>) trong bình, rồi chia cho thể tích mẫu <code>V<sub>mẫu</sub> ÷ 1000 (L)</code> (tương đương nhân tử số với <code>8000</code> và giữ <code>V</code> cùng đơn vị <code>mL</code> để tự triệt tiêu):</p>
            <div class="math-block"><code>DO</code> (mg/L) = ${frac('V<sub>thio</sub>(mL) × N<sub>thio</sub>(eq/L) × 8000 (mg/eq)', 'V<sub>mẫu</sub>(mL)')} = ${frac('10.50 mL × 0.0100 eq/L × 8000 mg/eq', '100.0 mL')} = ${frac('840.0', '100.0')} = <b>8.40 mg/L</b></div>

            <p><b>Bước 3 (Đối chiếu với Cách 1–2 &amp; Khi nào nên ưu tiên Cách 3 trong phòng thi IChO / USNCO / HSGQG):</b> Ba phương pháp hoàn toàn nhất quán vì hằng số <code>8000 = 32,000 ÷ 4</code> ở Cách 3 chính là sự nén gọn của tích 3 tỉ lệ hợp thức <code>(1/2) × 1 × (1/2) = 1/4</code> ở Cách 1 và bảo toàn <code>4e</code> ở Cách 2. Trong đề thi Thực hành và Lý thuyết Hóa phân tích IChO / HSGQG, <b>Cách 3 (hệ quy chiếu Đương lượng gam <code>N · V</code>)</b> đặc biệt ưu việt khi bài toán liên kết trực tiếp <b>DO, BOD₅ và COD</b> trên cùng một mẫu nước thải (trong đó cả <code>K₂Cr₂O₇</code> có <code>z = 6</code>, <code>KMnO₄</code> axit có <code>z = 5</code>, <code>KIO₃</code> chuẩn hóa thiosunfat có <code>z = 6</code> đều quy thẳng về cùng một đơn vị chung là <code>mEq/L × 8000 mg O₂/eq</code> mà không bao giờ nhầm hệ số chéo <code>6 : 1</code> hay <code>1 : 4</code>!).</p>
          `
        }
      ],
      finalAnswerHtml: 'Hàm lượng oxy hòa tan của mẫu nước hồ là <code>DO = 8.40 mg/L</code> (đạt chuẩn nước mặt loại A tốt cho thủy sinh).',
      answerCalcHtml: '<code>n(Na₂S₂O₃) = 0.01050 × 0.0100 = 1.050 × 10⁻⁴ mol</code>; tỉ lệ Winkler <code>1 : 4 ⇒ n(O₂) = 2.625 × 10⁻⁵ mol</code> ⇒ <code>DO = (2.625 × 10⁻⁵ × 32,000 mg/mol) ÷ 0.1000 L = 8.40 mg/L</code>.',
      answerVerifyHtml: 'Kiểm chứng độc lập bằng công thức đương lượng ISO 5813: <code>DO = (10.50 × 0.0100 × 8000) ÷ 100.0 = 8.40 mg/L</code>; giá trị nằm đúng dải bão hòa tự nhiên của oxy trong nước ngọt ở <code>20–25 °C</code> (<code>8.2 – 9.1 mg/L</code>).',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực hành Winkler thường gặp trong đề IJSO &amp; IChO</div>
        <ul>
          <li><b>Bẫy 1 (Đánh rơi hệ số <code>2</code> của phản ứng cố định oxy nên lấy tỉ lệ <code>n(O₂) = ½ n(S₂O₃²⁻)</code> thay vì <code>¼</code>):</b> Thấy <code>I₂ + 2S₂O₃²⁻</code> có hệ số <code>2</code> liền chia <code>n(Na₂S₂O₃) ÷ 2</code> mà quên mất <code>1 mol O₂</code> tạo ra tới <b><code>2 mol MnO(OH)₂</code></b> và <b><code>2 mol I₂</code></b>! Sai lầm này làm kết quả bị nhân đôi sai thành <code>16.80 mg/L</code> (vượt gấp đôi độ tan bão hòa vật lý của oxy trong nước hồ!).</li>
          <li><b>Bẫy 2 (Nhân khối lượng mol của nguyên tử <code>O = 16.00</code> thay vì phân tử <code>O₂ = 32.00</code> hoặc quên chia <code>0.1000 L</code>):</b> Nếu nhân <code>16.00</code> thay vì <code>32.00</code> sẽ dẫn tới đáp số sai <code>4.20 mg/L</code>; nếu tính ra <code>0.840 mg</code> trong bình <code>100 mL</code> rồi dừng lại không quy lên <code>1.000 L</code> sẽ dẫn tới đáp số sai <code>0.84 mg/L</code>!</li>
          <li><b>Bẫy 3 (Bẫy kỹ thuật phòng lab — nhỏ chỉ thị hồ tinh bột ngay từ đầu khi <code>I₂</code> còn đặc):</b> Trong phép chuẩn độ <code>I₂</code> bằng <code>Na₂S₂O₃</code>, nếu nhỏ hồ tinh bột ngay từ đầu sẽ tạo phức bao <code>I₂–amilozơ</code> kết tụ bền khó giải hấp ở cuối phép chuẩn độ gây sai số thừa <code>Na₂S₂O₃</code>; bắt buộc chuẩn độ tới màu <i>vàng rơm nhạt</i> mới thêm hồ tinh bột!</li>
        </ul>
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
          <p><b>Giải nghĩa bản chất từ gốc:</b> Muối kép Mohr <code>FeSO₄·(NH₄)₂SO₄·6H₂O</code> là chất chuẩn vàng của phương pháp Permanganat vì mạng tinh thể muối kép cùng môi trường hơi axit nhẹ của ion <code>NH₄⁺</code> ức chế mạnh quá trình oxy không khí oxi hóa <code>Fe²⁺ → Fe³⁺</code>. Trong môi trường axit <code>H₂SO₄</code> loãng dư, chỉ duy nhất cation <code>Fe²⁺</code> nhường <code>1e</code> lên <code>Fe³⁺</code> (cả <code>NH₄⁺</code>, <code>SO₄²⁻</code> và <code>6H₂O</code> kết tinh đều hoàn toàn trơ với <code>KMnO₄</code> ở điều kiện chuẩn độ!), trong khi <code>MnO₄⁻</code> màu tím đậm nhận <code>5e</code> về <code>Mn²⁺</code> gần như không màu — đóng vai trò <b>chất tự chỉ thị</b> (giọt <code>KMnO₄</code> dư đầu tiên nhuộm hồng nhạt cả bình nón). Chốt chặn toán học quan trọng nhất của mọi bài phân tích thể tích là phải theo dõi sát <b>hệ số chia phần mẫu (<i>aliquot factor</i>)</b> giữa bình định mức gốc và cây pipet bầu!</p>
          <ol>
            <li><b>Mở khóa 1 (Cân bằng electron 5 : 1 trong môi trường axit mạnh H₂SO₄):</b> <code>Mn⁺⁷ + 5e → Mn⁺²</code> và <code>Fe⁺² → Fe⁺³ + 1e</code> ⇒ Trong bình nón chuẩn độ, <code>n(Fe²⁺)<sub>pipet</sub> = 5 · n(KMnO₄)</code>.</li>
            <li><b>Mở khóa 2 (Nhân hệ số bình định mức / pipet k = 100.0 / 20.00 = 5.000):</b> Lượng sắt(II) nằm trong bình nón mới chỉ là <code>1/5</code> lượng mẫu cân ban đầu; để quy về cả <code>1.960 g</code> mẫu phải nhân tiếp với <code>k = 5.000</code> (tổng hệ số nhân từ <code>n(KMnO₄)</code> lên <code>n(Mohr)<sub>gốc</sub></code> là <code>5 × 5 = 25</code>!).</li>
            <li><b>Mở khóa 3 (Nhân đúng M = 392.0 g/mol bao gồm cả 6 phân tử nước kết tinh):</b> Độ tinh khiết của muối Mohr thương mại là phần trăm của cả phân tử ngậm nước <code>FeSO₄·(NH₄)₂SO₄·6H₂O</code> (<code>M = 392.0</code>), không phải chỉ riêng <code>FeSO₄</code> khan!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Đổi đơn vị thể tích mL → L &amp; Thiết lập hệ số trích mẫu k):</b></p>
          <ul>
            <li>Khối lượng mẫu muối Mohr thương mại đem cân: <code>m₀ = 1.960 g</code>; khối lượng mol phân tử muối Mohr tinh khiết <code>FeSO₄·(NH₄)₂SO₄·6H₂O</code>: <code>M = 152.0 + 132.0 + 6(18.0) = 392.0 g/mol</code> (mỗi <code>1 mol</code> muối Mohr chứa đúng <code>1 mol Fe²⁺</code>).</li>
            <li>Sơ đồ pha chế và chia mẫu: Hòa tan vào bình định mức <code>V<sub>đm</sub> = 100.0 mL</code>, dùng pipet hút phần trích <code>V<sub>p</sub> = 20.00 mL</code> ⇒ Hệ số quy đổi từ phần trích lên toàn bộ mẫu cân là <code>k = V<sub>đm</sub> ÷ V<sub>p</sub> = 100.0 mL ÷ 20.00 mL = 5.000</code>.</li>
            <li>Lượng chất chuẩn <code>KMnO₄</code> tiêu tốn cho <code>20.00 mL</code> phần trích: <code>V(KMnO₄) = 23.50 mL = 0.02350 L</code> với nồng độ <code>C(KMnO₄) = 0.00800 mol/L</code> ⇒ <code>n(KMnO₄) = 0.02350 × 0.00800 = 1.880 × 10⁻⁴ mol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Mỗi phần trích <code>20.00 mL</code> (bằng <code>1/5</code> mẫu gốc) tiêu tốn <code>n(KMnO₄) = 1.880 × 10⁻⁴ mol</code>.</p>

          <p><b>Bước 2 (Áp dụng phương trình ion chuẩn độ Permanganat &amp; Lập công thức độ tinh khiết chữ tường minh):</b></p>
          <p>Trong môi trường <code>H₂SO₄</code> loãng dư, phản ứng oxi hóa – khử chuẩn độ xảy ra định lượng và hoàn toàn theo phương trình ion thu gọn:</p>
          <div class="math-block"><code>5Fe²⁺ + MnO₄⁻ + 8H⁺</code> ${rxn('')} <code>5Fe³⁺ + Mn²⁺ + 4H₂O</code></div>
          <p>Theo hợp thức phương trình, số mol <code>Fe²⁺</code> trong phần trích <code>20.00 mL</code> bằng <code>5 · n(KMnO₄)</code>. Nhân với hệ số trích mẫu <code>k = V<sub>đm</sub> ÷ V<sub>p</sub></code> để quy lên tổng số mol muối Mohr nguyên chất trong bình <code>100.0 mL</code>, ta thu được biểu thức chữ tính độ tinh khiết <code>%m</code>:</p>
          <div class="math-block"><code>n(Mohr)<sub>100mL</sub></code> = <code>k × 5 × n(KMnO₄)</code> = ${frac('V<sub>đm</sub>', 'V<sub>p</sub>')} × 5 × <code>C<sub>KMnO₄</sub> · V<sub>KMnO₄</sub></code>; &nbsp;&nbsp; <code>%m</code> = ${frac('n(Mohr)<sub>100mL</sub> × M', 'm₀')} × 100%</div>
          <ul>
            <li>Lưu ý môi trường axit bắt buộc là <code>H₂SO₄</code> loãng (nếu dùng <code>HCl</code>, ion <code>MnO₄⁻</code> sẽ oxi hóa phụ <code>2Cl⁻ → Cl₂</code> được cảm ứng bởi <code>Fe²⁺</code> làm tốn thừa <code>KMnO₄</code>; nếu dùng <code>HNO₃</code> thì chính <code>HNO₃</code> oxi hóa mất <code>Fe²⁺</code>!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Hệ thức chuẩn xác định tổng lượng muối Mohr là <code>n(Mohr)<sub>100mL</sub> = 5 × 5 × n(KMnO₄) = 25 · n(KMnO₄)</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
          <p>Tính số mol <code>Fe²⁺</code> trong <code>20.00 mL</code> phần trích rồi nhân hệ số <code>k = 5.000</code> để tìm số mol muối Mohr nguyên chất trong cả mẫu <code>1.960 g</code>:</p>
          <div class="math-block"><code>n(Fe²⁺)<sub>20mL</sub></code> = 5 × (1.880 × 10⁻⁴ mol) = 9.400 × 10⁻⁴ mol<br/><code>n(Mohr)<sub>100mL</sub></code> = 5.000 × (9.400 × 10⁻⁴ mol) = 4.700 × 10⁻³ mol</div>
          <p>Tính khối lượng muối Mohr nguyên chất và phần trăm độ tinh khiết của mẫu thương mại:</p>
          <div class="math-block"><code>m<sub>nguyên chất</sub></code> = (4.700 × 10⁻³ mol) × (392.0 g/mol) = 1.8424 g &nbsp; ⇒ &nbsp; <code>%m</code> = ${frac('1.8424 g', '1.960 g')} × 100% = <b>94.0%</b></div>
          <p>✅ <b>Chốt Bước 3:</b> Độ tinh khiết của mẫu muối Mohr thương mại là <code>94.0%</code> (lẫn <code>6.0%</code> tương ứng <code>0.1176 g</code> tạp chất trơ).</p>

          <p><b>Bước 4 (Thử lại bằng nồng độ bình định mức, Kiểm tra giới hạn vật lý &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra giới hạn vật lý &amp; đọc vạch buret:</b> Khối lượng tinh khiết <code>1.8424 g &lt; 1.960 g</code> (độ tinh khiết <code>94.0% &lt; 100%</code>, hợp lý với muối Mohr kỹ thuật bị mất nước nhẹ hoặc ẩm nhẹ); thể tích chuẩn độ <code>23.50 mL</code> nằm gọn trong vùng tối ưu <code>20 – 25 mL</code> của cây buret chuẩn <code>25.00 mL</code> (sai số đọc vạch tối thiểu!).</li>
            <li><b>Thử ngược từ đáp số <code>94.0%</code>:</b> Nếu mẫu có độ tinh khiết <code>94.0%</code>, nồng độ <code>Fe²⁺</code> trong bình <code>100.0 mL</code> là <code>[(1.960 × 0.940) ÷ 392.0] ÷ 0.1000 L = 0.04700 M</code>. Khi hút <code>20.00 mL</code> chuẩn độ bằng <code>KMnO₄ 0.00800 M</code>, thể tích buret phải là <code>V = (20.00 × 0.04700 ÷ 5) ÷ 0.00800 = 23.50 mL</code> (khớp 100% dữ kiện đề gốc!).</li>
          </ul>
          <p><b>Kết luận:</b> Độ tinh khiết của mẫu muối Mohr thương mại là <code>94.0%</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Tính thể tích KMnO₄ lý thuyết V<sub>LT</sub> giả sử mẫu 1.960 g tinh khiết tuyệt đối 100%):</b> Thay vì đi ngược từ buret về bình định mức, ta đi xuôi từ cân phân tích: nhận thấy con số đề cho <code>1.960 g</code> chia cho <code>M = 392.0 g/mol</code> là một số cực tròn <code>n<sub>LT</sub>(100 mL) = 1.960 ÷ 392.0 = 5.000 × 10⁻³ mol</code>! Hút <code>1/5</code> dung dịch (<code>20.00 mL</code>) sẽ chứa đúng <code>n<sub>LT</sub>(20 mL) = 1.000 × 10⁻³ mol Fe²⁺</code>.</p>

          <p><b>Bước 2 (Lập tỉ số trực tiếp giữa thể tích buret thực tế V<sub>TT</sub> và thể tích buret lý thuyết V<sub>LT</sub>):</b> Để oxi hóa <code>1.000 × 10⁻³ mol Fe²⁺</code> cần <code>(1.000 × 10⁻³ ÷ 5) = 2.000 × 10⁻⁴ mol KMnO₄</code>, ứng với thể tích lý thuyết <code>V<sub>LT</sub> = (2.000 × 10⁻⁴ mol) ÷ (0.00800 mol/L) = 0.02500 L = 25.00 mL</code>. Vì thể tích <code>KMnO₄</code> tỉ lệ thuận bậc nhất với khối lượng muối Mohr tinh khiết trong mẫu:</p>
          <div class="math-block"><code>Độ tinh khiết (%m)</code> = ${frac('V<sub>thực tế</sub>(KMnO₄)', 'V<sub>lý thuyết 100%</sub>(KMnO₄)')} × 100% = ${frac('23.50 mL', '25.00 mL')} × 100% = <b>94.0%</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Trong các đề thi thực hành Olympiad (USNCO Lab, Olympic 30/4), người ra đề hầu như luôn chọn khối lượng cân <code>m₀</code> là bội số đẹp của phân tử khối <code>M</code> (như <code>1.960 = 0.005 × 392.0</code>)! Lúc đó <b>Cách 2 (Tỉ số thể tích thực tế / thể tích lý thuyết)</b> không những cho phép nhẩm ra <code>23.50 ÷ 25.00 = 94.0%</code> cực nhanh mà còn là bộ lọc chống sai số tuyệt hảo: nếu bạn quên chia 5 ở bình định mức, bạn sẽ thấy ngay <code>V<sub>LT</sub> = 125.0 mL</code> vượt quá dung tích buret <code>25 mL</code> và tự phát hiện lỗi tức khắc!</p>
        `,
        finalAnswerHtml: 'Độ tinh khiết của mẫu muối Mohr là <code>94.0%</code>.',
        answerCalcHtml: '<code>n(Fe²⁺)<sub>20mL</sub> = 5 × (0.02350 × 0.00800) = 9.400 × 10⁻⁴ mol</code>; nhân hệ số định mức <code>100.0 ÷ 20.00 = 5</code> được <code>n(Mohr) = 4.700 × 10⁻³ mol ⇒ %m = (4.700 × 10⁻³ × 392.0 ÷ 1.960) × 100% = 94.0%</code>.',
        answerVerifyHtml: 'Kiểm chứng độc lập qua thể tích chuẩn độ lý thuyết của mẫu 100% nguyên chất: <code>1.960 g = 5.000 mmol</code> (trong 100 mL) ⇒ <code>1.000 mmol</code> (trong 20 mL) cần <code>0.200 mmol KMnO₄ = 25.00 mL</code> ⇒ độ tinh khiết <code>(23.50 ÷ 25.00) × 100% = 94.0%</code>.',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Phân tích các bẫy chuẩn độ muối Mohr thường gặp trong đề USNCO &amp; Olympic 30/4</div>
          <ul>
            <li><b>Bẫy 1 (Quên nhân hệ số trích mẫu <code>k = 100.0 ÷ 20.00 = 5</code> từ pipet lên bình định mức):</b> Đây là lỗi sai kinh điển nhất của bài toán pha chế – chuẩn độ! Nếu lấy luôn <code>9.400 × 10⁻⁴ mol × 392.0 = 0.36848 g</code> chia cho <code>1.960 g</code> sẽ dẫn tới đáp số sai chỉ bằng <code>1/5</code> giá trị thật là <code>18.8%</code>!</li>
            <li><b>Bẫy 2 (Viết ngược tỉ lệ hợp thức thành <code>n(Fe²⁺) = (1/5) n(KMnO₄)</code> hoặc tưởng <code>NH₄⁺</code> cũng bị <code>KMnO₄</code> oxi hóa):</b> Quên rằng <code>Mn⁺⁷</code> nhận <code>5e</code> còn <code>Fe⁺²</code> chỉ nhường <code>1e</code> nên phải nhân <code>5</code> chứ không phải chia <code>5</code> (chia <code>5</code> dẫn tới đáp số sai <code>3.76%</code>); mặt khác trong dung dịch axit loãng lạnh, ion <code>NH₄⁺</code> hoàn toàn bền trước <code>KMnO₄</code>.</li>
            <li><b>Bẫy 3 (Nhân nhầm khối lượng mol của <code>FeSO₄</code> khan <code>152.0</code> hoặc <code>FeSO₄·7H₂O</code> <code>278.0</code> thay vì muối Mohr <code>392.0</code>):</b> Nếu thay nhầm <code>M = 152.0 g/mol</code> sẽ dẫn tới đáp số sai <code>36.45%</code>!</li>
          </ul>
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
          <p><b>Giải nghĩa bản chất từ gốc:</b> Khi chất cần định lượng là một khoáng vật rắn không tan như <code>MnO₂</code> (hoặc <code>CaCO₃, PbO₂</code>), phản ứng dị thể Rắn – Lỏng diễn ra chậm nên nếu nhỏ trực tiếp thuốc thử từ buret sẽ không bao giờ xác định nổi điểm tương đương sắc nét! Giải pháp chuẩn mực của Hóa phân tích là <b>chuẩn độ ngược (<i>back-titration</i>)</b>: đầu tiên cho mẫu quặng vào một <b>lượng dư đã biết cực kỳ chính xác</b> chất khử chuẩn <code>H₂C₂O₄</code> đun ấm để hòa tan sạch <code>100% MnO₂</code>; sau khi toàn bộ hệ đã trở thành dung dịch đồng thể trong suốt, ta mới dùng buret chứa <code>KMnO₄</code> đo phần <code>H₂C₂O₄</code> còn thừa chưa phản ứng. Phép trừ bảo toàn lượng chất khử đầu trừ lượng chất khử thừa trả lại chính xác lượng <code>MnO₂</code> trong quặng!</p>
          <ol>
            <li><b>Mở khóa 1 (Kiểm toán tổng quỹ axit oxalic ban đầu nạp vào bình):</b> <code>n(H₂C₂O₄)<sub>đầu</sub> = 0.05000 L × 0.120 M = 6.000 × 10⁻³ mol</code> (lưu ý toàn bộ bình nón được chuẩn độ trực tiếp, không trích pipet!).</li>
            <li><b>Mở khóa 2 (Xác định đúng hệ số chéo 5 : 2 giữa H₂C₂O₄ dư và KMnO₄):</b> Mỗi <code>H₂C₂O₄</code> nhường <code>2e</code> (<code>2C⁺³ → 2C⁺⁴ + 2e</code>) trong khi mỗi <code>MnO₄⁻</code> nhận <code>5e</code> (<code>Mn⁺⁷ + 5e → Mn⁺²</code>) ⇒ <code>n(H₂C₂O₄)<sub>dư</sub> = (5/2) · n(KMnO₄) = 2.5 × 4.00 × 10⁻⁴ = 1.000 × 10⁻³ mol</code>.</li>
            <li><b>Mở khóa 3 (Hiệu số chuẩn độ ngược 1 : 1 với MnO₂):</b> Vì cả <code>MnO₂</code> (<code>Mn⁺⁴ → Mn⁺²</code>, nhận <code>2e</code>) lẫn <code>H₂C₂O₄</code> (nhường <code>2e</code>) đều trao đổi <code>2e</code>, chúng phản ứng với nhau theo tỉ lệ <code>1 : 1</code> ⇒ <code>n(MnO₂) = 6.000 − 1.000 = 5.000 mmol</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Đổi đơn vị thể tích mL → L &amp; Tính số mol hai dung dịch chuẩn):</b></p>
          <ul>
            <li>Khối lượng mẫu quặng pyrolusit khô đem phân tích: <code>m<sub>quặng</sub> = 0.500 g</code>; khối lượng mol phân tử mangan đioxit: <code>M(MnO₂) = 55.0 + 2(16.0) = 87.0 g/mol</code>.</li>
            <li>Tổng số mol axit oxalic <code>H₂C₂O₄</code> ban đầu lấy dư chính xác vào bình nón: <code>n(H₂C₂O₄)<sub>đầu</sub> = 0.05000 L × 0.120 mol/L = 6.000 × 10⁻³ mol</code>.</li>
            <li>Số mol chất chuẩn <code>KMnO₄</code> tiêu tốn khi chuẩn độ toàn bộ dung dịch trong bình nón ở <code>60–70 °C</code>: <code>n(KMnO₄) = 0.02000 L × 0.0200 mol/L = 4.000 × 10⁻⁴ mol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Tổng quỹ chất khử ban đầu là <code>n(H₂C₂O₄)<sub>đầu</sub> = 6.000 × 10⁻³ mol</code> và lượng chất chuẩn ngược là <code>n(KMnO₄) = 4.000 × 10⁻⁴ mol</code>.</p>

          <p><b>Bước 2 (Viết phương trình chuẩn độ lượng dư &amp; Lập hệ thức phân hoạch chuẩn độ ngược tường minh):</b></p>
          <p>Lượng <code>H₂C₂O₄</code> ban đầu được chia làm hai phần rõ rệt: phần thứ nhất phản ứng hòa tan hết <code>MnO₂</code> theo tỉ lệ <code>1 : 1</code> của phương trình đề cho; phần thứ hai còn dư trong bình phản ứng định lượng với <code>KMnO₄</code> ở <code>60–70 °C</code> (nhờ xúc tác tự sinh <code>Mn²⁺</code> có sẵn từ bước hòa tan quặng nên mất màu tím ngay từ giọt đầu tiên!):</p>
          <div class="math-block"><code>5H₂C₂O₄ + 2MnO₄⁻ + 6H⁺</code> ${rxn('60–70 °C')} <code>10CO₂↑ + 2Mn²⁺ + 8H₂O</code> &nbsp; ⇒ &nbsp; <code>n(H₂C₂O₄)<sub>dư</sub></code> = ${frac('5', '2')} · <code>n(KMnO₄)</code></div>
          <p>Áp dụng phương trình bảo toàn số mol <code>H₂C₂O₄</code> (<code>n<sub>đầu</sub> = n<sub>pư với MnO₂</sub> + n<sub>dư</sub></code>) với <code>n(MnO₂) = n(H₂C₂O₄)<sub>pư với MnO₂</sub></code>:</p>
          <div class="math-block"><code>n(MnO₂)</code> = <code>n(H₂C₂O₄)<sub>đầu</sub></code> − ${frac('5', '2')} · <code>n(KMnO₄)</code>; &nbsp;&nbsp;&nbsp;&nbsp; <code>%m(MnO₂)</code> = ${frac('n(MnO₂) × M(MnO₂)', 'm<sub>quặng</sub>')} × 100%</div>
          <ul>
            <li>Lưu ý bình nón không chia nhỏ qua pipet nên hệ số trích mẫu bằng <code>1</code> (chuẩn độ toàn bộ bình).</li>
            <li>Hệ số <code>5/2 = 2.5</code> xuất phát từ tỉ số electron trao đổi <code>5e (của MnO₄⁻) ÷ 2e (của H₂C₂O₄)</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Biểu thức định lượng chuẩn độ ngược là <code>n(MnO₂) = n(H₂C₂O₄)<sub>đầu</sub> − 2.5 · n(KMnO₄)</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
          <p>Tính số mol <code>H₂C₂O₄</code> còn dư và suy ra số mol <code>MnO₂</code> nguyên chất có trong <code>0.500 g</code> mẫu quặng:</p>
          <div class="math-block"><code>n(H₂C₂O₄)<sub>dư</sub></code> = 2.5 × (4.000 × 10⁻⁴ mol) = 1.000 × 10⁻³ mol<br/><code>n(MnO₂)</code> = (6.000 × 10⁻³ mol) − (1.000 × 10⁻³ mol) = 5.000 × 10⁻³ mol</div>
          <p>Tính khối lượng <code>MnO₂</code> và phần trăm khối lượng <code>%m(MnO₂)</code> trong mẫu quặng pyrolusit:</p>
          <div class="math-block"><code>m(MnO₂)</code> = (5.000 × 10⁻³ mol) × (87.0 g/mol) = 0.4350 g &nbsp; ⇒ &nbsp; <code>%m(MnO₂)</code> = ${frac('0.4350 g', '0.500 g')} × 100% = <b>87.0%</b></div>
          <p>✅ <b>Chốt Bước 3:</b> Hàm lượng <code>MnO₂</code> trong mẫu quặng pyrolusit khô là <code>87.0%</code>.</p>

          <p><b>Bước 4 (Thử lại bằng tổng lượng CO₂ thoát ra, Kiểm tra hợp lý thực nghiệm &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra bảo toàn nguyên tố Cacbon qua hai giai đoạn:</b> Giai đoạn hòa tan <code>5.00 mmol MnO₂</code> giải phóng <code>2 × 5.00 = 10.00 mmol CO₂</code>; giai đoạn chuẩn độ ngược <code>0.400 mmol KMnO₄</code> giải phóng <code>(10 ÷ 2) × 0.400 = 2.00 mmol CO₂</code>. Tổng cộng có <code>10.00 + 2.00 = 12.00 mmol CO₂</code>, bằng chính xác <code>2 · n(H₂C₂O₄)<sub>đầu</sub> = 2 × 6.00 = 12.00 mmol</code>!</li>
            <li><b>Kiểm tra hợp lý phân tích:</b> Lượng <code>H₂C₂O₄</code> dư chiếm <code>1.00 ÷ 6.00 ≈ 16.7%</code> lượng nạp ban đầu — nằm đúng trong cửa sổ vàng <code>15–25%</code> thuốc thử dư của thiết kế quy trình chuẩn độ ngược tiêu chuẩn (đủ dư để hòa tan nhanh quặng rắn, nhưng không dư quá nhiều gây tràn buret!).</li>
          </ul>
          <p><b>Kết luận:</b> Phần trăm khối lượng của <code>MnO₂</code> trong mẫu quặng pyrolusit là <code>87.0%</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Thiết lập phương trình bảo toàn electron toàn cục cho hệ 1 chất khử – 2 chất oxi hóa):</b> Xét từ đầu đến điểm tương đương cuối cùng của cả thí nghiệm: toàn bộ <code>H₂C₂O₄</code> nạp vào bình đều bị oxi hóa hết thành <code>CO₂</code> (mỗi phân tử <code>H₂C₂O₄</code> nhường <code>2e</code>: <code>C₂O₄²⁻ ⟶ 2CO₂ + 2e</code>), trong khi cả hai chất oxi hóa là <code>MnO₂</code> (trong quặng, <code>Mn⁺⁴ + 2e ⟶ Mn⁺²</code>) và <code>KMnO₄</code> (từ buret, <code>Mn⁺⁷ + 5e ⟶ Mn⁺²</code>) đều kết thúc ở cùng trạng thái <code>Mn²⁺</code>:</p>
          <div class="math-block">2 · <code>n(H₂C₂O₄)<sub>đầu</sub></code> = 2 · <code>n(MnO₂)</code> + 5 · <code>n(KMnO₄)</code></div>

          <p><b>Bước 2 (Giải trực tiếp n(MnO₂) theo đơn vị milimol trên một dòng duy nhất):</b> Thay <code>n(H₂C₂O₄)<sub>đầu</sub> = 50.00 × 0.120 = 6.00 mmol</code> và <code>n(KMnO₄) = 20.00 × 0.0200 = 0.400 mmol</code>:</p>
          <div class="math-block">2 × 6.00 = 2 · <code>n(MnO₂)</code> + 5 × 0.400 &nbsp; ⇒ &nbsp; <code>n(MnO₂)</code> = ${frac('12.00 − 2.00', '2')} = 5.00 mmol = 5.00 × 10⁻³ mol<br/>⇒ <code>%m(MnO₂)</code> = ${frac('5.00 × 10⁻³ × 87.0', '0.500')} × 100% = <b>87.0%</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Khi giải bằng hợp thức phân số ở Cách 1, thí sinh dưới áp lực thời gian rất dễ nhân nhầm phân số nghịch đảo <code>(2/5) · n(KMnO₄)</code> thay vì <code>(5/2) · n(KMnO₄)</code>! Ngược lại, phương trình bảo toàn electron toàn cục <code>2·n<sub>ox</sub> = 2·n<sub>MnO₂</sub> + 5·n<sub>KMnO₄</sub></code> ở <b>Cách 2</b> chỉ toàn các hệ số nguyên dương gắn trực tiếp vào chính độ biến thiên số oxi hóa của từng chất (<code>Δ = 2, 2, 5</code>), hoàn toàn miễn nhiễm với lỗi đảo phân số và giải nhanh ngay cả khi mẫu quặng chứa hỗn hợp cả <code>MnO₂</code> lẫn <code>Mn₂O₃</code>!</p>
        `,
        finalAnswerHtml: 'Hàm lượng <code>MnO₂</code> trong mẫu quặng pyrolusit là <code>87.0%</code>.',
        answerCalcHtml: '<code>n(H₂C₂O₄)<sub>đầu</sub> = 6.00 × 10⁻³ mol</code>; <code>n(H₂C₂O₄)<sub>dư</sub> = 2.5 × (0.02000 × 0.0200) = 1.00 × 10⁻³ mol</code> ⇒ <code>n(MnO₂) = 5.00 × 10⁻³ mol</code> ⇒ <code>%m(MnO₂) = (5.00 × 10⁻³ × 87.0 ÷ 0.500) × 100% = 87.0%</code>.',
        answerVerifyHtml: 'Kiểm chứng qua bảo toàn electron toàn cục: tổng electron <code>H₂C₂O₄</code> nhường <code>2 × 6.00 = 12.00 mmol</code> bằng tổng electron <code>MnO₂</code> nhận (<code>2 × 5.00 = 10.00 mmol</code>) cộng <code>KMnO₄</code> nhận (<code>5 × 0.400 = 2.00 mmol</code>).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Phân tích các bẫy chuẩn độ ngược quặng MnO₂ trong đề IMChO &amp; Chuyên THPT</div>
          <ul>
            <li><b>Bẫy 1 (Nhân ngược phân số hợp thức <code>2/5</code> thay vì <code>5/2</code> khi tính lượng <code>H₂C₂O₄</code> dư):</b> Nếu lấy <code>n(H₂C₂O₄)<sub>dư</sub> = (2/5) × 4.00×10⁻⁴ = 1.60×10⁻⁴ mol</code> sẽ tính sai <code>n(MnO₂) = 5.84×10⁻³ mol</code>, dẫn tới đáp số sai vượt quá 100% là <code>101.6%</code> (may mắn là vượt 100% giúp cảnh báo lỗi nếu bạn nhớ kiểm tra Bước 4!).</li>
            <li><b>Bẫy 2 (Cộng thay vì trừ lượng chuẩn độ ngược, hoặc quên lượng <code>H₂C₂O₄</code> đầu mà gán thẳng <code>MnO₂</code> cho <code>KMnO₄</code>):</b> Nếu cộng nhầm <code>6.00 + 1.00 = 7.00 mmol</code> ra sai <code>121.8%</code>; nếu chỉ lấy phần dư <code>1.00 mmol × 87 ÷ 0.500</code> tưởng là phần đã phản ứng sẽ dẫn tới đáp số sai <code>17.4%</code>!</li>
            <li><b>Bẫy 3 (Bẫy nhiệt độ thực hành — đun sôi mạnh trên <code>90–100 °C</code> khi hòa tan quặng):</b> Phải giữ ấm <code>60–70 °C</code> để tăng tốc độ phản ứng <code>MnO₄⁻ + H₂C₂O₄</code>, nhưng nếu đun sôi già trên <code>90 °C</code> thì một phần <code>H₂C₂O₄</code> tự phân hủy nhiệt thành <code>CO↑ + CO₂↑ + H₂O</code>, làm tiêu tốn ít <code>KMnO₄</code> hơn thực tế và gây <b>sai số dương</b> (báo khống hàm lượng <code>%MnO₂</code> cao giả tạo!).</li>
          </ul>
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
          <p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao kiểm nghiệm Dược điển Quốc tế (USP / BP) không nạp thẳng dung dịch <code>I₂</code> lên buret mà lại nạp muối không màu <code>KIO₃</code> nhỏ vào bình chứa sẵn <code>KI</code> dư? Vì tinh thể <code>KIO₃</code> là một <b>chất gốc sơ cấp (<i>primary standard</i>)</b> không hút ẩm, không bay hơi, cân một lần giữ nồng độ chính xác hàng tháng trời! Ngay khi từng giọt <code>IO₃⁻</code> rơi vào môi trường axit có <code>I⁻</code> dư trong bình nón, phản ứng đồng tỉ lệ nghịch (<i>comproportionation</i>) <code>IO₃⁻ + 5I⁻ + 6H⁺ → 3I₂ + 3H₂O</code> sinh ra đúng <code>3</code> phân tử <code>I₂</code> tại chỗ; chừng nào trong bình còn nhóm enediol <code>–C(OH)=C(OH)–</code> của Vitamin C, cả <code>3</code> phân tử <code>I₂</code> đó lập tức bị khử sạch về <code>6I⁻</code> không màu! Chỉ tới giọt <code>KIO₃</code> đầu tiên vượt quá điểm tương đương, vết <code>I₂</code> không còn Vitamin C để phản ứng mới kết hợp với hồ tinh bột (cho sẵn từ đầu!) bật màu xanh tím tức khắc.</p>
          <ol>
            <li><b>Mở khóa 1 (Tổ hợp khử trung gian 3I₂ xác lập tỉ lệ vàng 1 KIO₃ : 3 Vitamin C):</b> Mỗi <code>1 mol KIO₃</code> sinh <code>3 mol I₂</code>, và mỗi <code>1 mol I₂</code> oxi hóa <code>1 mol C₆H₈O₆</code> ⇒ Trong bình nón chuẩn độ, <code>n(C₆H₈O₆)<sub>25mL</sub> = 3 · n(KIO₃)</code>!</li>
            <li><b>Mở khóa 2 (Nhân hệ số định mức / pipet k = 250.0 / 25.00 = 10.00):</b> Phần trích <code>25.00 mL</code> đúng bằng <code>1/10</code> bình định mức <code>250.0 mL</code> chứa trọn 1 viên sủi ⇒ Tổng hệ số nhân từ <code>n(KIO₃)</code> lên toàn viên sủi là <code>10 × 3 = 30</code>!</li>
            <li><b>Mở khóa 3 (Quy đổi chuẩn Dược điển g → mg):</b> Nhân số mol Vitamin C toàn viên với <code>176.0 g/mol</code> rồi nhân <code>1000 mg/g</code> để đối chiếu hàm lượng nhãn viên sủi <code>1000 mg</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Đổi đơn vị mL → L, g → mg &amp; Tính hệ số trích mẫu bình định mức):</b></p>
          <ul>
            <li>Phân tử khối của axit L-ascorbic (Vitamin C, <code>C₆H₈O₆</code>): <code>M = 6(12.0) + 8(1.0) + 6(16.0) = 72.0 + 8.0 + 96.0 = 176.0 g/mol = 176,000 mg/mol</code>.</li>
            <li>Hệ số chia mẫu từ bình định mức chứa 1 viên sủi (<code>V<sub>đm</sub> = 250.0 mL</code>) sang pipet bầu (<code>V<sub>p</sub> = 25.00 mL</code>): <code>k = V<sub>đm</sub> ÷ V<sub>p</sub> = 250.0 mL ÷ 25.00 mL = 10.00</code>.</li>
            <li>Lượng chất chuẩn sơ cấp <code>KIO₃</code> tiêu tốn tại điểm cuối bật màu xanh tím: <code>V(KIO₃) = 19.00 mL = 0.01900 L</code> với nồng độ <code>C(KIO₃) = 0.0100 mol/L</code> ⇒ <code>n(KIO₃) = 0.01900 L × 0.0100 mol/L = 1.900 × 10⁻⁴ mol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Phần trích <code>1/10</code> viên sủi tiêu tốn chính xác <code>n(KIO₃) = 1.900 × 10⁻⁴ mol</code>.</p>

          <p><b>Bước 2 (Tổ hợp hai phương trình khử trung gian I₂ &amp; Thiết lập biểu thức hàm lượng Vitamin C):</b></p>
          <p>Nhân phương trình (2) với <code>3</code> rồi cộng đại số với phương trình (1) để khử hoàn toàn chất trung gian <code>3I₂</code> sinh ra và tiêu thụ ngay trong lòng dung dịch:</p>
          <div class="math-block">(1) + 3×(2): &nbsp; <code>IO₃⁻ + 3C₆H₈O₆</code> ${rxn('I⁻ dư, H⁺')} <code>I⁻ + 3C₆H₆O₆ + 3H₂O</code></div>
          <p>Từ phương trình tổng hợp rút gọn trên, cứ <code>1 mol KIO₃</code> oxi hóa vừa đủ <code>3 mol C₆H₈O₆</code>. Nhân thêm hệ số trích mẫu <code>k = 10.00</code> và phân tử khối <code>M</code>, ta có công thức chữ xác định hàm lượng Vitamin C trong 1 viên sủi (theo <code>mg</code>):</p>
          <div class="math-block"><code>n(C₆H₈O₆)<sub>viên</sub> = k × 3 × n(KIO₃)</code>; &nbsp;&nbsp;&nbsp;&nbsp; <code>m(mg) = n(C₆H₈O₆)<sub>viên</sub> × M × 1000</code></div>
          <ul>
            <li>Lưu ý <code>I⁻</code> đóng vai trò chất xúc tác trung chuyển điện tử (<code>5I⁻</code> tham gia ở bước 1 nhưng bước 2 hoàn trả tới <code>6I⁻</code>, trong đó <code>5I⁻</code> trả về quỹ nền và <code>1I⁻</code> đến từ sự khử của chính <code>IO₃⁻</code>!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Tổng số mol Vitamin C trong cả viên sủi bằng <code>n(C₆H₈O₆)<sub>viên</sub> = 10.00 × 3 × n(KIO₃) = 30 · n(KIO₃)</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b></p>
          <p>Tính số mol Vitamin C trong <code>25.00 mL</code> phần trích và quy lên toàn bộ <code>250.0 mL</code> (1 viên sủi):</p>
          <div class="math-block"><code>n(C₆H₈O₆)<sub>25mL</sub></code> = 3 × (1.900 × 10⁻⁴ mol) = 5.700 × 10⁻⁴ mol<br/><code>n(C₆H₈O₆)<sub>viên</sub></code> = 10.00 × (5.700 × 10⁻⁴ mol) = 5.700 × 10⁻³ mol</div>
          <p>Tính khối lượng Vitamin C theo gam rồi đổi sang miligam (<code>1 g = 1000 mg</code>):</p>
          <div class="math-block"><code>m(C₆H₈O₆)</code> = (5.700 × 10⁻³ mol) × (176.0 g/mol) = 1.0032 g = <b>1003.2 mg</b></div>
          <p>✅ <b>Chốt Bước 3:</b> Hàm lượng Vitamin C định lượng được trong một viên sủi là <code>1003.2 mg</code>.</p>

          <p><b>Bước 4 (Thử lại theo tiêu chuẩn Dược điển Quốc tế, Đối chiếu Iodimetry vs Iodometry &amp; Kết luận):</b></p>
          <ul>
            <li><b>Đối chiếu chuẩn kiểm nghiệm Dược điển (USP / DĐVN):</b> Viên sủi Vitamin C liều cao thương mại ghi nhãn <code>1000 mg</code> có giới hạn đạt chuẩn kiểm nghiệm là <code>95.0% – 105.0%</code> hàm lượng nhãn (tức <code>950.0 – 1050.0 mg</code>). Giá trị <code>1003.2 mg</code> (<code>100.32%</code> nhãn) khớp hoàn hảo với một mẻ thuốc đạt chuẩn GMP!</li>
            <li><b>Thử ngược lại chuỗi phản ứng:</b> <code>1003.2 mg = 5.700 mmol</code> Vitamin C trong <code>250 mL</code> ⇒ phần trích <code>25 mL</code> chứa <code>0.5700 mmol</code> Vitamin C, cần đúng <code>0.5700 mmol I₂</code>; để sinh <code>0.5700 mmol I₂</code> từ phản ứng (1) cần <code>0.5700 ÷ 3 = 0.1900 mmol KIO₃</code>, ứng với <code>0.1900 mmol ÷ 0.0100 M = 19.00 mL</code> trên buret (khớp 100%!).</li>
          </ul>
          <p><b>Kết luận:</b> Tổng khối lượng Vitamin C có trong một viên sủi ban đầu là <code>1003.2 mg</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phân tích trạng thái oxi hóa đầu – cuối thật sự của Iot để bóc trần số electron trao đổi là 6e chứ không phải 5e):</b> Tại đúng điểm tương đương (trước khi giọt dư tạo màu xanh), trong bình nón hoàn toàn <b>không tồn tại <code>I₂</code> tự do</b> — mọi nguyên tử Iot đi từ <code>IO₃⁻ (I⁺⁵)</code> cuối cùng đều đã hạ cánh xuống mức <code>I⁻ (I⁻¹)</code>! Trong khi đó lượng <code>KI</code> dư cho sẵn trong bình vào là <code>I⁻¹</code> và cuối cùng vẫn là <code>I⁻¹</code> (không đóng góp bất kỳ electron ròng nào). Như vậy xét toàn cục, mỗi phân tử <code>KIO₃</code> nhận đúng <code>(+5) − (−1) = 6 electron</code>, còn mỗi phân tử Vitamin C tách 2 nguyên tử H của nhóm enediol (<code>C₆H₈O₆ ⟶ C₆H₆O₆ + 2H⁺ + 2e</code>) nhường đúng <code>2 electron</code>!</p>

          <p><b>Bước 2 (Áp dụng bảo toàn electron một dòng và nhân hệ số pha loãng 10 lần):</b> Cân bằng tổng số mol electron trong phần trích <code>25.00 mL</code>:</p>
          <div class="math-block">2 · <code>n(C₆H₈O₆)<sub>25mL</sub></code> = 6 · <code>n(KIO₃)</code> &nbsp; ⇒ &nbsp; <code>n(C₆H₈O₆)<sub>viên</sub></code> = 10 × 3 × (0.01900 × 0.0100) = 5.700 × 10⁻³ mol<br/>⇒ <code>m</code> = 5.700 × 10⁻³ × 176,000 mg/mol = <b>1003.2 mg</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cách 1 (khử trung gian <code>3I₂</code>) rất trực quan khi đề đã in sẵn hai phương trình. Nhưng trong các đề thi UKChO / IChO Preparatory không in sẵn phương trình mà chỉ mô tả bằng lời (hoặc thay <code>KIO₃</code> bằng <code>KBrO₃ + KBr</code> dùng định lượng phenol/anilin theo phép chuẩn độ brom hóa Koppeschaar), <b>Cách 2 (Bảo toàn electron <code>XO₃⁻ + 6e → X⁻</code>)</b> giúp bạn nhẩm ngay tỉ lệ electron <code>6e</code> trong tích tắc mà không cần viết hai phương trình trung gian!</p>
        `,
        finalAnswerHtml: 'Hàm lượng Vitamin C trong viên sủi là <code>1003.2 mg</code> (đạt chuẩn viên sủi liều cao <code>1000 mg</code>).',
        answerCalcHtml: '<code>n(C₆H₈O₆)<sub>25mL</sub> = 3 · n(KIO₃) = 3 × (0.01900 × 0.0100) = 5.700 × 10⁻⁴ mol</code>; nhân hệ số bình định mức <code>250.0 ÷ 25.00 = 10</code> được <code>5.700 × 10⁻³ mol ⇒ m = 5.700 × 10⁻³ × 176.0 × 1000 = 1003.2 mg</code>.',
        answerVerifyHtml: 'Kiểm chứng qua bảo toàn electron toàn trình (<code>I⁺⁵ + 6e → I⁻¹</code> và <code>C₆H₈O₆ → C₆H₆O₆ + 2H⁺ + 2e</code>): <code>n<sub>e</sub> = 6 × 0.1900 = 1.140 mmol</code> trong 25 mL ⇒ <code>0.5700 mmol</code> Vitamin C ⇒ toàn viên <code>5.700 mmol × 176.0 mg/mmol = 1003.2 mg</code> (khớp chuẩn viên <code>1000 mg ± 5%</code>).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Phân tích các bẫy định lượng Vitamin C bằng KIO₃ – KI trong đề UKChO &amp; IChO</div>
          <ul>
            <li><b>Bẫy 1 (Nhầm số electron nhận ròng của <code>KIO₃</code> là <code>5e</code> thay vì <code>6e</code>):</b> Học sinh nhìn phương trình (1) <code>IO₃⁻ + 5I⁻ + 6H⁺ → 3I₂ + 3H₂O</code> thấy có <code>5I⁻</code> nhường <code>5e</code> nên tưởng <code>1 mol KIO₃</code> chỉ tương đương <code>5 mol e</code> (tức <code>2.5 mol</code> Vitamin C thay vì <code>3 mol</code>!), quên mất nguyên tử Iot thứ 6 xuất phát từ chính <code>IO₃⁻</code> nằm trong <code>3I₂</code> cũng nhận thêm <code>1e</code> nữa từ Vitamin C để về <code>I⁻</code>! Nhầm <code>5e</code> sẽ dẫn tới đáp số sai <code>836.0 mg</code>!</li>
            <li><b>Bẫy 2 (Quên nhân hệ số pha loãng <code>250.0 ÷ 25.00 = 10</code> hoặc quên đổi <code>1.0032 g</code> ra <code>1003.2 mg</code>):</b> Quên nhân <code>10</code> dẫn tới đáp số sai <code>100.32 mg</code>; quên đổi gam sang miligam dẫn tới đáp số sai <code>1.0032</code> (sai bậc đơn vị <code>1000</code> lần!).</li>
            <li><b>Bẫy 3 (Quên vai trò bắt buộc của "nước cất vừa đun sôi để nguội" và tá dược khử trong viên sủi):</b> Nước cất chưa đun sôi chứa ~<code>8.4 mg/L O₂</code> hòa tan sẽ oxi hóa mất một phần Vitamin C (đặc biệt khi có vết ion <code>Cu²⁺</code> xúc tác) trước khi kịp chuẩn độ, gây <b>sai số âm</b> làm hàm lượng đo được thấp giả tạo!</li>
          </ul>
        `
      }
    }
  ];

  /* ========================================================================
     BÁCH KHOA LÝ THUYẾT & CÔNG THỨC CẤP ĐỘ 3 (301..308)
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
    308: {
      name: 'Thuyết Orbital Phân Tử (LCAO–MO), Mômen Từ Spin Lượng Tử & Chu Trình Nhiệt Động Born–Haber',
      formulaHtml: `
        <code>BO =</code> ${frac('N<sub>b</sub> − N<sub>a</sub>', '2')}; &nbsp;&nbsp;
        <code>μ<sub>s</sub> = √[n(n + 2)] · μ<sub>B</sub></code>; &nbsp;&nbsp;
        <code>Δ<sub>f</sub>H°(MX<sub>ν</sub>) = Δ<sub>sub</sub>H° + ∑I +</code> ${frac('ν', '2')}<code>D(X₂) + ν·Δ<sub>eg</sub>H − U<sub>L</sub></code>
      `,
      symbolsHtml: '<code>BO</code>: bậc liên kết cộng hóa trị MO; <code>N<sub>b</sub>, N<sub>a</sub></code>: tổng electron trong MO liên kết và MO phản liên kết (<code>*</code>); <code>n</code>: số electron độc thân; <code>μ<sub>B</sub></code>: magneton Bohr; <code>U<sub>L</sub> &gt; 0</code>: năng lượng phân ly mạng lưới tinh thể ion thành các ion tự do ở pha khí (kJ/mol).',
      operationHtml: 'Trong các phân tử hai nguyên tử chu kỳ 2 có tổng electron <code>≤ 14</code> (<code>Li₂ → N₂</code>), sự trộn lẫn đối xứng <code>2s–2p</code> đẩy mức <code>σ<sub>2p<sub>z</sub></sub></code> lên trên cặp suy biến <code>(π<sub>2p<sub>x</sub></sub> = π<sub>2p<sub>y</sub></sub>)</code>; từ <code>O₂</code> trở đi (<code>≥ 15 e</code>) trật tự trở về <code>σ<sub>2p<sub>z</sub></sub> &lt; π<sub>2p</sub></code>. Đối với tinh thể ion, chu trình Born–Haber khép kín định luật Hess giữa nhiệt tạo thành thực nghiệm với các bước nguyên tử hóa, ion hóa pha khí và giếng thế tĩnh điện mạng lưới <code>U<sub>L</sub></code>.',
      applicationsHtml: 'Thiết kế bình tái sinh dưỡng khí superoxit <code>KO₂</code> cho tàu ngầm – trạm vũ trụ, đo phổ cộng hưởng từ spin electron (ESR) xác định gốc tự do, chế tạo gạch gốm chịu lửa <code>MgO</code> lò luyện thép và dự đoán tính bền nhiệt động của các trạng thái oxi hóa lạ.',
      examFormulas: {
        1: '<b>Bài 1 (Ion superoxit O₂⁻):</b> Thêm <code>1 e</code> vào mức phản liên kết <code>(π*<sub>2p</sub>)²</code> của <code>O₂</code> thành <code>(π*<sub>2p</sub>)³</code> làm bậc liên kết giảm từ <code>2.0</code> xuống <code>BO = (8 − 5)/2 = 1.5</code>.',
        2: '<b>Bài 2 (Từ tính của đibo B₂):</b> Nhờ trộn <code>2s–2p</code>, 2 electron hóa trị ngoài cùng chia đều vào <code>(π<sub>2p<sub>x</sub></sub>)¹(π<sub>2p<sub>y</sub></sub>)¹</code> theo quy tắc Hund (<code>n = 2</code>) cho <code>μ<sub>s</sub> = √8 ≈ 2.83 μ<sub>B</sub></code>.',
        3: '<b>Bài 3 (Chu trình Born–Haber MgO):</b> Nhớ lấy <code>½ D(O=O) = +249 kJ/mol</code> và giữ dấu dương thu nhiệt của <code>Δ<sub>eg</sub>H₂(O⁻ → O²⁻) = +798 kJ/mol</code> để tìm <code>U<sub>L</sub> = 3845 kJ/mol</code>.',
        4: '<b>Bài 4 (Nghịch lý muối giả định MgCl):</b> Dù <code>Δ<sub>f</sub>H°(MgCl, r) = −125 kJ/mol &lt; 0</code>, phản ứng tự oxi hóa – khử <code>2MgCl(r) ⟶ Mg(r) + MgCl₂(r)</code> tỏa nhiệt dữ dội <code>−392 kJ/mol</code> khiến <code>MgCl</code> phân hủy tức khắc.'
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
    307: {
      name: 'Tính Chất Tập Hợp Dung Dịch Loãng (ΔTf, ΔTb, Π), Hệ Số Van \'t Hoff i & Cân Bằng Đime Hóa',
      formulaHtml: `
        <code>ΔT<sub>f</sub> = i · K<sub>f</sub> · b</code>; &nbsp;&nbsp;
        <code>Π = i · C · R · T</code>; &nbsp;&nbsp;
        <b>Điện ly ν ion:</b> <code>i = 1 + (ν − 1)α</code>; &nbsp;&nbsp;
        <b>Liên hợp m-me:</b> <code>i = 1 − (1 −</code> ${frac('1', 'm')}<code>)β</code>
      `,
      symbolsHtml: '<code>ΔT<sub>f</sub> = T°<sub>f</sub> − T<sub>f</sub></code>: độ hạ điểm đông đặc (°C hoặc K); <code>K<sub>f</sub></code>: hằng số nghiệm lạnh đặc trưng riêng cho từng dung môi (°C·kg/mol); <code>b</code>: nồng độ molan (mol chất tan / kg dung môi nguyên chất); <code>Π</code>: áp suất thẩm thấu (atm); <code>i</code>: hệ số Van \'t Hoff; <code>α, β</code>: độ điện ly và độ liên hợp phân tử.',
      operationHtml: 'Trong dung dịch loãng của chất tan không bay hơi, sự tăng entropy trộn lẫn hạ thấp thế hóa học của dung môi lỏng (<code>μ<sub>dm</sub> = μ°<sub>dm</sub> + RT ln x<sub>dm</sub></code>), làm hạ điểm đông đặc, tăng điểm sôi và sinh ra áp suất thẩm thấu qua màng bán thấm. Mọi tính chất tập hợp chỉ phụ thuộc vào <b>tổng số lượng tiểu phân chất tan thực tế</b> trong một đơn vị dung môi/dung dịch chứ không phụ thuộc vào bản chất hóa học của từng hạt.',
      applicationsHtml: 'Pha dung dịch chống đông két nước ô tô và chất phá băng đường băng máy bay, xác định phân tử khối đại phân tử protein/enzyme (kDa) bằng thẩm thấu kế màng, pha dung dịch truyền tĩnh mạch đẳng trương <code>0.9% NaCl</code> (~<code>308 mOsm/L</code>) và khử mặn nước biển bằng thẩm thấu ngược (RO).',
      examFormulas: {
        1: '<b>Bài 1 (Chống đông etylen glicol):</b> Chất không điện ly (<code>i = 1</code>) trong <code>m<sub>dm</sub> (kg)</code> nước: <code>b = ΔT<sub>f</sub> ÷ K<sub>f</sub></code> và <code>m<sub>ct</sub> = b · m<sub>dm</sub> · M</code>.',
        2: '<b>Bài 2 (Osmometry đo M enzyme):</b> Đồng bộ <code>(L, atm, K)</code> với <code>R = 0.0820</code> để tính <code>M = (m · R · T) ÷ (Π · V)</code> rồi chia <code>1000</code> sang <code>kDa</code>.',
        3: '<b>Bài 3 (Độ điện ly axit yếu HA):</b> Với <code>ν = 2</code> (<code>HA ⇌ H⁺ + A⁻</code>), hệ số Van \'t Hoff là <code>i = 1 + α = ΔT<sub>f</sub> ÷ (K<sub>f</sub> · b)</code>.',
        4: '<b>Bài 4 (Đime hóa CH₃COOH trong benzen):</b> Cứ <code>2</code> monome chập thành <code>1</code> đime (<code>m = 2</code>) nên <code>i = 1 − β/2 &lt; 1</code>, suy ra <code>β = 2(1 − i)</code>.'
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
     HỒ SƠ SƯ PHẠM SÂU 6 TRỤ CỘT CẤP ĐỘ 3 (301..308 — THEO LỘ TRÌNH CĐ 01..08)
     ======================================================================== */
  window.DEEP_PEDAGOGY_LEVEL_3 = {
    301: {
      theoryConditionsHtml: 'Công thức cầu cứng tiếp xúc chỉ áp dụng dọc theo <b>hướng có mật độ nguyên tử dày đặc nhất</b> của từng kiểu mạng (cạnh <code>a</code> cho SC; đường chéo chính <code>a√3</code> cho BCC; đường chéo mặt <code>a√2</code> cho FCC; <code>¼</code> đường chéo chính cho mạng kim cương). Với tinh thể ion (<code>NaCl, CsCl, ZnS</code>), phải kiểm tra tỉ số bán kính <code>r₊ / r₋</code> để đảm bảo các anion không chạm nhau trước khi chạm cation!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Khi nung thép qua <code>912 °C</code>, mạng sắt chuyển từ <code>α-Fe</code> (BCC, đặc khít 68%) sang <code>γ-Fe</code> (FCC, đặc khít 74%) nhưng hốc bát diện trong FCC lại to hơn hốc tứ diện trong BCC, giúp hòa tan tới <code>2.14%</code> khối lượng Cacbon để tôi thép Martensite siêu cứng!',
      problems: {
        1: {
          howToThinkHtml: 'Thấy từ khóa <i>"lập phương tâm diện (FCC)"</i> và <i>"bán kính r → tìm khối lượng riêng ρ"</i>: vẽ nhanh một mặt hình vuông của ô lập phương với 1 vòng tròn ở tâm mặt và 4 góc tư vòng tròn ở 4 đỉnh để nhìn thấy ngay tam giác vuông cân <code>a√2 = 4r</code> mà không bao giờ phải học vẹt!',
          theoryApplyHtml: 'Trong mô hình quả cầu cứng đồng nhất của mạng <b>FCC</b> (số phối trí <code>CN = 12</code>, độ đặc khít cực đại Kepler <code>74.05%</code>), điều kiện tiếp xúc vật lý chỉ xảy ra dọc đường chéo mặt <code>a√2 = 4r</code> (trên cạnh luôn có khe hở <code>a − 2r ≈ 0.828r &gt; 0</code>). Thay đồng thời <code>Z = 4</code> và bán kính đã quy đổi chuẩn CGS <code>r = 1.28 × 10⁻⁸ cm</code> vào <code>ρ = (Z · M) ÷ (Nₐ · a³)</code> giúp khử hoàn toàn sai số thứ nguyên bậc ba.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Hãy chứng minh rằng nếu chèn thêm nguyên tử nhỏ (như Cacbon) vừa khít vào tâm <b>hốc bát diện</b> của mạng đồng FCC mà không làm giãn mạng, bán kính tối đa của nguyên tử chèn là <code>r<sub>hốc</sub> = (√2 − 1)r ≈ 0.414r</code>.',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Định vị hình học hốc bát diện trong mạng FCC:</b> Tâm hốc bát diện lớn nhất nằm tại chính tâm khối lập phương (hoặc trung điểm mỗi cạnh <code>a</code>), cách đều <code>6</code> nguyên tử <code>Cu</code> bao quanh một đoạn <code>a ÷ 2</code> nên điều kiện tiếp xúc vừa khít không giãn mạng là <code>2r + 2r<sub>hốc</sub> = a</code>.</li><li><b>Khử hằng số mạng a theo bán kính cầu chủ r:</b> Thế hệ thức đường chéo mặt FCC <code>a = 2√2 · r</code> vào phương trình cạnh <code>a</code> rồi chia hai vế cho <code>2</code>.</li></ul><div class="math-block">r + r<sub>hốc</sub> = <span class="m-frac"><span class="num">a</span><span class="den">2</span></span> = √2 · r ⟹ r<sub>hốc</sub> = <b>(√2 − 1)r ≈ 0.414r</b> &nbsp;(với Cu: r<sub>hốc</sub> ≈ 53.0 pm)</div><p><b>Kiểm chứng hóa học:</b> Tỉ số <code>0.414</code> chính là giới hạn bán kính Pauling tối thiểu của số phối trí bát diện <code>CN = 6</code>, lớn gần gấp đôi hốc tứ diện (<code>0.225r</code>) của cùng mạng FCC.</p>'
        },
        2: {
          howToThinkHtml: 'Với hợp chất khí hiếm hoặc nguyên tố chu kỳ ≥ 3 (<code>P, S, Cl, Br, I, Xe</code>), tuyệt đối không ép quy tắc bát tử 8 electron lên nguyên tử trung tâm! Hãy đếm electron hóa trị gốc của nguyên tử trung tâm rồi trừ đi số electron cần cấp để bão hòa bát tử cho các nguyên tử biên (<code>1e</code> cho mỗi <code>F/Cl</code>, <code>2e</code> cho mỗi nối đôi oxy).',
          theoryApplyHtml: 'Điều kiện hợp lệ của mô hình <b>VSEPR</b> <code>AXₙEₘ</code> cho nguyên tố chu kỳ 5 (<code>Xe</code> mở rộng vỏ hóa trị) là mọi liên kết bội (<code>Xe=O</code> gồm <code>1σ + 1π</code>) chỉ được tính là <b>1 miền không gian điện tử</b> duy nhất. Do lực đẩy <code>E–E &gt; E–X &gt; X–X</code>, các cặp tự do <code>E</code> ưu tiên chiếm mặt xích đạo lưỡng tháp tam giác (<code>XeF₂</code>: <code>AX₂E₃</code> thẳng, <code>μ = 0</code>) hoặc đối đỉnh <i>trans</i> bát diện (<code>XeF₄</code>: <code>AX₄E₂</code> vuông phẳng, <code>μ = 0</code>), còn <code>XeO₃</code> (<code>AX₃E₁</code>) có hình chóp tam giác phân cực mạnh.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Hãy xác định công thức VSEPR <code>AXₙEₘ</code>, số cặp electron tự do trên <code>Xe</code> và dạng hình học phân tử của <code>XeOF₄</code> cùng <code>XeO₂F₂</code> (Đáp số: <code>XeOF₄</code> thuộc kiểu <code>AX₅E₁</code>, <code>E = 1</code>, chóp đáy vuông; <code>XeO₂F₂</code> thuộc kiểu <code>AX₄E₁</code>, <code>E = 1</code>, hình bập bênh <i>seesaw</i> với hai oxy nối đôi nằm ở mặt xích đạo!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Phân tích miền electron trên Xe (8e hóa trị):</b> Trong <code>XeOF₄</code>, <code>Xe</code> dùng <code>2e</code> cho nối đôi <code>Xe=O</code> và <code>4e</code> cho <code>4</code> liên kết <code>Xe–F</code>, còn dư <code>(8 − 6) ÷ 2 = 1</code> cặp tự do (<code>AX₅E₁</code>, tổng <code>SN = 6</code> khung bát diện). Trong <code>XeO₂F₂</code>, <code>Xe</code> dùng <code>4e</code> cho <code>2</code> nối đôi <code>Xe=O</code> và <code>2e</code> cho <code>2</code> liên kết <code>Xe–F</code>, còn dư <code>(8 − 6) ÷ 2 = 1</code> cặp tự do (<code>AX₄E₁</code>, khung lưỡng tháp tam giác).</li><li><b>Định vị lập thể cực tiểu lực đẩy VSEPR:</b> Cặp tự do <code>E</code> và nối đôi <code>Xe=O</code> giàu mật độ điện tử ưu tiên chiếm mặt phẳng xích đạo rộng rãi (<code>120°</code>).</li></ul><div class="math-block"><b>XeOF₄: AX₅E₁</b> (E = 1, <b>chóp đáy vuông</b>) &nbsp;;&nbsp; <b>XeO₂F₂: AX₄E₁</b> (E = 1, <b>bập bênh <i>seesaw</i></b>, 2 O ở xích đạo)</div><p><b>Kiểm chứng hóa học:</b> Cả hai phân tử đều bất đối xứng không gian nên đều có mômen lưỡng cực điện khác không (<code>μ &gt; 0</code>), khớp phổ vi sóng pha khí.</p>'
        },
        3: {
          howToThinkHtml: 'Thấy mạng <i>lập phương tâm khối (BCC)</i>: tưởng tượng quả cầu nằm lơ lửng ở chính tâm căn phòng hình lập phương chạm vào 8 góc phòng ⇒ trục nối thẳng tâm là đường chéo xuyên không gian <code>a√3 = 4r</code>.',
          theoryApplyHtml: 'Đặc trưng biên của mạng <b>lập phương tâm khối (BCC)</b> (<code>Z = 2</code>, số phối trí <code>CN = 8</code>, độ đặc khít <code>π√3 ÷ 8 ≈ 68.02%</code>) là quả cầu tâm khối đẩy 8 quả cầu đỉnh tách rời nhau trên cả cạnh (<code>a &gt; 2r</code>) lẫn đường chéo mặt (<code>a√2 &gt; 2r</code>), khiến phương tiếp xúc cầu cứng duy nhất nằm dọc đường chéo chính không gian <code>D = a√3 = 4r</code>. Vì hệ thức <code>r = (a√3) ÷ 4</code> thuần nhất bậc nhất theo độ dài, thay trực tiếp <code>a = 286.6 pm</code> cho ngay <code>r = 124.1 pm</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Từ hằng số mạng <code>a = 286.6 pm = 2.866 × 10⁻⁸ cm</code> và <code>M(Fe) = 55.85 g/mol</code>, hãy tính khối lượng riêng lý thuyết của <code>α-Fe</code> ở nhiệt độ phòng và giải thích vì sao khi nung sắt vượt qua <code>912 °C</code> sang pha <code>γ-Fe</code> (FCC), thể tích khối sắt lại co rút đột ngột ~<code>1%</code> (Đáp số: <code>ρ = 7.87 g/cm³</code>; chuyển từ BCC đặc khít <code>68.0%</code> sang FCC đặc khít <code>74.0%</code> làm các nguyên tử xếp chặt hơn nên thể tích co lại!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Tính khối lượng riêng lý thuyết của α-Fe (BCC, Z = 2):</b> Đổi <code>a = 286.6 pm = 2.866 × 10⁻⁸ cm ⇒ a³ = 2.3541 × 10⁻²³ cm³</code> và thay cùng <code>M(Fe) = 55.85 g/mol</code> vào biểu thức <code>ρ = (Z · M) ÷ (Nₐ · a³)</code>.</li><li><b>Giải thích sự co rút thể tích ~1% tại 912 °C:</b> Chuyển pha thù hình <code>α-Fe (BCC)</code> <span class="chem-arrow"><span class="cond">912 °C</span><span class="arr">⟶</span></span> <code>γ-Fe (FCC)</code> nâng số phối trí từ <code>8</code> lên <code>12</code> và tăng độ đặc khít từ <code>68.02%</code> lên <code>74.05%</code>.</li></ul><div class="math-block">ρ(α-Fe) = <span class="m-frac"><span class="num">2 × 55.85</span><span class="den">6.022 × 10²³ × (2.866 × 10⁻⁸)³</span></span> ≈ <b>7.88 g/cm³</b> &nbsp;(thực nghiệm CRC: <b>7.87 g/cm³</b>)</div><p><b>Kiểm chứng hóa học:</b> Dù bán kính nguyên tử Fe ở <code>912 °C</code> tăng nhẹ khi số phối trí tăng từ 8 lên 12, bước nhảy độ đặc khít <code>+6%</code> từ BCC sang FCC vẫn thắng thế khiến thể tích riêng của khối sắt co lại đột ngột ~<code>1%</code>.</p>'
        },
        4: {
          howToThinkHtml: 'Chia ô lập phương cạnh <code>a</code> thành <code>8</code> ô lập phương nhỏ cạnh <code>a/2</code> (giống 8 khối Rubik 2×2×2): trong mạng kim cương, cứ 2 ô nhỏ kề mặt thì 1 ô có nguyên tử ở tâm và 1 ô để trống (4 ô đầy, 4 ô trống). Cách nhìn 8 ô nhỏ này giúp thấy ngay cả <code>Z = 8</code> lẫn <code>2r = ½(a/2)√3 = a√3 / 4</code>!',
          theoryApplyHtml: 'Trong tinh thể cộng hóa trị định hướng tứ diện <code>sp³</code> kiểu <b>kim cương</b> (<code>C, Si, Ge, α-Sn</code>), số phối trí giảm xuống <code>CN = 4</code> và khoảng cách tiếp xúc bị khóa tại <code>1/4</code> đường chéo chính (<code>2r = a√3 ÷ 4 ⇒ r/a = √3 ÷ 8</code>) với <code>Z = 8</code> nguyên tử/ô cơ sở. Khi lập tỉ số thể tích không thứ nguyên <code>P = [Z · (4/3)πr³] ÷ a³</code>, đại lượng <code>a³</code> triệt tiêu hoàn toàn, để lại hằng số hình học phổ quát <code>P = π√3 ÷ 16 ≈ 34.01%</code> độc lập với bán kính nguyên tử.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Biết hằng số mạng tinh thể của Silic bán dẫn siêu tinh khiết ở <code>298 K</code> là <code>a = 543.1 pm</code> và <code>M(Si) = 28.09 g/mol</code>, hãy tính độ dài liên kết cộng hóa trị <code>Si–Si</code> và khối lượng riêng của tấm wafer Silic (Đáp số: <code>d(Si–Si) = a√3 ÷ 4 = 235.2 pm</code> và <code>ρ = (8 × 28.09) ÷ [6.022 × 10²³ × (5.431 × 10⁻⁸)³] = 2.33 g/cm³</code>).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Độ dài liên kết cộng hóa trị Si–Si:</b> Trong ô mạng kiểu kim cương (<code>Z = 8</code>), tâm nguyên tử ở hốc tứ diện cách đỉnh gần nhất đúng <code>1/4</code> đường chéo chính không gian <code>a√3</code>.</li><li><b>Khối lượng riêng tấm wafer Silic:</b> Quy đổi <code>a = 543.1 pm = 5.431 × 10⁻⁸ cm ⇒ a³ = 1.6019 × 10⁻²² cm³</code> và thay <code>Z = 8, M = 28.09 g/mol</code>.</li></ul><div class="math-block">d(Si–Si) = <span class="m-frac"><span class="num">543.1 × √3</span><span class="den">4</span></span> = <b>235.2 pm</b> &nbsp;;&nbsp; ρ(Si) = <span class="m-frac"><span class="num">8 × 28.09</span><span class="den">6.022 × 10²³ × (5.431 × 10⁻⁸)³</span></span> = <b>2.33 g/cm³</b></div><p><b>Kiểm chứng hóa học:</b> Độ đặc khít thấp (<code>34.0%</code>) của mạng tứ diện <code>sp³</code> giải thích vì sao khi Silic nóng chảy (phá vỡ khung tứ diện rỗng sang phối trí sát hơn), khối lượng riêng pha lỏng lại lớn hơn pha rắn (giống nước đá!).</p>'
        }
      }
    },
    308: {
      theoryConditionsHtml: 'Ranh giới chuyển đổi giữa giản đồ MO <b>có trộn lẫn <code>2s–2p</code></b> (<code>π<sub>2p</sub> &lt; σ<sub>2p<sub>z</sub></sub></code>) và giản đồ MO <b>không trộn lẫn</b> (<code>σ<sub>2p<sub>z</sub></sub> &lt; π<sub>2p</sub></code>) đối với phân tử đồng hạch chu kỳ 2 nằm chính xác giữa <code>N₂</code> (<code>14 e</code>) và <code>O₂</code> (<code>16 e</code>). Trong chu trình Born–Haber, cần phân biệt tuyệt đối hai quy ước quốc tế: <b>Ái lực electron <code>EA</code></b> (định nghĩa theo chiều bứt electron khỏi <code>X⁻(k) → X(k) + e⁻</code> nên <code>EA₁(Cl) &gt; 0</code>) và <b>Enthalpy gắn electron <code>Δ<sub>eg</sub>H</code></b> (chiều <code>X(k) + e⁻ → X⁻(k)</code>, tại <code>0 K</code> có <code>Δ<sub>eg</sub>H = −EA</code>!).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Năm 1962, nhà hóa học Neil Bartlett nhận thấy năng lượng ion hóa đầu tiên của phân tử <code>O₂</code> tạo <code>O₂⁺</code> (bứt electron phản liên kết <code>π*<sub>2p</sub></code> làm tăng bậc liên kết từ <code>2.0</code> lên <code>2.5</code>, <code>I₁ = +1175 kJ/mol</code>, tạo muối đỏ <code>O₂⁺[PtF₆]⁻</code>) gần như bằng đúng <code>I₁(Xe) = +1170 kJ/mol</code> — từ đó tổng hợp thành công hợp chất khí hiếm đầu tiên <code>Xe⁺[PtF₆]⁻</code>, lật đổ định kiến "khí trơ tuyệt đối" suốt nửa thế kỷ!',
      problems: {
        1: {
          howToThinkHtml: 'Khi xét chuỗi <code>O₂⁺, O₂, O₂⁻, O₂²⁻</code>: giữ cố định lõi <code>8</code> electron liên kết và <code>2</code> electron phản liên kết <code>σ*<sub>2s</sub></code>; chỉ cần theo dõi xem mức phản liên kết biên <code>(π*<sub>2p</sub>)<sup>k</sup></code> đang chứa mấy electron (<code>k = 1, 2, 3, 4</code>) để suy ngay <code>BO = (6 − k) ÷ 2</code>!',
          theoryApplyHtml: 'Điều kiện biên của giản đồ <b>LCAO–MO không đảo mức</b> áp dụng cho các phân tử và ion đồng hạch cuối chu kỳ 2 có điện tích hạt nhân hiệu dụng lớn (<code>Z ≥ 8</code>, tổng electron phân tử <code>≥ 15 e</code> như họ <code>O₂⁺, O₂, O₂⁻, O₂²⁻, F₂</code>), giữ trật tự chuẩn <code>σ<sub>2p<sub>z</sub></sub> &lt; π<sub>2p</sub> &lt; π*<sub>2p</sub></code>. Electron thứ 13 (hóa trị) của <code>O₂⁻</code> đi vào mức phản liên kết <code>π*<sub>2p</sub></code> nâng <code>N<sub>a</sub></code> lên <code>5</code> (giữ <code>N<sub>b</sub> = 8</code>), hạ bậc liên kết xuống <code>BO = 1.5</code> và tuân thủ quy luật đơn điệu <code>d(O₂⁺) &lt; d(O₂) &lt; d(O₂⁻) &lt; d(O₂²⁻)</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Trong 4 tiểu phân <code>O₂⁺, O₂, O₂⁻, O₂²⁻</code>, tiểu phân nào có tính <b>nghịch từ</b> (không bị nam châm hút)? (Đáp số: Chỉ duy nhất ion peroxit <code>O₂²⁻</code> vì mức <code>(π*<sub>2p</sub>)⁴</code> đã ghép đôi kín hoàn toàn <code>n = 0</code>; cả 3 tiểu phân còn lại đều thuận từ!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Kiểm tra sự lấp đầy mức phản liên kết suy biến kép (π*<sub>2p<sub>x</sub></sub>, π*<sub>2p<sub>y</sub></sub>):</b> Bốn tiểu phân chỉ khác nhau số electron trên mức biên <code>(π*<sub>2p</sub>)<sup>k</sup></code> (tối đa chứa <code>4</code> electron): <code>O₂⁺</code> có <code>k = 1 (n = 1)</code>; <code>O₂</code> có <code>k = 2 (n = 2, Hund)</code>; <code>O₂⁻</code> có <code>k = 3 (n = 1)</code>; <code>O₂²⁻</code> có <code>k = 4 (n = 0)</code>.</li><li><b>Kết luận từ tính:</b> Chỉ tiểu phân có tổng số electron độc thân <code>n = 0</code> mới mang tính nghịch từ.</li></ul><div class="math-block">O₂²⁻ : (σ<sub>2s</sub>)²(σ*<sub>2s</sub>)²(σ<sub>2p<sub>z</sub></sub>)²(π<sub>2p</sub>)⁴<b>(π*<sub>2p</sub>)⁴</b> ⟹ n = 0, μ<sub>s</sub> = 0 ⟹ <b>Chỉ duy nhất O₂²⁻ nghịch từ</b></div><p><b>Kiểm chứng hóa học:</b> Khi <code>O₂²⁻</code> đạt <code>(π*<sub>2p</sub>)⁴</code>, bậc liên kết giảm về <code>BO = (8 − 6) ÷ 2 = 1.0</code> (liên kết đơn <code>–O–O–</code> kém bền của muối peroxit <code>Na₂O₂, BaO₂</code>).</p>'
        },
        2: {
          howToThinkHtml: 'Gặp các phân tử đầu chu kỳ 2 (<code>B₂, C₂, N₂</code>): kiểm tra ngay tổng số electron! Với <code>B₂</code> (<code>10 e ≤ 14 e</code>), vẽ cặp hai gạch ngang song song <code>π<sub>2p</sub></code> nằm <b>dưới</b> một gạch <code>σ<sub>2p<sub>z</sub></sub></code> trước khi thả từng electron vào theo quy tắc Hund.',
          theoryApplyHtml: 'Điều kiện biên quyết định từ tính của <code>B₂</code> (tổng <code>10 e ≤ 14 e</code>) là <b>hiệu ứng trộn lẫn đối xứng <code>2s–2p</code></b>: tương tác đẩy giữa hai orbital cùng đối xứng <code>σ<sub>g</sub>(2s)</code> và <code>σ<sub>g</sub>(2p<sub>z</sub>)</code> nâng mức <code>σ<sub>2p<sub>z</sub></sub></code> lên cao hơn cặp suy biến kép <code>(π<sub>2p<sub>x</sub></sub> = π<sub>2p<sub>y</sub></sub>)</code>. Nhờ vậy 2 electron hóa trị ngoài cùng tuân theo quy tắc Hund đứng độc thân song song <code>(π<sub>2p<sub>x</sub></sub>)¹(π<sub>2p<sub>y</sub></sub>)¹</code> (trạng thái cơ bản triplet <code>³Σ<sub>g</sub>⁻</code>, <code>n = 2</code>), tạo mômen từ chỉ do spin <code>μ<sub>s</sub> = √[2(2 + 2)] = √8 ≈ 2.83 μ<sub>B</sub></code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu phân tử <code>C₂</code> (<code>8</code> e hóa trị, nghịch từ, <code>BO = 2</code>) nhận thêm <code>2</code> electron tạo ion đicacbua <code>C₂²⁻</code> (có mặt trong đất đèn canxi cacbua <code>CaC₂</code>), bậc liên kết và từ tính của <code>C₂²⁻</code> là bao nhiêu? (Đáp số: Đẳng điện tử với <code>N₂</code> nên <code>BO = 3.0</code>, liên kết ba bền vững và nghịch từ <code>μ<sub>s</sub> = 0</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Cấu hình MO có trộn lẫn 2s–2p của C₂²⁻:</b> Phân tử <code>C₂ (8e hóa trị)</code> nhận thêm <code>2e</code> tạo anion <code>C₂²⁻</code> có tổng cộng <code>10</code> electron hóa trị (tổng <code>14e</code> toàn ion, đẳng điện tử với phân tử <code>N₂</code> và <code>CN⁻, CO</code>).</li><li><b>Tính bậc liên kết và mômen từ spin:</b> Hai electron mới điền kín mức liên kết <code>(σ<sub>2p<sub>z</sub></sub>)²</code> nâng tổng electron liên kết lên <code>N<sub>b</sub> = 8</code> (giữ <code>N<sub>a</sub> = 2</code> ở <code>σ*<sub>2s</sub></code>).</li></ul><div class="math-block">C₂²⁻ : (σ<sub>2s</sub>)²(σ*<sub>2s</sub>)²(π<sub>2p</sub>)⁴(σ<sub>2p<sub>z</sub></sub>)² ⟹ <b>BO = <span class="m-frac"><span class="num">8 − 2</span><span class="den">2</span></span> = 3.0</b> &nbsp;;&nbsp; n = 0 ⟹ <b>Nghịch từ (μ<sub>s</sub> = 0)</b></div><p><b>Kiểm chứng hóa học:</b> Bậc liên kết <code>3.0</code> khẳng định sự tồn tại của liên kết ba <code>[⁻C≡C⁻]</code> trong canxi cacbua <code>CaC₂</code>, khi thủy phân với nước sinh ra thẳng axetilen <code>HC≡CH</code>.</p>'
        },
        3: {
          howToThinkHtml: 'Trước khi bấm máy bất kỳ bài Born–Haber nào, kiểm tra 3 chốt an toàn: (1) Hệ số phân số trước <code>D(X₂)</code> để tạo đúng số nguyên tử <code>X</code> trong công thức muối; (2) Dấu thu nhiệt dương <code>+</code> của mọi <code>Iₖ</code> và <code>Δ<sub>eg</sub>H₂</code>; (3) Đề hỏi <code>U<sub>L</sub> &gt; 0</code> (phân ly) hay <code>Δ<sub>lat</sub>H° &lt; 0</code> (kết tụ)!',
          theoryApplyHtml: 'Tính hợp lệ nhiệt động của chu trình <b>Born–Haber</b> dựa trên định luật Hess cho hàm trạng thái Enthalpy tại cùng điều kiện chuẩn (<code>298 K, 1 bar</code>), đòi hỏi đồng bộ hệ số hợp thức nguyên tử hóa (<code>½ D(O=O) = +249 kJ/mol</code> cho <code>1 mol O(k)</code>) và quy ước <code>U<sub>L</sub> &gt; 0</code> theo chiều phân ly mạng rắn thành ion khí. Bước gắn electron thứ hai <code>O⁻(k) + e⁻ ⟶ O²⁻(k)</code> thu nhiệt rất mạnh (<code>+798 kJ/mol</code>) do lực đẩy Coulomb giữa hai điện tích âm, được bù đắp bởi hiệu tọa độ enthalpy <code>U<sub>L</sub> = H(ion khí) − H(tinh thể rắn) = (+3243) − (−602) = 3845 kJ/mol</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu xét muối canxi clorua <code>CaCl₂(r)</code>, trong chu trình Born–Haber cần nhân hệ số mấy trước <code>D(Cl–Cl)</code> và trước <code>Δ<sub>eg</sub>H(Cl)</code>? (Đáp số: Cần <code>2 mol Cl(k)</code> nên dùng trọn <code>1 × D(Cl–Cl)</code> và nhân <code>2 × Δ<sub>eg</sub>H(Cl)</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Viết phương trình tạo thành chuẩn 1 mol CaCl₂(r):</b> Xuất phát từ các đơn chất bền ở <code>298 K, 1 bar</code> là <code>Ca(r) + Cl₂(k)</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>CaCl₂(r)</code>, ta cần tạo ra đúng <code>1 mol Ca²⁺(k)</code> và <code>2 mol Cl⁻(k)</code>.</li><li><b>Xác định hệ số tỉ lượng từng bước:</b> Phá vỡ trọn vẹn <code>1 mol</code> phân tử <code>Cl₂(k)</code> đã sinh ngay <code>2 mol</code> nguyên tử <code>Cl(k)</code>, sau đó cả <code>2 mol Cl(k)</code> này đều nhận electron thành <code>2 mol Cl⁻(k)</code>.</li></ul><div class="math-block">Δ<sub>f</sub>H°(CaCl₂) = Δ<sub>sub</sub>H°(Ca) + I₁ + I₂ + <b>1 × D(Cl–Cl)</b> + <b>2 × Δ<sub>eg</sub>H(Cl)</b> − U<sub>L</sub>(CaCl₂)</div><p><b>Kiểm chứng hóa học:</b> Sai lầm kinh điển nhất khi giải <code>MX₂</code> là quen tay nhân <code>½ D(Cl–Cl)</code> như muối <code>MX (NaCl)</code> hoặc quên nhân <code>2</code> cho <code>Δ<sub>eg</sub>H(Cl)</code>!</p>'
        },
        4: {
          howToThinkHtml: 'Đừng bao giờ đánh đồng <i>"Δ<sub>f</sub>H° &lt; 0"</i> với <i>"hợp chất tồn tại bền vững"</i>! Một trạng thái oxi hóa trung gian chỉ bền nếu nó không tự phân hủy thành trạng thái oxi hóa thấp hơn và cao hơn kề hai bên nó (<code>2 M⁺ → M⁰ + M²⁺</code>).',
          theoryApplyHtml: 'Tiêu chuẩn bền nhiệt động thực sự của một hợp chất ở số oxi hóa trung gian không chỉ là <code>Δ<sub>f</sub>H° &lt; 0</code> so với đơn chất, mà còn phải bền đối với <b>phản ứng tự oxi hóa – khử (disproportionation)</b> sang hai bậc lân cận! Với hệ toàn pha rắn <code>2MgCl(r) ⟶ Mg(r) + MgCl₂(r)</code> có <code>T·Δ<sub>r</sub>S° ≈ 0</code>, tổ hợp định luật Hess <code>Δ<sub>r</sub>H° = Δ<sub>f</sub>H°(MgCl₂, r) − 2·Δ<sub>f</sub>H°(MgCl, r) = −642 − 2(−125) = −392 kJ/mol ≪ 0</code> chứng minh giếng thế mạng lưới sâu vượt trội của <code>MgCl₂</code> khiến <code>MgCl</code> phân hủy tức thời.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Vì sao hợp chất <code>MgCl₃(r)</code> chứa ion <code>Mg³⁺</code> cũng không thể tồn tại dù năng lượng mạng lưới của <code>Mg³⁺(Cl⁻)₃</code> còn lớn hơn cả <code>MgCl₂</code>? (Đáp số: Vì electron thứ 3 của Magie phải bứt ra từ vỏ lõi khí hiếm kín <code>2p⁶</code> với <code>I₃(Mg) = +7733 kJ/mol</code> quá khổng lồ, không năng lượng mạng lưới nào bù đắp nổi!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Rào cản năng lượng ion hóa thứ ba I₃(Mg):</b> Nguyên tử <code>Mg (1s²2s²2p⁶3s²)</code> sau khi nhường 2 electron hóa trị <code>3s²</code> đã đạt vỏ lõi khí hiếm Neon <code>2p⁶</code> cực kỳ bền chặt; muốn tạo <code>Mg³⁺(k)</code> phải bứt electron từ lớp trong <code>n = 2</code> tiêu tốn tới <code>I₃(Mg) = +7733 kJ/mol</code> (lớn gấp hơn 5 lần <code>I₂ = +1451 kJ/mol</code>!).</li><li><b>Cân đối nhiệt động chu trình Born–Haber:</b> Phần tăng thêm của năng lượng mạng lưới từ <code>MgCl₂</code> lên <code>MgCl₃</code> không thể bù đắp nổi khoản thu nhiệt khổng lồ <code>+7733 kJ/mol</code>.</li></ul><div class="math-block">Δ<sub>f</sub>H°(MgCl₃, r) ≫ +3000 kJ/mol &gt; 0 ⟹ <b>MgCl₃(r) bất khả tồn tại nhiệt động</b></div><p><b>Kiểm chứng hóa học:</b> Đối lập hoàn toàn với <code>MgCl</code> (có <code>Δ<sub>f</sub>H° &lt; 0</code> nhưng chết vì tự phân hủy sang <code>Mg + MgCl₂</code>), <code>MgCl₃</code> chết ngay từ bước tạo thành rất dương so với <code>MgCl₂ + ½Cl₂</code>!</p>'
        }
      }
    },
    302: {
      theoryConditionsHtml: 'Quy đổi nguyên tử chỉ hợp lệ khi bảo toàn đồng thời <b>số mol từng nguyên tố</b> và <b>trạng thái số oxi hóa cuối cùng đã xác định rõ</b>. Khi axit thiếu hoặc còn kim loại dư sau phản ứng (ví dụ còn bột <code>Cu</code> hoặc <code>Fe</code> không tan), muối sắt trong dung dịch bắt buộc là <code>Fe²⁺</code> chứ không phải <code>Fe³⁺</code>!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Quy trình luyện đồng flash-smelting hiện đại tận dụng chính nhiệt tỏa ra khi oxi hóa phần <code>Fe</code> và <code>S</code> trong quặng cancopirit (<code>CuFeS₂</code>) để tự nấu chảy mẻ quặng mà gần như không tốn nhiên liệu hóa thạch bên ngoài.',
      problems: {
        1: {
          howToThinkHtml: 'Gặp bài toán hỗn hợp 3–4 oxit sắt mà đề không hỏi riêng từng oxit: hãy gom cả cụm oxit thành hai kho nguyên tử <code>{Fe, O}</code>. Đừng đặt 4 ẩn <code>x, y, z, t</code> cho 4 chất rắn vì bạn chỉ có 2 dữ kiện độc lập!',
          theoryApplyHtml: 'Điều kiện biên bắt buộc để phương trình bảo toàn electron toàn trình <code>3·n(Fe) = 2·n(O) + 3·n(NO)</code> nghiệm đúng là <b>dung dịch <code>HNO₃</code> được lấy dư hoàn toàn</b> (đảm bảo 100% nguyên tử sắt đạt trạng thái cuối duy nhất <code>Fe⁺³</code>, không còn kim loại dư khử về <code>Fe⁺²</code>) và <code>NO</code> là sản phẩm khử duy nhất của <code>N⁺⁵</code>. Khi đó tính chất độc lập đường đi nối thẳng từ đơn chất đầu <code>{Fe⁰, O⁰}</code> tới hệ cuối <code>{Fe(NO₃)₃, NO, H₂O}</code> tại chuẩn IUPAC <code>25 °C, 1 bar</code> (<code>V<sub>m</sub> = 24.79 L/mol</code>).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu thay dung dịch <code>HNO₃</code> loãng dư bằng <code>H₂SO₄</code> đặc nóng dư cho cùng hỗn hợp <code>X</code> trên thì thu được bao nhiêu mol khí <code>SO₂</code>? (Đáp số: <code>2·n(SO₂) = 3·n(NO) = 0.30 ⇒ n(SO₂) = 0.15 mol</code>).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Bất biến quỹ electron mà hỗn hợp X nhường ở giai đoạn 2:</b> Dù hòa tan cùng lượng hỗn hợp <code>X</code> vào <code>HNO₃</code> loãng dư hay vào <code>H₂SO₄</code> đặc nóng dư, toàn bộ <code>0.30 mol Fe</code> và <code>0.30 mol O</code> trong <code>X</code> đều chuyển về cùng trạng thái cuối là muối sắt(III) (<code>Fe³⁺</code>) và <code>O⁻²</code>.</li><li><b>Đối chiếu số electron nhận của khí khử:</b> Quá trình <code>S⁺⁶ + 2e</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>SO₂</code> nhận <code>2e</code> thay cho <code>N⁺⁵ + 3e</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>NO</code> nhận <code>3e</code>.</li></ul><div class="math-block">2 · n(SO₂) = 3 · n(NO) = 3 × 0.10 = 0.30 mol e ⟹ n(SO₂) = <span class="m-frac"><span class="num">0.30</span><span class="den">2</span></span> = <b>0.15 mol</b></div><p><b>Kiểm chứng hóa học:</b> Thử lại toàn trình 2 giai đoạn từ đơn chất đầu: <code>3n(Fe) = 2n(O) + 2n(SO₂) ⇔ 3(0.30) = 2(0.30) + 2(0.15) = 0.90 mol e</code> khớp tuyệt đối.</p>'
        },
        2: {
          howToThinkHtml: 'Nhiều hợp chất sunfua (<code>FeS, FeS₂, CuS, Cu₂S, S</code>) chỉ khác nhau ở tỉ lệ phối trộn 3 nguyên tử <code>Fe, Cu, S</code>. Dùng bảo toàn khối lượng tìm nốt nguyên tố thứ 3 rồi đưa tất cả lên đỉnh số oxi hóa cao nhất (<code>Fe⁺³, Cu⁺², S⁺⁶</code>).',
          theoryApplyHtml: 'Trong phép quy đổi hỗn hợp đa khoáng vật sunfua <code>{Fe⁰, Cu⁰, S⁰}</code> hòa tan vào <code>H₂SO₄</code> đặc nóng <b>lấy dư</b>, điều kiện hợp lệ là toàn bộ kim loại và lưu huỳnh của mẫu rắn phải xuất phát đồng bộ từ số oxi hóa <code>0</code> tiến lên mức bền cực đại trong dung dịch sunfat (<code>Fe⁺³, Cu⁺², S⁺⁶</code>). Việc thống nhất mốc quy chiếu kịch trần <code>S⁺⁶</code> hợp nhất lưu huỳnh từ quặng với lưu huỳnh từ axit, quy toàn bộ khí <code>SO₂</code> thoát ra về duy nhất bán phản ứng <code>S⁺⁶ + 2e ⟶ S⁺⁴</code> để loại bỏ 100% lỗi đếm trùng hay bỏ sót lưu huỳnh.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính số mol <code>H₂SO₄</code> đã tham gia phản ứng trong Bài 2 (Đáp số: bảo toàn nguyên tố S: <code>n(H₂SO₄) = n(S trong muối) + n(SO₂) − n(S trong Y) = [1.5(0.20) + 0.10] + 1.15 − 0.25 = 1.30 mol</code>).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Bảo toàn nguyên tố Lưu huỳnh toàn hệ:</b> Tổng lượng lưu huỳnh đi vào từ quặng <code>Y</code> (<code>n<sub>S(Y)</sub> = 0.25 mol</code>) và từ axit phản ứng <code>n(H₂SO₄)<sub>pư</sub></code> được phân bổ hết vào hai muối sunfat (<code>0.10 mol Fe₂(SO₄)₃</code> + <code>0.10 mol CuSO₄</code>) và <code>1.15 mol</code> khí <code>SO₂↑</code>.</li><li><b>Thay số tìm lượng axit phản ứng:</b> Số mol gốc <code>SO₄²⁻</code> nằm trong muối là <code>1.5 × 0.20 + 1 × 0.10 = 0.40 mol</code>.</li></ul><div class="math-block">n(H₂SO₄)<sub>pư</sub> = n(SO₄²⁻<sub>muối</sub>) + n(SO₂) − n<sub>S(Y)</sub> = 0.40 + 1.15 − 0.25 = <b>1.30 mol</b></div><p><b>Kiểm chứng hóa học:</b> Kiểm tra chéo qua phân bổ <code>H⁺</code>: mỗi <code>S⁺⁶ + 2e + 4H⁺</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>SO₂ + 2H₂O</code>? Chính xác hơn: <code>2n(H₂SO₄)<sub>pư</sub> = 2n(H₂O) = 4n(O<sub>SO₂+muối</sub> − O<sub>axit</sub>) ⇒ 1.30 mol H₂SO₄</code> tạo đúng <code>1.30 mol H₂O</code> cân bằng oxy hai vế (<code>1.30×4 = 0.40×4 + 1.15×2 + 1.30×1 = 5.20 mol O</code>!).</p>'
        },
        3: {
          howToThinkHtml: 'Hễ thấy <code>Mg, Al, Zn</code> tác dụng với <code>HNO₃</code> mà đề cho biết được cả số mol kim loại lẫn số mol khí: phản xạ đầu tiên trong 3 giây phải là tính nhẩm xem <code>∑n<sub>e</sub>(KL)</code> có bằng <code>∑n<sub>e</sub>(khí)</code> hay không!',
          theoryApplyHtml: 'Khi các kim loại có tính khử mạnh đứng trước sắt (<code>Mg, Al, Zn</code>) tan hoàn toàn trong <code>HNO₃</code> loãng vừa đủ (không còn kim loại dư và không thoát khí khác ngoài <code>NO, N₂O</code>), bất đẳng thức kiểm toán <code>∑n<sub>e</sub>(KL nhường) = 0.60 mol &gt; ∑n<sub>e</sub>(khí nhận) = 3·n(NO) + 8·n(N₂O) = 0.44 mol</code> là tiêu chuẩn định lượng tất yếu chứng minh sự tạo thành muối amoni <code>NH₄NO₃</code> ẩn trong dung dịch. Độ hụt <code>Δn<sub>e</sub> = 0.16 mol</code> chia cho bước nhảy <code>8e</code> (<code>N⁺⁵ + 8e ⟶ N⁻³</code>) cho chính xác <code>0.02 mol NH₄NO₃</code> cộng vào <code>m<sub>KL</sub> + 62·∑n<sub>e</sub>(KL)</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu nhỏ dung dịch <code>KOH</code> dư vào dung dịch <code>Z</code> của Bài 3 và đun nóng (biết <code>Zn(OH)₂</code> tan trong kiềm dư tạo <code>ZnO₂²⁻</code>), khối lượng kết tủa thu được và số mol khí <code>NH₃</code> bay ra là bao nhiêu? (Đáp số: <code>0.20 mol Mg(OH)₂ = 11.6 g</code> và <code>0.02 mol NH₃</code>).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Phản ứng của dung dịch Z với KOH dư đun nóng:</b> Dung dịch <code>Z</code> chứa <code>0.20 mol Mg(NO₃)₂</code>, <code>0.10 mol Zn(NO₃)₂</code> và <code>0.02 mol NH₄NO₃</code>. Khi thêm <code>KOH</code> dư đun nóng: <code>NH₄⁺ + OH⁻</code> <span class="chem-arrow"><span class="cond">t°</span><span class="arr">⟶</span></span> <code>NH₃↑ + H₂O</code>, còn kết tủa lưỡng tính <code>Zn(OH)₂</code> tan hết tạo muối kali zincat <code>K₂ZnO₂</code>.</li><li><b>Chất rắn kết tủa duy nhất còn lại:</b> Chỉ có <code>Mg(OH)₂↓ (M = 58.0 g/mol)</code> không lưỡng tính nằm lại hoàn toàn.</li></ul><div class="math-block">m<sub>kết tủa</sub> = m(Mg(OH)₂) = 0.20 × 58.0 = <b>11.6 g</b> &nbsp;;&nbsp; n(NH₃↑) = n(NH₄NO₃) = <b>0.02 mol</b></div><p><b>Kiểm chứng hóa học:</b> Thí nghiệm đun với kiềm mạnh giải phóng khí mùi khai làm xanh quỳ ẩm chính là phép thử định tính và định lượng chuẩn xác nhất xác nhận <code>0.02 mol NH₄NO₃</code> ẩn trong Bài 3.</p>'
        },
        4: {
          howToThinkHtml: 'Khi bài toán có 2 giai đoạn nối tiếp (Hòa tan oxit – kim loại – muối nitrat trong <code>HCl/H₂SO₄</code> loãng → Thêm tiếp <code>AgNO₃</code> dư), luôn kiểm toán ngân sách proton <code>n(H⁺) = 2·n(O<sub>oxit</sub>) + 4·n(NO)</code> để phát hiện bộ ba nguy hiểm <code>{Fe²⁺, H⁺ dư, NO₃⁻ mới từ AgNO₃}</code> tái kích hoạt phản ứng sinh khí <code>NO</code> đợt hai ở ranh giới chuyển tiếp!',
          theoryApplyHtml: 'Trật tự nhiệt động chi phối giai đoạn nhỏ <code>AgNO₃</code> dư vào dung dịch <code>X</code> được quyết định bởi dãy thế điện cực chuẩn <code>E°(NO₃⁻, 4H⁺/NO) = +0.96 V &gt; E°(Ag⁺/Ag) = +0.80 V &gt; E°(Fe³⁺/Fe²⁺) = +0.77 V</code>: lượng <code>0.04 mol H⁺</code> còn dư gặp <code>NO₃⁻</code> mới sẽ ưu tiên oxi hóa một phần <code>Fe²⁺</code> sinh thêm <code>0.01 mol NO</code> (nâng tổng <code>n(NO) = 0.11 mol</code>), sau đó <code>Ag⁺</code> dư mới oxi hóa nốt toàn bộ <code>Fe²⁺</code> còn lại lên <code>Fe³⁺</code>, cho phép bảo toàn electron toàn trình 1 dòng tìm chính xác <code>n(Ag) = 0.47 − 3(0.11) = 0.14 mol</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu ở giai đoạn 1 ta dùng <code>1.36 mol HCl</code> (vừa khít không dư <code>H⁺</code>) thì khối lượng kết tủa khi thêm <code>AgNO₃</code> dư sẽ là bao nhiêu? (Đáp số: <code>1.36 × 143.5 + 0.17 × 108 = 213.52 g</code>).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Kiểm tra quỹ H⁺ ở giai đoạn 1 với 1.36 mol HCl:</b> Tổng proton vừa đủ cho oxy oxit và nitrat có sẵn: <code>2n(O<sub>Fe₃O₄</sub>) + 4n(NO₃⁻<sub>đầu</sub>) = 2(0.48) + 4(0.10) = 0.96 + 0.40 = 1.36 mol = n(HCl)</code> ⇒ <b>không còn H⁺ dư</b> sang giai đoạn 2, nên tổng khí <code>NO</code> dừng đúng ở <code>0.10 mol</code>!</li><li><b>Bảo toàn electron toàn trình lên {Fe³⁺, Cu²⁺} khi thêm AgNO₃ dư:</b> <code>1(0.12 Fe₃O₄) + 2(0.15 Cu) + 1(0.05 Fe²⁺) = 3(0.10 NO) + n(Ag↓) ⇒ n(Ag↓) = 0.47 − 0.30 = 0.17 mol</code>.</li></ul><div class="math-block">m<sub>kết tủa</sub> = m(AgCl) + m(Ag) = 1.36 × 143.5 + 0.17 × 108 = 195.16 + 18.36 = <b>213.52 g</b></div><p><b>Kiểm chứng hóa học:</b> So với Bài 4 (dùng <code>1.40 mol HCl</code> cho <code>216.02 g</code>), bớt <code>0.04 mol HCl</code> làm giảm <code>0.04 mol AgCl (−5.74 g)</code> nhưng giữ lại <code>0.03 mol e</code> tăng thêm <code>0.03 mol Ag (+3.24 g)</code>, chênh lệch đúng <code>−2.50 g</code>!</p>'
        }
      }
    },
    304: {
      theoryConditionsHtml: 'Hệ thức gần đúng <code>ΔG°(T) ≈ ΔH°₂₉₈ − T·ΔS°₂₉₈</code> (xấp xỉ Ellingham) rất tốt khi không có sự chuyển pha (nóng chảy/sôi) của các chất tham gia trong khoảng nhiệt độ khảo sát. Mọi đại lượng dưới dấu logarit <code>ln K<sub>p</sub></code> bắt buộc phải không có thứ nguyên (chia mỗi áp suất riêng phần cho áp suất chuẩn <code>p° = 1 bar</code>).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Giản đồ Ellingham (vẽ các đường thẳng <code>ΔG°(T) = ΔH° − TΔS°</code> của các oxit kim loại theo nhiệt độ) là tấm bản đồ tối thượng của ngành luyện kim giúp kỹ sư biết chính xác ở nhiệt độ nào Cacbon, <code>CO</code>, Nhôm hay Magie khử được quặng Titan, Sắt, Silic.',
      problems: {
        1: {
          howToThinkHtml: 'Trước khi bấm máy bất kỳ bài toán tự diễn biến Gibbs <code>ΔG° = ΔH° − T·ΔS°</code> nào, phản xạ bắt buộc đầu tiên là viết dòng đồng bộ thứ nguyên <code>ΔH° (J/mol) = 1000 × ΔH° (kJ/mol)</code> để khớp với <code>ΔS°</code> theo <code>J/(mol·K)</code>, đồng thời xét dấu cặp <code>(ΔH°, ΔS°)</code> để biết nghiệm là cận dưới <code>T ≥ T<sub>min</sub></code> hay cận trên <code>T ≤ T<sub>max</sub></code>!',
          theoryApplyHtml: 'Trong xấp xỉ tuyến tính Ellingham (<code>ΔC<sub>p</sub> ≈ 0</code>, không có chuyển pha nóng chảy của <code>CaCO₃</code> hay <code>CaO</code> dưới <code>1200 K</code>), phản ứng thu nhiệt (<code>ΔH° = +178,300 J/mol &gt; 0</code>) kèm sinh khí tăng độ hỗn loạn (<code>ΔS° = +160.5 J·mol⁻¹·K⁻¹ &gt; 0</code>) chỉ tự diễn biến ở áp suất chuẩn <code>1 bar</code> khi số hạng entropy thắng enthalpy: chia <code>T·ΔS° ≥ ΔH°</code> cho số dương <code>ΔS°</code> bảo toàn chiều cho cận dưới <code>T ≥ 1111 K</code> (nếu gặp bài <code>ΔS° &lt; 0, ΔH° &lt; 0</code> thì phép chia số âm đảo chiều thành cận trên <code>T ≤ T<sub>max</sub></code>!).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính áp suất cân bằng của khí <code>CO₂</code> (theo <code>bar</code>) phía trên <code>CaCO₃</code> nóng ở <code>T = 900 K</code> (Đáp số: <code>ΔG°₉₀₀ = +33.85 kJ/mol ⇒ P<sub>CO₂</sub> = exp(−33850 / (8.314×900)) = 0.0108 bar</code>).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Tính năng lượng tự do Gibbs chuẩn ở T = 900 K:</b> Với <code>ΔH° = +178,300 J/mol</code> và <code>ΔS° = +160.5 J/(mol·K)</code>, ta có <code>ΔG°(900 K) = 178,300 − 900 × 160.5 = +33,850 J/mol = +33.85 kJ/mol</code>.</li><li><b>Suy ra áp suất phân li cân bằng từ đẳng nhiệt Van \'t Hoff:</b> Vì <code>K<sub>p</sub> = P<sub>cb</sub>(CO₂) ÷ p°</code> (với <code>p° = 1 bar</code>) và <code>ΔG° = −RT ln K<sub>p</sub></code>.</li></ul><div class="math-block">P<sub>cb</sub>(CO₂) = exp(<span class="m-frac"><span class="num">−33,850</span><span class="den">8.314 × 900</span></span>) bar = exp(−4.5238) = <b>0.0108 bar</b> &nbsp;(≈ 1.08 kPa)</div><p><b>Kiểm chứng hóa học:</b> Tại <code>900 K &lt; 1111 K</code>, <code>P<sub>cb</sub>(CO₂) = 0.0108 bar &lt; 1 bar</code> nên đá vôi không tự phân hủy trong bình kín <code>1 bar CO₂</code>, nhưng lại phân hủy tốt nếu thổi khí quyển thoáng (<code>P<sub>CO₂</sub> ≈ 4 × 10⁻⁴ bar &lt; 0.0108 bar</code>)!</p>'
        },
        2: {
          howToThinkHtml: 'Coi các phương trình phản ứng hóa học như các phương trình đại số tuyến tính: nhân hệ số mấy vào phương trình thì nhân đúng hệ số đó vào <code>ΔH°</code>; đảo vế trái – phải thì đổi dấu <code>ΔH°</code>!',
          theoryApplyHtml: 'Tính hợp lệ của phép tổ hợp đại số theo <b>Định luật Hess</b> đòi hỏi mọi phương trình thành phần phải được đo ở cùng điều kiện nhiệt độ – áp suất chuẩn (<code>298 K, 1 bar</code>) và cùng trạng thái pha xác định cho từng chất để trung gian <code>CO₂(k)</code> triệt tiêu tuyệt đối. Đặc biệt, định nghĩa chuẩn IUPAC của <code>Δ<sub>f</sub>H°₂₉₈(CO, k)</code> bắt buộc tạo thành đúng <b>1 mol</b> hợp chất từ các đơn chất ở dạng thù hình bền nhiệt động nhất tại <code>1 bar</code> (với Cacbon là <b>graphit</b> có <code>Δ<sub>f</sub>H° = 0</code> chứ không phải kim cương!).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Biết nhiệt đốt cháy chuẩn của kim cương <code>C(kim cương) + O₂(k) ⟶ CO₂(k)</code> ở <code>298 K</code> là <code>Δ<sub>c</sub>H° = −395.4 kJ/mol</code>, hãy tính biến thiên enthalpy chuẩn của quá trình <code>C(graphit) ⟶ C(kim cương)</code> và giải thích vì sao kim cương không tự biến thành than chì ở nhiệt độ phòng (Đáp số: <code>ΔH° = +1.9 kJ/mol</code>; dù than chì bền nhiệt động hơn ở <code>1 bar</code>, rào năng lượng hoạt hóa phá vỡ mạng cộng hóa trị <code>sp³</code> quá lớn khiến kim cương bền động học!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Tổ hợp định luật Hess tìm nhiệt chuyển thù hình:</b> Lấy phương trình cháy của than chì <code>C(graphit) + O₂</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>CO₂ (ΔH°₁ = −393.5 kJ/mol)</code> trừ đi phương trình cháy của kim cương <code>C(kim cương) + O₂</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>CO₂ (ΔH°₂ = −395.4 kJ/mol)</code>.</li><li><b>Phân tích độ bền nhiệt động vs độ bền động học:</b></li></ul><div class="math-block">C(graphit) <span class="chem-arrow"><span class="arr">⟶</span></span> C(kim cương) : &nbsp; Δ<sub>r</sub>H°₂₉₈ = (−393.5) − (−395.4) = <b>+1.9 kJ/mol</b> &nbsp;(Δ<sub>r</sub>G°₂₉₈ ≈ +2.9 kJ/mol &gt; 0)</div><p><b>Kiểm chứng hóa học:</b> Ở <code>298 K, 1 bar</code> than chì bền nhiệt động hơn kim cương, nhưng quá trình tái sắp xếp mạng tứ diện <code>sp³</code> sang lớp lục giác <code>sp²</code> có năng lượng hoạt hóa khổng lồ (<code>E<sub>a</sub> &gt; 500 kJ/mol</code>) khiến tốc độ bằng không (<i>bền động học siêu bền</i>).</p>'
        },
        3: {
          howToThinkHtml: 'Đừng nhầm dấu của <code>ΔG°</code> (cho biết <code>K &gt; 1</code> hay <code>K &lt; 1</code>) với dấu của <code>ΔG</code> tức thời (cho biết chiều dịch chuyển thực tế từ trạng thái đầu)! Ngay cả khi <code>ΔG° &gt; 0</code>, xuất phát từ chất đầu nguyên chất vẫn luôn tạo ra một lượng sản phẩm cân bằng <code>α &gt; 0</code>.',
          theoryApplyHtml: 'Phương trình đẳng nhiệt Van \'t Hoff <code>Δ<sub>r</sub>G° = −RT ln K<sub>p</sub></code> đòi hỏi đổi <code>Δ<sub>r</sub>G° = +4730 J/mol</code> khớp với <code>R = 8.314 J/(mol·K)</code> và chuẩn hóa từng phân áp suất theo <code>p° = 1.00 bar</code>. Đối với phản ứng phân li tăng gấp đôi số mol khí <code>A(k) ⇌ 2B(k)</code> xuất phát từ <code>A</code> nguyên chất, tổng số mol khí tăng lên <code>n₀(1 + α)</code> dẫn tới công thức chính xác <code>K<sub>p</sub> = [4α² ÷ (1 − α²)] · (P ÷ p°)</code> (tuyệt đối không xấp xỉ bỏ <code>α²</code> ở mẫu số khi <code>α = 18.9%</code> vượt xa ngưỡng <code>5%</code>!).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu giảm áp suất tổng của bình xuống còn <code>P = 0.100 bar</code> ở cùng nhiệt độ <code>298 K</code> thì độ phân li <code>α</code> của <code>N₂O₄</code> tăng lên bao nhiêu phần trăm? (Đáp số: <code>α = √[0.1482 / (0.4 + 0.1482)] = 52.0%</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Bất biến hằng số cân bằng nhiệt động K<sub>p</sub> ở 298 K:</b> Vì nhiệt độ không đổi ở <code>298 K</code> nên hằng số cân bằng vẫn giữ nguyên giá trị từ Bài 3 là <code>K<sub>p</sub> = 0.14821</code>.</li><li><b>Giải phương trình độ phân li α tại áp suất mới P = 0.100 bar:</b> Thay <code>P ÷ p° = 0.100</code> vào biểu thức <code>K<sub>p</sub> = [4α² ÷ (1 − α²)] × (P ÷ p°)</code> được <code>0.400α² = 0.14821(1 − α²)</code>.</li></ul><div class="math-block">α = √(<span class="m-frac"><span class="num">0.14821</span><span class="den">0.400 + 0.14821</span></span>) = √0.27035 = 0.5200 = <b>52.0%</b></div><p><b>Kiểm chứng hóa học:</b> Khi hạ áp suất 10 lần từ <code>1.00 bar</code> xuống <code>0.100 bar</code>, cân bằng dịch chuyển mạnh sang chiều tăng số mol khí (<code>N₂O₄ ⇌ 2NO₂</code>) đúng nguyên lý Le Chatelier, đẩy độ phân li tăng vọt từ <code>18.9%</code> lên <code>52.0%</code>.</p>'
        },
        4: {
          howToThinkHtml: 'Luôn kiểm tra dấu và độ lớn của <code>Δn<sub>khí</sub></code> bằng trực giác vật lý trước khi bấm máy: ở nhiệt độ cao <code>773 K</code> thừa số <code>R·T ≈ 64.27 &gt; 1</code>, nên phản ứng làm giảm số mol khí như tổng hợp <code>NH₃</code> (<code>Δn = 2 − 4 = −2 &lt; 0</code>) bắt buộc phải có <code>K<sub>p</sub> = K<sub>c</sub> · (RT)⁻²</code> nhỏ hơn <code>K<sub>c</sub></code> hàng nghìn lần!',
          theoryApplyHtml: 'Hệ thức chuyển đổi <code>K<sub>p</sub> = K<sub>c</sub> · (R · T)<sup>Δn</sup></code> được thiết lập từ phương trình trạng thái khí lý tưởng <code>Pᵢ = Cᵢ · R · T</code>, trong đó số mũ <code>Δn = ∑ν<sub>khí</sub>(sp) − ∑ν<sub>khí</sub>(cđ) = 2 − (1 + 3) = −2</code> <b>chỉ tính riêng các chất ở pha khí</b> (bỏ qua hoàn toàn xúc tác rắn <code>Fe</code>). Vì <code>K<sub>p</sub></code> biểu diễn theo chuẩn <code>bar⁻²</code> và <code>K<sub>c</sub></code> theo <code>(L/mol)²</code> tại <code>T = 500 + 273 = 773 K</code>, bắt buộc phải dùng đúng hằng số khí tương thích thứ nguyên <code>R = 0.08314 L·bar/(mol·K)</code> (tuyệt đối không dùng <code>8.314</code> hay <code>0.08206 L·atm</code>!).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính biến thiên năng lượng tự do Gibbs chuẩn <code>Δ<sub>r</sub> G°₇₇₃</code> của phản ứng tổng hợp amoniac ở <code>773 K</code> từ kết quả <code>K<sub>p</sub></code> vừa tìm được (Đáp số: <code>ΔG° = −8.314 × 773 × ln(1.4527×10⁻⁵) = +71.6 kJ/mol</code>).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Phương trình đẳng nhiệt Van \'t Hoff tại T = 773 K:</b> Từ kết quả Bài 4, hằng số cân bằng áp suất chuẩn hóa theo <code>p° = 1 bar</code> ở <code>773 K</code> là <code>K<sub>p</sub> = 1.4527 × 10⁻⁵</code>.</li><li><b>Đồng bộ hằng số khí R = 8.314 J/(mol·K):</b> Thay vào công thức <code>Δ<sub>r</sub>G°<sub>T</sub> = −R · T · ln K<sub>p</sub></code> rồi chia <code>1000</code> đổi sang <code>kJ/mol</code>.</li></ul><div class="math-block">Δ<sub>r</sub>G°₇₇₃ = −8.314 × 773 × ln(1.4527 × 10⁻⁵) = −6426.7 × (−11.1397) = +71,592 J/mol ≈ <b>+71.6 kJ/mol</b></div><p><b>Kiểm chứng hóa học:</b> Giá trị dương <code>+71.6 kJ/mol &gt; 0</code> ở <code>500 °C</code> giải thích vì sao công nghệ Haber–Bosch bắt buộc phải nén hỗn hợp <code>N₂ + 3H₂</code> lên áp suất rất cao (<code>150–300 bar</code>) để kéo <code>Δ<sub>r</sub>G = Δ<sub>r</sub>G° + RT ln Q &lt; 0</code>!</p>'
        }
      }
    },
    307: {
      theoryConditionsHtml: 'Các phương trình nghiệm lạnh <code>ΔT<sub>f</sub> = i·K<sub>f</sub>·b</code> và thẩm thấu <code>Π = i·C·R·T</code> đạt độ chính xác cao trong <b>miền dung dịch loãng</b> và đòi hỏi hai điều kiện biên nghiêm ngặt: (1) chất tan không bay hơi (cho độ tăng điểm sôi <code>ΔT<sub>b</sub></code>) và <b>không tạo dung dịch rắn đồng kết tinh với pha băng của dung môi</b> (cho nghiệm lạnh <code>ΔT<sub>f</sub></code>); (2) ở dung dịch điện ly nồng độ vừa và cao, lực hút tĩnh điện tạo cặp ion (Debye–Hückel) làm hệ số Van \'t Hoff thực tế nhỏ hơn nhẹ so với số ion lý thuyết (ví dụ <code>NaCl 0.10 m</code> có <code>i ≈ 1.87 &lt; 2.00</code>).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Nhà máy khử mặn nước biển công nghệ <b>Thẩm thấu ngược (Reverse Osmosis — RO)</b> vận hành bằng cách nén nước biển (nồng độ muối ~<code>0.6 M</code>, áp suất thẩm thấu <code>Π ≈ 27 – 30 atm</code>) ở áp suất thủy lực <code>60 – 70 atm &gt; Π</code> ép các phân tử <code>H₂O</code> đi ngược chiều tự nhiên qua màng polyamide bán thấm để thu nước ngọt tinh khiết!',
      problems: {
        1: {
          howToThinkHtml: 'Hễ gặp bài toán điểm đông đặc <code>T<sub>f</sub></code> hoặc điểm sôi <code>T<sub>b</sub></code>: gạch chân đỏ ngay cụm từ <b>"kg dung môi"</b>! Đừng bao giờ chia cho thể tích dung dịch hay cộng khối lượng chất tan vào mẫu số của nồng độ molan <code>b</code>.',
          theoryApplyHtml: 'Phương trình nghiệm lạnh <code>ΔT<sub>f</sub> = i · K<sub>f</sub> · b</code> đòi hỏi 3 điều kiện biên vật lý: (1) etylen glicol là chất không điện ly trong nước (<code>i = 1</code>); (2) pha rắn tách ra đầu tiên tại <code>−9.30 °C</code> là <b>tinh thể nước đá tinh khiết</b> không hòa tan chất tan; và (3) nồng độ molan <code>b = n<sub>ct</sub> ÷ m<sub>dm</sub></code> bắt buộc tính trên <b>kilôgam dung môi nước nguyên chất</b> (<code>m<sub>dm</sub> = 0.500 kg</code>), với hằng số <code>K<sub>f</sub> = R(T°<sub>f</sub>)²M<sub>dm</sub> ÷ Δ<sub>fus</sub>H° = 1.86 °C·kg/mol</code> chỉ phụ thuộc bản chất dung môi.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Biết hằng số nghiệm sôi của nước là <code>K<sub>b</sub> = 0.512 °C·kg/mol</code>, dung dịch làm mát ô tô vừa pha ở Bài 1 (<code>b = 5.00 mol/kg</code>) sẽ sôi ở nhiệt độ bao nhiêu dưới áp suất <code>1 atm</code>? (Đáp số: <code>T<sub>b</sub> = 100.00 + 0.512 × 5.00 = 102.56 °C</code> — vừa chống đông mùa đông vừa chống sôi trào két nước mùa hè!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Công thức độ tăng điểm sôi dung dịch chất tan không bay hơi:</b> Từ Bài 1, dung dịch làm mát etylen glicol (chất không điện ly <code>i = 1</code>, nhiệt độ sôi <code>197.3 °C</code> rất ít bay hơi ở <code>100 °C</code>) có nồng độ molan <code>b = 5.00 mol/kg</code>.</li><li><b>Tính điểm sôi mới dưới áp suất 1 atm:</b> Áp dụng <code>ΔT<sub>b</sub> = i · K<sub>b</sub> · b</code> với <code>T°<sub>b</sub>(H₂O) = 100.00 °C</code> và <code>K<sub>b</sub> = 0.512 °C·kg/mol</code>.</li></ul><div class="math-block">ΔT<sub>b</sub> = 1 × 0.512 × 5.00 = 2.56 °C ⟹ T<sub>b</sub> = 100.00 + 2.56 = <b>102.56 °C</b></div><p><b>Kiểm chứng hóa học:</b> Phối chế etylen glicol mở rộng biên độ pha lỏng của nước về cả hai đầu (từ <code>−9.30 °C</code> tới <code>+102.56 °C</code>), bảo vệ động cơ không nứt lốc máy mùa đông và không sôi trào mùa hè.</p>'
        },
        2: {
          howToThinkHtml: 'Khi đề bài hỏi phân tử khối của <b>protein, enzyme, ADN hoặc polime</b> từ tính chất tập hợp, luôn kiểm tra bộ ba tương thích với <code>R = 0.0820 L·atm·mol⁻¹·K⁻¹</code>: thể tích theo <code>L</code>, áp suất theo <code>atm</code>, nhiệt độ theo <code>K</code>, và chú ý đơn vị đích <code>kDa = 1000 g/mol</code>!',
          theoryApplyHtml: 'Đo áp suất thẩm thấu <code>Π = i · C · R · T</code> là phương pháp tập hợp nhạy bậc nhất cho đại phân tử sinh học (<code>M &gt; 10⁴ g/mol</code>) vì ở cùng nồng độ khối lượng, <code>Π</code> quy ra cột dịch cao hàng chục xentimet dễ đo chính xác hơn hàng trăm lần so với <code>ΔT<sub>f</sub> ~ 10⁻³ °C</code>! Hệ thức <code>M = (m · R · T) ÷ (Π · V)</code> yêu cầu màng bán thấm chặn tuyệt đối enzyme (<code>i = 1</code> trong đệm đẳng điện không gây nhiễu tĩnh điện Donnan) và đồng bộ <code>(0.100 L, 0.0123 atm, 300 K)</code> trước khi đổi <code>1 kDa = 1000 g/mol</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu cột dung dịch enzyme ở Bài 2 có khối lượng riêng <code>d = 1.00 g/cm³</code> (biết <code>1.00 atm</code> tương ứng cột nước cao <code>1033 cm</code>), áp suất thẩm thấu <code>Π = 0.0123 atm</code> sẽ đẩy cột dịch trong ống mao quản dâng cao bao nhiêu xentimet? (Đáp số: <code>h = 0.0123 × 1033 = 12.7 cm</code> — đo cực dễ và chính xác!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Cân bằng áp suất thủy tĩnh cột dung dịch:</b> Tại trạng thái cân bằng thẩm thấu, áp suất thủy tĩnh của cột dịch chênh lệch chiều cao <code>h</code> cân bằng đúng với áp suất thẩm thấu <code>Π = 0.0123 atm</code>.</li><li><b>Quy đổi theo chuẩn cột nước 1.00 atm = 1033 cm H₂O:</b> Vì dung dịch enzyme rất loãng có khối lượng riêng <code>d = 1.00 g/cm³ = d(H₂O)</code> nên chiều cao cột dịch tỉ lệ thuận trực tiếp.</li></ul><div class="math-block">h = Π × <span class="m-frac"><span class="num">1033 cm</span><span class="den">1.00 atm</span></span> = 0.0123 × 1033 = 12.706 cm ≈ <b>12.7 cm</b></div><p><b>Kiểm chứng hóa học:</b> Cột nước cao <code>12.7 cm (127 mm)</code> đọc được chính xác tới <code>±0.1 mm</code> bằng thước du xích, trong khi độ hạ băng điểm của cùng dung dịch này chỉ là <code>1.86 × 5 × 10⁻⁴ ≈ 0.00093 °C</code> hầu như không thể đo thường quy!</p>'
        },
        3: {
          howToThinkHtml: 'Thay vì học thuộc lòng công thức, hãy nhẩm trực tiếp trên <code>1</code> hạt gốc: mất <code>α</code> hạt gốc sinh ra <code>ν·α</code> hạt mới ⇒ tổng hạt là <code>1 − α + ν·α = 1 + (ν − 1)α</code>! Với axit đơn chức <code>ν = 2</code> thì <code>i = 1 + α</code>.',
          theoryApplyHtml: 'Hệ thức liên hệ hệ số Van \'t Hoff với độ điện ly <code>i = 1 + (ν − 1)α</code> nghiệm đúng trong miền dung dịch nước loãng (bỏ qua sự ghép cặp ion tĩnh điện Debye–Hückel). Đối với axit yếu đơn chức phân ly nhị phân <code>HA ⇌ H⁺ + A⁻</code> (<code>ν = 2</code>), biểu thức rút gọn thành <code>i = 1 + α = ΔT<sub>f</sub> ÷ (K<sub>f</sub> · b) = 1.050</code>: tiêu chuẩn <code>1 &lt; i &lt; ν</code> khẳng định chắc chắn sự <b>phân ly điện ly một phần</b>, đối lập hoàn toàn với miền <code>i &lt; 1</code> của sự tự liên hợp đime/trime hóa.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Từ kết quả <code>α = 5.0%</code> ở nồng độ <code>0.200 M</code> (xấp xỉ <code>b ≈ C</code> cho dung dịch nước loãng), hãy tính hằng số phân ly axit <code>K<sub>a</sub></code> và <code>pK<sub>a</sub></code> của axit <code>HA</code> (Đáp số: <code>K<sub>a</sub> = Cα²/(1 − α) = 0.200 × 0.05² / 0.95 = 5.26 × 10⁻⁴ ⇒ pK<sub>a</sub> = 3.28</code>).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Định luật pha loãng Ostwald cho cân bằng HA ⇌ H⁺ + A⁻:</b> Với nồng độ đầu <code>C = 0.200 M</code> và độ điện ly <code>α = 5.0% = 0.050</code>, nồng độ cân bằng các tiểu phân là <code>[H⁺] = [A⁻] = Cα = 0.0100 M</code> và <code>[HA] = C(1 − α) = 0.190 M</code>.</li><li><b>Thay số chính xác không bỏ (1 − α) ở mẫu số:</b></li></ul><div class="math-block">K<sub>a</sub> = <span class="m-frac"><span class="num">C · α²</span><span class="den">1 − α</span></span> = <span class="m-frac"><span class="num">0.200 × (0.050)²</span><span class="den">1 − 0.050</span></span> = <b>5.26 × 10⁻⁴</b> ⟹ pK<sub>a</sub> = −log₁₀(5.263 × 10⁻⁴) = <b>3.28</b></div><p><b>Kiểm chứng hóa học:</b> Hằng số <code>pK<sub>a</sub> = 3.28</code> tương ứng điển hình với axit nitơ <code>HNO₂</code> hoặc axit flohiđric <code>HF</code>; nếu bỏ <code>α</code> ở mẫu số (<code>0.200 × 0.05² = 5.00 × 10⁻⁴</code>) sẽ lệch mất <code>5%</code> giá trị <code>K<sub>a</sub></code>.</p>'
        },
        4: {
          howToThinkHtml: 'Cảnh giác cao độ với dung môi hữu cơ không phân cực (<b>benzen, xiclohexan, CCl₄</b>) hòa tan <b>axit cacboxylic</b>! Hai phân tử <code>R–COOH</code> ghép thành <code>1</code> đime vòng nên hệ số trong <code>i</code> phải là <code>1 − β/2</code> chứ tuyệt đối không phải <code>1 − β</code>!',
          theoryApplyHtml: 'Trong dung môi không phân cực có hằng số điện môi thấp như benzen khan (<code>ε ≈ 2.3</code>, không phá vỡ liên kết hiđro của chất tan), axit axetic không điện ly mà tự ghép đôi qua hai cầu liên kết hiđro đối xứng tạo đime vòng 8 cạnh <code>2CH₃COOH ⇌ (CH₃COOH)₂</code> (hệ số tụ hợp <code>m = 2</code>). Áp dụng phương trình liên hợp <code>i = 1 − (1 − 1/m)β = 1 − β/2</code> trên miền hợp lệ <code>0.50 ≤ i ≤ 1.00</code> (hoặc bảo toàn độ hụt hạt <code>n<sub>đime</sub> = n₀ − n<sub>hạt</sub></code>) xác định đồng thời cả <code>β = 90.0%</code> lẫn nồng độ cân bằng từng dạng.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Từ dữ kiện Bài 4, hãy tính hằng số cân bằng đime hóa theo nồng độ molan <code>K<sub>đime</sub> = b[(CH₃COOH)₂] ÷ b[CH₃COOH]²</code> trong benzen tại điểm đông đặc (Đáp số: <code>b<sub>đime</sub> = 0.045/0.200 = 0.225 m</code>, <code>b<sub>mono</sub> = 0.010/0.200 = 0.050 m ⇒ K<sub>đime</sub> = 0.225 / 0.050² = 90.0 kg/mol</code>).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Tính nồng độ molan cân bằng của monome và đime:</b> Từ nồng độ molan danh nghĩa <code>b₀ = 0.500 mol/kg</code> và độ đime hóa <code>β = 90.0% = 0.900</code> trên cân bằng <code>2CH₃COOH</code> <span class="chem-arrow"><span class="cond">C₆H₆</span><span class="arr">⇌</span></span> <code>(CH₃COOH)₂</code>: <code>b<sub>mono</sub> = b₀(1 − β) = 0.500 × 0.100 = 0.0500 mol/kg</code> và <code>b<sub>đime</sub> = ½ b₀β = 0.500 × 0.450 = 0.225 mol/kg</code>.</li><li><b>Thay vào biểu thức hằng số cân bằng K<sub>đime</sub>:</b></li></ul><div class="math-block">K<sub>đime</sub> = <span class="m-frac"><span class="num">b[(CH₃COOH)₂]</span><span class="den">b[CH₃COOH]²</span></span> = <span class="m-frac"><span class="num">0.225</span><span class="den">(0.0500)²</span></span> = <b>90.0 kg/mol</b></div><p><b>Kiểm chứng hóa học:</b> Cộng tổng nồng độ hạt thực tế lúc cân bằng <code>b<sub>mono</sub> + b<sub>đime</sub> = 0.0500 + 0.225 = 0.275 mol/kg = 0.550 × b₀</code>, tái tạo đúng hệ số Van \'t Hoff <code>i = 0.550</code> và <code>ΔT<sub>f</sub> = 5.12 × 0.275 = 1.408 °C</code>.</p>'
        }
      }
    },
    303: {
      theoryConditionsHtml: 'Phương trình Henderson–Hasselbalch <code>pH = pKₐ + log₁₀([A⁻]₀/[HA]₀)</code> chỉ chính xác khi đồng thời thỏa 2 điều kiện: (1) nồng độ cả hai dạng đủ lớn so với <code>[H⁺]</code> và <code>[OH⁻]</code> (thường <code>C &gt; 100·Kₐ</code> và <code>4 ≤ pH ≤ 10</code>); (2) tỉ số <code>[A⁻]/[HA]</code> nằm trong vùng đệm <code>[0.05 .. 20]</code>. Tại điểm đầu (<code>0%</code>) và điểm tương đương (<code>100%</code>), bắt buộc phải chuyển sang công thức axit yếu hoặc bazơ yếu!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Trong lâm sàng hồi sức cấp cứu, phương trình Henderson–Hasselbalch dạng khí máu động mạch <code>pH = 6.10 + log₁₀([HCO₃⁻] ÷ (0.03 × P<sub>CO₂</sub>))</code> được máy phân tích khí máu tính tự động từng phút để chẩn đoán nhiễm toan chuyển hóa hay nhiễm toan hô hấp.',
      problems: {
        1: {
          howToThinkHtml: 'Đừng bao giờ trộn lẫn phản ứng một chiều (<code>K ≫ 1</code>) với cân bằng thuận nghịch (<code>K ≪ 1</code>) trong cùng một bước! Luôn lập dòng "Sau phản ứng trung hòa" theo số mol trước, rồi mới lấy tỉ số logarit.',
          theoryApplyHtml: 'Khi thêm kiềm mạnh vào dung dịch đệm, bắt buộc phải giải tuần tự hai bậc nhiệt động: (1) phản ứng trung hòa một chiều <code>CH₃COOH + OH⁻ ⟶ CH₃COO⁻ + H₂O</code> (<code>K = Kₐ/K<sub>w</sub> ≈ 1.74 × 10⁹ ≫ 10⁷</code>) tiến tới hoàn toàn để lập thành phần giới hạn; (2) áp dụng phương trình Henderson–Hasselbalch <code>pH = pKₐ + log₁₀(n<sub>A⁻</sub> ÷ n<sub>HA</sub>)</code> (thể tích chung <code>V</code> tự giản ước, và sai số xấp xỉ bỏ <code>[H⁺] ≈ 10⁻⁵ M</code> cạnh <code>0.150 M</code> chưa tới <code>0.007%</code>!).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Cần thêm tổng cộng bao nhiêu mol <code>HCl</code> khí vào dung dịch đệm ban đầu (<code>0.20 mol HA + 0.20 mol A⁻</code>) để <code>pH</code> giảm xuống đúng bằng <code>4.00</code>? (Đáp số: <code>(0.20 − x)/(0.20 + x) = 10⁻⁰·⁷⁶ ⇒ x ≈ 0.141 mol</code>).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Phản ứng một chiều khi sục x mol khí HCl vào hệ đệm:</b> Proton từ <code>HCl</code> chuyển hóa bazơ liên hợp thành axit theo <code>CH₃COO⁻ + H⁺</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>CH₃COOH</code>, cập nhật số mol mới là <code>n(A⁻) = 0.200 − x</code> và <code>n(HA) = 0.200 + x</code>.</li><li><b>Giải phương trình Henderson–Hasselbalch tại pH = 4.00 (pKₐ = 4.76):</b> Từ <code>4.00 = 4.76 + log₁₀[(0.200 − x) ÷ (0.200 + x)]</code> suy ra tỉ số <code>r = 10<sup>−0.76</sup> = 0.17378</code>.</li></ul><div class="math-block"><span class="m-frac"><span class="num">0.200 − x</span><span class="den">0.200 + x</span></span> = 0.17378 ⟹ x = 0.200 × <span class="m-frac"><span class="num">1 − 0.17378</span><span class="den">1 + 0.17378</span></span> = <b>0.1408 mol ≈ 0.141 mol HCl</b></div><p><b>Kiểm chứng hóa học:</b> Sau khi nhận <code>0.1408 mol HCl</code>, hệ còn <code>0.0592 mol A⁻</code> và <code>0.3408 mol HA</code> (vẫn dương và nằm trong vùng đệm), cho <code>pH = 4.76 + log₁₀(0.0592/0.3408) = 4.00</code>.</p>'
        },
        2: {
          howToThinkHtml: 'Hễ đọc thấy cụm từ khóa <i>"tại điểm tương đương"</i> của phép chuẩn độ axit yếu bằng bazơ mạnh: tự nhắc ngay quy tắc vàng <b>"Chuyển hóa 100% thành Muối + Hiệu ứng Pha loãng cộng thể tích"</b>! Toàn bộ axit đầu và kiềm nhỏ vào đã triệt tiêu vừa khít, chỉ để lại bazơ liên hợp <code>HCOO⁻</code> nằm trong tổng thể tích mới <code>V₁ + V₂</code>!',
          theoryApplyHtml: 'Tại đúng điểm tương đương (<code>100%</code> chuẩn độ), tỉ số <code>[A⁻]₀/[HA]₀ → ∞</code> khiến phương trình đệm Henderson–Hasselbalch hoàn toàn <b>hết hiệu lực</b>; hệ chuyển thành dung dịch đơn bazơ yếu <code>HCOO⁻</code> có nồng độ sau pha loãng <code>C = 2.50 mmol ÷ 50.0 mL = 0.0500 M</code>. Nhờ thỏa mãn đồng thời <code>C · K<sub>b</sub> = 2.78 × 10⁻¹² ≫ K<sub>w</sub></code> (bỏ qua <code>OH⁻</code> của nước) và <code>K<sub>b</sub> = 5.56 × 10⁻¹¹ ≪ C</code> (độ thủy phân <code>0.0033% ≪ 5%</code>), công thức <code>[OH⁻] = √(C · K<sub>w</sub> / Kₐ)</code> luôn cho <code>pH &gt; 7</code> và chỉ định bắt buộc chỉ thị phenolphtalein.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính <code>pH</code> của bình chuẩn độ ở Bài 2 khi mới nhỏ được <code>12.5 mL NaOH 0.100 M</code> (điểm nửa tương đương) và khi nhỏ quá dư tới <code>26.0 mL NaOH 0.100 M</code> (Đáp số: <code>pH₁/₂ = pKₐ = 3.74</code>; <code>pH<sub>dư</sub> = 14 + log₁₀(0.10/51.0) = 11.29</code>).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Tại V(NaOH) = 12.5 mL (Điểm nửa tương đương):</b> Đúng một nửa lượng <code>HCOOH (1.25 mmol)</code> chuyển thành <code>HCOO⁻ (1.25 mmol)</code> nên <code>[HCOO⁻] = [HCOOH]</code>, cho ngay <code>pH₁/₂ = pKₐ = −log₁₀(1.80 × 10⁻⁴) = 3.74</code>.</li><li><b>Tại V(NaOH) = 26.0 mL (Sau điểm tương đương 1.0 mL):</b> Kiềm mạnh dư <code>n(OH⁻)<sub>dư</sub> = (26.0 − 25.0) × 0.100 = 0.100 mmol</code> trong tổng thể tích <code>V = 25.0 + 26.0 = 51.0 mL</code> quyết định hoàn toàn <code>pH</code>.</li></ul><div class="math-block"><b>pH₁/₂ = 3.74</b> &nbsp;;&nbsp; [OH⁻]<sub>dư</sub> = <span class="m-frac"><span class="num">0.100</span><span class="den">51.0</span></span> = 1.961 × 10⁻³ M ⟹ <b>pH<sub>26 mL</sub> = 14.00 + log₁₀(1.961 × 10⁻³) = 11.29</b></div><p><b>Kiểm chứng hóa học:</b> Chỉ <code>1.0 mL NaOH</code> quanh điểm tương đương (<code>pH = 8.22</code>) đã đẩy <code>pH</code> vọt lên <code>11.29</code>, minh họa bước nhảy <code>pH</code> sắc nét đặc trưng của phép chuẩn độ axit – bazơ.</p>'
        },
        3: {
          howToThinkHtml: 'Với axit đa chức 3 nấc như <code>H₃PO₄</code> có các bậc <code>pKₐ</code> cách xa nhau trên <code>4</code> đơn vị, hãy đặt ngay mục tiêu <code>pH = 7.40</code> lên trục thước <code>[pKₐ₁ = 2.15 — pKₐ₂ = 7.20 — pKₐ₃ = 12.35]</code>: bạn thấy tức khắc chỉ có cặp liên hợp bao quanh mốc gần nhất <code>7.20</code> là <code>(H₂PO₄⁻ / HPO₄²⁻)</code> quyết định toàn bộ cân bằng đệm!',
          theoryApplyHtml: 'Tiêu chuẩn tách nấc độc lập cho hệ axit đa chức (<code>ΔpKₐ &gt; 4</code> đơn vị: ở đây <code>7.20 − 2.15 = 5.05</code> và <code>12.35 − 7.20 = 5.15</code>) bảo đảm tại <code>pH = 7.40</code> tổng hai dạng biên <code>H₃PO₄</code> và <code>PO₄³⁻</code> chiếm chưa tới <code>0.002%</code> tổng lượng photphat! Nhờ đó hệ rút gọn chính xác tuyệt đối về cặp đệm đơn lẻ nấc 2 quanh <code>pKₐ₂ = 7.20</code>, với quy tắc nhận diện chuẩn Brønsted: chất nhiều <code>H⁺</code> hơn (<code>NaH₂PO₄</code>) là axit liên hợp ở mẫu số, chất ít hơn 1 <code>H⁺</code> (<code>Na₂HPO₄</code>) là bazơ liên hợp ở tử số của <code>r = 10<sup>7.40 − 7.20</sup></code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu pha loãng dung dịch đệm <code>0.200 M</code> vừa pha ở Bài 3 bằng nước cất gấp <code>5 lần</code> (bỏ qua hiệu ứng lực ion Debye–Hückel), <code>pH</code> lý thuyết và đệm năng thay đổi thế nào? (Đáp số: <code>pH</code> giữ nguyên <code>7.40</code>, nhưng đệm năng giảm đi 5 lần!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Độ bất biến của pH lý thuyết khi pha loãng 5 lần:</b> Khi pha loãng bằng nước cất, cả <code>[HPO₄²⁻]</code> và <code>[H₂PO₄⁻]</code> cùng giảm <code>5</code> lần (xuống tổng <code>0.040 M ≫ 10⁻⁷ M</code>) nên tỉ số <code>[HPO₄²⁻] ÷ [H₂PO₄⁻] = 1.585</code> trong phương trình Henderson–Hasselbalch tự giản ước, giữ <code>pH = 7.40</code> không đổi.</li><li><b>Sự suy giảm tuyến tính của đệm năng β:</b> Đệm năng Van Slyke <code>β = 2.303 · C<sub>tổng</sub> · f(1 − f)</code> tỉ lệ bậc nhất với tổng nồng độ <code>C<sub>tổng</sub></code>.</li></ul><div class="math-block"><b>pH<sub>lý thuyết</sub> giữ nguyên = 7.40</b> &nbsp;;&nbsp; <b>Đệm năng β giảm đi đúng 5 lần</b> (từ C = 0.200 M xuống 0.040 M)</div><p><b>Kiểm chứng hóa học:</b> Lưu ý ở mức độ nâng cao IChO (xét lực ion Debye–Hückel <code>I</code>): pha loãng làm tăng hệ số hoạt độ của ion điện tích cao <code>γ(HPO₄²⁻)</code> nhanh hơn <code>γ(H₂PO₄⁻)</code>, nên <code>pH</code> thực nghiệm nhích tăng rất nhẹ ~<code>+0.05</code> đơn vị.</p>'
        },
        4: {
          howToThinkHtml: 'Khi phân tích hỗn hợp kiềm – cacbonat bằng hai chất chỉ thị nối tiếp trên cùng một bình tam giác (phương pháp Warder), hãy vẽ trục bậc thang giảm dần lực bazơ từ trên xuống: bậc cao nhất là <code>OH⁻ → H₂O</code>, bậc giữa là <code>CO₃²⁻ → HCO₃⁻</code> (chốt phenolphtalein mất màu hồng ở <code>pH ≈ 8.3</code>), bậc thấp là <code>HCO₃⁻ → CO₂ + H₂O</code> (chốt metyl da cam ở <code>pH ≈ 3.8</code>)!',
          theoryApplyHtml: 'Phép chuẩn độ phân bậc hai chỉ thị Warder dựa trên độ chênh <code>pKₐ₂ − pKₐ₁ = 10.33 − 6.35 ≈ 4.0</code> đơn vị của axit cacbonic, tạo điểm tương đương thứ nhất của muối lưỡng tính <code>NaHCO₃</code> tại <code>pH = ½(6.35 + 10.33) ≈ 8.34</code> trùng khít điểm mất màu của phenolphtalein. Vì mỗi mol <code>Na₂CO₃</code> tiêu tốn hai lượng <code>HCl</code> bằng hệt nhau ở hai nấc (<code>n₂</code> tới <code>pH 8.3</code> và thêm đúng <code>n₂</code> từ <code>pH 8.3 → 3.8</code>), dấu hiệu <code>V₁ = 30.0 mL &gt; V₂ = 12.0 mL &gt; 0</code> vừa khẳng định cặp tương thích <code>{NaOH, Na₂CO₃}</code> vừa giúp hiệu số <code>V₁ − V₂</code> tách sạch riêng lượng <code>NaOH</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu một mẫu kiềm khác chứa <code>Na₂CO₃</code> và <code>NaHCO₃</code> (không có <code>NaOH</code>), khi chuẩn độ Warder thì quan hệ giữa <code>V₁</code> và <code>V₂</code> (thể tích thêm ở nấc 2) sẽ như thế nào? (Đáp số: <code>V₁ &lt; V₂</code>, trong đó <code>V₁</code> ứng với <code>Na₂CO₃</code> và <code>V₂ − V₁</code> ứng với <code>NaHCO₃</code> ban đầu!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Phân tích hai giai đoạn chỉ thị cho hỗn hợp {Na₂CO₃ (a mol), NaHCO₃ (b mol)}:</b> Tới điểm mất màu phenolphtalein (<code>pH ≈ 8.3</code>), chỉ có <code>Na₂CO₃</code> phản ứng nấc 1 tạo <code>NaHCO₃</code> nên <code>n₁(HCl) = a</code>. Từ <code>pH 8.3</code> xuống điểm đổi màu metyl da cam (<code>pH ≈ 3.8</code>), toàn bộ <code>HCO₃⁻</code> (gồm <code>a</code> mol mới sinh + <code>b</code> mol có sẵn) phản ứng hết nên <code>n₂(HCl) = a + b</code>.</li><li><b>Dấu hiệu nhận diện và tách số mol từ thể tích V₁, V₂:</b></li></ul><div class="math-block">Vì b &gt; 0 ⟹ <b>V₁ &lt; V₂</b> &nbsp;;&nbsp; <b>n(Na₂CO₃) = C<sub>HCl</sub> · V₁</b> &nbsp;và&nbsp; <b>n(NaHCO₃) = C<sub>HCl</sub> · (V₂ − V₁)</b></div><p><b>Kiểm chứng hóa học:</b> Quy tắc vàng chuẩn độ Warder: <code>V₁ &gt; V₂ &gt; 0</code> là hỗn hợp <code>NaOH + Na₂CO₃</code>; <code>V₁ = V₂</code> là <code>Na₂CO₃</code> nguyên chất; còn <code>0 &lt; V₁ &lt; V₂</code> chắc chắn là hỗn hợp <code>Na₂CO₃ + NaHCO₃</code>!</p>'
        }
      }
    },
    305: {
      theoryConditionsHtml: 'Điều kiện cần và đủ để một phân tử có tính quang hoạt (chiral) là phân tử đó <b>không trùng khít với ảnh của nó qua gương phẳng</b> (tương đương không có trục đối xứng quay-phản xạ <code>Sₙ</code>, đặc biệt là không có mặt phẳng đối xứng <code>σ = S₁</code> và tâm đối xứng <code>i = S₂</code>). Sự có mặt của cacbon bất đối <code>C*</code> chưa chắc làm phân tử quang hoạt (như đồng phân <i>meso</i>), và ngược lại một số phân tử không có <code>C*</code> vẫn quang hoạt (như allene <code>R₁R₂C=C=CR₃R₄</code> hay biphenyl cản trở quay)!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Giải Nobel Hóa học năm 2001 (Knowles, Noyori, Sharpless) và năm 2021 (List, MacMillan — xúc tác hữu cơ bất đối xứng) cho phép tổng hợp chọn lọc chỉ một đối quang <code>(R)</code> hoặc <code>(S)</code> với độ dư đối quang <code>ee &gt; 99%</code> để loại bỏ tác dụng phụ nguy hiểm của đối quang kia.',
      problems: {
        1: {
          howToThinkHtml: 'Điểm danh tuần tự từng nguyên tử dọc xương sống cacbon: gặp <code>CH(X)</code> kiểm tra 4 nhánh; gặp <code>CH=CH</code> kiểm tra 2 nhánh ở mỗi đầu; cuối cùng nhìn tổng thể hai đầu phân tử xem có đối xứng gương không.',
          theoryApplyHtml: 'Công thức lũy thừa nhị phân tối đa <code>N = 2ⁿ</code> (với <code>n = n<sub>C*</sub> + n<sub>E/Z</sub></code>) chỉ nghiệm đúng nghiêm ngặt khi đồng thời thỏa hai điều kiện biên lập thể: (1) từng trung tâm thực sự bất đối xứng cục bộ theo quy tắc CIP (<code>C2*</code> và <code>C6*</code> gắn 4 nhóm khác nhau, nối đôi mạch hở <code>C3=C4</code> có hai đầu thỏa <code>a ≠ b</code> và <code>c ≠ d</code>); và (2) toàn bộ khung phân tử <b>bất đối xứng hoàn toàn giữa hai đầu mạch</b> (<code>–CH(OH)CH₃ ≠ –CH₂CH(Cl)CH₃</code>, nhóm điểm <code>C₁</code>), triệt tiêu mọi đồng phân <i>meso</i> để sinh đủ <code>2³ = 8</code> đồng phân (4 cặp đối quang).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu thay nhóm <code>–Cl</code> ở <code>C6</code> của chất <code>X</code> bằng nhóm <code>–OH</code> và bỏ nhóm <code>–CH₂–</code> ở <code>C5</code> để được phân tử đối xứng <code>CH₃–CH(OH)–CH=CH–CH(OH)–CH₃</code> (<i>hex-3-en-2,5-điol</i>), tổng số đồng phân lập thể còn lại bao nhiêu? (Đáp số: <code>6</code> đồng phân, gồm 2 cặp đối quang và 2 đồng phân <i>meso</i> của cả dạng <i>E</i> và <i>Z</i>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Phân tách theo hình học nối đôi giữa mạch của hex-3-en-2,5-điol:</b> Phân tử <code>CH₃–C²H(OH)–C³H=C⁴H–C⁵H(OH)–CH₃</code> có hai đầu mạch đối xứng nhau. Xét riêng họ nối đôi <b><code>3E</code></b>: tổ hợp 2 tâm <code>(C2, C5)</code> cho cặp đối quang quang hoạt <code>(2R,3E,5R) ↔ (2S,3E,5S)</code>, nhưng hai cách viết <code>(2R,3E,5S) ≡ (2S,3E,5R)</code> trùng khít nhau qua tâm đối xứng nghịch đảo <code>i</code> tạo <code>1</code> đồng phân <i>meso-E</i> (<code>3</code> chất).</li><li><b>Tương tự cho họ nối đôi 3Z:</b> Tạo 1 cặp đối quang <code>(2R,3Z,5R) ↔ (2S,3Z,5S)</code> và <code>1</code> đồng phân <i>meso-Z</i> có mặt phẳng gương <code>σ</code> (<code>3</code> chất).</li></ul><div class="math-block">N<sub>tổng</sub> = 3 (họ 3E) + 3 (họ 3Z) = <b>6 đồng phân lập thể</b> &nbsp;(gồm <b>2 cặp đối quang + 2 đồng phân <i>meso</i></b>)</div><p><b>Kiểm chứng hóa học:</b> Sự đối xứng cấu tạo hai đầu mạch đã làm suy biến đúng 2 cặp cấu hình trái dấu <code>(R,S) ≡ (S,R)</code>, giảm tổng số đồng phân từ <code>2³ = 8</code> xuống còn <code>6</code>.</p>'
        },
        2: {
          howToThinkHtml: 'Đừng bao giờ mặc định "nghịch đảo Walden luôn biến <code>R</code> thành <code>S</code>"! Phải kiểm tra lại thứ tự ưu tiên CIP của nhóm mới gắn vào (ví dụ nếu thế <code>–Br</code> bằng <code>–SH</code> hay <code>–OCH₃</code> hoặc có nhóm <code>–CF₃</code> kề bên có thể làm đổi thứ tự hạng #1/#2!). Ở đây <code>–CN</code> vẫn đứng hạng #1 nên <code>(R) → (S)</code> là chắc chắn.',
          theoryApplyHtml: 'Trong cơ chế thế lưỡng phân tử <code>S<sub>N</sub>2</code> (được tối ưu hóa trong dung môi phân cực không cho proton <code>DMSO</code> để lộ nucleophin trần <code>CN⁻</code> hoạt động mạnh), sự tấn công mặt sau qua trạng thái chuyển tiếp lưỡng tháp tam giác luôn gây <b>nghịch đảo hình học 100% chiếc ô Walden</b>, và biến <code>(R)</code> thành <code>(S)</code> sau khi xác nhận nhóm vào <code>–CN</code> giữ nguyên hạng ưu tiên CIP <code>#1</code> như nhóm xuất <code>–Br</code>. Theo định luật Biot tuyến tính cho hỗn hợp hai đối quang không liên hợp phân tử, phần racemic (<code>8%</code>) tự triệt tiêu góc quay cực, cho <code>[α] = [α]₀(S) × ee = (+25.0°) × (96% − 4%) = +23.0°</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu thực hiện phản ứng thế tiếp theo một lần S<sub>N</sub>2 thuần túy 100% nữa trên sản phẩm <code>(S)</code> bằng một tác nhân khác vẫn giữ hạng CIP #1, cấu hình thu được quay về dạng nào? (Đáp số: Nghịch đảo kép 2 lần trả lại cấu hình gốc <code>(R)</code> — thủ thuật kinh điển của hóa tổng hợp!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Quy luật nghịch đảo Walden kép (Double Inversion):</b> Mỗi bước thế nucleophin lưỡng phân tử <code>S<sub>N</sub>2</code> thuần túy <code>100%</code> đều tấn công từ phía đối diện liên kết nhóm xuất (góc <code>180°</code>), lật ngược cấu hình không gian tứ diện giống như chiếc ô bật ngược trong gió.</li><li><b>Đối chiếu thứ tự ưu tiên CIP:</b> Vì tác nhân thế mới vẫn giữ nguyên hạng ưu tiên CIP <code>#1</code> tại tâm <code>C*</code>, mỗi lần lật hình học tương ứng đúng một lần đổi nhãn <code>(R) ↔ (S)</code>.</li></ul><div class="math-block">(R)-chất đầu <span class="chem-arrow"><span class="cond">S<sub>N</sub>2 lần 1 (100%)</span><span class="arr">⟶</span></span> (S)-trung gian <span class="chem-arrow"><span class="cond">S<sub>N</sub>2 lần 2 (100%)</span><span class="arr">⟶</span></span> <b>(R)-sản phẩm (bảo toàn cấu hình gốc!)</b></div><p><b>Kiểm chứng hóa học:</b> Chiến lược thế kép (ví dụ chuyển <code>(R)-ROH → (R)-ROTs</code> không chạm liên kết <code>C*–O</code>, rồi thế <code>I⁻</code> thành <code>(S)-RI</code>, rồi thế <code>Nu⁻</code> về <code>(R)-RNu</code>) là thủ thuật kinh điển trong tổng hợp hữu cơ bất đối xứng.</p>'
        },
        3: {
          howToThinkHtml: 'Vẽ công thức chiếu Fischer thẳng đứng với hai nhóm <code>–CHO</code> ở đỉnh trên và đáy dưới: mặt phẳng đối xứng ngang đi cắt ngang qua nguyên tử chính giữa <code>C3</code> sẽ hiện ra rõ mồn một trước mắt!',
          theoryApplyHtml: 'Đối với phân tử mạch thẳng đối xứng cấu tạo hai đầu chứa số lẻ <code>n = 3</code> cacbon tứ diện <code>OHC–C²H(OH)–C³H(OH)–C⁴H(OH)–CHO</code>, công thức <code>2³ = 8</code> bị cắt giảm một nửa bởi mặt phẳng đối xứng gương qua <code>C3</code>! Theo Quy tắc CIP số 5 (IUPAC 2013): khi hai nhánh hai bên đồng thủ tính <code>(2R,4R)</code> hoặc <code>(2S,4S)</code> thì <code>C3</code> gắn hai nhóm đồng nhất nên <b>mất tính lập thể</b> (sinh <code>2</code> đối quang); ngược lại khi hai nhánh dị thủ tính <code>(R)</code> và <code>(S)</code> (ưu tiên <code>R &gt; S</code>), <code>C3</code> trở thành <b>tâm giả bất đối</b> bất biến qua gương phẳng, tách thành <code>2</code> đồng phân <i>meso</i> không quang hoạt <code>(2R,3r,4S)</code> và <code>(2R,3s,4S)</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Bốn đường D-anđopentozơ (D-ribozơ, D-arabinozơ, D-xilozơ, D-lixozơ) đường nào khi khử bằng <code>NaBH₄</code> cho sản phẩm anđitol không làm quay mặt phẳng ánh sáng phân cực? (Đáp số: D-ribozơ và D-xilozơ cho hai đồng phân <i>meso</i>; còn D-arabinozơ và D-lixozơ cùng cho một anđitol quang hoạt duy nhất!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Điều kiện mất tính quang hoạt sau khi khử –CHO và –CH₂OH về cùng hai đầu –CH₂OH:</b> Phản ứng khử bằng <code>NaBH₄</code> biến <code>HOCH₂–(CHOH)₃–CH₂OH</code> (pentitol) thành phân tử có hai đầu cấu tạo giống hệt nhau; sản phẩm trở thành hợp chất <b><i>meso</i> không quay cực (<code>[α] = 0°</code>)</b> khi và chỉ khi mặt phẳng gương đi qua <code>C3</code> phản chiếu khớp <code>C2 ↔ C4</code> (tức nhóm <code>–OH</code> ở <code>C2</code> và <code>C4</code> nằm cùng phía trên công thức chiếu Fischer!).</li><li><b>Kiểm tra 4 hình chiếu Fischer họ D-anđopentozơ (C4–OH bên phải):</b></li></ul><div class="math-block">• <b>D-ribozơ</b> (OH: phải, phải, phải) &amp; <b>D-xilozơ</b> (OH: phải, trái, phải) <span class="chem-arrow"><span class="cond">NaBH₄</span><span class="arr">⟶</span></span> <b>2 anđitol <i>meso</i> ([α] = 0°)</b></div><p><b>Kiểm chứng hóa học:</b> Hai đường còn lại là <b>D-arabinozơ</b> (trái, phải, phải) và <b>D-lixozơ</b> (trái, trái, phải) có <code>C2</code> ngược phía <code>C4</code> nên khi khử hai đầu về <code>–CH₂OH</code> sẽ hội tụ về cùng <b>1 anđitol quang hoạt duy nhất</b>!</p>'
        },
        4: {
          howToThinkHtml: 'Hễ gặp phản ứng cộng <code>HX</code> hoặc tách nước axit trên anken/ancol có nhánh bậc ba <code>–CH(CH₃)₂</code> hay bậc bốn <code>–C(CH₃)₃</code> đứng ngay sát nối đôi, còi báo động <b>"Chuyển vị 1,2-hiđrua / 1,2-ankyl!"</b> phải lập tức vang lên để kiểm tra sự nhảy sang carbocation bậc ba siêu liên hợp bền hơn!',
          theoryApplyHtml: 'Trong cơ chế cộng electrophin <code>A<sub>E</sub></code> qua trung gian carbocation dưới chế độ <b>kiểm soát động học không thuận nghịch</b> ở <code>25 °C</code> (phản ứng tách ngược <code>E1</code> không xảy ra ở nhiệt độ thường), cả hai nhánh tạo <i>2-clo-3-metylbutan</i> và chuyển vị <code>1,2-H⁻</code> tạo <i>2-clo-2-metylbutan</i> (được thúc đẩy bởi độ bền siêu liên hợp của carbocation bậc ba <code>(CH₃)₂C⁺–CH₂CH₃</code>!) đều chia sẻ chung nồng độ tức thời của trung gian carbocation bậc hai <code>[I₂⁺]</code>. Khi lập tỉ số tốc độ <code>dn(P₂)/dn(P₁) = v<sub>shift</sub>/v<sub>trực tiếp</sub> = 3.00</code>, nồng độ <code>[I₂⁺]</code> tự giản ước hoàn toàn, khóa cứng hiệu suất chọn lọc sản phẩm chuyển vị ở mức <code>3/(3 + 1) = 75.0%</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Dự đoán sản phẩm chính khi đun ancol <i>3,3-đimetylbutan-2-ol</i> với <code>H₂SO₄</code> đặc ở <code>170 °C</code> (tách nước E1 có chuyển vị <code>1,2-metyl</code>): (Đáp số: <i>2,3-đimetylbut-2-en</i> tetrasubstituted siêu bền!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Cơ chế tách nước E1 qua chuyển vị 1,2-metyl:</b> Đun <i>3,3-đimetylbutan-2-ol</i> <code>(CH₃)₃C–CH(OH)–CH₃</code> với <code>H₂SO₄</code> đặc ở <code>170 °C</code> proton hóa tách <code>H₂O</code> tạo carbocation bậc hai <code>(CH₃)₃C–C⁺H–CH₃</code>; ngay lập tức một nhóm <code>–CH₃</code> kề bên trượt sang (<i>1,2-methyl shift</i>) tạo carbocation bậc ba bền hơn hẳn <code>(CH₃)₂C⁺–CH(CH₃)₂</code>.</li><li><b>Tách proton theo quy tắc Zaitsev:</b> Mất <code>H⁺</code> ở cacbon bậc ba cạnh tâm điện tích dương tạo anken thế 4 lần bền nhiệt động nhất.</li></ul><div class="math-block">(CH₃)₃C–CH(OH)CH₃ <span class="chem-arrow"><span class="cond">H₂SO₄ đặc, 170 °C, −H₂O</span><span class="arr">⟶</span></span> (CH₃)₂C⁺–CH(CH₃)₂ <span class="chem-arrow"><span class="cond">−H⁺</span><span class="arr">⟶</span></span> <b>(CH₃)₂C=C(CH₃)₂ (2,3-đimetylbut-2-en)</b></div><p><b>Kiểm chứng hóa học:</b> Sản phẩm chính <i>2,3-đimetylbut-2-en</i> có tới <code>12</code> liên kết <code>C–H</code> siêu liên hợp vào nối đôi <code>C=C</code>, vượt trội hoàn toàn so với sản phẩm phụ <i>2,3-đimetylbut-1-en</i> và anken không chuyển vị.</p>'
        }
      }
    },
    306: {
      theoryConditionsHtml: 'Trong phương pháp Winkler, mẫu nước chứa nhiều ion nitrit <code>NO₂⁻</code> (từ nước thải nông nghiệp) sẽ gây sai số dương vì <code>NO₂⁻</code> cũng oxi hóa <code>I⁻ → I₂</code> trong môi trường axit; để khử nhiễu, quy chuẩn Winkler cải tiến (Azide modification) thêm một lượng nhỏ <code>NaN₃</code> để phá hủy sạch <code>NO₂⁻</code> thành khí <code>N₂</code> trơ trước khi chuẩn độ!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Dù ngày nay có đầu dò quang học phát quang và điện cực màng Clark đo nhanh DO ngoài hiện trường, phương pháp chuẩn độ hóa học Winkler vẫn là <b>tiêu chuẩn gốc quốc tế ISO 5813</b> dùng để hiệu chuẩn (<i>calibrate</i>) mọi cảm biến điện tử đo oxy hòa tan trên thế giới!',
      problems: {
        1: {
          howToThinkHtml: 'Khi gặp chuỗi 3–4 phản ứng nối tiếp trong hóa phân tích (như Winkler), chỉ cần theo dõi chất đầu tiên (<code>O₂</code>) và chất chuẩn cuối cùng trên buret (<code>Na₂S₂O₃</code>), kiểm tra xem các chất trung gian (<code>Mn, I</code>) có quay về đúng mức số oxi hóa ban đầu không — nếu có thì bảo toàn electron đầu – cuối chốt tỉ lệ trong 5 giây!',
          theoryApplyHtml: 'Chuẩn độ <b>Winkler (ISO 5813)</b> đạt độ chính xác định lượng cao nhờ cố định tức thời khí <code>O₂</code> dễ thoát thành kết tủa <code>MnO(OH)₂</code> trong bình nút nhám đậy kín không bọt khí, sau đó chuyển thành phức tan <code>I₃⁻</code> (nhờ <code>KI</code> dư chống thăng hoa <code>I₂</code>) và chuẩn độ bằng <code>Na₂S₂O₃</code> ở vùng axit nhẹ – trung tính (<code>pH ≤ 8</code> để <code>I₂</code> oxi hóa chọn lọc <code>S₂O₃²⁻ → S₄O₆²⁻</code> chứ không lên <code>SO₄²⁻</code>). Vì hai cặp trung gian <code>Mn²⁺/Mn⁴⁺</code> và <code>I⁻/I₂</code> khép kín chu trình bảo toàn trạng thái đầu – cuối, bảo toàn electron khóa cứng tỉ lệ <code>1 O₂ (4e) : 4 Na₂S₂O₃ (1e)</code>, tương đương <code>1 mol S₂O₃²⁻ ↔ 8.00 g O₂</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu bình Winkler dung tích <code>100.0 mL</code> phải bỏ đi <code>2.0 mL</code> nước mẫu ở cổ bình do thể tích của <code>1.0 mL MnSO₄</code> và <code>1.0 mL</code> kiềm iotua chiếm chỗ, thể tích mẫu nước thực sự cần chia ở mẫu số là bao nhiêu? (Đáp số: <code>98.0 mL = 0.0980 L ⇒ DO = 8.57 mg/L</code> — hiệu chỉnh thể tích chuẩn của đề thi Thực hành IChO!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Hiệu chỉnh thể tích mẫu nước thực tế bị chiếm chỗ:</b> Khi châm <code>1.0 mL MnSO₄</code> và <code>1.0 mL</code> kiềm iotua bằng pipet cắm sâu dưới đáy bình Winkler đầy tràn <code>100.0 mL</code>, có đúng <code>2.0 mL</code> nước mẫu ở cổ bình chưa kịp cố định oxy bị đẩy trào ra ngoài.</li><li><b>Tính lại hàm lượng DO trên thể tích mẫu thực V<sub>thực</sub> = 100.0 − 2.0 = 98.0 mL (0.0980 L):</b> Toàn bộ lượng <code>O₂</code> chuẩn độ được (<code>2.625 × 10⁻⁵ mol = 0.840 mg</code>) vốn nằm trong <code>98.0 mL</code> nước hồ này.</li></ul><div class="math-block">V<sub>thực</sub> = <b>98.0 mL (0.0980 L)</b> ⟹ DO<sub>hiệu chỉnh</sub> = <span class="m-frac"><span class="num">0.840 mg</span><span class="den">0.0980 L</span></span> = <b>8.57 mg/L</b></div><p><b>Kiểm chứng hóa học:</b> Nếu không hiệu chỉnh <code>2.0 mL</code> thuốc thử chiếm chỗ sẽ mắc sai số hệ thống âm <code>−2.0%</code> (<code>8.40</code> thay vì <code>8.57 mg/L</code>) — chi tiết chấm điểm thực hành chuẩn của IChO và tiêu chuẩn ISO 5813!</p>'
        },
        2: {
          howToThinkHtml: 'Với mọi bài toán chuẩn độ có pha mẫu rắn qua bình định mức rồi trích mẫu bằng pipet bầu, hãy vẽ ngay lưu đồ 4 mắt xích: <code>[Cân rắn m₀] ⟶ [Định mức 100.0 mL] ⟶ [Hút pipet 20.00 mL] ⟶ [Chuẩn độ buret KMnO₄]</code> và khoanh đỏ hệ số nhân ngược <code>k = 100.0 ÷ 20.00 = 5.000</code> ngay trên mũi tên trước khi bấm máy!',
          theoryApplyHtml: 'Phép chuẩn độ tự chỉ thị <b>Permanganat</b> xác định <code>Fe²⁺</code> trong muối Mohr bắt buộc phải tiến hành trong môi trường <b><code>H₂SO₄</code> loãng dư</b>: độ axit cao ép <code>MnO₄⁻ (Mn⁺⁷, tím)</code> khử định lượng 100% về duy nhất ion không màu <code>Mn²⁺ (nhận 5e)</code> thay vì dừng ở kết tủa nâu <code>MnO₂ (nhận 3e)</code> như trong môi trường trung tính/kiềm; đồng thời tuyệt đối tránh dùng <code>HCl</code> (do phản ứng cảm ứng với <code>Fe²⁺</code> làm <code>MnO₄⁻</code> oxi hóa phụ <code>Cl⁻ → Cl₂</code> gây sai số dương) hay <code>HNO₃</code> (tự oxi hóa mất <code>Fe²⁺</code>). Nhân tỉ lệ <code>5 Fe²⁺ : 1 MnO₄⁻</code> với hệ số định mức <code>k = 5</code> cho <code>n(Mohr) = 25 · n(KMnO₄)</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu thực hiện phản ứng giữa <code>KMnO₄</code> và chất khử trong môi trường <b>trung tính hoặc kiềm yếu</b> (tạo kết tủa <code>MnO₂</code> thay vì <code>Mn²⁺</code>), số electron trao đổi của mỗi <code>MnO₄⁻</code> còn lại bao nhiêu? (Đáp số: chỉ còn <code>3e</code> thay vì <code>5e</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Bán phản ứng khử của pemanganat phụ thuộc mạnh vào pH:</b> Trong môi trường trung tính hoặc kiềm yếu, ion <code>MnO₄⁻</code> (số oxi hóa <code>+7</code>) không bị khử sâu xuống <code>Mn²⁺ (+2)</code> mà dừng lại hoàn toàn ở kết tủa nâu đen mangan đioxit <code>MnO₂ (số oxi hóa +4)</code>.</li><li><b>Số electron trao đổi và khối lượng đương lượng tương ứng:</b> Độ giảm số oxi hóa của Mangan là <code>(+7) − (+4) = 3</code>.</li></ul><div class="math-block">MnO₄⁻ + 2H₂O + <b>3e</b> <span class="chem-arrow"><span class="arr">⟶</span></span> MnO₂↓(nâu đen) + 4OH⁻ &nbsp;&nbsp; (trao đổi <b>3 electron</b> thay vì 5e)</div><p><b>Kiểm chứng hóa học:</b> Chính vì vậy trong chuẩn độ Volhard mở rộng xác định <code>Mn²⁺</code> bằng <code>KMnO₄</code> ở <code>pH ≈ 6–7</code> (có <code>ZnSO₄</code>), phản ứng đồng quy <code>2MnO₄⁻ + 3Mn²⁺ + 2H₂O</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>5MnO₂↓ + 4H⁺</code> có tỉ lệ <code>2 : 3</code>; còn trong kiềm rất đặc (<code>OH⁻ ≥ 2 M</code>) thì <code>MnO₄⁻</code> chỉ nhận <code>1e</code> về <code>MnO₄²⁻</code> màu lục!</p>'
        },
        3: {
          howToThinkHtml: 'Trong mọi quy trình <b>chuẩn độ ngược</b> (<i>back-titration</i> — bắt buộc áp dụng khi chất phân tích là chất rắn không tan như quặng <code>MnO₂, CaCO₃</code> hoặc phản ứng chính chậm), hãy vẽ một thanh tổng lượng thuốc thử chuẩn thứ nhất lấy dư chính xác (<code>H₂C₂O₄</code>) và chia thành 2 đoạn cộng tính: <code>[Đoạn ăn bởi mẫu quặng] + [Đoạn dư ăn bởi buret KMnO₄]</code>!',
          theoryApplyHtml: 'Chuẩn độ ngược quặng pyrolusit bằng cặp <code>H₂C₂O₄ / KMnO₄</code> trong <code>H₂SO₄</code> loãng đòi hỏi giữ nhiệt độ dung dịch nghiêm ngặt trong cửa sổ <b><code>60 – 70 °C</code></b>: dưới <code>50 °C</code> phản ứng khử <code>MnO₄⁻</code> bởi axit oxalic diễn ra chậm dù đã có sẵn xúc tác tự sinh <code>Mn²⁺</code> từ bước hòa tan quặng; ngược lại nếu đun sôi vượt quá <code>85 – 90 °C</code> thì một phần <code>H₂C₂O₄</code> dư tự phân hủy nhiệt (<code>H₂C₂O₄ → CO + CO₂ + H₂O</code>) làm tiêu tốn ít <code>KMnO₄</code> hơn thực tế và gây sai số dương giả tạo cho <code>%MnO₂</code>! Phương trình bảo toàn electron tổng <code>2·n(H₂C₂O₄)<sub>đầu</sub> = 2·n(MnO₂) + 5·n(KMnO₄)</code> khử sạch lỗi đảo hệ số chéo <code>5/2</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Thay <code>H₂C₂O₄</code> bằng lượng dư <code>KI</code> trong môi trường axit để hòa tan <code>0.500 g</code> quặng pyrolusit trên thì lượng <code>I₂</code> sinh ra sẽ tiêu tốn bao nhiêu mL dung dịch <code>Na₂S₂O₃ 0.250 M</code>? (Đáp số: <code>n(S₂O₃²⁻) = 2·n(MnO₂) = 0.0100 mol ⇒ V = 40.0 mL</code>).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Số mol MnO₂ có trong 0.500 g quặng pyrolusit:</b> Từ kết quả Bài 3 (hàm lượng <code>87.0% MnO₂</code>, <code>M = 87.0 g/mol</code>), mẫu quặng chứa <code>n(MnO₂) = (0.500 × 0.870) ÷ 87.0 = 5.00 × 10⁻³ mol</code>.</li><li><b>Bảo toàn electron qua trung gian KI dư:</b> Theo chuỗi <code>MnO₂ + 2I⁻ + 4H⁺</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>Mn²⁺ + I₂ + 2H₂O</code> và <code>I₂ + 2S₂O₃²⁻</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>2I⁻ + S₄O₆²⁻</code>, mỗi mol <code>MnO₂ (nhận 2e)</code> tương đương <code>2 mol Na₂S₂O₃ (nhường 1e)</code>.</li></ul><div class="math-block">n(Na₂S₂O₃) = 2 · n(MnO₂) = 0.0100 mol ⟹ V<sub>dd Na₂S₂O₃ 0.250 M</sub> = <span class="m-frac"><span class="num">0.0100 mol</span><span class="den">0.250 M</span></span> = 0.0400 L = <b>40.0 mL</b></div><p><b>Kiểm chứng hóa học:</b> Phương pháp đo iot trực tiếp hòa tan <code>MnO₂</code> bằng <code>KI</code> axit hóa cho kết quả hoàn toàn tương đương chuẩn độ ngược <code>H₂C₂O₄ – KMnO₄</code> nhưng không cần đun nóng ở <code>60–70 °C</code>.</p>'
        },
        4: {
          howToThinkHtml: 'Phân biệt hai họ chuẩn độ iot trong tiếng Anh học thuật: <b>Iodimetry</b> (chuẩn độ trực tiếp chất khử mạnh như Vitamin C bằng <code>I₂</code> / <code>KIO₃+KI</code>, cho hồ tinh bột từ đầu, không màu → xanh tím) và <b>Iodometry</b> (cho <code>KI</code> dư gặp chất oxi hóa giải phóng <code>I₂</code> rồi chuẩn độ bằng <code>Na₂S₂O₃</code>, cho hồ tinh bột lúc sắp hết màu vàng rơm, xanh tím → không màu)!',
          theoryApplyHtml: 'Sinh <code>I₂</code> tại chỗ (<i>in-situ</i>) bằng cách nhỏ chất chuẩn sơ cấp bền vững <code>KIO₃</code> vào bình chứa sẵn <b><code>KI</code> dư và axit loãng</b> (<code>IO₃⁻ + 5I⁻ + 6H⁺ ⟶ 3I₂ + 3H₂O</code>) triệt tiêu hoàn toàn sai số thăng hoa của dung dịch chuẩn <code>I₂</code>. Điều kiện biên tại đúng điểm tương đương (ngay trước khi giọt <code>KIO₃</code> dư đầu tiên tạo vết <code>I₃⁻</code> bật phức màu xanh tím với hồ tinh bột cho sẵn từ đầu) là 100% lượng <code>I₂</code> sinh ra đều bị nhóm enediol của Vitamin C khử ngay về <code>I⁻</code>, nên mỗi <code>1 mol KIO₃ (I⁺⁵ → I⁻¹)</code> nhận tròn <code>6 mol electron</code> để oxi hóa chính xác <code>3 mol C₆H₈O₆</code> (mỗi phân tử nhường <code>2e</code>).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Vì sao khi pha mẫu viên sủi Vitamin C phải dùng <b>nước cất vừa đun sôi để nguội</b> và chuẩn độ ngay lập tức? (Đáp số: Đun sôi để đuổi sạch oxy hòa tan <code>O₂</code>, tránh cho Vitamin C bị oxy không khí oxi hóa chậm trước khi kịp chuẩn độ!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Loại bỏ oxy hòa tan gây sai số âm:</b> Nước cất để ngoài không khí ở nhiệt độ phòng luôn hòa tan khoảng <code>8–9 mg/L O₂</code>; đun sôi nước cất giúp hạ độ tan của khí về gần bằng <code>0</code> để đuổi sạch <code>O₂</code> trước khi làm nguội đậy kín pha mẫu.</li><li><b>Ngăn phản ứng tự oxi hóa nhóm enediol của Vitamin C:</b> Trong dung dịch nước (đặc biệt khi có vết ion kim loại <code>Cu²⁺, Fe³⁺</code> xúc tác), <code>C₆H₈O₆</code> bị <code>O₂</code> không khí oxi hóa dần thành <code>C₆H₆O₆</code>.</li></ul><div class="math-block">2C₆H₈O₆ + O₂(hòa tan) <span class="chem-arrow"><span class="cond">vết Cu²⁺</span><span class="arr">⟶</span></span> 2C₆H₆O₆ + 2H₂O &nbsp;⟹&nbsp; <b>Đun sôi đuổi O₂ &amp; chuẩn độ ngay để tránh sai số âm!</b></div><p><b>Kiểm chứng hóa học:</b> Nếu dùng nước chưa đun sôi và để bình mẫu lâu ngoài không khí, một phần Vitamin C bị mất trước khi nhỏ <code>KIO₃</code>, làm thể tích <code>V(KIO₃)</code> giảm giả tạo và kết quả định lượng thấp hơn hàm lượng thực.</p>'
        }
      }
    }
  };
})();
