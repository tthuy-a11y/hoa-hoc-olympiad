/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO — CẤP ĐỘ 4 (LỚP 11–12 VChO, MENDELEEV IMChO & IChO)
   6 Chuyên đề (401..406) × 4 Bài thực chiến = 24 Bài toán hoàn chỉnh
   Nguồn chuẩn: HSG Quốc gia VChO • Mendeleev IMChO • IChO Preparatory & Competition
   ========================================================================== */

(function () {
  const frac = (n, d) => `<span class="m-frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;
  const rxn = (cond) => `<span class="chem-arrow">${cond ? `<span class="cond">${cond}</span>` : ''}<span class="arr">⟶</span></span>`;
  const eqRxn = (cond) => `<span class="chem-arrow">${cond ? `<span class="cond">${cond}</span>` : ''}<span class="arr">⇌</span></span>`;

  window.COMPILED_LEVEL_4 = [
    /* ======================================================================
       401: THUYẾT TRƯỜNG TINH THỂ PHỨC CHẤT (Δo, TỪ TÍNH) & ĐỘNG HỌC PHÓNG XẠ
       ====================================================================== */
    {
      id: 401,
      grade: 4,
      domain: 'atom',
      curriculumRank: 1,
      traditions: ['ru_eu', 'intl'],
      topic: 'Dạng 1: Thuyết Trường Tinh Thể Phức Chất Bát Diện (Δo, CFSE, Từ Tính) & Động Học Phóng Xạ',
      shortTitle: 'Thuyết Trường Tinh Thể Phức Chất (Δo, Từ Tính) & Động Học Phóng Xạ',
      title: 'Năng Lượng Tách Trường Tinh Thể Bát Diện Δo Từ Cực Đại Hấp Thụ UV–Vis Của [Ti(H₂O)₆]³⁺',
      exam: 'IChO Preparatory & Đề HSG Quốc Gia VChO',
      stars: 5,
      vizId: 'chem_401_complex',
      vizTitle: 'Giản Đồ Tách Mức Obitan 3d Bát Diện (t₂g / eg), Cạnh Tranh Spin Cao – Thấp & Quang Phổ Hấp Thụ',
      vizGuideHtml: 'Kéo thanh trượt độ mạnh phối tử (dãy quang hóa) hoặc bước sóng kích thích <code>λ</code> để quan sát khoảng tách <code>Δo</code>, sự đảo cấu hình spin và màu sắc bổ phụ của dung dịch phức.',
      answerUnit: 'kJ/mol',
      answerTolerance: { value: 240.4, relTol: 0.005, absTol: 0.5 },
      answerPlaceholder: 'Nhập năng lượng tách Δo theo kJ/mol (VD: 240.4)...',
      acceptedAnswers: ['240.4', '240,4'],
      statementHtml: `
        <p>Ion titan(III) trong nước tồn tại dưới dạng phức chất bát diện <code>[Ti(H₂O)₆]³⁺</code> (với <code>Ti</code> có số hiệu nguyên tử <code>Z = 22</code>) mang màu tím đỏ đặc trưng. Trên phổ hấp thụ điện tử UV–Vis, dung dịch <code>[Ti(H₂O)₆]³⁺</code> cho một đỉnh hấp thụ d–d cực đại tại bước sóng <code>λ<sub>max</sub> = 498 nm</code> (<code>1 nm = 10⁻⁹ m</code>), ứng với sự nhảy của electron duy nhất trên phân lớp <code>3d</code> từ mức năng lượng thấp <code>t₂g</code> lên mức năng lượng cao <code>e<sub>g</sub></code>. Cho hằng số Planck <code>h = 6.626 × 10⁻³⁴ J·s</code>, tốc độ ánh sáng trong chân không <code>c = 3.00 × 10⁸ m/s</code> và hằng số Avogadro <code>Nₐ = 6.022 × 10²³ mol⁻¹</code>.</p>
        <p>Tính năng lượng tách trường tinh thể bát diện <code>Δ<sub>o</sub></code> của phức <code>[Ti(H₂O)₆]³⁺</code> (theo đơn vị <code>kJ/mol</code>, làm tròn đến 1 chữ số thập phân).</p>
      `,
      hints: [
        'Viết cấu hình electron của nguyên tử <code>Ti (Z = 22)</code>: <code>[Ar] 3d² 4s²</code> ⇒ Khi mất 3 electron tạo <code>Ti³⁺</code> (nhớ mất <code>4s²</code> trước rồi mất 1 electron <code>3d</code>!), ion <code>Ti³⁺</code> có cấu hình đơn giản nhất <code>3d¹</code> (<code>t₂g¹ e<sub>g⁰</sub></code>).',
        'Năng lượng của 1 photon gây chuyển mức <code>t₂g → e<sub>g</sub></code> là <code>ε = h · c ÷ λ<sub>max</sub></code>. Đừng quên nhân với hằng số Avogadro <code>Nₐ</code> để chuyển từ năng lượng của 1 ion sang năng lượng của <b>1 mol</b> phức chất!',
        'Đổi <code>498 nm = 498 × 10⁻⁹ m</code> để tính ra <code>J/mol</code> rồi chia cho <code>1000</code> để ra <code>kJ/mol</code>.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Trong ion tự do <code>Ti³⁺</code>, cả 5 obitan <code>3d</code> suy biến cùng một mức năng lượng. Khi 6 phân tử <code>H₂O</code> tiến vào dọc theo 3 trục tọa độ <code>±x, ±y, ±z</code> tạo bát diện đều, hai obitan có thùy hướng thẳng vào phối tử (<code>d<sub>z²</sub></code> và <code>d<sub>x²</sub>−y²</code>, nhóm <code>e<sub>g</sub></code>) bị đẩy bật lên mức <code>+0.6 Δ<sub>o</sub></code>, còn ba obitan xen kẽ giữa các trục (<code>d<sub>xy</sub>, d<sub>yz</sub>, d<sub>zx</sub></code>, nhóm <code>t₂g</code>) được hạ xuống mức <code>−0.4 Δ<sub>o</sub></code>. Dung dịch hấp thụ ánh sáng lục–lam ở <code>498 nm</code> nên mắt người nhìn thấy màu bổ phụ là <b>tím đỏ</b>!</p>
      `,
      solutions: [
        {
          tab: 'Cách 1: Định luật Planck – Einstein ★',
          title: 'Phương pháp chuẩn quy năng lượng photon sang 1 mol phức chất',
          bodyHtml: `
            <p><b>Bước 1 (Xác nhận cấu hình d¹ của ion trung tâm Ti³⁺):</b> Nguyên tử <code>Ti (Z = 22)</code> có cấu hình <code>[Ar] 3d² 4s²</code> ⇒ <code>Ti³⁺</code> có cấu hình <code>[Ar] 3d¹</code>, ở trạng thái cơ bản trong trường bát diện là <code>t₂g¹ e<sub>g⁰</sub></code>. Quá trình kích thích <code>t₂g¹ e<sub>g⁰</sub> → t₂g⁰ e<sub>g¹</sub></code> hấp thụ năng lượng đúng bằng <code>Δ<sub>o</sub></code>.</p>
            <p><b>Bước 2 (Tính năng lượng tách Δo cho 1 mol ion phức với λ = 498 × 10⁻⁹ m):</b></p>
            <div class="math-block"><code>Δ<sub>o</sub></code> = ${frac('Nₐ · h · c', 'λ<sub>max</sub>')} = ${frac('6.022 × 10²³ × 6.626 × 10⁻³⁴ × 3.00 × 10⁸', '498 × 10⁻⁹')} ≈ 240372 J/mol</div>
            <p><b>Bước 3 (Đổi sang đơn vị kJ/mol):</b></p>
            <div class="math-block"><code>Δ<sub>o</sub></code> = 240.372 kJ/mol ≈ <b>240.4 kJ/mol</b></div>
          `
        },
        {
          tab: 'Cách 2: Qua số sóng phổ học cm⁻¹',
          title: 'Quy chuẩn đơn vị quang phổ học của thuyết trường tinh thể',
          bodyHtml: `
            <p><b>Bước 1 (Đổi bước sóng 498 nm sang số sóng ν̃ theo cm⁻¹):</b> Vì <code>1 cm = 10⁷ nm</code>:</p>
            <div class="math-block"><code>ν̃</code> = ${frac('1', 'λ')} = ${frac('10⁷ nm/cm', '498 nm')} = 20080.3 cm⁻¹</div>
            <p><b>Bước 2 (Nhân với hệ số quy đổi quang phổ Nₐ·h·c):</b> Với <code>1 cm⁻¹ ↔ 11.9705 × 10⁻³ kJ/mol</code> (tức <code>1 kJ/mol ≈ 83.54 cm⁻¹</code> theo bộ hằng số đề cho):</p>
            <div class="math-block"><code>Δ<sub>o</sub></code> = 20080.3 × 0.0119705 = <b>240.4 kJ/mol</b></div>
          `
        },
        {
          tab: 'Cách 3: Hằng số tích gộp 119627 / λ(nm)',
          title: 'Công thức kiểm tra nhẩm nhanh trong phòng thi Olympiad',
          bodyHtml: `
            <p><b>Bước 1 (Hằng số photon mol phổ quát):</b> Tích số <code>Nₐ · h · c = 0.119705 J·m/mol = 1.19705 × 10⁵ kJ·nm/mol</code> là hằng số bất biến cho mọi bài toán quang hóa học!</p>
            <p><b>Bước 2 (Chia trực tiếp cho bước sóng tính bằng nanomet):</b> <code>Δ<sub>o</sub> (kJ/mol) = 119705.3 ÷ 498 = <b>240.4 kJ/mol</b></code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Năng lượng tách trường tinh thể bát diện của <code>[Ti(H₂O)₆]³⁺</code> là <code>Δ<sub>o</sub> = 240.4 kJ/mol</code>.',
      answerCalcHtml: '<code>Δ<sub>o</sub> = (6.022×10²³ × 6.626×10⁻³⁴ × 3.00×10⁸) ÷ (498×10⁻⁹ × 1000) = 240.4 kJ/mol</code>.',
      answerVerifyHtml: 'Phổ UV–Vis khả kiến trải từ <code>400 nm (≈ 300 kJ/mol)</code> đến <code>700 nm (≈ 171 kJ/mol)</code>; giá trị <code>240.4 kJ/mol</code> tại <code>498 nm</code> nằm chính giữa vùng nhìn thấy!',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <p><b>1. Quên nhân hằng số Avogadro Nₐ:</b> Chỉ tính <code>h·c / λ = 3.99 × 10⁻¹⁹ J</code> (năng lượng của <i>1 tiểu phân</i>) mà quên nhân <code>Nₐ</code> để ra năng lượng trên <i>1 mol</i>.</p>
        <p><b>2. Bứt nhầm electron 3d trước 4s khi viết cấu hình ion kim loại chuyển tiếp:</b> Khi tạo cation <code>Mⁿ⁺</code>, các electron ở lớp ngoài cùng <code>4s</code> luôn bị mất <b>trước</b> electron <code>3d</code>!</p>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Trong thực tế, đỉnh hấp thụ của <code>[Ti(H₂O)₆]³⁺</code> hơi bất đối xứng (có vai phụ) do <b>hiệu ứng Jahn–Teller</b> làm biến dạng nhẹ hình bát diện khi mức suy biến chứa electron không đối xứng!</p>
      `,

      exam2: {
        title: 'Độ Giảm Mô-men Từ Spin Khi Thay Phối Tử Trường Yếu H₂O Bằng Trường Mạnh CN⁻ Ở Phức Fe(II)',
        exam: 'Mendeleev IMChO & Đề VChO Ngày 1',
        twistSummary: 'Khảo sát bước chuyển pha từ thuận từ mạnh (spin cao, t₂g⁴ eg²) sang nghịch từ hoàn toàn (spin thấp, t₂g⁶ eg⁰) của ion 3d⁶ dưới tác dụng của dãy quang hóa.',
        answerUnit: 'μB',
        answerTolerance: { value: 4.90, relTol: 0.006, absTol: 0.02 },
        answerPlaceholder: 'Nhập độ giảm mô-men từ Δμs (VD: 4.90)...',
        acceptedAnswers: ['4.9', '4.90', '4,9', '4,90'],
        statementHtml: `
          <p>Ion sắt(II) <code>Fe²⁺</code> (với <code>Fe</code> có số hiệu nguyên tử <code>Z = 26</code>) tạo phức bát diện màu lục nhạt <code>[Fe(H₂O)₆]²⁺</code> với phối tử trường yếu <code>H₂O</code> (thỏa mãn <code>Δ<sub>o</sub> &lt; P</code>, cấu hình spin cao) và tạo phức bát diện màu vàng nhạt <code>[Fe(CN)₆]⁴⁻</code> với phối tử trường mạnh <code>CN⁻</code> (thỏa mãn <code>Δ<sub>o</sub> &gt; P</code>, cấu hình spin thấp), trong đó <code>P</code> là năng lượng ghép đôi electron. Mô-men từ chỉ tính theo spin của phức chất được xác định bởi công thức <code>μ<sub>s</sub> = √[n(n + 2)]</code> (đơn vị Magneton Bohr, <code>μ<sub>B</sub></code>), với <code>n</code> là số electron độc thân trên ion trung tâm.</p>
          <p>Tính độ giảm mô-men từ spin <code>Δμ<sub>s</sub> = μ<sub>s</sub>([Fe(H₂O)₆]²⁺) − μ<sub>s</sub>([Fe(CN)₆]⁴⁻)</code> khi chuyển hoàn toàn phức aquơ sang phức xianua (theo đơn vị <code>μ<sub>B</sub></code>, làm tròn đến 2 chữ số thập phân).</p>
        `,
        hints: [
          'Viết cấu hình của <code>Fe (Z = 26)</code>: <code>[Ar] 3d⁶ 4s²</code> ⇒ Ion <code>Fe²⁺</code> mất 2 electron <code>4s</code> còn cấu hình <code>[Ar] 3d⁶</code>!',
          'Xếp 6 electron vào 3 obitan dưới <code>t₂g</code> và 2 obitan trên <code>e<sub>g</sub></code>: khi trường yếu (<code>Δ<sub>o</sub> &lt; P</code>), electron ưu tiên điền độc thân khắp cả 5 obitan theo quy tắc Hund trước khi ghép đôi (<code>t₂g⁴ e<sub>g²</sub></code>) ⇒ đếm số electron độc thân <code>n₁</code>!',
          'Khi trường mạnh (<code>Δ<sub>o</sub> &gt; P</code>), cả 6 electron dồn hết vào lấp đầy 3 obitan tầng dưới (<code>t₂g⁶ e<sub>g⁰</sub></code>) ⇒ đếm số electron độc thân <code>n₂</code> rồi tính hiệu <code>√[n₁(n₁+2)] − √[n₂(n₂+2)]</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Sự đối đầu giữa <code>Δ<sub>o</sub></code> (chi phí leo lên tầng trên <code>e<sub>g</sub></code>) và <code>P</code> (chi phí lực đẩy Coulomb khi nhét chung 2 electron vào cùng 1 căn phòng <code>t₂g</code>) chỉ xảy ra ở các cấu hình <code>d⁴, d⁵, d⁶, d⁷</code> bát diện! Riêng cấu hình <code>d⁶</code> (như <code>Fe²⁺, Co³⁺</code>) tạo ra sự tương phản kịch tính nhất: từ <code>4</code> electron độc thân rớt thẳng về <code>0</code> electron độc thân (nghịch từ)!</p>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Xác định số electron độc thân của [Fe(H₂O)₆]²⁺ trường yếu — spin cao):</b> Ion <code>Fe²⁺</code> (<code>3d⁶</code>) với <code>Δ<sub>o</sub> &lt; P</code> phân bố 5 electron đầu tiên vào 5 obitan và electron thứ 6 ghép đôi ở <code>t₂g</code>, cho cấu hình <code>t₂g⁴ e<sub>g²</sub></code> có <code>n₁ = 4</code> electron độc thân:</p>
          <div class="math-block"><code>μ<sub>s1</sub></code> = √(4 × (4 + 2)) = √24 ≈ 4.89898 μ<sub>B</sub></div>
          <p><b>Bước 2 (Xác định số electron độc thân của [Fe(CN)₆]⁴⁻ trường mạnh — spin thấp):</b> Với phối tử trường mạnh <code>CN⁻</code> (nhận liên kết ngược <code>π*</code> làm mở rộng mạnh <code>Δ<sub>o</sub> &gt; P</code>), cả 6 electron ghép thành 3 cặp trong 3 obitan <code>t₂g</code>, cho cấu hình <code>t₂g⁶ e<sub>g⁰</sub></code> có <code>n₂ = 0</code> electron độc thân (nghịch từ, <code>μ<sub>s2</sub> = 0 μ<sub>B</sub></code>).</p>
          <p><b>Bước 3 (Tính độ giảm mô-men từ spin Δμs):</b></p>
          <div class="math-block"><code>Δμ<sub>s</sub></code> = 4.89898 − 0 ≈ <b>4.90 μ<sub>B</sub></b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tính qua tổng spin S = n/2):</b> Công thức tương đương theo số lượng tử spin tổng <code>S</code> là <code>μ<sub>s</sub> = 2√[S(S + 1)] μ<sub>B</sub></code>. Với spin cao <code>S₁ = 4/2 = 2 ⇒ μ<sub>s1</sub> = 2√(2 × 3) = 2√6 = √24 ≈ 4.90 μ<sub>B</sub></code>; với spin thấp <code>S₂ = 0 ⇒ μ<sub>s2</sub> = 0 ⇒ Δμ<sub>s</sub> = <b>4.90 μ<sub>B</sub></b></code>.</p>
        `,
        finalAnswerHtml: 'Độ giảm mô-men từ spin là <code>Δμ<sub>s</sub> = 4.90 μ<sub>B</sub></code> (phức chuyển từ thuận từ sang nghịch từ).',
        answerCalcHtml: '<code>n₁ = 4 ⇒ μ<sub>s1</sub> = √24 = 4.90 μ<sub>B</sub></code>; <code>n₂ = 0 ⇒ μ<sub>s2</sub> = 0 ⇒ Δμ<sub>s</sub> = 4.90 μ<sub>B</sub></code>.',
        answerVerifyHtml: 'Trong máu người, phân tử Hemoglobin chứa nhân Heme <code>Fe²⁺</code> cũng thực hiện đúng phép chuyển đổi kỳ diệu này: Deoxy-Hb không gắn <code>O₂</code> ở trạng thái <b>spin cao thuận từ</b> (<code>n = 4</code>), nhưng ngay khi gắn <code>O₂</code> thành Oxy-Hb thì chuyển sang <b>spin thấp nghịch từ</b> (<code>n = 0</code>) — nguyên lý cốt lõi của chụp cộng hưởng từ chức năng não bộ <b>fMRI</b>!',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Nhầm Fe²⁺ (3d⁶) với Fe³⁺ (3d⁵)!</div>
          <p>Nếu đọc nhầm thành phức <code>[Fe(CN)₆]³⁻</code> (muối sắt III, <code>3d⁵</code>), cấu hình spin thấp <code>t₂g⁵ e<sub>g⁰</sub></code> vẫn còn <b>1 electron độc thân</b> (<code>μ<sub>s</sub> = √3 = 1.73 μ<sub>B</sub></code>)! Luôn kiểm tra điện tích tổng <code>4−</code> của <code>[Fe(CN)₆]⁴⁻</code>: <code>x + 6(−1) = −4 ⇒ x = +2</code> (<code>3d⁶</code>).</p>
        `
      },

      exam3: {
        title: 'Định Tuổi Địa Chất Khoáng Vật Zircon Bằng Đồng Hồ Phóng Xạ Urani – Chì (²³⁸U → ²⁰⁶Pb)',
        exam: 'IChO Competition & USNCO National',
        twistSummary: 'Vận dụng động học phân rã hạt nhân bậc nhất với hệ thức bảo toàn tổng số hạt mẹ ban đầu N₀ = N(U hiện tại) + N(Pb sinh ra).',
        answerUnit: 'tỷ năm',
        answerTolerance: { value: 1.94, relTol: 0.008, absTol: 0.02 },
        answerPlaceholder: 'Nhập tuổi mẫu Zircon theo tỷ năm (VD: 1.94)...',
        acceptedAnswers: ['1.94', '1,94'],
        statementHtml: `
          <p>Tinh thể khoáng vật Zircon (<code>ZrSiO₄</code>) khi mới kết tinh từ mắc-ma nóng chảy có đặc tính hóa tinh thể rất đặc biệt: mạng lưới của nó chấp nhận ion <code>U⁴⁺</code> thay thế vị trí <code>Zr⁴⁺</code> nhưng hoàn toàn đẩy loại ion chì <code>Pb²⁺</code> ra ngoài (tức tại thời điểm hình thành <code>t = 0</code>, mẫu hoàn toàn không chứa chì). Theo thời gian địa chất, đồng vị <code>²³⁸U</code> phân rã phóng xạ qua một chuỗi hạt nhân trung gian sống rất ngắn để dừng lại ở đồng vị bền <code>²⁰⁶Pb</code> theo quy luật động học bậc nhất với chu kỳ bán rã quyết định tốc độ <code>t₁/₂ = 4.47 × 10⁹ năm</code> (<code>4.47 tỷ năm</code>). Phân tích khối phổ ICP-MS một mẫu Zircon cổ đại cho thấy tỉ số số mol nguyên tử hiện tại trong tinh thể là <code>n(²⁰⁶Pb) ÷ n(²³⁸U) = 0.350</code>.</p>
          <p>Tính tuổi <code>t</code> của mẫu khoáng vật Zircon đó (theo đơn vị <code>tỷ năm</code>, làm tròn đến 2 chữ số thập phân).</p>
        `,
        hints: [
          'Đừng lấy <code>N<sub>t</sub> / N₀ = 0.350</code>! Mỗi hạt nhân <code>²⁰⁶Pb</code> đang có mặt hôm nay chính là di tích của <b>1 hạt nhân <code>²³⁸U</code> đã bị phân rã</b> trong quá khứ!',
          'Do đó số mol <code>²³⁸U</code> ban đầu lúc mới kết tinh phải bằng tổng số mol còn lại cộng số mol đã biến thành chì: <code>n₀(²³⁸U) = n<sub>t</sub>(²³⁸U) + n<sub>t</sub>(²⁰⁶Pb)</code> ⇒ Tỉ số <code>n₀(²³⁸U) ÷ n<sub>t</sub>(²³⁸U) = 1 + 0.350 = 1.350</code>!',
          'Thay vào phương trình phân rã bậc nhất: <code>t = (t₁/₂ ÷ ln 2) · ln[n₀(²³⁸U) ÷ n<sub>t</sub>(²³⁸U)]</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Trong chuỗi phân rã <code>²³⁸U → ²⁰⁶Pb + 8 α + 6 β⁻</code>, bước đầu tiên <code>²³⁸U → ²³⁴Th</code> có chu kỳ bán rã <code>4.47 tỷ năm</code> dài gấp hàng chục nghìn lần mọi hạt nhân con trung gian cộng lại. Nhờ trạng thái dừng thế kỷ (<i>secular equilibrium</i>), lượng hạt nhân kẹt ở các bậc trung gian không đáng kể, cho phép áp dụng bảo toàn <code>1 : 1</code> trực tiếp giữa độ giảm <code>²³⁸U</code> và độ tăng <code>²⁰⁶Pb</code>!</p>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Thiết lập bảo toàn số mol hạt nhân tìm tỉ số N₀ / Nt):</b> Vì lúc <code>t = 0</code> không có <code>²⁰⁶Pb</code> nguyên sinh và mỗi nguyên tử <code>²³⁸U</code> phân rã sinh đúng 1 nguyên tử <code>²⁰⁶Pb</code>:</p>
          <div class="math-block"><code>n₀(²³⁸U) = n<sub>t</sub>(²³⁸U) + n<sub>t</sub>(²⁰⁶Pb)</code> ⇒ ${frac('n₀(²³⁸U)', 'n<sub>t</sub>(²³⁸U)')} = 1 + ${frac('n<sub>t</sub>(²⁰⁶Pb)', 'n<sub>t</sub>(²³⁸U)')} = 1 + 0.350 = 1.350</div>
          <p><b>Bước 2 (Áp dụng định luật phân rã phóng xạ bậc nhất):</b> Với hằng số phân rã <code>λ = ln 2 ÷ t₁/₂</code>:</p>
          <div class="math-block"><code>t</code> = ${frac('t₁/₂', 'ln 2')} · ln${frac('n₀(²³⁸U)', 'n<sub>t</sub>(²³⁸U)')} = ${frac('4.47', '0.693147')} × ln(1.350)</div>
          <p><b>Bước 3 (Thay số kết luận):</b> Với <code>ln(1.350) ≈ 0.300105</code>:</p>
          <div class="math-block"><code>t</code> = 6.44885 × 0.300105 = 1.9353 tỷ năm ≈ <b>1.94 tỷ năm</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tính qua phần trăm hạt mẹ còn lại):</b> Trong tổng số <code>1.350</code> phần hạt ban đầu, phần hạt <code>²³⁸U</code> còn sống sót hiện tại là <code>f = 1 ÷ 1.350 ≈ 74.074%</code> (lớn hơn 50% nên tuổi mẫu chắc chắn phải <b>nhỏ hơn 1 chu kỳ bán rã</b> <code>4.47 tỷ năm</code>!). Số chu kỳ bán rã đã trôi qua là <code>k = −log₂(1/1.350) = log₂(1.350) ≈ 0.43296</code> chu kỳ ⇒ <code>t = 0.43296 × 4.47 = <b>1.94 tỷ năm</b></code>.</p>
        `,
        finalAnswerHtml: 'Tuổi của mẫu khoáng vật Zircon là <code>t = 1.94 tỷ năm</code>.',
        answerCalcHtml: '<code>t = (4.47 ÷ ln 2) × ln(1 + 0.350) = 6.4489 × 0.3001 = 1.94 tỷ năm</code>.',
        answerVerifyHtml: 'Ước lượng chặn trên cực nhanh: mới chỉ có <code>0.35 / 1.35 ≈ 25.9%</code> lượng <code>²³⁸U</code> bị phân rã (chưa tới 50%), vậy <code>t</code> bắt buộc nhỏ hơn một nửa của <code>4.47 tỷ năm</code> (<code>≈ 2.23 tỷ năm</code>) — khớp hoàn hảo với <code>1.94 tỷ năm</code>!',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Hai lỗi sai chí mạng khi đọc tỉ số đồng vị con / mẹ</div>
          <p>1) Thay nhầm <code>ln(1 / 0.350)</code> vào công thức (tưởng còn lại 35% <code>²³⁸U</code>) sẽ ra kết quả sai <code>6.77 tỷ năm</code> (già hơn cả Trái Đất <code>4.54 tỷ năm</code>!).<br/>2) Nếu đề bài cho <b>tỉ số khối lượng</b> <code>m(²⁰⁶Pb) / m(²³⁸U) = 0.350</code> thay vì <b>tỉ số số mol</b>, bạn bắt buộc phải nhân hệ số khối lượng mol <code>(238 ÷ 206)</code> để đổi về tỉ số số hạt nhân trước khi cộng <code>1</code>!</p>
        `
      },

      exam4: {
        title: 'Năng Lượng Bền Hóa Trường Tinh Thể CFSE Và Bẫy Năng Lượng Ghép Đôi P Của Phức d³ & d⁶',
        exam: 'Mendeleev IMChO Vòng 2 & IChO',
        twistSummary: 'Tính chính xác độ lớn năng lượng bền hóa CFSE khi có mặt số hạng năng lượng ghép đôi (p − p₀)P — nơi phải trừ đi cặp electron vốn đã ghép sẵn ở ion tự do d⁶!',
        answerUnit: 'cm⁻¹',
        answerPlaceholder: 'Nhập tổng |CFSE₁| + |CFSE₂| theo cm⁻¹...',
        acceptedAnswers: ['38880'],
        statementHtml: `
          <p>Theo thuyết trường tinh thể, độ lớn năng lượng bền hóa trường tinh thể (<b>CFSE</b>, quy ước lấy giá trị dương cho hệ bền hơn so với trường cầu đối xứng) của cấu hình bát diện <code>t₂gˣ e<sub>gʸ</sub></code> được tính bởi công thức: <code>|CFSE| = (0.4x − 0.6y)Δ<sub>o</sub> − (p − p₀)P</code>, trong đó <code>p</code> là tổng số cặp electron đã ghép đôi trên phân lớp <code>3d</code> trong phức chất, còn <code>p₀</code> là số cặp electron vốn đã ghép đôi sẵn ở ion tự do tuân theo quy tắc Hund. Cho hai phức chất ammin bát diện: <code>[Cr(NH₃)₆]³⁺</code> (<code>Cr</code> có <code>Z = 24</code>) với <code>Δ<sub>o1</sub> = 21600 cm⁻¹</code>; và phức spin thấp <code>[Co(NH₃)₆]³⁺</code> (<code>Co</code> có <code>Z = 27</code>) với <code>Δ<sub>o2</sub> = 22900 cm⁻¹</code> và năng lượng ghép đôi trung bình của <code>Co³⁺</code> là <code>P = 21000 cm⁻¹</code>.</p>
          <p>Tính tổng độ lớn năng lượng bền hóa trường tinh thể <code>|CFSE₁| + |CFSE₂|</code> của hai phức chất trên (theo đơn vị số sóng <code>cm⁻¹</code>).</p>
        `,
        hints: [
          'Xác định số electron <code>3d</code> của từng ion trung tâm: <code>Cr (Z = 24, [Ar]3d⁵4s¹) → Cr³⁺</code> là <code>3d³</code>; <code>Co (Z = 27, [Ar]3d⁷4s²) → Co³⁺</code> là <code>3d⁶</code>.',
          'Với <code>Cr³⁺ (3d³)</code>: cấu hình phức là <code>t₂g³ e<sub>g⁰</sub></code> (không có cặp ghép đôi nào: <code>p = p₀ = 0</code>) ⇒ <code>|CFSE₁| = 3 × 0.4 × Δ<sub>o1</sub> = 1.2 Δ<sub>o1</sub></code>.',
          'Cẩn thận tuyệt đối với <code>Co³⁺ (3d⁶)</code> spin thấp (<code>t₂g⁶ e<sub>g⁰</sub></code>): trong phức có <code>p = 3</code> cặp ghép đôi, nhưng ở ion tự do <code>3d⁶</code> (6 electron xếp vào 5 obitan!) bản thân nó <b>đã có sẵn <code>p₀ = 1</code> cặp ghép đôi</b>! Vậy chỉ tốn thêm <code>(3 − 1)P = 2P</code> năng lượng ghép đôi!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Vì sao ion <code>Cr³⁺ (d³)</code> và <code>Co³⁺ (d⁶ spin thấp)</code> là hai tâm kim loại tạo phức <b>trơ động học</b> (<i>kinetically inert</i> — trao đổi phối tử cực chậm) nổi tiếng nhất toàn bảng tuần hoàn? Chính vì chúng đạt đỉnh cực đại của năng lượng bền hóa <code>|CFSE|</code> (<code>1.2 Δ<sub>o</sub></code> và <code>2.4 Δ<sub>o</sub> − 2P</code>), khiến mọi biến dạng hình học để tách bớt hoặc nhận thêm phối tử đều phải vượt qua hàng rào hoạt hóa khổng lồ!</p>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính |CFSE₁| cho phức [Cr(NH₃)₆]³⁺ — cấu hình 3d³):</b> Ở cả ion tự do lẫn phức bát diện <code>t₂g³ e<sub>g⁰</sub></code> đều có 3 electron độc thân (<code>p = p₀ = 0</code>):</p>
          <div class="math-block"><code>|CFSE₁|</code> = (0.4 × 3 − 0.6 × 0) × 21600 = 1.2 × 21600 = 25920 cm⁻¹</div>
          <p><b>Bước 2 (Tính |CFSE₂| cho phức spin thấp [Co(NH₃)₆]³⁺ — cấu hình 3d⁶):</b> Ion tự do <code>Co³⁺ (3d⁶)</code> xếp 6 electron vào 5 obitan nên có sẵn <code>p₀ = 1</code> cặp ghép đôi. Trong phức spin thấp <code>t₂g⁶ e<sub>g⁰</sub></code> có <code>p = 3</code> cặp ghép đôi ⇒ số cặp ghép đôi phát sinh thêm là <code>p − p₀ = 3 − 1 = 2</code>:</p>
          <div class="math-block"><code>|CFSE₂|</code> = (0.4 × 6 − 0.6 × 0) × 22900 − 2 × 21000 = 54960 − 42000 = 12960 cm⁻¹</div>
          <p><b>Bước 3 (Cộng tổng độ lớn bền hóa của hai phức):</b></p>
          <div class="math-block"><code>|CFSE₁| + |CFSE₂|</code> = 25920 + 12960 = <b>38880 cm⁻¹</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Đối chiếu tiêu chuẩn tự chuyển sang spin thấp Δo &gt; P):</b> Xét riêng <code>Co³⁺ (3d⁶)</code>: nếu ở trạng thái spin cao <code>t₂g⁴ e<sub>g²</sub></code> (<code>p = p₀ = 1</code>) thì <code>|CFSE<sub>cao</sub>| = (1.6 − 1.2)Δ<sub>o2</sub> = 0.4 × 22900 = 9160 cm⁻¹</code>. Chuyển sang spin thấp được lợi thêm <code>2(Δ<sub>o2</sub> − P) = 2(22900 − 21000) = +3800 cm⁻¹</code>, nâng lên <code>9160 + 3800 = 12960 cm⁻¹</code>! Cộng với <code>25920 cm⁻¹</code> ra đúng <code><b>38880 cm⁻¹</b></code> (và chứng minh tự thân vì sao điều kiện spin thấp là <code>Δ<sub>o</sub> &gt; P</code>!).</p>
        `,
        finalAnswerHtml: 'Tổng độ lớn năng lượng bền hóa trường tinh thể là <code>38880 cm⁻¹</code> (<code>≈ 465.4 kJ/mol</code>).',
        answerCalcHtml: '<code>|CFSE₁| = 1.2 × 21600 = 25920 cm⁻¹</code>; <code>|CFSE₂| = 2.4 × 22900 − 2 × 21000 = 12960 cm⁻¹ ⇒ Tổng = 38880 cm⁻¹</code>.',
        answerVerifyHtml: 'Cách 2 kiểm chứng điều kiện nhiệt động spin cao ↔ spin thấp: tại biên <code>Δ<sub>o</sub> = P</code>, <code>2.4Δ<sub>o</sub> − 2P = 0.4Δ<sub>o</sub></code> khớp vừa khít với <code>|CFSE<sub>cao</sub>| = 0.4Δ<sub>o</sub></code>! (Nếu trừ nhầm <code>3P</code> thay vì <code>2P</code> thì biên lại lệch sai thành <code>2Δ<sub>o</sub> = 3P</code>!).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy kinh điển nhất của IChO ở Bài 4: Trừ nhầm 3P thay vì 2P cho cấu hình d⁶ spin thấp!</div>
          <p>Nhìn thấy <code>t₂g⁶</code> có 3 cặp ghép đôi mà trừ thẳng <code>−3P</code> (ra sai <code>54960 − 63000 = −8040 cm⁻¹</code>, tức phức spin thấp kém bền hơn cả spin cao dù <code>Δ<sub>o</sub> &gt; P</code>!) là lỗi kinh điển nhất trong Thuyết trường tinh thể. Cặp ghép đôi đầu tiên <code>p₀ = 1</code> đã tồn tại từ khi ion còn tự do nên không được tính vào chi phí tách trường!</p>
        `
      }
    },

    /* ======================================================================
       402: PIN ĐIỆN HÓA NERNST & ĐỒ THỊ ĐIỆN PHÂN HỖN HỢP THEO THỜI GIAN
       ====================================================================== */
    {
      id: 402,
      grade: 4,
      domain: 'phys',
      curriculumRank: 2,
      traditions: ['vn', 'us', 'intl'],
      topic: 'Dạng 2: Pin Điện Hóa Phương Trình Nernst, Giản Đồ Latimer & Đồ Thị Điện Phân Theo Thời Gian',
      shortTitle: 'Pin Điện Hóa Nernst & Đồ Thị Điện Phân Hỗn Hợp Theo Thời Gian',
      title: 'Sức Điện Động Pin Điện Hóa Zn – Ag Phi Chuẩn Theo Phương Trình Nernst',
      exam: 'HSG Quốc Gia VChO & USNCO National',
      stars: 4,
      vizId: 'chem_402_electro',
      vizTitle: 'Mô Hình Pin Galvanic Cầu Muối KNO₃ & Đồ Thị Khối Lượng Điện Phân Theo Thời Gian t',
      vizGuideHtml: 'Kéo thanh trượt nồng độ ion hoặc thời gian điện phân <code>t</code> để quan sát đồng hồ vôn kế Nernst đổi giá trị thực và điểm gãy khúc trên đồ thị điện phân nối tiếp.',
      answerUnit: 'V',
      answerTolerance: { value: 1.462, relTol: 0.003, absTol: 0.003 },
      answerPlaceholder: 'Nhập sức điện động E(pin) theo V (VD: 1.462)...',
      acceptedAnswers: ['1.462', '1,462'],
      statementHtml: `
        <p>Thiết lập một pin điện hóa Galvanic ở <code>T = 298.15 K</code> (<code>25 °C</code>) gồm hai nửa pin nối với nhau qua cầu muối <code>KNO₃</code> bão hòa theo sơ đồ quy ước IUPAC:</p>
        <div class="math-block"><code>(−) Zn(r) | Zn²⁺ (0.200 M) || Ag⁺ (0.0100 M) | Ag(r) (+)</code></div>
        <p>Biết thế điện cực khử chuẩn ở <code>25 °C</code> là <code>E°(Zn²⁺/Zn) = −0.760 V</code> và <code>E°(Ag⁺/Ag) = +0.800 V</code>; lấy hệ số Nernst chuẩn ở <code>25 °C</code> là <code>(R·T ÷ F)·ln 10 = 0.0592 V</code> (coi hệ số hoạt độ của các ion bằng <code>1</code>).</p>
        <p>Tính sức điện động <code>E<sub>pin</sub></code> của pin điện hóa trên ở <code>25 °C</code> (theo đơn vị <code>V</code>, làm tròn đến 3 chữ số thập phân).</p>
      `,
      hints: [
        'Tính sức điện động chuẩn của pin trước: <code>E°<sub>pin</sub> = E°(+) − E°(−) = E°(Ag⁺/Ag) − E°(Zn²⁺/Zn)</code>.',
        'Viết phương trình phản ứng tổng cộng trong pin với số electron trao đổi cân bằng <code>n = 2</code>: <code>Zn(r) + 2Ag⁺(dd) ⟶ Zn²⁺(dd) + 2Ag(r)</code>.',
        'Cẩn thận ở thương số phản ứng <code>Q</code>: vì hệ số của <code>Ag⁺</code> là <b>2</b> nên mẫu số phải bình phương: <code>Q = [Zn²⁺] ÷ [Ag⁺]²</code>! Thay vào <code>E<sub>pin</sub> = E°<sub>pin</sub> − (0.0592 ÷ 2) · log₁₀ Q</code>.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Ở điều kiện chuẩn (<code>1 M / 1 M</code>), pin <code>Zn–Ag</code> phát ra <code>1.560 V</code>. Khi giảm nồng độ chất oxi hóa ở catot xuống <code>[Ag⁺] = 0.0100 M</code> (làm yếu lực kéo electron của cực dương) và giữ <code>[Zn²⁺] = 0.200 M</code>, theo nguyên lý Le Chatelier động lực tiến thuận giảm nhẹ nên <code>E<sub>pin</sub></code> phải thấp hơn <code>1.560 V</code> một lượng đúng bằng <code>(0.0592/2) log₁₀(2000) ≈ 0.098 V</code>!</p>
      `,
      solutions: [
        {
          tab: 'Cách 1: Nernst toàn pin (n = 2) ★',
          title: 'Áp dụng phương trình Nernst trực tiếp cho phản ứng tổng quát',
          bodyHtml: `
            <p><b>Bước 1 (Viết phản ứng tổng quát trong pin và tính E°<sub>pin</sub>):</b></p>
            <div class="math-block"><code>Zn(r) + 2Ag⁺(dd)</code> ${rxn('')} <code>Zn²⁺(dd) + 2Ag(r)</code> &nbsp;&nbsp; (số electron trao đổi <code>n = 2</code>)<br/><code>E°<sub>pin</sub></code> = <code>E°(Ag⁺/Ag) − E°(Zn²⁺/Zn)</code> = +0.800 − (−0.760) = +1.560 V</div>
            <p><b>Bước 2 (Tính thương số phản ứng Q từ nồng độ các ion):</b> Chất rắn nguyên chất <code>Zn(r), Ag(r)</code> có hoạt độ bằng <code>1</code>:</p>
            <div class="math-block"><code>Q</code> = ${frac('[Zn²⁺]', '[Ag⁺]²')} = ${frac('0.200', '(0.0100)²')} = 2000</div>
            <p><b>Bước 3 (Thay vào phương trình Nernst ở 25 °C):</b></p>
            <div class="math-block"><code>E<sub>pin</sub></code> = <code>E°<sub>pin</sub></code> − ${frac('0.0592', '2')} · log₁₀(2000) = 1.560 − 0.0296 × 3.30103 = 1.46229 V ≈ <b>1.462 V</b></div>
          `
        },
        {
          tab: 'Cách 2: Tính riêng từng nửa pin',
          title: 'Tính thế khử thực tế E(+) và E(−) rồi lấy hiệu',
          bodyHtml: `
            <p><b>Bước 1 (Thế điện cực thực của Catot bạc, n₁ = 1):</b> <code>Ag⁺ + 1e ⇌ Ag</code>:</p>
            <div class="math-block"><code>E(+)</code> = +0.800 + ${frac('0.0592', '1')} · log₁₀(0.0100) = 0.800 + 0.0592 × (−2) = +0.68160 V</div>
            <p><b>Bước 2 (Thế điện cực thực của Anot kẽm, n₂ = 1? Không, n₂ = 2!):</b> <code>Zn²⁺ + 2e ⇌ Zn</code>:</p>
            <div class="math-block"><code>E(−)</code> = −0.760 + ${frac('0.0592', '2')} · log₁₀(0.200) = −0.760 + 0.0296 × (−0.69897) = −0.78069 V</div>
            <p><b>Bước 3 (Lấy hiệu thế hai cực):</b> <code>E<sub>pin</sub> = E(+) − E(−) = +0.68160 − (−0.78069) = 1.46229 V ≈ <b>1.462 V</b></code>.</p>
          `
        },
        {
          tab: 'Cách 3: Qua năng lượng tự do Gibbs ΔG',
          title: 'Liên hệ nhiệt động ΔG = ΔG° + RT ln Q = −nFE(pin)',
          bodyHtml: `
            <p><b>Bước 1 (Tính ΔG° và số hạng hiệu chỉnh nhiệt động):</b> Với <code>F = 96485 C/mol</code>, <code>ΔG° = −2 × 96485 × 1.560 = −301.03 kJ/mol</code>, còn <code>R·T·ln(2000) = 8.314 × 298.15 × 7.6009 = +18.84 kJ/mol</code>.</p>
            <p><b>Bước 2 (Suy ra sức điện động từ ΔG = −282.19 kJ/mol):</b> <code>E<sub>pin</sub> = −ΔG ÷ (2F) = 282190 ÷ (2 × 96485) = <b>1.462 V</b></code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Sức điện động của pin ở <code>25 °C</code> là <code>E<sub>pin</sub> = 1.462 V</code>.',
      answerCalcHtml: '<code>E<sub>pin</sub> = 1.560 − (0.0592/2) × log₁₀(0.200 / 0.0100²) = 1.560 − 0.0977 = 1.462 V</code>.',
      answerVerifyHtml: 'Cả Cách 1 (toàn pin <code>n = 2</code>) và Cách 2 (từng nửa pin <code>n₁ = 1, n₂ = 2</code>) đều khớp tới chữ số thập phân thứ 5 (<code>1.46229 V</code>)!',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <p><b>1. Nhân đôi thế điện cực chuẩn E°(Ag⁺/Ag):</b> Thế điện cực chuẩn <code>E°</code> là <b>đại lượng cường độ</b> (<i>intensive property</i>, tỷ số J/C), nên khi nhân hệ số <code>2</code> vào bán phản ứng <code>Ag⁺ + e → Ag</code>, giá trị <code>E° = +0.800 V</code> <b>GIỮ NGUYÊN KHÔNG ĐỔI</b> (tuyệt đối không nhân thành <code>1.600 V</code>)!</p>
        <p><b>2. Quên bình phương [Ag⁺]² trong Q:</b> Quên mũ 2 biến <code>Q = 2000</code> thành <code>20</code>, làm sai lệch kết quả thành <code>1.521 V</code>!</p>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Khi pin phóng điện đến cạn kiệt hoàn toàn (đạt cân bằng hóa học, <code>E<sub>pin</sub> = 0 V</code>), thương số <code>Q</code> chạm hằng số cân bằng khổng lồ <code>K = 10<sup>2 × 1.560 / 0.0592</sup> ≈ 5.0 × 10⁵²</code>!</p>
      `,

      exam2: {
        title: 'Định Luật Faraday & Độ Giảm Khối Lượng Dung Dịch Điện Phân Hỗn Hợp CuSO₄ + NaCl',
        exam: 'Đề HSG Quốc Gia VChO & Chuyên THPT',
        twistSummary: 'Phân tích trình tự phóng điện độc lập tại Catot và Anot theo tổng số mol electron ne = I·t/F khi cả hai điện cực đều bước sang giai đoạn điện phân nước!',
        answerUnit: 'g',
        answerTolerance: { value: 24.4, relTol: 0.005, absTol: 0.08 },
        answerPlaceholder: 'Nhập độ giảm khối lượng dung dịch Δm (VD: 24.4)...',
        acceptedAnswers: ['24.4', '24.40', '24,4', '24,40'],
        statementHtml: `
          <p>Tiến hành điện phân dung dịch <code>X</code> chứa đồng thời <code>0.20 mol CuSO₄</code> và <code>0.24 mol NaCl</code> bằng dòng điện một chiều có cường độ không đổi <code>I = 5.00 A</code> với điện cực trơ, có màng ngăn xốp và hiệu suất dòng điện đạt <code>100%</code>. Dừng điện phân tại thời điểm <code>t = 11580 giây</code>. Lấy hằng số Faraday <code>F = 96500 C/mol</code>; cho nguyên tử khối: <code>Cu = 64.0, Cl = 35.5, O = 16.0, H = 1.0</code> (bỏ qua sự bay hơi của nước và lượng khí hòa tan lại trong dung dịch).</p>
          <p>Tính độ giảm khối lượng <code>Δm</code> của dung dịch sau <code>11580 giây</code> điện phân (theo đơn vị <code>g</code>).</p>
        `,
        hints: [
          'Tính tổng số mol electron đã truyền qua bình điện phân theo Định luật Faraday: <code>n<sub>e</sub> = (I × t) ÷ F = (5.00 × 11580) ÷ 96500</code>.',
          'Xét riêng <b>Catot (−)</b> với tổng quỹ <code>0.60 mol e</code>: <code>Cu²⁺</code> nhận trước (<code>0.20 mol Cu²⁺</code> mới chỉ hết <code>0.40 mol e</code>), phần <code>0.20 mol e</code> còn dư khử nước giải phóng khí <code>H₂</code>!',
          'Xét riêng <b>Anot (+)</b> với cùng tổng quỹ <code>0.60 mol e</code>: <code>Cl⁻</code> nhường trước (<code>0.24 mol Cl⁻</code> mới hết <code>0.24 mol e</code>), phần <code>0.36 mol e</code> còn dư oxi hóa nước giải phóng khí <code>O₂</code> (chú ý <code>4e</code> cho <code>1 O₂</code>!). Cộng khối lượng mọi kim loại bám cực và khí thoát ra!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Trong bài toán điện phân hỗn hợp, sai lầm lớn nhất là viết các phương trình phân tử nối tiếp rắc rối! Hãy tách bình điện phân thành <b>hai bảng kế toán electron độc lập</b> ở Catot và Anot có cùng tổng thu – chi bằng đúng <code>n<sub>e</sub> = I·t / F = 0.600 mol</code>:</p>
          <ol>
            <li><b>Trên đồ thị <code>Δm(t)</code>:</b> Đồ thị có 2 điểm gãy khúc rõ rệt tại <code>n<sub>e1</sub> = 0.24 mol</code> (hết <code>Cl⁻</code> ở anot) và <code>n<sub>e2</sub> = 0.40 mol</code> (hết <code>Cu²⁺</code> ở catot); từ <code>0.40</code> đến <code>0.60 mol e</code> chỉ là điện phân nước thuần túy!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính tổng số mol electron trao đổi ở mỗi điện cực):</b></p>
          <div class="math-block"><code>n<sub>e</sub></code> = ${frac('I · t', 'F')} = ${frac('5.00 × 11580', '96500')} = 0.600 mol</div>
          <p><b>Bước 2 (Phân bổ 0.600 mol electron tại Catot −):</b></p>
          <ul>
            <li><code>Cu²⁺ + 2e ⟶ Cu↓</code>: hết <code>0.20 mol Cu²⁺</code> (tiêu thụ <code>0.40 mol e</code>), tạo <code>0.20 mol Cu</code> (<code>12.80 g</code>).</li>
            <li><code>2H₂O + 2e ⟶ H₂↑ + 2OH⁻</code>: nhận nốt <code>0.600 − 0.400 = 0.200 mol e</code>, tạo <code>0.100 mol H₂</code> (<code>0.20 g</code>).</li>
          </ul>
          <p><b>Bước 3 (Phân bổ 0.600 mol electron tại Anot + và tính Δm):</b></p>
          <ul>
            <li><code>2Cl⁻ ⟶ Cl₂↑ + 2e</code>: hết <code>0.24 mol Cl⁻</code> (nhường <code>0.24 mol e</code>), tạo <code>0.12 mol Cl₂</code> (<code>0.12 × 71.0 = 8.52 g</code>).</li>
            <li><code>2H₂O ⟶ O₂↑ + 4H⁺ + 4e</code>: nhường nốt <code>0.600 − 0.240 = 0.360 mol e</code>, tạo <code>0.360 ÷ 4 = 0.090 mol O₂</code> (<code>0.090 × 32.0 = 2.88 g</code>).</li>
          </ul>
          <div class="math-block"><code>Δm</code> = <code>m(Cu) + m(H₂) + m(Cl₂) + m(O₂)</code> = 12.80 + 0.20 + 8.52 + 2.88 = <b>24.40 g</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Phân tích theo 3 đoạn tuyến tính trên đồ thị thời gian):</b><br/>• Đoạn 1 (<code>0 → 0.24 mol e</code>): ra <code>0.12 mol Cu + 0.12 mol Cl₂ = 0.12 × 135 = 16.20 g</code>.<br/>• Đoạn 2 (<code>0.24 → 0.40 mol e</code>, tức <code>0.16 mol e</code>): ra <code>0.08 mol Cu + 0.04 mol O₂ = 5.12 + 1.28 = 6.40 g</code>.<br/>• Đoạn 3 (<code>0.40 → 0.60 mol e</code>, tức <code>0.20 mol e</code> điện phân <code>H₂O</code>): ra <code>0.10 mol H₂O</code> bị phân hủy = <code>0.10 × 18 = 1.80 g</code>.<br/>Tổng 3 đoạn: <code>16.20 + 6.40 + 1.80 = <b>24.40 g</b></code>!</p>
        `,
        finalAnswerHtml: 'Độ giảm khối lượng của dung dịch là <code>Δm = 24.4 g</code>.',
        answerCalcHtml: '<code>n<sub>e</sub> = 0.60 mol</code> ⇒ <code>Δm = 0.20×64 + 0.10×2 + 0.12×71 + 0.09×32 = 24.40 g</code>.',
        answerVerifyHtml: 'Kiểm tra pH dung dịch sau điện phân: Anot sinh <code>0.36 mol H⁺</code>, Catot sinh <code>0.20 mol OH⁻</code> ⇒ trung hòa còn dư <code>0.16 mol H⁺</code> (khớp hoàn toàn với dung dịch cuối gồm <code>0.12 mol Na₂SO₄ + 0.08 mol H₂SO₄</code>!).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Nhầm bán phản ứng Anot của nước là 2e thay vì 4e cho 1 mol O₂!</div>
          <p>Tại anot <code>2H₂O → O₂ + 4H⁺ + 4e</code> nên <code>n(O₂) = n<sub>e</sub>(dư) ÷ 4 = 0.09 mol</code> (nếu chia nhầm cho 2 sẽ ra <code>0.18 mol O₂</code> làm lệch mất <code>+2.88 g</code>!). Ngoài ra chú ý đề cho <b>có màng ngăn</b>; nếu <i>không</i> có màng ngăn thì khi Catot bắt đầu sinh <code>OH⁻</code>, khí <code>Cl₂</code> đã thoát hết từ lâu (tại <code>0.24 &lt; 0.40</code>) nên trong bài này cũng không tạo nước Javen.</p>
        `
      },

      exam3: {
        title: 'Đo Tích Số Tan pKsp Của AgCl Bằng Pin Điện Hóa Nồng Độ Hai Điện Cực Bạc',
        exam: 'IChO Preparatory & USNCO National',
        twistSummary: 'Ứng dụng tinh tế của điện hóa phân tích: dùng hiệu điện thế giữa hai thanh Ag nhúng trong AgNO₃ và KCl bão hòa AgCl để đo nồng độ vết [Ag⁺] cỡ 10⁻⁹ M!',
        answerUnit: '',
        answerTolerance: { value: 9.77, relTol: 0.004, absTol: 0.03 },
        answerPlaceholder: 'Nhập giá trị pKsp của AgCl (VD: 9.77)...',
        acceptedAnswers: ['9.77', '9,77'],
        statementHtml: `
          <p>Để xác định thực nghiệm tích số tan <code>K<sub>sp</sub></code> của bạc clorua (<code>AgCl</code>) ở <code>25 °C</code> (với hệ số Nernst <code>(R·T ÷ F)·ln 10 = 0.0592 V</code>), người ta lắp một <b>pin nồng độ</b> gồm hai điện cực bạc kim loại giống hệt nhau nối qua cầu muối <code>KNO₃</code>:</p>
          <div class="math-block"><code>(−) Ag(r) | AgCl(r, bão hòa), KCl (0.100 M) || AgNO₃ (0.100 M) | Ag(r) (+)</code></div>
          <p>Vôn kế số nội trở rất lớn đo được sức điện động của pin bằng <code>E<sub>pin</sub> = 0.460 V</code>. Coi các muối mạnh <code>KCl</code> và <code>AgNO₃</code> phân li hoàn toàn với hệ số hoạt độ bằng <code>1</code>.</p>
          <p>Tính chỉ số tích số tan <code>pK<sub>sp</sub> = −log₁₀(K<sub>sp</sub>)</code> của <code>AgCl</code> ở <code>25 °C</code> (làm tròn đến 2 chữ số thập phân).</p>
        `,
        hints: [
          'Cả hai điện cực đều là cặp <code>Ag⁺/Ag</code> nên hiệu thế chuẩn của pin nồng độ bằng <code>E°<sub>pin</sub> = 0 V</code>, với <code>n = 1</code> electron: <code>E<sub>pin</sub> = 0.0592 · log₁₀([Ag⁺]<sub>(+)</sub> ÷ [Ag⁺]<sub>(−)</sub>)</code>.',
          'Ở cực dương, <code>[Ag⁺]<sub>(+)</sub> = 0.100 M</code>. Ở cực âm có kết tủa <code>AgCl</code> nằm cân bằng với <code>[Cl⁻] = 0.100 M</code>, nên <code>[Ag⁺]<sub>(−)</sub> = K<sub>sp</sub> ÷ 0.100 = 10 · K<sub>sp</sub></code>!',
          'Thế tỉ số <code>[Ag⁺]<sub>(+)</sub> ÷ [Ag⁺]<sub>(−)</sub> = 0.100 ÷ (10 · K<sub>sp</sub>) = 10⁻² ÷ K<sub>sp</sub></code> vào phương trình Nernst để giải trực tiếp ra <code>pK<sub>sp</sub> = −log₁₀ K<sub>sp</sub></code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Không một chiếc cân phân tích nào cân chính xác được lượng <code>AgCl</code> tan ra cỡ phần triệu gam trong dung dịch có dư <code>KCl</code>, nhưng chiếc vôn kế lại đo hàm logarit của nồng độ ion tự do với độ nhạy tuyệt vời (cứ nồng độ <code>[Ag⁺]</code> chênh nhau <code>10</code> lần là điện áp tăng thêm đúng <code>59.2 mV</code>!). Ở đây điện áp <code>460 mV</code> cho biết ngay nồng độ <code>[Ag⁺]</code> ở hai ngăn chênh nhau tới <code>10<sup>0.460 / 0.0592</sup> ≈ 5.89 × 10⁷</code> lần!</p>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Thiết lập biểu thức Nernst cho pin nồng độ Ag⁺/Ag với n = 1):</b></p>
          <div class="math-block"><code>E<sub>pin</sub></code> = 0.0592 · log₁₀${frac('[Ag⁺]<sub>(+)</sub>', '[Ag⁺]<sub>(−)</sub>')} = 0.460 V</div>
          <p><b>Bước 2 (Biểu diễn nồng độ Ag⁺ ở hai ngăn theo Ksp):</b> Tại ngăn catot <code>(+)</code>: <code>[Ag⁺]<sub>(+)</sub> = 0.100 M = 10⁻¹ M</code>. Tại ngăn anot <code>(−)</code> có cân bằng bão hòa <code>AgCl(r) ⇌ Ag⁺ + Cl⁻</code> với <code>[Cl⁻] ≈ 0.100 M = 10⁻¹ M</code>, nên <code>[Ag⁺]<sub>(−)</sub> = K<sub>sp</sub> ÷ 10⁻¹ = 10 · K<sub>sp</sub></code>. Suy ra:</p>
          <div class="math-block">log₁₀${frac('10⁻¹', '10 · K<sub>sp</sub>')} = log₁₀(10⁻²) − log₁₀(<code>K<sub>sp</sub></code>) = <code>pK<sub>sp</sub></code> − 2.00</div>
          <p><b>Bước 3 (Giải tìm pKsp):</b></p>
          <div class="math-block"><code>pK<sub>sp</sub></code> − 2.00 = ${frac('0.460', '0.0592')} = 7.7703 ⇒ <code>pK<sub>sp</sub></code> = 9.7703 ≈ <b>9.77</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tính qua thế chuẩn của điện cực loại hai Ag/AgCl):</b> Tại ngăn phải: <code>E(+) = E°(Ag⁺/Ag) + 0.0592 log₁₀(0.100) = E°(Ag⁺/Ag) − 0.0592</code>. Tại ngăn trái (điện cực bạc – bạc clorua): <code>E(−) = E°(AgCl/Ag,Cl⁻) − 0.0592 log₁₀(0.100) = E°(Ag⁺/Ag) + 0.0592 log₁₀ K<sub>sp</sub> + 0.0592</code>. Trừ hai vế: <code>E<sub>pin</sub> = −0.0592 log₁₀ K<sub>sp</sub> − 2(0.0592) = 0.0592(pK<sub>sp</sub> − 2) = 0.460 ⇒ pK<sub>sp</sub> = <b>9.77</b></code>.</p>
        `,
        finalAnswerHtml: 'Chỉ số tích số tan của <code>AgCl</code> ở <code>25 °C</code> là <code>pK<sub>sp</sub> = 9.77</code> (tức <code>K<sub>sp</sub> ≈ 1.70 × 10⁻¹⁰</code>).',
        answerCalcHtml: '<code>pK<sub>sp</sub> = 2.00 + (0.460 ÷ 0.0592) = 2.00 + 7.7703 = 9.77</code>.',
        answerVerifyHtml: 'Giá trị <code>K<sub>sp</sub>(AgCl) = 10⁻⁹·⁷⁷ = 1.70 × 10⁻¹⁰</code> khớp hoàn hảo với hằng số chuẩn quốc tế IUPAC (<code>1.77 × 10⁻¹⁰</code> khi kể thêm hệ số hoạt độ Debye–Hückel!).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Nhầm dấu cộng/trừ của 2.00 khi rút logarit!</div>
          <p>Vì cả <code>[Ag⁺]<sub>(+)</sub> = 0.100</code> và <code>[Cl⁻]<sub>(−)</sub> = 0.100</code> đều bằng <code>0.100 M</code>, một số bạn vội triệt tiêu hai số <code>0.100</code> cho nhau (ra sai <code>pK<sub>sp</sub> = 7.77</code>)! Thực chất <code>[Ag⁺]<sub>(+)</sub> × [Cl⁻]<sub>(−)</sub> = 0.100 × 0.100 = 10⁻²</code> (nhân với nhau chứ không chia cho nhau!) nên <code>pK<sub>sp</sub> = 7.77 + 2.00 = 9.77</code>.</p>
        `
      },

      exam4: {
        title: 'Giản Đồ Latimer & Hằng Số Cân Bằng Tự Phân Hủy Của Ion Đồng(I) Trong Nước',
        exam: 'Mendeleev IMChO & IChO Competition',
        twistSummary: 'Nguyên tắc vàng của giản đồ thế khử Latimer: thế điện cực không có tính cộng tính trực tiếp mà phải bảo toàn năng lượng tự do Gibbs n₃E°₃ = n₁E°₁ − n₂E°₂!',
        answerUnit: '',
        answerTolerance: { value: 6.32, relTol: 0.006, absTol: 0.03 },
        answerPlaceholder: 'Nhập giá trị log₁₀ K (VD: 6.32)...',
        acceptedAnswers: ['6.32', '6,32'],
        statementHtml: `
          <p>Trong dung dịch nước ở <code>25 °C</code> (hệ số Nernst <code>(R·T ÷ F)·ln 10 = 0.0592 V</code>), giản đồ thế khử chuẩn Latimer của nguyên tố đồng cho biết hai giá trị thực nghiệm: <code>E°(Cu²⁺/Cu) = +0.340 V</code> và <code>E°(Cu²⁺/Cu⁺) = +0.153 V</code>. Khi cho muối đồng(I) không tạo phức vào nước, ion <code>Cu⁺(dd)</code> tự oxi hóa – khử (tự phân hủy) theo cân bằng:</p>
          <div class="math-block"><code>2Cu⁺(dd)</code> ${eqRxn('')} <code>Cu²⁺(dd) + Cu(r)</code></div>
          <p>Tính giá trị <code>log₁₀ K</code> của hằng số cân bằng nhiệt động <code>K</code> của phản ứng tự phân hủy trên ở <code>25 °C</code> (làm tròn đến 2 chữ số thập phân).</p>
        `,
        hints: [
          'Trước hết phải tìm thế khử chuẩn chưa biết <code>E°(Cu⁺/Cu)</code> từ chu trình 2 bước: <code>Cu²⁺ (+1e) → Cu⁺ (+1e) → Cu</code> bằng tổng quá trình <code>Cu²⁺ (+2e) → Cu</code>.',
          'Áp dụng định luật bảo toàn năng lượng Gibbs (<code>ΔG° = −nFE°</code>): <code>1 · E°(Cu²⁺/Cu⁺) + 1 · E°(Cu⁺/Cu) = 2 · E°(Cu²⁺/Cu)</code> ⇒ Tính <code>E°(Cu⁺/Cu)</code>!',
          'Với phản ứng <code>2Cu⁺ ⇌ Cu²⁺ + Cu</code>, tách thành 2 bán phản ứng <code>Cu⁺ + 1e → Cu</code> (khử) và <code>Cu⁺ → Cu²⁺ + 1e</code> (oxi hóa) với số electron trao đổi <code>n<sub>pư</sub> = 1</code>! Tính <code>log₁₀ K = n<sub>pư</sub> · [E°(Cu⁺/Cu) − E°(Cu²⁺/Cu⁺)] ÷ 0.0592</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Nhìn vào hai thế <code>E°(Cu⁺ → Cu) = +0.527 V</code> lớn hơn hẳn <code>E°(Cu²⁺ → Cu⁺) = +0.153 V</code> (trên giản đồ Latimer, thế bên phải <i>lớn hơn</i> thế bên trái!), dạng trung gian <code>Cu⁺</code> nằm trên một "đỉnh đồi không bền" của giản đồ Frost nên tự trượt xuống hai bên thành <code>Cu²⁺</code> và <code>Cu</code> với hằng số cân bằng lớn hơn <code>2 triệu</code> lần!</p>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính thế khử chuẩn E°(Cu⁺/Cu) bằng cộng tính ΔG° = −nFE°):</b> Xét hai bán phản ứng nối tiếp tạo thành <code>Cu²⁺ + 2e ⟶ Cu</code>:</p>
          <div class="math-block">1 · <code>E°(Cu²⁺/Cu⁺)</code> + 1 · <code>E°(Cu⁺/Cu)</code> = 2 · <code>E°(Cu²⁺/Cu)</code><br/>⇒ <code>E°(Cu⁺/Cu)</code> = 2 × (+0.340) − (+0.153) = +0.527 V</div>
          <p><b>Bước 2 (Xác định E°<sub>pư</sub> và số electron trao đổi n của cân bằng tự phân hủy):</b> Phản ứng <code>2Cu⁺ ⇌ Cu²⁺ + Cu</code> là sự ghép của <code>Cu⁺ + 1e ⇌ Cu</code> và <code>Cu⁺ ⇌ Cu²⁺ + 1e</code> (trao đổi đúng <code>n = 1</code> electron!):</p>
          <div class="math-block"><code>E°<sub>pư</sub></code> = <code>E°(Cu⁺/Cu) − E°(Cu²⁺/Cu⁺)</code> = +0.527 − (+0.153) = +0.374 V</div>
          <p><b>Bước 3 (Tính log₁₀ K ở 25 °C):</b> Từ <code>ΔG° = −nFE°<sub>pư</sub> = −RT ln K</code>:</p>
          <div class="math-block"><code>log₁₀ K</code> = ${frac('n · E°<sub>pư</sub>', '0.0592')} = ${frac('1 × 0.374', '0.0592')} = 6.3176 ≈ <b>6.32</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tổ hợp trực tiếp hai bán phản ứng đề bài mà không cần tìm E°(Cu⁺/Cu) trung gian!):</b> Nhân bán phản ứng <code>Cu²⁺ + e ⇌ Cu⁺</code> với <code>−2</code> (<code>ΔG°₁ = +2F × 0.153</code>) rồi cộng trực tiếp với <code>Cu²⁺ + 2e ⇌ Cu</code> (<code>ΔG°₂ = −2F × 0.340</code>), ta thu được ngay phương trình <code>2Cu⁺ ⇌ Cu²⁺ + Cu</code> có <code>ΔG°<sub>pư</sub> = −2F(0.340 − 0.153) = −F × 0.374</code>! Suy ra <code>log₁₀ K = 0.374 ÷ 0.0592 = <b>6.32</b></code>!</p>
        `,
        finalAnswerHtml: '<code>log₁₀ K = 6.32</code> (hằng số cân bằng <code>K ≈ 2.08 × 10⁶</code>).',
        answerCalcHtml: '<code>E°(Cu⁺/Cu) = 2(0.340) − 0.153 = 0.527 V ⇒ log₁₀ K = (1 × (0.527 − 0.153)) ÷ 0.0592 = 6.32</code>.',
        answerVerifyHtml: 'Cách 2 khử trung gian xác nhận tích <code>n · E°<sub>pư</sub> = +0.374 V</code> là bất biến tuyệt đối, triệt tiêu hoàn toàn nguy cơ nhầm <code>n = 2</code>!',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Hai bẫy chết người của Bài 4 (Latimer):</div>
          <p><b>Bẫy 1:</b> Lấy thẳng <code>E°(Cu⁺/Cu) = 0.340 − 0.153 = 0.187 V</code> (quên hệ số <code>2</code> của <code>2 × 0.340</code>!).<br/><b>Bẫy 2:</b> Thấy hệ số <code>2Cu⁺</code> ở vế trái nên thay nhầm <code>n = 2</code> vào <code>n · E°<sub>pư</sub> / 0.0592</code> (ra sai <code>12.64</code>)! Trong <code>2Cu⁺ → Cu²⁺ + Cu</code>, một ion <code>Cu⁺</code> nhường 1e cho đúng một ion <code>Cu⁺</code> kia nên <b>chỉ có <code>n = 1</code> electron</b> được chuyển giao!</p>
        `
      }
    },

    /* ======================================================================
       403: ĐỘNG HỌC PHẢN ỨNG BẬC 1–2, PHƯƠNG TRÌNH ARRHENIUS & TRẠNG THÁI DỪNG
       ====================================================================== */
    {
      id: 403,
      grade: 4,
      domain: 'phys',
      curriculumRank: 3,
      traditions: ['us', 'uk_eu', 'intl'],
      topic: 'Dạng 3: Động Học Tích Phân Bậc 1–2, Phương Trình Arrhenius & Xấp Xỉ Trạng Thái Dừng',
      shortTitle: 'Động Học Phản Ứng Bậc 1–2, Phương Trình Arrhenius & Trạng Thái Dừng',
      title: 'Xác Định Năng Lượng Hoạt Hóa Ea Của Phản Ứng Xà Phòng Hóa Este Theo Arrhenius',
      exam: 'USNCO National & HSG Quốc Gia VChO',
      stars: 4,
      vizId: 'chem_403_kinetics',
      vizTitle: 'Đường Cong Động Học [A](t) Bậc 1 – Bậc 2 & Đồ Thị Tuyến Tính Arrhenius ln k Theo 1/T',
      vizGuideHtml: 'Kéo thanh trượt năng lượng hoạt hóa <code>Ea</code> hoặc chuyển bậc phản ứng <b>Bậc 1 / Bậc 2</b> để quan sát độ dốc <code>−Ea/R</code> trên giản đồ Arrhenius và sự thay đổi chu kỳ bán hủy.',
      answerUnit: 'kJ/mol',
      answerTolerance: { value: 50.0, relTol: 0.005, absTol: 0.25 },
      answerPlaceholder: 'Nhập năng lượng hoạt hóa Ea theo kJ/mol (VD: 50.0)...',
      acceptedAnswers: ['50', '50.0', '50,0'],
      statementHtml: `
        <p>Khảo sát động học phản ứng thủy phân este etyl axetat trong dung dịch kiềm (<code>CH₃COOC₂H₅ + OH⁻</code> ${rxn('')} <code>CH₃COO⁻ + C₂H₅OH</code>) cho thấy hằng số tốc độ bậc hai tại nhiệt độ <code>t₁ = 27 °C</code> (<code>T₁ = 300 K</code>) là <code>k₁ = 0.110 L/(mol·s)</code>, và khi nâng nhiệt độ lên <code>t₂ = 47 °C</code> (<code>T₂ = 320 K</code>) thì hằng số tốc độ tăng lên thành <code>k₂ = 0.385 L/(mol·s)</code>. Giả sử thừa số tần số va chạm <code>A</code> và năng lượng hoạt hóa <code>E<sub>a</sub></code> không đổi trong khoảng nhiệt độ này; cho hằng số khí <code>R = 8.314 J/(mol·K)</code>.</p>
        <p>Tính năng lượng hoạt hóa <code>E<sub>a</sub></code> của phản ứng trên theo phương trình Arrhenius (theo đơn vị <code>kJ/mol</code>, làm tròn đến 1 chữ số thập phân).</p>
      `,
      hints: [
        'Từ phương trình Arrhenius <code>k = A · exp(−E<sub>a</sub> / RT)</code>, lấy logarit tự nhiên tại hai nhiệt độ <code>T₁, T₂</code> rồi trừ vế theo vế để khử hằng số <code>A</code>: <code>ln(k₂ ÷ k₁) = (E<sub>a</sub> ÷ R) · (1/T₁ − 1/T₂)</code>.',
        'Quy đồng mẫu số <code>(1/T₁ − 1/T₂) = (T₂ − T₁) ÷ (T₁ · T₂) = 20 ÷ (300 × 320)</code> để tránh sai số làm tròn khi bấm <code>1/300</code> và <code>1/320</code>!',
        'Kết quả <code>E<sub>a</sub></code> tính với <code>R = 8.314 J/(mol·K)</code> đang có đơn vị <code>J/mol</code> — nhớ chia cho <code>1000</code> để đổi ra <code>kJ/mol</code>!'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Khi tăng nhiệt độ từ <code>300 K</code> lên <code>320 K</code> (chỉ tăng <code>6.7%</code> động năng tịnh tiến trung bình của phân tử!), vì sao tốc độ phản ứng lại nhảy vọt gấp <code>0.385 ÷ 0.110 = 3.50 lần</code>? Nhờ phân bố Maxwell–Boltzmann, phần đuôi năng lượng cao chứa các phân tử có năng lượng vượt rào hoạt hóa <code>E ≥ E<sub>a</sub></code> tăng theo <b>hàm mũ</b> <code>exp(−E<sub>a</sub> / RT)</code>!</p>
      `,
      solutions: [
        {
          tab: 'Cách 1: Phương trình Arrhenius 2 điểm ★',
          title: 'Biến đổi giải tích chính xác qua hiệu nghịch đảo nhiệt độ',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập tỉ số hằng số tốc độ):</b></p>
            <div class="math-block">${frac('k₂', 'k₁')} = ${frac('0.385', '0.110')} = 3.500 ⇒ ln${frac('k₂', 'k₁')} = ln(3.500) ≈ 1.25276</div>
            <p><b>Bước 2 (Áp dụng phương trình Arrhenius dạng vi phân tích phân):</b></p>
            <div class="math-block">ln${frac('k₂', 'k₁')} = ${frac('E<sub>a</sub>', 'R')} · (${frac('1', 'T₁')} − ${frac('1', 'T₂')}) = ${frac('E<sub>a</sub>', 'R')} · ${frac('T₂ − T₁', 'T₁ · T₂')}</div>
            <p><b>Bước 3 (Rút ra Ea và đổi đơn vị sang kJ/mol):</b> Với <code>(T₂ − T₁)/(T₁·T₂) = 20 ÷ (300 × 320) = 1 ÷ 4800 K⁻¹</code>:</p>
            <div class="math-block"><code>E<sub>a</sub></code> = 8.314 × 4800 × 1.25276 = 49994.3 J/mol ≈ <b>50.0 kJ/mol</b></div>
          `
        },
        {
          tab: 'Cách 2: Hệ số góc đồ thị ln k – 1/T',
          title: 'Xác định độ dốc đường thẳng hồi quy Arrhenius',
          bodyHtml: `
            <p><b>Bước 1 (Tọa độ 2 điểm trên mặt phẳng Arrhenius X = 1/T, Y = ln k):</b> Điểm 1: <code>X₁ = 1/300 = 3.33333 × 10⁻³ K⁻¹</code>, <code>Y₁ = ln(0.110) = −2.20727</code>. Điểm 2: <code>X₂ = 1/320 = 3.12500 × 10⁻³ K⁻¹</code>, <code>Y₂ = ln(0.385) = −0.95451</code>.</p>
            <p><b>Bước 2 (Tính hệ số góc m = −Ea / R):</b></p>
            <div class="math-block"><code>m</code> = ${frac('Y₂ − Y₁', 'X₂ − X₁')} = ${frac('+1.25276', '−2.08333 × 10⁻⁴')} = −6013.26 K ⇒ <code>E<sub>a</sub></code> = −<code>m · R</code> = 6013.26 × 8.314 ≈ <b>50.0 kJ/mol</b></div>
          `
        },
        {
          tab: 'Cách 3: Đối chiếu quy tắc Van\'t Hoff γ',
          title: 'Kiểm chứng bậc lớn qua hệ số nhiệt độ Van\'t Hoff γ₁₀',
          bodyHtml: `
            <p><b>Bước 1 (Hệ số tăng tốc mỗi 10 °C):</b> Tăng <code>20 K</code> tốc độ tăng <code>3.50</code> lần ⇒ trung bình mỗi <code>10 K</code> tăng <code>γ ≈ √3.50 ≈ 1.87</code> lần (nằm đúng vùng chuẩn <code>γ ∈ [1.8 .. 4]</code> của phản ứng hóa học thông thường).</p>
            <p><b>Bước 2 (Công thức liên hệ γ và Ea):</b> <code>E<sub>a</sub> = R · T₁ · T₂ · ln(γ) ÷ 10 = 8.314 × 96000 × (½ ln 3.50) ÷ 10 = 49994 J/mol ≈ <b>50.0 kJ/mol</b></code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Năng lượng hoạt hóa của phản ứng là <code>E<sub>a</sub> = 50.0 kJ/mol</code>.',
      answerCalcHtml: '<code>E<sub>a</sub> = [8.314 × 300 × 320 ÷ (320 − 300)] × ln(0.385 / 0.110) ÷ 1000 = 50.0 kJ/mol</code>.',
      answerVerifyHtml: 'Thay ngược lại tìm thừa số tần số: <code>A = 0.110 × exp(49994 / (8.314×300)) = 5.56 × 10⁷ L/(mol·s)</code>; tính tại <code>320 K</code> cho <code>k₂ = 5.56×10⁷ × exp(−49994 / (8.314×320)) = 0.385 L/(mol·s)</code> khớp 100%!',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <p><b>1. Thay độ Celsius (27 và 47) thay vì Kelvin (300 và 320) vào 1/T₁ − 1/T₂:</b> Trong khi hiệu số ở tử <code>T₂ − T₁ = t₂ − t₁ = 20</code> giống nhau, thì tích ở mẫu <code>27 × 47 = 1269</code> khác một trời một vực với <code>300 × 320 = 96000</code>!</p>
        <p><b>2. Nhầm log₁₀ với ln:</b> Nếu bấm <code>log₁₀(3.5)</code> trên máy tính mà quên nhân hệ số chuyển cơ số <code>2.3026</code> sẽ ra kết quả sai <code>21.7 kJ/mol</code>!</p>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Chất xúc tác (hoặc enzyme sinh học) làm tăng tốc độ phản ứng hàng triệu lần bằng cách mở ra một lộ trình trung gian mới có <b><code>E<sub>a</sub></code> thấp hơn</b>, nhưng hoàn toàn không làm thay đổi <code>ΔH°</code>, <code>ΔG°</code> và hằng số cân bằng <code>K = k<sub>thuận</sub> / k<sub>nghịch</sub></code> (vì nó hạ thấp hàng rào của cả chiều thuận lẫn chiều nghịch đúng một lượng bằng nhau!).</p>
      `,

      exam2: {
        title: 'Động Học Tích Phân Phản Ứng Bậc Hai & Thời Gian Chuyển Hóa 80% Buta-1,3-đien',
        exam: 'UKChO & USNCO National',
        twistSummary: 'Phá bẫy chu kỳ bán hủy: ở phản ứng bậc 2, chu kỳ bán hủy KHÔNG phải hằng số mà tăng gấp đôi sau mỗi lần nồng độ giảm một nửa (t₁/₂ = 1 / k[A]₀)!',
        answerUnit: 's',
        answerTolerance: { value: 1000, relTol: 0.003, absTol: 1 },
        answerPlaceholder: 'Nhập thời gian t theo giây (VD: 1000)...',
        acceptedAnswers: ['1000'],
        statementHtml: `
          <p>Ở <code>600 K</code>, phản ứng đime hóa vòng hóa Diels–Alder của buta-1,3-đien ở pha khí: <code>2C₄H₆(k)</code> ${rxn('')} <code>C₈H₁₂(k)</code> tuân theo phương trình động học <b>bậc hai</b> với định luật tốc độ <code>−d[C₄H₆]/dt = k · [C₄H₆]²</code> (dạng tích phân: <code>1/[A]<sub>t</sub> − 1/[A]₀ = k · t</code>). Khi xuất phát từ nồng độ ban đầu <code>[C₄H₆]₀ = 0.0200 mol/L</code>, thời gian cần thiết để đúng <code>50%</code> lượng <code>C₄H₆</code> đầu tiên phản ứng hết là <code>t₁/₂ = 250 s</code>.</p>
          <p>Tính tổng thời gian <code>t</code> (kể từ thời điểm <code>t = 0</code>) để <b>80%</b> lượng <code>C₄H₆</code> ban đầu chuyển hóa thành sản phẩm trong bình thể tích không đổi (theo đơn vị <code>s</code>).</p>
        `,
        hints: [
          'Đừng dùng công thức mũ bậc 1! Với động học bậc 2: <code>1/[A]<sub>t</sub> − 1/[A]₀ = k · t</code>.',
          'Tại <code>50%</code> chuyển hóa (<code>[A] = ½[A]₀</code>), thay vào phương trình tích phân ta rút ra được cụm bất biến đặc trưng của bậc 2: <code>1 ÷ (k · [A]₀) = t₁/₂ = 250 s</code>!',
          'Tại <code>80%</code> chuyển hóa, lượng chất đầu <b>còn lại</b> là <code>20%</code>, tức <code>[A]<sub>t</sub> = 0.20[A]₀ = (1/5)[A]₀</code>! Thay vào <code>k · t = 1/(0.20[A]₀) − 1/[A]₀ = 4/[A]₀</code> để suy ra ngay <code>t</code> theo <code>t₁/₂</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Ở phản ứng bậc 1, xác suất phân hủy của mỗi phân tử độc lập với hàng xóm nên mọi chu kỳ bán hủy đều dài bằng nhau (<code>250 s, 250 s, 250 s...</code>). Trái lại, phản ứng bậc 2 cần <b>hai phân tử va chạm đôi vào nhau</b>: khi nồng độ giảm đi một nửa, tần suất gặp gỡ giảm đi <code>4</code> lần khiến chu kỳ bán hủy lần thứ hai kéo dài gấp đôi thành <code>500 s</code> (tới 75% mất <code>250 + 500 = 750 s</code>), và để đạt 80% cần đúng <code>4 × 250 = 1000 s</code>!</p>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Liên hệ hằng số tốc độ k với chu kỳ bán hủy đầu tiên t₁/₂ = 250 s):</b> Thay <code>[A] = 0.50[A]₀</code> tại <code>t₁/₂ = 250 s</code> vào phương trình động học bậc 2:</p>
          <div class="math-block">${frac('1', '0.50[A]₀')} − ${frac('1', '[A]₀')} = ${frac('1', '[A]₀')} = <code>k · t₁/₂</code> ⇒ <code>k</code> = ${frac('1', '[A]₀ · t₁/₂')} = ${frac('1', '0.0200 × 250')} = 0.200 L/(mol·s)</div>
          <p><b>Bước 2 (Xác định nồng độ còn lại khi đã chuyển hóa 80%):</b></p>
          <div class="math-block"><code>[A]<sub>t</sub></code> = (1 − 0.80) · <code>[A]₀</code> = 0.20<code>[A]₀</code> = 0.00400 mol/L</div>
          <p><b>Bước 3 (Tính thời gian t để đạt 80% chuyển hóa):</b></p>
          <div class="math-block"><code>t</code> = ${frac('1', 'k')} · (${frac('1', '0.20[A]₀')} − ${frac('1', '[A]₀')}) = ${frac('4', 'k · [A]₀')} = 4 × <code>t₁/₂</code> = 4 × 250 = <b>1000 s</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Công thức tỉ lệ độ chuyển hóa x cho mọi phản ứng bậc 2 đơn chất):</b> Từ <code>1/[(1−x)[A]₀] − 1/[A]₀ = [x / (1−x)] · (1/[A]₀) = k·t</code>, chia cho biểu thức tại <code>x = 0.5</code> ta có quy luật tuyệt đẹp không cần tính <code>k</code> và không phụ thuộc <code>[A]₀</code>: <code>t(x) = [x ÷ (1 − x)] · t₁/₂</code>! Thay <code>x = 0.80</code>: <code>t = (0.80 ÷ 0.20) × 250 = 4 × 250 = <b>1000 s</b></code>!</p>
        `,
        finalAnswerHtml: 'Thời gian để 80% lượng <code>C₄H₆</code> chuyển hóa là <code>t = 1000 s</code>.',
        answerCalcHtml: '<code>t = [0.80 ÷ (1 − 0.80)] × 250 s = 4 × 250 s = 1000 s</code>.',
        answerVerifyHtml: 'Thay trực tiếp số cụ thể: <code>(1/0.00400 − 1/0.0200) ÷ 0.200 = (250 − 50) ÷ 0.200 = 200 ÷ 0.200 = 1000 s</code> (khớp 100%).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Hai bẫy lớn của Bài 2:</div>
          <p><b>Bẫy 1:</b> Thay nhầm lượng đã phản ứng <code>0.80[A]₀</code> vào <code>[A]<sub>t</sub></code> thay vì lượng <b>còn lại</b> <code>0.20[A]₀</code> (ra sai <code>62.5 s</code> — ngắn hơn cả thời gian chuyển hóa 50%!).<br/><b>Bẫy 2:</b> Áp nhầm bậc 1 <code>t = 250 × log₂(5) = 580.5 s</code>.</p>
        `
      },

      exam3: {
        title: 'Xấp Xỉ Trạng Thái Dừng Bodenstein & Động Học Xúc Tác Enzyme Michaelis–Menten',
        exam: 'IChO Competition & VChO',
        twistSummary: 'Áp dụng nguyên lý trạng thái dừng d[ES]/dt = 0 cho phức trung gian enzyme – cơ chất để rút ra hằng số KM và tốc độ chuyển hóa ban đầu v₀.',
        answerUnit: 'μM/s',
        answerTolerance: { value: 75.0, relTol: 0.005, absTol: 0.3 },
        answerPlaceholder: 'Nhập tốc độ v₀ theo μM/s (VD: 75)...',
        acceptedAnswers: ['75', '75.0', '75,0'],
        statementHtml: `
          <p>Ở <code>37 °C</code>, một enzyme <code>E</code> xúc tác chuyển hóa cơ chất <code>S</code> thành sản phẩm <code>P</code> thông qua phức trung gian <code>ES</code> theo cơ chế <b>Michaelis–Menten</b>:</p>
          <div class="math-block"><code>E + S</code> ${eqRxn('k₁ / k₋₁')} <code>ES</code> ${rxn('k₂')} <code>E + P</code></div>
          <p>Các hằng số tốc độ sơ cấp đo được lần lượt là: <code>k₁ = 2.0 × 10⁷ M⁻¹·s⁻¹</code>, <code>k₋₁ = 6.0 × 10³ s⁻¹</code> và <code>k₂ = 4.0 × 10³ s⁻¹</code>. Tiến hành thí nghiệm với tổng nồng độ enzyme ban đầu <code>[E]₀ = 2.5 × 10⁻⁸ M</code> và nồng độ cơ chất <code>[S] = 1.5 × 10⁻³ M</code> (với <code>[S] ≫ [E]₀</code>, thỏa mãn hoàn toàn xấp xỉ trạng thái dừng <code>d[ES]/dt = 0</code>).</p>
          <p>Tính tốc độ tạo thành sản phẩm ban đầu <code>v₀ = d[P]/dt</code> (theo đơn vị <code>μM/s</code>, với <code>1 μM = 10⁻⁶ M</code>).</p>
        `,
        hints: [
          'Áp dụng điều kiện trạng thái dừng cho phức trung gian <code>ES</code>: tốc độ sinh ra bằng tổng tốc độ mất đi (cả phân li ngược <code>k₋₁</code> lẫn tạo sản phẩm <code>k₂</code>!): <code>k₁[E][S] = (k₋₁ + k₂)[ES]</code>.',
          'Đặt hằng số Michaelis <code>K<sub>M</sub> = (k₋₁ + k₂) ÷ k₁</code> và thay phương trình bảo toàn tâm enzyme <code>[E] = [E]₀ − [ES]</code> vào để rút ra phương trình Michaelis–Menten: <code>v₀ = k₂[E]₀[S] ÷ (K<sub>M</sub> + [S])</code>.',
          'Thay số tính <code>K<sub>M</sub></code>, tốc độ bão hòa cực đại <code>V<sub>max</sub> = k₂[E]₀</code> rồi đổi <code>v₀</code> ra đơn vị <code>μM/s</code> (nhân <code>M/s</code> với <code>10⁶</code>).'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Chú ý sự khác biệt tinh tế giữa <b>xấp xỉ cân bằng nhanh</b> (chỉ lấy <code>K<sub>d</sub> = k₋₁ / k₁</code> khi <code>k₂ ≪ k₋₁</code>) và <b>xấp xỉ trạng thái dừng Bodenstein – Briggs–Haldane</b> tổng quát (<code>K<sub>M</sub> = (k₋₁ + k₂) / k₁</code>)! Ở đây <code>k₂ = 4000 s⁻¹</code> lớn ngang ngửa <code>k₋₁ = 6000 s⁻¹</code>, nên nếu bỏ sót <code>k₂</code> trong tử số của <code>K<sub>M</sub></code> sẽ sai hoàn toàn!</p>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh hằng số Michaelis KM từ điều kiện trạng thái dừng d[ES]/dt = 0):</b></p>
          <div class="math-block"><code>k₁[E][S] − (k₋₁ + k₂)[ES] = 0</code> ⇒ <code>K<sub>M</sub></code> = ${frac('k₋₁ + k₂', 'k₁')} = ${frac('6.0 × 10³ + 4.0 × 10³', '2.0 × 10⁷')} = 5.0 × 10⁻⁴ M</div>
          <p><b>Bước 2 (Tính tốc độ cực đại Vmax khi toàn bộ enzyme bão hòa cơ chất):</b> Bảo toàn tổng enzyme <code>[E]₀ = [E] + [ES]</code> cho <code>[ES] = [E]₀ · [S] ÷ (K<sub>M</sub> + [S])</code>, nên <code>V<sub>max</sub> = k₂ · [E]₀</code>:</p>
          <div class="math-block"><code>V<sub>max</sub></code> = 4.0 × 10³ s⁻¹ × 2.5 × 10⁻⁸ M = 1.00 × 10⁻⁴ M/s = 100.0 μM/s</div>
          <p><b>Bước 3 (Tính tốc độ ban đầu v₀ tại [S] = 1.5 × 10⁻³ M = 3 · KM):</b></p>
          <div class="math-block"><code>v₀</code> = ${frac('V<sub>max</sub> · [S]', 'K<sub>M</sub> + [S]')} = 100.0 × ${frac('1.5 × 10⁻³', '0.5 × 10⁻³ + 1.5 × 10⁻³')} = 100.0 × ${frac('3', '4')} = <b>75.0 μM/s</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tính qua nghịch đảo Lineweaver–Burk 1/v₀):</b> <code>1/v₀ = 1/V<sub>max</sub> + (K<sub>M</sub> / V<sub>max</sub>)·(1/[S]) = 1/100 + (5×10⁻⁴ / 100) ÷ (1.5×10⁻³) = 0.0100 + 0.003333 = 0.013333 (μM/s)⁻¹ ⇒ v₀ = 1 ÷ (4/300) = <b>75.0 μM/s</b></code>.</p>
        `,
        finalAnswerHtml: 'Tốc độ tạo thành sản phẩm ban đầu là <code>v₀ = 75.0 μM/s</code>.',
        answerCalcHtml: '<code>K<sub>M</sub> = 10⁴ / (2×10⁷) = 0.50 mM</code>; <code>V<sub>max</sub> = 100 μM/s</code> ⇒ <code>v₀ = 100 × 1.5 / (0.5 + 1.5) = 75.0 μM/s</code>.',
        answerVerifyHtml: 'Kiểm tra ý nghĩa vật lý: tại <code>[S] = K<sub>M</sub> = 0.5 mM</code> thì <code>v₀ = 50% V<sub>max</sub></code>; tại <code>[S] = 3 K<sub>M</sub> = 1.5 mM</code> thì <code>75%</code> số phân tử enzyme đang ở dạng phức <code>ES</code> nên <code>v₀ = 75% V<sub>max</sub> = 75.0 μM/s</code>!',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Bỏ quên k₂ trong tử số của KM = (k₋₁ + k₂)/k₁!</div>
          <p>Nếu tính nhầm <code>K<sub>M</sub> = k₋₁ / k₁ = 3.0 × 10⁻⁴ M</code> (xấp xỉ cân bằng nhanh không hợp lệ ở đây vì <code>k₂</code> không hề nhỏ hơn <code>k₋₁</code>!), bạn sẽ ra kết quả sai <code>83.3 μM/s</code>. Ngoài ra khi bảo toàn enzyme <code>[E]₀ = [E] + [ES]</code>, tuyệt đối không bỏ qua <code>[ES]</code> vì tại <code>[S] = 3K<sub>M</sub></code> chính <code>[ES]</code> chiếm tới 75% tổng lượng enzyme!</p>
        `
      },

      exam4: {
        title: 'Động Học Phản Ứng Bậc Nhất Song Song (Kiểm Soát Động Học Hai Nhánh Cạnh Tranh)',
        exam: 'Mendeleev IMChO & IChO',
        twistSummary: 'Trong phản ứng song song A → B (k₁) và A → C (k₂), chất đầu A suy giảm theo hằng số gộp (k₁ + k₂) còn tỉ số sản phẩm [B]/[C] luôn khóa cứng bằng k₁/k₂ tại mọi thời điểm!',
        answerUnit: 'M',
        answerTolerance: { value: 0.150, relTol: 0.006, absTol: 0.002 },
        answerPlaceholder: 'Nhập nồng độ [B] theo M (VD: 0.150)...',
        acceptedAnswers: ['0.15', '0.150', '0,15', '0,150'],
        statementHtml: `
          <p>Ở nhiệt độ không đổi, hợp chất hữu cơ <code>A</code> trong dung dịch phân hủy đồng thời theo hai hướng phản ứng bậc nhất song song không thuận nghịch:</p>
          <div class="math-block">Nhánh 1: <code>A</code> ${rxn('k₁')} <code>B</code> &nbsp; (<code>k₁ = 0.018 phút⁻¹</code>); &nbsp;&nbsp;&nbsp; Nhánh 2: <code>A</code> ${rxn('k₂')} <code>C</code> &nbsp; (<code>k₂ = 0.012 phút⁻¹</code>)</div>
          <p>Tại thời điểm bắt đầu khảo sát <code>t = 0</code>, dung dịch chỉ chứa chất <code>A</code> với nồng độ <code>[A]₀ = 0.500 M</code> (<code>[B]₀ = [C]₀ = 0</code>). Lấy <code>ln 2 = 0.69315</code>.</p>
          <p>Tính nồng độ mol của sản phẩm <code>B</code> trong dung dịch tại thời điểm <code>t = 23.105 phút</code> (theo đơn vị <code>M</code>, làm tròn đến 3 chữ số thập phân).</p>
        `,
        hints: [
          'Viết phương trình tốc độ tiêu thụ tổng cộng của <code>A</code>: <code>−d[A]/dt = k₁[A] + k₂[A] = (k₁ + k₂)[A]</code>! Như vậy <code>A</code> giảm theo quy luật bậc 1 với hằng số tốc độ tổng <code>k<sub>tổng</sub> = k₁ + k₂ = 0.030 phút⁻¹</code>!',
          'Tính nồng độ <code>A</code> đã bị tiêu thụ sau <code>23.105 phút</code>: <code>Δ[A] = [A]₀ · [1 − exp(−k<sub>tổng</sub> · t)]</code> (để ý tích số <code>0.030 × 23.105</code> chính là <code>0.69315 = ln 2</code>!).',
          'Chia tốc độ hai nhánh <code>d[B] / d[C] = k₁ / k₂ = 3 / 2</code> ⇒ Phần mol sản phẩm rơi vào <code>B</code> luôn chiếm <code>k₁ ÷ (k₁ + k₂) = 60%</code> lượng <code>Δ[A]</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Nhiều học sinh sợ hãi tưởng nhánh 1 có chu kỳ bán hủy riêng <code>ln 2 / k₁</code> và nhánh 2 có chu kỳ bán hủy riêng <code>ln 2 / k₂</code> rồi tính riêng từng nhánh (dẫn đến tổng <code>[B] + [C]</code> vượt quá cả <code>[A]₀</code>!). Thực tế hai nhánh cùng rút nước từ <b>một bể chứa chung <code>A</code></b>, nên bể <code>A</code> cạn đi với tốc độ gộp <code>k₁ + k₂</code>, còn lượng nước chảy ra chia cho hai vòi đúng theo tỉ lệ lưu lượng <code>k₁ : k₂</code>!</p>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tích phân nồng độ chất đầu A theo hằng số tốc độ tổng):</b></p>
          <div class="math-block">−${frac('d[A]', 'dt')} = (<code>k₁ + k₂</code>)<code>[A]</code> = 0.030 · <code>[A]</code> ⇒ <code>[A]<sub>t</sub> = [A]₀ · e⁻⁰·⁰³⁰ᵗ</code></div>
          <p>Tại <code>t = 23.105 phút</code>, ta có <code>0.030 × 23.105 = 0.69315 = ln 2</code>, nên <code>[A]<sub>t</sub> = 0.500 × e⁻ˡⁿ² = 0.250 M</code>. Tổng lượng <code>A</code> đã chuyển hóa thành <code>(B + C)</code> là <code>Δ[A] = 0.500 − 0.250 = 0.250 M</code>.</p>
          <p><b>Bước 2 (Phân chia sản phẩm theo tỉ số tốc độ k₁ : k₂):</b> Vì <code>d[B]/dt ÷ d[C]/dt = k₁/k₂</code> và <code>[B]₀ = [C]₀ = 0</code>:</p>
          <div class="math-block">${frac('[B]<sub>t</sub>', '[B]<sub>t</sub> + [C]<sub>t</sub>')} = ${frac('k₁', 'k₁ + k₂')} = ${frac('0.018', '0.018 + 0.012')} = 0.600</div>
          <p><b>Bước 3 (Tính nồng độ chất B tại t = 23.105 phút):</b></p>
          <div class="math-block"><code>[B]<sub>t</sub></code> = 0.600 × 0.250 M = <b>0.150 M</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tích phân trực tiếp phương trình vi phân d[B]/dt = k₁[A]₀ e⁻⁽ᵏ¹⁺ᵏ²⁾ᵗ):</b> Lấy nguyên hàm từ <code>0</code> đến <code>t</code> cho công thức đóng chuẩn mực: <code>[B]<sub>t</sub> = [k₁ / (k₁ + k₂)] · [A]₀ · (1 − e⁻⁽ᵏ¹⁺ᵏ²⁾ᵗ) = (0.018 / 0.030) × 0.500 × (1 − 0.500) = <b>0.150 M</b></code> (và <code>[C]<sub>t</sub> = 0.100 M</code>).</p>
        `,
        finalAnswerHtml: 'Nồng độ sản phẩm <code>B</code> tại <code>t = 23.105 phút</code> là <code>[B] = 0.150 M</code>.',
        answerCalcHtml: '<code>k<sub>tổng</sub> = 0.030 phút⁻¹ ⇒ Δ[A] = 0.500 × (1 − e⁻⁰·⁶⁹³¹⁵) = 0.250 M ⇒ [B] = (0.018 / 0.030) × 0.250 = 0.150 M</code>.',
        answerVerifyHtml: 'Bảo toàn vật chất tại <code>t = 23.105 phút</code>: <code>[A] + [B] + [C] = 0.250 + 0.150 + 0.100 = 0.500 M = [A]₀</code> (khớp tuyệt đối!).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy tử huyệt của Bài 4: Tính [B] = [A]₀ · (1 − e⁻ᵏ¹ᵗ) như thể không có nhánh C!</div>
          <p>Nếu tính <code>[B] = 0.500 × (1 − e⁻⁰·⁰¹⁸×²³·¹⁰⁵) = 0.170 M</code> và <code>[C] = 0.500 × (1 − e⁻⁰·⁰¹²×²³·¹⁰⁵) = 0.121 M</code> thì cộng với <code>[A] = 0.250 M</code> sẽ ra tổng nồng độ <code>0.541 M &gt; 0.500 M</code> (vi phạm bảo toàn nguyên tố!). Luôn phải tích phân với số mũ tổng <code>−(k₁ + k₂)t</code>!</p>
        `
      }
    },

    /* ======================================================================
       404: TÍCH SỐ TAN Ksp, KẾT TỦA PHÂN ĐOẠN & CÂN BẰNG TẠO PHỨC
       ====================================================================== */
    {
      id: 404,
      grade: 4,
      domain: 'analyt',
      curriculumRank: 4,
      traditions: ['vn', 'ru_eu', 'intl'],
      topic: 'Dạng 4: Tích Số Tan Ksp, Kết Tủa Phân Đoạn, Ảnh Hưởng Của pH & Cân Bằng Tạo Phức Cạnh Tranh',
      shortTitle: 'Tích Số Tan Ksp, Kết Tủa Phân Đoạn & Cân Bằng Tạo Phức',
      title: 'Kết Tủa Phân Đoạn Cl⁻ Và Chỉ Thị CrO₄²⁻ Trong Phép Chuẩn Độ Bạc Phương Pháp Mohr',
      exam: 'HSG Quốc Gia VChO & USNCO National',
      stars: 5,
      vizId: 'chem_404_ksp',
      vizTitle: 'Giản Đồ Logarit Kết Tủa Phân Đoạn & Cửa Sổ pH / Tạo Phức Hòa Tan Kết Tủa',
      vizGuideHtml: 'Kéo thanh trượt lượng thuốc thử <code>Ag⁺</code> (hoặc <code>pH</code>) để quan sát thời điểm chạm ngưỡng <code>Ksp₁</code>, đoạn sụt giảm nồng độ ion thứ nhất và khoảnh khắc chỉ thị đỏ gạch <code>Ag₂CrO₄</code> xuất hiện.',
      answerUnit: 'μM',
      answerTolerance: { value: 18.0, relTol: 0.006, absTol: 0.2 },
      answerPlaceholder: 'Nhập nồng độ [Cl⁻] còn lại theo μM (VD: 18.0)...',
      acceptedAnswers: ['18', '18.0', '18,0'],
      statementHtml: `
        <p>Trong phương pháp <b>chuẩn độ kết tủa Mohr</b> xác định ion clorua, bình nón ở <code>25 °C</code> chứa dung dịch gồm <code>NaCl 0.100 M</code> và chất chỉ thị kali cromat <code>K₂CrO₄ 0.0100 M</code>. Nhỏ rất chậm dung dịch <code>AgNO₃</code> đặc (bỏ qua sự biến đổi thể tích dung dịch trong bình) và khuấy đều. Cho tích số tan ở <code>25 °C</code>: <code>K<sub>sp</sub>(AgCl) = 1.80 × 10⁻¹⁰</code> (kết tủa trắng) và <code>K<sub>sp</sub>(Ag₂CrO₄) = 1.00 × 10⁻¹²</code> (kết tủa đỏ gạch).</p>
        <p>Tính nồng độ ion <code>Cl⁻</code> còn sót lại trong dung dịch ngay tại khoảnh khắc kết tủa đỏ gạch <code>Ag₂CrO₄</code> vừa bắt đầu xuất hiện (theo đơn vị <code>μM</code>, với <code>1 μM = 10⁻⁶ mol/L</code>).</p>
      `,
      hints: [
        'Đừng nhìn <code>1.00 × 10⁻¹² &lt; 1.80 × 10⁻¹⁰</code> mà tưởng <code>Ag₂CrO₄</code> kết tủa trước! Hãy tính ngưỡng nồng độ <code>[Ag⁺]</code> cần thiết để từng muối bắt đầu kết tủa vì hai muối có <b>tỉ lệ hợp thức khác nhau</b> (<code>1:1</code> so với <code>2:1</code>)!',
        'Để <code>AgCl</code> bắt đầu kết tủa cần <code>[Ag⁺]₁ = K<sub>sp</sub>(AgCl) ÷ 0.100 = 1.80 × 10⁻⁹ M</code>. Để <code>Ag₂CrO₄</code> bắt đầu kết tủa cần <code>[Ag⁺]₂ = √[K<sub>sp</sub>(Ag₂CrO₄) ÷ [CrO₄²⁻]]</code> (nhớ lấy căn bậc hai vì có <code>[Ag⁺]²</code>!).',
        'Tại thời điểm <code>[Ag⁺]</code> vừa chạm ngưỡng <code>[Ag⁺]₂</code>, hai kết tủa cùng nằm cân bằng với dung dịch nên <code>[Cl⁻] = K<sub>sp</sub>(AgCl) ÷ [Ag⁺]₂</code>. Đổi ra <code>μM</code> (nhân <code>10⁶</code>).'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Đây là cái bẫy trực giác nổi tiếng nhất của chương Tích số tan! Hằng số <code>K<sub>sp</sub>(AgCl)</code> có thứ nguyên <code>M²</code> còn <code>K<sub>sp</sub>(Ag₂CrO₄)</code> có thứ nguyên <code>M³</code> — hai đại lượng khác thứ nguyên thì <b>tuyệt đối không được so sánh độ lớn trực tiếp với nhau</b>! Nhờ mũ bình phương trong <code>[Ag⁺]²[CrO₄²⁻]</code>, <code>Ag₂CrO₄</code> đòi hỏi nồng độ <code>[Ag⁺] = 10⁻⁵ M</code> cao gấp hơn <code>5500</code> lần ngưỡng kết tủa của <code>AgCl</code> (<code>1.8 × 10⁻⁹ M</code>), nhờ đó <code>99.982%</code> lượng <code>Cl⁻</code> đã kết tủa sạch trước khi vệt màu đỏ gạch đầu tiên báo điểm dừng chuẩn độ!</p>
      `,
      solutions: [
        {
          tab: 'Cách 1: So sánh ngưỡng [Ag⁺] ★',
          title: 'Xác định trình tự kết tủa và nồng độ đồng bão hòa',
          bodyHtml: `
            <p><b>Bước 1 (Kiểm tra ngưỡng [Ag⁺] bắt đầu xuất hiện của hai kết tủa):</b></p>
            <div class="math-block">• Với <code>AgCl</code>: <code>[Ag⁺]₁</code> = ${frac('K<sub>sp</sub>(AgCl)', '[Cl⁻]₀')} = ${frac('1.80 × 10⁻¹⁰', '0.100')} = 1.80 × 10⁻⁹ M<br/>• Với <code>Ag₂CrO₄</code>: <code>[Ag⁺]₂</code> = √${frac('K<sub>sp</sub>(Ag₂CrO₄)', '[CrO₄²⁻]₀')} = √${frac('1.00 × 10⁻¹²', '0.0100')} = 1.00 × 10⁻⁵ M</div>
            <p>Vì <code>[Ag⁺]₁ ≪ [Ag⁺]₂</code> nên kết tủa trắng <code>AgCl</code> xuất hiện trước rất xa.</p>
            <p><b>Bước 2 (Tính [Cl⁻] còn lại khi Ag⁺ tăng tới chạm ngưỡng [Ag⁺]₂ = 1.00 × 10⁻⁵ M):</b> Dung dịch lúc này bão hòa đối với <code>AgCl</code>:</p>
            <div class="math-block"><code>[Cl⁻]</code> = ${frac('K<sub>sp</sub>(AgCl)', '[Ag⁺]₂')} = ${frac('1.80 × 10⁻¹⁰', '1.00 × 10⁻⁵')} = 1.80 × 10⁻⁵ M = <b>18.0 μM</b></div>
          `
        },
        {
          tab: 'Cách 2: Cân bằng trao đổi kết tủa',
          title: 'Ghép phương trình dị thể 2AgCl(r) + CrO₄²⁻ ⇌ Ag₂CrO₄(r) + 2Cl⁻',
          bodyHtml: `
            <p><b>Bước 1 (Tính hằng số cân bằng trao đổi anion K<sub>ex</sub>):</b></p>
            <div class="math-block"><code>K<sub>ex</sub></code> = ${frac('[Cl⁻]²', '[CrO₄²⁻]')} = ${frac('[K<sub>sp</sub>(AgCl)]²', 'K<sub>sp</sub>(Ag₂CrO₄)')} = ${frac('(1.80 × 10⁻¹⁰)²', '1.00 × 10⁻¹²')} = 3.24 × 10⁻⁸</div>
            <p><b>Bước 2 (Tính [Cl⁻] khi hai pha rắn bắt đầu cùng tồn tại ở [CrO₄²⁻] = 0.0100 M):</b></p>
            <div class="math-block"><code>[Cl⁻]</code> = √(<code>K<sub>ex</sub> · [CrO₄²⁻]</code>) = √(3.24 × 10⁻⁸ × 0.0100) = 1.80 × 10⁻⁵ M = <b>18.0 μM</b></div>
          `
        },
        {
          tab: 'Cách 3: Giản đồ logarit pAg',
          title: 'Đọc trực tiếp trên trục pAg = −log₁₀[Ag⁺]',
          bodyHtml: `
            <p><b>Bước 1 (Tính pAg tại điểm cuối chỉ thị):</b> Từ <code>2·pAg + pCrO₄ = pK<sub>sp</sub>(Ag₂CrO₄) = 12.00</code> và <code>pCrO₄ = 2.00</code> suy ra <code>pAg = (12.00 − 2.00) ÷ 2 = 5.00</code>.</p>
            <p><b>Bước 2 (Thay pAg = 5.00 vào đường thẳng cân bằng AgCl):</b> <code>pCl = pK<sub>sp</sub>(AgCl) − pAg = 9.7447 − 5.00 = 4.7447 ⇒ [Cl⁻] = 10⁻⁴·⁷⁴⁴⁷ = 1.80 × 10⁻⁵ M = <b>18.0 μM</b></code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Nồng độ ion <code>Cl⁻</code> còn sót lại khi chỉ thị đỏ gạch xuất hiện chỉ là <code>18.0 μM</code> (<code>1.80 × 10⁻⁵ M</code>, đạt hiệu suất kết tủa <code>99.982%</code>).',
      answerCalcHtml: '<code>[Ag⁺]₂ = √(10⁻¹² / 0.01) = 10⁻⁵ M ⇒ [Cl⁻] = (1.80×10⁻¹⁰ ÷ 10⁻⁵) × 10⁶ = 18.0 μM</code>.',
      answerVerifyHtml: 'Cả 3 cách độc lập (Ngưỡng <code>[Ag⁺]</code>, Cân bằng trao đổi hai pha rắn, và Trục logarit <code>pAg</code>) đều cho đúng <code>18.0 μM</code>.',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <p><b>1. So sánh trực tiếp hai trị số Ksp khác bậc hợp thức:</b> Kết luận <code>Ag₂CrO₄</code> kết tủa trước vì <code>10⁻¹² &lt; 1.8×10⁻¹⁰</code> là lỗi sai kinh điển nhất trong các đề thi Hóa phân tích!</p>
        <p><b>2. Bẫy môi trường pH thực hành của chuẩn độ Mohr:</b> Phương pháp Mohr chỉ dùng được trong vùng <code>6.5 ≤ pH ≤ 10</code>! Nếu <code>pH &lt; 6.5</code> thì <code>CrO₄²⁻</code> bị proton hóa thành <code>HCrO₄⁻ / Cr₂O₇²⁻</code> không kết tủa được <code>Ag₂CrO₄</code>; nếu <code>pH &gt; 10</code> thì chính <code>Ag⁺</code> kết tủa mất thành <code>Ag₂O</code> đen nâu!</p>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Trong thực tế nếu xét cả sự pha loãng gấp đôi thể tích khi nhỏ dung dịch <code>AgNO₃ 0.100 M</code> bằng thể tích <code>NaCl 0.100 M</code>, nồng độ chỉ thị <code>[CrO₄²⁻]</code> lúc cuối giảm còn <code>0.0050 M</code> nên các phòng lab chuẩn thường pha sẵn <code>K₂CrO₄</code> sao cho tại điểm tương đương <code>[CrO₄²⁻] ≈ 0.005–0.01 M</code> để điểm dừng trùng khít điểm tương đương lý thuyết <code>[Ag⁺] = √K<sub>sp</sub>(AgCl) = 1.34 × 10⁻⁵ M</code>!</p>
      `,

      exam2: {
        title: 'Hòa Tan Kết Tủa AgCl Bằng Phức Điamminbạc(I) (Cân Bằng Ghép Ksp × β₂)',
        exam: 'HSG Quốc Gia VChO & IChO Preparatory',
        twistSummary: 'Tổ hợp hai cân bằng ngược chiều (Ksp rất nhỏ × hằng số bền phức β₂ lớn) kèm bẫy bảo toàn tổng nồng độ NH₃ (gồm cả NH₃ tự do lúc cân bằng + NH₃ đã nằm trong phức)!',
        answerUnit: 'M',
        answerTolerance: { value: 0.62, relTol: 0.01, absTol: 0.006 },
        answerPlaceholder: 'Nhập nồng độ NH₃ tối thiểu C₀ theo M (VD: 0.62)...',
        acceptedAnswers: ['0.62', '0,62', '0.619', '0,619'],
        statementHtml: `
          <p>Ở <code>25 °C</code>, bạc clorua có tích số tan <code>K<sub>sp</sub>(AgCl) = 1.80 × 10⁻¹⁰</code>, còn ion phức điamminbạc(I) <code>[Ag(NH₃)₂]⁺</code> có hằng số bền tổng cộng <code>β₂ = 1.60 × 10⁷</code> (ứng với cân bằng <code>Ag⁺ + 2NH₃</code> ${eqRxn('')} <code>[Ag(NH₃)₂]⁺</code>; bỏ qua sự tạo phức bậc một <code>[Ag(NH₃)]⁺</code> và sự bazơ hóa rất yếu của <code>NH₃</code> với nước). Người ta cần hòa tan hoàn toàn <code>0.0300 mol AgCl</code> rắn vào <code>1.00 L</code> dung dịch amoniac có nồng độ ban đầu <code>C₀</code> (xem thể tích dung dịch không đổi bằng <code>1.00 L</code>).</p>
          <p>Tính nồng độ ban đầu tối thiểu <code>C₀</code> của dung dịch <code>NH₃</code> cần dùng để hòa tan vừa hết <code>0.0300 mol AgCl</code> (theo đơn vị <code>M</code>, làm tròn đến 2 chữ số thập phân).</p>
        `,
        hints: [
          'Nhân hai cân bằng lại với nhau để được phản ứng hòa tan kết tủa tổng quát: <code>AgCl(r) + 2NH₃(dd) ⇌ [Ag(NH₃)₂]⁺(dd) + Cl⁻(dd)</code> có hằng số cân bằng <code>K = K<sub>sp</sub> · β₂</code>!',
          'Khi <code>0.0300 mol AgCl</code> vừa tan hết hạt rắn cuối cùng trong <code>1.00 L</code>, nồng độ sản phẩm trong dung dịch là <code>[[Ag(NH₃)₂]⁺] ≈ 0.0300 M</code> và <code>[Cl⁻] = 0.0300 M</code>. Thay vào biểu thức <code>K</code> để giải ra nồng độ <code>[NH₃]<sub>cb</sub></code> còn tự do lúc cân bằng!',
          '<b>Cảnh báo bẫy cuối:</b> <code>[NH₃]<sub>cb</sub></code> mới chỉ là lượng <code>NH₃</code> <i>còn dư tự do</i> để giữ phức không bị phân hủy ngược! Nồng độ <code>C₀</code> ban đầu phải cộng thêm lượng <code>NH₃</code> đã chui vào trong <code>0.0300 M</code> phức chất: <code>C₀ = [NH₃]<sub>cb</sub> + 2 × 0.0300</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Vì <code>K = K<sub>sp</sub> · β₂ = 2.88 × 10⁻³</code> không quá lớn (<code>√K ≈ 0.0537</code>), để hòa tan được <code>0.030 M AgCl</code> ta bắt buộc phải dùng một lượng <code>NH₃</code> dư đáng kể (gấp hơn 10 lần lượng hợp thức!) nhằm đẩy cân bằng sang phải theo nguyên lý Le Chatelier. Đây chính là lý do trong phòng thí nghiệm, <code>AgCl</code> tan dễ trong <code>NH₃</code> loãng/vừa, <code>AgBr</code> chỉ tan trong <code>NH₃</code> đặc nóng, còn <code>AgI</code> (<code>K<sub>sp</sub> = 8.5×10⁻¹⁷</code>) hoàn toàn không tan trong <code>NH₃</code> mà phải dùng <code>CN⁻</code> hoặc <code>S₂O₃²⁻</code>!</p>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Thiết lập cân bằng ghép hòa tan AgCl trong NH₃):</b> Cộng hai phương trình <code>AgCl(r) ⇌ Ag⁺ + Cl⁻</code> (<code>K<sub>sp</sub></code>) và <code>Ag⁺ + 2NH₃ ⇌ [Ag(NH₃)₂]⁺</code> (<code>β₂</code>):</p>
          <div class="math-block"><code>AgCl(r) + 2NH₃(dd)</code> ${eqRxn('K')} <code>[Ag(NH₃)₂]⁺(dd) + Cl⁻(dd)</code><br/><code>K = K<sub>sp</sub> · β₂</code> = (1.80 × 10⁻¹⁰) × (1.60 × 10⁷) = 2.88 × 10⁻³</div>
          <p><b>Bước 2 (Tính nồng độ [NH₃] tự do tại giới hạn vừa tan hết 0.0300 mol AgCl trong 1.00 L):</b> Vì <code>[Ag⁺] = K<sub>sp</sub> ÷ 0.0300 = 6.0 × 10⁻⁹ M ≪ 0.0300 M</code>, toàn bộ bạc tan ra nằm ở dạng phức <code>[[Ag(NH₃)₂]⁺] = 0.0300 M</code> cùng <code>[Cl⁻] = 0.0300 M</code>:</p>
          <div class="math-block"><code>K</code> = ${frac('(0.0300)²', '[NH₃]²')} = 2.88 × 10⁻³ ⇒ <code>[NH₃]</code> = ${frac('0.0300', '√(2.88 × 10⁻³)')} = ${frac('0.0300', '0.053666')} = 0.55902 M</div>
          <p><b>Bước 3 (Bảo toàn nồng độ amoniac tổng cộng C₀):</b></p>
          <div class="math-block"><code>C₀</code> = <code>[NH₃]</code> + 2 · <code>[[Ag(NH₃)₂]⁺]</code> = 0.55902 + 2 × 0.0300 = 0.61902 M ≈ <b>0.62 M</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Giải trực tiếp đặt ẩn C₀ từ bảng cân bằng ICE):</b> Bắt đầu từ <code>C₀ M NH₃</code>, phản ứng hòa tan <code>0.0300 M AgCl</code> tiêu tốn <code>2 × 0.0300 = 0.0600 M NH₃</code>, để lại <code>(C₀ − 0.0600) M NH₃</code> tự do lúc cân bằng. Phương trình <code>0.0300 / (C₀ − 0.0600) = √(2.88 × 10⁻³) = 0.053666</code> cho ngay <code>C₀ = 0.0600 + 0.55902 = 0.6190 M ≈ <b>0.62 M</b></code> (bảng ICE tự động chống quên <code>+0.0600 M</code>!).</p>
        `,
        finalAnswerHtml: 'Nồng độ <code>NH₃</code> ban đầu tối thiểu cần dùng là <code>C₀ = 0.62 M</code> (chính xác <code>0.619 M</code>).',
        answerCalcHtml: '<code>K = 2.88×10⁻³</code> ⇒ <code>C₀ = 0.0300 / √(2.88×10⁻³) + 2(0.0300) = 0.5590 + 0.0600 = 0.619 M ≈ 0.62 M</code>.',
        answerVerifyHtml: 'Ngược lại, độ tan của <code>AgCl</code> trong dung dịch <code>NH₃ 0.619 M</code> là <code>S / (0.619 − 2S) = 0.053666 ⇒ S = 0.619 × 0.053666 ÷ (1 + 2×0.053666) = 0.0300 M</code> (khớp 100%!).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Dừng lại ở [NH₃] cân bằng = 0.56 M mà quên cộng 2 × 0.0300 M!</div>
          <p>Hơn một nửa số bài thi VChO bị trừ điểm ở bước cuối cùng này vì quên phân biệt giữa nồng độ cân bằng <code>[NH₃] = 0.559 M</code> và tổng nồng độ gốc ban đầu <code>C₀ = [NH₃] + 2S = 0.619 M</code>! Lập bảng 3 dòng <i>Ban đầu – Phản ứng – Cân bằng</i> theo ẩn <code>C₀</code> ở Cách 2 là thói quen miễn nhiễm 100% với bẫy này.</p>
        `
      },

      exam3: {
        title: 'Ảnh Hưởng Của Môi Trường Đệm Axit (pH = 3.00) Đến Độ Tan Của Khoáng Vật CaF₂',
        exam: 'Mendeleev IMChO & HSG Quốc Gia VChO',
        twistSummary: 'Khi anion của kết tủa là bazơ liên hợp của axit yếu (F⁻ + H⁺ ⇌ HF), môi trường axit kéo F⁻ thành HF làm tăng mạnh độ tan biểu kiến theo hệ số α(F⁻)!',
        answerUnit: 'mmol/L',
        answerTolerance: { value: 0.398, relTol: 0.012, absTol: 0.005 },
        answerPlaceholder: 'Nhập độ tan S theo mmol/L (VD: 0.398)...',
        acceptedAnswers: ['0.398', '0,398', '0.40', '0,40'],
        statementHtml: `
          <p>Khoáng vật fluorite (<code>CaF₂</code>) có tích số tan ở <code>25 °C</code> là <code>K<sub>sp</sub> = 3.90 × 10⁻¹¹</code>. Biết axit flohiđric <code>HF</code> là một axit yếu có hằng số phân li <code>Kₐ = 6.50 × 10⁻⁴</code> ở <code>25 °C</code>. Cho lượng dư bột <code>CaF₂</code> rắn nguyên chất vào một dung dịch đệm có đệm năng lớn được ghim cố định tại <code>pH = 3.00</code> (tức nồng độ cân bằng <code>[H⁺] = 1.00 × 10⁻³ M</code> giữ nguyên không đổi trong suốt quá trình hòa tan; các thành phần của hệ đệm không tạo phức hay kết tủa với <code>Ca²⁺</code>).</p>
          <p>Tính độ tan mol cân bằng <code>S</code> của <code>CaF₂</code> trong dung dịch đệm <code>pH = 3.00</code> trên (theo đơn vị <code>mmol/L</code>, với <code>1 mmol/L = 10⁻³ mol/L</code>, làm tròn đến 3 chữ số thập phân).</p>
        `,
        hints: [
          'Gọi <code>S (mol/L)</code> là độ tan mol của <code>CaF₂</code>: khi đó <code>[Ca²⁺] = S</code>, còn tổng nồng độ mọi dạng chứa flo tan trong dung dịch phải tuân theo bảo toàn hợp thức: <code>C<sub>F</sub> = [F⁻] + [HF] = 2S</code>!',
          'Biểu diễn <code>[HF]</code> theo <code>[F⁻]</code> từ hằng số axit: <code>[HF] = ([H⁺] ÷ Kₐ) · [F⁻]</code> ⇒ <code>2S = [F⁻] · (1 + [H⁺]/Kₐ)</code>!',
          'Rút <code>[F⁻] = 2S ÷ (1 + [H⁺]/Kₐ)</code> thế vào <code>K<sub>sp</sub> = [Ca²⁺] · [F⁻]²</code> để giải ra <code>S</code> theo <code>mol/L</code> rồi nhân <code>1000</code> để đổi sang <code>mmol/L</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Trong nước trung tính (<code>pH = 7</code>), <code>[H⁺]/Kₐ ≈ 1.5 × 10⁻⁴ ≪ 1</code> nên <code>F⁻</code> hầu như không bị proton hóa, độ tan của <code>CaF₂</code> chỉ là <code>S₀ = ∛(K<sub>sp</sub> / 4) = 0.214 mmol/L</code>. Nhưng khi giảm xuống <code>pH = 3.00</code> (như mưa axit hay dịch dạ dày), hơn <code>60%</code> lượng <code>F⁻</code> vừa tan ra bị proton bắt thành phân tử <code>HF</code>, kéo cân bằng hòa tan dịch mạnh sang phải làm độ tan tăng gần gấp đôi lên <code>0.398 mmol/L</code>!</p>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính phân số mol dạng tự do α<sub>F⁻</sub> ở pH = 3.00):</b> Gọi <code>S (mol/L)</code> là độ tan của <code>CaF₂</code>. Ta có <code>[Ca²⁺] = S</code> và bảo toàn nồng độ flo <code>[F⁻] + [HF] = 2S</code>. Với <code>[H⁺] = 1.00 × 10⁻³ M</code>:</p>
          <div class="math-block">2<code>S</code> = <code>[F⁻]</code> · (1 + ${frac('[H⁺]', 'Kₐ')}) = <code>[F⁻]</code> · (1 + ${frac('1.00 × 10⁻³', '6.50 × 10⁻⁴')}) = 2.53846 · <code>[F⁻]</code></div>
          <p><b>Bước 2 (Thay [Ca²⁺] = S và [F⁻] = 2S / 2.53846 vào tích số tan Ksp):</b></p>
          <div class="math-block"><code>K<sub>sp</sub></code> = <code>[Ca²⁺] · [F⁻]²</code> = <code>S</code> · (${frac('2S', '2.53846')})² = ${frac('4 · S³', '6.44379')} = 3.90 × 10⁻¹¹</div>
          <p><b>Bước 3 (Giải căn bậc ba tìm S và đổi sang mmol/L):</b></p>
          <div class="math-block"><code>S³</code> = ${frac('3.90 × 10⁻¹¹ × 6.44379', '4')} = 6.2827 × 10⁻¹¹ ⇒ <code>S</code> = 3.9754 × 10⁻⁴ mol/L ≈ <b>0.398 mmol/L</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Công thức tích số tan điều kiện Ksp'):</b> Ở <code>pH</code> cố định, định nghĩa tích số tan điều kiện <code>K<sub>sp</sub>' = [Ca²⁺] · (C<sub>F</sub>)² = K<sub>sp</sub> · (1 + [H⁺]/Kₐ)² = 3.90 × 10⁻¹¹ × (2.53846)² = 2.5131 × 10⁻¹⁰</code>. Khi đó hệt như muối không thủy phân: <code>4S³ = K<sub>sp</sub>' ⇒ S = ∛(2.5131 × 10⁻¹⁰ ÷ 4) = 3.975 × 10⁻⁴ M ≈ <b>0.398 mmol/L</b></code>!</p>
        `,
        finalAnswerHtml: 'Độ tan của <code>CaF₂</code> ở <code>pH = 3.00</code> là <code>S = 0.398 mmol/L</code> (tăng <code>1.86</code> lần so với trong nước nguyên chất).',
        answerCalcHtml: '<code>S = ∛[3.90×10⁻¹¹ × (1 + 10⁻³ / 6.50×10⁻⁴)² ÷ 4] × 1000 = 0.398 mmol/L</code>.',
        answerVerifyHtml: 'Ngược lại chính là cơ chế kem đánh răng chứa Flo bảo vệ men răng: đổi <code>OH⁻</code> trong hydroxyapatit men răng thành fluoroapatit có <code>pKₐ(HF) = 3.19</code> thấp hơn hẳn photphat/cacbonat, giúp men răng chịu đựng được môi trường axit <code>pH 4.5–5.5</code> do vi khuẩn lên men đường sinh ra!',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Quên hệ số 2 trong C<sub>F</sub> = 2S (dẫn tới quên chia 4 trong 4S³)!</div>
          <p>Một phân tử <code>CaF₂</code> tan ra giải phóng <code>1</code> ion <code>Ca²⁺</code> nhưng tới <b><code>2</code> tiểu phân chứa Flo</b> (<code>[F⁻] + [HF] = 2S</code>), khi bình phương lên sẽ xuất hiện nhân tử <code>2² = 4</code>. Quên nhân tử <code>4</code> làm kết quả vọt sai lên <code>0.631 mmol/L</code>!</p>
        `
      },

      exam4: {
        title: 'Độ Rộng Cửa Sổ pH Tách Chọn Lọc Hoàn Toàn Ion Fe³⁺ Khỏi Dung Dịch Mg²⁺',
        exam: 'Đề HSG Quốc Gia VChO Ngày 1 & IChO',
        twistSummary: 'Bài toán thiết kế quy trình thủy luyện tách hai cation kim loại: tìm khoảng [pH(min), pH(max)] sao cho cation thứ nhất kết tủa hoàn toàn (≤ 10⁻⁶ M) trước khi cation thứ hai chạm ngưỡng kết tủa!',
        answerUnit: '',
        answerTolerance: { value: 5.67, relTol: 0.005, absTol: 0.02 },
        answerPlaceholder: 'Nhập độ rộng cửa sổ ΔpH (VD: 5.67)...',
        acceptedAnswers: ['5.67', '5,67'],
        statementHtml: `
          <p>Một dung dịch thủy luyện quặng ở <code>25 °C</code> (<code>K<sub>w</sub> = 1.00 × 10⁻¹⁴</code>) chứa đồng thời hai cation kim loại <code>Fe³⁺ 0.0100 M</code> và <code>Mg²⁺ 0.100 M</code>. Cho tích số tan ở <code>25 °C</code>: <code>K<sub>sp</sub>(Fe(OH)₃) = 1.00 × 10⁻³⁸</code> và <code>K<sub>sp</sub>(Mg(OH)₂) = 1.00 × 10⁻¹¹</code>. Trong hóa học phân tích định lượng, một ion kim loại được xem là đã <b>kết tủa hoàn toàn</b> khi nồng độ còn lại của nó trong dung dịch giảm xuống <code>≤ 1.00 × 10⁻⁶ M</code>. Người ta điều chỉnh tăng dần <code>pH</code> của dung dịch (coi thể tích dung dịch không đổi) vào vùng cửa sổ <code>pH<sub>min</sub> ≤ pH &lt; pH<sub>max</sub></code> sao cho <code>Fe³⁺</code> đã kết tủa hoàn toàn thành <code>Fe(OH)₃</code> nhưng <code>Mg(OH)₂</code> vẫn chưa bắt đầu kết tủa.</p>
          <p>Tính độ rộng cửa sổ tách chọn lọc <code>ΔpH = pH<sub>max</sub> − pH<sub>min</sub></code> (làm tròn đến 2 chữ số thập phân).</p>
        `,
        hints: [
          'Cận dưới <code>pH<sub>min</sub></code> là giá trị <code>pH</code> tại đó nồng độ <code>Fe³⁺</code> đã hạ xuống đúng ngưỡng kết tủa hoàn toàn <code>[Fe³⁺] = 1.00 × 10⁻⁶ M</code> (chứ KHÔNG phải nồng độ ban đầu <code>0.0100 M</code>!): tính <code>[OH⁻]₁ = ∛[K<sub>sp</sub>(Fe(OH)₃) ÷ 10⁻⁶]</code> rồi suy ra <code>pH<sub>min</sub></code>.',
          'Cận trên <code>pH<sub>max</sub></code> là giá trị <code>pH</code> tại đó <code>Mg(OH)₂</code> vừa chạm ngưỡng bắt đầu kết tủa từ nồng độ ban đầu <code>[Mg²⁺]₀ = 0.100 M</code>: tính <code>[OH⁻]₂ = √[K<sub>sp</sub>(Mg(OH)₂) ÷ 0.100]</code> rồi suy ra <code>pH<sub>max</sub></code>.',
          'Lấy hiệu số <code>ΔpH = pH<sub>max</sub> − pH<sub>min</sub></code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Để tách sạch hai ion bằng kết tủa hiđroxit, ta không quan tâm <code>Fe(OH)₃</code> <i>bắt đầu</i> kết tủa ở đâu (<code>pH = 2.00</code>), mà quan tâm lúc <code>Fe(OH)₃</code> <i>kết thúc kết tủa hoàn toàn</i> (<code>pH<sub>min</sub> = 3.33</code>) có nằm thấp hơn điểm <code>Mg(OH)₂</code> <i>bắt đầu kết tủa</i> (<code>pH<sub>max</sub> = 9.00</code>) hay không! Khoảng cách mênh mông <code>ΔpH = 5.67</code> đơn vị pH cho phép dùng ngay bột <code>MgO</code> hoặc đệm amoniac <code>NH₃ + NH₄Cl</code> (<code>pH ≈ 8.5</code>) để lọc bỏ sạch <code>100%</code> tạp chất sắt ra khỏi muối magie!</p>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính pH<sub>min</sub> để Fe³⁺ kết tủa hoàn toàn xuống còn [Fe³⁺] = 1.00 × 10⁻⁶ M):</b></p>
          <div class="math-block"><code>[OH⁻]₁</code> = ∛${frac('K<sub>sp</sub>(Fe(OH)₃)', '1.00 × 10⁻⁶')} = ∛(1.00 × 10⁻³²) = 10⁻³²/³ M<br/><code>pOH₁</code> = ${frac('32', '3')} ≈ 10.6667 ⇒ <code>pH<sub>min</sub></code> = 14.00 − 10.6667 = 3.3333</div>
          <p><b>Bước 2 (Tính pH<sub>max</sub> ngay sát ngưỡng Mg²⁺ 0.100 M bắt đầu kết tủa):</b></p>
          <div class="math-block"><code>[OH⁻]₂</code> = √${frac('K<sub>sp</sub>(Mg(OH)₂)', '0.100')} = √(1.00 × 10⁻¹⁰) = 1.00 × 10⁻⁵ M<br/><code>pOH₂</code> = 5.00 ⇒ <code>pH<sub>max</sub></code> = 14.00 − 5.00 = 9.00</div>
          <p><b>Bước 3 (Tính độ rộng cửa sổ pH tách chọn lọc):</b></p>
          <div class="math-block"><code>ΔpH</code> = <code>pH<sub>max</sub> − pH<sub>min</sub></code> = 9.00 − 3.3333 = 5.6667 ≈ <b>5.67</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Trừ trực tiếp qua pOH không cần qua trung gian 14.00):</b> Vì <code>pH = 14 − pOH</code> nên <code>ΔpH = pH<sub>max</sub> − pH<sub>min</sub> = pOH₁ − pOH₂ = (32/3) − 5 = 17/3 ≈ <b>5.67</b></code> (thậm chí không phụ thuộc vào giá trị <code>K<sub>w</sub></code> ở nhiệt độ khảo sát!).</p>
        `,
        finalAnswerHtml: 'Độ rộng cửa sổ pH tách chọn lọc hoàn toàn <code>Fe³⁺</code> khỏi <code>Mg²⁺</code> là <code>ΔpH = 5.67</code> (vùng <code>pH</code> từ <code>3.33</code> đến <code>9.00</code>).',
        answerCalcHtml: '<code>pH<sub>min</sub> = 14 − 32/3 = 3.333</code>; <code>pH<sub>max</sub> = 14 − 5.00 = 9.000 ⇒ ΔpH = 17/3 ≈ 5.67</code>.',
        answerVerifyHtml: 'Kiểm tra tại tâm cửa sổ <code>pH = 6.00</code> (<code>[OH⁻] = 10⁻⁸ M</code>): <code>[Fe³⁺] = 10⁻³⁸ / 10⁻²⁴ = 10⁻¹⁴ M ≪ 10⁻⁶ M</code> (sắt đã sạch tuyệt đối), trong khi <code>[Mg²⁺][OH⁻]² = 0.1 × 10⁻¹⁶ = 10⁻¹⁷ ≪ 10⁻¹¹</code> (magie hoàn toàn chưa kết tủa!).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Tính nhầm pH<sub>min</sub> tại điểm Fe(OH)₃ BẮT ĐẦU kết tủa (0.0100 M) thay vì KẾT TỦA HOÀN TOÀN (10⁻⁶ M)!</div>
          <p>Tại <code>[Fe³⁺]₀ = 0.0100 M</code> ta có <code>pH<sub>bắt đầu</sub> = 2.00</code> (khi đó mới chỉ rớt hạt kết tủa đầu tiên, còn tới 99.99% sắt chưa tách!). Cửa sổ <i>tách hoàn toàn</i> bắt buộc phải tính từ <code>pH<sub>min</sub> = 3.33</code> (khi <code>[Fe³⁺] = 10⁻⁶ M</code>), không phải từ <code>2.00</code>!</p>
        `
      }
    },

    /* ======================================================================
       405: THỦY PHÂN PEPTIT, VÒNG HAWORTH ĐƯỜNG & TỔNG HỢP HỮU CƠ ĐA BƯỚC
       ====================================================================== */
    {
      id: 405,
      grade: 4,
      domain: 'org',
      curriculumRank: 5,
      traditions: ['vn', 'uk_eu', 'intl'],
      topic: 'Dạng 5: Giải Trình Tự Peptit Bằng Enzyme, Vòng Haworth Cacbohidrat & Tổng Hợp Đa Bước',
      shortTitle: 'Thủy Phân Peptit, Vòng Haworth Đường & Tổng Hợp Hữu Cơ Đa Bước',
      title: 'Giải Mã Trình Tự Hexapeptit Sinh Học Bằng Thoái Phân Edman, Trypsin & Chymotrypsin',
      exam: 'IChO Competition & Đề HSG Quốc Gia VChO Ngày 2',
      stars: 5,
      vizId: 'chem_405_peptid',
      vizTitle: 'Bản Đồ Cắt Chọn Lọc Liên Kết Peptit (Edman / Trypsin / Chymotrypsin) & Vòng Haworth Anome',
      vizGuideHtml: 'Nhấp chọn chế độ <b>Giải Trình Tự Peptit</b> hoặc <b>Quay Hỗ Biến Vòng Haworth</b> và kéo thanh trượt tiến trình để quan sát nhát cắt đặc hiệu đầu C của <code>Lys, Phe</code> và cân bằng mở–đóng vòng <code>α ↔ β</code>.',
      answerUnit: '',
      answerPlaceholder: 'Nhập mã 6 chữ số trình tự từ đầu N đến đầu C...',
      acceptedAnswers: ['364251'],
      statementHtml: `
        <p>Một hexapeptit mạch hở <code>X</code> được tạo thành từ <code>6</code> gốc α-amino axit khác nhau gồm: <code>Gly</code>, <code>Ala</code>, <code>Val</code>, <code>Lys</code>, <code>Glu</code> và <code>Phe</code>. Để xác định trình tự chính xác từ <b>đầu N</b> (mang nhóm <code>–NH₂</code> tự do) đến <b>đầu C</b> (mang nhóm <code>–COOH</code> tự do), người ta thực hiện 4 thí nghiệm sinh hóa đặc hiệu:</p>
        <p>1) <b>Thoái phân Edman</b> (với phenyl isothioxianat <code>C₆H₅–N=C=S</code> cắt chọn lọc duy nhất amino axit ở đầu <b>N</b>) thu được dẫn xuất PTH của <b><code>Val</code></b>.<br/>2) Thủy phân <code>X</code> bằng enzyme <b>Trypsin</b> (chỉ cắt liên kết peptit ở phía nhóm cacboxyl <code>–CO–</code> của amino axit kiềm <code>Lys</code> hoặc <code>Arg</code>) thu được hai mảnh tripeptit <code>T₁</code> và <code>T₂</code>.<br/>3) Thủy phân <code>X</code> bằng enzyme <b>Chymotrypsin</b> (chỉ cắt liên kết peptit ở phía nhóm cacboxyl <code>–CO–</code> của amino axit thơm <code>Phe, Tyr, Trp</code>) thu được một đipeptit <code>C₁</code> (có chứa <code>Val</code>) và một tetrapeptit <code>C₂</code>.<br/>4) Thủy phân axit không hoàn toàn mảnh <code>T₂</code> thu được hỗn hợp chứa hai đipeptit <code>Ala–Glu</code> và <code>Glu–Gly</code>.</p>
        <p>Gán mã chữ số cho 6 amino axit theo thứ tự: <code>Gly = 1</code>, <code>Ala = 2</code>, <code>Val = 3</code>, <code>Lys = 4</code>, <code>Glu = 5</code>, <code>Phe = 6</code>.</p>
        <p>Hãy xác định mã số gồm 6 chữ số biểu diễn đúng trình tự từ <b>đầu N đến đầu C</b> của hexapeptit <code>X</code>.</p>
      `,
      hints: [
        'Đánh số 6 ô vị trí của chuỗi peptit từ trái (đầu N) sang phải (đầu C): <code>[1]–[2]–[3]–[4]–[5]–[6]</code>. Thí nghiệm (1) khóa cứng ô <code>[1] = Val (3)</code>!',
        'Enzyme <b>Trypsin</b> cắt ở phía sau (phía đầu C) của <code>Lys</code> chia mạch 6 thành hai mảnh tripeptit <code>3 + 3</code> (tức cắt giữa ô <code>[3]</code> và ô <code>[4]</code>) ⇒ Ô <code>[3]</code> bắt buộc phải là <code>Lys (4)</code>!',
        'Enzyme <b>Chymotrypsin</b> cắt ở phía sau của <code>Phe</code> tạo mảnh đipeptit <code>C₁</code> chứa <code>Val</code> (tức mảnh <code>[1]–[2]</code>, cắt giữa <code>[2]</code> và <code>[3]</code>) ⇒ Ô <code>[2]</code> là <code>Phe (6)</code>! Ghép nốt mảnh <code>T₂ = [4]–[5]–[6]</code> từ dữ kiện <code>Ala–Glu</code> chồng lấp với <code>Glu–Gly</code>!'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Giải trình tự peptit (<i>peptide sequencing</i> — công trình mang về giải Nobel Hóa học đầu tiên cho Frederick Sanger) là nghệ thuật chồng lấp các mảnh ghép (<i>overlapping fragments</i>)! Hãy nhớ quy ước bất di bất dịch của Hóa sinh quốc tế: chuỗi peptit luôn viết từ <b>đầu N bên trái sang đầu C bên phải</b> (nên <code>Ala–Glu</code> khác hẳn <code>Glu–Ala</code>!), và cả Trypsin lẫn Chymotrypsin đều cắt ở <b>bên phải</b> (phía <code>–CO–</code>) của gốc amino axit đích!</p>
      `,
      solutions: [
        {
          tab: 'Cách 1: Định vị nhát cắt Enzyme ★',
          title: 'Suy luận từng ô vị trí [1] → [6] từ đầu N sang đầu C',
          bodyHtml: `
            <p><b>Bước 1 (Định vị ô [1] từ thoái phân Edman):</b> Thoái phân Edman nhận diện đầu N là <code>Val</code> ⇒ Vị trí <code>#1 = Val</code> (mã <code>3</code>).</p>
            <p><b>Bước 2 (Định vị ô [3] từ nhát cắt Trypsin và ô [2] từ nhát cắt Chymotrypsin):</b></p>
            <ul>
              <li>Trypsin cắt sau <code>Lys</code> tạo hai tripeptit <code>T₁ = [1]–[2]–[3]</code> và <code>T₂ = [4]–[5]–[6]</code> ⇒ Gốc nằm ngay trước nhát cắt là vị trí <code>#3 = Lys</code> (mã <code>4</code>).</li>
              <li>Chymotrypsin cắt sau <code>Phe</code> tạo đipeptit <code>C₁</code> chứa <code>Val</code> (chính là mảnh đầu N <code>[1]–[2]</code>!) và tetrapeptit <code>C₂ = [3]–[4]–[5]–[6]</code> ⇒ Vị trí <code>#2 = Phe</code> (mã <code>6</code>). Vậy <code>T₁</code> là <code>Val–Phe–Lys</code> (<code>364</code>).</li>
            </ul>
            <p><b>Bước 3 (Ghép chồng lấp mảnh T₂ = [4]–[5]–[6] và quy đổi mã số):</b> Mảnh <code>T₂</code> cho hai đipeptit <code>Ala–Glu</code> và <code>Glu–Gly</code> (có gốc <code>Glu</code> chung ở giữa) ⇒ <code>T₂</code> là <code>Ala–Glu–Gly</code> (<code>251</code>). Ghép toàn mạch từ đầu N đến đầu C:</p>
            <div class="math-block"><code>X</code> = <code>H₂N–Val–Phe–Lys–Ala–Glu–Gly–COOH</code> ⇒ Mã trình tự: <b>364251</b></div>
          `
        },
        {
          tab: 'Cách 2: Giao của hai tập mảnh T và C',
          title: 'Phương pháp lập bảng chồng lấp mảnh (Fragment Overlap Matrix)',
          bodyHtml: `
            <p><b>Bước 1 (Liệt kê thành phần từng mảnh):</b> Từ (4) biết <code>T₂ = Ala–Glu–Gly</code>, vậy phần bù <code>T₁</code> chứa <code>{Val, Phe, Lys}</code> với <code>Lys</code> ở cuối <code>T₁</code> và <code>Val</code> ở đầu (Edman) ⇒ <code>T₁ = Val–Phe–Lys</code>.</p>
            <p><b>Bước 2 (Kiểm tra hướng nối T₁–T₂ hay T₂–T₁):</b> Vì <code>Val</code> là đầu N của toàn mạch <code>X</code> nên <code>T₁</code> phải đứng trước <code>T₂</code> ⇒ <code>Val–Phe–Lys–Ala–Glu–Gly</code> (kiểm tra cắt sau <code>Phe</code> cho đúng <code>Val–Phe</code> + <code>Lys–Ala–Glu–Gly</code>!) ⇒ <code><b>364251</b></code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Trình tự của hexapeptit <code>X</code> là <code>Val–Phe–Lys–Ala–Glu–Gly</code>, ứng với mã số <code>364251</code>.',
      answerCalcHtml: '<code>Val(3)–Phe(6)–Lys(4)–Ala(2)–Glu(5)–Gly(1) → 364251</code>.',
      answerVerifyHtml: 'Kiểm tra ngược cả 4 thí nghiệm trên <code>Val–Phe–Lys–Ala–Glu–Gly</code>: (1) đầu N là <code>Val</code> ✓; (2) cắt sau <code>Lys</code> được <code>Val–Phe–Lys</code> + <code>Ala–Glu–Gly</code> (hai tripeptit) ✓; (3) cắt sau <code>Phe</code> được <code>Val–Phe</code> + <code>Lys–Ala–Glu–Gly</code> ✓; (4) mảnh sau chứa <code>Ala–Glu</code> và <code>Glu–Gly</code> ✓!',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <p><b>1. Cắt nhầm phía đầu N thay vì đầu C của Lys / Phe:</b> Trypsin và Chymotrypsin luôn cắt liên kết amid ở <b>phía cacbonyl (bên phải)</b> của gốc nhận diện (<code>...–Lys↓–Xaa–...</code>)! Nếu cắt nhầm bên trái thì <code>Lys</code> sẽ nhảy sang ô <code>#4</code> thay vì ô <code>#3</code>!</p>
        <p><b>2. Ngoại lệ Proline (bẫy nâng cao IChO):</b> Lưu ý thêm rằng nếu ngay sau <code>Lys</code> hoặc <code>Phe</code> là gốc vòng cứng <b><code>Pro</code></b> (<code>–Lys–Pro–</code>) thì cả Trypsin lẫn Chymotrypsin đều <b>không cắt được</b> liên kết đó!</p>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Nếu <code>Lys</code> hoặc <code>Phe</code> tình cờ nằm ở chính <b>đầu C cuối cùng</b> (ô <code>#6</code>) của toàn chuỗi peptit thì enzyme tương ứng sẽ <i>không tạo ra mảnh cắt nào</i> vì sau ô <code>#6</code> không còn liên kết peptit — đây chính là dấu hiệu vàng để nhận diện amino axit đầu C khi không dùng Carboxypeptidase!</p>
      `,

      exam2: {
        title: 'Cân Bằng Quay Hỗ Biến (Mutarotation) Giữa Hai Anome α Và β Của Vòng Haworth D-Glucozơ',
        exam: 'UKChO & HSG Quốc Gia VChO',
        twistSummary: 'Giải thích và định lượng tỉ lệ đồng phân anome α / β trong dung dịch nước thông qua góc quay cực riêng cân bằng của hệ hai vòng piranozơ Haworth.',
        answerUnit: '%',
        answerTolerance: { value: 63.6, relTol: 0.005, absTol: 0.2 },
        answerPlaceholder: 'Nhập % số mol dạng β-D-glucopiranozơ (VD: 63.6)...',
        acceptedAnswers: ['63.6', '63,6'],
        statementHtml: `
          <p>Trong dung dịch nước ở <code>25 °C</code>, D-glucozơ tồn tại chủ yếu ở hai dạng vòng 6 cạnh <i>piranozơ</i> (biểu diễn trên công thức <b>Haworth</b>) khác nhau về cấu hình tại cacbon anome <code>C1</code>: đồng phân <code>α-D-glucopiranozơ</code> (nhóm <code>–OH</code> ở <code>C1</code> hướng xuống dưới mặt phẳng vòng Haworth, có góc quay cực riêng <code>[α]<sub>α</sub> = +112.2°</code>) và đồng phân <code>β-D-glucopiranozơ</code> (nhóm <code>–OH</code> ở <code>C1</code> hướng lên trên mặt phẳng vòng Haworth, bền hơn về mặt lập thể, có góc quay cực riêng <code>[α]<sub>β</sub> = +18.7°</code>). Hai dạng này chuyển hóa qua lại với nhau thông qua một lượng vết không đáng kể (<code>&lt; 0.01%</code>) dạng anđehit mạch hở cho tới khi góc quay cực riêng của dung dịch dừng ổn định ở giá trị cân bằng <code>[α]<sub>cb</sub> = +52.7°</code>.</p>
          <p>Tính phần trăm số mol của đồng phân <b><code>β-D-glucopiranozơ</code></b> trong hỗn hợp cân bằng ở <code>25 °C</code> (theo đơn vị <code>%</code>, làm tròn đến 1 chữ số thập phân).</p>
        `,
        hints: [
          'Bỏ qua lượng vết <code>&lt; 0.01%</code> dạng mạch hở và vòng furanozơ: gọi <code>x</code> là phần mol của dạng <code>β</code> (<code>0 &lt; x &lt; 1</code>), thì phần mol của dạng <code>α</code> là <code>(1 − x)</code>.',
          'Góc quay cực riêng của hỗn hợp là trung bình cộng gia quyền theo phần mol (hoặc phần khối lượng, hai đại lượng trùng nhau vì <code>α</code> và <code>β</code> là hai đồng phân có cùng <code>M = 180</code>!): <code>18.7·x + 112.2·(1 − x) = 52.7</code>.',
          'Giải phương trình bậc nhất tìm <code>x</code> và nhân với <code>100%</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Vì sao trong nước dạng <code>β-D-glucopiranozơ</code> lại chiếm ưu thế áp đảo (<code>~63.6%</code>) so với dạng <code>α</code> (<code>~36.4%</code>)? Khi chuyển từ hình chiếu phẳng Haworth sang <b>cấu dạng ghế 3D <code>⁴C₁</code></b> thực tế, <code>β-D-glucopiranozơ</code> là đường anđohexozơ duy nhất có <b>cả 5 nhóm thế lớn</b> (4 nhóm <code>–OH</code> ở <code>C1, C2, C3, C4</code> và nhóm <code>–CH₂OH</code> ở <code>C5</code>) đều nằm ở vị trí <b>liên kết biên (equatorial)</b> rộng rãi, triệt tiêu hoàn toàn lực đẩy không gian 1,3-điaxial!</p>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Thiết lập phương trình cộng tính góc quay cực riêng):</b> Vì hai anome <code>α</code> và <code>β</code> có cùng khối lượng mol phân tử <code>M = 180.16 g/mol</code>, phần khối lượng trùng với phần mol. Gọi <code>x</code> là phần mol của <code>β-D-glucopiranozơ</code> lúc cân bằng:</p>
          <div class="math-block"><code>[α]<sub>β</sub> · x + [α]<sub>α</sub> · (1 − x) = [α]<sub>cb</sub></code> &nbsp; ⇔ &nbsp; 18.7<code>x</code> + 112.2(1 − <code>x</code>) = 52.7</div>
          <p><b>Bước 2 (Giải tìm phần mol x của dạng β):</b></p>
          <div class="math-block">(112.2 − 18.7)<code>x</code> = 112.2 − 52.7 &nbsp; ⇔ &nbsp; 93.5<code>x</code> = 59.5</div>
          <div class="math-block"><code>x</code> = ${frac('59.5', '93.5')} ≈ 0.63636 ⇒ Phần trăm dạng <code>β</code> = <b>63.6%</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Quy tắc đòn bẩy / đường chéo góc quay cực):</b> Điểm cân bằng <code>+52.7°</code> nằm giữa <code>+18.7° (β)</code> và <code>+112.2° (α)</code>. Tỉ lệ <code>n(β) : n(α) = (112.2 − 52.7) : (52.7 − 18.7) = 59.5 : 34.0 = 7 : 4</code>! Suy ra ngay phần trăm dạng <code>β</code> bằng <code>7 ÷ (7 + 4) = 7/11 = 63.636% ≈ <b>63.6%</b></code>!</p>
        `,
        finalAnswerHtml: 'Tại cân bằng quay hỗ biến ở <code>25 °C</code>, dạng <code>β-D-glucopiranozơ</code> chiếm <code>63.6%</code> (tỉ lệ mol <code>β : α = 7 : 4</code>).',
        answerCalcHtml: '<code>%(β) = [(112.2 − 52.7) ÷ (112.2 − 18.7)] × 100% = (59.5 ÷ 93.5) × 100% = 63.6%</code>.',
        answerVerifyHtml: 'Thử lại tỉ lệ vàng <code>7/11</code> và <code>4/11</code>: <code>(7/11)×18.7 + (4/11)×112.2 = (130.9 + 448.8) ÷ 11 = 579.7 ÷ 11 = +52.70°</code> (khớp chính xác tuyệt đối đến từng chữ số!).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Nhầm phần trăm của α (36.4%) với β (63.6%) hoặc tưởng saccarozơ cũng có mutarotation!</div>
          <p>1) Đọc kỹ đề hỏi dạng <code>β</code> (<code>63.6%</code>) hay dạng <code>α</code> (<code>36.4%</code>).<br/>2) Chỉ các đường còn <b>nhóm <code>–OH</code> hemiaxetal/hemiketal tự do</b> (đường khử như glucozơ, fructozơ, mantozơ, lactozơ) mới mở vòng được để có hiện tượng <i>mutarotation</i>; còn <b>saccarozơ</b> và metyl glucozit đã khóa chặt cacbon anome thành liên kết axetal/glicozit nên <b>không có mutarotation</b> trong nước trung tính!</p>
        `
      },

      exam3: {
        title: 'Bảo Toàn Khối Lượng Thủy Phân Kiềm Pentapeptit Chứa Gốc Axit Đicacboxylic Glu',
        exam: 'Đề HSG Quốc Gia VChO & Tuyển Chọn Chuyên Hóa',
        twistSummary: 'Xử lý bẫy nhóm chức mạch nhánh: gốc axit glutamic (Glu) sở hữu thêm 1 nhóm –COOH tự do ở mạch bên nên tiêu tốn thêm NaOH và sinh thêm 1 phân tử H₂O khi thủy phân kiềm!',
        answerUnit: 'g',
        answerTolerance: { value: 64.7, relTol: 0.004, absTol: 0.08 },
        answerPlaceholder: 'Nhập khối lượng chất rắn khan m (VD: 64.7)...',
        acceptedAnswers: ['64.7', '64,7'],
        statementHtml: `
          <p>Đun nóng hoàn toàn <code>0.100 mol</code> một pentapeptit mạch hở <code>P</code> có thành phần cấu tạo gồm <code>2</code> gốc glyxin (<code>Gly</code>, <code>M = 75.0</code>), <code>2</code> gốc alanin (<code>Ala</code>, <code>M = 89.0</code>) và <code>1</code> gốc axit glutamic (<code>Glu</code>, <code>M = 147.0</code> — là α-amino axit có <code>1</code> nhóm <code>–NH₂</code> và <b><code>2</code> nhóm <code>–COOH</code></b>) với dung dịch chứa đúng <code>0.700 mol NaOH</code>. Sau khi phản ứng thủy phân hoàn toàn kết thúc, cô cạn dung dịch cẩn thận đến khối lượng không đổi thu được <code>m gam</code> hỗn hợp chất rắn khan. Cho <code>Na = 23.0, O = 16.0, H = 1.0</code>.</p>
          <p>Tính khối lượng chất rắn khan <code>m</code> thu được sau khi cô cạn (theo đơn vị <code>g</code>).</p>
        `,
        hints: [
          'Tính khối lượng mol phân tử của pentapeptit mạch hở <code>P</code> (gồm 5 gốc amino axit nối với nhau bằng <b>4 liên kết peptit</b>, tức đã tách đi <code>4</code> phân tử <code>H₂O</code>): <code>M(P) = 2×75 + 2×89 + 147 − 4×18</code>.',
          'Đếm tổng số nhóm <code>–COOH</code> thu được khi thủy phân 1 phân tử <code>P</code>: có 5 gốc amino axit nhưng gốc <code>Glu</code> có 2 nhóm <code>–COOH</code> ⇒ tổng cộng có <b>6 nhóm <code>–COOH</code></b> phản ứng với tối đa <code>6 NaOH</code> (vậy với <code>0.100 mol P</code> và <code>0.700 mol NaOH</code> thì <code>NaOH</code> còn dư <code>0.100 mol</code>!).',
          'Tính số mol <code>H₂O</code> tách ra khi trung hòa (hoặc cộng thẳng khối lượng 3 muối <code>GlyNa, AlaNa, GluNa₂</code> cùng <code>NaOH</code> dư!).'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Công thức vàng bất bại cho mọi bài toán thủy phân peptit mạch hở trong kiềm dư: một phân tử peptit mạch hở có bao nhiêu <b>nhóm <code>–COOH</code> tự do có sẵn trước khi cắt mạch</b> (gồm <code>1</code> nhóm ở đầu C + <code>k</code> nhóm ở mạch nhánh của <code>Glu/Asp</code>) thì toàn bộ phản ứng thủy phân kiềm sẽ <b>tách ra đúng <code>(1 + k)</code> phân tử <code>H₂O</code></b>! (Vì cắt <code>4</code> liên kết peptit tốn <code>4 H₂O</code>, sau đó trung hòa <code>4 + (1 + k)</code> nhóm <code>–COOH</code> trả lại <code>5 + k</code> phân tử <code>H₂O</code> ⇒ hiệu số ròng là sinh ra <code>1 + k = 2</code> phân tử <code>H₂O</code>!).</p>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính khối lượng của 0.100 mol pentapeptit P):</b> Pentapeptit mạch hở có <code>5 − 1 = 4</code> liên kết peptit:</p>
          <div class="math-block"><code>M(P)</code> = 2 × 75.0 + 2 × 89.0 + 147.0 − 4 × 18.0 = 403.0 g/mol ⇒ <code>m(P)</code> = 0.100 × 403.0 = 40.30 g</div>
          <p><b>Bước 2 (Viết phương trình tổng quát và xác định chất dư, lượng H₂O sinh ra):</b> Mỗi phân tử <code>P</code> chứa 4 liên kết <code>–CO–NH–</code> và 2 nhóm <code>–COOH</code> tự do (1 ở đầu C + 1 ở nhánh của <code>Glu</code>), nên phản ứng vừa đủ với <code>6 NaOH</code>:</p>
          <div class="math-block"><code>P + 6NaOH</code> ${rxn('t°')} <code>2GlyNa + 2AlaNa + GluNa₂ + 2H₂O</code></div>
          <p>Với <code>0.100 mol P</code> và <code>0.700 mol NaOH</code>: <code>NaOH</code> phản ứng <code>0.600 mol</code> (dư <code>0.100 mol</code> nằm lại trong rắn khan) và sinh ra <code>n(H₂O) = 2 × 0.100 = 0.200 mol</code> bay hơi khi cô cạn.</p>
          <p><b>Bước 3 (Bảo toàn khối lượng tìm khối lượng rắn khan m):</b></p>
          <div class="math-block"><code>m</code> = <code>m(P) + m(NaOH ban đầu) − m(H₂O bay hơi)</code> = 40.30 + 0.700 × 40.0 − 0.200 × 18.0 = <b>64.7 g</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Cộng trực tiếp khối lượng từng chất trong hỗn hợp rắn khan — không cần tính M của peptit!):</b> Chất rắn khan sau cô cạn gồm đúng 4 chất: <code>0.200 mol GlyNa</code> (<code>M = 75 + 22 = 97</code>), <code>0.200 mol AlaNa</code> (<code>M = 89 + 22 = 111</code>), <code>0.100 mol GluNa₂</code> (<code>M = 147 + 2×22 = 191</code>) và <code>0.100 mol NaOH dư</code> (<code>M = 40</code>):<br/><code>m = 0.200×97 + 0.200×111 + 0.100×191 + 0.100×40 = 19.4 + 22.2 + 19.1 + 4.0 = <b>64.7 g</b></code>!</p>
        `,
        finalAnswerHtml: 'Khối lượng chất rắn khan thu được sau cô cạn là <code>m = 64.7 g</code>.',
        answerCalcHtml: '<code>m = 0.20×97 + 0.20×111 + 0.10×191 + 0.10×40 = 64.7 g</code>.',
        answerVerifyHtml: 'Hai phương pháp hoàn toàn độc lập (Bảo toàn khối lượng <code>m<sub>P</sub> + m<sub>NaOH</sub> − m<sub>H₂O</sub></code> và Cộng trực tiếp muối natri + kiềm dư) đều ra đúng <code>64.70 g</code>!',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Quên nhóm –COOH thứ hai của Glu nên chỉ trừ 0.10 mol H₂O thay vì 0.20 mol H₂O!</div>
          <p>Rất nhiều học sinh học thuộc lòng công thức mẹo <i>"peptit mạch hở + NaOH dư luôn sinh 1 mol H₂O"</i> (công thức đó chỉ đúng cho các amino axit có đúng 1 nhóm <code>–COOH</code> như Gly, Ala, Val, Lys!). Hễ trong peptit có <code>k</code> gốc <code>Glu</code> hoặc <code>Asp</code> thì số phân tử <code>H₂O</code> sinh ra phải là <code>(1 + k)</code>! Cách 2 (cộng trực tiếp muối <code>GluNa₂</code>) giúp tránh 100% bẫy công thức mẹo!</p>
        `
      },

      exam4: {
        title: 'Tổng Hợp Xanh Đa Bước Dược Chất Ibuprofen (Quy Trình Xúc Tác BHC 3 Giai Đoạn)',
        exam: 'IChO Competition & UKChO',
        twistSummary: 'Tính toán hiệu suất toàn chuỗi tổng hợp nối tiếp h₁ × h₂ × h₃ và phân tích bước đột phá Hóa học xanh (Atom Economy) trong công nghiệp dược phẩm hiện đại.',
        answerUnit: 'kg',
        answerTolerance: { value: 174.42, relTol: 0.004, absTol: 0.2 },
        answerPlaceholder: 'Nhập khối lượng Ibuprofen thu được theo kg (VD: 174.42)...',
        acceptedAnswers: ['174.42', '174,42'],
        statementHtml: `
          <p>Quy trình hóa học xanh <b>BHC</b> (đoạt giải thưởng Tổng thống Mỹ về Hóa học Xanh) tổng hợp hoạt chất giảm đau – kháng viêm <b>Ibuprofen</b> (<i>axit 2-(4-isobutylphenyl)propanoic</i>, <code>C₁₃H₁₈O₂</code>, <code>M = 206.0 g/mol</code>) từ nguyên liệu đầu <b>isobutylbenzen</b> (<code>C₁₀H₁₄</code>, <code>M = 134.0 g/mol</code>) chỉ qua <code>3</code> bước xúc tác nối tiếp (tỉ lệ mol khung thơm <code>1 : 1 : 1 : 1</code>):</p>
          <p>• <b>Bước 1 (Acyl hóa Friedel–Crafts ở vị trí para):</b> Tác dụng với anhiđrit axetic <code>(CH₃CO)₂O</code> trong xúc tác <code>HF</code> lỏng thu hồi tuần hoàn tạo <i>4-isobutylaxetophenon</i> (<code>C₁₂H₁₆O</code>), hiệu suất <code>h₁ = 90.0%</code>.<br/>• <b>Bước 2 (Hiđro hóa chọn lọc nhóm cacbonyl):</b> Tác dụng với khí <code>H₂</code> trên xúc tác <code>Raney-Ni</code> tạo ancol bậc hai <i>1-(4-isobutylphenyl)etanol</i> (<code>C₁₂H₁₈O</code>), hiệu suất <code>h₂ = 98.0%</code>.<br/>• <b>Bước 3 (Cacbonyl hóa xúc tác kim loại chuyển tiếp):</b> Tác dụng với khí <code>CO</code> dưới xúc tác phức <code>Pd</code> tạo trực tiếp <b>Ibuprofen</b> (<code>C₁₃H₁₈O₂</code>), hiệu suất <code>h₃ = 96.0%</code>.</p>
          <p>Tính khối lượng dược chất <code>Ibuprofen</code> tinh khiết sản xuất được từ một mẻ <code>134.0 kg</code> nguyên liệu đầu <i>isobutylbenzen</i> tinh khiết (theo đơn vị <code>kg</code>, làm tròn đến 2 chữ số thập phân).</p>
        `,
        hints: [
          'Đổi khối lượng nguyên liệu đầu sang số kilomol (<code>1 kmol = 10³ mol</code>, ứng với <code>kg</code> và <code>kg/kmol</code>): <code>n₀ = 134.0 kg ÷ 134.0 kg/kmol = 1.000 kmol</code>.',
          'Trong chuỗi tổng hợp đa bước tuyến tính (không phân nhánh hội tụ), hiệu suất toàn phần bằng <b>tích</b> hiệu suất của từng bước thành phần: <code>H<sub>tổng</sub> = h₁ × h₂ × h₃</code>.',
          'Mỗi phân tử <i>isobutylbenzen</i> chứa 1 vòng thơm chuyển thành 1 phân tử <i>Ibuprofen</i>: <code>m(Ibuprofen) = n₀ × H<sub>tổng</sub> × 206.0 kg/kmol</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Quy trình Boots cổ điển (thập niên 1960) phải đi qua <b>6 bước</b> với độ kinh tế nguyên tử (<i>Atom Economy</i>) chỉ đạt <code>40%</code> (vứt bỏ 60% khối lượng nguyên liệu thành rác thải muối vô cơ!). Quy trình BHC rút gọn xuống <b>3 bước xúc tác</b>: Bước 2 (<code>+H₂</code>) và Bước 3 (<code>+CO</code>) đều là phản ứng cộng hợp có độ kinh tế nguyên tử <b>100%</b>, nâng tổng độ kinh tế nguyên tử toàn quy trình lên <code>77.4%</code> (và <code>99%</code> khi thu hồi axit axetic sinh ra ở Bước 1)!</p>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính số kilomol nguyên liệu đầu isobutylbenzen):</b></p>
          <div class="math-block"><code>n₀(C₁₀H₁₄)</code> = ${frac('134.0 kg', '134.0 kg/kmol')} = 1.000 kmol</div>
          <p><b>Bước 2 (Tính hiệu suất toàn phần của chuỗi 3 bước nối tiếp):</b></p>
          <div class="math-block"><code>H<sub>tổng</sub></code> = <code>h₁ × h₂ × h₃</code> = 0.900 × 0.980 × 0.960 = 0.84672 (tức 84.672%)</div>
          <p><b>Bước 3 (Tính số kilomol và khối lượng Ibuprofen thu được):</b> Theo bảo toàn khung vòng benzen tỉ lệ <code>1 : 1</code>:</p>
          <div class="math-block"><code>m(Ibuprofen)</code> = 1.000 kmol × 0.84672 × 206.0 kg/kmol = 174.4243 kg ≈ <b>174.42 kg</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tính khối lượng từng sản phẩm trung gian để kiểm soát công nghệ):</b><br/>• Sau Bước 1: <code>0.900 kmol C₁₂H₁₆O</code> (<code>158.40 kg</code>).<br/>• Sau Bước 2: <code>0.900 × 0.980 = 0.8820 kmol C₁₂H₁₈O</code> (<code>157.00 kg</code>).<br/>• Sau Bước 3: <code>0.8820 × 0.960 = 0.84672 kmol C₁₃H₁₈O₂</code> ⇒ <code>0.84672 × 206.0 = <b>174.42 kg</b></code>.</p>
        `,
        finalAnswerHtml: 'Khối lượng dược chất <code>Ibuprofen</code> tinh khiết thu được là <code>174.42 kg</code> (hiệu suất tổng <code>84.67%</code>).',
        answerCalcHtml: '<code>m = (134.0 ÷ 134.0) × (0.90 × 0.98 × 0.96) × 206.0 = 174.42 kg</code>.',
        answerVerifyHtml: 'Kiểm tra tính kinh tế nguyên tử (Atom Economy) của cả chuỗi: <code>AE = 206 ÷ (134 + 102 + 2 + 28) = 206 ÷ 266 = 77.44%</code> (chỉ thải ra duy nhất 1 sản phẩm phụ là <code>CH₃COOH</code> có giá trị thương mại!).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Cộng trung bình cộng hiệu suất hoặc làm tròn số mol trung gian quá sớm!</div>
          <p>1) Tuyệt đối không lấy trung bình cộng hay trừ phần trăm hao hụt (<code>100% − 10% − 2% − 4% = 84%</code> là sai, đúng phải là <code>0.90×0.98×0.96 = 84.672%</code>, chênh nhau tới <code>1.38 kg</code> hoạt chất thuốc!).<br/>2) Trong tổng hợp <i>hội tụ</i> (ghép nhánh A và nhánh B ở bước cuối), hiệu suất tổng không phải tích của tất cả các bước trên cả hai nhánh mà chỉ nhân dọc theo <b>chuỗi tuyến tính dài nhất</b> tính từ nguyên liệu giới hạn!</p>
        `
      }
    },

    /* ======================================================================
       406: GIẢI MÃ PHỔ KHỐI MS – HỒNG NGOẠI IR & ĐỘ BẤT BÃO HÒA DBE
       ====================================================================== */
    {
      id: 406,
      grade: 4,
      domain: 'lab',
      curriculumRank: 6,
      traditions: ['uk_eu', 'us', 'intl'],
      topic: 'Dạng 6: Độ Bất Bão Hòa DBE, Giải Mã Tổ Hợp Phổ Khối Lượng EI-MS & Phổ Hồng Ngoại IR',
      shortTitle: 'Giải Mã Phổ Khối MS – Hồng Ngoại IR & Độ Bất Bão Hòa DBE',
      title: 'Giải Mã Cấu Trúc Đồng Phân Xeton Từ Phân Mảnh α-Cleavage & Chuyển Vị McLafferty Trên MS – IR',
      exam: 'UKChO & IChO Preparatory',
      stars: 5,
      vizId: 'chem_406_spec',
      vizTitle: 'Tổ Hợp Phổ Khối Lượng EI-MS (Vạch m/z) & Phổ Truyền Qua Hồng Ngoại IR (%T Theo cm⁻¹)',
      vizGuideHtml: 'Nhấp vào các đỉnh vạch phổ <code>m/z</code> hoặc kéo thanh trượt quét số sóng <code>cm⁻¹</code> để đọc tên mảnh ion phân cắt (<code>M⁺•</code>, base peak, McLafferty) và dao động liên kết tương ứng.',
      answerUnit: '',
      answerPlaceholder: 'Nhập giá trị tổng S = DBE + m/z(McLafferty) + k...',
      acceptedAnswers: ['61'],
      statementHtml: `
        <p>Một hợp chất hữu cơ đơn chức <code>X</code> có mạch cacbon <b>không phân nhánh</b>, chỉ chứa <code>C, H, O</code> với thành phần phần trăm khối lượng <code>%C = 69.77%</code>, <code>%H = 11.63%</code> (còn lại là oxy; cho <code>C = 12, H = 1, O = 16</code>). Phân tích tổ hợp phổ học của <code>X</code> ghi nhận:</p>
        <p>• <b>Phổ hồng ngoại (IR):</b> Có một dải hấp thụ rất mạnh, sắc nhọn tại <code>1718 cm⁻¹</code>; hoàn toàn không có dải hấp thụ trong vùng <code>3200–3600 cm⁻¹</code> và không có cặp peak kép cộng hưởng Fermi tại <code>2720 / 2820 cm⁻¹</code>.<br/>• <b>Phổ khối lượng va chạm electron (EI-MS):</b> Xuất hiện peak ion phân tử <code>[M]⁺•</code> tại <code>m/z = 86</code>; vạch cơ sở cao nhất (<i>base peak</i>, cường độ <code>100%</code>) tại <code>m/z = 43</code>; đặc biệt xuất hiện một vạch phân mảnh chuyển vị <b>McLafferty</b> rõ nét tại <code>m/z = m<sub>Mc</sub></code> (do ion phân tử tách loại một phân tử etilen trung hòa <code>C₂H₄</code> thông qua trạng thái chuyển tiếp vòng 6 cạnh chuyển nguyên tử hiđro ở vị trí <code>γ</code> sang oxy cacbonyl).</p>
        <p>Biết tên thay thế IUPAC của <code>X</code> có dạng <i>pentan-k-on</i> và gọi <code>DBE</code> là độ bất bão hòa của <code>X</code>.</p>
        <p>Hãy tính giá trị tổng <code>S = DBE + m<sub>Mc</sub> + k</code>.</p>
      `,
      hints: [
        'Từ <code>M = 86</code> và <code>%C, %H</code> tìm công thức phân tử của <code>X</code> là <code>C₅H₁₀O</code> ⇒ Tính độ bất bão hòa <code>DBE = (2×5 + 2 − 10) ÷ 2</code>.',
        'Dải IR <code>1718 cm⁻¹</code> (dao động <code>C=O</code>), không có <code>–OH</code> và không có <code>–CHO</code> khẳng định <code>X</code> là xeton mạch thẳng: chỉ có 2 ứng viên là <i>pentan-2-on</i> (<code>CH₃–CO–CH₂CH₂CH₃</code>) và <i>pentan-3-on</i> (<code>CH₃CH₂–CO–CH₂CH₃</code>).',
        'Đối chiếu phổ MS: chất nào cắt mạch <code>α</code> cạnh nhóm <code>C=O</code> sinh ra ion acylium <code>[CH₃–C≡O]⁺</code> tại <code>m/z = 43</code> VÀ có nguyên tử <code>H</code> ở cacbon <code>γ</code> để chuyển vị McLafferty tách <code>C₂H₄ (28 u)</code> tạo mảnh <code>m<sub>Mc</sub> = 86 − 28 = 58</code>?'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Cả <i>pentan-2-on</i> lẫn <i>pentan-3-on</i> đều có cùng công thức phân tử <code>C₅H₁₀O</code> và cho phổ IR gần như giống hệt nhau quanh <code>1718 cm⁻¹</code>, nhưng phổ khối EI-MS phân biệt chúng dứt khoát như dấu vân tay:</p>
        <ol>
          <li><b><i>Pentan-3-on</i> (<code>CH₃CH₂–CO–CH₂CH₃</code>):</b> Cắt <code>α</code> chỉ cho <code>[C₂H₅CO]⁺</code> tại <code>m/z = 57</code>, và mạch nhánh chỉ tới cacbon <code>β</code> (không có cacbon <code>γ</code>!) nên <b>không thể</b> có chuyển vị McLafferty!</li>
          <li><b><i>Pentan-2-on</i> (<code>CH₃–CO–CᵅH₂–CᵝH₂–CᵞH₃</code>):</b> Cắt <code>α</code> bỏ gốc propyl cho base peak cực bền <code>[CH₃CO]⁺</code> tại <code>m/z = 43</code>, đồng thời có 3 nguyên tử <code>H<sub>γ</sub></code> ở <code>C5</code> thực hiện chuyển vị McLafferty tách <code>CH₂=CH₂ (28)</code> tạo mảnh ion enol <code>[CH₂=C(OH)CH₃]⁺•</code> tại <code>m/z = 58</code>!</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Giải phổ tích hợp DBE–IR–MS ★',
          title: 'Quy trình 4 bước chuẩn quốc tế xác lập cấu trúc phân tử',
          bodyHtml: `
            <p><b>Bước 1 (Xác lập công thức phân tử và độ bất bão hòa DBE):</b> Từ <code>M = 86</code>:</p>
            <div class="math-block"><code>n<sub>C</sub></code> = ${frac('86 × 69.77%', '12')} = 5; &nbsp; <code>n<sub>H</sub></code> = ${frac('86 × 11.63%', '1')} = 10; &nbsp; <code>n<sub>O</sub></code> = ${frac('86 − 60 − 10', '16')} = 1 ⇒ <code>C₅H₁₀O</code><br/><code>DBE</code> = ${frac('2 × 5 + 2 − 10', '2')} = 1</div>
            <p><b>Bước 2 (Nhận diện nhóm chức từ phổ IR):</b> Đỉnh <code>1718 cm⁻¹</code> đặc trưng cho liên kết đôi <code>C=O</code> (chiếm trọn <code>DBE = 1</code> nên mạch no hở); vắng mặt dải <code>O–H</code> (<code>3200–3600 cm⁻¹</code>) và vắng mặt <code>C–H</code> anđehit (<code>2720/2820 cm⁻¹</code>) ⇒ <code>X</code> là xeton mạch không phân nhánh (<i>pentan-2-on</i> hoặc <i>pentan-3-on</i>).</p>
            <p><b>Bước 3 (Giải mã phân mảnh MS chốt chỉ số vị trí k và m<sub>Mc</sub>):</b></p>
            <ul>
              <li>Base peak <code>m/z = 43</code> là mảnh cắt <code>α</code>: <code>[CH₃–C≡O]⁺</code> (<code>15 + 28 = 43</code>) ⇒ khẳng định có nhóm metyl xeton <code>CH₃–CO–</code>, vậy <code>X</code> là <b><i>pentan-2-on</i></b> (<code>k = 2</code>).</li>
              <li>Chuyển vị McLafferty tách một phân tử trung hòa etilen <code>C₂H₄</code> (<code>M = 28</code>) tạo ion radical <code>[CH₂=C(OH)CH₃]⁺•</code> có <code>m<sub>Mc</sub> = 86 − 28 = 58</code>.</li>
            </ul>
            <div class="math-block"><code>S = DBE + m<sub>Mc</sub> + k</code> = 1 + 58 + 2 = <b>61</b></div>
          `
        },
        {
          tab: 'Cách 2: Kiểm chứng Quy tắc Chẵn – Lẻ MS',
          title: 'Đối chiếu tính chẵn lẻ electron của cắt đơn liên kết vs chuyển vị',
          bodyHtml: `
            <p><b>Bước 1 (Định luật khối lượng chẵn – lẻ của McLafferty):</b> Ion phân tử <code>C₅H₁₀O⁺•</code> (không chứa Nitơ) có khối lượng <b>chẵn</b> (<code>86</code>). Mọi phép đứt gãy đơn giản 1 liên kết (như cắt <code>α</code> mất gốc tự do <code>•C₃H₇ = 43</code>) luôn sinh ra mảnh cation có khối lượng <b>lẻ</b> (<code>m/z = 43</code>).</p>
            <p><b>Bước 2 (Dấu hiệu vàng nhận ra mảnh chuyển vị):</b> Ngược lại, mảnh có khối lượng <b>chẵn</b> (<code>m<sub>Mc</sub> = 58</code>) xuất phát từ ion phân tử chẵn (<code>86</code>) bắt buộc phải là quá trình <b>chuyển vị đứt đôi liên kết</b> tách ra một phân tử trung hòa bền (<code>C₂H₄ = 28</code>)! Suy ra ngay <code>m<sub>Mc</sub> = 58</code>, <code>k = 2</code>, <code>DBE = 1 ⇒ S = <b>61</b></code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Chất <code>X</code> là <i>pentan-2-on</i> (<code>DBE = 1, m<sub>Mc</sub> = 58, k = 2</code>) ⇒ <code>S = 61</code>.',
      answerCalcHtml: '<code>C₅H₁₀O ⇒ DBE = 1</code>; <code>m<sub>Mc</sub> = 86 − 28 = 58</code>; <i>pentan-2-on</i> <code>⇒ k = 2 ⇒ S = 1 + 58 + 2 = 61</code>.',
      answerVerifyHtml: 'Kiểm tra hai mảnh gốc ankyl và acylium tại <code>m/z = 43</code>: trong <i>pentan-2-on</i>, cả <code>[CH₃CO]⁺</code> lẫn <code>[C₃H₇]⁺</code> đều rơi vào <code>m/z = 43</code> (đo bằng HRMS phân giải cao cho <code>43.0184</code> và <code>43.0548</code>), càng làm vạch <code>m/z = 43</code> trở thành base peak vượt trội!',
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div>
        <p><b>1. Gán m/z = 43 chỉ cho gốc propyl [C₃H₇]⁺ mà quên ion acylium [CH₃CO]⁺:</b> Ion acylium <code>[R–C≡O⁺ ↔ R–C⁺=O]</code> được bền hóa cộng hưởng bát tử mạnh hơn rất nhiều so với carbocation ankyl nên luôn là mảnh trội nhất của xeton và este!</p>
        <p><b>2. Quên điều kiện cần của chuyển vị McLafferty:</b> Hợp chất cacbonyl bắt buộc phải có ít nhất một nguyên tử <b>hiđro ở cacbon vị trí γ</b> (cách nhóm <code>C=O</code> đúng 3 nguyên tử cacbon) để khép vòng chuyển tiếp 6 cạnh!</p>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Tổ hợp 4 phổ <b>MS</b> (cho khối lượng phân tử &amp; mảnh ghép), <b>IR</b> (cho nhóm chức), <b>¹H-NMR</b> và <b>¹³C-NMR</b> (cho khung đối xứng cacbon – hiđro) là bộ tứ công cụ không thể tách rời giúp các nhà hóa học giải mã cấu trúc của mọi hợp chất thiên nhiên mới chỉ với vài miligam mẫu!</p>
      `,

      exam2: {
        title: 'Vân Tay Tổ Hợp Đồng Vị Halogen ³⁵Cl/³⁷Cl Và ⁷⁹Br/⁸¹Br Trên Cụm Vạch M : (M+2) : (M+4)',
        exam: 'UKChO & USNCO National',
        twistSummary: 'Dùng khai triển đa thức xác suất nhị thức (3 + 1)(1 + 1) để giải mã ngay số lượng và bản chất nguyên tử Clo – Brom từ chùm peak ion phân tử trên phổ khối MS.',
        answerUnit: '',
        answerPlaceholder: 'Nhập mã 3 chữ số tỉ lệ tối giản abc (VD: 341)...',
        acceptedAnswers: ['341'],
        statementHtml: `
          <p>Trong tự nhiên, nguyên tố Clo gồm hai đồng vị bền <code>³⁵Cl</code> và <code>³⁷Cl</code> với tỉ lệ kel-mol tự nhiên là <code>3 : 1</code> (<code>75.0% : 25.0%</code>), còn nguyên tố Brom gồm hai đồng vị bền <code>⁷⁹Br</code> và <code>⁸¹Br</code> với tỉ lệ tự nhiên xấp xỉ đúng <code>1 : 1</code> (<code>50.0% : 50.0%</code>). Đưa hợp chất <i>1-bromo-2-cloetan</i> (<code>C₂H₄BrCl</code>) vào máy phổ khối lượng EI-MS (bỏ qua đóng góp rất nhỏ của đồng vị <code>¹³C</code> và <code>²H</code>). Vùng ion phân tử xuất hiện cụm 3 vạch cách đều nhau 2 đơn vị khối lượng gồm: <code>[M]⁺•</code> (tại <code>m/z = 142</code>), <code>[M + 2]⁺•</code> (tại <code>m/z = 144</code>) và <code>[M + 4]⁺•</code> (tại <code>m/z = 146</code>) có tỉ lệ cường độ tương đối tối giản là <code>a : b : c</code> (với <code>a, b, c</code> là các số nguyên dương có ước chung lớn nhất bằng <code>1</code>).</p>
          <p>Xác định số tự nhiên có 3 chữ số <code>abc</code> biểu diễn đúng tỉ lệ cường độ <code>I(M) : I(M + 2) : I(M + 4) = a : b : c</code>.</p>
        `,
        hints: [
          'Liệt kê các tổ hợp đồng vị tạo nên từng mức khối lượng: vạch <code>M (142)</code> chỉ tạo từ cặp nhẹ nhất <code>(³⁵Cl, ⁷⁹Br)</code>; vạch <code>M + 4 (146)</code> chỉ tạo từ cặp nặng nhất <code>(³⁷Cl, ⁸¹Br)</code>.',
          'Riêng vạch ở giữa <code>M + 2 (144)</code> được đóng góp bởi <b>hai tổ hợp độc lập</b>: <code>(³⁵Cl, ⁸¹Br)</code> HOẶC <code>(³⁷Cl, ⁷⁹Br)</code>!',
          'Nhân xác suất độc lập của hai vị trí halogen: <code>P(M) = (3/4)×(1/2)</code>, <code>P(M+2) = (3/4)(1/2) + (1/4)(1/2)</code>, <code>P(M+4) = (1/4)×(1/2)</code> rồi quy về tỉ số nguyên tối giản <code>a : b : c</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Phương pháp đa thức sinh (<i>generating polynomial</i>) biến mọi bài toán chùm đồng vị phức tạp cỡ nào thành phép nhân đại số lớp 8! Nếu phân tử có <code>m</code> nguyên tử Clo (tỉ lệ <code>3 + 1x</code>) và <code>n</code> nguyên tử Brom (tỉ lệ <code>1 + 1x</code>, trong đó <code>x</code> đánh dấu bước nhảy <code>+2 u</code>), thì hệ số của đa thức khai triển <code>(3 + x)ᵐ · (1 + x)ⁿ</code> chính là tỉ lệ cường độ của chùm vạch <code>M, M+2, M+4, ...</code>!</p>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính xác suất xuất hiện của từng tổ hợp đồng vị trong C₂H₄BrCl):</b> Với <code>P(³⁵Cl) = 3/4</code>, <code>P(³⁷Cl) = 1/4</code> và <code>P(⁷⁹Br) = P(⁸¹Br) = 1/2</code>:</p>
          <ul>
            <li>Vạch <code>M (m/z = 142, chứa ³⁵Cl + ⁷⁹Br)</code>: <code>P(M) = (3/4) × (1/2) = 3/8</code>.</li>
            <li>Vạch <code>M + 2 (m/z = 144, chứa ³⁵Cl + ⁸¹Br hoặc ³⁷Cl + ⁷⁹Br)</code>: <code>P(M + 2) = (3/4)(1/2) + (1/4)(1/2) = 4/8</code>.</li>
            <li>Vạch <code>M + 4 (m/z = 146, chứa ³⁷Cl + ⁸¹Br)</code>: <code>P(M + 4) = (1/4) × (1/2) = 1/8</code>.</li>
          </ul>
          <p><b>Bước 2 (Rút ra tỉ lệ nguyên tối giản và ghép mã số):</b></p>
          <div class="math-block"><code>I(M) : I(M + 2) : I(M + 4)</code> = ${frac('3', '8')} : ${frac('4', '8')} : ${frac('1', '8')} = 3 : 4 : 1 ⇒ Mã số: <b>341</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Đa thức sinh đồng vị tốc độ cao):</b> Nhân hai nhị thức đồng vị của 1 Clo và 1 Brom: <code>(3 + x)(1 + x) = 3 + 4x + 1x²</code>. Đọc thẳng 3 hệ số theo bậc tăng dần của <code>x</code> (<code>x⁰ → M</code>, <code>x¹ → M+2</code>, <code>x² → M+4</code>) được ngay <code>3 : 4 : 1</code> ⇒ <code><b>341</b></code>!</p>
        `,
        finalAnswerHtml: 'Tỉ lệ cường độ cụm vạch ion phân tử là <code>3 : 4 : 1</code>, ứng với mã số <code>341</code>.',
        answerCalcHtml: '<code>(3 + x)(1 + x) = 3 + 4x + 1x² ⇒ a : b : c = 3 : 4 : 1 → 341</code>.',
        answerVerifyHtml: 'Tổng các xác suất thành phần: <code>3/8 + 4/8 + 1/8 = 8/8 = 100%</code> (đầy đủ toàn bộ không gian mẫu đồng vị!).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 2: Nhầm chùm 3:4:1 (1Cl + 1Br) với 9:6:1 (2Cl) và 1:2:1 (2Br)!</div>
          <p>Ba bộ vân tay kinh điển của dẫn xuất đihalogen phải thuộc nằm lòng:<br/>• <b>2 nguyên tử Clo</b>: <code>(3 + x)² = 9 : 6 : 1</code>.<br/>• <b>2 nguyên tử Brom</b>: <code>(1 + x)² = 1 : 2 : 1</code>.<br/>• <b>1 Clo + 1 Brom</b>: <code>(3 + x)(1 + x) = 3 : 4 : 1</code> (vạch <code>M+2</code> cao hơn cả vạch <code>M</code>!).</p>
        `
      },

      exam3: {
        title: 'Độ Bất Bão Hòa Tổng Quát DBE & Quy Tắc Nitơ Cho Dược Chất Đa Dị Nguyên Tử',
        exam: 'IChO Preparatory & HSG Quốc Gia VChO',
        twistSummary: 'Áp dụng công thức DBE = C + 1 − (H + X − N)/2 cho phân tử chứa đồng thời C, H, Cl, N, O và đối chiếu số vòng + liên kết π.',
        answerUnit: '',
        answerPlaceholder: 'Nhập giá trị độ bất bão hòa DBE...',
        acceptedAnswers: ['5'],
        statementHtml: `
          <p>Trong kiểm nghiệm chuyển hóa dược động học của thuốc gây tê cục bộ <i>Lidocaine</i>, các nhà hóa học phân lập được một chất chuyển hóa clorua hóa <code>Y</code> có công thức phân tử <code>C₁₂H₁₇ClN₂O₂</code>. Phổ cộng hưởng từ và hồng ngoại xác nhận cấu trúc của <code>Y</code> chứa một vòng benzen thơm, một nhóm chức amit (<code>–CO–NH–</code>), một nhóm hiđroxyl gắn trên vòng thơm (<code>–OH</code>), một nhóm amin bậc ba mạch hở và một nguyên tử clo gắn trên nhân thơm (không còn vòng hay liên kết bội nào khác).</p>
          <p>Tính độ bất bão hòa <code>DBE</code> (tổng số vòng và liên kết <code>π</code>) của hợp chất <code>C₁₂H₁₇ClN₂O₂</code>.</p>
        `,
        hints: [
          'Trong công thức độ bất bão hòa tổng quát cho hợp chất cộng hóa trị chứa <code>C</code> (hóa trị 4), <code>H</code> và halogen <code>X</code> (hóa trị 1), <code>N</code> (hóa trị 3), <code>O</code> (hóa trị 2): oxy hóa trị 2 chèn vào mạch không làm thay đổi số hiđro bão hòa nên <b>không xuất hiện</b> trong công thức <code>DBE</code>!',
          'Halogen <code>Cl</code> thay thế <code>1 H</code> nên cộng chung với <code>H</code>; trái lại mỗi nguyên tử <code>N</code> hóa trị 3 mang thêm 1 vị trí gắn <code>H</code> nên phải <b>trừ đi <code>N</code></b> ở trong ngoặc (tức cộng <code>+N/2</code> ra ngoài!): <code>DBE = C + 1 − (H + X − N) ÷ 2</code>.',
          'Thay <code>C = 12, H = 17, X = 1, N = 2</code> vào công thức và kiểm chứng lại bằng tổng <code>DBE</code> của vòng benzen + nhóm amit!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Vì sao halogen <code>X</code> mang dấu trừ còn nitơ <code>N</code> lại mang dấu cộng trong <code>DBE = C + 1 − H/2 − X/2 + N/2</code>? Hãy nhìn vào hiđrocacbon no gốc <code>C₁₂H₂₆</code>: thay <code>1 H</code> bằng <code>1 Cl</code> cho <code>C₁₂H₂₅Cl</code> (vẫn no, nên <code>H + Cl = 26</code> giữ nguyên); chèn <code>1 O</code> thành ete/ancol <code>C₁₂H₂₆O</code> (số H vẫn giữ nguyên <code>26</code>); nhưng chèn <code>1 –NH–</code> vào giữa mạch thành amin no <code>C₁₂H₂₇N</code> thì <b>số H của chất no tăng thêm 1</b> cho mỗi nguyên tử Nitơ! Chính độ lệch hóa trị lẻ của Nitơ cũng sinh ra <b>Quy tắc Nitơ</b> trên phổ khối: phân tử chứa số chẵn nguyên tử N (<code>0, 2, 4...</code>) luôn có khối lượng phân tử nguyên danh định là <b>số chẵn</b>!</p>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Áp dụng công thức độ bất bão hòa tổng quát cho C<sub>c</sub> H<sub>h</sub> X<sub>x</sub> N<sub>n</sub> O<sub>o</sub>):</b> Với <code>c = 12, h = 17, x = 1 (Cl), n = 2, o = 2</code>:</p>
          <div class="math-block"><code>DBE</code> = <code>c</code> + 1 − ${frac('h + x − n', '2')} = 12 + 1 − ${frac('17 + 1 − 2', '2')} = 13 − ${frac('16', '2')} = <b>5</b></div>
          <p><b>Bước 2 (Kiểm chứng cấu trúc từ dữ kiện nhóm chức):</b></p>
          <ul>
            <li>Một vòng benzen thơm đóng góp: <code>1 vòng + 3 liên kết π = 4</code> đơn vị <code>DBE</code>.</li>
            <li>Một nhóm chức amit (<code>–CO–NH–</code>) đóng góp: <code>1 liên kết π (C=O) = 1</code> đơn vị <code>DBE</code>.</li>
            <li>Các nhóm <code>–OH</code>, <code>–Cl</code> và amin bậc ba mạch hở đều chỉ chứa liên kết đơn (<code>0</code> đơn vị <code>DBE</code>).</li>
          </ul>
          <p>Tổng cộng: <code>4 + 1 = <b>5</b></code> (khớp tuyệt đối!).</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Công thức tổng hóa trị σ tổng quát cho mọi nguyên tố):</b> Với phân tử cộng hóa trị bất kỳ có các nguyên tử <code>i</code> mang hóa trị chuẩn <code>v<sub>i</sub></code>: <code>DBE = 1 + ½ ∑ n<sub>i</sub> · (v<sub>i</sub> − 2)</code>. Thay số (bỏ qua <code>O</code> vì <code>v<sub>O</sub> − 2 = 0</code>): <code>DBE = 1 + ½ [12×(4−2) + 2×(3−2) + 17×(1−2) + 1×(1−2)] = 1 + ½ [24 + 2 − 17 − 1] = 1 + 4 = <b>5</b></code>!</p>
        `,
        finalAnswerHtml: 'Độ bất bão hòa của hợp chất <code>C₁₂H₁₇ClN₂O₂</code> là <code>DBE = 5</code>.',
        answerCalcHtml: '<code>DBE = 12 + 1 − (17 + 1 − 2) ÷ 2 = 13 − 8 = 5</code>.',
        answerVerifyHtml: 'Kiểm tra Quy tắc Nitơ: phân tử chứa <code>2</code> nguyên tử N (số chẵn) nên khối lượng danh định với <code>³⁵Cl</code> phải chẵn: <code>12×12 + 17 + 35 + 2×14 + 2×16 = 144 + 17 + 35 + 28 + 32 = 256</code> (số chẵn — hợp lệ 100%!).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 3: Đổi nhầm dấu của Nitơ thành −N thay vì +N (tức +(H + X + N)/2)!</div>
          <p>Nếu viết nhầm thành <code>13 − (17 + 1 + 2)/2 = 13 − 10 = 3</code> thì thậm chí không đủ <code>DBE = 4</code> để chứa nổi một vòng benzen! Hãy nhớ câu thần chú kiểm tra: thử công thức của mình trên phân tử <code>NH₃</code> (no, <code>DBE = 0</code>): <code>0 + 1 − (3 − 1)/2 = 0</code> (đúng!).</p>
        `
      },

      exam4: {
        title: 'Định Luật Hooke Trong Phổ Hồng Ngoại IR & Độ Dịch Chuyển Đồng Vị Deuteri (CHCl₃ → CDCl₃)',
        exam: 'IChO Competition & Cambridge C3L6',
        twistSummary: 'Liên hệ tần số dao động hóa trị hồng ngoại với căn bậc hai khối lượng rút gọn μ = m₁m₂/(m₁ + m₂) để dự đoán sự dịch chuyển đỉnh hấp thụ khi đánh dấu đồng vị nặng ²D!',
        answerUnit: 'cm⁻¹',
        answerTolerance: { value: 2216, relTol: 0.003, absTol: 3 },
        answerPlaceholder: 'Nhập số sóng ν̃(C–D) theo cm⁻¹ (VD: 2216)...',
        acceptedAnswers: ['2216'],
        statementHtml: `
          <p>Trong quang phổ hồng ngoại (<b>IR</b>), dao động hóa trị kéo – nén dọc trục liên kết cộng hóa trị giữa hai nguyên tử có khối lượng <code>m₁</code> và <code>m₂</code> được mô hình hóa chính xác bởi dao động tử điều hòa tuân theo định luật Hooke với số sóng hấp thụ:</p>
          <div class="math-block"><code>ν̃</code> = ${frac('1', '2πc')} · √${frac('k', 'μ')}, &nbsp;&nbsp;&nbsp; trong đó &nbsp; <code>μ</code> = ${frac('m₁ · m₂', 'm₁ + m₂')}</div>
          <p>với <code>k</code> là hằng số lực của liên kết (đặc trưng cho độ bền liên kết điện tử, không thay đổi khi thay thế đồng vị theo xấp xỉ Born–Oppenheimer) và <code>μ</code> là <b>khối lượng rút gọn</b> của cặp nguyên tử dao động. Trên phổ IR của clorofom thường (<code>CHCl₃</code>), dao động hóa trị của liên kết <code>¹²C–¹H</code> xuất hiện sắc nét tại số sóng <code>ν̃₁ = 3020 cm⁻¹</code>. Người ta thay thế nguyên tử <code>¹H</code> (<code>m<sub>H</sub> = 1.00 u</code>) bằng đồng vị nặng đơteri <code>²D</code> (<code>m<sub>D</sub> = 2.00 u</code>) để điều chế dung môi <code>CDCl₃</code> (cho khối lượng nguyên tử <code>¹²C</code> là <code>m<sub>C</sub> = 12.00 u</code>).</p>
          <p>Tính số sóng hấp thụ <code>ν̃₂</code> của dao động hóa trị <code>¹²C–²D</code> dự đoán theo mô hình dao động tử điều hòa hai nguyên tử trên (theo đơn vị <code>cm⁻¹</code>, làm tròn đến hàng đơn vị).</p>
        `,
        hints: [
          'Vì hằng số lực <code>k</code> và các hằng số <code>2πc</code> hoàn toàn giống nhau cho cả <code>C–H</code> và <code>C–D</code>, lập tỉ số <code>ν̃₂ ÷ ν̃₁ = √(μ₁ ÷ μ₂)</code> giúp khử sạch mọi hằng số vật lý!',
          'Đừng lấy <code>μ₁ ÷ μ₂ = 1 ÷ 2</code>! Phải tính <b>khối lượng rút gọn</b>: <code>μ₁(C–H) = (12.00 × 1.00) ÷ (12.00 + 1.00) = 12/13 u</code> và <code>μ₂(C–D) = (12.00 × 2.00) ÷ (12.00 + 2.00) = 24/14 = 12/7 u</code>!',
          'Thay tỉ số <code>μ₁ ÷ μ₂ = (12/13) ÷ (12/7) = 7/13</code> vào <code>ν̃₂ = 3020 × √(7 ÷ 13)</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Nếu nguyên tử Cacbon nặng vô hạn (<code>m<sub>C</sub> → ∞</code>, bức tường đứng yên tuyệt đối) thì thay <code>H</code> bằng <code>D</code> mới làm tần số giảm đúng <code>√2</code> lần. Nhưng vì <code>¹²C</code> có khối lượng hữu hạn <code>12 u</code> nên khi <code>H</code> hay <code>D</code> dao động ra ngoài, chính nguyên tử <code>C</code> cũng giật lùi nhẹ ngược chiều để giữ khối tâm đứng yên! Nhờ công thức khối lượng rút gọn <code>μ</code>, tỉ số tần số thực tế là <code>√(7/13) ≈ 0.7338</code> (lớn hơn <code>1/√2 ≈ 0.7071</code>), đẩy dải <code>C–D</code> rơi vào đúng "vùng cửa sổ trống" <code>~2216 cm⁻¹</code> của phổ IR — kỹ thuật đánh dấu đồng vị bậc nhất để truy vết cơ chế phản ứng!</p>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính khối lượng rút gọn μ₁ của ¹²C–¹H và μ₂ của ¹²C–²D):</b></p>
          <div class="math-block"><code>μ₁</code> = ${frac('12.00 × 1.00', '12.00 + 1.00')} = ${frac('12', '13')} u; &nbsp;&nbsp;&nbsp; <code>μ₂</code> = ${frac('12.00 × 2.00', '12.00 + 2.00')} = ${frac('24', '14')} = ${frac('12', '7')} u</div>
          <p><b>Bước 2 (Lập tỉ số số sóng theo định luật Hooke với k<sub>C</sub>–D = k<sub>C</sub>–H):</b></p>
          <div class="math-block">${frac('ν̃₂', 'ν̃₁')} = √${frac('μ₁', 'μ₂')} = √${frac('12/13', '12/7')} = √${frac('7', '13')} ≈ 0.733799</div>
          <p><b>Bước 3 (Tính số sóng dao động hóa trị ν̃₂ của liên kết C–D):</b></p>
          <div class="math-block"><code>ν̃₂</code> = 3020 × √${frac('7', '13')} = 2216.07 cm⁻¹ ≈ <b>2216 cm⁻¹</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tính trực tiếp hằng số lực k của liên kết C–H theo N/m để kiểm chứng vật lý):</b> Với <code>μ₁ = (12/13) × 1.66054 × 10⁻²⁷ kg = 1.5328 × 10⁻²⁷ kg</code> và <code>2πc·ν̃₁ = 2π × (3.00 × 10¹⁰ cm/s) × 3020 cm⁻¹ = 5.6926 × 10¹⁴ rad/s</code>, ta tìm được độ cứng lò xo liên kết cộng hóa trị <code>k = μ₁ · ω₁² ≈ 497 N/m</code>! Thay lại với <code>μ₂ = (12/7) u = 2.8466 × 10⁻²⁷ kg</code> cho <code>ν̃₂ = √(k/μ₂) ÷ (2πc) = <b>2216 cm⁻¹</b></code>!</p>
        `,
        finalAnswerHtml: 'Số sóng hấp thụ dự đoán của dao động hóa trị <code>C–D</code> là <code>ν̃₂ = 2216 cm⁻¹</code>.',
        answerCalcHtml: '<code>ν̃₂ = 3020 × √[(12/13) ÷ (12/7)] = 3020 × √(7/13) = 2216.07 ≈ 2216 cm⁻¹</code>.',
        answerVerifyHtml: 'Thực nghiệm đo phổ IR của <code>CDCl₃</code> tinh khiết cho đỉnh tại <code>~2254 cm⁻¹</code> (cao hơn lý thuyết điều hòa ~1.7% do tính phi điều hòa Morse của hố thế năng ở mức dao động thấp hơn của <code>C–D</code> — dẫn tới hiệu ứng đồng vị động học sơ cấp <code>k<sub>H</sub> / k<sub>D</sub> ≈ 6–7</code>!).',
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Bẫy riêng của Bài 4: Chia thẳng 3020 ÷ √2 = 2135 cm⁻¹!</div>
          <p>Quên công thức khối lượng rút gọn <code>μ = m₁m₂/(m₁ + m₂)</code> mà thay thẳng khối lượng của một mình nguyên tử <code>H (1)</code> và <code>D (2)</code> vào mẫu số sẽ ra <code>2135 cm⁻¹</code> (sai lệch mất <code>81 cm⁻¹</code> — vượt quá xa giới hạn chấm điểm của IChO!). Chỉ khi nguyên tử nặng có khối lượng rất lớn (như bề mặt Bạch kim <code>Pt = 195</code> gắn <code>H/D</code>) thì xấp xỉ <code>1/√2</code> mới tiệm cận đúng.</p>
        `
      }
    }
  ];

  /* ========================================================================
     BÁCH KHOA LÝ THUYẾT & CÔNG THỨC CẤP ĐỘ 4 (401..406)
     ======================================================================== */
  window.ENCYCLOPEDIA_LEVEL_4 = {
    401: {
      name: 'Thuyết Trường Tinh Thể Phức Bát Diện (Δo, CFSE, Mô-men Từ) & Động Học Phóng Xạ Hạt Nhân',
      formulaHtml: `
        <code>Δ<sub>o</sub></code> = ${frac('Nₐ · h · c', 'λ<sub>max</sub>')}; &nbsp;&nbsp;
        <code>|CFSE| = (0.4x − 0.6y)Δ<sub>o</sub> − (p − p₀)P</code>; &nbsp;&nbsp;
        <code>μ<sub>s</sub> = √[n(n + 2)] μ<sub>B</sub></code>; &nbsp;&nbsp;
        <code>t</code> = ${frac('t₁/₂', 'ln 2')} · ln${frac('N₀', 'N<sub>t</sub>')}
      `,
      symbolsHtml: '<code>Δ<sub>o</sub></code>: thông số tách trường bát diện; <code>x, y</code>: số electron ở mức <code>t₂g</code> và <code>e<sub>g</sub></code>; <code>P</code>: năng lượng ghép đôi; <code>n</code>: số electron độc thân; <code>μ<sub>B</sub></code>: Magneton Bohr; <code>t₁/₂</code>: chu kỳ bán rã phóng xạ.',
      operationHtml: 'Trường tĩnh điện (và tương tác liên kết σ/π theo thuyết MO-LFT) của 6 phối tử bát diện tách 5 obitan <code>d</code> thành hai phân mức <code>t₂g (−0.4Δ<sub>o</sub>)</code> và <code>e<sub>g</sub> (+0.6Δ<sub>o</sub>)</code>. Dãy quang hóa (<code>I⁻ &lt; Br⁻ &lt; Cl⁻ &lt; F⁻ &lt; OH⁻ &lt; H₂O &lt; NH₃ &lt; en &lt; NO₂⁻ &lt; CN⁻ ≈ CO</code>) quyết định phức ở trạng thái spin cao (<code>Δ<sub>o</sub> &lt; P</code>) hay spin thấp (<code>Δ<sub>o</sub> &gt; P</code>). Phân rã hạt nhân là quá trình lượng tử sơ cấp tuân theo động học bậc nhất nghiêm ngặt, hoàn toàn độc lập với nhiệt độ và trạng thái hóa học.',
      applicationsHtml: 'Chế tạo chất cản quang chụp cộng hưởng từ MRI (phức <code>Gd³⁺</code>), liệu pháp hóa trị ung thư Cisplatin, xúc tác đồng thể phức kim loại chuyển tiếp và định tuổi địa chất – khảo cổ học.',
      examFormulas: {
        1: '<b>Bài 1 (Quang phổ [Ti(H₂O)₆]³⁺):</b> Chuyển bước sóng hấp thụ cực đại <code>λ<sub>max</sub></code> sang năng lượng tách 1 mol phức nhờ <code>Δ<sub>o</sub> = Nₐ·h·c / λ<sub>max</sub></code>.',
        2: '<b>Bài 2 (Từ tính Fe²⁺ spin cao vs spin thấp):</b> So sánh <code>3d⁶</code> trường yếu <code>t₂g⁴e<sub>g²</sub> (n = 4)</code> với trường mạnh <code>t₂g⁶e<sub>g⁰</sub> (n = 0)</code> qua <code>μ<sub>s</sub> = √[n(n+2)]</code>.',
        3: '<b>Bài 3 (Đồng hồ địa chất U–Pb):</b> Phục hồi lượng mẹ ban đầu từ <code>N₀(U) = N<sub>t</sub>(U) + N<sub>t</sub>(Pb)</code> trước khi thay vào công thức phân rã bậc 1.',
        4: '<b>Bài 4 (CFSE có năng lượng ghép đôi):</b> Nhớ trừ số cặp ghép đôi có sẵn ở ion tự do <code>p₀</code> (với <code>d⁶</code> thì <code>p₀ = 1</code> nên spin thấp chỉ tốn thêm <code>2P</code>).'
      }
    },
    402: {
      name: 'Phương Trình Điện Hóa Nernst, Cộng Tính Giản Đồ Latimer & Định Luật Điện Phân Faraday',
      formulaHtml: `
        <code>E<sub>pin</sub> = E°<sub>pin</sub></code> − ${frac('R · T', 'n · F')} ln <code>Q</code>; &nbsp;&nbsp;
        <b>Latimer:</b> <code>n<sub>tổng</sub> E°<sub>tổng</sub> = ∑ n<sub>i</sub> E°<sub>i</sub></code>; &nbsp;&nbsp;
        <b>Faraday:</b> <code>n<sub>e</sub></code> = ${frac('I · t', 'F')}
      `,
      symbolsHtml: '<code>E<sub>pin</sub></code>: sức điện động (V); <code>n</code>: số electron trao đổi trong phương trình hợp thức; <code>Q</code>: thương số phản ứng; <code>F = 96485</code> (hoặc <code>96500</code>) C/mol; tại <code>298.15 K</code>: <code>(RT/F) ln 10 = 0.0592 V</code>.',
      operationHtml: 'Liên hệ nền tảng <code>ΔG = −nFE</code> biến mọi bài toán thế điện cực thành bài toán năng lượng tự do Gibbs: vì <code>ΔG°</code> có tính cộng tính nên tích số <code>n·E°</code> (chứ không phải bản thân <code>E°</code>!) mới được cộng trừ qua các bậc số oxi hóa. Trong bình điện phân dòng không đổi, tổng số mol electron đi qua catot và anot bằng nhau tại mọi thời điểm <code>t</code> và ưu tiên phóng điện theo trật tự tính oxi hóa (ở catot) và tính khử (ở anot) mạnh nhất trước.',
      applicationsHtml: 'Thiết kế ắc quy Lithium-ion, pin nhiên liệu PEMFC, mạ điện công nghiệp, tinh luyện đồng điện phân 99.99% và đo <code>pH / pK<sub>sp</sub></code> bằng cảm biến điện thế.',
      examFormulas: {
        1: '<b>Bài 1 (Pin Zn–Ag phi chuẩn):</b> Lập <code>Q = [Zn²⁺] / [Ag⁺]²</code> với số mũ hợp thức chính xác và <code>n = 2</code>.',
        2: '<b>Bài 2 (Điện phân CuSO₄ + NaCl):</b> Tính tổng quỹ <code>n<sub>e</sub> = I·t/F</code> rồi phân bổ độc lập cho chuỗi phản ứng ở Catot và chuỗi phản ứng ở Anot.',
        3: '<b>Bài 3 (Pin nồng độ đo Ksp):</b> Ghép cân bằng kết tủa <code>[Ag⁺]<sub>(−)</sub> = K<sub>sp</sub> / [Cl⁻]</code> vào phương trình Nernst của pin hai điện cực bạc.',
        4: '<b>Bài 4 (Giản đồ Latimer &amp; Tự phân hủy):</b> Dùng <code>n₃E°₃ = n₁E°₁ − n₂E°₂</code> tìm thế khử trung gian rồi tính <code>log₁₀ K = n<sub>pư</sub> · ΔE° / 0.0592</code> với <code>n<sub>pư</sub> = 1</code>.'
      }
    },
    403: {
      name: 'Phương Trình Động Học Tích Phân, Hệ Thức Nhiệt Độ Arrhenius & Xấp Xỉ Trạng Thái Dừng',
      formulaHtml: `
        <b>Bậc 1:</b> <code>ln([A]₀/[A]<sub>t</sub>) = kt</code>; &nbsp;
        <b>Bậc 2:</b> ${frac('1', '[A]<sub>t</sub>')} − ${frac('1', '[A]₀')} = <code>kt</code>; &nbsp;
        <b>Arrhenius:</b> ln${frac('k₂', 'k₁')} = ${frac('E<sub>a</sub>', 'R')}(${frac('1', 'T₁')} − ${frac('1', 'T₂')}); &nbsp;
        <b>SSA:</b> ${frac('d[I]', 'dt')} ≈ 0
      `,
      symbolsHtml: '<code>k</code>: hằng số tốc độ; <code>E<sub>a</sub></code>: năng lượng hoạt hóa (J/mol); <code>T₁, T₂</code>: nhiệt độ tuyệt đối (K); <code>[I]</code>: nồng độ tiểu phân trung gian hoạt động cao (gốc tự do, carbocation, phức <code>ES</code>).',
      operationHtml: 'Bậc phản ứng thực nghiệm quyết định dạng quy luật suy giảm nồng độ theo thời gian và sự phụ thuộc của chu kỳ bán hủy vào nồng độ đầu (<code>t₁/₂ ∝ [A]₀<sup>1−n</sup></code>). Với cơ chế nhiều giai đoạn có chất trung gian hoạt động tồn tại ở nồng độ rất nhỏ sau giai đoạn khởi mào ngắn, xấp xỉ trạng thái dừng Bodenstein (<code>d[I]/dt = 0</code>) biến hệ phương trình vi phân phi tuyến thành phương trình đại số giải được ngay định luật tốc độ vĩ mô.',
      applicationsHtml: 'Mô hình hóa dược động học thải trừ thuốc trong huyết tương, động học ức chế enzyme phát triển thuốc đích, kiểm soát phản ứng dây chuyền trùng hợp polymer và tầng ozon khí quyển.',
      examFormulas: {
        1: '<b>Bài 1 (Năng lượng hoạt hóa Arrhenius):</b> Đổi nhiệt độ sang Kelvin và đồng nhất <code>R = 8.314 J/(mol·K)</code> để rút <code>E<sub>a</sub></code> từ tỉ số <code>k₂ / k₁</code>.',
        2: '<b>Bài 2 (Động học bậc 2):</b> Khai thác hệ thức bất biến <code>t(x) = [x / (1 − x)] · t₁/₂</code> cho độ chuyển hóa <code>x = 0.80</code>.',
        3: '<b>Bài 3 (Trạng thái dừng Enzyme):</b> Giải <code>k₁[E][S] = (k₋₁ + k₂)[ES]</code> kết hợp <code>[E]₀ = [E] + [ES]</code> thu được phương trình Michaelis–Menten.',
        4: '<b>Bài 4 (Phản ứng bậc 1 song song):</b> Chất đầu giảm theo <code>e⁻⁽ᵏ¹⁺ᵏ²⁾ᵗ</code>, còn lượng chất đầu đã chuyển hóa chia vào hai nhánh theo tỉ lệ <code>k₁ : k₂</code>.'
      }
    },
    404: {
      name: 'Cân Bằng Kết Tủa Dị Thể Ksp, Tích Số Tan Điều Kiện Theo pH & Hòa Tan Tạo Phức',
      formulaHtml: `
        <code>M<sub>aX b</sub>(r)</code> ${eqRxn('')} <code>aM<sup>b+</sup> + bX<sup>a−</sup></code>: &nbsp; <code>K<sub>sp</sub> = [M<sup>b+</sup>]ᵃ [X<sup>a−</sup>]ᵇ</code>; &nbsp;&nbsp;
        <b>Ghép tạo phức:</b> <code>K<sub>hòa tan</sub> = K<sub>sp</sub> · β<sub>n</sub></code>
      `,
      symbolsHtml: '<code>K<sub>sp</sub></code>: tích số tan nhiệt động (chỉ phụ thuộc nhiệt độ); <code>β<sub>n</sub></code>: hằng số bền tổng cộng của phức chất <code>[ML<sub>n</sub>]</code>; hệ số proton hóa anion <code>α<sub>X</sub> = Kₐ / (Kₐ + [H⁺])</code>.',
      operationHtml: 'Kết tủa xuất hiện khi tích số ion vượt quá <code>K<sub>sp</sub></code> (<code>Q<sub>sp</sub> &gt; K<sub>sp</sub></code>) và tan trở lại khi một cân bằng cạnh tranh (như proton hóa anion bằng axit mạnh hoặc khóa cation bằng phối tử tạo phức bền <code>β<sub>n</sub></code>) kéo tích số ion tự do tụt xuống dưới <code>K<sub>sp</sub></code>. Khi dung dịch có nhiều ion cùng tạo kết tủa với một thuốc thử, thứ tự kết tủa được quyết định bởi <b>ngưỡng nồng độ thuốc thử tối thiểu</b> cần đạt chứ không phải bởi trị số thô của <code>K<sub>sp</sub></code>.',
      applicationsHtml: 'Chuẩn độ bạc Mohr/Volhard, tách chọn lọc đất hiếm và kim loại nặng trong thủy luyện – xử lý nước thải, giải thích sự hình thành hang động thạch nhũ và sỏi thận canxi oxalat.',
      examFormulas: {
        1: '<b>Bài 1 (Chuẩn độ Mohr Cl⁻ / CrO₄²⁻):</b> Tính <code>[Ag⁺]</code> tại ngưỡng xuất hiện <code>Ag₂CrO₄</code> rồi thế ngược vào <code>K<sub>sp</sub>(AgCl)</code> tìm <code>[Cl⁻]</code> còn sót.',
        2: '<b>Bài 2 (Hòa tan AgCl bằng NH₃):</b> Nhân <code>K = K<sub>sp</sub> · β₂</code> để tìm <code>[NH₃]</code> cân bằng, sau đó cộng thêm <code>2S</code> lượng <code>NH₃</code> nằm trong phức để ra <code>C₀</code>.',
        3: '<b>Bài 3 (Độ tan CaF₂ ở pH cố định):</b> Thay <code>[F⁻] = 2S ÷ (1 + [H⁺]/Kₐ)</code> vào <code>K<sub>sp</sub> = [Ca²⁺][F⁻]²</code>.',
        4: '<b>Bài 4 (Cửa sổ pH tách Fe³⁺ / Mg²⁺):</b> Xác định cận dưới tại <code>[Fe³⁺] = 10⁻⁶ M</code> (kết tủa hoàn toàn) và cận trên tại <code>[Mg²⁺]₀ = 0.100 M</code> (bắt đầu kết tủa).'
      }
    },
    405: {
      name: 'Hóa Sinh Peptit – Cacbohidrat (Vòng Haworth) & Chiến Lược Tổng Hợp Hữu Cơ Đa Bước',
      formulaHtml: `
        <b>Peptit n gốc:</b> <code>M = ∑M<sub>i</sub> − 18(n − 1)</code>; &nbsp;&nbsp;
        <b>Mutarotation:</b> <code>[α]<sub>cb</sub> = x<sub>α</sub>[α]<sub>α</sub> + x<sub>β</sub>[α]<sub>β</sub></code>; &nbsp;&nbsp;
        <b>Đa bước:</b> <code>H<sub>tổng</sub> = ∏ h<sub>i</sub></code>
      `,
      symbolsHtml: 'Đầu <b>N</b>: amino axit mang <code>–NH₂</code> tự do (viết bên trái); đầu <b>C</b>: amino axit mang <code>–COOH</code> tự do (viết bên phải); anome <code>α / β</code>: đồng phân lập thể tại cacbon hemiaxetal <code>C1</code> (hoặc <code>C2</code> của ketozơ); <code>AE</code>: độ kinh tế nguyên tử.',
      operationHtml: 'Cấu trúc bậc một của peptit được giải mã bằng cách phối hợp thuốc thử đầu mạch (Edman, Sanger) với các protease cắt chọn lọc vị trí nội mạch (Trypsin cắt đầu C của <code>Lys, Arg</code>; Chymotrypsin cắt đầu C của <code>Phe, Tyr, Trp</code>). Trong hóa học cacbohidrat, tương tác nội phân tử giữa nhóm <code>–OH</code> ở <code>C5</code> và nhóm <code>–CHO</code> ở <code>C1</code> khép vòng hemiacetal 6 cạnh tạo tâm bất đối mới <code>C1</code> có khả năng mở–đóng thuận nghịch trong nước.',
      applicationsHtml: 'Giải trình tự protein/kháng thể đơn dòng, thiết kế thuốc peptit giống GLP-1, tối ưu hóa quy trình tổng hợp xanh công nghiệp các hoạt chất giảm đau Ibuprofen, Naproxen, Oseltamivir.',
      examFormulas: {
        1: '<b>Bài 1 (Giải trình tự Hexapeptit):</b> Phối hợp đầu N từ Edman với nhát cắt bên phải <code>Lys</code> (Trypsin) và bên phải <code>Phe</code> (Chymotrypsin) cùng mảnh chồng lấp <code>T₂</code>.',
        2: '<b>Bài 2 (Cân bằng anome α/β D-glucozơ):</b> Dùng phương trình trộn tuyến tính góc quay cực riêng để tìm phần trăm đồng phân bền <code>β</code>.',
        3: '<b>Bài 3 (Thủy phân kiềm peptit có Glu):</b> Đếm tổng số nhóm <code>–COOH</code> toàn phân tử (kể cả nhánh <code>Glu</code>) để biết lượng <code>NaOH</code> phản ứng và số phân tử <code>H₂O</code> sinh ra.',
        4: '<b>Bài 4 (Chuỗi tổng hợp Ibuprofen):</b> Nhân tích hiệu suất 3 bước nối tiếp <code>h₁·h₂·h₃</code> trên số mol khung thơm bảo toàn <code>1 : 1</code>.'
      }
    },
    406: {
      name: 'Độ Bất Bão Hòa DBE, Quy Tắc Phân Mảnh Phổ Khối EI-MS & Dao Động Điều Hòa Hồng Ngoại IR',
      formulaHtml: `
        <code>DBE = C + 1</code> − ${frac('H + X − N', '2')}; &nbsp;&nbsp;
        <b>IR Hooke:</b> <code>ν̃</code> = ${frac('1', '2πc')}√${frac('k', 'μ')} &nbsp; với &nbsp; <code>μ</code> = ${frac('m₁m₂', 'm₁ + m₂')}
      `,
      symbolsHtml: '<code>DBE</code> (<i>Double Bond Equivalent</i>): tổng số vòng + số liên kết <code>π</code>; <code>m/z</code>: tỉ số khối lượng trên điện tích của ion trên phổ MS; <code>ν̃</code>: số sóng hấp thụ hồng ngoại (<code>cm⁻¹</code>); <code>μ</code>: khối lượng rút gọn của hai nguyên tử liên kết.',
      operationHtml: 'Phổ hồng ngoại IR đo tần số cộng hưởng của các dao động liên kết có làm biến thiên mô-men lưỡng cực (vùng nhóm chức <code>1500–4000 cm⁻¹</code> như <code>O–H ~3300</code>, <code>C≡N ~2250</code>, <code>C=O ~1680–1750 cm⁻¹</code>). Phổ khối lượng EI-MS bắn chùm electron <code>70 eV</code> tạo ion phân tử <code>M⁺•</code> rồi phân mảnh theo các hướng tạo cation bền nhất (cắt <code>α</code> tạo ion acylium/oxonium, cắt benzylic/allylic tạo tropylium <code>m/z = 91</code>, chuyển vị vòng 6 cạnh McLafferty) cùng chùm vạch đồng vị đặc trưng của <code>Cl, Br</code>.',
      applicationsHtml: 'Kiểm nghiệm doping thể thao, pháp y độc chất học (GC-MS / LC-MS/MS), giám sát ô nhiễm vi lượng dioxin và xác định cấu trúc hợp chất mới trong phòng thí nghiệm hữu cơ.',
      examFormulas: {
        1: '<b>Bài 1 (Tổ hợp DBE + IR + MS của xeton):</b> Kết hợp <code>DBE = 1</code>, đỉnh <code>1718 cm⁻¹</code>, base peak cắt <code>α</code> (<code>m/z = 43</code>) và vạch chuyển vị McLafferty (<code>m/z = 58</code>).',
        2: '<b>Bài 2 (Cụm đồng vị M / M+2 / M+4):</b> Khai triển tích đa thức đồng vị <code>(3 + x)ᵐ(1 + x)ⁿ</code> cho hợp chất chứa <code>m</code> nguyên tử Clo và <code>n</code> nguyên tử Brom.',
        3: '<b>Bài 3 (DBE dược chất chứa C, H, Cl, N, O):</b> Cộng halogen cùng <code>H</code>, trừ <code>N</code> và bỏ qua <code>O</code> trong công thức <code>DBE</code>; kiểm chứng bằng Quy tắc Nitơ.',
        4: '<b>Bài 4 (Dịch chuyển đồng vị IR C–H → C–D):</b> Tính tỉ số căn bậc hai của hai khối lượng rút gọn <code>√(μ<sub>CH</sub> / μ<sub>CD</sub>) = √(7/13)</code>.'
      }
    }
  };

  /* ========================================================================
     HỒ SƠ SƯ PHẠM SÂU 6 TRỤ CỘT CẤP ĐỘ 4 (401..406)
     ======================================================================== */
  window.DEEP_PEDAGOGY_LEVEL_4 = {
    401: {
      theoryConditionsHtml: 'Trong phức chất <b>tứ diện</b> (như <code>[CoCl₄]²⁻, [NiCl₄]²⁻</code>), thứ tự tách mức bị <b>đảo ngược hoàn toàn</b> so với bát diện (mức <code>e</code> nằm dưới, mức <code>t₂</code> nằm trên) và thông số tách rất nhỏ (<code>Δ<sub>t</sub> ≈ (4/9)Δ<sub>o</sub> &lt; P</code>), nên hầu như mọi phức tứ diện của kim loại chuyển tiếp dãy 3d đều có cấu hình <b>spin cao</b>! Với phức <code>d⁸</code> phối tử trường mạnh (như <code>[Ni(CN)₄]²⁻</code> hay mọi phức của <code>Pt²⁺, Pd²⁺, Au³⁺</code>), hình học ưu tiên chuyển sang <b>vuông phẳng</b> nghịch từ (<code>n = 0</code>).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Vật liệu chuyển tiếp spin (<i>Spin-Crossover Complexes</i> của <code>Fe²⁺</code>) có thể đổi màu và đổi từ tính (thuận từ ↔ nghịch từ) tức thì dưới xung ánh sáng laser hoặc thay đổi nhiệt độ vài độ C, đang được nghiên cứu làm bộ nhớ quang – từ mật độ siêu cao cấp phân tử.',
      problems: {
        1: {
          howToThinkHtml: 'Nhìn thấy bước sóng <code>λ (nm)</code> của phức <code>d¹</code> (hoặc <code>d⁹</code> như <code>Cu²⁺</code> chỉ có 1 hố electron!): lập tức nhớ hằng số chuyển đổi <code>Δ<sub>o</sub> (kJ/mol) ≈ 119705 ÷ λ(nm)</code> để kiểm chứng kết quả tính chi tiết từ <code>Nₐ·h·c / λ</code>!',
          theoryApplyHtml: 'Chỉ các ion <code>d¹</code> và <code>d⁹</code> bát diện mới có đúng 1 trạng thái kích thích cùng độ bội spin nên <code>hν = Δ<sub>o</sub></code> trực tiếp không bị nhiễu bởi lực đẩy giữa các electron d (tham số Racah B)!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu thay 6 phối tử <code>H₂O</code> bằng 6 phối tử <code>CN⁻</code> (đứng xa hơn về bên phải dãy quang hóa), đỉnh hấp thụ <code>λ<sub>max</sub></code> sẽ dịch chuyển về phía bước sóng ngắn hơn (tím/UV) hay dài hơn (đỏ)? (Đáp số: <code>Δ<sub>o</sub></code> tăng nên <code>λ<sub>max</sub></code> giảm — dịch chuyển <i>hypsochromic</i> về vùng sóng ngắn!).'
        },
        2: {
          howToThinkHtml: 'Luôn viết cấu hình nguyên tử trung hòa trước rồi bứt electron lớp ngoài cùng <code>4s</code> trước khi bứt <code>3d</code>! Sau đó kiểm tra vị trí phối tử trên dãy quang hóa để quyết định điền Hund toàn bộ 5 obitan trước (trường yếu) hay điền kín 3 obitan <code>t₂g</code> trước (trường mạnh).',
          theoryApplyHtml: 'Bảng tra nhanh từ <code>n → μ<sub>s</sub></code>: <code>n=1 → 1.73</code>; <code>n=2 → 2.83</code>; <code>n=3 → 3.87</code>; <code>n=4 → 4.90</code>; <code>n=5 → 5.92 μ<sub>B</sub></code> (phần nguyên của <code>μ<sub>s</sub></code> luôn xấp xỉ bằng <code>n</code> hoặc <code>n+0.9</code> — mẹo nhẩm ngược ra <code>n</code> cực nhanh khi đề cho sẵn <code>μ<sub>s</sub></code>!).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Một phức chất bát diện của <code>Co²⁺ (Z = 27)</code> có mô-men từ đo được là <code>1.85 μ<sub>B</sub></code>. Hãy cho biết phức đó thuộc loại spin cao hay spin thấp? (Đáp số: <code>Co²⁺ (3d⁷)</code> spin cao có <code>n = 3 → 3.87 μ<sub>B</sub></code>, còn spin thấp <code>t₂g⁶e<sub>g¹</sub></code> có <code>n = 1 → 1.73 μ<sub>B</sub></code>, vậy phức là <b>spin thấp</b>!).'
        },
        3: {
          howToThinkHtml: 'Trong mọi bài toán định tuổi phóng xạ (<code>¹⁴C</code> thì đo hoạt độ trực tiếp <code>A<sub>t</sub> / A₀</code>, còn <code>U–Pb, K–Ar, Rb–Sr</code> thì đo tỉ số Con/Mẹ hiện tại!), câu hỏi đầu tiên luôn là: <i>"Đề cho Con/Ban đầu hay Con/Còn lại?"</i>. Với Con/Còn lại = <code>R</code> thì <code>N₀ / N<sub>t</sub> = 1 + R</code>!',
          theoryApplyHtml: 'Kết hợp <code>N₀ = N<sub>t</sub> + N<sub>con</sub></code> với <code>ln(N₀ / N<sub>t</sub>) = (ln 2 / t₁/₂) · t</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Các nhà địa chất kiểm tra xem mẫu Zircon có bị rò rỉ chì hay không bằng cách đo đồng thời cặp đồng hồ thứ hai trên cùng tinh thể đó là <code>²³⁵U → ²⁰⁷Pb</code> (<code>t₁/₂ = 0.704 tỷ năm</code>). Với mẫu Zircon <code>1.935 tỷ năm</code> tuổi ở Bài 3, tỉ số <code>n(²⁰⁷Pb) / n(²³⁵U)</code> phải bằng bao nhiêu để hai đồng hồ khớp nhau (đường <i>Concordia</i>)? (Đáp số: <code>exp(1.9353 × ln 2 / 0.704) − 1 = 5.72</code>!).'
        },
        4: {
          howToThinkHtml: 'Khi tính <code>CFSE</code> có năng lượng ghép đôi <code>P</code>, luôn vẽ hai khung 5 ô vuông cạnh nhau: khung trái là ion tự do <code>dⁿ</code> (đếm <code>p₀</code> cặp), khung phải là phức chất <code>t₂gˣe<sub>gʸ</sub></code> (đếm <code>p</code> cặp). Hiệu số <code>(p − p₀)</code> mới là số cặp bị trường tinh thể <i>cưỡng bức</i> ghép thêm!',
          theoryApplyHtml: 'Với <code>d¹, d², d³</code> và mọi phức spin cao (<code>d⁴..d¹⁰</code>), luôn có <code>p = p₀</code> nên số hạng <code>P</code> bằng <code>0</code>! Số hạng <code>P</code> chỉ khác 0 ở phức spin thấp <code>d⁴ (1P), d⁵ (2P), d⁶ (2P), d⁷ (1P)</code>!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Giải thích bằng <code>CFSE</code> vì sao khi hòa tan <code>CoCl₂</code> vào dung dịch <code>NH₃</code> ngoài không khí, oxy không khí tự động oxi hóa rất dễ dàng <code>[Co(NH₃)₆]²⁺</code> thành <code>[Co(NH₃)₆]³⁺</code> dù <code>[Co(H₂O)₆]²⁺</code> trong nước lại hoàn toàn không bị không khí oxi hóa! (Đáp số: Phức <code>NH₃</code> của <code>Co³⁺</code> nhảy sang <code>d⁶</code> spin thấp thu được món lời <code>CFSE</code> khổng lồ <code>2.4Δ<sub>o</sub> − 2P</code>, làm giảm mạnh thế khử <code>E°(Co³⁺/Co²⁺)</code> từ <code>+1.84 V</code> trong nước xuống chỉ còn <code>+0.10 V</code> trong <code>NH₃</code>!).'
        }
      }
    },
    402: {
      theoryConditionsHtml: 'Phương trình Nernst dạng nồng độ giả định dung dịch loãng lý tưởng (hệ số hoạt độ <code>γ<sub>i</sub> = 1</code>) và áp suất khí bằng <code>1 bar</code>. Nếu phản ứng điện cực có mặt ion <code>H⁺</code> hoặc <code>OH⁻</code> (như <code>MnO₄⁻ + 8H⁺ + 5e ⇌ Mn²⁺ + 4H₂O</code> hay điện cực oxy <code>O₂ + 4H⁺ + 4e ⇌ 2H₂O</code>), thế điện cực phụ thuộc cực mạnh vào <b>pH của dung dịch</b> (giảm <code>0.0592 V</code> cho mỗi đơn vị pH khi tỉ lệ <code>H⁺ : e</code> là <code>1 : 1</code>)!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Giản đồ Pourbaix (đồ thị 2 chiều <code>E</code> theo <code>pH</code> xây dựng trực tiếp từ phương trình Nernst và <code>K<sub>sp</sub> / Kₐ</code>) là cẩm nang bắt buộc của kỹ sư chống ăn mòn tàu biển, đường ống dầu khí và thủy luyện pin xe điện tái chế.',
      problems: {
        1: {
          howToThinkHtml: 'Quy tắc kiểm tra dấu Nernst trong 2 giây: viết phương trình phản ứng tự xảy ra trong pin (<code>E°<sub>pin</sub> &gt; 0</code>). Nếu nồng độ sản phẩm tăng hoặc chất đầu giảm (<code>Q &gt; 1</code>), phản ứng yếu đi nên <code>E<sub>pin</sub> &lt; E°<sub>pin</sub></code>; ngược lại nếu <code>Q &lt; 1</code> thì <code>E<sub>pin</sub> &gt; E°<sub>pin</sub></code>!',
          theoryApplyHtml: 'Bội chung nhỏ nhất của electron trao đổi giữa <code>Zn → Zn²⁺ + 2e</code> và <code>Ag⁺ + 1e → Ag</code> là <code>n = 2</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu nhỏ thêm <code>NH₃</code> đặc dư vào riêng ngăn dương <code>Ag⁺</code> của pin Bài 1 để khóa <code>Ag⁺</code> thành phức <code>[Ag(NH₃)₂]⁺</code>, sức điện động của pin tăng hay giảm? (Đáp số: <code>[Ag⁺]</code> tự do giảm hàng chục triệu lần làm <code>Q</code> tăng vọt, khiến <code>E<sub>pin</sub></code> sụt giảm mạnh khoảng <code>0.43 V</code>!).'
        },
        2: {
          howToThinkHtml: 'Không bao giờ viết phương trình phân tử cho điện phân hỗn hợp có từ 2 muối trở lên! Hãy lập hai cột <b>Catot (−)</b> và <b>Anot (+)</b> song song, xếp hàng các ion theo thứ tự ưu tiên phóng điện rồi trừ dần vào tổng quỹ <code>n<sub>e</sub> = I·t / F</code>.',
          theoryApplyHtml: 'Mọi chất tách khỏi pha lỏng (kim loại bám vào điện cực + khí bay lên khỏi mặt thoáng) đều đóng góp vào độ giảm khối lượng dung dịch <code>Δm</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu nhúng một thanh <code>Al</code> dư vào dung dịch thu được sau khi dừng điện phân ở Bài 2 (biết <code>Al</code> phản ứng hết với axit dư), thể tích khí <code>H₂</code> (đkc <code>24.79 L/mol</code>) thoát ra thêm là bao nhiêu? (Đáp số: Dung dịch cuối dư <code>0.36 − 0.20 = 0.16 mol H⁺</code> ⇒ sinh thêm <code>0.08 mol H₂ = 1.983 L</code>!).'
        },
        3: {
          howToThinkHtml: 'Khi gặp một điện cực kim loại nhúng trong dung dịch chứa anion tạo kết tủa (hoặc phối tử tạo phức) với chính cation kim loại đó (điện cực loại 2 như <code>Ag/AgCl/Cl⁻</code> hay <code>Hg/Hg₂Cl₂/Cl⁻</code> calomel), cách đơn giản và ít nhầm dấu nhất là dùng luôn cặp gốc <code>E°(Mⁿ⁺/M)</code> rồi thế nồng độ vết <code>[Mⁿ⁺] = K<sub>sp</sub> / [X⁻]ⁿ</code> vào!',
          theoryApplyHtml: 'Nhờ cả hai cực đều là bạc, <code>E°(Ag⁺/Ag) = +0.800 V</code> tự động triệt tiêu, thậm chí đề không cần cho <code>E°(Ag⁺/Ag)</code> vẫn giải được chính xác!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính thế điện cực chuẩn <code>E°(AgCl/Ag, Cl⁻)</code> ở <code>25 °C</code> từ <code>E°(Ag⁺/Ag) = +0.800 V</code> và <code>pK<sub>sp</sub> = 9.77</code> vừa đo được (Đáp số: <code>0.800 − 0.0592 × 9.77 = +0.222 V</code> — chính là thế chuẩn của điện cực tham chiếu bạc clorua phổ biến nhất trong mọi máy đo pH hiện đại!).'
        },
        4: {
          howToThinkHtml: 'Vẽ sơ đồ tia số oxi hóa giảm dần từ trái sang phải (Latimer): <code>Cu²⁺ —(+0.153 V)→ Cu⁺ —(E°ₓ)→ Cu⁰</code>, và mũi tên bắc cầu ở dưới từ <code>Cu²⁺ —(+0.340 V)→ Cu⁰</code>. Ghi số electron lên từng mũi tên và viết phương trình "tích độ dài × thế": <code>1×0.153 + 1×E°ₓ = 2×0.340</code>!',
          theoryApplyHtml: 'Quy tắc nhận diện nhanh tự phân hủy trên giản đồ Latimer: hễ <code>E°<sub>phải</sub> &gt; E°<sub>trái</sub></code> thì dạng nằm giữa chắc chắn không bền, tự phân hủy thành hai dạng hai bên!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Vì sao <code>Cu⁺</code> không bền trong nước tạo <code>CuSO₄ + Cu</code>, nhưng khi có mặt ion <code>I⁻</code> thì ngược lại chính <code>Cu²⁺</code> lại oxi hóa <code>I⁻</code> để về hết kết tủa bền <code>CuI↓</code> của đồng(I)? (Đáp số: Kết tủa <code>CuI</code> có <code>K<sub>sp</sub> ≈ 10⁻¹²</code> cực nhỏ kéo nồng độ <code>[Cu⁺]</code> tự do tụt sâu, đảo ngược chiều thế khử <code>E°(Cu²⁺/CuI)</code> lên tới <code>+0.86 V &gt; E°(I₂/I⁻) = +0.54 V</code>!).'
        }
      }
    },
    403: {
      theoryConditionsHtml: 'Bậc phản ứng chỉ có thể bằng hệ số tỉ lượng phương trình đối với các <b>tác dụng cơ bản sơ cấp một bước</b> (<i>elementary steps</i>); đối với phản ứng tổng quát, bậc phản ứng bắt buộc phải xác định từ thực nghiệm hoặc suy diễn từ cơ chế qua xấp xỉ trạng thái dừng / bước quyết định tốc độ (RDS) và có thể là số nguyên, phân số (như <code>3/2</code> trong nhiệt phân <code>CH₃CHO</code>), số 0 hoặc thậm chí phụ thuộc vào vùng nồng độ (như enzyme Michaelis–Menten: bậc 1 khi <code>[S] ≪ K<sub>M</sub></code> nhưng chuyển sang bậc 0 khi bão hòa <code>[S] ≫ K<sub>M</sub></code>)!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Trong phát triển thuốc điều trị ung thư và kháng virus, các nhà hóa dược thiết kế các phân tử tương tự trạng thái chuyển tiếp (<i>transition-state analogs</i>) có hằng số ức chế <code>K<sub>i</sub></code> cỡ picomol (<code>10⁻¹² M</code>) khóa cứng túi hoạt động của enzyme đích dựa trên đồ thị động học Michaelis–Menten / Lineweaver–Burk.',
      problems: {
        1: {
          howToThinkHtml: 'Kiểm tra chiều biến thiên trước và sau khi bấm máy: phản ứng sơ cấp thông thường luôn có <code>E<sub>a</sub> &gt; 0</code> (thường trong khoảng <code>30 – 250 kJ/mol</code>), nghĩa là nhiệt độ cao hơn luôn đi với hằng số tốc độ <code>k</code> lớn hơn!',
          theoryApplyHtml: 'Viết <code>(1/T₁ − 1/T₂) = (T₂ − T₁)/(T₁T₂)</code> giữ trọn độ chính xác chữ số có nghĩa của máy tính.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Dự đoán hằng số tốc độ <code>k₃</code> của phản ứng ở Bài 1 khi đun nóng lên <code>67 °C (340 K)</code> (Đáp số: <code>k₃ = 0.385 × exp[(50000/8.314) × (20 / (320×340))] = 1.16 L/(mol·s)</code>).'
        },
        2: {
          howToThinkHtml: 'Nhìn đơn vị của hằng số tốc độ <code>k</code> là biết ngay bậc phản ứng kể cả khi đề giấu bậc: <code>s⁻¹</code> là <b>bậc 1</b>; <code>L/(mol·s) = M⁻¹·s⁻¹</code> là <b>bậc 2</b>; <code>mol/(L·s) = M·s⁻¹</code> là <b>bậc 0</b>!',
          theoryApplyHtml: 'Với phương trình đề cho sẵn <code>−d[C₄H₆]/dt = k[C₄H₆]²</code>, tích phân trực tiếp ra <code>1/[A]<sub>t</sub> − 1/[A]₀ = kt</code> (chú ý nếu đề định nghĩa <code>v = −½ d[C₄H₆]/dt = k′[C₄H₆]²</code> thì <code>k = 2k′</code>, nhưng tỉ số theo <code>t₁/₂</code> vẫn giữ nguyên <code>t = 4·t₁/₂ = 1000 s</code>!).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu tăng nồng độ ban đầu của <code>C₄H₆</code> ở Bài 2 lên gấp đôi thành <code>0.0400 mol/L</code> ở cùng <code>600 K</code>, thời gian để chuyển hóa <code>80%</code> lúc này là bao nhiêu giây? (Đáp số: Với bậc 2, tăng gấp đôi nồng độ đầu làm rút ngắn một nửa chu kỳ bán hủy còn <code>125 s</code> ⇒ thời gian đạt 80% giảm còn <code>500 s</code>!).'
        },
        3: {
          howToThinkHtml: 'Gặp bất kỳ cơ chế nào có tiểu phân trung gian <code>I</code>: viết tất cả mũi tên đi VÀO <code>I</code> cộng lại ở vế trái, tất cả mũi tên đi RA khỏi <code>I</code> cộng lại ở vế phải! Đừng bao giờ bỏ sót mũi tên nghịch <code>k₋₁</code>!',
          theoryApplyHtml: 'Khi tổng lượng xúc tác <code>[E]₀</code> cố định và nhỏ, luôn phải dùng phương trình bảo toàn tâm hoạt động <code>[E]₀ = [E]<sub>tự do</sub> + [ES]</code> vì ta không đo được <code>[E]<sub>tự do</sub></code> mà chỉ biết <code>[E]₀</code> lúc pha dung dịch!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính hiệu suất xúc tác <code>k<sub>cat</sub> / K<sub>M</sub></code> của enzyme ở Bài 3 và so sánh với giới hạn khuếch tán trong nước (<code>~10⁸–10⁹ M⁻¹·s⁻¹</code>): (Đáp số: <code>k₂ / K<sub>M</sub> = 4000 ÷ (5×10⁻⁴) = 8.0 × 10⁶ M⁻¹·s⁻¹</code> — một enzyme có hiệu quả xúc tác rất cao!).'
        },
        4: {
          howToThinkHtml: 'Khắc ghi nguyên lý <b>Kiểm soát động học (Kinetic Control)</b> của phản ứng song song không thuận nghịch: tỉ số nồng độ hai sản phẩm <code>[B]/[C] = k₁/k₂</code> là hằng số bất biến từ giây đầu tiên cho tới tận khi <code>t → ∞</code>!',
          theoryApplyHtml: 'Tổng lượng sản phẩm tại thời điểm <code>t</code> là <code>[B]<sub>t</sub> + [C]<sub>t</sub> = [A]₀(1 − e⁻⁽ᵏ¹⁺ᵏ²⁾ᵗ)</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu hai nhánh ở Bài 4 là <b>thuận nghịch</b> (có thể quay ngược về <code>A</code> khi để thời gian rất dài hoặc đun nóng), tỉ số <code>[B]/[C]</code> lúc <code>t → ∞</code> còn bằng <code>k₁/k₂</code> nữa không? (Đáp số: Lúc đầu ở thời gian ngắn vẫn bằng <code>k₁/k₂</code> — kiểm soát động học; nhưng khi <code>t → ∞</code> hệ chuyển sang <b>kiểm soát nhiệt động</b> với <code>[B]<sub>∞</sub> / [C]<sub>∞</sub> = K₁ / K₂ = exp[−(G°<sub>B</sub> − G°<sub>C</sub>)/RT]</code> ưu tiên sản phẩm bền hơn!).'
        }
      }
    },
    404: {
      theoryConditionsHtml: 'Trong các bài toán tích số tan nâng cao của VChO &amp; IChO, phải luôn kiểm tra <b>các cân bằng phụ cạnh tranh</b> của cả cation lẫn anion với dung môi nước: anion của axit yếu (<code>S²⁻, CO₃²⁻, PO₄³⁻, CN⁻, F⁻, CrO₄²⁻</code>) sẽ bị proton hóa theo pH; còn cation kim loại điện tích cao (<code>Fe³⁺, Al³⁺, Bi³⁺, Hg²⁺</code>) lại bị thủy phân tạo phức hiđroxo nếu không có axit dư giữ pH thấp!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Liệu pháp giải độc kim loại nặng (như ngộ độc Chì, Thủy ngân, Đồng trong bệnh Wilson) sử dụng các phối tử đa càng tạo phức vòng càng cua siêu bền như <code>CaNa₂EDTA</code> hay <code>D-penicillamine</code> (<code>log β &gt; 18</code>) để hòa tan và kéo sạch các cặn kim loại độc ra khỏi mô cơ thể qua đường thận.',
      problems: {
        1: {
          howToThinkHtml: 'Quy trình 3 bước chuẩn cho mọi bài toán kết tủa phân đoạn 2 ion <code>X, Y</code> bằng thuốc thử <code>R</code>: (1) Tính <code>[R]₁</code> để <code>X</code> bắt đầu kết tủa và <code>[R]₂</code> để <code>Y</code> bắt đầu kết tủa; (2) Chất nào có <code>[R]</code> nhỏ hơn sẽ kết tủa trước; (3) Thay giá trị <code>[R]</code> lớn hơn vào <code>K<sub>sp</sub></code> của chất kết tủa trước để biết lượng còn sót!',
          theoryApplyHtml: 'Luôn kiểm tra bậc mũ hợp thức trước khi khai căn: muối <code>AB</code> không khai căn, muối <code>A₂B</code> khai căn bậc hai cho <code>A</code>!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Muốn điểm xuất hiện kết tủa <code>Ag₂CrO₄</code> trùng khít 100% với điểm tương đương lý thuyết của phép chuẩn độ <code>NaCl</code> (nơi <code>[Ag⁺] = [Cl⁻] = √K<sub>sp</sub>(AgCl) = 1.342 × 10⁻⁵ M</code>), nồng độ chỉ thị <code>[CrO₄²⁻]</code> tại điểm tương đương phải được pha bằng bao nhiêu? (Đáp số: <code>[CrO₄²⁻] = 1.00×10⁻¹² ÷ (1.80×10⁻¹⁰) = 5.56 × 10⁻³ M</code>!).'
        },
        2: {
          howToThinkHtml: 'Khi nhân hai hằng số cân bằng <code>K = K<sub>sp</sub> · β₂</code>, hãy nhìn giá trị của <code>K</code> ngay lập tức: nếu <code>K ≪ 1</code> (như <code>2.88 × 10⁻³</code> ở đây) nghĩa là phản ứng hòa tan <b>không tự chạy hết theo tỉ lệ hợp thức 1:2</b> mà cần một lượng lớn phối tử tự do nằm dư lúc cân bằng!',
          theoryApplyHtml: 'Phương trình bảo toàn phối tử <code>C₀(L) = [L]<sub>tự do</sub> + n · [ML<sub>n</sub>]</code> là chốt kiểm tra cuối cùng bắt buộc.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Thay <code>AgCl</code> bằng <code>0.0300 mol AgI</code> (<code>K<sub>sp</sub> = 8.5 × 10⁻¹⁷</code>) thì cần dung dịch <code>NH₃</code> nồng độ bao nhiêu mới hòa tan hết trong <code>1.00 L</code>? (Đáp số: <code>K = 1.36 × 10⁻⁹ ⇒ [NH₃] ≈ 813 M</code> — vượt xa nồng độ <code>NH₃</code> đặc bão hòa <code>~15 M</code>, chứng minh định lượng vì sao <code>AgI</code> hoàn toàn không tan trong <code>NH₃</code>!).'
        },
        3: {
          howToThinkHtml: 'Phân biệt cực kỹ 2 dạng đề: Dạng A (như Bài 3) là hòa tan vào <b>dung dịch đệm có pH cố định sẵn</b> (khi đó <code>[H⁺]</code> là hằng số đã biết, giải một dòng ra <code>S</code>); Dạng B là hòa tan vào dung dịch axit mạnh loãng chưa đệm (như <code>HCl 10⁻³ M</code>) — khi đó chính <code>F⁻</code> tan ra sẽ ăn bớt <code>H⁺</code> làm pH tăng lên nên phải viết thêm phương trình bảo toàn proton!',
          theoryApplyHtml: 'Hệ số khuếch đại độ tan của muối <code>MA₂</code> trong đệm pH cố định là <code>S / S₀ = (1 + [H⁺]/Kₐ)<sup>2/3</sup></code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính độ tan của <code>CaF₂</code> trong dung dịch đệm cố định ở <code>pH = 2.00</code> (Đáp số: <code>1 + 10⁻² / 6.5×10⁻⁴ = 16.385 ⇒ S = ∛(3.9×10⁻¹¹ × 16.385² / 4) = 1.38 mmol/L</code> — tăng gấp <code>6.4</code> lần!).'
        },
        4: {
          howToThinkHtml: 'Vẽ trục ngang <code>pH</code> từ <code>0</code> đến <code>14</code> và đánh dấu 4 mốc: <code>[Fe bắt đầu: 2.00] === [Fe xong (10⁻⁶ M): 3.33] ---------- CỬA SỔ TÁCH SẠCH ---------- [Mg bắt đầu: 9.00] === [Mg xong: 10.5]</code>. Bức tranh trục số giúp không bao giờ lấy nhầm mốc!',
          theoryApplyHtml: 'Tiêu chuẩn phân tích định lượng chuẩn quốc tế cho "kết tủa hoàn toàn" là nồng độ ion còn lại <code>≤ 10⁻⁶ M</code> (hoặc <code>≤ 0.1%</code> nồng độ đầu nếu đề quy định riêng).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Có thể tách hoàn toàn <code>Fe²⁺ 0.010 M</code> (<code>K<sub>sp</sub>(Fe(OH)₂) = 8.0 × 10⁻¹⁶</code>) khỏi <code>Mg²⁺ 0.100 M</code> chỉ bằng cách chỉnh pH không? (Đáp số: <code>Fe²⁺</code> kết tủa hoàn toàn tại <code>[OH⁻] = √(8×10⁻¹⁶ / 10⁻⁶) = 2.83×10⁻⁵ M → pH = 9.45 &gt; 9.00</code> — hai vùng chồng lấn nhau nên <b>không tách sạch được</b> nếu không oxi hóa <code>Fe²⁺</code> lên <code>Fe³⁺</code> trước bằng <code>H₂O₂</code> hoặc <code>HNO₃</code>!).'
        }
      }
    },
    405: {
      theoryConditionsHtml: 'Khi viết hoặc giải mã công thức <b>Haworth</b> của đường vòng 6 cạnh <code>D-piranozơ</code>: nhóm <code>–CH₂OH</code> ở <code>C5</code> luôn vẽ hướng <b>lên trên</b> mặt phẳng vòng; các nhóm <code>–OH</code> nằm bên <b>phải</b> trên công thức chiếu Fischer sẽ quay <b>xuống dưới</b> vòng Haworth ("Phải – Dưới"), còn bên trái Fischer quay lên trên! Ở đồng phân <code>α-D</code>, nhóm <code>–OH</code> anome ở <code>C1</code> nằm ngược phía (<i>trans</i>, hướng xuống) so với <code>–CH₂OH</code> ở <code>C5</code>; còn ở đồng phân <code>β-D</code> thì hai nhóm cùng hướng lên trên (<i>cis</i>)!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Kỹ thuật tổng hợp peptit pha rắn <b>Merrifield</b> (SPPS — Nobel Hóa học 1984) neo đầu C của amino axit vào hạt nhựa polymer rồi ghép tuần tự từng amino axit đã bảo vệ nhóm <code>Fmoc/Boc</code> từ đầu C ngược về đầu N bằng robot tự động, cho phép tổng hợp chuỗi 50 amino axit trong vài giờ với hiệu suất mỗi bước <code>&gt; 99.5%</code>!',
      problems: {
        1: {
          howToThinkHtml: 'Bảng tóm tắt "dao mổ phân tử" bắt buộc thuộc cho VChO &amp; IChO:<br/>• <b>Edman (<code>PhNCS</code>) / Sanger (<code>DNFB</code>)</b>: nhận diện <b>đầu N</b>.<br/>• <b>Carboxypeptidase / Hydrazinolysis</b>: nhận diện <b>đầu C</b>.<br/>• <b>Trypsin</b>: cắt đầu C của <code>Lys, Arg</code>.<br/>• <b>Chymotrypsin</b>: cắt đầu C của <code>Phe, Tyr, Trp</code>.<br/>• <b>Cyanogen bromide (<code>CNBr</code>)</b>: cắt đặc hiệu đầu C của <code>Met</code> (chứa lưu huỳnh)!',
          theoryApplyHtml: 'Luôn kiểm tra số mảnh tạo thành: nếu peptit có 1 gốc <code>Lys</code> mà Trypsin cắt thành 2 mảnh thì <code>Lys</code> nằm ở bên trong mạch; nếu Trypsin không cắt được mảnh nào (trừ khi sau nó là <code>Pro</code>) thì chính <code>Lys</code> nằm ở đầu C cuối mạch!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính điểm đẳng điện <code>pI</code> xấp xỉ của hexapeptit <code>X = Val–Phe–Lys–Ala–Glu–Gly</code> biết phân tử chứa 1 nhóm <code>–NH₂</code> đầu N (<code>pKₐ ≈ 8.0</code>), 1 nhóm <code>–NH₂</code> nhánh <code>Lys</code> (<code>pKₐ ≈ 10.5</code>), 1 nhóm <code>–COOH</code> đầu C (<code>pKₐ ≈ 3.2</code>) và 1 nhóm <code>–COOH</code> nhánh <code>Glu</code> (<code>pKₐ ≈ 4.3</code>): (Đáp số: Dạng lưỡng cực trung hòa điện nằm giữa nấc mất proton của <code>Glu (4.3)</code> và đầu N <code>(8.0)</code> ⇒ <code>pI = ½(4.3 + 8.0) ≈ 6.15</code>!).'
        },
        2: {
          howToThinkHtml: 'Gặp bài toán trộn 2 dạng đồng phân cân bằng có góc quay cực biết trước: dùng ngay sơ đồ đường chéo trên trục số <code>[18.7° ——— 52.7° ——————— 112.2°]</code>: chất nào có góc quay cực gần <code>52.7°</code> hơn thì chất đó chiếm tỉ lệ nhiều hơn (<code>52.7</code> gần <code>18.7</code> hơn nên dạng <code>β</code> chắc chắn <code>&gt; 50%</code>)!',
          theoryApplyHtml: 'Liên kết với nhiệt động học: từ tỉ số cân bằng <code>K = [β]/[α] = 59.5 / 34.0 = 1.750</code>, ta tính được luôn độ chênh năng lượng tự do chuẩn giữa hai anome trong nước là <code>ΔG° = −RT ln(1.750) = −1.39 kJ/mol</code> nghiêng về dạng <code>β</code>!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Vì sao ở trạng thái tự do trong dung môi ít phân cực (có hiệu ứng anomeric lập thể điện tử mạnh giữa cặp e oxy vòng với <code>σ*(C1–X)</code>), các dẫn xuất glucopiranozyl halogenua lại ưu tiên dạng <code>α</code> (axial) hơn dạng <code>β</code>, nhưng trong dung dịch nước thì dạng <code>β-D-glucozơ</code> (equatorial) lại bền hơn? (Đáp số: Nước solvát hóa tạo liên kết hiđro cực mạnh với <code>β-OH</code> nằm chìa thoáng ở biên equatorial, lấn át hiệu ứng anomeric nội phân tử!).'
        },
        3: {
          howToThinkHtml: 'Khi gặp bài toán hỗn hợp hoặc peptit chứa <code>Glu / Asp / Lys</code> tác dụng với <code>NaOH</code> hoặc <code>HCl</code>, cách an toàn và nhanh gấp đôi lập phương trình peptit là <b>quy thẳng về các muối đầu cuối</b> (<code>GlyNa, AlaNa, GluNa₂</code> + kiềm dư) dựa trên bảo toàn từng gốc amino axit và bảo toàn nguyên tố Natri!',
          theoryApplyHtml: 'Bảo toàn Natri kiểm tra cực nhanh: tổng <code>0.70 mol Na</code> nằm trong <code>0.20 GlyNa + 0.20 AlaNa + 0.10 GluNa₂ (0.20 Na) + 0.10 NaOH dư = 0.70 mol Na</code>!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu thay <code>0.700 mol NaOH</code> ở Bài 3 bằng dung dịch chứa <code>0.700 mol HCl</code> dư rồi cô cạn nhẹ (giả sử <code>HCl</code> dư bay hơi hết khi làm khô chân không), khối lượng muối amoni clorua khan thu được là bao nhiêu? (Đáp số: Cả 5 gốc chỉ có đúng 5 nhóm <code>–NH₂</code> nhận <code>0.500 mol HCl</code>, cộng thêm <code>0.400 mol H₂O</code> thủy phân 4 liên kết peptit: <code>m = 40.30 + 0.400×18 + 0.500×36.5 = 65.75 g</code>!).'
        },
        4: {
          howToThinkHtml: 'Trong bài toán dây chuyền sản xuất hóa dược theo tấn hoặc kilôgam, mẹo giữ đơn vị trong sáng nhất là dùng <b>kilomol (<code>kmol</code>)</b> đi cặp với <b>kilôgam (<code>kg</code>)</b> — mọi con số phân tử khối <code>134, 206</code> giữ nguyên y hệt như tính gam và mol mà không cần nhân chia <code>10³</code> hay <code>10⁶</code>!',
          theoryApplyHtml: 'Theo dõi một "nhãn nguyên tố hoặc khung vòng bảo toàn" (ở đây là vòng benzen <code>C₆H₄</code>: 1 mol chất đầu có 1 vòng benzen → 1 mol Ibuprofen có 1 vòng benzen) giúp bỏ qua hoàn toàn khối lượng phân tử của các chất trung gian!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Ibuprofen có 1 nguyên tử cacbon bất đối ở vị trí α cạnh nhóm <code>–COOH</code>, trong đó chỉ có đồng phân <code>(S)-(+)-Ibuprofen</code> có hoạt tính kháng viêm tức thì (cơ thể người có enzyme isomerase tự chuyển chậm dạng <code>(R)</code> sang <code>(S)</code>!). Hãy xác định cấu hình <code>(S)</code> theo thứ tự ưu tiên CIP của 4 nhóm gắn vào <code>C*</code>: (Đáp số: <code>–COOH (1) &gt; –C₆H₄CH₂CH(CH₃)₂ (2) &gt; –CH₃ (3) &gt; –H (4)</code>!).'
        }
      }
    },
    406: {
      theoryConditionsHtml: 'Công thức <code>DBE = C + 1 − (H + X − N)/2</code> giả định các nguyên tố ở trạng thái hóa trị cộng hóa trị tiêu chuẩn thấp nhất (<code>C = 4, N = 3, O/S = 2, H/X = 1</code>). Nếu phân tử chứa nguyên tố ở mức oxi hóa mở rộng bát tử (như <code>S(VI)</code> trong nhóm sunfon <code>–SO₂–</code>, <code>P(V)</code> trong <code>R₃P=O</code> hay muối amoni bậc bốn <code>R₄N⁺Cl⁻</code>), hãy đưa về dạng công thức cấu tạo cộng hóa trị tương đương hoặc đếm trực tiếp từ khung liên kết!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Kính viễn vọng không gian <b>James Webb (JWST)</b> đang hoạt động ngoài vũ trụ chính là một máy quang phổ hồng ngoại khổng lồ: bằng cách đọc các vạch hấp thụ dao động IR của <code>CH₄, CO₂, H₂O, SO₂</code> và hợp chất lưu huỳnh đi xuyên qua khí quyển các ngoại hành tinh cách Trái Đất hàng trăm năm ánh sáng, các nhà hóa học thiên thể giải mã thành phần khí quyển mà không cần bay tới đó!',
      problems: {
        1: {
          howToThinkHtml: 'Thứ tự chuẩn 3 bước khi mở bất kỳ đề bài phổ tổng hợp nào của UKChO / IChO:<br/><b>Bước 1:</b> Tính ngay <code>DBE</code> từ công thức phân tử (nếu <code>DBE ≥ 4</code> nghi ngờ ngay vòng benzen!).<br/><b>Bước 2:</b> Quét phổ <b>IR</b> ở 3 vùng vàng: <code>3200–3600 (O–H, N–H)</code>, <code>2100–2260 (C≡C, C≡N)</code> và <code>1650–1780 cm⁻¹ (C=O)</code>.<br/><b>Bước 3:</b> Tính hiệu số khối lượng bị mất <code>Δm = M − (m/z)</code> trên phổ <b>MS</b> (mất <code>15 = CH₃</code>, mất <code>18 = H₂O</code>, mất <code>28 = C₂H₄/CO</code>, mất <code>29 = C₂H₅/CHO</code>, mất <code>43 = C₃H₇/CH₃CO</code>)!',
          theoryApplyHtml: 'Sự có mặt đồng thời của <code>m/z = 43</code> và mảnh chẵn McLafferty <code>m/z = 58</code> khóa cứng duy nhất cấu trúc <i>pentan-2-on</i> trong số mọi đồng phân <code>C₅H₁₀O</code>!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Đồng phân xeton mạch nhánh <i>3-metylbutan-2-on</i> (<code>CH₃–CO–CH(CH₃)₂</code>) cũng có nhóm <code>CH₃CO–</code> cho vạch <code>m/z = 43</code>; hỏi trên phổ MS của nó có xuất hiện vạch chuyển vị McLafferty <code>m/z = 58</code> hay không? (Đáp số: <b>KHÔNG!</b> Vì mạch isopropyl chỉ dài tới cacbon <code>β</code>, không có cacbon <code>γ</code> nên không thể chuyển vị McLafferty — giúp phân biệt ngay cả <i>pentan-2-on</i> với <i>3-metylbutan-2-on</i>!).'
        },
        2: {
          howToThinkHtml: 'Nhìn cụm peak ion phân tử cách nhau <code>2 đơn vị (M, M+2, M+4...)</code> trên phổ MS là lập tức nghĩ tới <b>Clo (3:1)</b> và <b>Brom (1:1)</b> (vì Flo <code>¹⁹F</code> và Iot <code>¹²⁷I</code> đều chỉ có <b>1 đồng vị tự nhiên duy nhất 100%</b> nên không bao giờ tạo vạch <code>M+2</code>!).',
          theoryApplyHtml: 'Đa thức <code>(3 + x)ᵐ(1 + x)ⁿ</code> giải được mọi tổ hợp: ví dụ <code>CHCl₃</code> (3 Clo) có <code>(3 + x)³ = 27 : 27 : 9 : 1</code>!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Một hợp chất hữu cơ chứa brom và clo cho cụm 4 vạch <code>M : M+2 : M+4 : M+6</code> có tỉ lệ cường độ <code>3 : 7 : 5 : 1</code>. Hãy xác định số nguyên tử Cl và Br trong phân tử! (Đáp số: Phân tích nhân tử <code>3 + 7x + 5x² + x³ = (3 + x)(1 + x)²</code> ⇒ chứa <b>1 nguyên tử Cl và 2 nguyên tử Br</b>!).'
        },
        3: {
          howToThinkHtml: 'Sau khi tính xong <code>DBE</code> từ công thức phân tử, nếu đề cho biết các nhóm chức có mặt thì luôn làm phép cộng kiểm tra ngược <code>∑(vòng + liên kết π)</code> để chắc chắn 100% không cộng trừ nhầm!',
          theoryApplyHtml: 'Quy tắc Nitơ là bộ lọc chống sai số tuyệt vời: số nguyên tử N lẻ ↔ <code>M</code> lẻ; số nguyên tử N chẵn (hoặc bằng 0) ↔ <code>M</code> chẵn.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính độ bất bão hòa <code>DBE</code> của phân tử cafein <code>C₈H₁₀N₄O₂</code> và cho biết khối lượng phân tử danh định của cafein là chẵn hay lẻ (Đáp số: <code>DBE = 8 + 1 − (10 − 4)/2 = 6</code>; có 4 nguyên tử N chẵn nên <code>M = 194</code> là số chẵn!).'
        },
        4: {
          howToThinkHtml: 'Hai quy luật cốt lõi của định luật Hooke hồng ngoại: (1) Liên kết càng bội thì lò xo càng cứng (<code>k<sub>ba</sub> &gt; k<sub>đôi</sub> &gt; k<sub>đơn</sub></code> ⇒ <code>ν̃(C≡C ~2150) &gt; ν̃(C=C ~1650) &gt; ν̃(C–C ~1100 cm⁻¹)</code>); (2) Nguyên tử càng nhẹ thì khối lượng rút gọn <code>μ</code> càng nhỏ nên số sóng càng cao (<code>C–H ~3000 &gt; C–D ~2216 &gt; C–Cl ~750 cm⁻¹</code>)!',
          theoryApplyHtml: 'Tỉ số <code>√(μ₁ / μ₂)</code> khử sạch mọi hệ số chuyển đổi đơn vị u sang kg hay tốc độ ánh sáng <code>c</code>!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Liên kết <code>¹²C≡¹⁴N</code> trong hợp chất nitril hấp thụ tại <code>2250 cm⁻¹</code>. Nếu đánh dấu đồng vị kép thành <code>¹³C≡¹⁵N</code> (lấy <code>m = 13.0, 15.0 u</code>), đỉnh hấp thụ IR dịch xuống bao nhiêu <code>cm⁻¹</code>? (Đáp số: <code>μ₁ = 84/13, μ₂ = 195/28 ⇒ ν̃₂ = 2250 × √[(84/13)/(195/28)] = 2167 cm⁻¹</code>!).'
        }
      }
    }
  };
})();
