/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO v6.0 — EXPANSION LEVEL 3 PART B & LEVEL 4 PART A
   3 Chuyên Đề Trọng Tâm (311, 312, 409) × 4 Bài Phân Bậc = 12 Bài Toán Chuyên Sâu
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

  window.COMPILED_LEVEL_3 = (window.COMPILED_LEVEL_3 || []).concat([
    /* ======================================================================
       CHUYÊN ĐỀ 311: AXIT ĐA NẤC, PHÂN SỐ NỒNG ĐỘ α(pH), MUỐI LƯỠNG TÍNH HCO₃⁻, OSTWALD & TÁCH SUNFUA
       ====================================================================== */
    {
      id: 311,
      grade: 3,
      domain: 'analyt',
      curriculumRank: 6.5,
      traditions: ['vn', 'us', 'ru_eu', 'intl'],
      topic: 'Chuyên đề 11: Axit Đa Nấc, Phân Số Nồng Độ α(pH), Muối Lưỡng Tính HCO₃⁻, Định Luật Ostwald & Tách Sunfua',
      shortTitle: 'Axit Đa Nấc, Phân Số Nồng Độ α(pH), Muối Lưỡng Tính, Ostwald & Tách Sunfua',
      title: 'Tính pH Dung Dịch Muối Lưỡng Tính NaHCO₃ Từ Hai Hằng Số pKa₁ Và pKa₂',
      exam: 'Olympic 30/4, Duyên Hải Bắc Bộ, USNCO National & Vseros Nga (Lớp 10–11)',
      stars: 4,
      vizId: 'chem_311_polyprotic_alpha',
      vizTitle: 'Phòng Thí Nghiệm Phân Số Nồng Độ α(pH), Muối Lưỡng Tính & Cửa Sổ Tách Kết Tủa Sunfua',
      vizGuideHtml: 'Kéo thanh trượt <code>pH</code> để quan sát ba đường cong phân bố <code>α₀, α₁, α₂</code> của hệ cacbonat, điểm cực đại lưỡng tính <code>pH = ½(pKa₁ + pKa₂)</code> và ngưỡng tách chọn lọc sunfua kim loại.',
      answerUnit: '',
      answerTolerance: { value: 8.34, relTol: 0.003, absTol: 0.02 },
      answerPlaceholder: 'Nhập giá trị pH của dung dịch NaHCO₃ 0.10 M (VD: 8.34)...',
      acceptedAnswers: ['8.34', '8,34'],
      statementHtml: `
        <p>Ở <code>25 °C</code>, axit cacbonic <code>H₂CO₃</code> (tổng dạng <code>CO₂·H₂O</code> hòa tan) có hai hằng số phân li axit liên tiếp là <code>pK<sub>a1</sub> = 6.35</code> và <code>pK<sub>a2</sub> = 10.33</code> (tích số ion của nước <code>K<sub>w</sub> = 1.00 × 10⁻¹⁴</code>). Xét dung dịch muối natri hiđrocacbonat <code>NaHCO₃ 0.10 M</code>.</p>
        <p>Tính giá trị <code>pH</code> của dung dịch <code>NaHCO₃ 0.10 M</code> (làm tròn đến 2 chữ số thập phân).</p>
      `,
      hints: [
        'Ion <code>HCO₃⁻</code> là tiểu phân <b>lưỡng tính Brønsted</b>: vừa phân li axit nấc 2 tạo <code>CO₃²⁻ + H⁺</code> (<code>pK<sub>a2</sub> = 10.33</code>), vừa nhận proton thủy phân bazơ tạo <code>H₂CO₃ + OH⁻</code> (<code>pK<sub>b2</sub> = 14.00 − 6.35 = 7.65</code>).',
        'Viết phương trình Điều kiện Proton (PBE) với mức không <code>{HCO₃⁻, H₂O}</code>: <code>[H⁺] + [H₂CO₃] = [OH⁻] + [CO₃²⁻]</code> để rút ra biểu thức chính xác của <code>[H⁺]²</code>.',
        'Kiểm tra hai điều kiện <code>C · K<sub>a2</sub> ≫ K<sub>w</sub></code> và <code>C ≫ K<sub>a1</sub></code> tại <code>C = 0.10 M</code> để thu được công thức <code>pH = ½(pK<sub>a1</sub> + pK<sub>a2</sub>)</code>.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Nhiều học sinh nhầm tưởng muối chứa hiđro axit như <code>NaHCO₃</code> phải có môi trường axit (<code>pH &lt; 7</code>), hoặc ngược lại chỉ xét một cân bằng thủy phân đơn lẻ giống <code>CH₃COONa</code>! Thực tế, sau khi <code>NaHCO₃ → Na⁺ + HCO₃⁻</code> phân li hoàn toàn, ion <code>HCO₃⁻</code> đứng kẹp chính giữa hai nấc axit: nó vừa nhường <code>H⁺</code> với <code>K<sub>a2</sub> = 10⁻¹⁰·³³</code>, vừa nhận <code>H⁺</code> từ nước với <code>K<sub>b</sub> = K<sub>w</sub> ÷ K<sub>a1</sub> = 10⁻⁷·⁶⁵</code>. Vì <code>K<sub>b</sub> &gt; K<sub>a2</sub></code> gần <code>500</code> lần nên dung dịch mang môi trường kiềm yếu; đồng thời phản ứng tự trao đổi proton <code>2HCO₃⁻ ⇌ H₂CO₃ + CO₃²⁻</code> chi phối hệ khi nồng độ <code>C = 0.10 M</code> đủ lớn, khóa cứng <code>pH</code> ngay tại trung điểm số học của hai hằng số <code>pK<sub>a</sub></code>!</p>
        <ol>
          <li><b>Mở khóa 1 (Thiết lập Điều kiện Proton PBE chuẩn xác):</b> Chọn mức không <code>{HCO₃⁻, H₂O}</code> cho <code>[H⁺] + [H₂CO₃] = [OH⁻] + [CO₃²⁻]</code>, dẫn tới công thức tổng quát <code>[H⁺]² = (K<sub>a1</sub>K<sub>w</sub> + K<sub>a1</sub>K<sub>a2</sub>[HCO₃⁻]) ÷ (K<sub>a1</sub> + [HCO₃⁻])</code>.</li>
          <li><b>Mở khóa 2 (Kiểm chứng điều kiện biên nồng độ C = 0.10 M):</b> So sánh <code>K<sub>a2</sub>C = 4.68 × 10⁻¹² ≫ K<sub>w</sub> = 10⁻¹⁴</code> và <code>C = 0.10 ≫ K<sub>a1</sub> = 4.47 × 10⁻⁷</code>, triệt tiêu hoàn toàn sự phụ thuộc vào <code>C</code>.</li>
          <li><b>Mở khóa 3 (Chốt giá trị pH trung điểm):</b> Lấy <code>pH = ½(pK<sub>a1</sub> + pK<sub>a2</sub>) = (6.35 + 10.33) ÷ 2 = 8.34</code> (chính là lý do phenolphtalein đổi màu ngay tại điểm tương đương thứ nhất của chuẩn độ <code>Na₂CO₃</code>!).</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Phương trình Điều kiện Proton (PBE) & Xấp xỉ Lưỡng Tính ★',
          title: 'Thiết lập phương trình bảo toàn proton tổng quát và chứng minh nghiêm ngặt hai điều kiện rút gọn',
          bodyHtml: `
            <p><b>Bước 1 (Phân li muối điện li mạnh &amp; Chọn mức không proton chuẩn):</b></p>
            <ul>
              <li>Muối <code>NaHCO₃ 0.10 M</code> phân li hoàn toàn trong nước: <code>NaHCO₃ ⟶ Na⁺ + HCO₃⁻</code>, cung cấp nồng độ đầu <code>C = [HCO₃⁻]₀ = 0.10 M</code> (ion <code>Na⁺</code> trung tính đứng ngoài cân bằng axit – bazơ).</li>
              <li>Các hằng số cân bằng ở <code>25 °C</code>: <code>K<sub>a1</sub> = 10⁻⁶·³⁵ = 4.467 × 10⁻⁷</code>, <code>K<sub>a2</sub> = 10⁻¹⁰·³³ = 4.677 × 10⁻¹¹</code> và <code>K<sub>w</sub> = 1.00 × 10⁻¹⁴</code>.</li>
              <li>Chọn mức không proton (Zero Level) gồm các tiểu phân chiếm đa số ban đầu là <code>{HCO₃⁻, H₂O}</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Hệ quy về dung dịch đơn chất lưỡng tính <code>HCO₃⁻</code> nồng độ <code>C = 0.10 M</code> trên nền dung môi nước.</p>

            <p><b>Bước 2 (Thiết lập Phương trình Điều kiện Proton PBE &amp; Rút biểu thức [H⁺]²):</b></p>
            <p>So với mức không <code>{HCO₃⁻, H₂O}</code>, các tiểu phân nhận thêm <code>1 H⁺</code> là <code>H⁺</code> và <code>H₂CO₃</code>; các tiểu phân mất đi <code>1 H⁺</code> là <code>OH⁻</code> và <code>CO₃²⁻</code>. Bảo toàn proton cho:</p>
            <div class="math-block">[H⁺] + [H₂CO₃] = [OH⁻] + [CO₃²⁻]</div>
            <p>Thay <code>[H₂CO₃] = ([H⁺][HCO₃⁻]) ÷ K<sub>a1</sub></code>, <code>[CO₃²⁻] = (K<sub>a2</sub>[HCO₃⁻]) ÷ [H⁺]</code> và <code>[OH⁻] = K<sub>w</sub> ÷ [H⁺]</code> vào phương trình trên rồi quy đồng theo <code>[H⁺]²</code>:</p>
            <div class="math-block">[H⁺] · (1 + ` + H.frac('[HCO₃⁻]', 'K<sub>a1</sub>') + `) = ` + H.frac('K<sub>w</sub> + K<sub>a2</sub>[HCO₃⁻]', '[H⁺]') + ` &nbsp;⟹&nbsp; [H⁺]² = ` + H.frac('K<sub>a1</sub>K<sub>w</sub> + K<sub>a1</sub>K<sub>a2</sub>[HCO₃⁻]', 'K<sub>a1</sub> + [HCO₃⁻]') + `</div>
            <p>✅ <b>Chốt Bước 2:</b> Chứng minh được công thức PBE chính xác <code>[H⁺]² = (K<sub>a1</sub>K<sub>w</sub> + K<sub>a1</sub>K<sub>a2</sub>[HCO₃⁻]) ÷ (K<sub>a1</sub> + [HCO₃⁻])</code>.</p>

            <p><b>Bước 3 (Kiểm tra điều kiện xấp xỉ tại [HCO₃⁻] ≈ C = 0.10 M &amp; Tính pH):</b></p>
            <p>Do cả hai quá trình phân li và thủy phân của <code>HCO₃⁻</code> đều rất yếu nên <code>[HCO₃⁻] ≈ C = 0.10 M</code>. Ta kiểm tra định lượng hai bất đẳng thức rút gọn ở tử số và mẫu số:</p>
            <ul>
              <li>Ở tử số: <code>K<sub>a2</sub> · C = 4.677 × 10⁻¹¹ × 0.10 = 4.677 × 10⁻¹² ≫ K<sub>w</sub> = 1.00 × 10⁻¹⁴</code> (lớn gấp <code>468</code> lần, sai số bỏ <code>K<sub>w</sub></code> chỉ ~<code>0.2%</code>).</li>
              <li>Ở mẫu số: <code>C = 0.10 M ≫ K<sub>a1</sub> = 4.467 × 10⁻⁷</code> (lớn gấp hơn <code>2.2 × 10⁵</code> lần).</li>
            </ul>
            <p>Giản ước nhân tử chung <code>[HCO₃⁻]</code> ở tử và mẫu, rồi lấy <code>−log₁₀</code> hai vế:</p>
            <div class="math-block">[H⁺]² ≈ K<sub>a1</sub> · K<sub>a2</sub> &nbsp;⟹&nbsp; pH = ` + H.frac('1', '2') + `(pK<sub>a1</sub> + pK<sub>a2</sub>) = ` + H.frac('6.35 + 10.33', '2') + ` = ` + H.frac('16.68', '2') + ` = 8.34</div>
            <p>✅ <b>Chốt Bước 3:</b> Giá trị <code>pH</code> của dung dịch <code>NaHCO₃ 0.10 M</code> bằng <code>8.34</code>.</p>

            <p><b>Bước 4 (Kiểm chứng giả thiết [HCO₃⁻] ≈ C &amp; Kết luận):</b></p>
            <ul>
              <li>Tại <code>pH = 8.34</code> (<code>[H⁺] = 4.57 × 10⁻⁹ M</code>): tỉ số <code>[H₂CO₃]/[HCO₃⁻] = 10^(6.35 − 8.34) = 10⁻¹·⁹⁹ ≈ 1.02%</code> và <code>[CO₃²⁻]/[HCO₃⁻] = 10^(8.34 − 10.33) = 10⁻¹·⁹⁹ ≈ 1.02%</code>, nên <code>[HCO₃⁻] ≈ 0.0980 M</code> vẫn thỏa mãn tuyệt đối <code>[HCO₃⁻] · K<sub>a2</sub> ≫ K<sub>w</sub></code>!</li>
            </ul>
            <p>✅ <b>Chốt Bước 4:</b> Mọi phép xấp xỉ đều tự nhất quán chặt chẽ; kết luận <code>pH = 8.34</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Cân bằng Tự trao đổi Proton & Cộng kép Henderson–Hasselbalch',
          title: 'Xét cân bằng chủ đạo 2HCO₃⁻ ⇌ H₂CO₃ + CO₃²⁻ kết hợp cộng đối xứng hai phương trình đệm liên hợp',
          bodyHtml: `
            <p><b>Bước 1 (So sánh hằng số cân bằng để xác định phản ứng tự trao đổi proton chủ đạo):</b></p>
            <p>Trong dung dịch <code>NaHCO₃ 0.10 M</code> có mặt hai phản ứng truyền proton cạnh tranh của <code>HCO₃⁻</code>:</p>
            <ul>
              <li>Tự trao đổi proton giữa hai ion <code>HCO₃⁻</code>: <code>2HCO₃⁻ ⇌ H₂CO₃ + CO₃²⁻</code> có hằng số <code>K<sub>disp</sub> = K<sub>a2</sub> ÷ K<sub>a1</sub> = 10^(6.35 − 10.33) = 10⁻³·⁹⁸ = 1.047 × 10⁻⁴</code>.</li>
              <li>Thủy phân với dung môi nước: <code>HCO₃⁻ + H₂O ⇌ H₂CO₃ + OH⁻</code> có hằng số <code>K<sub>b</sub> = K<sub>w</sub> ÷ K<sub>a1</sub> = 10⁻⁷·⁶⁵ = 2.239 × 10⁻⁸</code>.</li>
            </ul>
            <p>Vì <code>K<sub>disp</sub> · C² ≈ 1.05 × 10⁻⁶ ≫ K<sub>b</sub> · C ≈ 2.24 × 10⁻⁹</code> (lớn hơn gần <code>470</code> lần!), cân bằng tự trao đổi proton quyết định hoàn toàn lượng <code>H₂CO₃</code> và <code>CO₃²⁻</code> sinh ra.</p>
            <p>✅ <b>Chốt Bước 1:</b> Phản ứng chủ đạo trong dung dịch là <code>2HCO₃⁻ ⇌ H₂CO₃ + CO₃²⁻</code> với <code>K<sub>disp</sub> = 10⁻³·⁹⁸</code>.</p>

            <p><b>Bước 2 (Chứng minh sự bằng nhau nồng độ [H₂CO₃] ≈ [CO₃²⁻] ở trạng thái cân bằng):</b></p>
            <p>Theo hợp thức <code>1 : 1</code> của phản ứng chủ đạo <code>2HCO₃⁻ ⇌ H₂CO₃ + CO₃²⁻</code>, cứ mỗi phân tử <code>H₂CO₃</code> tạo thành sẽ đồng thời sinh ra đúng một ion <code>CO₃²⁻</code>:</p>
            <div class="math-block">[H₂CO₃] ≈ [CO₃²⁻] = x &nbsp;&nbsp;;&nbsp;&nbsp; ` + H.frac('x²', '(0.10 − 2x)²') + ` = 10⁻³·⁹⁸ &nbsp;⟹&nbsp; x ≈ 1.00 × 10⁻³ M</div>
            <p>(Chênh lệch nhỏ giữa <code>[H₂CO₃]</code> và <code>[CO₃²⁻]</code> do thủy phân nước chỉ bằng <code>[OH⁻] − [H⁺] ≈ 2.2 × 10⁻⁶ M</code>, tức chưa tới <code>0.22%</code> so với <code>x = 1.00 × 10⁻³ M</code>!).</p>
            <p>✅ <b>Chốt Bước 2:</b> Nồng độ cân bằng của hai dạng biên xấp xỉ bằng nhau: <code>[H₂CO₃] ≈ [CO₃²⁻] ≈ 1.00 × 10⁻³ M</code>.</p>

            <p><b>Bước 3 (Cộng đối xứng hai phương trình Henderson–Hasselbalch để triệt tiêu logarit):</b></p>
            <p>Tại trạng thái cân bằng chung của toàn dung dịch, cả hai cặp axit – bazơ liên hợp đều phải thỏa mãn đồng thời cùng một giá trị <code>pH</code>:</p>
            <div class="math-block">pH = pK<sub>a1</sub> + log₁₀` + H.frac('[HCO₃⁻]', '[H₂CO₃]') + ` &nbsp;&nbsp;;&nbsp;&nbsp; pH = pK<sub>a2</sub> + log₁₀` + H.frac('[CO₃²⁻]', '[HCO₃⁻]') + `</div>
            <p>Cộng vế theo vế hai phương trình trên, nồng độ <code>[HCO₃⁻]</code> tự triệt tiêu hoàn toàn bên trong tổng hai logarit:</p>
            <div class="math-block">2 · pH = pK<sub>a1</sub> + pK<sub>a2</sub> + log₁₀` + H.frac('[CO₃²⁻]', '[H₂CO₃]') + ` ≈ 6.35 + 10.33 + log₁₀(1) = 16.68 &nbsp;⟹&nbsp; pH = 8.34</div>
            <p>✅ <b>Chốt Bước 3:</b> Phép cộng đối xứng Henderson–Hasselbalch cho trực tiếp <code>pH = 16.68 ÷ 2 = 8.34</code>.</p>

            <p><b>Bước 4 (Ý nghĩa trực quan trên đồ thị phân bố &amp; Kết luận):</b></p>
            <p>Cách giải này chỉ ra bản chất hình học sâu sắc trên giản đồ phân số nồng độ: điểm cực đại của đường <code>α₁(HCO₃⁻)</code> luôn nằm chính xác tại giao điểm đối xứng nơi hai đường biên <code>α₀(H₂CO₃)</code> và <code>α₂(CO₃²⁻)</code> cắt nhau (<code>[H₂CO₃] = [CO₃²⁻]</code>), tức tại <code>pH = 8.34</code>!</p>
            <p>✅ <b>Chốt Bước 4:</b> Đối chiếu đồ thị phân bố xác nhận kết quả duy nhất <code>pH = 8.34</code>.</p>
          `
        },
        {
          tab: 'Cách 3: Giải Số Học Chính Xác Không Bỏ Qua Nước (Kiểm Toán Sai Số)',
          title: 'Thay số trực tiếp vào công thức đầy đủ có chứa Kw và Ka₁ để chứng minh độ chính xác tới hàng phần nghìn pH',
          bodyHtml: `
            <p><b>Bước 1 (Đổi chính xác các hằng số pKa sang dạng lũy thừa cơ số 10 với 4 chữ số có nghĩa):</b></p>
            <p>Trong các đề thi Olympic Hóa học Quốc tế (IChO / USNCO), khi đề có thể bẫy bằng dung dịch muối lưỡng tính rất loãng (<code>10⁻⁴ – 10⁻⁵ M</code>), thói quen tốt nhất là bấm trực tiếp công thức PBE đầy đủ không bỏ qua <code>K<sub>w</sub></code> hay <code>K<sub>a1</sub></code>:</p>
            <ul>
              <li><code>K<sub>a1</sub> = 10⁻⁶·³⁵ = 4.4668 × 10⁻⁷</code>; &nbsp; <code>K<sub>a2</sub> = 10⁻¹⁰·³³ = 4.6774 × 10⁻¹¹</code>; &nbsp; <code>K<sub>w</sub> = 1.000 × 10⁻¹⁴</code>.</li>
              <li>Sử dụng nồng độ cân bằng đã hiệu chỉnh bậc một của ion hiđrocacbonat: <code>[HCO₃⁻] = C ÷ (1 + 2√(K<sub>a2</sub>/K<sub>a1</sub>)) = 0.10 ÷ (1 + 0.02047) = 0.09799 M</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Xác lập bộ thông số chính xác <code>[HCO₃⁻] = 0.09799 M</code>, <code>K<sub>a1</sub> = 4.4668 × 10⁻⁷</code>, <code>K<sub>a2</sub> = 4.6774 × 10⁻¹¹</code>.</p>

            <p><b>Bước 2 (Tính từng tích số ở tử số và tổng ở mẫu số của phương trình PBE đầy đủ):</b></p>
            <p>Tính riêng hai hạng tử đóng góp proton ở tử số:</p>
            <div class="math-block">K<sub>a1</sub> · K<sub>w</sub> = (4.4668 × 10⁻⁷) × (1.000 × 10⁻¹⁴) = 4.4668 × 10⁻²¹</div>
            <div class="math-block">K<sub>a1</sub> · K<sub>a2</sub> · [HCO₃⁻] = (4.4668 × 10⁻⁷) × (4.6774 × 10⁻¹¹) × 0.09799 = 2.0473 × 10⁻¹⁸</div>
            <p>Cộng tử số và mẫu số tường minh:</p>
            <ul>
              <li>Tử số tổng: <code>N = 4.4668 × 10⁻²¹ + 2.0473 × 10⁻¹⁸ = 2.0518 × 10⁻¹⁸</code>.</li>
              <li>Mẫu số tổng: <code>D = K<sub>a1</sub> + [HCO₃⁻] = 4.4668 × 10⁻⁷ + 0.09799 = 0.0979904</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Đã tính chính xác tử số <code>N = 2.0518 × 10⁻¹⁸</code> và mẫu số <code>D = 0.0979904</code> mà không bỏ qua bất kỳ số hạng nào.</p>

            <p><b>Bước 3 (Khai căn tìm [H⁺] chính xác &amp; Chuyển sang thang pH):</b></p>
            <p>Chia <code>N</code> cho <code>D</code> rồi lấy căn bậc hai để tìm nồng độ <code>[H⁺]</code> thực tế:</p>
            <div class="math-block">[H⁺] = √(` + H.frac('2.0518 × 10⁻¹⁸', '0.0979904') + `) = √(2.0939 × 10⁻¹⁷) = 4.5759 × 10⁻⁹ M</div>
            <div class="math-block">pH = −log₁₀(4.5759 × 10⁻⁹) = 8.33952 ≈ 8.34</div>
            <p>✅ <b>Chốt Bước 3:</b> Nghiệm chính xác <code>pH = 8.3395</code> làm tròn đến 2 chữ số thập phân bằng đúng <code>8.34</code>.</p>

            <p><b>Bước 4 (Đánh giá độ lệch biên độ pha loãng &amp; Kết luận):</b></p>
            <p>Độ lệch giữa công thức chính xác (<code>8.3395</code>) và công thức trung điểm <code>½(pK<sub>a1</sub> + pK<sub>a2</sub>) = 8.3400</code> chỉ là <code>−0.0005</code> đơn vị <code>pH</code> (nhỏ hơn 20 lần độ phân giải của máy đo pH điện cực thủy tinh!), khẳng định sự hội tụ hoàn hảo tại <code>pH = 8.34</code>.</p>
            <p>✅ <b>Chốt Bước 4:</b> Phép kiểm toán sai số hoàn tất; đáp số chuẩn xác tuyệt đối là <code>8.34</code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Giá trị <code>pH</code> của dung dịch <code>NaHCO₃ 0.10 M</code> ở <code>25 °C</code> là <code>pH = 8.34</code>.',
      answerCalcHtml: '<code>C = 0.10 M</code> thỏa mãn <code>C · K<sub>a2</sub> = 4.68 × 10⁻¹² ≫ K<sub>w</sub></code> và <code>C ≫ K<sub>a1</sub></code> ⟹ <code>pH = ½(pK<sub>a1</sub> + pK<sub>a2</sub>) = (6.35 + 10.33) ÷ 2 = 8.34</code>.',
      answerVerifyHtml: 'Kiểm chứng bằng phương trình PBE chính xác không bỏ qua nước: <code>[H⁺] = √[(K<sub>a1</sub>K<sub>w</sub> + K<sub>a1</sub>K<sub>a2</sub>[HCO₃⁻]) ÷ (K<sub>a1</sub> + [HCO₃⁻])] = 4.576 × 10⁻⁹ M ⟹ pH = 8.3395 ≈ 8.34</code> (khớp 100%).',
      trapHtml: '<div class="trap-title">⚠️ Ba bẫy kinh điển khi tính pH dung dịch muối axit lưỡng tính</div><ul><li><b>Bẫy 1 (Chỉ xét thủy phân bazơ một chiều giống CH₃COONa mà bỏ quên nấc phân li K<sub>a2</sub>):</b> Nếu dùng sai công thức <code>[OH⁻] = √(C · K<sub>w</sub> / K<sub>a1</sub>) = √(0.10 × 10⁻⁷·⁶⁵) = 1.50 × 10⁻⁴·³²⁵</code> sẽ tính ra <code>pH ≈ 9.68</code> (sai lệch hơn <code>1.3</code> đơn vị pH vì bỏ sót cân bằng tự trao đổi proton <code>2HCO₃⁻ ⇌ H₂CO₃ + CO₃²⁻</code> mạnh gấp 470 lần!).</li><li><b>Bẫy 2 (Chỉ xét phân li axit nấc 2 giống axit yếu đơn chức):</b> Nếu tính sai <code>[H⁺] = √(C · K<sub>a2</sub>) = 10⁻⁵·⁶⁶⁵</code> sẽ ra môi trường axit <code>pH = 5.67 &lt; 7</code>, trái ngược hoàn toàn thực tế dung dịch baking soda <code>NaHCO₃</code> làm xanh giấy quỳ tím ẩm!</li><li><b>Bẫy 3 (Áp dụng máy móc ½(pKa₁ + pKa₂) cho dung dịch cực loãng 10⁻⁶ M hoặc muối NaHSO₄):</b> Khi <code>C → 0</code> thì <code>pH</code> phải tiến về <code>7.00</code> của nước nguyên chất; còn với <code>NaHSO₄</code> thì <code>K<sub>a1</sub></code> mạnh hoàn toàn và <code>K<sub>a2</sub> = 1.0 × 10⁻²</code> khá lớn nên phải giải phương trình bậc hai của nấc 2!</li></ul>',
      mindsetHtml: '<p><b>Mở rộng &amp; Tổng quát hóa:</b> Công thức trung điểm <code>pH ≈ ½(pK<sub>a,i</sub> + pK<sub>a,i+1</sub>)</code> là chìa khóa thống nhất cho mọi hệ lưỡng tính từ muối vô cơ (<code>NaHCO₃: 8.34</code>; <code>NaH₂PO₄: ½(2.15+7.20) = 4.68</code>; <code>Na₂HPO₄: ½(7.20+12.35) = 9.78</code>) cho tới <b>điểm đẳng điện <code>pI</code> của các α-amino axit</b> trong hóa sinh học!</p>',
      exam2: {
        title: 'Phân Số Nồng Độ α₁ Của Ion HCO₃⁻ Trong Hệ Đệm Huyết Tương Máu Ở pH = 7.35',
        exam: 'USNCO National, UKChO & Đề Chọn Đội Tuyển HSG Hóa THPT (Lớp 10–11)',
        twistSummary: 'Biểu diễn phân số mol α₁(pH) của dạng trung gian HCO₃⁻ qua mẫu số đa thức phân bố để chứng minh HCO₃⁻ chiếm hơn 90% tổng cacbonat trong máu người.',
        answerUnit: '%',
        answerTolerance: { value: 90.83, relTol: 0.003, absTol: 0.15 },
        answerPlaceholder: 'Nhập phần trăm mol của dạng HCO₃⁻ (VD: 90.8)...',
        acceptedAnswers: ['90.8', '90,8', '90.83', '90,83'],
        statementHtml: `
          <p>Trong hệ đệm sinh lý của huyết tương máu động mạch người, tổng các dạng cacbonat hòa tan (gồm <code>H₂CO₃*</code>, <code>HCO₃⁻</code> và <code>CO₃²⁻</code>) có các hằng số phân li biểu kiến <code>pK<sub>a1</sub> = 6.35</code> và <code>pK<sub>a2</sub> = 10.35</code>. Xét một mẫu huyết tương được duy trì ổn định tại <code>pH = 7.35</code>.</p>
          <p>Tính phần trăm mol của dạng <code>HCO₃⁻</code> (tức <code>α₁ × 100%</code>) so với tổng nồng độ các dạng cacbonat hòa tan (theo đơn vị <code>%</code>, làm tròn đến 1 chữ số thập phân).</p>
        `,
        hints: [
          'Đặt tổng nồng độ cacbonat hòa tan là <code>C<sub>T</sub> = [H₂CO₃*] + [HCO₃⁻] + [CO₃²⁻]</code> và biểu diễn cả <code>[H₂CO₃*]</code> lẫn <code>[CO₃²⁻]</code> theo <code>[HCO₃⁻]</code>!',
          'Ta có <code>[H₂CO₃*] ÷ [HCO₃⁻] = [H⁺] ÷ K<sub>a1</sub> = 10<sup>pKa1 − pH</sup></code> và <code>[CO₃²⁻] ÷ [HCO₃⁻] = K<sub>a2</sub> ÷ [H⁺] = 10<sup>pH − pKa2</sup></code>.',
          'Tính nghịch đảo <code>1 ÷ α₁ = 10<sup>6.35 − 7.35</sup> + 1 + 10<sup>7.35 − 10.35</sup> = 0.100 + 1 + 0.001 = 1.101</code> rồi lấy <code>(1 ÷ 1.101) × 100%</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao hệ đệm hiđrocacbonat của máu người ở <code>pH = 7.35</code> lại có tỉ lệ <code>[HCO₃⁻] : [H₂CO₃*] = 10 : 1</code> lệch khỏi mốc <code>pK<sub>a1</sub> = 6.35</code> nhưng vẫn chống toan máu cực kỳ hiệu quả? Khi sử dụng hàm phân số nồng độ <code>α<sub>i</sub>(pH)</code> cho axit hai nấc <code>H₂A</code>, thay vì phải tính từng lũy thừa rất nhỏ cỡ <code>10⁻¹⁵</code> hay <code>10⁻²⁴</code> trong công thức chuẩn <code>α₁ = K<sub>a1</sub>[H⁺] ÷ ([H⁺]² + K<sub>a1</sub>[H⁺] + K<sub>a1</sub>K<sub>a2</sub>)</code> dễ gây bấm nhầm số mũ trên máy tính bỏ túi, ta chia cả tử và mẫu cho <code>K<sub>a1</sub>[H⁺]</code>! Ngay lập tức mọi biểu thức biến thành luỹ thừa của hiệu số nguyên <code>pH − pK<sub>a</sub></code> tính nhẩm được trong 3 giây!</p>
          <ol>
            <li><b>Mở khóa 1 (Chuẩn hóa các dạng cacbonat theo dạng trung tâm HCO₃⁻):</b> Tại <code>pH = 7.35</code>, tỉ số axit/đệm là <code>[H₂CO₃*]/[HCO₃⁻] = 10<sup>6.35 − 7.35</sup> = 10⁻¹ = 0.100</code>, còn tỉ số cacbonat bậc hai là <code>[CO₃²⁻]/[HCO₃⁻] = 10<sup>7.35 − 10.35</sup> = 10⁻³ = 0.001</code>.</li>
            <li><b>Mở khóa 2 (Cộng mẫu số phân bố tương đối):</b> Cứ <code>1.000</code> phần <code>HCO₃⁻</code> đi kèm <code>0.100</code> phần <code>H₂CO₃*</code> và <code>0.001</code> phần <code>CO₃²⁻</code>, tổng cộng là <code>1.101</code> phần cacbonat.</li>
            <li><b>Mở khóa 3 (Tính phần trăm α₁):</b> Lấy <code>(1.000 ÷ 1.101) × 100% = 90.8265% ≈ 90.8%</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt thông số hệ cacbonat huyết tương &amp; Định nghĩa phân số nồng độ α₁):</b></p>
          <ul>
            <li>Các hằng số phân li của hệ cacbonat hòa tan: <code>pK<sub>a1</sub> = 6.35</code> (<code>K<sub>a1</sub> = 10⁻⁶·³⁵</code>) và <code>pK<sub>a2</sub> = 10.35</code> (<code>K<sub>a2</sub> = 10⁻¹⁰·³⁵</code>).</li>
            <li>Độ axit của môi trường huyết tương được giữ cố định tại: <code>pH = 7.35</code> ⟹ <code>[H⁺] = 10⁻⁷·³⁵ M</code>.</li>
            <li>Phân số nồng độ của <code>HCO₃⁻</code> được định nghĩa là tỉ số <code>α₁ = [HCO₃⁻] ÷ C<sub>T</sub></code>, với bảo toàn nồng độ tổng <code>C<sub>T</sub> = [H₂CO₃*] + [HCO₃⁻] + [CO₃²⁻]</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Cần xác định <code>%HCO₃⁻ = α₁ × 100%</code> tại <code>pH = 7.35</code> từ <code>pK<sub>a1</sub> = 6.35</code> và <code>pK<sub>a2</sub> = 10.35</code>.</p>

          <p><b>Bước 2 (Chứng minh công thức phân số nồng độ α₁ chuẩn hóa theo hiệu pH − pKa):</b></p>
          <p>Từ hai biểu thức hằng số phân li axit <code>K<sub>a1</sub> = ([H⁺][HCO₃⁻]) ÷ [H₂CO₃*]</code> và <code>K<sub>a2</sub> = ([H⁺][CO₃²⁻]) ÷ [HCO₃⁻]</code>, ta rút nồng độ hai dạng biên theo <code>[HCO₃⁻]</code>:</p>
          <div class="math-block">[H₂CO₃*] = [HCO₃⁻] · ` + H.frac('[H⁺]', 'K<sub>a1</sub>') + ` = [HCO₃⁻] · 10<sup>pK<sub>a1</sub> − pH</sup> &nbsp;;&nbsp; [CO₃²⁻] = [HCO₃⁻] · ` + H.frac('K<sub>a2</sub>', '[H⁺]') + ` = [HCO₃⁻] · 10<sup>pH − pK<sub>a2</sub></sup></div>
          <p>Thay vào tổng <code>C<sub>T</sub></code> và giản ước <code>[HCO₃⁻] ≠ 0</code> để nhận được biểu thức tường minh của <code>α₁</code>:</p>
          <div class="math-block">α₁ = ` + H.frac('[HCO₃⁻]', '[H₂CO₃*] + [HCO₃⁻] + [CO₃²⁻]') + ` = ` + H.frac('1', '10<sup>pK<sub>a1</sub> − pH</sup> + 1 + 10<sup>pH − pK<sub>a2</sub></sup>') + `</div>
          <p>✅ <b>Chốt Bước 2:</b> Thiết lập được công thức không thứ nguyên <code>α₁ = 1 ÷ (10<sup>pKa1 − pH</sup> + 1 + 10<sup>pH − pKa2</sup>)</code>.</p>

          <p><b>Bước 3 (Thay số thực hiện phép tính lũy thừa 10 tròn chẵn &amp; Quy ra phần trăm):</b></p>
          <p>Tính riêng từng số hạng mũ cơ số <code>10</code> tại <code>pH = 7.35</code>:</p>
          <ul>
            <li>Số hạng dạng axit <code>H₂CO₃*</code>: <code>10<sup>6.35 − 7.35</sup> = 10⁻¹·⁰⁰ = 0.1000</code>.</li>
            <li>Số hạng dạng bazơ <code>CO₃²⁻</code>: <code>10<sup>7.35 − 10.35</sup> = 10⁻³·⁰⁰ = 0.0010</code>.</li>
          </ul>
          <p>Thay vào mẫu số để tính <code>α₁</code> và phần trăm mol <code>%HCO₃⁻</code>:</p>
          <div class="math-block">α₁ = ` + H.frac('1', '0.1000 + 1.0000 + 0.0010') + ` = ` + H.frac('1', '1.1010') + ` ≈ 0.908265 &nbsp;⟹&nbsp; %HCO₃⁻ = 90.8265% ≈ 90.8%</div>
          <p>✅ <b>Chốt Bước 3:</b> Ion <code>HCO₃⁻</code> chiếm <code>90.8%</code> (chính xác <code>90.83%</code>) tổng lượng cacbonat hòa tan trong huyết tương ở <code>pH = 7.35</code>.</p>

          <p><b>Bước 4 (Kiểm toán tổng 100% của cả ba phân số α₀ + α₁ + α₂ &amp; Kết luận):</b></p>
          <ul>
            <li>Tính hai dạng còn lại: <code>%H₂CO₃* = (0.100 ÷ 1.101) × 100% = 9.083%</code>; <code>%CO₃²⁻ = (0.001 ÷ 1.101) × 100% = 0.091%</code>.</li>
            <li>Kiểm tra định luật bảo toàn tổng phân số: <code>9.083% + 90.826% + 0.091% = 100.000%</code> (khớp tuyệt đối <code>100%</code>!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Tổng phân bố khép kín <code>100%</code>; đáp số chuẩn làm tròn 1 chữ số thập phân là <code>90.8%</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Sử dụng đa thức mẫu số chuẩn D([H⁺]) của hệ axit hai chức H₂A):</b></p>
          <p>Với mọi hệ điprotic <code>H₂A</code>, đa thức mẫu số phân bố là <code>D = [H⁺]² + K<sub>a1</sub>[H⁺] + K<sub>a1</sub>K<sub>a2</sub></code>, và phân số nồng độ bậc một là <code>α₁ = (K<sub>a1</sub>[H⁺]) ÷ D</code>. Thay trực tiếp <code>[H⁺] = 10⁻⁷·³⁵</code>, <code>K<sub>a1</sub> = 10⁻⁶·³⁵</code>, <code>K<sub>a2</sub> = 10⁻¹⁰·³⁵</code>:</p>
          <div class="math-block">[H⁺]² = 10⁻¹⁴·⁷⁰ &nbsp;;&nbsp; K<sub>a1</sub>[H⁺] = 10⁻¹³·⁷⁰ = 10 × 10⁻¹⁴·⁷⁰ &nbsp;;&nbsp; K<sub>a1</sub>K<sub>a2</sub> = 10⁻¹⁶·⁷⁰ = 0.01 × 10⁻¹⁴·⁷⁰</div>

          <p><b>Bước 2 (Đặt nhân tử chung 10⁻¹⁴·⁷⁰ để rút tỉ số nguyên):</b></p>
          <div class="math-block">α₁ = ` + H.frac('10 × 10⁻¹⁴·⁷⁰', '(1 + 10 + 0.01) × 10⁻¹⁴·⁷⁰') + ` = ` + H.frac('10', '11.01') + ` = ` + H.frac('1000', '1101') + ` ≈ 0.908265 &nbsp;(90.8%)</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Đặt thừa số lũy thừa chung <code>10⁻¹⁴·⁷⁰</code> ở Cách 2 cho thấy ngay tỉ lệ ba dạng trong máu người là <code>[H₂CO₃*] : [HCO₃⁻] : [CO₃²⁻] = 1 : 10 : 0.01 = 100 : 1000 : 1</code>, cực kỳ tiện lợi khi đề thi yêu cầu tính đồng thời cả ba nồng độ từ tổng <code>C<sub>T</sub> = 25.0 mM</code> của máu động mạch!</p>
        `,
        finalAnswerHtml: 'Phần trăm mol của dạng <code>HCO₃⁻</code> trong hệ cacbonat huyết tương ở <code>pH = 7.35</code> là <code>90.8%</code> (chính xác <code>1000/1101 ≈ 90.83%</code>).',
        answerCalcHtml: '<code>α₁ = 1 ÷ (10<sup>6.35 − 7.35</sup> + 1 + 10<sup>7.35 − 10.35</sup>) = 1 ÷ (0.100 + 1 + 0.001) = 1 ÷ 1.101 = 0.908265 ⟹ 90.8%</code>.',
        answerVerifyHtml: 'Kiểm chứng tổng phân bố 3 dạng: <code>α₀ = 0.100/1.101 = 9.083%</code>, <code>α₁ = 1/1.101 = 90.826%</code>, <code>α₂ = 0.001/1.101 = 0.091%</code>; tổng <code>9.083% + 90.826% + 0.091% = 100.000%</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy sai số thường gặp khi tính phân số nồng độ α<sub>i</sub>(pH)</div><ul><li><b>Bẫy 1 (Bỏ quên dạng CO₃²⁻ hoặc nhầm tỉ số 10 : 1 thành 90.0% thay vì 90.9% / 90.8%):</b> Nhiều học sinh nhẩm vội <code>[HCO₃⁻]/[H₂CO₃*] = 10</code> rồi ghi <code>90%</code> (lấy nhầm <code>9/10</code> thay vì <code>10/11 = 90.91%</code>, và nếu bỏ qua luôn <code>CO₃²⁻</code> thì lệch mất <code>0.08%</code> so với <code>1000/1101 = 90.83%</code>!).</li><li><b>Bẫy 2 (Đảo dấu số mũ pH − pKa trong mẫu số phân bố):</b> Viết nhầm <code>10<sup>pH − pKa1</sup> = 10⁺¹ = 10</code> cho số hạng đầu dẫn tới kết quả phi lý <code>α₁ = 1 ÷ 11.001 = 9.09%</code> (trong khi <code>pH = 7.35</code> nằm giữa <code>6.35</code> và <code>10.35</code> nên <code>HCO₃⁻</code> bắt buộc là dạng chiếm áp đảo!).</li><li><b>Bẫy 3 (Nhầm biểu thức tử số của α₁ với α₀ hoặc α₂):</b> Tử số của <code>α₀(H₂A)</code> là <code>[H⁺]²</code>, của <code>α₁(HA⁻)</code> là <code>K<sub>a1</sub>[H⁺]</code>, còn của <code>α₂(A²⁻)</code> là <code>K<sub>a1</sub>K<sub>a2</sub></code>.</li></ul>'
      },
      exam3: {
        title: 'Giải Chính Xác Định Luật Pha Loãng Ostwald C·α²/(1 − α) = Ka Cho Độ Điện Ly α',
        exam: 'Đề Thi Olympic 30/4, HSG Hóa 11 Chuyên & Vseros Nga',
        twistSummary: 'Khi độ điện ly nằm quanh ngưỡng 4–5%, xấp xỉ thô √(Ka/C) gây sai số vượt dung sai; bắt buộc giải chính xác phương trình bậc hai Ostwald C·α² + Ka·α − Ka = 0.',
        answerUnit: '%',
        answerTolerance: { value: 4.0, relTol: 0.005, absTol: 0.02 },
        answerPlaceholder: 'Nhập độ điện ly chính xác α theo % (VD: 4.0)...',
        acceptedAnswers: ['4', '4.0', '4.00', '4,0', '4,00'],
        statementHtml: `
          <p>Một dung dịch axit yếu đơn chức <code>HA</code> có nồng độ phân tích <code>C = 0.0240 M</code> và hằng số phân li axit <code>K<sub>a</sub> = 4.00 × 10⁻⁵</code> ở <code>25 °C</code> (bỏ qua sự tự phân li rất nhỏ của dung môi nước).</p>
          <p>Tính chính xác độ điện ly <code>α</code> của axit <code>HA</code> theo phương trình bậc hai định luật pha loãng Ostwald <code>C · α² ÷ (1 − α) = K<sub>a</sub></code> (theo đơn vị <code>%</code>).</p>
        `,
        hints: [
          'Đừng dùng công thức gần đúng <code>α ≈ √(K<sub>a</sub> ÷ C)</code> (ra <code>4.08%</code> bị lệch khỏi nghiệm chính xác)! Đề bài yêu cầu giải chính xác phương trình bậc hai Ostwald.',
          'Đặt tỉ số không thứ nguyên <code>k = K<sub>a</sub> ÷ C = (4.00 × 10⁻⁵) ÷ 0.0240 = 1 ÷ 600</code>, đưa phương trình về dạng hệ số nguyên tuyệt đẹp: <code>600α² + α − 1 = 0</code>!',
          'Tính biệt thức <code>Δ = 1² − 4 × 600 × (−1) = 2401 = 49²</code> để tìm nghiệm dương chính xác <code>α = (−1 + 49) ÷ 1200</code> rồi nhân với <code>100%</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Định luật pha loãng Ostwald (Wilhelm Ostwald, Giải Nobel Hóa học 1909) thiết lập mối liên hệ bất biến giữa đại lượng vĩ mô đo được qua độ dẫn điện đương lượng (độ điện ly <code>α</code>) và hằng số cân bằng nhiệt động <code>K<sub>a</sub></code>: <code>K<sub>a</sub> = Cα² ÷ (1 − α)</code>. Khi dung dịch khá đặc, học sinh quen tay bỏ <code>α</code> cạnh <code>1</code> ở mẫu số để viết <code>α ≈ √(K<sub>a</sub>/C)</code>. Nhưng ở nồng độ loãng <code>C = 0.0240 M</code> trong bài toán này, phép bỏ mẫu số <code>1 − α = 0.960</code> làm tăng vọt tử số giả tạo và đẩy kết quả sai lên <code>4.08%</code> thay vì nghiệm hữu tỉ tròn trịa <code>4.00%</code>! Bí quyết giải nhanh không sai số làm tròn của học sinh giỏi Quốc gia là chia ngay hai vế cho <code>C</code> để tạo phương trình nguyên <code>(C/K<sub>a</sub>)α² + α − 1 = 0</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Lập bảng cân bằng ICE theo độ điện ly α):</b> Tại cân bằng <code>[H⁺] = [A⁻] = Cα</code> và <code>[HA] = C(1 − α)</code>, thế vào <code>K<sub>a</sub></code> được <code>Cα² ÷ (1 − α) = K<sub>a</sub></code>.</li>
            <li><b>Mở khóa 2 (Đưa về phương trình bậc hai hệ số nguyên):</b> Vì <code>C ÷ K<sub>a</sub> = 0.0240 ÷ (4.00 × 10⁻⁵) = 600</code>, phương trình trở thành <code>600α² + α − 1 = 0</code>.</li>
            <li><b>Mở khóa 3 (Giải nghiệm chính xác):</b> Với <code>√Δ = √2401 = 49</code>, lấy nghiệm vật lý <code>α = 48 ÷ 1200 = 0.0400 = 4.00%</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Thiết lập bảng nồng độ cân bằng theo độ điện ly α &amp; Kiểm tra điều kiện bỏ qua nước):</b></p>
          <ul>
            <li>Nồng độ đầu của axit yếu đơn chức <code>HA</code>: <code>C = 0.0240 M</code>; hằng số axit <code>K<sub>a</sub> = 4.00 × 10⁻⁵</code> (tích <code>C · K<sub>a</sub> = 9.60 × 10⁻⁷ ≫ K<sub>w</sub> = 10⁻¹⁴</code> nên bỏ qua phân li của nước là hoàn toàn chính xác).</li>
            <li>Gọi <code>α</code> (<code>0 &lt; α &lt; 1</code>) là độ điện ly của <code>HA</code>. Xét cân bằng <code>HA(aq) ⇌ H⁺(aq) + A⁻(aq)</code>: tại cân bằng có <code>[H⁺] = [A⁻] = Cα</code> và <code>[HA] = C − Cα = C(1 − α)</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Nồng độ cân bằng các cấu tử là <code>[H⁺] = [A⁻] = 0.0240α</code> và <code>[HA] = 0.0240(1 − α)</code>.</p>

          <p><b>Bước 2 (Thiết lập phương trình Định luật pha loãng Ostwald &amp; Quy về hệ số nguyên):</b></p>
          <p>Thay các nồng độ cân bằng vào biểu thức định luật tác dụng khối lượng của <code>K<sub>a</sub></code>:</p>
          <div class="math-block">K<sub>a</sub> = ` + H.frac('[H⁺][A⁻]', '[HA]') + ` = ` + H.frac('(Cα)(Cα)', 'C(1 − α)') + ` = ` + H.frac('C · α²', '1 − α') + `</div>
          <p>Chia hai vế cho <code>K<sub>a</sub></code> (nhận thấy tỉ số nghịch đảo <code>C ÷ K<sub>a</sub> = 0.0240 ÷ (4.00 × 10⁻⁵) = 600</code> là số nguyên chẵn!) rồi nhân chéo khử mẫu <code>(1 − α)</code>:</p>
          <div class="math-block">600 · α² = 1 − α &nbsp;⟺&nbsp; 600α² + α − 1 = 0</div>
          <p>✅ <b>Chốt Bước 2:</b> Đưa được định luật Ostwald về phương trình bậc hai hệ số nguyên <code>600α² + α − 1 = 0</code>.</p>

          <p><b>Bước 3 (Giải phương trình bậc hai tìm nghiệm vật lý 0 &lt; α &lt; 1 &amp; Quy đổi sang %):</b></p>
          <p>Tính biệt thức <code>Δ</code> của phương trình bậc hai <code>600α² + α − 1 = 0</code>:</p>
          <div class="math-block">Δ = 1² − 4 × 600 × (−1) = 1 + 2400 = 2401 = 49²</div>
          <p>Do độ điện ly luôn dương (<code>α &gt; 0</code>), ta loại nghiệm âm và nhận nghiệm dương duy nhất:</p>
          <div class="math-block">α = ` + H.frac('−1 + √2401', '2 × 600') + ` = ` + H.frac('−1 + 49', '1200') + ` = ` + H.frac('48', '1200') + ` = ` + H.frac('1', '25') + ` = 0.0400 &nbsp;⟹&nbsp; α = 4.00%</div>
          <p>✅ <b>Chốt Bước 3:</b> Độ điện ly chính xác của axit <code>HA</code> là <code>α = 4.0%</code> (hay <code>4.00%</code>).</p>

          <p><b>Bước 4 (Thử ngược lại trực tiếp vào phương trình Ostwald gốc &amp; Kết luận):</b></p>
          <ul>
            <li><b>Thế ngược <code>α = 0.0400</code>:</b> <code>C · α² ÷ (1 − α) = 0.0240 × (0.0400)² ÷ (1 − 0.0400) = (0.0240 ÷ 0.9600) × 1.600 × 10⁻³ = 0.0250 × 1.600 × 10⁻³ = 4.00 × 10⁻⁵ = K<sub>a</sub></code> (khớp tuyệt đối không lệch một chữ số nào!).</li>
            <li><b>Nồng độ proton tương ứng:</b> <code>[H⁺] = 0.0240 × 0.0400 = 9.60 × 10⁻⁴ M</code> (<code>pH = 3.018</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Phép thế ngược khớp tuyệt đối <code>K<sub>a</sub> = 4.00 × 10⁻⁵</code>; kết luận <code>α = 4.0%</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Giải trực tiếp theo nồng độ [H⁺] = x hoặc phân tích nhân tử nhẩm nhanh):</b></p>
          <p>Trên phương trình <code>600α² + α − 1 = 0</code>, nhận thấy hai số nguyên liên tiếp <code>24 × 25 = 600</code> và <code>25 − 24 = 1</code>, ta phân tích thành nhân tử ngay lập tức mà không cần bấm căn bậc hai: <code>(25α − 1)(24α + 1) = 0 ⟹ α = 1/25 = 0.0400 = 4.00%</code>! Hoặc giải theo nồng độ <code>x = [H⁺]</code> từ <code>x² + K<sub>a</sub>x − K<sub>a</sub>C = 0</code>:</p>
          <div class="math-block">x² + (4.00 × 10⁻⁵)x − 9.60 × 10⁻⁷ = 0 &nbsp;⟹&nbsp; x = ` + H.frac('−4.00 × 10⁻⁵ + 1.96 × 10⁻³', '2') + ` = 9.60 × 10⁻⁴ M</div>

          <p><b>Bước 2 (Chia [H⁺] cho nồng độ gốc C để thu độ điện ly α):</b></p>
          <div class="math-block">α = ` + H.frac('[H⁺]', 'C') + ` = ` + H.frac('9.60 × 10⁻⁴ M', '0.0240 M') + ` × 100% = 4.00%</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Giải theo biến nồng độ <code>x = [H⁺]</code> ở Cách 2 là lựa chọn tối ưu khi đề bài hỏi liên hoàn cả <b><code>pH</code> và độ điện ly <code>α</code></b>, hoặc khi trong dung dịch có mặt thêm ion chung <code>NaA</code> nồng độ <code>C<sub>m</sub></code> (khi đó phương trình <code>x(C<sub>m</sub> + x)/(C − x) = K<sub>a</sub></code> viết theo <code>x</code> gọn hơn hẳn viết theo <code>α</code>!).</p>
        `,
        finalAnswerHtml: 'Độ điện ly chính xác của axit <code>HA</code> theo định luật pha loãng Ostwald là <code>α = 4%</code> (<code>4.00%</code>).',
        answerCalcHtml: '<code>(C ÷ K<sub>a</sub>)α² + α − 1 = 0 ⟺ 600α² + α − 1 = (25α − 1)(24α + 1) = 0 ⟹ α = 1/25 = 0.0400 = 4.00%</code>.',
        answerVerifyHtml: 'Thay <code>α = 0.0400</code> vào vế trái: <code>0.0240 × 0.0400² ÷ (1 − 0.0400) = 3.84 × 10⁻⁵ ÷ 0.9600 = 4.00 × 10⁻⁵ = K<sub>a</sub></code> (khớp chính xác 100%).',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy tính toán thường gặp với Định luật pha loãng Ostwald</div><ul><li><b>Bẫy 1 (Dùng công thức xấp xỉ thô α ≈ √(K<sub>a</sub>/C) bỏ quên 1 − α ở mẫu số):</b> Tính nhầm <code>α ≈ √(1/600) = 4.082%</code> (sai lệch <code>+0.082%</code>, vượt xa ngưỡng sai số cho phép!). Dù <code>4% &lt; 5%</code>, khi đề yêu cầu giải chính xác phương trình bậc hai Ostwald thì bắt buộc phải giữ mẫu số <code>(1 − α)</code>!</li><li><b>Bẫy 2 (Quên nhân 100% khi đổi sang đơn vị phần trăm):</b> Giải đúng <code>α = 0.0400</code> nhưng điền thẳng <code>0.04</code> vào ô đáp số có đơn vị <code>%</code> (tức biến thành <code>0.04%</code>, sai gấp <code>100</code> lần!).</li><li><b>Bẫy 3 (Ngộ nhận pha loãng dung dịch làm giảm độ điện ly α):</b> Khi pha loãng (<code>C</code> giảm), nồng độ <code>[H⁺]</code> giảm nhưng <b>độ điện ly <code>α</code> luôn TĂNG</b> tiến dần tới <code>100%</code> khi <code>C → 0</code>!</li></ul>'
      },
      exam4: {
        title: 'Cửa Sổ pH Cực Đại Tách Chọn Lọc Hoàn Toàn CuS↓ Khỏi Ion Fe²⁺ Bằng Khí H₂S Bão Hòa',
        exam: 'Đề HSG Quốc Gia VChO, Olympic Hóa Học Nga & IChO Preparatory',
        twistSummary: 'Điều khiển nồng độ phối tử kết tủa [S²⁻] thông qua bình phương [H⁺]² để kết tủa hoàn toàn sunfua nhóm II (CuS) mà giữ nguyên cation nhóm III (Fe²⁺) trong dung dịch.',
        answerUnit: '',
        answerTolerance: { value: 2.0, relTol: 0.005, absTol: 0.02 },
        answerPlaceholder: 'Nhập giá trị pH lớn nhất để FeS chưa kết tủa (VD: 2.0)...',
        acceptedAnswers: ['2', '2.0', '2.00', '2,0'],
        statementHtml: `
          <p>Sục khí <code>H₂S</code> liên tục đến bão hòa (duy trì nồng độ phân tử <code>[H₂S] = 0.10 M</code> không đổi) vào dung dịch chứa đồng thời hai ion kim loại <code>Cu²⁺ 0.10 M</code> và <code>Fe²⁺ 0.10 M</code> ở <code>25 °C</code>. Biết axit yếu hai nấc <code>H₂S</code> có tích hai hằng số phân li <code>K<sub>a1</sub> · K<sub>a2</sub> = 1.0 × 10⁻²⁰</code>, tích số tan của hai muối sunfua lần lượt là <code>K<sub>sp</sub>(CuS) = 1.0 × 10⁻³⁶</code> và <code>K<sub>sp</sub>(FeS) = 1.0 × 10⁻¹⁸</code>.</p>
          <p>Tính giá trị <code>pH</code> lớn nhất của dung dịch để kết tủa <code>FeS</code> vẫn chưa xuất hiện (trong khi <code>CuS</code> đã kết tủa hoàn toàn).</p>
        `,
        hints: [
          'Nhân hai hằng số phân li của <code>H₂S</code> (<code>H₂S ⇌ 2H⁺ + S²⁻</code>): ta có hệ thức điều khiển nồng độ ion sunfua <code>[S²⁻] = (K<sub>a1</sub> · K<sub>a2</sub> · [H₂S]) ÷ [H⁺]² = 1.0 × 10⁻²¹ ÷ [H⁺]²</code>!',
          'Để kết tủa <code>FeS</code> <b>vẫn chưa xuất hiện</b> khi <code>[Fe²⁺] = 0.10 M</code>, tích số ion phải thỏa mãn <code>[Fe²⁺] · [S²⁻] ≤ K<sub>sp</sub>(FeS) = 1.0 × 10⁻¹⁸</code>, suy ra trần nồng độ <code>[S²⁻]<sub>max</sub> = 1.0 × 10⁻¹⁷ M</code>.',
          'Thay <code>[S²⁻]<sub>max</sub> = 1.0 × 10⁻¹⁷ M</code> vào hệ thức bước 1 để giải tìm <code>[H⁺]<sub>min</sub></code> (ứng với <code>pH<sub>max</sub></code>), đồng thời kiểm tra lại xem tại <code>pH</code> đó <code>[Cu²⁺]</code> còn lại đã nhỏ hơn <code>10⁻⁶ M</code> chưa!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Đây chính là nền tảng hóa lý kinh điển của <b>Bảng phân tích định tính cation theo phương pháp H₂S (Fresenius)</b> trong mọi giáo trình Hóa Phân Tích Đại học và đề thi IChO! Cả <code>CuS</code> và <code>FeS</code> đều là muối sunfua rất ít tan trong nước trung tính, nhưng tích số tan của chúng cách biệt tới <code>18</code> bậc độ lớn (<code>10⁻³⁶</code> so với <code>10⁻¹⁸</code>). Khi sục <code>H₂S</code> bão hòa (<code>0.10 M</code>), nồng độ ion kết tủa <code>[S²⁻] = 10⁻²¹ ÷ [H⁺]²</code> tỉ lệ nghịch với bình phương nồng độ proton: mỗi khi giảm <code>1</code> đơn vị <code>pH</code>, nồng độ <code>[S²⁻]</code> bị ép nhỏ đi <code>100</code> lần! Nếu tăng <code>pH</code> quá cao thì <code>[S²⁻]</code> vượt ngưỡng làm <code>FeS</code> kết tủa lẫn vào <code>CuS</code>; do đó giới hạn trên <code>pH<sub>max</sub></code> chính là thời điểm tới hạn <code>[Fe²⁺][S²⁻] = K<sub>sp</sub>(FeS)</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Lập hàm điều khiển [S²⁻] theo [H⁺] trong dung dịch H₂S bão hòa):</b> Từ <code>K<sub>a1</sub>K<sub>a2</sub> = [H⁺]²[S²⁻]/[H₂S] = 1.0 × 10⁻²⁰</code> với <code>[H₂S] = 0.10 M</code>, suy ra <code>[S²⁻] = 1.0 × 10⁻²¹ ÷ [H⁺]²</code>.</li>
            <li><b>Mở khóa 2 (Giải ngưỡng tới hạn không kết tủa FeS):</b> Điều kiện <code>0.10 × [S²⁻] ≤ 1.0 × 10⁻¹⁸ ⟹ [S²⁻] ≤ 1.0 × 10⁻¹⁷ M ⟹ [H⁺]² ≥ 1.0 × 10⁻⁴ ⟹ [H⁺] ≥ 1.0 × 10⁻² M</code>, chốt <code>pH<sub>max</sub> = 2.00</code>.</li>
            <li><b>Mở khóa 3 (Kiểm chứng CuS đã kết tủa định lượng hoàn toàn):</b> Tại <code>pH = 2.00</code>, <code>[Cu²⁺]<sub>còn lại</sub> = 10⁻³⁶ ÷ 10⁻¹⁷ = 10⁻¹⁹ M ≪ 10⁻⁶ M</code> (tách sạch <code>100%</code>!).</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện cân bằng đa pha &amp; Lập phương trình phân li tổng gộp của H₂S):</b></p>
          <ul>
            <li>Nồng độ các cation kim loại ban đầu cần tách: <code>[Cu²⁺]₀ = 0.10 M</code> và <code>[Fe²⁺]₀ = 0.10 M</code>; nồng độ <code>H₂S</code> bão hòa duy trì cố định: <code>[H₂S] = 0.10 M</code>.</li>
            <li>Tích số tan: <code>K<sub>sp</sub>(CuS) = 1.0 × 10⁻³⁶</code>; <code>K<sub>sp</sub>(FeS) = 1.0 × 10⁻¹⁸</code>.</li>
            <li>Nhân hai nấc phân li của <code>H₂S</code> (<code>H₂S ⇌ H⁺ + HS⁻</code> và <code>HS⁻ ⇌ H⁺ + S²⁻</code>), ta được cân bằng gộp:</li>
          </ul>
          <div class="math-block">H₂S(aq) ` + H.eqRxn('K₁₂') + ` 2H⁺(aq) + S²⁻(aq) &nbsp;;&nbsp; K₁₂ = K<sub>a1</sub> · K<sub>a2</sub> = ` + H.frac('[H⁺]² · [S²⁻]', '[H₂S]') + ` = 1.0 × 10⁻²⁰</div>
          <p>Thay <code>[H₂S] = 0.10 M</code> vào biểu thức trên, ta rút được nồng độ <code>[S²⁻]</code> theo <code>[H⁺]</code>:</p>
          <div class="math-block">[S²⁻] = ` + H.frac('1.0 × 10⁻²⁰ × 0.10', '[H⁺]²') + ` = ` + H.frac('1.0 × 10⁻²¹', '[H⁺]²') + `</div>
          <p>✅ <b>Chốt Bước 1:</b> Trong dung dịch bão hòa <code>H₂S 0.10 M</code>, nồng độ sunfua tự do luôn tuân theo <code>[S²⁻] = 1.0 × 10⁻²¹ ÷ [H⁺]²</code>.</p>

          <p><b>Bước 2 (Thiết lập bất đẳng thức ngăn kết tủa FeS↓ xuất hiện):</b></p>
          <p>Để ion <code>Fe²⁺</code> (<code>0.10 M</code>) hoàn toàn ở lại trong dung dịch mà kết tủa <code>FeS</code> chưa tách ra, tích số nồng độ ion của <code>FeS</code> không được vượt quá tích số tan <code>K<sub>sp</sub>(FeS)</code>:</p>
          <div class="math-block">Q<sub>sp</sub>(FeS) = [Fe²⁺]₀ · [S²⁻] ≤ K<sub>sp</sub>(FeS) &nbsp;⟹&nbsp; [S²⁻] ≤ ` + H.frac('1.0 × 10⁻¹⁸', '0.10') + ` = 1.0 × 10⁻¹⁷ M</div>
          <p>✅ <b>Chốt Bước 2:</b> Ngưỡng nồng độ sunfua tối đa cho phép mà chưa làm kết tủa <code>FeS</code> là <code>[S²⁻]<sub>max</sub> = 1.0 × 10⁻¹⁷ M</code>.</p>

          <p><b>Bước 3 (Giải tìm [H⁺]<sub>min</sub> và giá trị pH cực đại pH<sub>max</sub>):</b></p>
          <p>Thế biểu thức <code>[S²⁻] = 1.0 × 10⁻²¹ ÷ [H⁺]²</code> vào điều kiện <code>[S²⁻] ≤ 1.0 × 10⁻¹⁷ M</code>:</p>
          <div class="math-block">` + H.frac('1.0 × 10⁻²¹', '[H⁺]²') + ` ≤ 1.0 × 10⁻¹⁷ &nbsp;⟺&nbsp; [H⁺]² ≥ ` + H.frac('1.0 × 10⁻²¹', '1.0 × 10⁻¹⁷') + ` = 1.0 × 10⁻⁴</div>
          <div class="math-block">[H⁺] ≥ 1.0 × 10⁻² M &nbsp;⟹&nbsp; pH ≤ −log₁₀(1.0 × 10⁻²) = 2.00</div>
          <p>✅ <b>Chốt Bước 3:</b> Giá trị <code>pH</code> lớn nhất để kết tủa <code>FeS</code> vẫn chưa xuất hiện là <code>pH<sub>max</sub> = 2.0</code> (hay <code>2.00</code>).</p>

          <p><b>Bước 4 (Kiểm chứng mức độ kết tủa hoàn toàn của CuS↓ tại pH = 2.00 &amp; Kết luận):</b></p>
          <ul>
            <li><b>Nồng độ Cu²⁺ còn sót lại tại pH = 2.00 (<code>[S²⁻] = 1.0 × 10⁻¹⁷ M</code>):</b> <code>[Cu²⁺]<sub>dư</sub> = K<sub>sp</sub>(CuS) ÷ [S²⁻] = (1.0 × 10⁻³⁶) ÷ (1.0 × 10⁻¹⁷) = 1.0 × 10⁻¹⁹ M ≪ 10⁻⁶ M</code> (tiêu chuẩn tách định lượng trong Hóa phân tích!).</li>
            <li><b>Độ rộng toàn cửa sổ pH tách chọn lọc:</b> Để <code>[Cu²⁺]<sub>dư</sub> ≤ 10⁻⁶ M</code> chỉ cần <code>[S²⁻] ≥ 10⁻³⁰ M ⟺ pH ≥ −4.5</code>, nên thực tế giữ dung dịch bằng <code>HCl ~0.01–0.3 M (pH ≈ 0.5–2.0)</code> tách tuyệt đối sạch <code>CuS↓</code> khỏi <code>Fe²⁺</code>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Tại ngưỡng biên trên <code>pH = 2.0</code>, <code>CuS</code> đã kết tủa hoàn toàn (<code>99.999...%</code>) trong khi <code>FeS</code> vừa chạm ngưỡng bão hòa chưa kết tủa.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Tổ hợp trực tiếp cân bằng dị thể tổng gộp không cần tính trung gian [S²⁻]):</b></p>
          <p>Cộng cân bằng <code>H₂S(aq) ⇌ 2H⁺(aq) + S²⁻(aq)</code> (<code>K₁₂ = 10⁻²⁰</code>) với nghịch đảo cân bằng hòa tan <code>Fe²⁺(aq) + S²⁻(aq) ⇌ FeS(r)</code> (<code>1/K<sub>sp</sub> = 10¹⁸</code>), ta được phản ứng kết tủa trực tiếp bằng khí <code>H₂S</code>:</p>
          <div class="math-block">Fe²⁺(aq) + H₂S(aq) ` + H.eqRxn('K<sub>pư</sub>') + ` FeS(r) + 2H⁺(aq) &nbsp;;&nbsp; K<sub>pư</sub> = ` + H.frac('K<sub>a1</sub> · K<sub>a2</sub>', 'K<sub>sp</sub>(FeS)') + ` = ` + H.frac('1.0 × 10⁻²⁰', '1.0 × 10⁻¹⁸') + ` = 1.0 × 10⁻²</div>

          <p><b>Bước 2 (Áp dụng điều kiện xuất hiện pha rắn tại ngưỡng bão hòa):</b></p>
          <p>Tại điểm tới hạn bắt đầu xuất hiện hạt vi tinh thể <code>FeS(r)</code> đầu tiên, thương số phản ứng đạt đúng <code>K<sub>pư</sub></code>:</p>
          <div class="math-block">` + H.frac('[H⁺]<sub>min</sub>²', '[Fe²⁺]₀ · [H₂S]') + ` = 1.0 × 10⁻² &nbsp;⟹&nbsp; [H⁺]<sub>min</sub>² = 1.0 × 10⁻² × 0.10 × 0.10 = 1.0 × 10⁻⁴ &nbsp;⟹&nbsp; pH<sub>max</sub> = 2.00</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Tổ hợp hằng số cân bằng dị thể <code>K<sub>pư</sub> = K<sub>a1</sub>K<sub>a2</sub> / K<sub>sp</sub></code> ở Cách 2 là phương pháp chuẩn mực của đội tuyển IChO: nó cho thấy ngay vì sao <code>CuS</code> (<code>K<sub>pư</sub> = 10⁺¹⁶ ≫ 1</code>) không tan trong axit loãng <code>HCl</code>, còn <code>FeS</code> (<code>K<sub>pư</sub> = 10⁻²</code>, tức phản ứng chiều nghịch <code>FeS + 2H⁺ ⟶ Fe²⁺ + H₂S↑</code> có <code>K = 100</code>!) lại tan dễ dàng trong <code>HCl</code> để điều chế khí <code>H₂S</code> trong bình Kipp!</p>
        `,
        finalAnswerHtml: 'Giá trị <code>pH</code> lớn nhất của dung dịch để <code>FeS</code> vẫn chưa kết tủa là <code>pH = 2</code> (<code>pH<sub>max</sub> = 2.00</code>).',
        answerCalcHtml: '<code>[S²⁻]<sub>max</sub> = K<sub>sp</sub>(FeS) ÷ [Fe²⁺] = 10⁻¹⁸ ÷ 0.10 = 10⁻¹⁷ M = (10⁻²⁰ × 0.10) ÷ [H⁺]² ⟹ [H⁺]<sub>min</sub> = 10⁻² M ⟹ pH<sub>max</sub> = 2.00</code>.',
        answerVerifyHtml: 'Kiểm chứng tại <code>pH = 2.00</code>: <code>Q<sub>sp</sub>(FeS) = 0.10 × 10⁻¹⁷ = 1.0 × 10⁻¹⁸ = K<sub>sp</sub>(FeS)</code> (chưa kết tủa), trong khi <code>[Cu²⁺]<sub>dư</sub> = 10⁻³⁶ ÷ 10⁻¹⁷ = 10⁻¹⁹ M</code> (đã kết tủa hoàn toàn).',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy lũy thừa &amp; cân bằng đa nấc trong bài toán Tách kết tủa Sunfua</div><ul><li><b>Bẫy 1 (Quên bình phương [H⁺]² trong biểu thức K<sub>a1</sub>·K<sub>a2</sub> của axit hai nấc H₂S):</b> Viết sai <code>[H⁺][S²⁻]/[H₂S] = 10⁻²⁰</code> dẫn tới <code>[H⁺] = 10⁻⁴ M</code> và điền đáp số sai gấp đôi <code>pH = 4.0</code>! Nhớ rằng <code>H₂S</code> tách tới <b>2 proton</b> để sinh ra <code>S²⁻</code>.</li><li><b>Bẫy 2 (Quên nhân nồng độ [H₂S] = 0.10 M ở tử số):</b> Lấy nhầm <code>[S²⁻] = 10⁻²⁰ ÷ [H⁺]²</code> làm lệch <code>[H⁺]² = 10⁻³</code> và ra đáp số sai <code>pH = 1.50</code>!</li><li><b>Bẫy 3 (Bỏ qua sự giải phóng H⁺ làm giảm pH tự phát nếu dung dịch không được đệm pH):</b> Phản ứng <code>Cu²⁺ + H₂S ⟶ CuS↓ + 2H⁺</code> tự sinh thêm <code>2 × 0.10 = 0.20 M H⁺</code>, nên muốn duy trì tại đúng cửa sổ <code>pH = 2.0</code> trong thực nghiệm phải điều chỉnh pH sau khi kết tủa <code>CuS</code>!</li></ul>'
      }
    },
    /* ======================================================================
       CHUYÊN ĐỀ 312: THẾ THƠM SE_Ar (HỆ SỐ TỐC ĐỘ RIÊNG PHẦN f_p), ALDOL, HALOFORM CHI₃ & CHIẾT pKa
       ====================================================================== */
    {
      id: 312,
      grade: 3,
      domain: 'org',
      curriculumRank: 7.5,
      traditions: ['uk_eu', 'us', 'vn', 'intl'],
      topic: 'Chuyên đề 12: Thế Thơm SE_Ar (Hệ Số Tốc Độ Riêng Phần f_p), Cộng Ái Nhân Cacbonyl (Aldol, Haloform CHI₃) & Chiết pKa',
      shortTitle: 'Thế Thơm SE_Ar (Hệ Số f_p), Ngưng Tụ Aldol, Phản Ứng Haloform CHI₃ & Chiết pKa',
      title: 'Hệ Số Tốc Độ Riêng Phần (Partial Rate Factor f_p) Trong Nitro Hóa Vòng Thơm Toluen',
      exam: 'UKChO, Cambridge C3L6, USNCO National & Đề Chọn Đội Tuyển HSG Hóa THPT',
      stars: 4,
      vizId: 'chem_312_aromatic_carbonyl',
      vizTitle: 'Phòng Thí Nghiệm Định Hướng Thế Thơm SE_Ar (f_o, f_m, f_p), Ngưng Tụ Aldol & Phễu Chiết pKa',
      vizGuideHtml: 'Kéo thanh trượt mật độ electron vòng thơm hoặc bậc <code>pH</code> phễu chiết để quan sát sự phân bố phức σ Wheland ở các vị trí <i>ortho / meta / para</i>, kết tủa vàng <code>CHI₃</code> và sự phân lớp ete – nước.',
      answerUnit: '',
      answerTolerance: { value: 57.0, relTol: 0.003, absTol: 0.1 },
      answerPlaceholder: 'Nhập hệ số tốc độ riêng phần f_p của vị trí para (VD: 57)...',
      acceptedAnswers: ['57', '57.0', '57,0'],
      statementHtml: `
        <p>Khi thực hiện phản ứng nitro hóa thế electrophin thơm (<code>S<sub>E</sub>Ar</code> với tác nhân <code>NO₂⁺</code>) ở cùng điều kiện nhiệt độ và dung môi, tốc độ phản ứng tổng cộng của một phân tử toluen (<code>C₆H₅CH₃</code>) nhanh gấp <code>25.0</code> lần tốc độ phản ứng tổng cộng của một phân tử benzen (<code>C₆H₆</code>, có <code>6</code> vị trí <code>C–H</code> tương đương nhau). Phân tích hỗn hợp mononitrotoluen thu được gồm <code>58.0%</code> đồng phân <i>ortho</i>, <code>4.0%</code> đồng phân <i>meta</i> và <code>38.0%</code> đồng phân <i>para</i>-nitrotoluen.</p>
        <p>Tính hệ số tốc độ riêng phần <code>f<sub>p</sub></code> của vị trí <i>para</i> trên toluen so với một vị trí <code>C–H</code> đơn lẻ của benzen.</p>
      `,
      hints: [
        'Đừng quên hệ số đối xứng thống kê! Một phân tử benzen có <b><code>6</code> vị trí <code>C–H</code> tương đương</b>, nên hằng số tốc độ tổng của benzen là <code>k<sub>B</sub> = 6 · k<sub>1H</sub></code> (với <code>k<sub>1H</sub></code> là tốc độ tại 1 đỉnh <code>C–H</code> chuẩn của benzen).',
        'Trên vòng toluen có <code>2</code> vị trí <i>ortho</i>, <code>2</code> vị trí <i>meta</i> nhưng chỉ có <b>đúng <code>1</code> vị trí <i>para</i> duy nhất</b> (<code>n<sub>p</sub> = 1</code>)!',
        'Áp dụng công thức Ingold cho hệ số tốc độ riêng phần: <code>f<sub>i</sub> = (6 ÷ n<sub>i</sub>) × (k<sub>toluen</sub> ÷ k<sub>benzen</sub>) × (%i ÷ 100%)</code> với <code>n<sub>p</sub> = 1</code>.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao trên hỗn hợp sản phẩm nitro hóa toluen, đồng phân <i>ortho</i> chiếm tới <code>58.0%</code> còn đồng phân <i>para</i> chỉ chiếm <code>38.0%</code>, nhưng các nhà hóa hữu cơ cơ chế (Ingold – Hughes) lại khẳng định vị trí <i>para</i> phản ứng <b>nhanh hơn</b> từng vị trí <i>ortho</i>? Câu trả lời nằm ở <b>yếu tố xác suất thống kê kết hợp cản trở không gian</b>: toluen có tới <b><code>2</code> đỉnh <i>ortho</i></b> cùng đón nhận <code>NO₂⁺</code> (mỗi đỉnh đóng góp <code>58.0% ÷ 2 = 29.0%</code>), trong khi chỉ có <b><code>1</code> đỉnh <i>para</i></b> duy nhất nhưng một mình nó đã chiếm tới <code>38.0%</code> (do thoát khỏi lực đẩy không gian của nhóm <code>–CH₃</code>)! Đồng thời, để so sánh công bằng với benzen (vốn có <code>6</code> đỉnh <code>C–H</code> giống hệt nhau cùng đóng góp vào <code>k<sub>benzen</sub></code>), ta bắt buộc phải chuẩn hóa theo tốc độ của <b>một đỉnh <code>C–H</code> đơn lẻ trên benzen</b> (<code>k<sub>1H</sub> = k<sub>benzen</sub> ÷ 6</code>)!</p>
        <ol>
          <li><b>Mở khóa 1 (Chuẩn hóa tốc độ 1 vị trí C–H của benzen):</b> Đặt <code>k<sub>1H</sub> = k<sub>benzen</sub> ÷ 6</code>, suy ra tổng tốc độ của cả phân tử toluen là <code>k<sub>toluen</sub> = 25.0 × k<sub>benzen</sub> = 25.0 × 6 k<sub>1H</sub> = 150.0 k<sub>1H</sub></code>.</li>
          <li><b>Mở khóa 2 (Phân bổ tốc độ vào đỉnh para duy nhất n<sub>p</sub> = 1):</b> Tốc độ thế tại vị trí <i>para</i> là <code>k<sub>p</sub> = 0.380 × k<sub>toluen</sub> = 0.380 × 150.0 k<sub>1H</sub> = 57.0 k<sub>1H</sub></code>.</li>
          <li><b>Mở khóa 3 (Đối chứng quy tắc cộng tổng hệ số tốc độ):</b> Tính thêm <code>f<sub>o</sub> = 43.5</code> (<code>2</code> đỉnh) và <code>f<sub>m</sub> = 3.0</code> (<code>2</code> đỉnh), kiểm tra <code>2(43.5) + 2(3.0) + 57.0 = 150.0 = 6 × 25.0</code> khớp tuyệt đối!</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Quy chuẩn về tốc độ 1 đỉnh C–H đơn lẻ của Benzen (k_1H) ★',
          title: 'Phương pháp động học chuẩn Ingold tách rõ hệ số đối xứng thống kê của benzen (6) và para-toluen (1)',
          bodyHtml: `
            <p><b>Bước 1 (Định nghĩa hằng số tốc độ chuẩn k<sub>1H</sub> trên phân tử benzen đối xứng D<sub>6h</sub>):</b></p>
            <ul>
              <li>Phân tử benzen <code>C₆H₆</code> có <code>6</code> nguyên tử hiđro hoàn toàn tương đương hóa học. Gọi <code>k<sub>1H</sub></code> là hằng số tốc độ nitro hóa tại <b>một vị trí <code>C–H</code> đơn lẻ</b> của benzen, thì hằng số tốc độ tổng cộng của cả phân tử benzen là <code>k<sub>B</sub> = 6 · k<sub>1H</sub></code>.</li>
              <li>Theo thực nghiệm cạnh tranh, hằng số tốc độ tổng cộng của cả phân tử toluen <code>C₆H₅CH₃</code> là <code>k<sub>T</sub> = 25.0 · k<sub>B</sub> = 25.0 × (6 · k<sub>1H</sub>) = 150.0 · k<sub>1H</sub></code>.</li>
              <li>Phân bố sản phẩm mononitrotoluen (kiểm soát động học không thuận nghịch): <code>%ortho = 58.0%</code> (<code>n<sub>o</sub> = 2</code> vị trí), <code>%meta = 4.0%</code> (<code>n<sub>m</sub> = 2</code> vị trí), <code>%para = 38.0%</code> (<code>n<sub>p</sub> = 1</code> vị trí).</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Tổng tốc độ phản ứng của một phân tử toluen gấp <code>150.0</code> lần tốc độ của một vị trí <code>C–H</code> đơn lẻ trên benzen (<code>k<sub>T</sub> = 150.0 · k<sub>1H</sub></code>).</p>

            <p><b>Bước 2 (Thiết lập biểu thức hệ số tốc độ riêng phần f<sub>i</sub> cho vị trí bất kỳ):</b></p>
            <p>Trong hệ phản ứng song song bậc nhất đối với tác nhân electrophin <code>NO₂⁺</code>, tỉ lệ phần trăm sản phẩm thế ở họ vị trí <code>i</code> (gồm <code>n<sub>i</sub></code> vị trí tương đương nhau, mỗi vị trí có hằng số tốc độ riêng <code>k<sub>i</sub></code>) bằng đúng tỉ số đóng góp tốc độ của họ đó:</p>
            <div class="math-block">` + H.frac('%i', '100%') + ` = ` + H.frac('n<sub>i</sub> · k<sub>i</sub>', 'k<sub>T</sub>') + ` &nbsp;⟹&nbsp; k<sub>i</sub> = ` + H.frac('k<sub>T</sub>', 'n<sub>i</sub>') + ` × ` + H.frac('%i', '100%') + `</div>
            <p>Chia <code>k<sub>i</sub></code> cho <code>k<sub>1H</sub> = k<sub>B</sub> ÷ 6</code>, ta thu được công thức tổng quát của hệ số tốc độ riêng phần (<i>Partial Rate Factor</i>):</p>
            <div class="math-block">f<sub>i</sub> = ` + H.frac('k<sub>i</sub>', 'k<sub>1H</sub>') + ` = ` + H.frac('6', 'n<sub>i</sub>') + ` × ` + H.frac('k<sub>T</sub>', 'k<sub>B</sub>') + ` × ` + H.frac('%i', '100%') + `</div>
            <p>✅ <b>Chốt Bước 2:</b> Với vị trí <i>para</i> có <code>n<sub>p</sub> = 1</code>, biểu thức định lượng là <code>f<sub>p</sub> = 6 × (k<sub>T</sub> ÷ k<sub>B</sub>) × (%para ÷ 100%)</code>.</p>

            <p><b>Bước 3 (Thay số tính chính xác hệ số tốc độ riêng phần f<sub>p</sub>):</b></p>
            <p>Thay <code>n<sub>p</sub> = 1</code>, tỉ số hoạt hóa tổng <code>k<sub>T</sub> ÷ k<sub>B</sub> = 25.0</code> và <code>%para = 38.0%</code> vào công thức:</p>
            <div class="math-block">f<sub>p</sub> = ` + H.frac('6', '1') + ` × 25.0 × ` + H.frac('38.0%', '100%') + ` = 150.0 × 0.380 = 57.0</div>
            <p>✅ <b>Chốt Bước 3:</b> Hệ số tốc độ riêng phần tại vị trí <i>para</i> của toluen là <code>f<sub>p</sub> = 57</code> (hay <code>57.0</code>).</p>

            <p><b>Bước 4 (Kiểm chứng toàn bộ bộ ba f<sub>o</sub>, f<sub>m</sub>, f<sub>p</sub> và giải thích cơ chế phức σ &amp; Kết luận):</b></p>
            <ul>
              <li>Tính hai vị trí còn lại: <code>f<sub>o</sub> = (6 ÷ 2) × 25.0 × 0.580 = 43.5</code>; <code>f<sub>m</sub> = (6 ÷ 2) × 25.0 × 0.040 = 3.0</code>.</li>
              <li>Kiểm tra hằng đẳng thức bảo toàn tổng tốc độ: <code>2f<sub>o</sub> + 2f<sub>m</sub> + 1f<sub>p</sub> = 2(43.5) + 2(3.0) + 57.0 = 87.0 + 6.0 + 57.0 = 150.0 = 6 × 25.0</code> (khớp tuyệt đối <code>100%</code>!). Cả ba giá trị <code>f<sub>p</sub> (57.0) &gt; f<sub>o</sub> (43.5) &gt; f<sub>m</sub> (3.0) &gt; 1</code> đều lớn hơn <code>1</code> nhờ hiệu ứng siêu liên hợp và cảm ứng đẩy electron (<code>+H, +I</code>) của nhóm <code>–CH₃</code> làm bền hóa carbocation trung gian Wheland!</li>
            </ul>
            <p>✅ <b>Chốt Bước 4:</b> Kiểm toán tổng động học khớp <code>150.0</code>; đáp số chính xác là <code>f<sub>p</sub> = 57</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Mô Hình Thí Nghiệm Cạnh Tranh Đẳng Mol (1 mol Toluen + 1 mol Benzen)',
          title: 'Quy trực tiếp sang số mol sản phẩm trong bình phản ứng cạnh tranh thực nghiệm của Ingold – Shaw',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập bình phản ứng cạnh tranh đẳng mol dư lớn chất nền thơm):</b></p>
            <p>Trong thực nghiệm hóa lý hữu cơ, người ta xác định <code>f<sub>p</sub></code> bằng cách trộn một hỗn hợp đẳng mol gồm <code>N₀</code> mol toluen và <code>N₀</code> mol benzen rất dư rồi nhỏ một lượng rất nhỏ tác nhân nitro hóa để tạo ra tổng cộng <code>1.00 mol</code> nitrobenzen (<code>C₆H₅NO₂</code>) từ benzen.</p>
            <ul>
              <li>Vì <code>6</code> đỉnh của benzen có xác suất bị thế như nhau nên mỗi đỉnh <code>C–H</code> riêng lẻ của benzen đã tạo ra đúng <code>n<sub>1H(B)</sub> = 1.00 ÷ 6 = (1/6) mol</code> sản phẩm.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Chuẩn tham chiếu thực nghiệm là mỗi đỉnh <code>C–H</code> của benzen sinh ra <code>1/6 mol</code> sản phẩm thế.</p>

            <p><b>Bước 2 (Tính tổng lượng nitrotoluen và lượng riêng của para-nitrotoluen trong cùng bình):</b></p>
            <p>Do hai chất nền có cùng nồng độ <code>N₀</code> và tiếp xúc với cùng nồng độ tức thời <code>[NO₂⁺]</code> trong suốt thí nghiệm, tỉ số mol sản phẩm bằng đúng tỉ số tốc độ <code>25.0</code>:</p>
            <div class="math-block">n<sub>tổng</sub>(nitrotoluen) = 25.0 × n(nitrobenzen) = 25.0 × 1.00 = 25.0 mol</div>
            <p>Trong <code>25.0 mol</code> hỗn hợp nitrotoluen này, lượng <i>para</i>-nitrotoluen (được sinh ra hoàn toàn từ <b><code>1</code> đỉnh <i>para</i> duy nhất</b> trên mỗi phân tử toluen) là:</p>
            <div class="math-block">n(para-nitrotoluen) = 25.0 mol × 38.0% = 9.50 mol</div>
            <p>✅ <b>Chốt Bước 2:</b> Trong cùng khoảng thời gian, đỉnh <i>para</i> của toluen sinh ra <code>9.50 mol</code> sản phẩm trong khi một đỉnh của benzen sinh ra <code>1/6 mol</code>.</p>

            <p><b>Bước 3 (Lập tỉ số mol sản phẩm trên từng đỉnh đơn lẻ để nhận ngay f<sub>p</sub>):</b></p>
            <p>Chia lượng sản phẩm tạo thành tại <code>1</code> đỉnh <i>para</i> của toluen cho lượng sản phẩm tạo thành tại <code>1</code> đỉnh của benzen:</p>
            <div class="math-block">f<sub>p</sub> = ` + H.frac('n(para-nitrotoluen trên 1 đỉnh)', 'n(nitrobenzen trên 1 đỉnh)') + ` = ` + H.frac('9.50 mol', '(1/6) mol') + ` = 9.50 × 6 = 57.0</div>
            <p>✅ <b>Chốt Bước 3:</b> Phương pháp cạnh tranh đẳng mol cho trực tiếp <code>f<sub>p</sub> = 57</code> mà không cần nhớ máy móc công thức chữ.</p>

            <p><b>Bước 4 (Đối chiếu sang đỉnh ortho và meta trên cùng bình cạnh tranh &amp; Kết luận):</b></p>
            <p>Tương tự, <code>25.0 × 0.580 = 14.50 mol</code> <i>ortho</i> chia đều cho <code>2</code> đỉnh <i>ortho</i> là <code>7.25 mol/đỉnh</code> ⟹ <code>f<sub>o</sub> = 7.25 ÷ (1/6) = 43.5</code>; còn <i>meta</i> có <code>1.00 ÷ 2 = 0.50 mol/đỉnh</code> ⟹ <code>f<sub>m</sub> = 0.50 × 6 = 3.0</code>. Mọi con số vật lý đều trong sáng tuyệt đối!</p>
            <p>✅ <b>Chốt Bước 4:</b> Bức tranh thực nghiệm cạnh tranh hoàn toàn thống nhất tại <code>f<sub>p</sub> = 57</code>.</p>
          `
        },
        {
          tab: 'Cách 3: Tỉ Lệ Động Học Nội Phân Tử & Phương Trình Tổng Trọng Số 2f_o + 2f_m + f_p',
          title: 'Thiết lập tỉ lệ tối giản f_o : f_m : f_p = 29 : 2 : 38 rồi giải từ tổng trọng số 6 × (k_T / k_B) = 150',
          bodyHtml: `
            <p><b>Bước 1 (Rút tỉ lệ nội tại giữa ba hệ số tốc độ riêng phần từ phần trăm đồng phân):</b></p>
            <p>Ngay bên trong phân tử toluen, tỉ lệ sản phẩm ở ba họ vị trí tỉ lệ thuận với số vị trí tương đương nhân với hệ số tốc độ riêng phần của từng vị trí:</p>
            <div class="math-block">(2 · f<sub>o</sub>) : (2 · f<sub>m</sub>) : (1 · f<sub>p</sub>) = 58.0 : 4.0 : 38.0</div>
            <p>Chia từng hạng tử cho hệ số thống kê tương ứng (<code>2, 2, 1</code>), ta tìm được tỉ số tốc độ thực sự trên mỗi đỉnh đơn lẻ của toluen:</p>
            <div class="math-block">f<sub>o</sub> : f<sub>m</sub> : f<sub>p</sub> = ` + H.frac('58.0', '2') + ` : ` + H.frac('4.0', '2') + ` : ` + H.frac('38.0', '1') + ` = 29.0 : 2.0 : 38.0</div>
            <p>✅ <b>Chốt Bước 1:</b> Xác lập được tỉ lệ vàng nội phân tử <code>f<sub>o</sub> = 29u</code>, <code>f<sub>m</sub> = 2u</code> và <code>f<sub>p</sub> = 38u</code> (chứng tỏ <code>f<sub>p</sub> &gt; f<sub>o</sub> ≫ f<sub>m</sub></code>).</p>

            <p><b>Bước 2 (Áp dụng định lý bảo toàn tổng tốc độ toàn phân tử so với 6 đỉnh benzen):</b></p>
            <p>Tổng tốc độ của <code>5</code> đỉnh còn trống trên toluen (<code>2f<sub>o</sub> + 2f<sub>m</sub> + f<sub>p</sub></code>) so với tổng tốc độ của <code>6</code> đỉnh trên benzen (<code>6 × 1 = 6</code>) bằng đúng tỉ số hoạt hóa phân tử <code>k<sub>T</sub> ÷ k<sub>B</sub> = 25.0</code>:</p>
            <div class="math-block">` + H.frac('2f<sub>o</sub> + 2f<sub>m</sub> + f<sub>p</sub>', '6') + ` = ` + H.frac('k<sub>T</sub>', 'k<sub>B</sub>') + ` = 25.0 &nbsp;⟹&nbsp; 2f<sub>o</sub> + 2f<sub>m</sub> + f<sub>p</sub> = 6 × 25.0 = 150.0</div>
            <p>✅ <b>Chốt Bước 2:</b> Tổng trọng số hệ số tốc độ trên toàn vòng toluen bằng <code>150.0</code>.</p>

            <p><b>Bước 3 (Giải hệ số tỉ lệ u &amp; Suy ra trực tiếp f<sub>p</sub>):</b></p>
            <p>Thay <code>f<sub>o</sub> = 29u</code>, <code>f<sub>m</sub> = 2u</code> và <code>f<sub>p</sub> = 38u</code> vào phương trình tổng trọng số:</p>
            <div class="math-block">2(29u) + 2(2u) + 38u = (58 + 4 + 38)u = 100u = 150.0 &nbsp;⟹&nbsp; u = 1.50</div>
            <div class="math-block">f<sub>p</sub> = 38u = 38 × 1.50 = 57.0</div>
            <p>✅ <b>Chốt Bước 3:</b> Với hệ số quy đổi <code>u = 1.50</code>, ta tính được ngay <code>f<sub>p</sub> = 57.0</code> (cùng <code>f<sub>o</sub> = 43.5</code>, <code>f<sub>m</sub> = 3.0</code>).</p>

            <p><b>Bước 4 (Liên hệ phương trình tương quan năng lượng tự do tuyến tính Hammett &amp; Kết luận):</b></p>
            <p>Trong đề thi IChO, từ giá trị <code>log₁₀(f<sub>p</sub>) = log₁₀(57.0) = +1.756</code> và hằng số thế <code>σ⁺<sub>p</sub>(CH₃) = −0.311</code>, ta còn suy ra được hằng số phản ứng Hammett–Brown của quá trình nitro hóa thơm là <code>ρ = 1.756 ÷ (−0.311) ≈ −5.65</code> (dấu âm lớn đặc trưng cho trạng thái chuyển tiếp mang điện tích dương mạnh!). Kết quả <code>f<sub>p</sub> = 57</code> hoàn toàn chuẩn xác.</p>
            <p>✅ <b>Chốt Bước 4:</b> Giá trị <code>f<sub>p</sub> = 57</code> tương thích hoàn toàn với phương trình Hammett–Brown thực nghiệm.</p>
          `
        }
      ],
      finalAnswerHtml: 'Hệ số tốc độ riêng phần tại vị trí <i>para</i> của toluen là <code>f<sub>p</sub> = 57</code> (<code>57.0</code>).',
      answerCalcHtml: '<code>f<sub>p</sub> = (6 ÷ n<sub>p</sub>) × (k<sub>toluen</sub> ÷ k<sub>benzen</sub>) × (%para ÷ 100%) = (6 ÷ 1) × 25.0 × 0.380 = 57.0</code>.',
      answerVerifyHtml: 'Kiểm chứng bảo toàn tổng tốc độ trên 5 vị trí của toluen: <code>f<sub>o</sub> = 3 × 25 × 0.58 = 43.5</code>, <code>f<sub>m</sub> = 3 × 25 × 0.04 = 3.0</code>; tổng <code>2(43.5) + 2(3.0) + 1(57.0) = 150.0 = 6 × 25.0</code> (khớp 100%).',
      trapHtml: '<div class="trap-title">⚠️ Ba bẫy thống kê đối xứng trong bài toán Hệ số tốc độ riêng phần S<sub>E</sub>Ar</div><ul><li><b>Bẫy 1 (Quên nhân hệ số 6 đỉnh C–H của phân tử benzen tham chiếu):</b> Lấy thẳng <code>25.0 × 0.380 = 9.50</code> mà quên rằng <code>k<sub>benzen</sub></code> là tổng tốc độ của <code>6</code> vị trí <code>C–H</code>, nên tốc độ của <code>1</code> vị trí chuẩn chỉ bằng <code>k<sub>benzen</sub> ÷ 6</code>!</li><li><b>Bẫy 2 (Nhầm toluen có 5 vị trí C–H nên nhân 5 thay vì nhân 6):</b> Công thức chuẩn hóa so sánh với một đỉnh của <b>benzen</b> (<code>6</code> đỉnh) chứ không phải số đỉnh của toluen; nếu nhân <code>5</code> sẽ ra đáp số sai <code>47.5</code>!</li><li><b>Bẫy 3 (Quên chia 2 khi đề biến thể hỏi f<sub>o</sub> hoặc chia nhầm cho 2 khi đề hỏi f<sub>p</sub>):</b> Có <code>2</code> vị trí <i>ortho</i> và <code>2</code> vị trí <i>meta</i> (<code>6 ÷ 2 = 3</code>), nhưng chỉ có <b><code>1</code> vị trí <i>para</i></b> (<code>6 ÷ 1 = 6</code>)!</li></ul>',
      mindsetHtml: '<p><b>Mở rộng &amp; Tổng quát hóa:</b> Nếu thay nhóm <code>–CH₃</code> của toluen bằng nhóm <i>tert</i>-butyl cồng kềnh <code>–C(CH₃)₃</code>, hiệu ứng án ngữ không gian đè bẹp vị trí <i>ortho</i> khiến <code>%ortho</code> tụt từ <code>58%</code> xuống chỉ còn ~<code>12%</code> trong khi <code>%para</code> vọt lên ~<code>80%</code> — minh chứng sống động cho sự tách bạch giữa hoạt hóa điện tử và cản trở lập thể trong cơ chế <code>S<sub>E</sub>Ar</code>!</p>',
      exam2: {
        title: 'Phản Ứng Haloform (I₂ / NaOH) Phân Biệt & Định Lượng Cặp Đồng Phân Pentan-2-on Và Pentan-3-on',
        exam: 'UKChO, Olympic 30/4 & Đề HSG Hóa 11–12 Chuyên THPT',
        twistSummary: 'Chỉ metyl xeton CH₃CO–R (pentan-2-on) mới bị cắt mạch bởi I₂/NaOH tạo kết tủa vàng CHI₃↓ (M = 394), còn đietyl xeton (pentan-3-on) hoàn toàn không tạo kết tủa.',
        answerUnit: '%',
        answerTolerance: { value: 40.0, relTol: 0.004, absTol: 0.1 },
        answerPlaceholder: 'Nhập % khối lượng của pentan-3-on trong hỗn hợp X (VD: 40)...',
        acceptedAnswers: ['40', '40.0', '40,0'],
        statementHtml: `
          <p>Cho <code>17.2 g</code> hỗn hợp lỏng <code>X</code> gồm hai xeton đồng phân cấu tạo là <i>pentan-2-on</i> (<code>CH₃–CO–CH₂CH₂CH₃</code>) và <i>pentan-3-on</i> (<code>CH₃CH₂–CO–CH₂CH₃</code>, cùng có khối lượng mol <code>M = 86.0 g/mol</code>) tác dụng hoàn toàn với lượng dư dung dịch <code>I₂ / NaOH</code> đun nhẹ. Sau khi phản ứng kết thúc, lọc rửa sạch và làm khô kết tủa màu vàng iodoform <code>CHI₃</code> (<code>M = 394.0 g/mol</code>) cân được <code>47.28 g</code>.</p>
          <p>Tính phần trăm khối lượng của <i>pentan-3-on</i> trong hỗn hợp <code>X</code> ban đầu (theo đơn vị <code>%</code>).</p>
        `,
        hints: [
          'Kiểm tra điều kiện cấu trúc của phản ứng Haloform: trong hai đồng phân, chỉ có <b><i>pentan-2-on</i></b> sở hữu nhóm axetyl <code>CH₃–C(=O)–</code> nên phản ứng tạo kết tủa vàng <code>CHI₃↓</code> theo tỉ lệ mol <code>1 : 1</code>!',
          'Tính số mol kết tủa iodoform: <code>n(CHI₃) = 47.28 ÷ 394.0 = 0.120 mol</code> ⟹ đây chính là số mol của <i>pentan-2-on</i>!',
          'Cẩn thận câu hỏi cuối đề: đề yêu cầu tính phần trăm khối lượng của <b><i>pentan-3-on</i></b> (chất <i>không</i> tạo kết tủa), đừng điền nhầm <code>60%</code> của <i>pentan-2-on</i>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao cùng là xeton <code>C₅H₁₀O</code> có nhóm <code>C=O</code> và đều có nguyên tử <code>H<sub>α</sub></code> để tạo enolat trong kiềm, nhưng <i>pentan-2-on</i> tạo kết tủa vàng rực <code>CHI₃↓</code> có mùi sát trùng đặc trưng còn <i>pentan-3-on</i> lại không? Cơ chế Haloform gồm hai chặng bắt buộc: ở chặng 1, mỗi lần một nguyên tử <code>I</code> âm điện gắn vào cacbon <code>α</code> lại làm các nguyên tử <code>H<sub>α</sub></code> còn lại trên <b>cùng cacbon đó</b> càng axit hơn, nên nhóm metyl <code>–CH₃</code> bị thế liên hoàn đủ <code>3</code> lần thành nhóm <code>–CI₃</code> (<code>R–CO–CI₃</code>); ở chặng 2, ion <code>OH⁻</code> cộng ái nhân vào <code>C=O</code> rồi đẩy nhóm xuất tốt <code>⁻CI₃</code> rời mạch tạo <code>RCOO⁻ + CHI₃↓</code>! Với <i>pentan-3-on</i>, mỗi cacbon <code>α</code> chỉ là nhóm <code>–CH₂–</code> (tối đa gắn <code>2</code> nguyên tử <code>I</code> thành <code>–CI₂CH₃</code>), mà carbanion <code>⁻CI₂CH₃</code> không đủ bền để làm nhóm xuất cắt đứt liên kết <code>C–C</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Tính tổng số mol hỗn hợp hai đồng phân):</b> Vì cả hai đều là <code>C₅H₁₀O (M = 86.0 g/mol)</code>, tổng số mol hỗn hợp là <code>n<sub>X</sub> = 17.2 ÷ 86.0 = 0.200 mol</code> (và phần trăm khối lượng bằng đúng phần trăm số mol!).</li>
            <li><b>Mở khóa 2 (Định lượng pentan-2-on từ kết tủa CHI₃):</b> <code>n(pentan-2-on) = n(CHI₃) = 47.28 ÷ 394.0 = 0.120 mol</code>.</li>
            <li><b>Mở khóa 3 (Suy ra phần trăm khối lượng pentan-3-on):</b> <code>n(pentan-3-on) = 0.200 − 0.120 = 0.080 mol</code> ⟹ <code>%m = (0.080 ÷ 0.200) × 100% = 40.0%</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện &amp; Tính tổng số mol hỗn hợp đồng phân X):</b></p>
          <ul>
            <li>Hai xeton <i>pentan-2-on</i> và <i>pentan-3-on</i> là đồng phân cấu tạo có cùng công thức phân tử <code>C₅H₁₀O</code> và khối lượng mol <code>M = 86.0 g/mol</code>, nên tổng số mol hỗn hợp <code>X</code> là <code>n<sub>X</sub> = 17.2 ÷ 86.0 = 0.200 mol</code>.</li>
            <li>Số mol kết tủa vàng iodoform <code>CHI₃</code> (<code>M = 12.0 + 1.0 + 3 × 127.0 = 394.0 g/mol</code>) thu được: <code>n(CHI₃) = 47.28 ÷ 394.0 = 0.120 mol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Hỗn hợp <code>X</code> có tổng số mol <code>0.200 mol</code>, phản ứng với <code>I₂/NaOH</code> dư sinh ra <code>0.120 mol CHI₃↓</code>.</p>

          <p><b>Bước 2 (Phân tích tính chọn lọc nhóm chức Haloform &amp; Viết phương trình phản ứng):</b></p>
          <p>Phản ứng iodoform chỉ tạo kết tủa <code>CHI₃↓</code> đối với các hợp chất cacbonyl mang mảnh metyl cacbonyl <code>CH₃–C(=O)–</code> (hoặc ancol bậc hai <code>CH₃–CH(OH)–</code> bị <code>I₂/OH⁻</code> oxi hóa tại chỗ thành <code>CH₃–CO–</code>):</p>
          <ul>
            <li><i>Pentan-2-on</i> (<code>CH₃CH₂CH₂–CO–CH₃</code>) có nhóm <code>CH₃CO–</code> nên phản ứng hoàn toàn tạo muối natri butanoat và kết tủa <code>CHI₃</code> theo tỉ lệ mol <code>1 : 1</code>:</li>
          </ul>
          <div class="math-block">CH₃CH₂CH₂COCH₃ + 3I₂ + 4NaOH ` + H.rxn('t°') + ` CH₃CH₂CH₂COONa + CHI₃↓(vàng) + 3NaI + 3H₂O</div>
          <ul>
            <li><i>Pentan-3-on</i> (<code>CH₃CH₂–CO–CH₂CH₃</code>) không có nhóm <code>CH₃CO–</code> nên <b>không tạo</b> kết tủa <code>CHI₃</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Toàn bộ <code>0.120 mol CHI₃</code> chỉ do <i>pentan-2-on</i> sinh ra theo tỉ lệ hợp thức <code>1 : 1</code>.</p>

          <p><b>Bước 3 (Tính số mol, khối lượng và phần trăm khối lượng của pentan-3-on):</b></p>
          <p>Từ tỉ lệ <code>1 : 1</code>, ta xác định số mol từng đồng phân trong <code>0.200 mol</code> hỗn hợp <code>X</code>:</p>
          <div class="math-block">n(pentan-2-on) = n(CHI₃) = 0.120 mol &nbsp;⟹&nbsp; n(pentan-3-on) = 0.200 − 0.120 = 0.080 mol</div>
          <p>Tính khối lượng và phần trăm khối lượng của <i>pentan-3-on</i> trong <code>17.2 g</code> hỗn hợp <code>X</code>:</p>
          <div class="math-block">m(pentan-3-on) = 0.080 × 86.0 = 6.88 g &nbsp;⟹&nbsp; %m(pentan-3-on) = ` + H.frac('6.88 g', '17.2 g') + ` × 100% = 40.0%</div>
          <p>✅ <b>Chốt Bước 3:</b> Phần trăm khối lượng của <i>pentan-3-on</i> trong hỗn hợp <code>X</code> bằng <code>40%</code> (<code>40.0%</code>).</p>

          <p><b>Bước 4 (Kiểm chứng tổng khối lượng hai đồng phân &amp; Kết luận):</b></p>
          <ul>
            <li>Khối lượng <i>pentan-2-on</i> là <code>0.120 × 86.0 = 10.32 g</code> (<code>60.0%</code>); cộng với <code>6.88 g</code> <i>pentan-3-on</i> (<code>40.0%</code>) cho đúng <code>10.32 + 6.88 = 17.20 g</code> (<code>100.0%</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Bảo toàn khối lượng khớp <code>17.20 g</code>; đáp số chính xác là <code>40%</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Đồng nhất phần trăm khối lượng với phần trăm số mol cho hệ đồng phân):</b></p>
          <p>Vì <i>pentan-2-on</i> và <i>pentan-3-on</i> là hai đồng phân có cùng khối lượng mol <code>M = 86.0 g/mol</code>, phần trăm khối lượng của mỗi chất trùng khít với phần trăm số mol của nó mà không cần nhân ngược lại <code>M</code> ở bước cuối!</p>

          <p><b>Bước 2 (Tính một dòng trực tiếp phần bù số mol):</b></p>
          <div class="math-block">%m(pentan-3-on) = (1 − ` + H.frac('n(CHI₃)', 'n<sub>X</sub>') + `) × 100% = (1 − ` + H.frac('47.28 ÷ 394.0', '17.2 ÷ 86.0') + `) × 100% = (1 − ` + H.frac('0.120', '0.200') + `) × 100% = 40.0%</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Công thức phần bù <code>1 − n(CHI₃)/n<sub>X</sub></code> đặt ngay từ đầu ở Cách 2 giúp miễn nhiễm <code>100%</code> với lỗi điền nhầm <code>60%</code> (của <i>pentan-2-on</i>) thay vì <code>40%</code> (của <i>pentan-3-on</i>) dưới áp lực thời gian phòng thi!</p>
        `,
        finalAnswerHtml: 'Phần trăm khối lượng của <i>pentan-3-on</i> trong hỗn hợp <code>X</code> là <code>40%</code> (<code>6.88 g</code> trên <code>17.2 g</code>).',
        answerCalcHtml: '<code>n<sub>X</sub> = 17.2 ÷ 86.0 = 0.200 mol; n(pentan-2-on) = n(CHI₃) = 47.28 ÷ 394.0 = 0.120 mol ⟹ %m(pentan-3-on) = [(0.200 − 0.120) ÷ 0.200] × 100% = 40.0%</code>.',
        answerVerifyHtml: 'Kiểm chứng khối lượng: <code>m(pentan-2-on) = 0.120 × 86.0 = 10.32 g (60%)</code> + <code>m(pentan-3-on) = 0.080 × 86.0 = 6.88 g (40%)</code> = <code>17.20 g</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy rụng điểm thường gặp ở bài toán Phản ứng Haloform (I₂/NaOH)</div><ul><li><b>Bẫy 1 (Trả lời nhầm 60% của pentan-2-on thay vì 40% của pentan-3-on):</b> Tính đúng <code>0.120 ÷ 0.200 = 60%</code> rồi điền vội vào ô đáp số mà quên rằng đề hỏi đồng phân <b>không</b> tạo kết tủa <i>pentan-3-on</i>!</li><li><b>Bẫy 2 (Cộng sai phân tử khối của iodoform CHI₃):</b> Với <code>I = 127.0</code>, nhiều thí sinh bấm nhầm <code>12 + 3 × 127 = 393</code> (quên <code>1 H</code>!) dẫn tới số mol bị lẻ <code>0.1203 mol</code>. Hãy nhớ mốc chuẩn <code>M(CHI₃) = 394.0 g/mol</code>!</li><li><b>Bẫy 3 (Ngộ nhận axit axetic CH₃COOH hay etyl axetat CH₃COOC₂H₅ cũng cho phản ứng iodoform):</b> Dù có mảnh <code>CH₃CO–</code>, este và axit cacboxylic <b>không</b> cho phản ứng haloform vì cặp electron tự do của nguyên tử oxy kề bên liên hợp giảm lực hút làm mất khả năng thế đủ 3 iot ở điều kiện thường!</li></ul>'
      },
      exam3: {
        title: 'Ngưng Tụ Aldol Chéo Claisen–Schmidt Giữa Benzanđehit Và Propanal (Đếm Cả Đồng Phân E/Z)',
        exam: 'Đề HSG Quốc Gia VChO, Olympic Mendeleev & USNCO National',
        twistSummary: 'Chỉ propanal có H_α tạo 1 enolat duy nhất, nhưng enolat này tấn công vào cả 2 nhóm –CHO (tự ngưng tụ + ngưng tụ chéo), mỗi khung C=C đều sinh cặp đồng phân hình học E/Z!',
        answerUnit: '',
        answerTolerance: { value: 4, relTol: 0, absTol: 0 },
        answerPlaceholder: 'Nhập tổng số đồng phân (cấu tạo + hình học E/Z) thu được...',
        acceptedAnswers: ['4'],
        statementHtml: `
          <p>Đun nóng hỗn hợp gồm <i>benzanđehit</i> (<code>C₆H₅–CHO</code>, không có nguyên tử hiđro ở vị trí <code>α</code>) và <i>propanal</i> (<code>CH₃–CH₂–CHO</code>) trong dung dịch <code>NaOH</code> loãng để thực hiện phản ứng ngưng tụ aldol – croton hóa tách nước hoàn toàn tạo thành hỗn hợp các anđehit không no <code>α,β</code> liên hợp đơn phân tử (tức sản phẩm ghép từ hai phân tử anđehit ban đầu).</p>
          <p>Xác định tổng số đồng phân (tính cả đồng phân cấu tạo và đồng phân hình học <code>E/Z</code>) của các anđehit không no <code>α,β</code> thu được.</p>
        `,
        hints: [
          'Lập bảng vai trò <b>Chất tạo Enolat (cần có ít nhất 2 H<sub>α</sub> để tách nước tạo nối đôi C=C!)</b> và <b>Chất nhận Cacbonyl</b>: <i>benzanđehit</i> không có <code>H<sub>α</sub></code> nên chỉ đóng vai trò chất nhận cacbonyl, còn <i>propanal</i> đóng đồng thời cả hai vai trò!',
          'Do đó có đúng <b>2 khung cấu tạo</b> anđehit không no <code>α,β</code>: (1) tự ngưng tụ <code>propanal + propanal</code> tạo <code>CH₃CH₂–CH=C(CH₃)–CHO</code>; và (2) ngưng tụ chéo Claisen–Schmidt <code>benzanđehit + propanal</code> tạo <code>C₆H₅–CH=C(CH₃)–CHO</code>.',
          'Kiểm tra điều kiện đồng phân hình học <code>abC=Ccd</code> (<code>a ≠ b</code> và <code>c ≠ d</code>) trên cả hai nối đôi <code>C=C</code> vừa tìm được (và kiểm tra xem có tâm bất đối <code>C*</code> nào không)!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Đây là câu hỏi đếm đồng phân cơ chế hữu cơ cực kỳ hay của đề thi HSG Quốc gia và Olympic Quốc tế vì nó lồng ghép tới <b>3 tầng bẫy liên tiếp</b>! Tầng 1: nhiều học sinh thấy chữ "ngưng tụ chéo giữa benzanđehit và propanal" nên chỉ viết 1 sản phẩm chéo mà quên rằng khi đun chung hỗn hợp hai chất trong <code>NaOH</code>, enolat của propanal vẫn va chạm với chính các phân tử propanal chưa phân li để tạo sản phẩm tự ngưng tụ! Tầng 2: nhiều em gắn nhầm mạch nhánh từ đầu <code>C<sub>β</sub></code> (nhóm <code>–CH₃</code> của propanal) thay vì từ cacbon <code>C<sub>α</sub></code> (<code>–CH₂–</code> ngay sát nhóm <code>–CHO</code>)! Tầng 3: sau khi viết đúng 2 công thức cấu tạo <i>2-metylpent-2-enal</i> và <i>2-metyl-3-phenylpropenal</i>, học sinh điền vội đáp số <code>2</code> mà quên kiểm tra đồng phân hình học <code>(E)/(Z)</code> trên nối đôi ba nhóm thế <code>R–CH=C(CH₃)–CHO</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Định vị trung tâm nucleophin duy nhất):</b> Chỉ cacbon <code>C2</code> (<code>α</code>) của propanal mang <code>2 H<sub>α</sub></code> tạo carbanion enolat <code>[CH₃–CH–CHO]⁻</code>; benzanđehit không có <code>H<sub>α</sub></code>.</li>
            <li><b>Mở khóa 2 (Ghép với 2 tâm electrophin cacbonyl &amp; Tách nước croton hóa):</b> Tấn công vào <code>CH₃CH₂CHO</code> tạo <code>CH₃CH₂–CH=C(CH₃)–CHO</code>; tấn công vào <code>C₆H₅CHO</code> tạo <code>C₆H₅–CH=C(CH₃)–CHO</code>.</li>
            <li><b>Mở khóa 3 (Kiểm định lập thể E/Z và C*):</b> Cả hai chất đều không có <code>C*</code> và đều thỏa mãn <code>R ≠ H</code> ở <code>C3</code> cùng <code>–CH₃ ≠ –CHO</code> ở <code>C2</code>, sinh ra <code>2 + 2 = 4</code> đồng phân!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Phân loại vai trò Nucleophin Enolat và Electrophin Cacbonyl của hai anđehit):</b></p>
          <ul>
            <li><b><i>Benzanđehit</i> (<code>C₆H₅–CHO</code>):</b> Nguyên tử cacbon của vòng thơm gắn với <code>–CHO</code> không còn nguyên tử hiđro nào (<code>0 H<sub>α</sub></code>), nên tuyệt đối <b>không thể tạo ion enolat</b>; nó chỉ đóng vai trò <b>chất nhận cacbonyl (electrophin)</b>.</li>
            <li><b><i>Propanal</i> (<code>CH₃–C<sup>α</sup>H₂–CHO</code>):</b> Cacbon vị trí <code>α</code> mang <code>2</code> nguyên tử hiđro linh động, dưới tác dụng của <code>OH⁻</code> tách <code>H⁺</code> tạo một <b>ion enolat duy nhất</b> <code>[CH₃–CH=CH–O]⁻</code>, đồng thời phân tử trung hòa <code>CH₃CH₂CHO</code> cũng đóng vai trò <b>chất nhận cacbonyl</b>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Hệ có <code>1</code> tác nhân nucleophin enolat duy nhất (từ propanal) và <code>2</code> tâm nhận electrophin cacbonyl (propanal và benzanđehit), dẫn tới đúng <code>1 × 2 = 2</code> hướng ghép khung cấu tạo.</p>

          <p><b>Bước 2 (Viết cấu tạo chính xác của 2 khung anđehit không no α,β sau khi tách nước):</b></p>
          <p>Lưu ý nguyên tắc vàng của ngưng tụ croton: liên kết đôi <code>C=C</code> mới luôn nối trực tiếp giữa <b>cacbon cacbonyl của chất nhận</b> và <b>cacbon <code>α</code> của chất cho enolat</b> (kéo nhánh <code>–CH₃</code> của propanal thành nhóm thế tại vị trí <code>C2</code>):</p>
          <ul>
            <li><b>Hướng 1 — Tự ngưng tụ của propanal:</b></li>
          </ul>
          <div class="math-block">CH₃CH₂–CH=O + H₂C(CH₃)–CHO ` + H.rxn('NaOH, t°, −H₂O') + ` CH₃CH₂–CH=C(CH₃)–CHO &nbsp;(<i>2-metylpent-2-enal</i>)</div>
          <ul>
            <li><b>Hướng 2 — Ngưng tụ chéo Claisen–Schmidt giữa benzanđehit và propanal:</b></li>
          </ul>
          <div class="math-block">C₆H₅–CH=O + H₂C(CH₃)–CHO ` + H.rxn('NaOH, t°, −H₂O') + ` C₆H₅–CH=C(CH₃)–CHO &nbsp;(<i>2-metyl-3-phenylpropenal</i>)</div>
          <p>✅ <b>Chốt Bước 2:</b> Thu được đúng <code>2</code> đồng phân cấu tạo là <i>2-metylpent-2-enal</i> (<code>C₆H₁₀O</code>) và <i>2-metyl-3-phenylpropenal</i> (<code>C₁₀H₁₀O</code>).</p>

          <p><b>Bước 3 (Xét đồng phân hình học E/Z và kiểm tra tâm quang hoạt trên từng cấu tạo):</b></p>
          <p>Kiểm tra điều kiện bất đối xứng hai đầu nối đôi <code>C3=C2</code> (dạng <code>a(b)C=C(c)d</code> với <code>a ≠ b</code> và <code>c ≠ d</code>):</p>
          <ul>
            <li>Với <b><i>2-metylpent-2-enal</i></b>: đầu <code>C3</code> gắn <code>(–CH₂CH₃ ≠ –H)</code>, đầu <code>C2</code> gắn <code>(–CHO ≠ –CH₃)</code>, không có cacbon bất đối <code>C*</code> ⟹ tồn tại <b><code>2</code> đồng phân hình học</b>: <code>(E)-2-metylpent-2-enal</code> và <code>(Z)-2-metylpent-2-enal</code>.</li>
            <li>Với <b><i>2-metyl-3-phenylpropenal</i></b>: đầu <code>C3</code> gắn <code>(–C₆H₅ ≠ –H)</code>, đầu <code>C2</code> gắn <code>(–CHO ≠ –CH₃)</code>, không có <code>C*</code> ⟹ tồn tại <b><code>2</code> đồng phân hình học</b>: <code>(E)-2-metyl-3-phenylpropenal</code> và <code>(Z)-2-metyl-3-phenylpropenal</code>.</li>
          </ul>
          <div class="math-block">N<sub>tổng</sub> = 2 (từ 2-metylpent-2-enal) + 2 (từ 2-metyl-3-phenylpropenal) = 4 đồng phân</div>
          <p>✅ <b>Chốt Bước 3:</b> Tổng số đồng phân anđehit không no <code>α,β</code> thu được là <code>4</code>.</p>

          <p><b>Bước 4 (Kiểm chứng độ bền lập thể E vs Z theo quy tắc CIP &amp; Kết luận):</b></p>
          <ul>
            <li>Ở cả hai sản phẩm, theo quy tắc ưu tiên CIP: tại <code>C2</code> có <code>–CHO &gt; –CH₃</code>, tại <code>C3</code> có <code>–C₂H₅</code> (hoặc <code>–C₆H₅</code>) <code>&gt; –H</code>. Đồng phân <b><code>(E)</code></b> (nhóm lớn <code>R/Ph</code> nằm phía <i>trans</i> so với <code>–CHO</code> và phía <i>cis</i> so với <code>–CH₃</code> nhỏ hơn? Không, nhóm <code>–CHO</code> phẳng nhỏ hơn <code>–CH₃</code> về cản trở không gian với vòng phenyl phẳng nên thực nghiệm <code>(E)-α-metylxinnamanđehit</code> nơi <code>Ph</code> và <code>CHO</code> ở vị trí <i>trans</i> đối nhau là đồng phân chiếm ưu thế áp đảo!). Dù tỉ lệ lớn hay nhỏ, cả hai dạng <code>E</code> và <code>Z</code> đều tồn tại, cho tổng số <code>4</code> đồng phân.</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Rà soát lập thể đầy đủ xác nhận đáp số chính xác là <code>4</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Công thức tổ hợp ma trận Enolat × Cacbonyl cho bài toán Aldol tổng quát):</b></p>
          <p>Gọi <code>E</code> là số loại mảnh <code>–C<sup>α</sup>H₂–CHO</code> khác nhau có đủ <code>2 H<sub>α</sub></code> để tách nước croton hóa, và <code>A</code> là tổng số nhóm cacbonyl có khả năng nhận cộng ái nhân trong hỗn hợp. Khi mọi sản phẩm croton đều bất đối xứng ở cả hai đầu nối đôi và không chứa tâm thủ tính <code>C*</code>, tổng số anđehit không no <code>α,β</code> luôn tuân theo công thức nhân:</p>
          <div class="math-block">N<sub>sản phẩm (kể cả E/Z)</sub> = E × A × 2</div>

          <p><b>Bước 2 (Thay E = 1, A = 2 để chốt kết quả tức thì):</b></p>
          <p>Trong hỗn hợp <code>{C₆H₅CHO, CH₃CH₂CHO}</code>: chỉ có <code>E = 1</code> nguồn metylen hoạt động (<code>CH₃CH₂CHO</code>) và <code>A = 2</code> tâm anđehit nhận cộng ⟹ <code>N = 1 × 2 × 2 = 4</code> đồng phân!</p>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Quy tắc ma trận <code>E × A × 2</code> ở Cách 2 giúp giải trong 5 giây các đề thi trộn tới 3 anđehit (ví dụ <code>C₆H₅CHO + CH₃CH₂CHO + CH₃CH₂CH₂CHO</code> có <code>E = 2, A = 3 ⟹ 2 × 3 × 2 = 12</code> đồng phân; lưu ý riêng với <code>CH₃CHO</code> hoặc <code>HCHO</code> phải kiểm tra xem đầu nối đôi có mang 2 nguyên tử <code>H</code> giống nhau làm mất đồng phân <code>E/Z</code> hay không!).</p>
        `,
        finalAnswerHtml: 'Tổng số đồng phân (cấu tạo và hình học <code>E/Z</code>) của các anđehit không no <code>α,β</code> thu được là <code>4</code>.',
        answerCalcHtml: '<code>1</code> enolat (từ propanal) × <code>2</code> chất nhận cacbonyl (propanal, benzanđehit) = <code>2</code> đồng phân cấu tạo × <code>2</code> cấu hình <code>(E/Z)</code> mỗi chất = <code>4</code> đồng phân.',
        answerVerifyHtml: 'Kiểm chứng từng chất: <code>(E)-2-metylpent-2-enal</code>, <code>(Z)-2-metylpent-2-enal</code>, <code>(E)-2-metyl-3-phenylpropenal</code> và <code>(Z)-2-metyl-3-phenylpropenal</code> (đủ 4 chất, không chất nào có <code>C*</code>).',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy đếm thiếu hoặc đếm thừa đồng phân trong Ngưng tụ Aldol – Croton</div><ul><li><b>Bẫy 1 (Quên tính 2 đồng phân hình học E/Z trên mỗi nối đôi C=C nên trả lời thiếu là 2):</b> Viết đúng hai cấu tạo rồi dừng lại điền <code>2</code> mà quên đề yêu cầu <i>"tính cả đồng phân cấu tạo và đồng phân hình học E/Z"</i>!</li><li><b>Bẫy 2 (Bỏ sót sản phẩm tự ngưng tụ của propanal hoặc cho benzanđehit tự ngưng tụ aldol):</b> Khi đun chung trong <code>NaOH</code> loãng, propanal luôn tự ngưng tụ song song với ngưng tụ chéo; ngược lại benzanđehit không có <code>H<sub>α</sub></code> nên không thể tự ngưng tụ aldol (chỉ xảy ra Cannizzaro trong kiềm <b>đặc</b>!).</li><li><b>Bẫy 3 (Nối sai mạch vào C3 đầu mạch của propanal thành C₆H₅–CH=CH–CH₂CHO):</b> Nếu nối nhầm vào nhóm <code>–CH₃</code> xa <code>–CHO</code> thay vì nhóm <code>–CH₂–</code> ở vị trí <code>α</code> không chỉ sai cơ chế mà còn không tạo hệ liên hợp bền!</li></ul>'
      },
      exam4: {
        title: 'Chiết Tách Chọn Lọc Axit Benzoic (pKa = 4.20) Khỏi Phenol (pKa = 10.0) Bằng Dung Dịch NaHCO₃',
        exam: 'USNCO National, UKChO & Đề Thi Thực Hành HSG Quốc Gia VChO',
        twistSummary: 'Dựa vào thang bậc pKa (4.20 < 6.35 < 10.0), dung dịch NaHCO₃ chỉ chuyển riêng axit benzoic thành muối tan sang lớp nước mà bỏ lại hoàn toàn phenol trong lớp đietyl ete.',
        answerUnit: 'g',
        answerTolerance: { value: 11.59, relTol: 0.004, absTol: 0.05 },
        answerPlaceholder: 'Nhập khối lượng tinh thể hữu cơ khô thu hồi từ lớp nước (VD: 11.59)...',
        acceptedAnswers: ['11.59', '11,59', '11.6'],
        statementHtml: `
          <p>Hòa tan hoàn toàn hỗn hợp rắn gồm <code>12.2 g</code> axit benzoic (<code>C₆H₅COOH</code>, <code>M = 122.0 g/mol</code>, <code>pK<sub>a</sub> = 4.20</code>) và <code>9.40 g</code> phenol (<code>C₆H₅OH</code>, <code>M = 94.0 g/mol</code>, <code>pK<sub>a</sub> = 10.0</code>) vào dung môi hữu cơ đietyl ete trong phễu chiết, sau đó lắc kỹ nhiều lần với lượng dư dung dịch <code>NaHCO₃</code> (biết <code>H₂CO₃</code> có <code>pK<sub>a1</sub> = 6.35</code>, <code>pK<sub>a2</sub> = 10.33</code>). Tách riêng toàn bộ lớp nước ở phía dưới, axit hóa hoàn toàn bằng dung dịch <code>HCl</code> dư làm lạnh để kết tinh lại chất hữu cơ rồi lọc sấy khô với hiệu suất thu hồi tinh thể đạt <code>95.0%</code>.</p>
          <p>Tính khối lượng tinh thể hữu cơ khô thu hồi được từ lớp nước (theo đơn vị <code>g</code>).</p>
        `,
        hints: [
          'So sánh bậc thang hằng số axit <code>pK<sub>a</sub></code>: <code>pK<sub>a</sub>(C₆H₅COOH) = 4.20 &lt; pK<sub>a1</sub>(H₂CO₃) = 6.35 &lt; pK<sub>a</sub>(C₆H₅OH) = 10.0</code>!',
          'Theo quy tắc axit mạnh đẩy axit yếu hơn ra khỏi muối: chỉ có <b>axit benzoic</b> phản ứng với <code>NaHCO₃</code> tạo muối ion <code>C₆H₅COONa</code> đi vào lớp nước phía dưới (giải phóng khí <code>CO₂↑</code>), còn <b>phenol</b> không phản ứng với <code>NaHCO₃</code> nên nằm lại hoàn toàn trong lớp ete phía trên!',
          'Khi axit hóa lớp nước bằng <code>HCl</code> dư, chỉ riêng axit benzoic (<code>12.2 g</code> lý thuyết) kết tinh trở lại; đừng quên nhân với hiệu suất thu hồi <code>95.0%</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Trong phòng thí nghiệm Hóa Hữu Cơ thực hành (và các đề thi thực hành IChO / USNCO), chiết lỏng – lỏng điều khiển bởi <code>pK<sub>a</sub></code> là nghệ thuật biến đổi thuận nghịch giữa <b>dạng phân tử cộng hóa trị trung hòa</b> (ưa dung môi hữu cơ đietyl ete <code>D = 0.71 g/mL</code> nổi ở lớp trên) và <b>dạng muối ion hóa</b> (ưa nước phân cực <code>D &gt; 1.0 g/mL</code> chìm ở lớp dưới). Nếu bạn dùng nhầm dung dịch <code>NaOH</code> để chiết, cả axit benzoic (<code>pK<sub>a</sub> = 4.20</code>) lẫn phenol (<code>pK<sub>a</sub> = 10.0 &lt; pK<sub>a</sub>(H₂O) ≈ 15.7</code>) đều biến thành muối tan vào nước nên không tách được! Ngay cả nếu dùng <code>Na₂CO₃</code> thì vì <code>pK<sub>a</sub>(phenol) = 10.0 &lt; pK<sub>a2</sub>(H₂CO₃) = 10.33</code>, một lượng đáng kể phenol vẫn bị kéo sang lớp nước (<code>C₆H₅OH + CO₃²⁻ ⇌ C₆H₅O⁻ + HCO₃⁻</code>)! Chỉ có <b><code>NaHCO₃</code></b> với chốt chặn <code>pK<sub>a1</sub> = 6.35</code> nằm lọt chính giữa <code>4.20</code> và <code>10.0</code> mới đóng vai trò "màng lọc nhiệt động" hoàn hảo tách riêng <code>100%</code> axit benzoic!</p>
          <ol>
            <li><b>Mở khóa 1 (Kiểm chứng hằng số cân bằng K<sub>eq</sub> của hai phản ứng với HCO₃⁻):</b> Với axit benzoic: <code>K₁ = 10<sup>6.35 − 4.20</sup> = 10<sup>+2.15</sup> ≈ 141</code> (kèm <code>CO₂</code> bay ra đẩy chuyển hóa đạt <code>100%</code>); với phenol: <code>K₂ = 10<sup>6.35 − 10.0</sup> = 10<sup>−3.65</sup> ≈ 2.2 × 10⁻⁴ ≪ 1</code> (phenol ở nguyên trong lớp ete!).</li>
            <li><b>Mở khóa 2 (Tái sinh axit benzoic ở lớp nước bằng HCl dư):</b> <code>C₆H₅COONa + HCl ⟶ C₆H₅COOH↓ + NaCl</code> tái tạo đúng <code>12.2 g</code> axit benzoic lý thuyết.</li>
            <li><b>Mở khóa 3 (Nhân hiệu suất kết tinh thu hồi 95.0%):</b> <code>m = 12.2 × 0.950 = 11.59 g</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt lượng chất ban đầu &amp; Xếp trật tự lực axit trên thang pKa):</b></p>
          <ul>
            <li>Trong pha đietyl ete ban đầu có: <code>m₀(C₆H₅COOH) = 12.2 g</code> (<code>n₁ = 12.2 ÷ 122.0 = 0.100 mol</code>, <code>pK<sub>a</sub> = 4.20</code>) và <code>m₀(C₆H₅OH) = 9.40 g</code> (<code>n₂ = 9.40 ÷ 94.0 = 0.100 mol</code>, <code>pK<sub>a</sub> = 10.0</code>).</li>
            <li>Axit cacbonic <code>H₂CO₃</code> có <code>pK<sub>a1</sub> = 6.35</code> và <code>pK<sub>a2</sub> = 10.33</code>. So sánh trực tiếp các giá trị <code>pK<sub>a</sub></code>:</li>
          </ul>
          <div class="math-block">pK<sub>a</sub>(C₆H₅COOH) = 4.20 &lt; pK<sub>a1</sub>(H₂CO₃) = 6.35 &lt; pK<sub>a</sub>(C₆H₅OH) = 10.0 &lt; pK<sub>a2</sub>(H₂CO₃) = 10.33</div>
          <p>✅ <b>Chốt Bước 1:</b> Lực axit giảm dần theo trật tự chặt chẽ: <code>C₆H₅COOH &gt; H₂CO₃ (nấc 1) &gt; C₆H₅OH &gt; HCO₃⁻ (nấc 2)</code>.</p>

          <p><b>Bước 2 (Xác định sự phân bố pha khi chiết bằng dung dịch NaHCO₃ dư):</b></p>
          <p>Xét hằng số cân bằng trao đổi proton của từng chất hữu cơ với ion <code>HCO₃⁻</code> tại bề mặt tiếp xúc ete – nước:</p>
          <ul>
            <li><b>Axit benzoic</b> mạnh hơn hẳn <code>H₂CO₃</code> (<code>K<sub>eq,1</sub> = 10<sup>6.35 − 4.20</sup> = 10<sup>+2.15</sup> ≈ 141</code>, đồng thời <code>H₂CO₃</code> phân hủy thoát khí <code>CO₂↑</code> và chiết lặp lại bằng <code>NaHCO₃</code> dư) nên chuyển hóa định lượng <code>100%</code> thành muối natri benzoat tan hoàn toàn vào <b>lớp nước phía dưới</b>:</li>
          </ul>
          <div class="math-block">C₆H₅COOH(ete) + NaHCO₃(dd) ` + H.rxn('') + ` C₆H₅COONa(dd nước) + CO₂↑ + H₂O</div>
          <ul>
            <li><b>Phenol</b> yếu hơn <code>H₂CO₃</code> gần <code>4500</code> lần (<code>K<sub>eq,2</sub> = 10<sup>6.35 − 10.0</sup> = 10<sup>−3.65</sup> ≈ 2.24 × 10⁻⁴ ≪ 1</code>) nên không phản ứng với <code>NaHCO₃</code> và nằm lại hoàn toàn trong <b>lớp đietyl ete phía trên</b>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Lớp nước tách ra chỉ chứa duy nhất <code>0.100 mol</code> muối <code>C₆H₅COONa</code> (không chứa phenol).</p>

          <p><b>Bước 3 (Axit hóa lớp nước bằng HCl dư &amp; Tính khối lượng tinh thể thu hồi ở hiệu suất 95.0%):</b></p>
          <p>Khi thêm <code>HCl</code> dư (<code>pK<sub>a</sub> ≈ −7</code>) vào lớp nước làm lạnh, muối natri benzoat chuyển ngược hoàn toàn về axit benzoic ít tan trong nước lạnh và kết tinh tách ra:</p>
          <div class="math-block">C₆H₅COONa(dd) + HCl(dd) ` + H.rxn('làm lạnh') + ` C₆H₅COOH↓(tinh thể trắng) + NaCl(dd)</div>
          <p>Khối lượng axit benzoic lý thuyết tạo thành là <code>0.100 × 122.0 = 12.20 g</code>. Nhân với hiệu suất thu hồi kết tinh <code>H = 95.0%</code>:</p>
          <div class="math-block">m<sub>thu hồi</sub> = 12.20 g × ` + H.frac('95.0%', '100%') + ` = 11.59 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Khối lượng tinh thể axit benzoic khô thu hồi được từ lớp nước là <code>11.59 g</code>.</p>

          <p><b>Bước 4 (Kiểm chứng quy trình an toàn phễu chiết &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm chứng thực hành:</b> Đietyl ete (<code>D = 0.71 g/mL</code>) nhẹ hơn dung dịch nước (<code>D &gt; 1.0 g/mL</code>) nên lớp nước nằm ở đáy phễu chiết (xả qua khóa dưới đúng như đề mô tả!), và khi lắc với <code>NaHCO₃</code> phải mở khóa xả áp khí <code>CO₂</code> định kỳ. Phần <code>0.61 g</code> (<code>5.0%</code>) hao hụt chính là lượng vết axit benzoic còn hòa tan bão hòa trong nước mẹ (độ tan ~<code>1.7 g/L</code> ở <code>0 °C</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Toàn bộ cơ chế nhiệt động và quy trình thực hành khớp tuyệt đối; đáp số là <code>11.59 g</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Sử dụng phương trình Henderson–Hasselbalch tại pH = 8.34 của dung dịch NaHCO₃ dư):</b></p>
          <p>Từ Bài 1 của Chuyên đề 311, ta biết dung dịch <code>NaHCO₃</code> dư đệm lớp nước ở <code>pH ≈ 8.34</code>! Thay thẳng <code>pH = 8.34</code> vào tỉ số ion hóa <code>[A⁻] ÷ [HA] = 10<sup>pH − pKa</sup></code> cho từng chất:</p>
          <ul>
            <li>Với <b>axit benzoic (<code>pK<sub>a</sub> = 4.20</code>):</b> <code>[C₆H₅COO⁻] ÷ [C₆H₅COOH] = 10<sup>8.34 − 4.20</sup> = 10<sup>+4.14</sup> ≈ 13,800 : 1</code> (&gt;<code>99.99%</code> chuyển thành ion đi vào lớp nước!).</li>
            <li>Với <b>phenol (<code>pK<sub>a</sub> = 10.0</code>):</b> <code>[C₆H₅O⁻] ÷ [C₆H₅OH] = 10<sup>8.34 − 10.0</sup> = 10<sup>−1.66</sup> ≈ 0.022</code> (kết hợp hệ số phân bố <code>K<sub>D</sub>(ete/nước) ≫ 30</code> của phenol giữ &gt;<code>99.9%</code> phenol ở lớp ete!).</li>
          </ul>

          <p><b>Bước 2 (Bảo toàn trực tiếp khối lượng axit benzoic nhân hiệu suất thu hồi):</b></p>
          <div class="math-block">m<sub>tinh thể</sub> = m₀(C₆H₅COOH) × 0.950 = 12.2 g × 0.950 = 11.59 g</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Góc nhìn kết nối <code>pH = 8.34</code> của Chuyên đề 311 sang chiết hữu cơ Chuyên đề 312 ở Cách 2 cho phép tính chính xác cả <b>phần trăm chiết định lượng qua hệ số phân bố biểu kiến <code>D<sub>eff</sub> = K<sub>D</sub> ÷ (1 + 10<sup>pH − pKa</sup>)</code></b> trong các bài toán Hóa phân tích – Hữu cơ liên môn IChO!</p>
        `,
        finalAnswerHtml: 'Khối lượng tinh thể hữu cơ khô (axit benzoic tinh khiết) thu hồi được từ lớp nước là <code>11.59 g</code>.',
        answerCalcHtml: 'Chỉ <code>C₆H₅COOH (pK<sub>a</sub> = 4.20 &lt; 6.35)</code> tan vào lớp dung dịch <code>NaHCO₃</code> (phenol <code>pK<sub>a</sub> = 10.0 &gt; 6.35</code> ở lại lớp ete) ⟹ <code>m = 12.2 g × 95.0% = 11.59 g</code>.',
        answerVerifyHtml: 'Kiểm chứng cân bằng tại <code>pH(NaHCO₃) = 8.34</code>: tỉ số ion hóa của axit benzoic là <code>10<sup>8.34 − 4.20</sup> ≈ 1.38 × 10⁴ ≫ 1</code>, thu hồi <code>0.100 × 0.950 = 0.0950 mol × 122.0 = 11.59 g</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy chọn thuốc thử &amp; tính khối lượng trong bài toán Chiết tách Axit – Phenol</div><ul><li><b>Bẫy 1 (Tưởng phenol cũng có tính axit nên cùng tan vào NaHCO₃):</b> Nếu cộng cả hai chất <code>(12.2 + 9.40) × 0.95 = 20.52 g</code> là mắc bẫy kinh điển nhất của Hóa hữu cơ! Phenol có <code>pK<sub>a</sub> = 10.0 &gt; 6.35</code> nên chỉ tan trong <code>NaOH</code> (và một phần trong <code>Na₂CO₃</code>), tuyệt đối <b>không</b> phản ứng với <code>NaHCO₃</code>!</li><li><b>Bẫy 2 (Quên nhân hiệu suất kết tinh thu hồi 95.0% hoặc chia cho 0.95):</b> Điền thẳng <code>12.2 g</code> (quên hao hụt <code>5%</code> trong nước lọc) hoặc chia nhầm <code>12.2 ÷ 0.95 = 12.84 g</code>!</li><li><b>Bẫy 3 (Nhầm vị trí trên/dưới của lớp nước trong phễu chiết khi đổi dung môi):</b> Với đietyl ete (<code>D = 0.71 g/mL</code>) thì lớp nước ở <b>dưới</b>, nhưng nếu đề biến thể dùng điclometan <code>CH₂Cl₂ (D = 1.33 g/mL)</code> hay clorofom <code>CHCl₃ (D = 1.49 g/mL)</code> thì lớp nước lại nổi ở <b>phía trên</b>!</li></ul>'
      }
    }
  ]);

  window.COMPILED_LEVEL_4 = (window.COMPILED_LEVEL_4 || []).concat([
    /* ======================================================================
       CHUYÊN ĐỀ 409: NHIỄU XẠ TIA X BRAGG, TINH THỂ ION (ZnS, PEROVSKITE) & SAI HỎNG WÜSTITE Fe₁₋ₓO
       ====================================================================== */
    {
      id: 409,
      grade: 4,
      domain: 'atom',
      curriculumRank: 1.5,
      traditions: ['asia', 'ru_eu', 'vn', 'intl'],
      topic: 'Chuyên đề 09: Nhiễu Xạ Tia X Bragg (nλ = 2d sinθ), Mạng Tinh Thể Ion (ZnS, Perovskite) & Sai Hỏng Wüstite Fe₁₋ₓO',
      shortTitle: 'Nhiễu Xạ Tia X Bragg, Tinh Thể Ion (ZnS, Perovskite) & Sai Hỏng Wüstite Fe₁₋ₓO',
      title: 'Định Luật Nhiễu Xạ Tia X Bragg Trên Mặt (200) Xác Định Hằng Số Mạng Tinh Thể NaCl',
      exam: 'IChO Competition, Mendeleev IMChO & Đề HSG Quốc Gia VChO (Lớp 11–12)',
      stars: 5,
      vizId: 'chem_409_solid_xray_defect',
      vizTitle: 'Phòng Thí Nghiệm Nhiễu Xạ Tia X Bragg (hkl), Ô Mạng Sphalerit – Perovskite & Khuyết Tật Wüstite',
      vizGuideHtml: 'Kéo thanh trượt góc trượt Bragg <code>θ</code> hoặc chuyển chế độ tinh thể <b>NaCl (200) / Sphalerit ZnS / Wüstite Fe₁₋ₓO / Perovskite CaTiO₃</b> để quan sát hiệu quang lộ <code>2d sinθ = nλ</code> và hình học phối trí 3D.',
      answerUnit: 'pm',
      answerTolerance: { value: 564.0, relTol: 0.003, absTol: 1.0 },
      answerPlaceholder: 'Nhập hằng số mạng cơ sở a của NaCl theo pm (VD: 564)...',
      acceptedAnswers: ['564', '564.0', '564,0'],
      statementHtml: `
        <p>Chiếu một chùm tia X đơn sắc có bước sóng <code>λ = 141.0 pm</code> vào họ mặt mạng tinh thể <code>(200)</code> của đơn tinh thể muối ăn lập phương <code>NaCl</code>, máy thu ghi nhận cực đại giao thoa nhiễu xạ bậc nhất (<code>n = 1</code>) tại góc trượt Bragg <code>θ</code> thỏa mãn <code>sin θ = 0.2500</code> (tức <code>θ ≈ 14.48°</code>).</p>
        <p>Tính hằng số mạng cơ sở <code>a</code> của ô mạng lập phương <code>NaCl</code> (theo đơn vị <code>pm</code>).</p>
      `,
      hints: [
        'Áp dụng định luật nhiễu xạ tia X của hai cha con W. H. Bragg &amp; W. L. Bragg: <code>n · λ = 2 · d<sub>200</sub> · sin θ</code> với <code>n = 1</code> để tính khoảng cách giữa hai mặt mạng kế tiếp <code>d<sub>200</sub></code>!',
        'Cẩn thận chỉ số Miller <code>(hkl) = (200)</code>! Trong hệ tinh thể lập phương cạnh <code>a</code>, khoảng cách liên mặt là <code>d<sub>hkl</sub> = a ÷ √(h² + k² + l²)</code>, nên <code>d<sub>200</sub> = a ÷ 2</code> chứ không phải <code>a</code>!',
        'Nhân đôi giá trị <code>d<sub>200</sub></code> vừa tìm được (<code>a = 2 × d<sub>200</sub></code>) để thu được hằng số mạng cơ sở <code>a</code> của ô lập phương <code>NaCl</code>.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao khi đo nhiễu xạ tia X trên tinh thể <code>NaCl</code> dọc theo trục cạnh ô mạng, đỉnh phản xạ đầu tiên xuất hiện lại là họ mặt <b><code>(200)</code></b> mà tuyệt nhiên không thấy vạch <code>(100)</code>? Tinh thể <code>NaCl</code> thuộc mạng Bravais <b>lập phương tâm diện (FCC)</b>: xen chính giữa hai mặt biên của ô lập phương (cách nhau <code>a</code>) luôn tồn tại một mặt phẳng nguyên tử song song ở tọa độ <code>x = a/2</code> có mật độ electron giống hệt hai mặt biên! Tại góc ứng với <code>(100)</code>, tia phản xạ từ mặt giữa <code>x = a/2</code> lệch pha đúng <code>π</code> (nửa bước sóng) so với mặt <code>x = 0</code> và triệt tiêu hoàn toàn cường độ (quy tắc tắt hệ thống FCC: chỉ các mặt có <code>h, k, l</code> <b>cùng chẵn hoặc cùng lẻ</b> mới cho cực đại nhiễu xạ!). Do đó, các mặt nguyên tử thực sự song song với mặt bên của ô mạng cách đều nhau khoảng <code>d<sub>200</sub> = a ÷ 2</code>. Sai lầm kinh điển nhất làm mất trắng điểm câu XRD trong đề VChO &amp; IChO là gán nhầm <code>a = d<sub>200</sub> = 282 pm</code>!</p>
        <ol>
          <li><b>Mở khóa 1 (Giải khoảng cách liên mặt d<sub>200</sub> từ định luật giao thoa Bragg):</b> Hai tia phản xạ từ hai mặt <code>(200)</code> kế tiếp có hiệu quang lộ <code>2d<sub>200</sub> sin θ = nλ</code> ⟹ <code>d<sub>200</sub> = 141.0 ÷ (2 × 0.2500) = 282.0 pm</code>.</li>
          <li><b>Mở khóa 2 (Liên hệ chỉ số Miller (200) với cạnh ô mạng lập phương a):</b> Từ <code>d<sub>hkl</sub> = a ÷ √(h² + k² + l²)</code> với <code>(h, k, l) = (2, 0, 0)</code> suy ra <code>d<sub>200</sub> = a ÷ 2</code>.</li>
          <li><b>Mở khóa 3 (Chốt hằng số mạng a &amp; đối chiếu bán kính ion thực tế):</b> <code>a = 2 × 282.0 = 564.0 pm</code> (tức <code>r(Na⁺) + r(Cl⁻) = 282.0 pm = 102 + 180 pm</code> chuẩn sổ tay tinh thể học!).</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Định luật Bragg nλ = 2d_200 sinθ & Công thức Miller lập phương ★',
          title: 'Tách hai bước chuẩn mực: tính khoảng cách liên mặt d_200 từ hiệu quang lộ Bragg rồi quy về cạnh ô mạng a',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt thông số thực nghiệm nhiễu xạ tia X &amp; Chỉ số Miller mặt phản xạ):</b></p>
            <ul>
              <li>Bước sóng tia X đơn sắc chiếu tới: <code>λ = 141.0 pm</code>; bậc giao thoa cực đại quan sát: <code>n = 1</code>.</li>
              <li>Giá trị lượng giác tại góc trượt Bragg (góc hợp bởi tia tới và mặt phẳng mạng tinh thể): <code>sin θ = 0.2500</code>.</li>
              <li>Họ mặt mạng phản xạ trong hệ tinh thể lập phương <code>NaCl</code> có chỉ số Miller: <code>(hkl) = (200)</code> (tức <code>h = 2, k = 0, l = 0</code>).</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Xác định đầy đủ bộ số liệu <code>λ = 141.0 pm</code>, <code>n = 1</code>, <code>sin θ = 0.2500</code> trên họ mặt lập phương <code>(200)</code>.</p>

            <p><b>Bước 2 (Áp dụng Định luật Bragg tính khoảng cách giữa hai mặt mạng (200) kế tiếp):</b></p>
            <p>Khi chùm tia X phản xạ gương trên các mặt phẳng nguyên tử song song cách đều nhau một khoảng <code>d<sub>200</sub></code>, hiệu đường đi quang học giữa hai tia phản xạ từ hai mặt kế tiếp bằng <code>2 · d<sub>200</sub> · sin θ</code>. Điều kiện giao thoa tăng cường cực đại của Bragg là:</p>
            <div class="math-block">n · λ = 2 · d<sub>200</sub> · sin θ &nbsp;⟹&nbsp; d<sub>200</sub> = ` + H.frac('n · λ', '2 · sin θ') + `</div>
            <p>Thay số liệu <code>n = 1</code>, <code>λ = 141.0 pm</code> và <code>sin θ = 0.2500</code>:</p>
            <div class="math-block">d<sub>200</sub> = ` + H.frac('1 × 141.0 pm', '2 × 0.2500') + ` = ` + H.frac('141.0 pm', '0.5000') + ` = 282.0 pm</div>
            <p>✅ <b>Chốt Bước 2:</b> Khoảng cách vuông góc giữa hai mặt mạng <code>(200)</code> liên tiếp nhau bằng <code>d<sub>200</sub> = 282.0 pm</code>.</p>

            <p><b>Bước 3 (Liên hệ khoảng cách liên mặt d<sub>hkl</sub> với hằng số mạng lập phương a):</b></p>
            <p>Trong hệ tinh thể lập phương có ba cạnh vuông góc bằng nhau (<code>a = b = c</code>, <code>α = β = γ = 90°</code>), khoảng cách liên mặt của họ mặt <code>(hkl)</code> tuân theo hệ thức hình học giải tích 3D:</p>
            <div class="math-block">d<sub>hkl</sub> = ` + H.frac('a', '√(h² + k² + l²)') + ` &nbsp;⟹&nbsp; d<sub>200</sub> = ` + H.frac('a', '√(2² + 0² + 0²)') + ` = ` + H.frac('a', '2') + `</div>
            <p>Từ đó suy ra hằng số mạng cơ sở <code>a</code> của ô lập phương <code>NaCl</code>:</p>
            <div class="math-block">a = 2 × d<sub>200</sub> = 2 × 282.0 pm = 564.0 pm = 564 pm</div>
            <p>✅ <b>Chốt Bước 3:</b> Hằng số mạng cơ sở của tinh thể <code>NaCl</code> là <code>a = 564 pm</code>.</p>

            <p><b>Bước 4 (Kiểm chứng cấu trúc NaCl thực tế &amp; Quy tắc chọn lọc mạng FCC):</b></p>
            <ul>
              <li><b>Ý nghĩa hóa học tinh thể:</b> Dọc theo cạnh <code>a</code> của ô mạng <code>NaCl</code> xếp nối tiếp <code>Cl⁻ — Na⁺ — Cl⁻</code>, nên <code>a = 2 × [r(Na⁺) + r(Cl⁻)]</code>; khoảng cách <code>d<sub>200</sub> = a/2 = 282.0 pm</code> chính là khoảng cách ngắn nhất giữa tâm <code>Na⁺</code> và tâm <code>Cl⁻</code> (số liệu chuẩn quốc tế <code>a(NaCl, 298 K) = 564.02 pm</code>!).</li>
              <li><b>Quy tắc không tắt ảnh FCC:</b> Chỉ số <code>(2, 0, 0)</code> gồm ba số cùng chẵn nên thừa số cấu trúc <code>F<sub>200</sub> = 4(f<sub>Na⁺</sub> + f<sub>Cl⁻</sub>) ≠ 0</code> cho đỉnh nhiễu xạ rất mạnh.</li>
            </ul>
            <p>✅ <b>Chốt Bước 4:</b> Giá trị <code>a = 564 pm</code> trùng khớp hoàn hảo với dữ liệu tinh thể học thực nghiệm của <code>NaCl</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Phương trình Bình phương sin²θ của Phổ Nhiễu Xạ Bột (Powder XRD Indexing)',
          title: 'Hợp nhất trực tiếp Bragg và Miller vào công thức sin²θ = [λ²/(4a²)](h² + k² + l²) khử biến trung gian d',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập phương trình chỉ số hóa phổ nhiễu xạ bột tinh thể lập phương):</b></p>
            <p>Trong phương pháp giải phổ nhiễu xạ tia X bột (<i>Powder XRD Indexing</i> — bài toán trọng tâm của mọi đề IChO hiện đại!), người ta thế trực tiếp <code>d<sub>hkl</sub> = a ÷ √(h² + k² + l²)</code> vào định luật Bragg bậc một (<code>λ = 2 d<sub>hkl</sub> sin θ</code>) để khử hoàn toàn biến trung gian <code>d<sub>hkl</sub></code>:</p>
            <div class="math-block">λ = ` + H.frac('2 · a · sin θ', '√(h² + k² + l²)') + ` &nbsp;⟺&nbsp; sin² θ = ` + H.frac('λ²', '4a²') + ` · (h² + k² + l²)</div>
            <p>✅ <b>Chốt Bước 1:</b> Thiết lập được phương trình tổng quát <code>sin² θ = [λ² ÷ (4a²)] · N</code> với tham số mặt <code>N = h² + k² + l²</code>.</p>

            <p><b>Bước 2 (Tính tham số mặt N = h² + k² + l² và rút trực tiếp biểu thức cạnh ô mạng a):</b></p>
            <p>Đối với vạch nhiễu xạ <code>(200)</code> bậc nhất (hoặc quy ước tương đương trong tinh thể học tia X: mặt nhiễu xạ Miller <code>(nh, nk, nl) = (200)</code> chính là giao thoa bậc <code>2</code> của chu kỳ tịnh tiến cơ sở <code>a</code>!):</p>
            <div class="math-block">N = h² + k² + l² = 2² + 0² + 0² = 4</div>
            <p>Thay <code>N = 4</code> vào phương trình bình phương ở Bước 1, hệ số <code>4</code> ở tử và mẫu tự triệt tiêu đẹp mắt:</p>
            <div class="math-block">sin² θ = ` + H.frac('λ²', '4a²') + ` × 4 = ` + H.frac('λ²', 'a²') + ` &nbsp;⟹&nbsp; a = ` + H.frac('λ', 'sin θ') + `</div>
            <p>✅ <b>Chốt Bước 2:</b> Với họ mặt <code>(200)</code>, hằng số mạng rút gọn tối giản về <code>a = λ ÷ sin θ</code>.</p>

            <p><b>Bước 3 (Thay số một phép chia duy nhất để chốt a):</b></p>
            <p>Thay <code>λ = 141.0 pm</code> và <code>sin θ = 0.2500</code> (tức <code>1/4</code>):</p>
            <div class="math-block">a = ` + H.frac('141.0 pm', '0.2500') + ` = 141.0 × 4 = 564.0 pm</div>
            <p>✅ <b>Chốt Bước 3:</b> Phép chia một bước cho kết quả chính xác tuyệt đối <code>a = 564 pm</code>.</p>

            <p><b>Bước 4 (Sức mạnh mở rộng khi giải dãy vạch phổ XRD chưa biết kiểu mạng &amp; Kết luận):</b></p>
            <p>Nhờ công thức <code>sin² θ = [λ²/(4a²)] · N</code> ở Cách 2, khi đề thi IChO cho một bảng các góc <code>2θ</code> chưa gán nhãn <code>(hkl)</code>, ta chỉ cần lập tỉ lệ các giá trị <code>sin² θ</code>: thấy dãy <code>3 : 4 : 8 : 11 : 12...</code> (vắng mặt số <code>7</code>, tương ứng <code>(111), (200), (220), (311), (222)</code>) là nhận diện tức thì mạng <b>FCC</b> và tìm ngay ra <code>a = 564 pm</code>!</p>
            <p>✅ <b>Chốt Bước 4:</b> Công thức chỉ số hóa bột XRD khẳng định <code>a = 564 pm</code>.</p>
          `
        },
        {
          tab: 'Cách 3: Không Gian Mạng Đảo & Điều Kiện Tán Xạ Đàn Hồi Laue (G_200 = 4π/a)',
          title: 'Sử dụng độ lớn véc-tơ mạng đảo G_hkl = (2π/a)√(h²+k²+l²) của Vật lý – Hóa học Chất rắn hiện đại',
          bodyHtml: `
            <p><b>Bước 1 (Xây dựng độ lớn véc-tơ mạng đảo G<sub>200</sub> của mạng lập phương cạnh a):</b></p>
            <p>Trong Hóa học Chất rắn hiện đại (trường phái Mendeleev IMChO &amp; IChO nâng cao), ô mạng thực lập phương cạnh <code>a</code> sinh ra không gian mạng đảo (<i>reciprocal lattice</i>) cũng là lập phương với bước cơ sở <code>b* = 2π ÷ a</code>. Độ lớn véc-tơ mạng đảo ứng với nút <code>(hkl) = (200)</code> là:</p>
            <div class="math-block">G<sub>200</sub> = ` + H.frac('2π', 'a') + ` · √(2² + 0² + 0²) = ` + H.frac('4π', 'a') + `</div>
            <p>✅ <b>Chốt Bước 1:</b> Nút mạng đảo <code>(200)</code> cách gốc không gian đảo một khoảng <code>G<sub>200</sub> = 4π ÷ a</code> (<code>pm⁻¹</code>).</p>

            <p><b>Bước 2 (Tính độ biến thiên độ lớn véc-tơ sóng tán xạ đàn hồi Δk):</b></p>
            <p>Chùm tia X bước sóng <code>λ</code> có số sóng góc <code>k₀ = 2π ÷ λ</code>. Khi tán xạ đàn hồi qua góc lệch tổng cộng <code>2θ</code> (tức góc trượt Bragg <code>θ</code>), độ lớn véc-tơ truyền xung lượng photon là cạnh đáy tam giác cân cạnh bên <code>k₀</code> góc ở đỉnh <code>2θ</code>:</p>
            <div class="math-block">Δk = 2 · k₀ · sin θ = 2 · (` + H.frac('2π', 'λ') + `) · sin θ = ` + H.frac('4π · sin θ', 'λ') + `</div>
            <p>✅ <b>Chốt Bước 2:</b> Độ lớn véc-tơ truyền sóng tia X tại góc Bragg <code>θ</code> là <code>Δk = (4π · sin θ) ÷ λ</code>.</p>

            <p><b>Bước 3 (Áp dụng điều kiện nhiễu xạ Laue Δk = n · G<sub>200</sub> &amp; Giải tìm a):</b></p>
            <p>Cực đại nhiễu xạ bậc nhất (<code>n = 1</code>) xảy ra khi đầu mút véc-tơ truyền sóng chạm đúng nút mạng đảo <code>G<sub>200</sub></code>:</p>
            <div class="math-block">` + H.frac('4π · sin θ', 'λ') + ` = ` + H.frac('4π', 'a') + ` &nbsp;⟹&nbsp; a = ` + H.frac('λ', 'sin θ') + ` = ` + H.frac('141.0 pm', '0.2500') + ` = 564.0 pm</div>
            <p>✅ <b>Chốt Bước 3:</b> Triệt tiêu thừa số <code>4π</code> ở hai vế cho thẳng kết quả <code>a = 564 pm</code>.</p>

            <p><b>Bước 4 (Kiểm tra giới hạn bước sóng nhiễu xạ λ ≤ 2d<sub>200</sub> &amp; Kết luận):</b></p>
            <p>Để quan sát được nhiễu xạ trên mặt <code>(200)</code>, bước sóng tia X phải thỏa mãn điều kiện hình cầu Ewald <code>sin θ = λ ÷ (2d<sub>200</sub>) ≤ 1 ⟺ λ ≤ 564.0 pm</code>; ở đây <code>λ = 141.0 pm &lt; 564.0 pm</code> (tương ứng bức xạ tia X cứng cỡ vạch <code>Cu Kα / Mo Kα</code> trung gian) hoàn toàn hợp lý về mặt vật lý thực nghiệm.</p>
            <p>✅ <b>Chốt Bước 4:</b> Cả ba hình thức Bragg, chỉ số hóa bột và mạng đảo Laue đều hội tụ tại <code>a = 564 pm</code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Hằng số mạng cơ sở của ô mạng lập phương <code>NaCl</code> là <code>a = 564 pm</code>.',
      answerCalcHtml: '<code>d₂₀₀ = (n · λ) ÷ (2 · sin θ) = 141.0 ÷ (2 × 0.2500) = 282.0 pm; d₂₀₀ = a ÷ √(2² + 0² + 0²) = a ÷ 2 ⟹ a = 2 × 282.0 = 564 pm</code>.',
      answerVerifyHtml: 'Kiểm chứng ngược vào phương trình Bragg: với <code>a = 564 pm ⟹ d₂₀₀ = 282.0 pm ⟹ sin θ = 141.0 ÷ (2 × 282.0) = 0.2500</code> (khớp 100% dữ kiện gốc).',
      trapHtml: '<div class="trap-title">⚠️ Ba bẫy mất điểm kinh điển trong bài toán Nhiễu xạ tia X Bragg (XRD)</div><ul><li><b>Bẫy 1 (Đồng nhất nhầm d<sub>200</sub> với hằng số mạng a nên trả lời thiếu một nửa là 282 pm):</b> Giải xong <code>d = 282.0 pm</code> rồi quên chỉ số Miller là <code>(200)</code> chứ không phải <code>(100)</code>! Với mặt <code>(200)</code> luôn có <code>d<sub>200</sub> = a ÷ 2 ⟹ a = 2d<sub>200</sub> = 564 pm</code>!</li><li><b>Bẫy 2 (Quên hệ số 2 trong hiệu quang lộ Bragg nλ = 2d sinθ):</b> Tia X vừa đi xuống vừa đi lên giữa hai mặt mạng nên hiệu đường đi là <code>2d sinθ</code> chứ không phải <code>d sinθ</code>!</li><li><b>Bẫy 3 (Nhầm lẫn giữa góc trượt θ và góc nhiễu xạ 2θ trên máy đo phổ bột):</b> Trên giản đồ XRD thực tế trục hoành thường ghi góc lệch tổng <code>2θ</code> (ở đây <code>2θ = 28.96°</code>); phải luôn chia đôi thành <code>θ = 14.48°</code> trước khi lấy <code>sin θ</code>!</li></ul>',
      mindsetHtml: '<p><b>Mở rộng &amp; Tổng quát hóa:</b> Ba quy tắc chọn lọc không tắt ảnh (<i>Selection Rules</i>) cho ô mạng lập phương cần thuộc lòng khi thi VChO / IChO: <b>Lập phương đơn giản (P)</b> cho phép mọi <code>(hkl)</code>; <b>Lập phương tâm khối (BCC)</b> đòi hỏi tổng <code>h + k + l = số chẵn</code>; <b>Lập phương tâm diện (FCC)</b> đòi hỏi <code>h, k, l</code> phải <b>cùng chẵn hoặc cùng lẻ</b>!</p>',
      exam2: {
        title: 'Khối Lượng Riêng Tinh Thể Sphalerit ZnS Từ Khoảng Cách Liên Ion Ngắn Nhất d(Zn²⁺–S²⁻)',
        exam: 'Đề HSG Quốc Gia VChO, Olympic Hóa Học Châu Á & IChO Preparatory',
        twistSummary: 'Trong mạng sphalerit (pha trộn FCC + 1/2 hốc tứ diện, Z = 4), khoảng cách liên ion ngắn nhất nằm trên 1/4 đường chéo chính d = (√3/4)a = 234.0 pm.',
        answerUnit: 'g/cm³',
        answerTolerance: { value: 4.10, relTol: 0.006, absTol: 0.03 },
        answerPlaceholder: 'Nhập khối lượng riêng ρ của tinh thể ZnS theo g/cm³ (VD: 4.10)...',
        acceptedAnswers: ['4.10', '4.1', '4,10', '4,1'],
        statementHtml: `
          <p>Tinh thể khoáng vật sphalerit (<code>ZnS</code>, khối lượng mol phân tử <code>M = 97.4 g/mol</code>) kết tinh theo mạng lập phương tâm diện của các anion <code>S²⁻</code> với các cation <code>Zn²⁺</code> chiếm một nửa số hốc tứ diện xen kẽ (số đơn vị công thức trong một ô mạng cơ sở là <code>Z = 4</code>). Phép đo tinh thể học xác định khoảng cách ngắn nhất giữa tâm ion <code>Zn²⁺</code> và tâm ion <code>S²⁻</code> là <code>d = (√3 ÷ 4)a = 234.0 pm</code>. Cho <code>1 pm = 10⁻¹⁰ cm</code> và hằng số Avogadro <code>N<sub>A</sub> = 6.022 × 10²³ mol⁻¹</code>.</p>
          <p>Tính khối lượng riêng <code>ρ</code> của tinh thể sphalerit <code>ZnS</code> (theo đơn vị <code>g/cm³</code>, làm tròn đến 2 chữ số thập phân).</p>
        `,
        hints: [
          'Từ khoảng cách liên ion ngắn nhất trên một phần tư đường chéo chính <code>d = (√3 ÷ 4)a = 234.0 pm</code>, giải tìm cạnh ô mạng <code>a = (4 × 234.0) ÷ √3 ≈ 540.40 pm</code>.',
          'Đổi cạnh ô mạng sang đơn vị xentimet trước khi lập phương thể tích: <code>a = 5.4040 × 10⁻⁸ cm</code> ⟹ <code>V<sub>ô</sub> = a³ ≈ 1.5781 × 10⁻²² cm³</code>.',
          'Thay <code>Z = 4</code>, <code>M = 97.4 g/mol</code>, <code>N<sub>A</sub> = 6.022 × 10²³ mol⁻¹</code> và <code>a³</code> vào công thức <code>ρ = (Z × M) ÷ (N<sub>A</sub> × a³)</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Cấu trúc <b>sphalerit (<i>zinc blende</i>, giống cấu trúc kim cương!)</b> là hình mẫu kinh điển nhất của mạng tinh thể phối trí tứ diện <code>4 : 4</code>. Nếu bạn chia ô lập phương cạnh <code>a</code> thành <code>8</code> hình lập phương con cạnh <code>a/2</code> (8 góc phần tám — <i>octants</i>), các ion <code>S²⁻</code> tạo mạng FCC (<code>8 × 1/8 + 6 × 1/2 = 4</code> ion <code>S²⁻</code>), còn <code>4</code> ion <code>Zn²⁺</code> nằm ngay tại <b>tâm của 4 trong 8 hình lập phương con xen kẽ nhau</b>! Vì đường chéo chính của cả ô mạng lớn dài <code>a√3</code> thì tâm của một ô con cạnh <code>a/2</code> cách đỉnh góc đúng bằng một nửa đường chéo ô con, tức <code>(1/2) × (a/2)√3 = (√3/4)a = d</code>! Chỉ cần nắm vững hình học góc phần tám này và đổi chuẩn xác <code>1 pm³ = 10⁻³⁰ cm³</code>, bài toán IChO sẽ mở khóa trơn tru không vấp một bậc lũy thừa nào!</p>
          <ol>
            <li><b>Mở khóa 1 (Tính cạnh ô mạng a theo cm):</b> <code>a = 4d ÷ √3 = 936.0 ÷ 1.73205 = 540.40 pm = 5.4040 × 10⁻⁸ cm</code>.</li>
            <li><b>Mở khóa 2 (Tính thể tích một ô mạng cơ sở V = a³):</b> <code>a³ = (5.4040 × 10⁻⁸)³ = 1.57814 × 10⁻²² cm³</code>.</li>
            <li><b>Mở khóa 3 (Tính khối lượng riêng ρ với Z = 4 đơn vị ZnS):</b> <code>ρ = (4 × 97.4) ÷ (6.022 × 10²³ × 1.57814 × 10⁻²²) = 389.6 ÷ 95.036 = 4.10 g/cm³</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt thông số mạng tinh thể sphalerit ZnS &amp; Kiểm chứng số đơn vị công thức Z = 4):</b></p>
          <ul>
            <li>Khối lượng mol đơn vị công thức <code>ZnS</code>: <code>M = 97.4 g/mol</code>; hằng số Avogadro: <code>N<sub>A</sub> = 6.022 × 10²³ mol⁻¹</code>.</li>
            <li>Trong một ô mạng cơ sở sphalerit: anion <code>S²⁻</code> ở đỉnh và tâm mặt cho <code>8 × (1/8) + 6 × (1/2) = 4</code> ion; cation <code>Zn²⁺</code> nằm trọn bên trong <code>4</code> hốc tứ diện cho <code>4 × 1 = 4</code> ion ⟹ số phân tử <code>ZnS</code> thuộc riêng một ô mạng là <code>Z = 4</code>.</li>
            <li>Khoảng cách liên nhân ngắn nhất <code>Zn²⁺–S²⁻</code> (bằng <code>1/4</code> đường chéo không gian <code>a√3</code>): <code>d = (√3 ÷ 4)a = 234.0 pm</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Một ô mạng cơ sở chứa <code>Z = 4</code> đơn vị <code>ZnS</code> (<code>M = 97.4 g/mol</code>) với <code>(√3 ÷ 4)a = 234.0 pm</code>.</p>

          <p><b>Bước 2 (Tính hằng số mạng a, Đổi đơn vị sang cm &amp; Tính thể tích ô mạng V = a³):</b></p>
          <p>Giải tìm hằng số mạng <code>a</code> theo <code>pm</code> rồi đổi sang <code>cm</code> (<code>1 pm = 10⁻¹⁰ cm</code>):</p>
          <div class="math-block">a = ` + H.frac('4 · d', '√3') + ` = ` + H.frac('4 × 234.0 pm', '1.732051') + ` = 540.400 pm = 5.40400 × 10⁻⁸ cm</div>
          <p>Lập phương cạnh <code>a</code> để tìm thể tích của một ô mạng cơ sở theo <code>cm³</code>:</p>
          <div class="math-block">V<sub>ô</sub> = a³ = (5.40400 × 10⁻⁸ cm)³ = 157.814 × 10⁻²⁴ cm³ = 1.57814 × 10⁻²² cm³</div>
          <p>✅ <b>Chốt Bước 2:</b> Thể tích một ô mạng cơ sở sphalerit là <code>V<sub>ô</sub> = 1.57814 × 10⁻²² cm³</code>.</p>

          <p><b>Bước 3 (Áp dụng công thức khối lượng riêng tinh thể &amp; Làm tròn 2 chữ số thập phân):</b></p>
          <p>Khối lượng riêng <code>ρ</code> bằng khối lượng của <code>Z = 4</code> phân tử <code>ZnS</code> chia cho thể tích ô mạng <code>V<sub>ô</sub></code>:</p>
          <div class="math-block">ρ = ` + H.frac('Z × M', 'N<sub>A</sub> × a³') + ` = ` + H.frac('4 × 97.4 g/mol', '(6.022 × 10²³ mol⁻¹) × (1.57814 × 10⁻²² cm³)') + ` = ` + H.frac('389.6', '95.0357') + ` = 4.0995 g/cm³ ≈ 4.10 g/cm³</div>
          <p>✅ <b>Chốt Bước 3:</b> Khối lượng riêng của tinh thể sphalerit <code>ZnS</code> bằng <code>4.10 g/cm³</code>.</p>

          <p><b>Bước 4 (Kiểm tra thứ nguyên, Đối chiếu sổ tay khoáng vật học &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra thứ nguyên:</b> <code>[mol⁻¹ × g·mol⁻¹ — không, Z không thứ nguyên × g·mol⁻¹] ÷ [mol⁻¹ × cm³] = g/cm³</code> (khớp tuyệt đối).</li>
            <li><b>Đối chiếu thực nghiệm khoáng vật học:</b> Khoáng sphalerit tự nhiên tinh khiết có khối lượng riêng thực nghiệm chuẩn ở <code>25 °C</code> là <code>4.09 – 4.10 g/cm³</code>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Kết quả <code>ρ = 4.10 g/cm³</code> chính xác tuyệt đối cả về toán học lẫn thực nghiệm khoáng vật.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Biểu thức giải tích đóng trực tiếp theo d³ khử hoàn toàn sai số làm tròn trung gian của a):</b></p>
          <p>Thay thẳng <code>a³ = (4d ÷ √3)³ = (64 ÷ (3√3)) · d³</code> vào mẫu số của công thức <code>ρ = (Z · M) ÷ (N<sub>A</sub> · a³)</code> với <code>Z = 4</code> (rút gọn <code>4 ÷ 64 = 1 ÷ 16</code>):</p>
          <div class="math-block">ρ = ` + H.frac('3√3 · Z · M', '64 · N<sub>A</sub> · d³') + ` = ` + H.frac('3√3 · M', '16 · N<sub>A</sub> · d³') + `</div>

          <p><b>Bước 2 (Thay trực tiếp d = 2.340 × 10⁻⁸ cm vào một phân thức duy nhất):</b></p>
          <div class="math-block">ρ = ` + H.frac('3 × 1.732051 × 97.4', '16 × (6.022 × 10²³) × (2.340 × 10⁻⁸)³') + ` = ` + H.frac('506.105', '123.455') + ` = 4.0995 g/cm³ ≈ 4.10 g/cm³</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Công thức giải tích đóng <code>ρ = (3√3 · M) ÷ (16 · N<sub>A</sub> · d³)</code> ở Cách 2 áp dụng chung cho <b>mọi tinh thể cấu trúc sphalerit và kim cương</b> (như <code>GaAs, InP, SiC, CdTe</code>; riêng với kim cương <code>C</code> hay <code>Si</code> chỉ cần hiểu một "đơn vị <code>C₂</code>" có <code>M = 24.0 g/mol</code> là bấm ra ngay <code>ρ<sub>kim cương</sub> = 3.51 g/cm³</code> trong 5 giây!).</p>
        `,
        finalAnswerHtml: 'Khối lượng riêng của tinh thể sphalerit <code>ZnS</code> là <code>ρ = 4.10 g/cm³</code>.',
        answerCalcHtml: '<code>a = (4 × 234.0) ÷ √3 = 540.40 pm = 5.4040 × 10⁻⁸ cm ⟹ ρ = (4 × 97.4) ÷ (6.022 × 10²³ × (5.4040 × 10⁻⁸)³) = 4.10 g/cm³</code>.',
        answerVerifyHtml: 'Kiểm chứng bằng công thức đóng theo <code>d</code>: <code>ρ = (3√3 × 97.4) ÷ [16 × 6.022 × 10²³ × (2.340 × 10⁻⁸)³] = 506.105 ÷ 123.455 = 4.0995 ≈ 4.10 g/cm³</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy hình học hốc tứ diện &amp; đổi đơn vị trong tinh thể Sphalerit ZnS</div><ul><li><b>Bẫy 1 (Đếm sai số đơn vị công thức Z = 4 thành Z = 8 hoặc Z = 2):</b> Trong ô sphalerit có <code>8</code> hốc tứ diện nhưng <code>Zn²⁺</code> chỉ chiếm <b>một nửa xen kẽ (<code>4</code> hốc)</b> để bảo toàn tỉ lệ <code>1 : 1</code> với <code>4</code> ion <code>S²⁻</code> của mạng FCC! (Nếu chiếm cả <code>8</code> hốc sẽ là mạng fluorit <code>CaF₂</code>!).</li><li><b>Bẫy 2 (Dùng nhầm hệ thức tiếp xúc mạng NaCl a = 2d hoặc mạng CsCl a√3 = 2d):</b> Ở mạng <code>CsCl</code> tâm khối là <code>d = (√3/2)a</code>, còn ở mạng hốc tứ diện <code>ZnS</code> phải là <b>một phần tư</b> đường chéo chính <code>d = (√3/4)a</code>!</li><li><b>Bẫy 3 (Đổi sai lũy thừa 1 pm = 10⁻¹² m sang cm):</b> Nhớ kỹ <code>1 m = 10² cm</code> nên <code>1 pm = 10⁻¹² × 10² cm = 10⁻¹⁰ cm</code>, kéo theo <code>1 pm³ = 10⁻³⁰ cm³</code>!</li></ul>'
      },
      exam3: {
        title: 'Bảo Toàn Điện Tích Mạng Tinh Thể Oxit Phi Hợp Thức Wüstite Fe₀.₉₅O',
        exam: 'Mendeleev IMChO, IChO Competition & Đề HSG Quốc Gia VChO',
        twistSummary: 'Mỗi nút khuyết cation Fe²⁺ thiếu hụt 2 điện tích dương phải được bù đắp bởi đúng 2 ion Fe³⁺ thay thế trên nền khung anion O²⁻ nguyên vẹn.',
        answerUnit: '',
        answerTolerance: { value: 8.5, relTol: 0.003, absTol: 0.02 },
        answerPlaceholder: 'Nhập tỉ số mol n(Fe²⁺) / n(Fe³⁺) (VD: 8.5)...',
        acceptedAnswers: ['8.5', '8,5', '8.50'],
        statementHtml: `
          <p>Trong hóa học chất rắn, oxit sắt(II) hầu như không bao giờ tồn tại ở tỉ lệ hợp thức lý tưởng <code>1 : 1</code> mà kết tinh dưới dạng khoáng vật <i>wüstite</i> phi hợp thức <code>Fe<sub>0.95</sub>O</code>. Trong mạng tinh thể <code>Fe<sub>0.95</sub>O</code>, phân mạng anion <code>O²⁻</code> giữ nguyên vẹn, còn sự thiếu hụt cation sắt (tạo nút khuyết cation) được bù trừ điện tích bằng cách một phần ion <code>Fe²⁺</code> chuyển thành ion <code>Fe³⁺</code>.</p>
          <p>Tính tỉ số mol <code>n(Fe²⁺) ÷ n(Fe³⁺)</code> trong tinh thể <code>Fe<sub>0.95</sub>O</code>.</p>
        `,
        hints: [
          'Xét <code>1.00 mol</code> đơn vị công thức <code>Fe<sub>0.95</sub>O</code>: trong đó chứa đúng <code>1.00 mol</code> ion <code>O²⁻</code> (tổng điện tích âm bằng <code>−2.00 mol</code>) và tổng cộng <code>0.95 mol</code> cation sắt gồm hai loại <code>Fe²⁺</code> (<code>x</code> mol) và <code>Fe³⁺</code> (<code>y</code> mol).',
          'Lập hệ hai phương trình bậc nhất hai ẩn: Bảo toàn nguyên tố sắt <code>x + y = 0.95</code> và Bảo toàn điện tích trung hòa mạng tinh thể <code>2x + 3y = 2.00</code>.',
          'Giải tìm <code>x, y</code> rồi lập tỉ số <code>x ÷ y = n(Fe²⁺) ÷ n(Fe³⁺)</code> (chú ý đúng thứ tự tử số là <code>Fe²⁺</code>, mẫu số là <code>Fe³⁺</code>!).'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao tinh thể <code>FeO</code> tinh khiết lại không bền nhiệt động ở áp suất thường mà tự động biến thành hợp chất phi hợp thức <code>Fe<sub>1−δ</sub>O</code> (<i>Berthollide</i>, với <code>δ = 0.05</code> ở bài này)? Do năng lượng ion hóa thứ ba của sắt khá thấp, một số ít vị trí nút mạng <code>Fe²⁺</code> bỏ trống tạo <b>khuyết tật nút khuyết cation</b>. Cứ lấy đi <code>1</code> ion <code>Fe²⁺</code> khỏi mạng tinh thể thì mạng bị hụt mất <code>+2</code> đơn vị điện tích dương; để toàn khối tinh thể giữ trung hòa điện tuyệt đối, bắt buộc phải có đúng <b><code>2</code> ion <code>Fe²⁺</code> lân cận nâng mức oxi hóa lên <code>Fe³⁺</code></b> (mỗi ion bù thêm <code>+1</code> điện tích)! Quy luật vật lý chất rắn này đẹp đến mức bạn có thể nhẩm trong 2 giây không cần nháp: hụt <code>0.05 mol Fe</code> ⟹ sinh <code>2 × 0.05 = 0.10 mol Fe³⁺</code>, phần còn lại <code>0.95 − 0.10 = 0.85 mol</code> là <code>Fe²⁺</code> ⟹ tỉ số <code>0.85 ÷ 0.10 = 8.5</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Chuẩn hóa trên 1.00 mol phân mạng O²⁻):</b> Đặt <code>x = n(Fe²⁺)</code> và <code>y = n(Fe³⁺)</code> trên <code>1.00 mol O²⁻</code>.</li>
            <li><b>Mở khóa 2 (Giải hệ Bảo toàn nguyên tử Sắt &amp; Trung hòa điện tích):</b> Từ <code>x + y = 0.95</code> và <code>2x + 3y = 2.00</code>, trừ hai phương trình cho ngay <code>y = 2.00 − 2(0.95) = 0.10 mol</code> và <code>x = 0.85 mol</code>.</li>
            <li><b>Mở khóa 3 (Tính tỉ số đích):</b> <code>n(Fe²⁺) ÷ n(Fe³⁺) = 0.85 ÷ 0.10 = 8.5</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Chọn lượng chuẩn 1.00 mol đơn vị công thức Fe<sub>0.95</sub>O &amp; Đặt ẩn số mol từng loại cation):</b></p>
          <ul>
            <li>Xét <code>1.00 mol</code> tinh thể <code>Fe<sub>0.95</sub>O</code>: phân mạng anion chứa đúng <code>n(O²⁻) = 1.00 mol</code> (mang tổng số mol điện tích âm là <code>2 × 1.00 = 2.00 mol</code>).</li>
            <li>Gọi <code>x</code> (<code>mol</code>) là số mol ion <code>Fe²⁺</code> và <code>y</code> (<code>mol</code>) là số mol ion <code>Fe³⁺</code> có trong <code>1.00 mol Fe<sub>0.95</sub>O</code> (<code>x &gt; 0, y &gt; 0</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Trên nền <code>1.00 mol O²⁻</code> có <code>x mol Fe²⁺</code> và <code>y mol Fe³⁺</code> cần tìm tỉ số <code>x ÷ y</code>.</p>

          <p><b>Bước 2 (Thiết lập hệ phương trình Bảo toàn nguyên tố Fe &amp; Bảo toàn điện tích mạng tinh thể):</b></p>
          <p>Tổng số mol hai dạng cation sắt bằng chỉ số hợp thức <code>0.95</code>, và tổng điện tích dương của chúng phải trung hòa vừa khít điện tích âm của <code>1.00 mol O²⁻</code>:</p>
          <div class="math-block">(1) &nbsp; x + y = 0.95 &nbsp;&nbsp;;&nbsp;&nbsp; (2) &nbsp; 2x + 3y = 2 × 1.00 = 2.00</div>
          <p>✅ <b>Chốt Bước 2:</b> Hệ hai phương trình tuyến tính xác định thành phần hóa trị là <code>x + y = 0.95</code> và <code>2x + 3y = 2.00</code>.</p>

          <p><b>Bước 3 (Giải hệ phương trình tuyến tính &amp; Tính tỉ số n(Fe²⁺) ÷ n(Fe³⁺)):</b></p>
          <p>Lấy phương trình <code>(2)</code> trừ đi <code>2</code> lần phương trình <code>(1)</code> để khử <code>x</code>:</p>
          <div class="math-block">(2x + 3y) − 2(x + y) = 2.00 − 2 × 0.95 &nbsp;⟹&nbsp; y = 2.00 − 1.90 = 0.10 mol &nbsp;(Fe³⁺)</div>
          <p>Thay <code>y = 0.10 mol</code> trở lại phương trình <code>(1)</code> để tìm <code>x</code> và lập tỉ số đề hỏi:</p>
          <div class="math-block">x = 0.95 − 0.10 = 0.85 mol &nbsp;(Fe²⁺) &nbsp;⟹&nbsp; ` + H.frac('n(Fe²⁺)', 'n(Fe³⁺)') + ` = ` + H.frac('0.85', '0.10') + ` = 8.5</div>
          <p>✅ <b>Chốt Bước 3:</b> Tỉ số mol <code>n(Fe²⁺) ÷ n(Fe³⁺)</code> trong tinh thể <code>Fe<sub>0.95</sub>O</code> bằng <code>8.5</code>.</p>

          <p><b>Bước 4 (Kiểm chứng bằng tổ hợp oxit hợp thức tương đương &amp; Kết luận):</b></p>
          <ul>
            <li><b>Biểu diễn tổ hợp oxit:</b> Công thức <code>Fe²⁺<sub>0.85</sub>Fe³⁺<sub>0.10</sub>O</code> tương đương với hỗn hợp đồng thể gồm <code>0.85 mol FeO + 0.05 mol Fe₂O₃</code>: kiểm tra tổng sắt <code>0.85 + 2(0.05) = 0.95 mol Fe</code> và tổng oxi <code>0.85 + 3(0.05) = 1.00 mol O</code> (khớp tuyệt đối <code>100%</code>!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Kiểm chứng thành phần oxit hợp thức khớp hoàn toàn; đáp số là <code>8.5</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Hóa học Khuyết tật Điểm Kröger–Vink cho Fe<sub>1−δ</sub>O tổng quát):</b></p>
          <p>Xuất phát từ mạng <code>FeO</code> lý tưởng (<code>1.00 mol Fe²⁺</code>), việc rút bỏ <code>δ = 1 − 0.95 = 0.05 mol</code> cation <code>Fe²⁺</code> tạo ra <code>δ</code> nút khuyết mang điện tích hiệu dụng <code>−2</code> (ký hiệu Kröger–Vink: <code>V<sub>Fe</sub>′′</code>). Để bù điện tích hiệu dụng <code>2δ</code>, phải có đúng <code>2δ</code> nút <code>Fe²⁺</code> chuyển thành <code>Fe³⁺</code> (mang điện tích hiệu dụng <code>+1</code>, ký hiệu <code>Fe<sub>Fe</sub>•</code>):</p>
          <div class="math-block">n(Fe³⁺) = 2δ = 2 × 0.05 = 0.10 mol &nbsp;&nbsp;;&nbsp;&nbsp; n(Fe²⁺) = (1 − δ) − 2δ = 1 − 3δ = 1 − 0.15 = 0.85 mol</div>

          <p><b>Bước 2 (Công thức đóng tức thì theo độ lệch phi hợp thức δ):</b></p>
          <div class="math-block">` + H.frac('n(Fe²⁺)', 'n(Fe³⁺)') + ` = ` + H.frac('1 − 3δ', '2δ') + ` = ` + H.frac('1 − 3 × 0.05', '2 × 0.05') + ` = ` + H.frac('0.85', '0.10') + ` = 8.5</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Công thức khuyết tật tổng quát <code>(1 − 3δ) ÷ (2δ)</code> ở Cách 2 cho thấy ngay <b>giới hạn biên vật lý</b>: khi <code>δ → 1/4 = 0.25</code> thì <code>Fe<sub>0.75</sub>O</code> (nhân 4 lên chính là <code>Fe₃O₄</code> magnetit!) cho tỉ số <code>(1 − 0.75) ÷ 0.50 = 0.5 = 1 : 2</code> đúng bằng tỉ lệ <code>1 Fe²⁺ : 2 Fe³⁺</code> trong <code>Fe₃O₄</code>!</p>
        `,
        finalAnswerHtml: 'Tỉ số mol <code>n(Fe²⁺) ÷ n(Fe³⁺)</code> trong tinh thể wüstite <code>Fe<sub>0.95</sub>O</code> là <code>8.5</code> (tức tỉ lệ nguyên <code>17 : 2</code>).',
        answerCalcHtml: '<code>x + y = 0.95</code> và <code>2x + 3y = 2.00 ⟹ y(Fe³⁺) = 0.10 mol, x(Fe²⁺) = 0.85 mol ⟹ n(Fe²⁺) ÷ n(Fe³⁺) = 0.85 ÷ 0.10 = 8.5</code>.',
        answerVerifyHtml: 'Kiểm chứng điện tích dương trên <code>1.00 mol O²⁻ (−2.00)</code>: <code>2 × 0.85 + 3 × 0.10 = 1.70 + 0.30 = +2.00</code>; kiểm chứng theo công thức khuyết tật <code>(1 − 3δ)/(2δ) = 0.85/0.10 = 8.5</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy nhầm tỉ số trong bài toán Oxit &amp; Sunfua Phi Hợp Thức (Fe<sub>1−x</sub>O, Ni<sub>0.98</sub>O, Cu<sub>1.8</sub>S)</div><ul><li><b>Bẫy 1 (Ngộ nhận thiếu 0.05 mol Fe thì chỉ sinh 0.05 mol Fe³⁺ thay vì 0.10 mol Fe³⁺):</b> Quên mất một nút khuyết <code>Fe²⁺</code> làm hụt tới <b>2 đơn vị điện tích dương</b>, mà mỗi sự chuyển <code>Fe²⁺ → Fe³⁺</code> chỉ bù được <code>+1</code> điện tích nên phải cần gấp đôi là <code>2 × 0.05 = 0.10 mol Fe³⁺</code>!</li><li><b>Bẫy 2 (Đảo ngược tử số và mẫu số hoặc trả lời phần trăm Fe³⁺):</b> Đề hỏi <code>n(Fe²⁺) ÷ n(Fe³⁺) = 8.5</code>; nếu lấy ngược <code>n(Fe³⁺) ÷ n(Fe²⁺) = 2/17 ≈ 0.118</code> hoặc lấy <code>%Fe³⁺ = 0.10/0.95 = 10.53%</code> đều mất điểm oan!</li><li><b>Bẫy 3 (Quên trừ phần đã chuyển thành Fe³⁺ khỏi tổng 0.95 mol sắt):</b> Tính đúng <code>n(Fe³⁺) = 0.10</code> nhưng lại lấy <code>0.95 ÷ 0.10 = 9.5</code> thay vì <code>(0.95 − 0.10) ÷ 0.10 = 8.5</code>!</li></ul>'
      },
      exam4: {
        title: 'Hệ Số Dung Sai Hình Học Goldschmidt t Của Tinh Thể Perovskite CaTiO₃',
        exam: 'IChO Competition (Perovskite Solar Cells & Oxides), Mendeleev IMChO & VChO',
        twistSummary: 'So sánh hằng số mạng đòi hỏi bởi hốc thập nhị diện A–O dọc đường chéo mặt với hằng số mạng khung bát diện B–O dọc cạnh lập phương qua hệ số t = (r_A + r_O) / [√2(r_B + r_O)].',
        answerUnit: '',
        answerTolerance: { value: 0.9663, relTol: 0.006, absTol: 0.005 },
        answerPlaceholder: 'Nhập hệ số dung sai Goldschmidt t của CaTiO₃ (VD: 0.966)...',
        acceptedAnswers: ['0.966', '0.97', '0,966', '0,97'],
        statementHtml: `
          <p>Khoáng vật <i>perovskite</i> <code>CaTiO₃</code> là nguyên mẫu của họ vật liệu oxit và pin mặt trời hiện đại có công thức chung <code>ABO₃</code>. Trong mô hình ô mạng lập phương perovskite lý tưởng, cation lớn <code>A = Ca²⁺</code> có số phối trí <code>CN = 12</code> với bán kính ion hiệu dụng Shannon <code>r(Ca²⁺) = 134.0 pm</code>, cation nhỏ điện tích cao <code>B = Ti⁴⁺</code> nằm trong hốc bát diện <code>CN = 6</code> với bán kính <code>r(Ti⁴⁺) = 60.5 pm</code>, và anion <code>O²⁻</code> có bán kính <code>r(O²⁻) = 140.0 pm</code>.</p>
          <p>Tính hệ số dung sai hình học Goldschmidt <code>t = (r<sub>A</sub> + r<sub>O</sub>) ÷ [√2 · (r<sub>B</sub> + r<sub>O</sub>)]</code> của tinh thể <code>CaTiO₃</code> (làm tròn đến 2 hoặc 3 chữ số thập phân).</p>
        `,
        hints: [
          'Xác định đúng vai trò hai cation trong công thức <code>ABO₃ = CaTiO₃</code>: cation phối trí 12 ở tử số là <code>r<sub>A</sub> = r(Ca²⁺) = 134.0 pm</code>, còn cation bát diện phối trí 6 ở mẫu số là <code>r<sub>B</sub> = r(Ti⁴⁺) = 60.5 pm</code>!',
          'Tính tổng bán kính tiếp xúc ở tử số <code>d<sub>A–O</sub> = r<sub>A</sub> + r<sub>O</sub> = 134.0 + 140.0 = 274.0 pm</code> và tổng bán kính tiếp xúc ở mẫu số <code>d<sub>B–O</sub> = r<sub>B</sub> + r<sub>O</sub> = 60.5 + 140.0 = 200.5 pm</code>.',
          'Chia <code>274.0</code> cho toàn bộ cụm <code>[√2 × 200.5]</code> (chú ý đóng mở ngoặc mẫu số trên máy tính để không nhân nhầm <code>√2</code> lên tử số!).'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Từ đâu mà nhà địa hóa học Victor Goldschmidt (1926) lại tìm ra hệ số <code>t = (r<sub>A</sub> + r<sub>O</sub>) ÷ [√2 · (r<sub>B</sub> + r<sub>O</sub>)]</code> — công thức xuất hiện liên tục trong các đề thi IChO thập niên 2016–2026 về vật liệu siêu dẫn, áp điện <code>BaTiO₃</code> và pin mặt trời halogenua <code>CH₃NH₃PbI₃</code>? Hãy đặt <code>Ti⁴⁺</code> tại <code>8</code> đỉnh lập phương cạnh <code>a</code>, <code>O²⁻</code> tại trung điểm của <code>12</code> cạnh và <code>Ca²⁺</code> tại tâm khối <code>(½, ½, ½)</code>: dọc theo <b>cạnh ô mạng</b> là chuỗi tiếp xúc thẳng <code>Ti⁴⁺–O²⁻–Ti⁴⁺</code> đòi hỏi <code>a<sub>B</sub> = 2(r<sub>B</sub> + r<sub>O</sub>)</code>; trong khi đó từ tâm khối <code>Ca²⁺</code> tới trung điểm cạnh <code>O²⁻</code> là một nửa <b>đường chéo mặt</b> dài <code>(a<sub>A</sub>√2) ÷ 2 = r<sub>A</sub> + r<sub>O</sub></code>, đòi hỏi <code>a<sub>A</sub> = √2(r<sub>A</sub> + r<sub>O</sub>)</code>! Tỉ số tương thích giữa hai thước đo cạnh ô mạng này chính là <code>t = a<sub>A</sub> ÷ a<sub>B</sub></code>! Khi <code>t = 1</code> tinh thể lập phương hoàn hảo; khi <code>0.89 ≤ t &lt; 1</code> (như <code>CaTiO₃</code> có <code>t ≈ 0.966</code>), các bát diện <code>[TiO₆]</code> hơi xoay nghiêng nhẹ để ôm khít ion <code>Ca²⁺</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Tính tổng bán kính cặp A–O và cặp B–O):</b> <code>r<sub>A</sub> + r<sub>O</sub> = 134.0 + 140.0 = 274.0 pm</code>; <code>r<sub>B</sub> + r<sub>O</sub> = 60.5 + 140.0 = 200.5 pm</code>.</li>
            <li><b>Mở khóa 2 (Tính mẫu số hình học √2 · (r<sub>B</sub> + r<sub>O</sub>)):</b> <code>1.414214 × 200.5 = 283.5498 pm</code>.</li>
            <li><b>Mở khóa 3 (Lập tỉ số Goldschmidt t):</b> <code>t = 274.0 ÷ 283.5498 = 0.96632 ≈ 0.966</code> (hoặc <code>0.97</code>).</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Gán đúng các bán kính ion theo số phối trí trong khung mạng Perovskite ABO₃):</b></p>
          <ul>
            <li>Trong cấu trúc perovskite <code>CaTiO₃</code> (dạng <code>ABO₃</code>):</li>
            <li>Vị trí hốc thập nhị diện tâm lập phương (<code>CN = 12</code>): <code>A = Ca²⁺</code> có <code>r<sub>A</sub> = 134.0 pm</code>.</li>
            <li>Vị trí tâm bát diện <code>[BO₆]</code> nối đỉnh 3 chiều (<code>CN = 6</code>): <code>B = Ti⁴⁺</code> có <code>r<sub>B</sub> = 60.5 pm</code>.</li>
            <li>Khung anion cầu nối: <code>X = O²⁻</code> có <code>r<sub>O</sub> = 140.0 pm</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Xác lập bộ ba bán kính chuẩn <code>r<sub>A</sub> = 134.0 pm</code>, <code>r<sub>B</sub> = 60.5 pm</code> và <code>r<sub>O</sub> = 140.0 pm</code>.</p>

          <p><b>Bước 2 (Chứng minh ý nghĩa hình học hai khoảng tiếp xúc lý thuyết d<sub>A–O</sub> và d<sub>B–O</sub>):</b></p>
          <p>Tính độ dài liên kết tiếp xúc cầu cứng lý thuyết cho hai đa diện phối trí trong ô mạng:</p>
          <div class="math-block">d<sub>A–O</sub> = r<sub>A</sub> + r<sub>O</sub> = 134.0 + 140.0 = 274.0 pm &nbsp;&nbsp;;&nbsp;&nbsp; d<sub>B–O</sub> = r<sub>B</sub> + r<sub>O</sub> = 60.5 + 140.0 = 200.5 pm</div>
          <p>Trong mạng lập phương lý tưởng cạnh <code>a</code>, tiếp xúc <code>B–O</code> dọc nửa cạnh cho <code>a ÷ 2 = d<sub>B–O</sub></code>, còn tiếp xúc <code>A–O</code> dọc nửa đường chéo mặt cho <code>(a√2) ÷ 2 = d<sub>A–O</sub></code>. Tỉ số độ khít hai điều kiện là hệ số dung sai Goldschmidt:</p>
          <div class="math-block">t = ` + H.frac('r<sub>A</sub> + r<sub>O</sub>', '√2 · (r<sub>B</sub> + r<sub>O</sub>)') + `</div>
          <p>✅ <b>Chốt Bước 2:</b> Tử số bằng <code>274.0 pm</code> và mẫu số bằng <code>√2 × 200.5 pm</code> (đơn vị <code>pm</code> tự giản ước hoàn toàn).</p>

          <p><b>Bước 3 (Thực hiện phép chia số học chính xác &amp; Làm tròn):</b></p>
          <p>Tính giá trị mẫu số với <code>√2 ≈ 1.4142136</code> rồi chia tử số cho mẫu số:</p>
          <div class="math-block">√2 × 200.5 pm = 1.4142136 × 200.5 = 283.5498 pm</div>
          <div class="math-block">t = ` + H.frac('274.0 pm', '283.5498 pm') + ` = 0.9663205 ≈ 0.966 &nbsp;(hoặc làm tròn 2 chữ số thập phân là 0.97)</div>
          <p>✅ <b>Chốt Bước 3:</b> Hệ số dung sai Goldschmidt của <code>CaTiO₃</code> bằng <code>t = 0.966</code> (hay <code>0.97</code>).</p>

          <p><b>Bước 4 (Dự đoán cấu trúc tinh thể thực tế từ miền giá trị của t &amp; Kết luận):</b></p>
          <ul>
            <li><b>Phân tích cấu trúc – tính chất:</b> Miền bền của khung perovskite 3D nằm trong khoảng <code>0.80 ≤ t ≤ 1.05</code> (miền lập phương lý tưởng rất hẹp <code>0.98 ≤ t ≤ 1.00</code> như <code>SrTiO₃</code> có <code>r(Sr²⁺) = 144 pm ⟹ t = 1.002</code>!). Vì <code>CaTiO₃</code> có <code>t = 0.966 &lt; 1</code> nhẹ, các bát diện <code>[TiO₆]</code> xoay nghiêng hợp tác (<i>Glazer octahedral tilting</i>) làm ô mạng hơi biến dạng sang hệ trực thoi (<i>orthorhombic Pnma</i>) ở nhiệt độ phòng!</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Giá trị không thứ nguyên <code>t = 0.966</code> hoàn toàn phù hợp thực nghiệm tinh thể học của khoáng vật <code>CaTiO₃</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (So sánh trực tiếp hai hằng số mạng giả định a<sub>A</sub> và a<sub>B</sub> của ô lập phương):</b></p>
          <p>Thay vì nhớ vị trí <code>√2</code> nằm ở tử hay mẫu, ta tính thẳng cạnh ô lập phương <code>a<sub>B</sub></code> do khung bát diện <code>Ti–O–Ti</code> quyết định và cạnh ô lập phương <code>a<sub>A</sub></code> do hốc tâm <code>Ca–O</code> quyết định:</p>
          <div class="math-block">a<sub>B</sub> = 2(r<sub>B</sub> + r<sub>O</sub>) = 2 × 200.5 = 401.0 pm &nbsp;;&nbsp; a<sub>A</sub> = √2(r<sub>A</sub> + r<sub>O</sub>) = 1.414214 × 274.0 = 387.495 pm</div>

          <p><b>Bước 2 (Lập tỉ số t = a<sub>A</sub> ÷ a<sub>B</sub>):</b></p>
          <div class="math-block">t = ` + H.frac('a<sub>A</sub>', 'a<sub>B</sub>') + ` = ` + H.frac('387.495 pm', '401.0 pm') + ` = 0.96632 ≈ 0.966</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Định nghĩa vật lý <code>t = a<sub>A</sub> ÷ a<sub>B</sub></code> ở Cách 2 cực kỳ trực quan: thấy <code>a<sub>A</sub> (387.5 pm) &lt; a<sub>B</sub> (401.0 pm)</code> là hiểu ngay ion <code>Ca²⁺</code> hơi "lọt thỏm" trong khung <code>[TiO₆]</code> nên <code>t &lt; 1</code>, không bao giờ sợ nhầm <code>√2</code> lên tử số (nếu nhầm <code>√2</code> lên tử sẽ ra số phi lý <code>1.93 &gt; 1</code>)!</p>
        `,
        finalAnswerHtml: 'Hệ số dung sai hình học Goldschmidt của tinh thể perovskite <code>CaTiO₃</code> là <code>t = 0.966</code> (hoặc <code>0.97</code>).',
        answerCalcHtml: '<code>t = (134.0 + 140.0) ÷ [√2 × (60.5 + 140.0)] = 274.0 ÷ (1.414214 × 200.5) = 274.0 ÷ 283.550 = 0.9663 ≈ 0.966</code>.',
        answerVerifyHtml: 'Kiểm chứng qua tỉ số hằng số mạng: <code>a<sub>A</sub> = √2 × 274.0 = 387.50 pm</code> chia cho <code>a<sub>B</sub> = 2 × 200.5 = 401.0 pm</code> cho <code>t = 387.50 ÷ 401.0 = 0.9663</code> (nằm chuẩn trong miền bền perovskite <code>0.89–1.00</code>).',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy thao tác máy tính &amp; hoán vị vị trí A/B trong công thức Goldschmidt</div><ul><li><b>Bẫy 1 (Quên đóng ngoặc mẫu số trên máy tính cầm tay nên bấm thành 274 ÷ √2 × 200.5):</b> Nếu không đặt dấu ngoặc quanh <code>[√2 × 200.5]</code>, máy tính sẽ chia cho <code>√2</code> rồi nhân với <code>200.5</code> ra số khổng lồ <code>38,844</code>; hoặc đặt nhầm <code>√2</code> lên tử số ra <code>1.933</code>!</li><li><b>Bẫy 2 (Đảo ngược vai trò cation A và cation B trong công thức ABO₃):</b> Trong perovskite <code>ABO₃</code>, <code>A</code> luôn là <b>cation kích thước lớn hơn (CN = 12)</b> ở tử số (<code>Ca²⁺ = 134 pm</code>), còn <code>B</code> là <b>cation nhỏ hơn (CN = 6)</b> ở mẫu số (<code>Ti⁴⁺ = 60.5 pm</code>)!</li><li><b>Bẫy 3 (Nhầm lẫn mạng Perovskite ABO₃ có Z = 1 với mạng Spinel AB₂O₄ có Z = 8):</b> Một ô mạng cơ sở lập phương perovskite <code>CaTiO₃</code> chỉ chứa đúng <code>Z = 1</code> phân tử (<code>1 Ca + 1 Ti + 3 O</code>)!</li></ul>'
      }
    }
  ]);

  /* ========================================================================
     BÁCH KHOA CÔNG THỨC & ĐỊNH LUẬT HÓA HỌC CẤP ĐỘ 3 — PART B (311, 312)
     ======================================================================== */
  window.ENCYCLOPEDIA_LEVEL_3 = Object.assign(window.ENCYCLOPEDIA_LEVEL_3 || {}, {
    311: {
      name: 'Cân Bằng Axit Đa Nấc, Phân Số Nồng Độ α(pH), Muối Lưỡng Tính Brønsted, Định Luật Ostwald & Tách Sunfua',
      formulaHtml: `
        <div class="math-block">[H⁺]<sub>HA⁻</sub> = √(` + H.frac('K<sub>a1</sub>K<sub>w</sub> + K<sub>a1</sub>K<sub>a2</sub>C', 'K<sub>a1</sub> + C') + `) &nbsp;;&nbsp; α₁ = ` + H.frac('1', '10<sup>pK<sub>a1</sub>−pH</sup> + 1 + 10<sup>pH−pK<sub>a2</sub></sup>') + ` &nbsp;;&nbsp; K<sub>a</sub> = ` + H.frac('Cα²', '1 − α') + `</div>
      `,
      symbolsHtml: `
        <code>α<sub>i</sub>(pH)</code>: phân số mol của dạng proton hóa bậc <code>i</code> trong hệ axit đa nấc (<code>∑α<sub>i</sub> = 1</code>); <code>α ∈ (0 ; 1)</code>: độ điện ly Ostwald của chất điện ly yếu nồng độ <code>C</code>; <code>[S²⁻] = (K<sub>a1</sub>K<sub>a2</sub>[H₂S]) ÷ [H⁺]²</code>: hàm điều khiển nồng độ sunfua tự do theo bình phương độ axit.
      `,
      operationHtml: `
        Trong hệ axit đa nấc <code>H<sub>n</sub>A</code>, tỉ lệ phân bố giữa các dạng liên hợp hoàn toàn chỉ phụ thuộc vào <code>pH</code> và các hằng số <code>pK<sub>a</sub></code> mà độc lập với tổng nồng độ <code>C<sub>T</sub></code>. Đối với muối trung gian lưỡng tính <code>NaHA</code> ở nồng độ vừa phải (<code>C · K<sub>a2</sub> ≫ K<sub>w</sub></code> và <code>C ≫ K<sub>a1</sub></code>), phản ứng tự trao đổi proton <code>2HA⁻ ⇌ H₂A + A²⁻</code> chiếm ưu thế tuyệt đối so với thủy phân nước, khóa cứng <code>pH</code> tại trung điểm <code>½(pK<sub>a1</sub> + pK<sub>a2</sub>)</code>. Với cân bằng dị thể sunfua kim loại, chênh lệch nhiều bậc độ lớn của tích số tan <code>K<sub>sp</sub></code> cho phép dùng <code>pH</code> tách chọn lọc định lượng nhóm cation II khỏi nhóm cation III.
      `,
      applicationsHtml: `
        Cơ chế ổn định nội môi sinh lý hệ đệm hiđrocacbonat – phổi – thận trong máu động mạch người, phân tích định tính và tách thu hồi kim loại nặng từ nước thải mỏ quặng bằng kết tủa sunfua phân đoạn theo pH, đo độ dẫn điện xác định hằng số axit hữu cơ mới.
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Dung dịch <code>NaHCO₃ 0.10 M</code> thỏa <code>C·K<sub>a2</sub> ≫ K<sub>w</sub></code> và <code>C ≫ K<sub>a1</sub></code> ⟹ <code>pH = ½(pK<sub>a1</sub> + pK<sub>a2</sub>) = 8.34</code>.',
        2: '<b>Bài 2:</b> Phân số mol <code>HCO₃⁻</code> chuẩn hóa nhanh: <code>α₁ = 1 ÷ (10<sup>pKa1−pH</sup> + 1 + 10<sup>pH−pKa2</sup>)</code> (khỏi bấm lũy thừa bậc <code>10⁻¹⁵</code>!).',
        3: '<b>Bài 3:</b> Giải chính xác định luật Ostwald: đưa về phương trình bậc hai <code>(C/K<sub>a</sub>)α² + α − 1 = 0</code> để giữ nguyên mẫu số <code>(1 − α)</code>.',
        4: '<b>Bài 4:</b> Sục <code>H₂S</code> bão hòa (<code>0.10 M</code>): <code>[S²⁻] = K<sub>a1</sub>K<sub>a2</sub>[H₂S] ÷ [H⁺]²</code>; trần chưa kết tủa <code>FeS</code> ứng với <code>[Fe²⁺][S²⁻] = K<sub>sp</sub>(FeS)</code>.'
      }
    },

    312: {
      name: 'Động Học Thế Thơm S_EAr (Hệ Số Tốc Độ Riêng Phần f_i), Ngưng Tụ Aldol–Croton, Haloform & Chiết Lỏng–Lỏng pKa',
      formulaHtml: `
        <div class="math-block">f<sub>i</sub> = ` + H.frac('6', 'n<sub>i</sub>') + ` · ` + H.frac('k<sub>ArX</sub>', 'k<sub>C₆H₆</sub>') + ` · ` + H.frac('%i', '100%') + ` &nbsp;;&nbsp; RCOCH₃ + 3I₂ + 4OH⁻ ` + H.rxn('') + ` RCOO⁻ + CHI₃↓ + 3I⁻ + 3H₂O</div>
      `,
      symbolsHtml: `
        <code>f<sub>o</sub>, f<sub>m</sub>, f<sub>p</sub></code>: hệ số tốc độ riêng phần tại một vị trí <i>ortho</i> (<code>n<sub>o</sub> = 2</code>), <i>meta</i> (<code>n<sub>m</sub> = 2</code>) và <i>para</i> (<code>n<sub>p</sub> = 1</code>) so với <code>1</code> vị trí <code>C–H</code> đơn lẻ của benzen (<code>2f<sub>o</sub> + 2f<sub>m</sub> + f<sub>p</sub> = 6 k<sub>ArX</sub>/k<sub>C₆H₆</sub></code>); <code>K<sub>eq(chiết)</sub> = 10<sup>pKa(axit liên hợp bazơ chiết) − pKa(HX)</sup></code>.
      `,
      operationHtml: `
        Trong thế electrophin thơm <code>S<sub>E</sub>Ar</code>, bước quyết định tốc độ là sự tấn công của electrophin tạo phức σ trung gian Wheland; các nhóm đẩy electron (<code>+M, +H, +I</code>) làm giảm hàng rào hoạt hóa ưu tiên ở <i>ortho/para</i>, trong đó hệ số thống kê <code>6/n<sub>i</sub></code> tách bạch bản chất hoạt hóa điện tử khỏi xác suất số đỉnh. Trên nhóm cacbonyl, tính axit của <code>H<sub>α</sub></code> cho phép vừa thế liên hoàn 3 iot rồi cắt mạch tạo kết tủa vàng <code>CHI₃↓</code> (đặc hiệu riêng cho <code>CH₃CO–</code> và <code>CH₃CH(OH)–</code>), vừa tạo enolat cộng ái nhân Aldol rồi tách nước <code>E1cb</code> sinh hệ liên hợp <code>α,β</code> không no có đồng phân <code>E/Z</code>.
      `,
      applicationsHtml: `
        Thiết kế quy trình nitro hóa sản xuất tiền chất dược phẩm và vật liệu năng lượng cao, nhận biết – định lượng nhóm axetyl trong kiểm nghiệm hóa dược, tổng hợp hương liệu xinnamanđehit (tinh dầu quế) qua Claisen–Schmidt và tinh chế hợp chất tự nhiên bằng phễu chiết phân bậc pH.
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Vị trí <i>para</i> chỉ có <code>n<sub>p</sub> = 1</code> đỉnh còn benzen có <code>6</code> đỉnh ⟹ <code>f<sub>p</sub> = 6 × (k<sub>T</sub>/k<sub>B</sub>) × (%para / 100%)</code>.',
        2: '<b>Bài 2:</b> Phản ứng iodoform <code>I₂/NaOH</code>: chỉ metyl xeton <code>CH₃COR</code> (<i>pentan-2-on</i>) sinh <code>CHI₃↓ (M = 394.0)</code> tỉ lệ <code>1 : 1</code>; <i>pentan-3-on</i> không phản ứng.',
        3: '<b>Bài 3:</b> Ngưng tụ <code>C₆H₅CHO + CH₃CH₂CHO</code>: chỉ propanal tạo <code>1</code> enolat ghép vào <code>2</code> nhóm <code>–CHO</code> sinh <code>2</code> cấu tạo × <code>2 (E/Z)</code> = <code>4</code> đồng phân.',
        4: '<b>Bài 4:</b> Chiết bằng <code>NaHCO₃ (pK<sub>a1</sub> = 6.35)</code>: tách riêng axit cacboxylic (<code>pK<sub>a</sub> ~ 4–5</code>) sang lớp nước, để lại hoàn toàn phenol (<code>pK<sub>a</sub> = 10.0</code>) trong lớp ete.'
      }
    }
  });

  /* ========================================================================
     SƯ PHẠM SÂU 6 TRỤC & MỞ RỘNG NGHIÊN CỨU CẤP ĐỘ 3 — PART B (311, 312)
     ======================================================================== */
  window.DEEP_PEDAGOGY_LEVEL_3 = Object.assign(window.DEEP_PEDAGOGY_LEVEL_3 || {}, {
    311: {
      theoryConditionsHtml: 'Công thức trung điểm <code>pH = ½(pK<sub>a1</sub> + pK<sub>a2</sub>)</code> của muối lưỡng tính <code>NaHA</code> <b>KHÔNG được áp dụng tự động</b> khi dung dịch quá loãng (<code>C · K<sub>a2</sub> ≤ K<sub>w</sub></code>, khi đó phải giữ số hạng <code>K<sub>a1</sub>K<sub>w</sub></code> của nước làm <code>pH</code> dịch về <code>7.00</code>) hoặc khi <code>K<sub>a1</sub></code> quá lớn cỡ nồng độ <code>C</code> (như <code>NaHSO₃</code> đặc hoặc <code>NaHC₂O₄</code> loãng, phải giữ <code>K<sub>a1</sub> + C</code> ở mẫu số!).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Mô hình phân số nồng độ cacbonat <code>α₀ – α₁ – α₂</code> theo <code>pH</code> chính là phương trình cốt lõi của các siêu máy tính khí hậu toàn cầu tính toán hiện tượng <b>axit hóa đại dương (<i>Ocean Acidification</i>)</b>: khi <code>pH</code> nước biển bề mặt giảm từ <code>8.2</code> xuống <code>8.0</code> do hấp thụ <code>CO₂</code> khí quyển, phân số <code>α₂(CO₃²⁻)</code> sụt giảm mạnh khiến rạn san hô và sinh vật có vỏ <code>CaCO₃</code> mất độ bão hòa aragonit!',
      problems: {
        1: {
          howToThinkHtml: 'Gặp bất kỳ muối hiđro nào của axit đa chức yếu (<code>NaHCO₃, NaHS, NaH₂PO₄, Na₂HPO₄</code>), đừng bao giờ đoán mò axit hay bazơ theo chữ "H" trong công thức, mà viết ngay <b>PBE mức không <code>{HA⁻, H₂O}</code></b> rồi kiểm tra nhanh tích <code>C · K<sub>a2</sub></code> so với <code>10⁻¹⁴</code> trước khi lấy trung bình cộng hai <code>pK<sub>a</sub></code> kề sát nó!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa cân bằng lưỡng tính:</b> Tại nồng độ <code>C = 0.10 M</code> của <code>NaHCO₃</code>, cả hai điều kiện biên <code>C · K<sub>a2</sub> = 4.68 × 10⁻¹² ≫ K<sub>w</sub> = 10⁻¹⁴</code> (tỉ số <code>468 : 1</code>) và <code>C = 0.10 ≫ K<sub>a1</sub> = 4.47 × 10⁻⁷</code> đều thỏa mãn dư dả, giúp phương trình PBE rút gọn chính xác tới <code>0.0005</code> đơn vị pH về <code>pH = ½(6.35 + 10.33) = 8.34</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Nếu pha loãng dung dịch <code>NaHCO₃</code> ở Bài 1 đi <code>100,000</code> lần xuống nồng độ cực loãng <code>C = 1.00 × 10⁻⁶ M</code> ở <code>25 °C</code> (<code>pK<sub>a1</sub> = 6.35, pK<sub>a2</sub> = 10.33, K<sub>w</sub> = 1.00 × 10⁻¹⁴</code>), công thức gần đúng <code>8.34</code> còn đúng không? Hãy tính giá trị <code>pH</code> thực tế của dung dịch <code>NaHCO₃ 1.00 × 10⁻⁶ M</code> (làm tròn 2 chữ số thập phân)!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Phát hiện sự sụp đổ của xấp xỉ bỏ qua nước:</b> Tại <code>C = 1.00 × 10⁻⁶ M</code>, tích <code>C · K<sub>a2</sub> = 4.677 × 10⁻¹⁷ ≪ K<sub>w</sub> = 1.00 × 10⁻¹⁴</code> (nhỏ hơn <code>K<sub>w</sub></code> tới <code>214</code> lần!), đồng thời ở mẫu số <code>K<sub>a1</sub> = 4.467 × 10⁻⁷</code> đã bằng gần một nửa <code>C = 1.00 × 10⁻⁶ M</code>! Do đó công thức <code>8.34</code> hoàn toàn mất hiệu lực và bắt buộc dùng phương trình PBE đầy đủ.</li><li><b>Thay số trực tiếp vào công thức PBE chính xác với [HCO₃⁻] ≈ C = 1.00 × 10⁻⁶ M:</b> Tử số <code>N = K<sub>a1</sub>K<sub>w</sub> + K<sub>a1</sub>K<sub>a2</sub>C = 4.467 × 10⁻²¹ + 2.089 × 10⁻²³ = 4.488 × 10⁻²¹</code>; mẫu số <code>D = K<sub>a1</sub> + C = 4.467 × 10⁻⁷ + 1.000 × 10⁻⁶ = 1.4467 × 10⁻⁶</code>.</li></ul><div class="math-block">[H⁺] = √(' + H.frac('4.488 × 10⁻²¹', '1.4467 × 10⁻⁶') + ') = √(3.102 × 10⁻¹⁵) = 5.570 × 10⁻⁸ M &nbsp;⟹&nbsp; <b>pH = 7.25</b></div><p><b>Kiểm chứng hóa học:</b> Khi pha loãng tới <code>10⁻⁶ M</code>, <code>pH</code> hạ mạnh từ <code>8.34</code> xuống <code>7.25</code> (tiệm cận về mốc trung tính <code>7.00</code> của nước nguyên chất chứ không bao giờ giữ cứng ở <code>8.34</code>!).</p>'
        },
        2: {
          howToThinkHtml: 'Khi tính phân số nồng độ <code>α<sub>i</sub>(pH)</code> tại một <code>pH</code> cho trước, thủ thuật nhanh gấp 5 lần sách giáo khoa là <b>đặt dạng cần tính làm mốc đơn vị <code>1</code></b> rồi biểu diễn các dạng lân cận bằng lũy thừa cơ số 10 của khoảng cách tới từng <code>pK<sub>a</sub></code>: bước sang trái qua <code>pK<sub>a1</sub></code> nhân <code>10<sup>pKa1 − pH</sup></code>, bước sang phải qua <code>pK<sub>a2</sub></code> nhân <code>10<sup>pH − pKa2</sup></code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa phân số phân bố sinh lý:</b> Tại <code>pH = 7.35</code> cố định bởi hệ thống hô hấp – tuần hoàn, biểu thức <code>α₁ = 1 ÷ (10<sup>6.35 − 7.35</sup> + 1 + 10<sup>7.35 − 10.35</sup>) = 1 ÷ 1.101</code> hoàn toàn không phụ thuộc vào tổng lượng cacbonat <code>C<sub>T</sub></code>, xác lập tỉ lệ chính xác <code>90.83% HCO₃⁻</code>, <code>9.08% H₂CO₃*</code> và <code>0.09% CO₃²⁻</code>.',
          extensionHtml: '<b>Bài toán mở rộng Y – Sinh học lâm sàng từ Bài 2:</b> Giả sử mẫu huyết tương động mạch bệnh nhân ở Bài 2 (<code>pH = 7.35</code>, giới hạn dưới của máu bình thường <code>7.35–7.45</code>) có tổng nồng độ cacbonat hòa tan đo được là <code>C<sub>T</sub> = 27.525 mmol/L</code>. Biết hệ số hòa tan Henry của khí <code>CO₂</code> trong huyết tương ở <code>37 °C</code> là <code>S = 0.0300 mmol/(L·mmHg)</code> (tức <code>[H₂CO₃*] = S × P<sub>CO₂</sub></code>). Hãy tính nồng độ <code>[HCO₃⁻]</code> (<code>mmol/L</code>) và phân áp khí <code>P<sub>CO₂</sub></code> (<code>mmHg</code>) trong máu động mạch của người này!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Tính nồng độ tuyệt đối của HCO₃⁻ và H₂CO₃* từ tổng C<sub>T</sub> = 27.525 mmol/L:</b> Từ mẫu số phân bố <code>1.101 = 1101 ÷ 1000</code> tìm được ở Bài 2, ta có <code>α₁ = 1000 ÷ 1101</code> và <code>α₀ = 100 ÷ 1101</code>. Nhân với <code>C<sub>T</sub> = 27.525 mmol/L</code> (chú ý <code>27.525 ÷ 1.101 = 25.00</code> tròn chẵn!): <code>[HCO₃⁻] = 25.00 mmol/L</code> và <code>[H₂CO₃*] = 2.500 mmol/L</code>.</li><li><b>Quy đổi nồng độ [H₂CO₃*] sang phân áp P<sub>CO₂</sub> qua định luật Henry:</b></li></ul><div class="math-block">[HCO₃⁻] = <b>25.0 mmol/L</b> &nbsp;&nbsp;;&nbsp;&nbsp; P<sub>CO₂</sub> = ' + H.frac('[H₂CO₃*]', 'S') + ' = ' + H.frac('2.500 mmol/L', '0.0300 mmol/(L·mmHg)') + ' = <b>83.3 mmHg</b></div><p><b>Kiểm chứng hóa học – lâm sàng:</b> Kiểm tra lại bằng phương trình khí máu động mạch <code>pH = 6.35 + log₁₀(25.0 ÷ 2.50) = 6.35 + 1.00 = 7.35</code> (khớp 100%!). Phân áp <code>P<sub>CO₂</sub> = 83.3 mmHg</code> cao hơn nhiều mức bình thường (<code>40 mmHg</code> ở <code>pK<sub>a1,37°C</sub> = 6.10</code>) là chỉ dấu kinh điển đọc máy phân tích khí máu ABG trong hồi sức cấp cứu!</p>'
        },
        3: {
          howToThinkHtml: 'Hễ thấy tỉ số <code>K<sub>a</sub> ÷ C ≥ 10⁻³</code> (tương ứng độ điện ly <code>α ≥ 3%</code>), hãy dứt khoát gạch bỏ công thức gần đúng <code>√(K<sub>a</sub>/C)</code> và nhân ngay hai vế với <code>(C ÷ K<sub>a</sub>)</code> để đưa định luật Ostwald về phương trình bậc hai <code>(C/K<sub>a</sub>)α² + α − 1 = 0</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa định luật pha loãng Ostwald:</b> Với <code>C = 0.0240 M</code> và <code>K<sub>a</sub> = 4.00 × 10⁻⁵</code>, tích <code>C · K<sub>a</sub> = 9.6 × 10⁻⁷ ≫ K<sub>w</sub></code> cho phép bỏ qua tự phân li của nước, nhưng tỉ số <code>C ÷ K<sub>a</sub> = 600</code> đòi hỏi giải chính xác <code>600α² + α − 1 = 0</code> cho nghiệm hữu tỉ <code>α = 1/25 = 4.00%</code> (khử sạch sai số <code>+0.082%</code> của phép khai căn thô).',
          extensionHtml: '<b>Bài toán mở rộng hiệu ứng ion chung từ Bài 3:</b> Nếu thêm axit mạnh <code>HCl</code> vào dung dịch axit yếu <code>HA 0.0240 M</code> (<code>K<sub>a</sub> = 4.00 × 10⁻⁵</code>) ở Bài 3 sao cho nồng độ <code>HCl</code> trong dung dịch đạt <code>0.0100 M</code> (coi thể tích không đổi), độ điện ly mới <code>α′</code> (<code>%</code>, làm tròn 3 chữ số thập phân) của axit <code>HA</code> giảm xuống còn bao nhiêu phần trăm?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Thiết lập bảng cân bằng dưới tác dụng đẩy lùi phân li của ion chung H⁺:</b> Axit mạnh <code>HCl 0.0100 M</code> cung cấp sẵn <code>[H⁺]₀ = 0.0100 M</code>. Gọi <code>x = C · α′</code> (<code>M</code>) là nồng độ <code>HA</code> điện ly, tại cân bằng có <code>[H⁺] = 0.0100 + x</code>, <code>[A⁻] = x</code> và <code>[HA] = 0.0240 − x</code>.</li><li><b>Giải phương trình bậc hai chính xác tìm x và α′:</b> Từ <code>(0.0100 + x)x ÷ (0.0240 − x) = 4.00 × 10⁻⁵</code> suy ra <code>x² + 0.01004x − 9.60 × 10⁻⁷ = 0</code>, cho nghiệm dương <code>x = 9.473 × 10⁻⁵ M</code>.</li></ul><div class="math-block">α′ = ' + H.frac('x', 'C') + ' × 100% = ' + H.frac('9.473 × 10⁻⁵ M', '0.0240 M') + ' × 100% ≈ <b>0.395%</b> &nbsp;(giảm hơn <b>10.1 lần</b> so với 4.00%!)</div><p><b>Kiểm chứng hóa học:</b> Nhờ hiệu ứng ion chung theo nguyên lý chuyển dịch cân bằng Le Chatelier, chỉ <code>0.0100 M HCl</code> đã ép hơn <code>99.6%</code> lượng axit yếu <code>HA</code> quay về dạng phân tử không phân li!</p>'
        },
        4: {
          howToThinkHtml: 'Trong mọi bài toán tách hai ion kim loại <code>M₁²⁺</code> và <code>M₂²⁺</code> bằng khí <code>H₂S</code> bão hòa, luôn nhớ quy tắc 2 biên: <b>biên trên <code>pH<sub>max</sub></code></b> tính từ điều kiện ion dễ tan hơn (<code>FeS</code>) <i>vừa chạm ngưỡng bắt đầu kết tủa</i> (<code>[Fe²⁺]₀[S²⁻] = K<sub>sp</sub>(FeS)</code>); còn <b>biên dưới <code>pH<sub>min</sub></code></b> tính từ điều kiện ion khó tan hơn (<code>CuS</code>) <i>đã kết tủa hoàn toàn</i> (<code>[Cu²⁺]<sub>dư</sub> ≤ 10⁻⁶ M</code>)!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa cân bằng dị thể H₂S:</b> Với <code>[H₂S] = 0.10 M</code> bão hòa liên tục làm kho đệm pha khí – lỏng và <code>K<sub>a1</sub>K<sub>a2</sub> = 1.0 × 10⁻²⁰</code>, quan hệ <code>[S²⁻] = 10⁻²¹ ÷ [H⁺]²</code> kết hợp ngưỡng không kết tủa <code>FeS</code> (<code>[S²⁻] ≤ 10⁻¹⁸ ÷ 0.10 = 10⁻¹⁷ M</code>) xác lập biên trên <code>pH<sub>max</sub> = 2.00</code>, tại đó <code>[Cu²⁺]<sub>dư</sub> = 10⁻¹⁹ M</code> bảo đảm độ tinh khiết tách pha tuyệt đối.',
          extensionHtml: '<b>Bài toán mở rộng quy trình phân tích nối tiếp từ Bài 4:</b> Sau khi lọc tách sạch hoàn toàn kết tủa đen <code>CuS↓</code> ở <code>pH = 2.0</code> trong Bài 4, người ta thu lấy nước lọc chứa <code>Fe²⁺ 0.10 M</code> (vẫn duy trì sục <code>H₂S</code> bão hòa <code>0.10 M</code>) rồi thêm đệm amoni để nâng <code>pH</code> lên nhằm <b>thu hồi hoàn toàn <code>Fe²⁺</code> dưới dạng kết tủa <code>FeS↓</code></b> (tiêu chuẩn hoàn toàn trong Hóa phân tích là nồng độ <code>[Fe²⁺]</code> còn lại trong dung dịch <code>≤ 1.0 × 10⁻⁶ M</code>). Hãy tính giá trị <code>pH</code> tối thiểu cần nâng dung dịch lên!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Xác định nồng độ [S²⁻] tối thiểu để hạ [Fe²⁺]<sub>dư</sub> xuống mức định lượng 1.0 × 10⁻⁶ M:</b> Từ tích số tan <code>K<sub>sp</sub>(FeS) = [Fe²⁺]<sub>dư</sub> · [S²⁻] = 1.0 × 10⁻¹⁸</code>, điều kiện <code>[Fe²⁺]<sub>dư</sub> ≤ 1.0 × 10⁻⁶ M</code> đòi hỏi <code>[S²⁻] ≥ 1.0 × 10⁻¹⁸ ÷ 1.0 × 10⁻⁶ = 1.0 × 10⁻¹² M</code>.</li><li><b>Giải tìm ngưỡng pH<sub>min</sub> từ phương trình bão hòa H₂S ([S²⁻] = 1.0 × 10⁻²¹ ÷ [H⁺]²):</b></li></ul><div class="math-block">' + H.frac('1.0 × 10⁻²¹', '[H⁺]²') + ' ≥ 1.0 × 10⁻¹² &nbsp;⟺&nbsp; [H⁺]² ≤ 1.0 × 10⁻⁹ &nbsp;⟹&nbsp; [H⁺] ≤ 10<sup>−4.50</sup> M &nbsp;⟹&nbsp; <b>pH<sub>min</sub> = 4.50</b></div><p><b>Kiểm chứng hóa học:</b> Kết quả này giải thích trọn vẹn quy trình thực hành phân tích cổ điển: ở <code>pH ≤ 2.0</code> (môi trường <code>HCl</code> loãng) kết tủa nhóm sunfua axit (<code>CuS, PbS, CdS, HgS</code>), sau đó lọc rồi nâng lên <code>pH ≈ 8–9</code> (đệm <code>NH₃ + NH₄Cl</code>, vượt xa <code>4.50</code>) để kết tủa trọn vẹn nhóm amoni sunfua (<code>FeS, ZnS, MnS, NiS</code>)!</p>'
        }
      }
    },

    312: {
      theoryConditionsHtml: 'Công thức hệ số tốc độ riêng phần <code>f<sub>i</sub></code> chỉ phản ánh đúng năng lượng tự do hoạt hóa của trạng thái chuyển tiếp tạo phức σ khi phản ứng thế thơm diễn ra dưới <b>chế độ kiểm soát động học không thuận nghịch</b> (như nitro hóa và halogen hóa bằng <code>Cl₂, Br₂</code>)! Ngược lại, phản ứng <b>sunfo hóa</b> và <b>ankyl hóa Friedel–Crafts ở nhiệt độ cao</b> là thuận nghịch nên phân bố đồng phân sẽ trượt sang kiểm soát nhiệt động học (tăng mạnh tỉ lệ <i>meta</i> hoặc <i>para</i> ít cản trở không gian)!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Phản ứng ngưng tụ Aldol bất đối xứng trực tiếp xúc tác bởi các phân tử hữu cơ nhỏ như <code>L-proline</code> và imidazolidinone (<b>Organocatalysis — Giải Nobel Hóa học năm 2021</b> cho Benjamin List &amp; David MacMillan) đã cách mạng hóa công nghiệp tổng hợp thuốc kháng virus và kháng sinh mà không để lại bất kỳ vết kim loại nặng độc hại nào trong dược chất!',
      problems: {
        1: {
          howToThinkHtml: 'Gặp bài toán hệ số tốc độ riêng phần <code>f<sub>o</sub>, f<sub>m</sub>, f<sub>p</sub></code> trên benzen một lần thế <code>C₆H₅X</code>, luôn đọc to khẩu quyết đối xứng <b>"Benzen có 6 đỉnh chia cho số đỉnh vị trí đó: Ortho nhân 3, Meta nhân 3, Para nhân 6!"</b> (<code>6/2 = 3</code> và <code>6/1 = 6</code>) rồi nhân với <code>(k<sub>ArX</sub>/k<sub>B</sub>) × (%i / 100%)</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa động học cạnh tranh Ingold:</b> Phản ứng nitro hóa toluen là quá trình một chiều không thuận nghịch ở nhiệt độ thấp; chuẩn hóa tốc độ toàn phân tử <code>k<sub>T</sub> = 25.0 k<sub>B</sub> = 150.0 k<sub>1H</sub></code> và gán đúng số vị trí <code>n<sub>p</sub> = 1</code> cho ra <code>f<sub>p</sub> = 150.0 × 0.380 = 57.0</code> (cùng <code>f<sub>o</sub> = 43.5, f<sub>m</sub> = 3.0</code>, thỏa mãn <code>2f<sub>o</sub> + 2f<sub>m</sub> + f<sub>p</sub> = 150.0</code>).',
          extensionHtml: '<b>Bài toán mở rộng quy tắc nhân cộng tính từ Bài 1:</b> Trong hóa lý hữu cơ, hiệu ứng hoạt hóa của nhiều nhóm metyl không gây cản trở lập thể trực tiếp lên cùng một đỉnh vòng thơm xấp xỉ tuân theo quy tắc nhân độc lập các hệ số tốc độ riêng phần (<code>f<sub>tổng</sub> ≈ ∏ f<sub>k</sub></code>). Sử dụng bộ số liệu của toluen ở Bài 1 (<code>f<sub>o</sub> = 43.5, f<sub>m</sub> = 3.0, f<sub>p</sub> = 57.0</code>), hãy dự đoán tốc độ nitro hóa tổng cộng của một phân tử <b><i>para</i>-xylen</b> (<code>1,4-đimetylbenzen</code>) nhanh gấp bao nhiêu lần một phân tử benzen ở cùng điều kiện!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Phân tích đối xứng các đỉnh C–H còn trống trên para-xylen (1,4-đimetylbenzen):</b> Trên vòng <code>1,4-(CH₃)₂C₆H₄</code> còn đúng <code>4</code> vị trí <code>C–H</code> hoàn toàn tương đương nhau (<code>C2, C3, C5, C6</code>). Mỗi vị trí này đồng thời nằm ở vị trí <b><i>ortho</i> so với nhóm <code>–CH₃</code> thứ nhất</b> (<code>f<sub>o</sub> = 43.5</code>) và nằm ở vị trí <b><i>meta</i> so với nhóm <code>–CH₃</code> thứ hai</b> (<code>f<sub>m</sub> = 3.0</code>)!</li><li><b>Áp dụng quy tắc nhân hệ số tốc độ riêng phần và quy về cả phân tử benzen (6 đỉnh):</b> Mỗi đỉnh của <i>para</i>-xylen có <code>f<sub>đỉnh</sub> ≈ f<sub>o</sub> × f<sub>m</sub> = 43.5 × 3.0 = 130.5</code>. Cộng cả <code>4</code> đỉnh rồi chia cho <code>6</code> đỉnh chuẩn của benzen:</li></ul><div class="math-block">' + H.frac('k(para-xylen)', 'k(benzen)') + ' ≈ ' + H.frac('4 × (f<sub>o</sub> × f<sub>m</sub>)', '6') + ' = ' + H.frac('4 × 43.5 × 3.0', '6') + ' = ' + H.frac('522.0', '6') + ' = <b>87.0 lần</b></div><p><b>Kiểm chứng hóa học:</b> Nhờ đối xứng nhóm điểm <code>D<sub>2h</sub></code>, nitro hóa <i>para</i>-xylen không những diễn ra rất êm dịu (nhanh gần gấp trăm lần benzen) mà còn thu được <b>duy nhất 1 sản phẩm mononitro (2-nitro-1,4-đimetylbenzen)</b> không lẫn bất kỳ đồng phân phụ nào!</p>'
        },
        2: {
          howToThinkHtml: 'Khi gặp thuốc thử <b><code>I₂ / NaOH</code></b>, hãy rà soát ngay hai họ cấu trúc duy nhất cho kết tủa vàng <code>CHI₃↓ (M = 394.0)</code>: (1) Họ cacbonyl <b><code>CH₃–C(=O)–R</code></b> (với <code>R = H</code> là axetanđehit, hoặc <code>R = ankyl/aryl</code> là metyl xeton — <i>trừ</i> axit, este, amit!); và (2) Họ ancol bậc hai <b><code>CH₃–CH(OH)–R</code></b> (kể cả etanol khi <code>R = H</code>!) do bị <code>IO⁻</code> oxi hóa tại chỗ thành họ (1)!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa phản ứng Haloform:</b> Giữa hai đồng phân <code>C₅H₁₀O (M = 86.0 g/mol, n<sub>X</sub> = 0.200 mol)</code>, chỉ <i>pentan-2-on</i> có mảnh <code>CH₃CO–</code> tạo <code>0.120 mol CHI₃↓ (47.28 g)</code>, để lại <code>0.080 mol</code> <i>pentan-3-on</i> không phản ứng ứng với <code>(0.080 ÷ 0.200) × 100% = 40.0%</code> khối lượng.',
          extensionHtml: '<b>Bài toán mở rộng biến hóa oxi hóa – khử từ Bài 2:</b> Nếu lấy một phần giống hệt <code>17.2 g</code> hỗn hợp <code>X</code> ở Bài 2 (<code>0.120 mol</code> <i>pentan-2-on</i> và <code>0.080 mol</code> <i>pentan-3-on</i>) đem khử hoàn toàn bằng <code>NaBH₄</code> trong metanol thành hỗn hợp hai ancol bậc hai, sau đó mới cho toàn bộ hỗn hợp ancol này tác dụng với lượng dư dung dịch <code>I₂ / NaOH</code> đun nhẹ, hãy tính khối lượng kết tủa <code>CHI₃</code> thu được và tổng số mol <code>I₂</code> đã bị tiêu thụ (giả sử chỉ ancol dạng metyl cacbinol bị oxi hóa và cắt mạch haloform hoàn toàn, còn <i>pentan-3-ol</i> bị oxi hóa tối đa về lại <i>pentan-3-on</i>)!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Khối lượng kết tủa CHI₃ bảo toàn không đổi:</b> Phép khử <code>NaBH₄</code> biến <code>0.120 mol</code> <i>pentan-2-on</i> thành <code>0.120 mol</code> <i>pentan-2-ol</i> <code>CH₃–CH(OH)–C₃H₇</code> và <code>0.080 mol</code> <i>pentan-3-on</i> thành <code>0.080 mol</code> <i>pentan-3-ol</i>. Khi gặp <code>I₂/NaOH</code> dư, <i>pentan-2-ol</i> bị oxi hóa ngược thành <i>pentan-2-on</i> rồi cắt mạch hoàn toàn tạo đúng <code>0.120 mol CHI₃↓</code> (<code>47.28 g</code>)!</li><li><b>Đếm tổng lượng I₂ tiêu thụ (gồm cả bước oxi hóa ancol → xeton tốn thêm 1 I₂ mỗi mol ancol!):</b> <i>Pentan-2-ol</i> phản ứng theo <code>CH₃CH(OH)C₃H₇ + 4I₂ + 6NaOH ⟶ C₃H₇COONa + CHI₃↓ + 5NaI + 5H₂O</code> (tốn <code>4 × 0.120 = 0.480 mol I₂</code>); còn <i>pentan-3-ol</i> bị oxi hóa về <i>pentan-3-on</i> tốn thêm <code>1 × 0.080 = 0.080 mol I₂</code>.</li></ul><div class="math-block">m(CHI₃↓) = 0.120 × 394.0 = <b>47.28 g (giữ nguyên)</b> &nbsp;;&nbsp; ∑n(I₂<sub>pư</sub>) = 4(0.120) + 1(0.080) = <b>0.560 mol</b></div><p><b>Kiểm chứng hóa học:</b> Đây là bẫy hệ số cân bằng rất hay của đề Chuyên Hóa: metyl xeton chỉ tốn <b><code>3 mol I₂</code></b> để sinh <code>1 mol CHI₃</code>, nhưng ancol <code>CH₃CH(OH)R</code> phải tốn tới <b><code>4 mol I₂</code></b> (<code>1 mol</code> cho bước oxi hóa cộng <code>3 mol</code> cho bước thế và cắt haloform)!</p>'
        },
        3: {
          howToThinkHtml: 'Khi đếm sản phẩm ngưng tụ Aldol – Croton (đã tách nước tạo nối đôi <code>C=C</code>), hãy nhớ 3 chốt kiểm soát: (1) Cacbon <code>α</code> tạo nối đôi bắt buộc phải có <b>ít nhất 2 nguyên tử <code>H<sub>α</sub></code></b> (<code>–CH₂–CHO</code>); (2) Nối đôi mới luôn ghép <code>C<sub>cacbonyl(nhận)</sub> = C<sub>α(cho)</sub></code>; (3) Kiểm tra từng nối đôi xem hai nhánh mỗi đầu có khác nhau để nhân đôi cặp <b><code>(E)/(Z)</code></b> không!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa ngưng tụ Claisen–Schmidt:</b> Giữa <code>C₆H₅CHO (0 H<sub>α</sub>)</code> và <code>CH₃CH₂CHO (2 H<sub>α</sub>)</code> chỉ hình thành duy nhất <code>1</code> carbanion enolat <code>[CH₃CHCHO]⁻</code> tấn công vào cả hai tâm anđehit tạo <i>2-metylpent-2-enal</i> và <i>2-metyl-3-phenylpropenal</i>; cả hai khung đều bất đối xứng ở hai đầu nối đôi và không có <code>C*</code>, cho đúng <code>2 × 2 = 4</code> đồng phân.',
          extensionHtml: '<b>Bài toán mở rộng điều khiển chọn lọc hóa học từ Bài 3:</b> Trong tổng hợp hữu cơ thực nghiệm, làm thế nào để thu được sản phẩm ngưng tụ chéo <i>(E)-2-metyl-3-phenylpropenal</i> (<code>C₁₀H₁₀O, M = 146.0 g/mol</code>) làm sản phẩm chính (&gt;<code>90%</code>) mà hạn chế tối đa sản phẩm tự ngưng tụ của propanal? Nếu đem <code>0.100 mol</code> <i>(E)-2-metyl-3-phenylpropenal</i> tinh khiết khử chọn lọc nhóm cacbonyl bằng <code>NaBH₄ / CH₃OH</code> (hiệu suất <code>100%</code>) thì thu được bao nhiêu gam sản phẩm và sản phẩm đó có đồng phân hình học hay không?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Kỹ thuật điều khiển nồng độ tức thời triệt tiêu tự ngưng tụ:</b> Hòa tan trước toàn bộ <i>benzanđehit</i> trong dung dịch kiềm loãng rồi mới <b>nhỏ thật chậm từng giọt <i>propanal</i></b> vào bình khuấy mạnh! Khi đó nồng độ <code>[CH₃CH₂CHO]</code> tự do trong bình luôn cực nhỏ so với <code>[C₆H₅CHO]</code> dư lớn, ép mọi ion enolat vừa sinh ra đều va chạm ngay với <i>benzanđehit</i> tạo sản phẩm chéo!</li><li><b>Khử chọn lọc 1,2 nhóm –CHO bằng NaBH₄ bảo toàn nối đôi liên hợp C=C:</b> Tác nhân hiđrua mềm <code>NaBH₄</code> khử chọn lọc nhóm <code>–CHO</code> thành <code>–CH₂OH</code> mà giữ nguyên cấu hình nối đôi <code>(E)</code>, tạo ancol anlylic <i>(E)-2-metyl-3-phenylprop-2-en-1-ol</i> (<code>C₁₀H₁₂O, M = 148.0 g/mol</code>):</li></ul><div class="math-block">m<sub>ancol anlylic</sub> = 0.100 mol × 148.0 g/mol = <b>14.80 g</b> &nbsp;(vẫn giữ nguyên nối đôi ba nhóm thế <b>có đồng phân E/Z</b>, thu riêng dạng <b>(E)</b>!)</div><p><b>Kiểm chứng hóa học:</b> Phân tử khối tăng đúng <code>+2.0 g/mol</code> (cộng <code>2 H</code> từ <code>C₁₀H₁₀O → C₁₀H₁₂O</code>), và đầu <code>C2</code> lúc này mang hai nhóm <code>–CH₃ ≠ –CH₂OH</code> nên tính đồng phân hình học <code>(E)</code> được bảo toàn trọn vẹn!</p>'
        },
        4: {
          howToThinkHtml: 'Khi thiết kế sơ đồ chiết tách hỗn hợp hữu cơ trong ete (Axit cacboxylic + Phenol + Amin + Chất trung tính), hãy thuộc lòng <b>cầu thang 3 nấc thuốc thử nước</b>: (1) <code>HCl loãng</code> rút riêng <b>Amin bazơ</b>; (2) <code>NaHCO₃</code> (<code>pK<sub>a1</sub> = 6.35</code>) rút riêng <b>Axit cacboxylic</b>; (3) <code>NaOH</code> (<code>pK<sub>a</sub>(H₂O) = 15.7</code>) rút riêng <b>Phenol</b>; cuối cùng cô bay hơi ete còn lại <b>Chất trung tính</b>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa chiết chọn lọc theo pKa:</b> Vì <code>pK<sub>a</sub>(C₆H₅COOH) = 4.20 &lt; 6.35 &lt; pK<sub>a</sub>(C₆H₅OH) = 10.0</code>, hằng số cân bằng của axit benzoic với <code>HCO₃⁻</code> là <code>10<sup>+2.15</sup> ≈ 141</code> (cộng thoát khí <code>CO₂</code> đạt <code>100%</code>), trong khi của phenol chỉ là <code>10<sup>−3.65</sup> ≈ 2.2 × 10⁻⁴</code>, nên lớp nước chỉ chứa <code>0.100 mol C₆H₅COONa</code> và kết tinh lại <code>12.2 × 0.950 = 11.59 g</code> axit benzoic.',
          extensionHtml: '<b>Bài toán mở rộng hoàn chỉnh quy trình 3 cấu tử từ Bài 4:</b> Giả sử dung dịch đietyl ete ban đầu ở Bài 4 ngoài <code>12.2 g</code> axit benzoic và <code>9.40 g</code> phenol còn hòa tan thêm <code>12.3 g</code> nitrobenzen (<code>C₆H₅NO₂, M = 123.0 g/mol</code>, chất lỏng trung tính không tan trong nước). Sau khi đã dùng <code>NaHCO₃</code> dư tách hết axit benzoic ở Bước 1, người ta lấy lớp ete còn lại chiết tiếp với <code>150 mL</code> dung dịch <code>NaOH 1.00 M</code>, tách riêng lớp nước thứ hai rồi sục khí <code>CO₂</code> dư vào lớp nước thứ hai đó! Hãy giải thích hiện tượng và tính khối lượng phenol tối đa tách ra cùng thể tích <code>HCl</code> (hoặc <code>CO₂</code> tối thiểu theo <code>mol</code>) đã phản ứng ở lớp nước thứ hai!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Giai đoạn chiết bằng 150 mL NaOH 1.00 M (0.150 mol NaOH):</b> Trong lớp ete còn <code>0.100 mol</code> phenol và <code>0.100 mol</code> nitrobenzen. Phenol phản ứng hoàn toàn với <code>NaOH</code> (<code>K = 10<sup>15.7 − 10.0</sup> = 5 × 10⁵</code>) tạo <code>0.100 mol C₆H₅ONa</code> tan vào lớp nước thứ hai kèm <code>0.050 mol NaOH</code> dư (nitrobenzen trung tính nằm lại hoàn toàn trong lớp ete!).</li><li><b>Sục khí CO₂ dư vào lớp nước thứ hai (tạo NaHCO₃ vì pK<sub>a1</sub> = 6.35 &lt; 10.0 &lt; pK<sub>a2</sub> = 10.33!):</b> Khí <code>CO₂</code> dư trước hết chuyển <code>0.050 mol NaOH</code> dư thành <code>0.050 mol NaHCO₃</code>, đồng thời đẩy toàn bộ phenol ra khỏi <code>0.100 mol C₆H₅ONa</code> theo phản ứng đặc trưng <code>C₆H₅ONa + CO₂ + H₂O ⟶ C₆H₅OH↓(vẩn đục tách lớp) + NaHCO₃</code>!</li></ul><div class="math-block">m(C₆H₅OH<sub>tối đa</sub>) = 0.100 × 94.0 = <b>9.40 g</b> &nbsp;;&nbsp; n(CO₂<sub>tối thiểu tạo hết NaHCO₃</sub>) = 0.050 + 0.100 = <b>0.150 mol</b></div><p><b>Kiểm chứng hóa học:</b> Toàn bộ <code>0.150 mol Na⁺</code> trong lớp nước thứ hai kết thúc ở đúng một muối duy nhất <code>0.150 mol NaHCO₃</code> (bảo toàn Natri và Cacbon: <code>n(CO₂) = n(NaOH ban đầu) = 0.150 mol</code>), khép kín vòng tròn tương tác tuyệt đẹp giữa hệ axit benzoic – cacbonic – phenol!</p>'
        }
      }
    }
  });

  /* ========================================================================
     BÁCH KHOA CÔNG THỨC & ĐỊNH LUẬT HÓA HỌC CẤP ĐỘ 4 — PART A (409)
     ======================================================================== */
  window.ENCYCLOPEDIA_LEVEL_4 = Object.assign(window.ENCYCLOPEDIA_LEVEL_4 || {}, {
    409: {
      name: 'Định Luật Nhiễu Xạ Tia X Bragg, Mạng Tinh Thể Ion (Sphalerit, Perovskite Goldschmidt) & Khuyết Tật Wüstite',
      formulaHtml: `
        <div class="math-block">nλ = 2d<sub>hkl</sub> sinθ &nbsp;;&nbsp; d<sub>hkl</sub> = ` + H.frac('a', '√(h²+k²+l²)') + ` &nbsp;;&nbsp; ρ = ` + H.frac('Z·M', 'N<sub>A</sub>·a³') + ` &nbsp;;&nbsp; t = ` + H.frac('r<sub>A</sub> + r<sub>O</sub>', '√2(r<sub>B</sub> + r<sub>O</sub>)') + `</div>
      `,
      symbolsHtml: `
        <code>d<sub>hkl</sub></code>: khoảng cách vuông góc giữa hai mặt mạng song song có chỉ số Miller <code>(hkl)</code> trong ô lập phương cạnh <code>a</code>; <code>θ</code>: góc trượt Bragg (nửa góc lệch tia nhiễu xạ <code>2θ</code>); <code>Z</code>: số đơn vị công thức thuộc riêng một ô mạng (<code>Z = 4</code> cho <code>NaCl</code> và sphalerit <code>ZnS</code>; <code>Z = 1</code> cho perovskite <code>ABO₃</code>); <code>t</code>: hệ số dung sai hình học Goldschmidt.
      `,
      operationHtml: `
        Chùm tia X có bước sóng cỡ trăm picomet giao thoa tăng cường trên các họ mặt phẳng nguyên tử khi hiệu quang lộ <code>2d<sub>hkl</sub> sinθ</code> bằng số nguyên lần bước sóng <code>nλ</code>, kết hợp quy tắc chọn lọc đối xứng tịnh tiến (như FCC chỉ cho phép <code>h, k, l</code> cùng chẵn hoặc cùng lẻ). Trong các mạng tinh thể ion phức tạp, độ bền khung mạng được quyết định bởi tỉ số bán kính phối trí (hốc tứ diện <code>d = a√3/4</code> ở sphalerit; tương thích hốc thập nhị diện – khung bát diện qua hệ số <code>t</code> ở perovskite), trong khi các oxit kim loại chuyển tiếp như wüstite <code>Fe<sub>1−δ</sub>O</code> tự ổn định nút khuyết cation bằng sự đồng hiện diện cặp hóa trị hỗn hợp <code>Fe²⁺/Fe³⁺</code> bảo toàn trung hòa điện.
      `,
      applicationsHtml: `
        Giải cấu trúc tinh thể vật liệu mới và protein bằng nhiễu xạ tia X đơn tinh thể / bột (XRD), chế tạo chất bán dẫn quang điện nhóm II–VI / III–V kiểu sphalerit (<code>ZnS, GaAs, CdTe</code>), thiết kế vật liệu pin mặt trời thế hệ mới và gốm áp điện – siêu dẫn cấu trúc perovskite.
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Nhiễu xạ mặt <code>(200)</code> lập phương: <code>d₂₀₀ = nλ ÷ (2 sinθ)</code> và bắt buộc nhớ <code>a = 2 × d₂₀₀</code> (đừng gán nhầm <code>a = d₂₀₀</code>!).',
        2: '<b>Bài 2:</b> Mạng sphalerit <code>ZnS</code> có <code>Z = 4</code> và tiếp xúc hốc tứ diện <code>d = (√3/4)a</code> (đổi <code>1 pm = 10⁻¹⁰ cm</code> trước khi lập phương <code>a³</code>).',
        3: '<b>Bài 3:</b> Oxit phi hợp thức <code>Fe<sub>1−δ</sub>O</code>: mỗi nút khuyết <code>Fe²⁺</code> sinh <code>2</code> ion <code>Fe³⁺</code> ⟹ <code>n(Fe³⁺) = 2δ</code> và <code>n(Fe²⁺)/n(Fe³⁺) = (1 − 3δ)/(2δ)</code>.',
        4: '<b>Bài 4:</b> Perovskite <code>ABO₃</code> (<code>A</code> lớn <code>CN = 12</code>, <code>B</code> nhỏ <code>CN = 6</code>): <code>t = (r<sub>A</sub> + r<sub>O</sub>) ÷ [√2(r<sub>B</sub> + r<sub>O</sub>)]</code> (miền bền <code>0.80–1.05</code>).'
      }
    }
  });

  /* ========================================================================
     SƯ PHẠM SÂU 6 TRỤC & MỞ RỘNG NGHIÊN CỨU CẤP ĐỘ 4 — PART A (409)
     ======================================================================== */
  window.DEEP_PEDAGOGY_LEVEL_4 = Object.assign(window.DEEP_PEDAGOGY_LEVEL_4 || {}, {
    409: {
      theoryConditionsHtml: 'Công thức khoảng cách liên mặt <code>d<sub>hkl</sub> = a ÷ √(h² + k² + l²)</code> <b>CHỈ đúng cho hệ tinh thể lập phương</b> (<code>a = b = c, α = β = γ = 90°</code>)! Nếu đề thi IChO chuyển sang hệ bốn phương (<i>tetragonal</i>, <code>a = b ≠ c</code>) thì phải dùng <code>1/d² = (h² + k²)/a² + l²/c²</code>, còn hệ lục giác đóng gói chặt (<i>HCP</i>, <code>γ = 120°</code>) phải dùng <code>1/d² = (4/3)(h² + hk + k²)/a² + l²/c²</code>!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Việc tinh chỉnh hệ số dung sai Goldschmidt <code>t ≈ 0.90–0.99</code> bằng cách phối trộn đa cation <code>(Cs⁺, FA⁺, MA⁺)Pb(I₁₋ₓBrₓ)₃</code> đã nâng hiệu suất chuyển đổi năng lượng của <b>pin mặt trời Perovskite halogenua</b> từ <code>3.8%</code> (năm 2009) vọt lên trên <code>26.7%</code> (và trên <code>34%</code> cho pin kép Perovskite/Silicon hiện nay) — tốc độ tăng trưởng nhanh nhất lịch sử khoa học vật liệu năng lượng!',
      problems: {
        1: {
          howToThinkHtml: 'Đọc đề XRD lập phương thấy chỉ số mặt <code>(hkl)</code> khác <code>(100)</code> là phải khoanh tròn ngay hệ số nhân <code>√(h² + k² + l²)</code>! Sau khi tính <code>d<sub>hkl</sub> = nλ ÷ (2 sinθ)</code>, nhân ngay <code>a = d<sub>hkl</sub> × √(h² + k² + l²)</code> và kiểm tra xem trục hoành đề cho là <code>θ</code> hay <code>2θ</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa nhiễu xạ Bragg mạng FCC:</b> Họ mặt <code>(200)</code> của <code>NaCl</code> có <code>h, k, l</code> cùng chẵn nên thỏa mãn điều kiện giao thoa tăng cường mạng FCC; từ <code>λ = 141.0 pm, n = 1, sin θ = 0.2500</code> tìm được <code>d₂₀₀ = 282.0 pm</code> và nhân <code>√(2² + 0 + 0) = 2</code> cho hằng số mạng thực tế <code>a = 564.0 pm</code>.',
          extensionHtml: '<b>Bài toán mở rộng phổ bột đa vạch và bậc cực đại từ Bài 1:</b> Vẫn chiếu chùm tia X đơn sắc <code>λ = 141.0 pm</code> vào tinh thể lập phương <code>NaCl</code> có <code>a = 564.0 pm</code> ở Bài 1: (a) Hãy tính giá trị <code>sin θ</code> của cực đại nhiễu xạ bậc nhất (<code>n = 1</code>) trên hai họ mặt được phép kế tiếp của mạng FCC là <code>(111)</code> và <code>(220)</code>; (b) Trên họ mặt <code>(200)</code>, người ta có thể quan sát được tối đa tới bậc nhiễu xạ thứ mấy (<code>n<sub>max</sub></code>)?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>(a) Tính sin θ bậc nhất (n = 1) cho mặt (111) (ba chỉ số cùng lẻ) và mặt (220) (ba chỉ số cùng chẵn):</b> Áp dụng công thức gộp <code>sin θ<sub>hkl</sub> = [λ ÷ (2a)] · √(h² + k² + l²)</code> với tỉ số cơ sở <code>λ ÷ (2a) = 141.0 ÷ (2 × 564.0) = 1 ÷ 8 = 0.1250</code>! Thay <code>√(1²+1²+1²) = √3</code> và <code>√(2²+2²+0²) = √8 = 2√2</code>.</li><li><b>(b) Tìm bậc nhiễu xạ cực đại n<sub>max</sub> trên họ mặt (200) (d₂₀₀ = 282.0 pm):</b> Điều kiện hình học lượng giác <code>sin θ<sub>n</sub> = (n · λ) ÷ (2d₂₀₀) = 0.2500 · n ≤ 1</code>.</li></ul><div class="math-block">sin θ<sub>111</sub> = ' + H.frac('√3', '8') + ' ≈ <b>0.2165</b> &nbsp;;&nbsp; sin θ<sub>220</sub> = ' + H.frac('√2', '4') + ' ≈ <b>0.3536</b> &nbsp;;&nbsp; 0.2500 · n ≤ 1 ⟹ <b>n<sub>max</sub> = 4</b></div><p><b>Kiểm chứng hóa học – vật lý:</b> Lưu ý đặc trưng cấu trúc <code>NaCl</code>: trên mặt <code>(111)</code> các lớp toàn <code>Na⁺</code> và lớp toàn <code>Cl⁻</code> xếp xen kẽ lệch pha <code>π</code> nên cường độ đỉnh <code>(111)</code> tỉ lệ với <code>(f<sub>Cl⁻</sub> − f<sub>Na⁺</sub>)²</code> (vạch yếu), trong khi mặt <code>(200)</code> và <code>(220)</code> chứa đồng thời cả hai ion nên cường độ tỉ lệ với <code>(f<sub>Cl⁻</sub> + f<sub>Na⁺</sub>)²</code> (vạch rất mạnh)!</p>'
        },
        2: {
          howToThinkHtml: 'Khi gặp mạng tinh thể lập phương hợp chất nhị nguyên <code>MX</code>, hãy phân biệt ngay 3 hệ số đường chéo chuẩn: <b>Kiểu <code>NaCl</code> (CN = 6:6, Z = 4)</b> có <code>d = a/2</code>; <b>Kiểu <code>CsCl</code> (CN = 8:8, Z = 1)</b> có <code>d = (√3/2)a</code>; và <b>Kiểu Sphalerit <code>ZnS</code> (CN = 4:4, Z = 4)</b> có <code>d = (√3/4)a</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa hình học hốc tứ diện sphalerit:</b> Ion <code>Zn²⁺</code> chiếm <code>4</code> trong <code>8</code> tâm góc phần tám của khung FCC <code>S²⁻</code> cho <code>Z = 4</code> và <code>a = 4d/√3 = 540.40 pm = 5.4040 × 10⁻⁸ cm</code>; thay vào <code>ρ = ZM ÷ (N<sub>A</sub>a³)</code> thu được <code>ρ = 4.10 g/cm³</code>.',
          extensionHtml: '<b>Bài toán mở rộng độ đặc khít &amp; quy tắc tỉ số bán kính Pauling từ Bài 2:</b> Trong tinh thể sphalerit <code>ZnS</code> ở Bài 2 (<code>a = 540.40 pm, d = 234.0 pm, Z = 4</code>), biết bán kính ion phối trí tứ diện lần lượt là <code>r(Zn²⁺) = 60.0 pm</code> và <code>r(S²⁻) = 174.0 pm</code> (<code>r<sub>+</sub> + r<sub>−</sub> = 234.0 pm</code>). Hãy kiểm tra quy tắc tỉ số bán kính Pauling <code>r<sub>+</sub> ÷ r<sub>−</sub></code> cho phối trí tứ diện và tính <b>độ đặc khít không gian (hệ số lấp đầy <code>APF</code>, theo <code>%</code>)</b> của các quả cầu ion trong ô mạng sphalerit!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Kiểm chứng quy tắc Pauling cho số phối trí 4 (tứ diện đều):</b> Tỉ số bán kính cation/anion là <code>r(Zn²⁺) ÷ r(S²⁻) = 60.0 ÷ 174.0 = 0.3448</code>, nằm gọn hoàn hảo bên trong cửa sổ bền tứ diện lý thuyết <code>[√(3/2) − 1 ; √2 − 1) = [0.225 ; 0.414)</code>!</li><li><b>Tính tổng thể tích của 4 quả cầu Zn²⁺ và 4 quả cầu S²⁻ chia cho thể tích ô mạng V<sub>ô</sub> = 540.40³ = 1.57814 × 10⁸ pm³:</b> Ta có <code>V<sub>ion</sub> = 4 × (4π/3) × (60.0³ + 174.0³) = (16π/3) × (2.160 × 10⁵ + 5.26802 × 10⁶) = 9.1886 × 10⁷ pm³</code>.</li></ul><div class="math-block">APF(ZnS) = ' + H.frac('V<sub>ion</sub>', 'a³') + ' × 100% = ' + H.frac('9.1886 × 10⁷ pm³', '1.57814 × 10⁸ pm³') + ' × 100% = <b>58.22%</b></div><p><b>Kiểm chứng hóa học:</b> Thật thú vị khi so sánh với tinh thể kim cương thuần đồng hạch (cũng có cùng cấu trúc tứ diện <code>Z = 8</code> quả cầu bằng nhau nhưng độ đặc khít chỉ đạt <code>π√3/16 = 34.01%</code>): sự chênh lệch kích thước <code>S²⁻</code> lớn – <code>Zn²⁺</code> nhỏ giúp sphalerit lấp đầy không gian hiệu quả hơn rất nhiều (<code>58.22%</code>)!</p>'
        },
        3: {
          howToThinkHtml: 'Đối với mọi tinh thể phi hợp thức thiếu cation dạng <code>M<sub>1−δ</sub>O</code> (<code>Fe<sub>0.95</sub>O, Ni<sub>0.97</sub>O, Co<sub>0.92</sub>O</code>) chứa cặp <code>M²⁺ / M³⁺</code>, bạn có hai đường kiểm chứng chéo trong 5 giây: giải hệ <code>{x + y = 1 − δ ; 2x + 3y = 2}</code> hoặc nhẩm trực tiếp từ khuyết tật <b><code>n(M³⁺) = 2δ</code></b> và <b><code>n(M²⁺) = 1 − 3δ</code></b>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa trung hòa điện tích mạng khuyết tật:</b> Trên phân mạng <code>1.00 mol O²⁻</code> không khuyết tật (<code>−2.00 mol</code> điện tích), độ thiếu hụt <code>δ = 0.05 mol</code> nút mạng sắt buộc <code>y = 2δ = 0.10 mol</code> tồn tại ở dạng <code>Fe³⁺</code> và <code>x = 0.95 − 0.10 = 0.85 mol</code> ở dạng <code>Fe²⁺</code>, cho tỉ số chính xác <code>x ÷ y = 8.5</code>.',
          extensionHtml: '<b>Bài toán mở rộng kết nối Hóa chất rắn với Oxi hóa – Khử từ Bài 3:</b> Hòa tan hoàn toàn <code>6.920 g</code> mẫu tinh thể wüstite <code>Fe<sub>0.95</sub>O</code> ở Bài 3 (lấy <code>Fe = 56.0, O = 16.0</code>) trong dung dịch <code>HNO₃</code> đặc, nóng lấy dư, thu được muối sắt(III) nitrat và sản phẩm khử duy nhất của <code>N⁺⁵</code> là khí <code>NO₂</code> thoát ra. Hãy tính chính xác số mol khí <code>NO₂</code> thu được bằng hai cách độc lập!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Tính số mol đơn vị công thức Fe<sub>0.95</sub>O:</b> Khối lượng mol một đơn vị công thức <code>Fe<sub>0.95</sub>O</code> là <code>M = 0.95 × 56.0 + 16.0 = 53.20 + 16.00 = 69.20 g/mol</code> ⟹ số mol mẫu tinh thể đem hòa tan là <code>n = 6.920 ÷ 69.20 = 0.100 mol</code>.</li><li><b>Cách A (Từ thành phần ion Fe²⁺/Fe³⁺ của Bài 3):</b> Trong <code>0.100 mol Fe<sub>0.95</sub>O</code> có <code>0.085 mol Fe²⁺</code> và <code>0.010 mol Fe³⁺</code>; chỉ có <code>Fe²⁺</code> nhường thêm <code>1e</code> lên <code>Fe³⁺</code> nên <code>n(NO₂) = n(Fe²⁺) = 0.085 mol</code>! <b>Cách B (Quy đổi nguyên tử {0.095 mol Fe, 0.100 mol O}):</b> Bảo toàn electron toàn cục <code>3n(Fe) = 2n(O) + 1n(NO₂)</code>:</li></ul><div class="math-block">n(NO₂) = 3 × 0.095 − 2 × 0.100 = 0.285 − 0.200 = <b>0.085 mol</b></div><p><b>Kiểm chứng hóa học:</b> Sự trùng khớp tuyệt đối <code>0.085 mol NO₂</code> giữa góc nhìn cấu trúc ion khuyết tật chất rắn và góc nhìn bảo toàn electron quy đổi nguyên tử chứng minh tính thống nhất xuyên suốt của các định luật bảo toàn hóa học!</p>'
        },
        4: {
          howToThinkHtml: 'Để không bao giờ viết nhầm công thức Goldschmidt của Perovskite <code>ABO₃</code>, hãy vẽ nhanh một mặt vuông của ô mạng: <b>cạnh vuông</b> nối <code>B–O–B</code> (nửa cạnh là <code>r<sub>B</sub> + r<sub>O</sub></code>), còn <b>đường chéo mặt</b> dài gấp <code>√2</code> lần cạnh nối <code>A–O–A</code> (nửa đường chéo mặt là <code>r<sub>A</sub> + r<sub>O</sub></code>) ⟹ chia hai vế cho nhau ra ngay <code>t = (r<sub>A</sub> + r<sub>O</sub>) ÷ [√2(r<sub>B</sub> + r<sub>O</sub>)]</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa hình học phối trí Shannon:</b> Phải dùng đúng bán kính ion ứng với số phối trí thực tế trong mạng perovskite (<code>Ca²⁺</code> ở <code>CN = 12</code> là <code>134.0 pm</code> chứ không phải bán kính <code>100 pm</code> của <code>CN = 6</code>!), cho <code>t = 274.0 ÷ (200.5√2) = 0.9663</code>, giải thích chính xác sự nghiêng nhẹ bát diện <code>[TiO₆]</code> về hệ trực thoi của khoáng <code>CaTiO₃</code>.',
          extensionHtml: '<b>Bài toán mở rộng thiết kế vật liệu sắt điện BaTiO₃ từ Bài 4:</b> Nếu thay toàn bộ cation <code>Ca²⁺ (134.0 pm)</code> trong <code>CaTiO₃</code> ở Bài 4 bằng cation bari lớn hơn là <code>Ba²⁺</code> (có bán kính ở số phối trí <code>CN = 12</code> là <code>r(Ba²⁺) = 161.0 pm</code>, giữ nguyên <code>r(Ti⁴⁺) = 60.5 pm</code> và <code>r(O²⁻) = 140.0 pm</code>) để tổng hợp gốm <b>bari titanat <code>BaTiO₃</code></b>, hãy tính hệ số dung sai Goldschmidt mới <code>t(BaTiO₃)</code> (làm tròn 3 chữ số thập phân) và giải thích vì sao <code>BaTiO₃</code> lại có tính chất sắt điện – áp điện (<i>ferroelectric / piezoelectric</i>) mạnh mẽ!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Tính hệ số dung sai Goldschmidt t cho tinh thể BaTiO₃:</b> Với <code>A = Ba²⁺ (r<sub>A</sub> = 161.0 pm)</code>, tử số mới là <code>r<sub>A</sub> + r<sub>O</sub> = 161.0 + 140.0 = 301.0 pm</code>, trong khi mẫu số của khung bát diện <code>[TiO₆]</code> giữ nguyên <code>√2 × (60.5 + 140.0) = 283.5498 pm</code>.</li><li><b>Giải thích nguồn gốc vật lý của tính sắt điện khi t &gt; 1.00:</b></li></ul><div class="math-block">t(BaTiO₃) = ' + H.frac('161.0 + 140.0', '√2 × (60.5 + 140.0)') + ' = ' + H.frac('301.0', '283.5498') + ' = 1.0615 ≈ <b>1.062 (&gt; 1.00!)</b></div><p><b>Kiểm chứng hóa học – vật liệu:</b> Ngược hẳn với <code>CaTiO₃ (t = 0.966 &lt; 1)</code>, ở <code>BaTiO₃</code> ion <code>Ba²⁺</code> rất lớn nong rộng lồng ô mạng (<code>a<sub>A</sub> = 425.7 pm &gt; a<sub>B</sub> = 401.0 pm</code>) làm khoang bát diện <code>[TiO₆]</code> trở nên quá rộng đối với ion nhỏ <code>Ti⁴⁺</code>! Dưới nhiệt độ Curie (<code>120 °C</code>), ion <code>Ti⁴⁺</code> tự phát dịch chuyển lệch khỏi tâm đối xứng về phía một đỉnh <code>O²⁻</code> tạo <b>mômen lưỡng cực điện vĩnh cửu</b> (tính sắt điện ứng dụng trong tụ gốm đa lớp MLCC và đầu dò siêu âm y khoa)!</p>'
        }
      }
    }
  });
})();
