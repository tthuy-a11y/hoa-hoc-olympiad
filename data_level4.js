/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO — CẤP ĐỘ 4 (LỚP 11–12 VChO, MENDELEEV IMChO & IChO)
   8 Chuyên đề (401..408) × 4 Bài thực chiến = 32 Bài toán hoàn chỉnh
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
      domain: "atom",
      curriculumRank: 1,
      traditions: ["ru_eu","intl"],
      topic: "Chuyên đề 01: Thuyết Trường Tinh Thể Phức Chất Bát Diện (Δo, CFSE, Từ Tính) & Động Học Phóng Xạ",
      shortTitle: "Thuyết Trường Tinh Thể Phức Chất (Δo, Từ Tính) & Động Học Phóng Xạ",
      title: "Năng Lượng Tách Trường Tinh Thể Bát Diện Δo Từ Cực Đại Hấp Thụ UV–Vis Của [Ti(H₂O)₆]³⁺",
      exam: "IChO Preparatory & Đề HSG Quốc Gia VChO",
      stars: 4,
      vizId: "chem_401_complex",
      vizTitle: "Giản Đồ Tách Mức Obitan 3d Bát Diện (t₂g / eg), Cạnh Tranh Spin Cao – Thấp & Quang Phổ Hấp Thụ",
      vizGuideHtml: "Kéo thanh trượt độ mạnh phối tử (dãy quang hóa) hoặc bước sóng kích thích <code>λ</code> để quan sát khoảng tách <code>Δo</code>, sự đảo cấu hình spin và màu sắc bổ phụ của dung dịch phức.",
      answerUnit: "kJ/mol",
      answerTolerance: {"value":240.4,"relTol":0.005,"absTol":0.5},
      answerPlaceholder: "Nhập năng lượng tách Δo theo kJ/mol (VD: 240.4)...",
      acceptedAnswers: ["240.4","240,4"],
      statementHtml: `
        <p>Ion titan(III) trong nước tồn tại dưới dạng phức chất bát diện <code>[Ti(H₂O)₆]³⁺</code> (với <code>Ti</code> có số hiệu nguyên tử <code>Z = 22</code>) mang màu tím đỏ đặc trưng. Trên phổ hấp thụ điện tử UV–Vis, dung dịch <code>[Ti(H₂O)₆]³⁺</code> cho một đỉnh hấp thụ d–d cực đại tại bước sóng <code>λ<sub>max</sub> = 498 nm</code> (<code>1 nm = 10⁻⁹ m</code>), ứng với sự nhảy của electron duy nhất trên phân lớp <code>3d</code> từ mức năng lượng thấp <code>t₂g</code> lên mức năng lượng cao <code>e<sub>g</sub></code>. Cho hằng số Planck <code>h = 6.626 × 10⁻³⁴ J·s</code>, tốc độ ánh sáng trong chân không <code>c = 3.00 × 10⁸ m/s</code> và hằng số Avogadro <code>Nₐ = 6.022 × 10²³ mol⁻¹</code>.</p>
                <p>Tính năng lượng tách trường tinh thể bát diện <code>Δ<sub>o</sub></code> của phức <code>[Ti(H₂O)₆]³⁺</code> (theo đơn vị <code>kJ/mol</code>, làm tròn đến 1 chữ số thập phân).</p>
      `,
      hints: [
        "Viết cấu hình electron của nguyên tử <code>Ti (Z = 22)</code>: <code>[Ar] 3d² 4s²</code> ⇒ Khi mất 3 electron tạo <code>Ti³⁺</code> (nhớ mất <code>4s²</code> trước rồi mất 1 electron <code>3d</code>!), ion <code>Ti³⁺</code> có cấu hình đơn giản nhất <code>3d¹</code> (<code>t₂g¹ e<sub>g⁰</sub></code>).",
        "Năng lượng của 1 photon gây chuyển mức <code>t₂g → e<sub>g</sub></code> là <code>ε = h · c ÷ λ<sub>max</sub></code>. Đừng quên nhân với hằng số Avogadro <code>Nₐ</code> để chuyển từ năng lượng của 1 ion sang năng lượng của <b>1 mol</b> phức chất!",
        "Đổi <code>498 nm = 498 × 10⁻⁹ m</code> để tính ra <code>J/mol</code> rồi chia cho <code>1000</code> để ra <code>kJ/mol</code>."
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Ở trạng thái ion khí tự do <code>Ti³⁺</code>, cả 5 obitan phân lớp <code>3d</code> suy biến cùng một mức năng lượng. Khi 6 phân tử phối tử <code>H₂O</code> mang cặp electron tự do tiến vào dọc theo 3 trục tọa độ Đề-các <code>±x, ±y, ±z</code> tạo hình học bát diện đều (<code>O<sub>h</sub></code>), hai obitan có thùy mật độ electron chĩa thẳng trực diện vào phối tử (<code>d<sub>z²</sub></code> và <code>d<sub>x²−y²</sub></code>, tạo thành phân mức <code>e<sub>g</sub></code>) chịu lực đẩy tĩnh điện mạnh nhất nên bị nâng năng lượng lên mức <code>+0.6 Δ<sub>o</sub></code>; ngược lại, ba obitan có thùy nằm xen kẽ trên mặt phẳng phân giác giữa các trục (<code>d<sub>xy</sub>, d<sub>yz</sub>, d<sub>zx</sub></code>, tạo thành phân mức <code>t₂g</code>) ít bị đẩy hơn nên hạ xuống mức <code>−0.4 Δ<sub>o</sub></code> để bảo toàn trọng tâm năng lượng (<i>barycenter</i>). Phức <code>[Ti(H₂O)₆]³⁺</code> hấp thụ chọn lọc photon vùng lục–lam tại <code>λ<sub>max</sub> = 498 nm</code> để kích thích electron duy nhất nhảy từ <code>t₂g</code> lên <code>e<sub>g</sub></code>, khiến ánh sáng truyền qua tới mắt người có màu bổ phụ là <b>tím đỏ</b>. Một công thức thay số máy móc <code>ε = h · c ÷ λ</code> sẽ thất bại ngay nếu học sinh quên quy đổi từ năng lượng của <i>1 tiểu phân phức</i> sang năng lượng của <i>1 mol phức chất</i> bằng hằng số Avogadro <code>Nₐ</code>, hoặc không kiểm tra cấu hình <code>3d¹</code> để chắc chắn đỉnh hấp thụ ứng trực tiếp với <code>Δ<sub>o</sub></code> mà không bị nhiễu bởi lực đẩy giữa các electron <code>d</code>.</p>
                  <ol>
                    <li><b>Mở khóa 1 (Xác lập cấu hình điện tử 3d¹ không nhiễu Racah):</b> Viết cấu hình nguyên tử <code>Ti (Z = 22)</code> rồi bứt electron lớp ngoài cùng <code>4s</code> trước <code>3d</code> để khẳng định <code>Ti³⁺</code> là hệ <code>3d¹</code> đơn giản nhất — chỉ có duy nhất một bước chuyển spin cho phép <code>t₂g¹ e<sub>g</sub>⁰ → t₂g⁰ e<sub>g</sub>¹</code> có năng lượng photon khớp đúng bằng <code>Δ<sub>o</sub></code>.</li>
                    <li><b>Mở khóa 2 (Đồng bộ hóa toàn bộ hệ đơn vị chuẩn SI trước khi nhân chia):</b> Chuyển bước sóng từ nanomet sang mét (<code>1 nm = 10⁻⁹ m</code>) để khớp thứ nguyên với tốc độ ánh sáng <code>c (m/s)</code> và hằng số Planck <code>h (J·s)</code>.</li>
                    <li><b>Mở khóa 3 (Quy mô hóa từ vi mô lượng tử lên vĩ mô nhiệt động học 1 mol):</b> Nhân năng lượng một photon <code>ε</code> với hằng số Avogadro <code>Nₐ (mol⁻¹)</code> để thu năng lượng theo <code>J/mol</code>, sau đó chia cho <code>1000</code> để chuyển sang <code>kJ/mol</code>.</li>
                  </ol>
      `,
      solutions: [
        {
          tab: "Cách 1: Định luật lượng tử Planck – Einstein ★",
          title: "Phương pháp chuẩn quy năng lượng photon hấp thụ d–d sang 1 mol phức chất bát diện",
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Đổi đơn vị chuẩn SI &amp; Thiết lập cấu hình điện tử ion trung tâm):</b> Từ đề bài, ta kiểm kê đầy đủ các thông số vật lý – hóa học và quy đổi đồng bộ về hệ đơn vị quốc tế SI:</p>
                      <ul>
                        <li><b>Cấu hình electron ion trung tâm <code>Ti³⁺</code>:</b> Nguyên tử Titan trung hòa (<code>Z = 22</code>) có cấu hình <code>[Ar] 3d² 4s²</code>. Khi ion hóa mất 3 electron để tạo cation <code>Ti³⁺</code>, hai electron ở lớp ngoài cùng <code>4s²</code> bị bứt ra trước, tiếp theo mất 1 electron ở phân lớp <code>3d</code>, cho cấu hình <code>[Ar] 3d¹</code>. Trong trường tinh thể bát diện của 6 phối tử <code>H₂O</code>, trạng thái cơ bản là <code>t₂g¹ e<sub>g</sub>⁰</code> và trạng thái kích thích là <code>t₂g⁰ e<sub>g</sub>¹</code>.</li>
                        <li><b>Bước sóng hấp thụ cực đại:</b> <code>λ<sub>max</sub> = 498 nm = 498 × 10⁻⁹ m = 4.98 × 10⁻⁷ m</code> (hệ số quy đổi chuẩn <code>1 nm = 10⁻⁹ m</code>).</li>
                        <li><b>Bộ hằng số vật lý nền tảng:</b> Hằng số Planck <code>h = 6.626 × 10⁻³⁴ J·s</code>; tốc độ ánh sáng trong chân không <code>c = 3.00 × 10⁸ m/s</code>; hằng số Avogadro <code>Nₐ = 6.022 × 10²³ mol⁻¹</code>; hệ số đổi năng lượng <code>1 kJ = 10³ J = 1000 J</code>.</li>
                      </ul>
                      <p>✅ <b>Chốt Bước 1:</b> Phức bát diện <code>[Ti(H₂O)₆]³⁺</code> có tâm kim loại cấu hình <code>3d¹</code> với bước sóng cộng hưởng điện tử chuẩn SI là <code>λ<sub>max</sub> = 4.98 × 10⁻⁷ m</code>.</p>

                      <p><b>Bước 2 (Áp dụng điều kiện cộng hưởng Bohr – Planck – Einstein &amp; Lập hệ thức chữ cho 1 mol phức):</b> Vì hệ <code>3d¹</code> chỉ chứa duy nhất 1 electron trên phân lớp <code>d</code> nên hoàn toàn không tồn tại năng lượng đẩy tĩnh điện giữa các electron <code>d–d</code> (không xuất hiện tham số Racah <code>B</code> như ở các hệ <code>d²..d⁸</code>). Điều kiện hấp thụ cộng hưởng lượng tử đòi hỏi năng lượng <code>ε</code> của 1 photon tại đỉnh <code>λ<sub>max</sub></code> bằng đúng khoảng tách năng lượng giữa hai phân mức <code>e<sub>g</sub> (+0.6 Δ<sub>o</sub>)</code> và <code>t₂g (−0.4 Δ<sub>o</sub>)</code> của một ion phức. Nhân lên cho <code>Nₐ</code> tiểu phân trong 1 mol phức chất, ta thiết lập được phương trình chữ tường minh:</p>
                      <div class="math-block"><code>Δ<sub>o</sub></code> = <code>Nₐ · ε</code> = <code>Nₐ · h · ν<sub>max</sub></code> = <span class="m-frac"><span class="num">Nₐ · h · c</span><span class="den">λ<sub>max</sub></span></span></div>
                      <ul>
                        <li>Vế trái <code>Δ<sub>o</sub></code> là năng lượng tách trường tinh thể bát diện tính trên 1 mol ion phức (đơn vị chuẩn SI là <code>J/mol</code>).</li>
                        <li>Tử số vế phải <code>Nₐ · h · c</code> là hằng số năng lượng–bước sóng mol phổ quát (thứ nguyên <code>mol⁻¹ · J·s · m·s⁻¹ = J·m/mol</code>).</li>
                        <li>Mẫu số <code>λ<sub>max</sub></code> là bước sóng tại cực đại dải hấp thụ d–d tính bằng mét (<code>m</code>).</li>
                      </ul>
                      <p>✅ <b>Chốt Bước 2:</b> Hệ thức định lượng chính xác không qua xấp xỉ là <code>Δ<sub>o</sub> = (Nₐ · h · c) ÷ λ<sub>max</sub></code>.</p>

                      <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Trước hết, ta tính tường minh tích ba hằng số ở tử số để kiểm soát chữ số có nghĩa, sau đó chia cho bước sóng <code>λ<sub>max</sub></code> và quy đổi từ <code>J/mol</code> sang <code>kJ/mol</code>:</p>
                      <div class="math-block"><code>Nₐ · h · c</code> = (6.022 × 10²³ mol⁻¹) × (6.626 × 10⁻³⁴ J·s) × (3.00 × 10⁸ m/s)<br/>= (6.022 × 6.626 × 3.00) × 10<sup>23 − 34 + 8</sup> = 119.705316 × 10⁻³ = 0.1197053 J·m/mol</div>
                      <p>Thay giá trị tử số <code>0.1197053 J·m/mol</code> và mẫu số <code>λ<sub>max</sub> = 498 × 10⁻⁹ m</code> vào biểu thức của <code>Δ<sub>o</sub></code>:</p>
                      <div class="math-block"><code>Δ<sub>o</sub></code> = <span class="m-frac"><span class="num">0.1197053 J·m/mol</span><span class="den">498 × 10⁻⁹ m</span></span> = <span class="m-frac"><span class="num">1.197053 × 10⁸</span><span class="den">498</span></span> J/mol = 240372.1 J/mol</div>
                      <p>Chia kết quả cho <code>1000 J/kJ</code> để chuyển về đơn vị <code>kJ/mol</code> theo yêu cầu đề bài:</p>
                      <div class="math-block"><code>Δ<sub>o</sub></code> = <span class="m-frac"><span class="num">240372.1 J/mol</span><span class="den">1000 J/kJ</span></span> = 240.3721 kJ/mol ≈ <b>240.4 kJ/mol</b></div>
                      <p>✅ <b>Chốt Bước 3:</b> Làm tròn đến 1 chữ số thập phân, năng lượng tách trường tinh thể bát diện đạt <code>Δ<sub>o</sub> = 240.4 kJ/mol</code>.</p>

                      <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra thứ nguyên / Giới hạn vật lí &amp; Kết luận):</b></p>
                      <ul>
                        <li><b>Thử lại ngược bước sóng:</b> Lấy <code>Δ<sub>o</sub> = 240.372 kJ/mol = 240372 J/mol</code> thay ngược vào <code>λ = (Nₐ · h · c) ÷ Δ<sub>o</sub> = 0.1197053 ÷ 240372 = 4.9800 × 10⁻⁷ m = 498.0 nm</code> (khớp 100% dữ kiện phổ UV–Vis ban đầu).</li>
                        <li><b>Kiểm tra giới hạn vật lý quang phổ khả kiến:</b> Vùng ánh sáng nhìn thấy trải từ <code>400 nm</code> (tím, <code>≈ 299.3 kJ/mol</code>) đến <code>700 nm</code> (đỏ, <code>≈ 171.0 kJ/mol</code>). Giá trị <code>240.4 kJ/mol</code> nằm chính giữa dải năng lượng khả kiến, giải thích hợp lý màu tím đỏ đặc trưng của dung dịch muối <code>Ti(III)</code> và phù hợp với độ lớn trường tinh thể điển hình (<code>150 – 300 kJ/mol</code>) của cation hóa trị <code>+3</code> dãy <code>3d</code> với phối tử aquơ.</li>
                      </ul>
                      <p>Vậy năng lượng tách trường tinh thể bát diện của phức <code>[Ti(H₂O)₆]³⁺</code> là <b><code>Δ<sub>o</sub> = 240.4 kJ/mol</code></b>.</p>
          `
        },
        {
          tab: "Cách 2: Qua số sóng phổ học cm⁻¹",
          title: "Quy chuẩn qua đơn vị số sóng ν̃ (cm⁻¹) chuyên dụng của quang phổ trường phối tử",
          bodyHtml: `
            <p><b>Bước 1 (Quy đổi bước sóng λ<sub>max</sub> sang số sóng quang phổ ν̃ theo đơn vị cm⁻¹):</b> Trong thuyết trường tinh thể và quang phổ phân tử quốc tế, khoảng tách mức obitan thường được đo trực tiếp trên trục số sóng <code>ν̃ = 1 ÷ λ<sub>max</sub></code> (số bước sóng nằm trong <code>1 cm</code> chiều dài). Vì <code>1 cm = 10⁻² m = 10⁷ nm</code>, ta có:</p>
                      <div class="math-block"><code>ν̃<sub>max</sub></code> = <span class="m-frac"><span class="num">1</span><span class="den">λ<sub>max</sub></span></span> = <span class="m-frac"><span class="num">10⁷ nm/cm</span><span class="den">498 nm</span></span> = 20080.32 cm⁻¹</div>

                      <p><b>Bước 2 (Thiết lập hệ số chuyển đổi năng lượng mol từ cm⁻¹ sang kJ/mol và nhân trực tiếp):</b> Một đơn vị số sóng <code>1 cm⁻¹ = 100 m⁻¹</code> tương ứng với năng lượng mol bằng <code>Nₐ · h · c × 100 m⁻¹ = 0.1197053 × 100 = 11.97053 J/mol = 0.01197053 kJ/mol</code> (tức <code>1 kJ/mol ≈ 83.5385 cm⁻¹</code>). Nhân số sóng của phức chất với hệ số quy đổi này:</p>
                      <div class="math-block"><code>Δ<sub>o</sub></code> = 20080.32 cm⁻¹ × 0.01197053 <span class="m-frac"><span class="num">kJ/mol</span><span class="den">cm⁻¹</span></span> = 240.372 kJ/mol ≈ <b>240.4 kJ/mol</b></div>

                      <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cả hai phương pháp đều dẫn tới cùng giá trị chính xác <code>240.372 kJ/mol ≈ 240.4 kJ/mol</code>. Trong phòng thi VChO và IChO, <b>Cách 2</b> đặc biệt lợi hại ở các bài toán tổ hợp nhiều câu hỏi liên hoàn: dữ liệu dãy quang hóa, năng lượng ghép đôi <code>P</code> và tham số Racah <code>B</code> trong bảng tra quốc tế hầu hết đều cho theo đơn vị <code>cm⁻¹</code> (ví dụ <code>20080 cm⁻¹</code>), nên tính qua <code>ν̃ (cm⁻¹)</code> giúp bạn so sánh trực tiếp <code>Δ<sub>o</sub></code> với <code>P</code> hoặc tính <code>CFSE</code> ngay lập tức trước khi đổi sang <code>kJ/mol</code> ở dòng cuối cùng.</p>
          `
        },
        {
          tab: "Cách 3: Hằng số tích gộp 119705 / λ(nm)",
          title: "Biến đổi giải tích gộp ba hằng số cơ bản (Nₐ·h·c) khử triệt để bậc lũy thừa mũ 10",
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập bất biến quang hóa học mol Einstein E<sub>mol</sub> · λ = Nₐ · h · c):</b> Trong mọi bài toán quang phổ điện tử, quang phân ly liên kết hay tách mức trường tinh thể quy về <code>1 mol</code> tiểu phân (<code>1 Einstein</code> photon), ba hằng số vật lý cơ bản <code>Nₐ</code>, <code>h</code> và <code>c</code> luôn xuất hiện cùng nhau dưới dạng tích bất biến. Gom trước tất cả các bậc lũy thừa mũ 10 của hệ SI và hệ số đổi đơn vị <code>1 m = 10⁹ nm</code>, <code>1 kJ = 10³ J</code> vào một hằng số gộp duy nhất:</p>
            <div class="math-block"><code>Nₐ · h · c</code> = (6.022 × 10²³ mol⁻¹) × (6.626 × 10⁻³⁴ J·s) × (3.00 × 10⁸ m/s) = 0.1197053 J·m/mol<br/>⇒ <code>C<sub>Einstein</sub></code> = 0.1197053 J·m/mol × ${frac('10⁹ nm/m', '10³ J/kJ')} = 1.197053 × 10⁵ kJ·nm/mol = 119,705.3 kJ·nm/mol</div>

            <p><b>Bước 2 (Thay trực tiếp bước sóng λ<sub>max</sub> = 498 nm bằng một phép chia duy nhất không làm tròn trung gian):</b> Đối với hệ đơn electron <code>3d¹</code> của phức bát diện <code>[Ti(H₂O)₆]³⁺</code> (chuyển mức duy nhất <code>t₂g¹e<sub>g</sub>⁰ → t₂g⁰e<sub>g</sub>¹</code>), năng lượng tách trường bát diện bằng đúng năng lượng mol photon tại đỉnh hấp thụ:</p>
            <div class="math-block"><code>Δ<sub>o</sub></code> = ${frac('C<sub>Einstein</sub>', 'λ<sub>max</sub>(nm)')} = ${frac('119,705.3 kJ·nm/mol', '498 nm')} = 240.3721 kJ/mol ≈ <b>240.4 kJ/mol</b></div>

            <p><b>Bước 3 (Đối chiếu với Cách 1–2 &amp; Khi nào nên ưu tiên Cách 3 trong phòng thi IChO / USNCO / HSGQG):</b> Ba cách đều hội tụ chính xác về <code>240.372 kJ/mol ≈ 240.4 kJ/mol</code> vì hằng số <code>119,705.3</code> chỉ là sự thu gọn thứ nguyên trước của Cách 1 và nghịch đảo số sóng của Cách 2 (<code>10⁷ × 0.01197053</code>). Tuy nhiên trong áp lực thời gian của phòng thi IChO / USNCO / HSGQG, hơn 80% lỗi mất điểm ở câu quang phổ bắt nguồn từ bấm nhầm dấu mũ âm <code>10⁻³⁴</code>, <code>10⁻⁹</code> hoặc quên chia <code>1000</code> ra <code>kJ</code>; ghi nhớ hằng số kiểm chứng <b><code>E (kJ/mol) ≈ 119,627 ÷ λ(nm)</code></b> (với <code>c = 2.9979 × 10⁸ m/s</code>) hoặc <b><code>119,705 ÷ λ(nm)</code></b> (với <code>c = 3.00 × 10⁸ m/s</code>) của <b>Cách 3</b> giúp bạn nhẩm kiểm tra bậc độ lớn (<code>400 nm ↔ 299 kJ/mol</code>, <code>500 nm ↔ 239 kJ/mol</code>, <code>600 nm ↔ 199 kJ/mol</code>) chỉ trong 3 giây và khóa cứng độ chính xác tuyệt đối!</p>
          `
        }
      ],
      finalAnswerHtml: "Năng lượng tách trường tinh thể bát diện của <code>[Ti(H₂O)₆]³⁺</code> là <code>Δ<sub>o</sub> = 240.4 kJ/mol</code>.",
      answerCalcHtml: "<code>Nₐ·h·c = 6.022×10²³ × 6.626×10⁻³⁴ × 3.00×10⁸ = 0.1197053 J·m/mol ⇒ Δ<sub>o</sub> = 0.1197053 ÷ (498×10⁻⁹ m × 1000 J/kJ) = 240.372 ≈ 240.4 kJ/mol</code>.",
      answerVerifyHtml: "Thử lại hai chiều: <code>λ<sub>max</sub> = 0.1197053 ÷ 240372 = 4.980×10⁻⁷ m = 498 nm</code> (khớp tuyệt đối); quy ra số sóng <code>ν̃ = 20080.3 cm⁻¹</code> nằm đúng miền hấp thụ lục–lam (<code>490–505 nm</code>), hoàn toàn nhất quán với màu tím đỏ bổ phụ của dung dịch <code>[Ti(H₂O)₆]³⁺</code>.",
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp trong đề VChO / IChO</div>
                  <ul>
                    <li><b>Bẫy 1 (Quên nhân hằng số Avogadro Nₐ hoặc quên chia 1000 ra kJ):</b> Nhiều thí sinh chỉ tính năng lượng của <i>một photon đơn lẻ</i> <code>ε = h·c ÷ λ = 3.990 × 10⁻¹⁹ J</code> (dẫn tới đáp số sai <code>3.99 × 10⁻²² kJ</code>), hoặc tính đúng ra <code>J/mol</code> nhưng quên đổi sang <code>kJ/mol</code> (dẫn tới đáp số sai <code>240372</code>).</li>
                    <li><b>Bẫy 2 (Bứt nhầm electron 3d trước 4s khi viết cấu hình cation kim loại chuyển tiếp):</b> Nếu viết cấu hình <code>Ti (Z = 22)</code> rồi bứt 3 electron từ <code>3d²</code> trước sẽ lầm tưởng còn electron trên <code>4s</code>; quy tắc bắt buộc là khi tạo ion <code>Mⁿ⁺</code>, toàn bộ electron lớp ngoài <code>4s</code> phải tách ra trước electron <code>3d</code>!</li>
                    <li><b>Bẫy 3 (Đổi sai lũy thừa nanomet sang mét):</b> Nhầm <code>1 nm = 10⁻⁶ m</code> (micromet) hoặc <code>10⁻¹⁰ m</code> (Ångström) khiến <code>Δ<sub>o</sub></code> lệch đi 10 đến 1000 lần (ra sai <code>0.24 kJ/mol</code> hoặc <code>2404 kJ/mol</code>).</li>
                  </ul>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Trong thực tế, đỉnh hấp thụ của <code>[Ti(H₂O)₆]³⁺</code> hơi bất đối xứng (có vai phụ) do <b>hiệu ứng Jahn–Teller</b> làm biến dạng nhẹ hình bát diện khi mức suy biến chứa electron không đối xứng!</p>
      `,

      exam2: {
        title: "Độ Giảm Mô-men Từ Spin Khi Thay Phối Tử Trường Yếu H₂O Bằng Trường Mạnh CN⁻ Ở Phức Fe(II)",
        exam: "Mendeleev IMChO & Đề VChO Ngày 1",
        twistSummary: "Khảo sát bước chuyển pha từ thuận từ mạnh (spin cao, t₂g⁴ eg²) sang nghịch từ hoàn toàn (spin thấp, t₂g⁶ eg⁰) của ion 3d⁶ dưới tác dụng của dãy quang hóa.",
        answerUnit: "μB",
        answerTolerance: {"value":4.9,"relTol":0.006,"absTol":0.02},
        answerPlaceholder: "Nhập độ giảm mô-men từ Δμs (VD: 4.90)...",
        acceptedAnswers: ["4.9","4.90","4,9","4,90"],
        statementHtml: `
          <p>Ion sắt(II) <code>Fe²⁺</code> (với <code>Fe</code> có số hiệu nguyên tử <code>Z = 26</code>) tạo phức bát diện màu lục nhạt <code>[Fe(H₂O)₆]²⁺</code> với phối tử trường yếu <code>H₂O</code> (thỏa mãn <code>Δ<sub>o</sub> &lt; P</code>, cấu hình spin cao) và tạo phức bát diện màu vàng nhạt <code>[Fe(CN)₆]⁴⁻</code> với phối tử trường mạnh <code>CN⁻</code> (thỏa mãn <code>Δ<sub>o</sub> &gt; P</code>, cấu hình spin thấp), trong đó <code>P</code> là năng lượng ghép đôi electron. Mô-men từ chỉ tính theo spin của phức chất được xác định bởi công thức <code>μ<sub>s</sub> = √[n(n + 2)]</code> (đơn vị Magneton Bohr, <code>μ<sub>B</sub></code>), với <code>n</code> là số electron độc thân trên ion trung tâm.</p>
                    <p>Tính độ giảm mô-men từ spin <code>Δμ<sub>s</sub> = μ<sub>s</sub>([Fe(H₂O)₆]²⁺) − μ<sub>s</sub>([Fe(CN)₆]⁴⁻)</code> khi chuyển hoàn toàn phức aquơ sang phức xianua (theo đơn vị <code>μ<sub>B</sub></code>, làm tròn đến 2 chữ số thập phân).</p>
        `,
        hints: [
          "Viết cấu hình của <code>Fe (Z = 26)</code>: <code>[Ar] 3d⁶ 4s²</code> ⇒ Ion <code>Fe²⁺</code> mất 2 electron <code>4s</code> còn cấu hình <code>[Ar] 3d⁶</code>!",
          "Xếp 6 electron vào 3 obitan dưới <code>t₂g</code> và 2 obitan trên <code>e<sub>g</sub></code>: khi trường yếu (<code>Δ<sub>o</sub> &lt; P</code>), electron ưu tiên điền độc thân khắp cả 5 obitan theo quy tắc Hund trước khi ghép đôi (<code>t₂g⁴ e<sub>g²</sub></code>) ⇒ đếm số electron độc thân <code>n₁</code>!",
          "Khi trường mạnh (<code>Δ<sub>o</sub> &gt; P</code>), cả 6 electron dồn hết vào lấp đầy 3 obitan tầng dưới (<code>t₂g⁶ e<sub>g⁰</sub></code>) ⇒ đếm số electron độc thân <code>n₂</code> rồi tính hiệu <code>√[n₁(n₁+2)] − √[n₂(n₂+2)]</code>."
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Khi xếp electron thứ 4 trở đi vào 5 obitan <code>3d</code> đã tách thành hai tầng <code>t₂g</code> (tầng dưới, 3 obitan) và <code>e<sub>g</sub></code> (tầng trên, 2 obitan), hệ lượng tử phải giải bài toán tối ưu năng lượng giữa hai chi phí đối kháng: <b>năng lượng tách trường <code>Δ<sub>o</sub></code></b> (chi phí để đưa electron leo lên tầng cao <code>e<sub>g</sub></code>) và <b>năng lượng ghép đôi <code>P</code></b> (chi phí lực đẩy tĩnh điện Coulomb + mất năng lượng trao đổi lượng tử khi nhét chung 2 electron trái chiều spin vào cùng một obitan <code>t₂g</code>). Với cấu hình <code>3d⁶</code> của <code>Fe²⁺</code>, sự thay thế phối tử trường yếu <code>H₂O</code> (chỉ cho σ, <code>Δ<sub>o</sub> &lt; P</code>) bằng phối tử trường mạnh <code>CN⁻</code> (vừa cho σ mạnh vừa nhận liên kết ngược <code>π*</code> kéo tụt mức <code>t₂g</code> xuống sâu, làm <code>Δ<sub>o</sub> &gt; P</code>) tạo ra bước chuyển pha từ tính ngoạn mục nhất dãy kim loại chuyển tiếp: phức chuyển từ trạng thái <b>spin cao thuận từ mạnh</b> sang <b>spin thấp nghịch từ hoàn toàn</b>! Áp dụng máy móc công thức <code>μ<sub>s</sub> = √[n(n + 2)]</code> mà xác định sai số oxi hóa của sắt hoặc xếp sai electron theo quy tắc Hund sẽ phá hỏng hoàn toàn bài toán.</p>
                    <ol>
                      <li><b>Mở khóa 1 (Khóa chính xác số oxi hóa và cấu hình 3d⁶ của tâm sắt):</b> Bảo toàn điện tích trên cả hai ion phức <code>[Fe(H₂O)₆]²⁺</code> và <code>[Fe(CN)₆]⁴⁻</code> để chứng minh cả hai đều chứa <code>Fe²⁺ ([Ar] 3d⁶)</code>.</li>
                      <li><b>Mở khóa 2 (Dựng sơ đồ lấp đầy obitan t₂g / eg ở hai chế độ trường):</b> So sánh <code>Δ<sub>o</sub> &lt; P</code> (điền độc thân tối đa khắp 5 obitan theo Hund → <code>t₂g⁴ e<sub>g</sub>²</code>) với <code>Δ<sub>o</sub> &gt; P</code> (ưu tiên ghép đôi kín 3 obitan tầng dưới → <code>t₂g⁶ e<sub>g</sub>⁰</code>) để đếm chính xác số electron độc thân <code>n₁</code> và <code>n₂</code>.</li>
                      <li><b>Mở khóa 3 (Định lượng độ hụt mô-men từ spin Δμs):</b> Tính riêng <code>μ<sub>s1</sub></code> và <code>μ<sub>s2</sub></code> theo đơn vị Magneton Bohr <code>μ<sub>B</sub></code> rồi lấy hiệu số giữ đủ chữ số có nghĩa.</li>
                    </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Xác định số oxi hóa &amp; Cấu hình phân lớp 3d của tâm kim loại):</b> Kiểm tra điện tích phối tử và cấu hình electron gốc của nguyên tố Sắt (<code>Z = 26</code>):</p>
                    <ul>
                      <li><b>Số oxi hóa của Sắt trong hai phức:</b> Phối tử <code>H₂O</code> trung hòa điện (điện tích <code>0</code>) nên trong <code>[Fe(H₂O)₆]²⁺</code> ta có <code>x + 6(0) = +2 ⇒ Fe²⁺</code>. Phối tử xianua <code>CN⁻</code> mang điện tích <code>−1</code> nên trong <code>[Fe(CN)₆]⁴⁻</code> ta có <code>x + 6(−1) = −4 ⇒ x = +2 ⇒ Fe²⁺</code>. Quá trình thay thế phối tử là phản ứng không oxi hóa – khử, giữ nguyên tâm <code>Fe²⁺</code>.</li>
                      <li><b>Cấu hình electron của <code>Fe²⁺</code>:</b> Nguyên tử <code>Fe (Z = 26)</code> có cấu hình <code>[Ar] 3d⁶ 4s²</code>. Mất 2 electron lớp ngoài cùng <code>4s²</code> tạo cation <code>Fe²⁺</code> có cấu hình <code>[Ar] 3d⁶</code> (có đúng 6 electron trên 5 obitan <code>3d</code>).</li>
                      <li><b>Chế độ trường phối tử:</b> Phức <code>[Fe(H₂O)₆]²⁺</code> thuộc trường yếu (<code>Δ<sub>o</sub> &lt; P</code>, cấu hình spin cao); phức <code>[Fe(CN)₆]⁴⁻</code> thuộc trường mạnh (<code>Δ<sub>o</sub> &gt; P</code>, cấu hình spin thấp).</li>
                    </ul>
                    <p>✅ <b>Chốt Bước 1:</b> Cả hai phức chất đều là hệ bát diện <code>3d⁶</code> của ion <code>Fe²⁺</code>, đối lập nhau ở điều kiện cạnh tranh năng lượng <code>Δ<sub>o</sub> &lt; P</code> và <code>Δ<sub>o</sub> &gt; P</code>.</p>

                    <p><b>Bước 2 (Thiết lập sơ đồ phân bố electron t₂g / eg &amp; Công thức mô-men từ spin-only):</b> Đối với các phức bát diện của kim loại chuyển tiếp dãy <code>3d</code>, mô-men động lượng quỹ đạo bị dập tắt phần lớn bởi trường bất đối xứng cầu của phối tử, nên mô-men từ hiệu dụng tuân theo công thức chỉ tính theo spin (<i>spin-only formula</i>):</p>
                    <div class="math-block"><code>μ<sub>s</sub></code> = √[<code>n · (n + 2)</code>] &nbsp; (đơn vị: <code>μ<sub>B</sub></code>), &nbsp;&nbsp;&nbsp; <code>Δμ<sub>s</sub> = μ<sub>s1</sub> − μ<sub>s2</sub></code></div>
                    <ul>
                      <li><b>Trường hợp 1 — Phối tử trường yếu <code>H₂O</code> (<code>Δ<sub>o</sub> &lt; P</code>):</b> Chi phí leo lên mức <code>e<sub>g</sub></code> nhỏ hơn chi phí ghép đôi, nên 5 electron đầu tiên phân bố độc thân vào cả 5 obitan (3 vào <code>t₂g</code>, 2 vào <code>e<sub>g</sub></code>) cùng chiều spin theo quy tắc Hund; electron thứ 6 quay xuống ghép đôi tại 1 obitan <code>t₂g</code>. Cấu hình thu được là <code>t₂g⁴ e<sub>g</sub>²</code> (gồm 1 cặp ghép đôi và <code>n₁ = 4</code> electron độc thân).</li>
                      <li><b>Trường hợp 2 — Phối tử trường mạnh <code>CN⁻</code> (<code>Δ<sub>o</sub> &gt; P</code>):</b> Tương tác nhận liên kết ngược <code>π*(CN⁻) ← d<sub>π</sub>(Fe²⁺)</code> mở rộng khe năng lượng <code>Δ<sub>o</sub></code> vượt xa <code>P</code>, buộc cả 6 electron dồn hết xuống ghép thành 3 cặp kín trong 3 obitan <code>t₂g</code>. Cấu hình thu được là <code>t₂g⁶ e<sub>g</sub>⁰</code> (không còn electron độc thân nào: <code>n₂ = 0</code>, phức chất nghịch từ).</li>
                    </ul>
                    <p>✅ <b>Chốt Bước 2:</b> Khi thay <code>H₂O</code> bằng <code>CN⁻</code>, số electron độc thân trên tâm <code>Fe²⁺</code> sụt giảm từ <code>n₁ = 4</code> xuống <code>n₂ = 0</code>.</p>

                    <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Thay lần lượt <code>n₁ = 4</code> và <code>n₂ = 0</code> vào biểu thức mô-men từ spin:</p>
                    <div class="math-block"><code>μ<sub>s1</sub>([Fe(H₂O)₆]²⁺)</code> = √[4 × (4 + 2)] = √(4 × 6) = √24 = 2√6 ≈ 4.89898 μ<sub>B</sub></div>
                    <div class="math-block"><code>μ<sub>s2</sub>([Fe(CN)₆]⁴⁻)</code> = √[0 × (0 + 2)] = √0 = 0.00000 μ<sub>B</sub></div>
                    <p>Độ giảm mô-men từ spin khi chuyển hoàn toàn từ phức aquơ sang phức hexaxianoferat(II) là:</p>
                    <div class="math-block"><code>Δμ<sub>s</sub></code> = <code>μ<sub>s1</sub> − μ<sub>s2</sub></code> = 4.89898 − 0.00000 = 4.89898 μ<sub>B</sub> ≈ <b>4.90 μ<sub>B</sub></b></div>
                    <p>✅ <b>Chốt Bước 3:</b> Làm tròn đến 2 chữ số thập phân, độ giảm mô-men từ spin bằng <code>Δμ<sub>s</sub> = 4.90 μ<sub>B</sub></code>.</p>

                    <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra bảo toàn số hạt / Giới hạn vật lí &amp; Kết luận):</b></p>
                    <ul>
                      <li><b>Kiểm tra bảo toàn electron và độ bội spin:</b> Ở <code>t₂g⁴ e<sub>g</sub>²</code>: <code>1 cặp × 2 + 4 độc thân = 6e</code> (trạng thái bội năm <code>2S + 1 = 5</code>); ở <code>t₂g⁶ e<sub>g</sub>⁰</code>: <code>3 cặp × 2 + 0 độc thân = 6e</code> (trạng thái đơn <code>2S + 1 = 1</code>).</li>
                      <li><b>Đối chiếu thực nghiệm cân từ Gouy &amp; Sinh y học:</b> Thực nghiệm đo trên cân từ Gouy cho thấy <code>K₄[Fe(CN)₆]</code> bị đẩy nhẹ ra khỏi từ trường không đều (nghịch từ chuẩn <code>μ = 0 μ<sub>B</sub></code>), trong khi muối Mohr <code>(NH₄)₂Fe(SO₄)₂·6H₂O</code> bị hút mạnh vào từ trường (<code>μ<sub>exp</sub> ≈ 5.1–5.2 μ<sub>B</sub></code> do có đóng góp quỹ đạo nhỏ cộng thêm vào <code>4.90 μ<sub>B</sub></code>). Đây cũng chính là cơ chế chuyển mạch từ tính của nhân Heme <code>Fe²⁺</code> trong Hemoglobin máu khi gắn <code>O₂</code> làm nền tảng cho kỹ thuật chụp não <b>fMRI</b>!</li>
                    </ul>
                    <p>Vậy độ giảm mô-men từ spin của quá trình là <b><code>Δμ<sub>s</sub> = 4.90 μ<sub>B</sub></code></b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Biểu diễn trạng thái từ tính qua số lượng tử spin tổng S):</b> Trong cơ học lượng tử, mỗi electron độc thân đóng góp spin <code>m<sub>s</sub> = +1/2</code> (tức <code>0.5</code>), nên số lượng tử spin tổng của ion trung tâm là <code>S = n ÷ 2</code>. Ta có ở trạng thái spin cao <code>[Fe(H₂O)₆]²⁺</code>: <code>S₁ = 4 ÷ 2 = 2</code>; ở trạng thái spin thấp <code>[Fe(CN)₆]⁴⁻</code>: <code>S₂ = 0 ÷ 2 = 0</code>.</p>

                    <p><b>Bước 2 (Áp dụng công thức mô-men động lượng spin lượng tử với thừa số Landé g<sub>e</sub> = 2):</b> Mô-men từ spin liên hệ trực tiếp với độ lớn vectơ spin tổng <code>√[S(S + 1)] · ℏ</code> qua hệ số hồi từ điện tử <code>g<sub>e</sub> = 2.00</code>:</p>
                    <div class="math-block"><code>μ<sub>s</sub></code> = <code>g<sub>e</sub></code> · √[<code>S(S + 1)</code>] μ<sub>B</sub> = 2√[<code>S(S + 1)</code>] μ<sub>B</sub><br/>⇒ <code>Δμ<sub>s</sub></code> = 2√[2 × (2 + 1)] − 2√[0 × (0 + 1)] = 2√6 − 0 = 4.89898 μ<sub>B</sub> ≈ <b>4.90 μ<sub>B</sub></b></div>

                    <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Vì thay <code>S = n/2</code> vào <code>2√[S(S + 1)]</code> cho lại <code>√[2S(2S + 2)] = √[n(n + 2)]</code> nên hai cách đồng nhất về mặt toán học. Tuy nhiên, trong các đề thi Mendeleev IMChO và IChO hiện đại về <b>phức chất đa nhân</b> có tương tác trao đổi từ (như cụm <code>[Fe₂S₂]</code> ferredoxin hay phức cầu oxo <code>Fe–O–Fe</code> ghép phản sắt từ <code>S<sub>tổng</sub> = |S<sub>A</sub> − S<sub>B</sub>|</code>), đề bài luôn đặc trưng trạng thái bằng spin tổng <code>S</code> chứ không dùng số electron độc thân riêng lẻ — khi đó công thức <code>2√[S(S + 1)]</code> của <b>Cách 2</b> là công cụ chuẩn duy nhất!</p>
        `,
        finalAnswerHtml: "Độ giảm mô-men từ spin là <code>Δμ<sub>s</sub> = 4.90 μ<sub>B</sub></code> (phức chuyển từ thuận từ sang nghịch từ).",
        answerCalcHtml: "<code>Fe²⁺ (3d⁶)</code>: <code>[Fe(H₂O)₆]²⁺ (t₂g⁴e<sub>g</sub>², n₁ = 4) ⇒ μ<sub>s1</sub> = √[4(4+2)] = √24 ≈ 4.899 μ<sub>B</sub></code>; <code>[Fe(CN)₆]⁴⁻ (t₂g⁶e<sub>g</sub>⁰, n₂ = 0) ⇒ μ<sub>s2</sub> = 0 ⇒ Δμ<sub>s</sub> = 4.90 μ<sub>B</sub></code>.",
        answerVerifyHtml: "Kiểm tra ngược từ bảng chuẩn spin-only: <code>n = 4 ↔ √24 = 4.899 μ<sub>B</sub></code> (xấp xỉ quy tắc nhẩm nhanh <code>n + 0.90 = 4.90 μ<sub>B</sub></code>) và <code>n = 0 ↔ 0 μ<sub>B</sub></code>. Hiệu số <code>4.90 μ<sub>B</sub></code> phản ánh trọn vẹn bước nhảy từ trạng thái ngũ bội (quintet, <code>S = 2</code>) về trạng thái đơn bội nghịch từ (singlet, <code>S = 0</code>).",
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Các bẫy kinh điển của Bài 2 trong đề thi Mendeleev &amp; VChO</div>
                    <ul>
                      <li><b>Bẫy 1 (Nhầm muối Kali feroxianua Fe²⁺ với ferixianua Fe³⁺):</b> Đọc lướt <code>[Fe(CN)₆]⁴⁻</code> thành <code>[Fe(CN)₆]³⁻</code> (<code>Fe³⁺, 3d⁵</code> spin thấp <code>t₂g⁵ e<sub>g</sub>⁰</code> vẫn còn <code>n₂ = 1</code> electron độc thân với <code>μ<sub>s2</sub> = √3 = 1.73 μ<sub>B</sub></code>!), dẫn tới đáp số sai <code>4.90 − 1.73 = 3.17 μ<sub>B</sub></code> hoặc <code>5.92 − 1.73 = 4.19 μ<sub>B</sub></code>.</li>
                      <li><b>Bẫy 2 (Dùng sai công thức mô-men động lượng √[n(n + 1)] thay vì √[n(n + 2)]):</b> Nhầm lẫn giữa <code>S(S + 1)</code> và <code>n(n + 2)</code> khiến học sinh bấm <code>√[4 × 5] = √20 = 4.47 μ<sub>B</sub></code> (sai lệch mất <code>0.43 μ<sub>B</sub></code>!).</li>
                      <li><b>Bẫy 3 (Quên làm tròn đủ 2 chữ số thập phân hoặc quên kiểm tra điện tích ion phức):</b> Với <code>Fe (Z = 26)</code>, nếu bứt nhầm 2 electron từ <code>3d⁶</code> thay vì <code>4s²</code> nhưng không gom lại thành <code>3d⁶</code> sẽ rối loạn hoàn toàn sơ đồ tách mức.</li>
                    </ul>
        `
      },

      exam3: {
        title: "Định Tuổi Địa Chất Khoáng Vật Zircon Bằng Đồng Hồ Phóng Xạ Urani – Chì (²³⁸U → ²⁰⁶Pb)",
        exam: "IChO Competition & USNCO National",
        twistSummary: "Vận dụng động học phân rã hạt nhân bậc nhất với hệ thức bảo toàn tổng số hạt mẹ ban đầu N₀ = N(U hiện tại) + N(Pb sinh ra).",
        answerUnit: "tỷ năm",
        answerTolerance: {"value":1.94,"relTol":0.008,"absTol":0.02},
        answerPlaceholder: "Nhập tuổi mẫu Zircon theo tỷ năm (VD: 1.94)...",
        acceptedAnswers: ["1.94","1,94"],
        statementHtml: `
          <p>Tinh thể khoáng vật Zircon (<code>ZrSiO₄</code>) khi mới kết tinh từ mắc-ma nóng chảy có đặc tính hóa tinh thể rất đặc biệt: mạng lưới của nó chấp nhận ion <code>U⁴⁺</code> thay thế vị trí <code>Zr⁴⁺</code> nhưng hoàn toàn đẩy loại ion chì <code>Pb²⁺</code> ra ngoài (tức tại thời điểm hình thành <code>t = 0</code>, mẫu hoàn toàn không chứa chì). Theo thời gian địa chất, đồng vị <code>²³⁸U</code> phân rã phóng xạ qua một chuỗi hạt nhân trung gian sống rất ngắn để dừng lại ở đồng vị bền <code>²⁰⁶Pb</code> theo quy luật động học bậc nhất với chu kỳ bán rã quyết định tốc độ <code>t₁/₂ = 4.47 × 10⁹ năm</code> (<code>4.47 tỷ năm</code>). Phân tích khối phổ ICP-MS một mẫu Zircon cổ đại cho thấy tỉ số số mol nguyên tử hiện tại trong tinh thể là <code>n(²⁰⁶Pb) ÷ n(²³⁸U) = 0.350</code>.</p>
                    <p>Tính tuổi <code>t</code> của mẫu khoáng vật Zircon đó (theo đơn vị <code>tỷ năm</code>, làm tròn đến 2 chữ số thập phân).</p>
        `,
        hints: [
          "Đừng lấy <code>N<sub>t</sub> / N₀ = 0.350</code>! Mỗi hạt nhân <code>²⁰⁶Pb</code> đang có mặt hôm nay chính là di tích của <b>1 hạt nhân <code>²³⁸U</code> đã bị phân rã</b> trong quá khứ!",
          "Do đó số mol <code>²³⁸U</code> ban đầu lúc mới kết tinh phải bằng tổng số mol còn lại cộng số mol đã biến thành chì: <code>n₀(²³⁸U) = n<sub>t</sub>(²³⁸U) + n<sub>t</sub>(²⁰⁶Pb)</code> ⇒ Tỉ số <code>n₀(²³⁸U) ÷ n<sub>t</sub>(²³⁸U) = 1 + 0.350 = 1.350</code>!",
          "Thay vào phương trình phân rã bậc nhất: <code>t = (t₁/₂ ÷ ln 2) · ln[n₀(²³⁸U) ÷ n<sub>t</sub>(²³⁸U)]</code>."
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Tinh thể khoáng vật Zircon (<code>ZrSiO₄</code>) là "viên nang thời gian" hoàn hảo nhất của địa hóa học hạt nhân: khi kết tinh từ mắc-ma, bán kính và điện tích của <code>U⁴⁺</code> gần trùng khít với <code>Zr⁴⁺</code> nên chui vào mạng tinh thể dễ dàng, trong khi ion <code>Pb²⁺</code> vừa quá lớn vừa lệch điện tích nên bị mạng tinh thể đẩy sạch ra ngoài (đảm bảo điều kiện biên vàng: <code>n₀(²⁰⁶Pb) = 0</code> tại <code>t = 0</code>). Theo thời gian, mỗi hạt nhân <code>²³⁸U</code> phân rã qua chuỗi 14 bước (phát <code>8</code> hạt <code>α</code> và <code>6</code> hạt <code>β⁻</code>) để dừng lại ở hạt nhân bền <code>²⁰⁶Pb</code>. Vì bước đầu tiên <code>²³⁸U → ²³⁴Th</code> có chu kỳ bán rã <code>t₁/₂ = 4.47 tỷ năm</code> dài gấp hàng vạn lần tổng chu kỳ bán rã của mọi hạt nhân trung gian cộng lại, hệ đạt <b>cân bằng thế kỷ</b> (<i>secular equilibrium</i>), cho phép coi mỗi hạt <code>²³⁸U</code> mất đi biến thành đúng 1 hạt <code>²⁰⁶Pb</code>. Phép thay số ngây thơ <code>N<sub>t</sub> / N₀ = 0.350</code> thất bại thảm hại vì <code>0.350</code> là tỉ số <b>Con hiện tại / Mẹ còn lại</b> chứ không phải <b>Mẹ còn lại / Mẹ ban đầu</b>!</p>
                    <ol>
                      <li><b>Mở khóa 1 (Phục hồi số mol hạt nhân mẹ ban đầu từ định luật bảo toàn số hạt nhân):</b> Cộng lượng <code>²³⁸U</code> đang còn sống sót với lượng <code>²³⁸U</code> đã hóa thân thành <code>²⁰⁶Pb</code> để lập tỉ số gốc <code>n₀(²³⁸U) ÷ n<sub>t</sub>(²³⁸U) = 1 + 0.350 = 1.350</code>.</li>
                      <li><b>Mở khóa 2 (Áp dụng phương trình tích phân động học phân rã phóng xạ bậc nhất):</b> Liên hệ hằng số tốc độ phân rã <code>λ = ln 2 ÷ t₁/₂</code> với logarit tự nhiên của tỉ số <code>n₀ ÷ n<sub>t</sub></code>.</li>
                      <li><b>Mở khóa 3 (Kiểm chứng chặn trên vật lý địa chất):</b> Đối chiếu tỉ lệ đã phân rã (<code>&lt; 50%</code>) với 1 chu kỳ bán rã (<code>4.47 tỷ năm</code>) và tuổi Trái Đất (<code>4.54 tỷ năm</code>) để khóa chặt độ hợp lý của nghiệm.</li>
                    </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra đơn vị thời gian &amp; Thiết lập biến số hạt nhân):</b> Từ kết quả phân tích khối phổ ICP-MS trên mẫu khoáng vật Zircon, ta xác lập hệ dữ kiện chuẩn:</p>
                    <ul>
                      <li><b>Chu kỳ bán rã quyết định tốc độ của hạt nhân mẹ <code>²³⁸U</code>:</b> <code>t₁/₂ = 4.47 × 10⁹ năm = 4.47 tỷ năm</code> (vì đề yêu cầu tính tuổi <code>t</code> theo đơn vị <code>tỷ năm</code> và tỉ số trong hàm <code>ln</code> là đại lượng không thứ nguyên, ta giữ trực tiếp đơn vị <code>tỷ năm</code> đồng bộ giữa <code>t</code> và <code>t₁/₂</code>).</li>
                      <li><b>Điều kiện ban đầu lúc kết tinh mắc-ma (<code>t = 0</code>):</b> Mạng tinh thể Zircon loại trừ hoàn toàn chì nguyên sinh nên số mol ban đầu <code>n₀(²⁰⁶Pb) = 0</code>; số mol urani ban đầu ký hiệu là <code>n₀(²³⁸U)</code>.</li>
                      <li><b>Trạng thái hiện tại ở tuổi địa chất <code>t</code>:</b> Tỉ số số mol nguyên tử đo được trực tiếp là <code>n<sub>t</sub>(²⁰⁶Pb) ÷ n<sub>t</sub>(²³⁸U) = 0.350</code>.</li>
                    </ul>
                    <p>✅ <b>Chốt Bước 1:</b> Mẫu Zircon là hệ kín không có chì ban đầu (<code>n₀(²⁰⁶Pb) = 0</code>) với tỉ số mol Con/Mẹ hiện tại <code>R = 0.350</code> và <code>t₁/₂ = 4.47 tỷ năm</code>.</p>

                    <p><b>Bước 2 (Áp dụng bảo toàn số hạt nhân dưới cân bằng thế kỷ &amp; Định luật phân rã bậc nhất):</b> Trong họ phóng xạ <code>²³⁸U → ²⁰⁶Pb + 8 ⁴He + 6 e⁻ + 6 ν̄<sub>e</sub></code>, hạt nhân trung gian sống lâu nhất là <code>²³⁴U</code> chỉ có chu kỳ bán rã <code>2.45 × 10⁵ năm</code> (nhỏ hơn <code>18000</code> lần so với <code>4.47 × 10⁹ năm</code> của <code>²³⁸U</code>), nên lượng hạt nhân tích tụ ở các khâu trung gian bằng không đáng kể. Bảo toàn tổng số nguyên tử nặng cho tỉ lệ hợp thức <code>1 : 1</code> giữa lượng <code>²³⁸U</code> đã phân rã và lượng <code>²⁰⁶Pb</code> tích lũy:</p>
                    <div class="math-block"><code>n₀(²³⁸U) = n<sub>t</sub>(²³⁸U) + n<sub>t</sub>(²⁰⁶Pb)</code> &nbsp; ⇒ &nbsp; <span class="m-frac"><span class="num">n₀(²³⁸U)</span><span class="den">n<sub>t</sub>(²³⁸U)</span></span> = 1 + <span class="m-frac"><span class="num">n<sub>t</sub>(²⁰⁶Pb)</span><span class="den">n<sub>t</sub>(²³⁸U)</span></span></div>
                    <p>Quá trình phân rã phóng xạ là phản ứng hạt nhân sơ cấp bậc nhất tuyệt đối (không phụ thuộc nhiệt độ, áp suất địa tầng hay liên kết hóa học silicate): <code>n<sub>t</sub>(²³⁸U) = n₀(²³⁸U) · e<sup>−λt</sup></code> với <code>λ = ln 2 ÷ t₁/₂</code>. Lấy logarit tự nhiên hai vế và thế tỉ số bảo toàn hạt nhân vào, ta có công thức định tuổi U–Pb tường minh:</p>
                    <div class="math-block"><code>t</code> = <span class="m-frac"><span class="num">1</span><span class="den">λ</span></span> · ln<span class="m-frac"><span class="num">n₀(²³⁸U)</span><span class="den">n<sub>t</sub>(²³⁸U)</span></span> = <span class="m-frac"><span class="num">t₁/₂</span><span class="den">ln 2</span></span> · ln(1 + <span class="m-frac"><span class="num">n<sub>t</sub>(²⁰⁶Pb)</span><span class="den">n<sub>t</sub>(²³⁸U)</span></span>)</div>
                    <p>✅ <b>Chốt Bước 2:</b> Phương trình định tuổi chuẩn xác theo tỉ số mol Con/Mẹ là <code>t = (t₁/₂ ÷ ln 2) · ln[1 + n<sub>t</sub>(²⁰⁶Pb)/n<sub>t</sub>(²³⁸U)]</code>.</p>

                    <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Thay lần lượt tỉ số <code>n<sub>t</sub>(²⁰⁶Pb) ÷ n<sub>t</sub>(²³⁸U) = 0.350</code>, <code>t₁/₂ = 4.47 tỷ năm</code> và <code>ln 2 ≈ 0.6931472</code> vào công thức:</p>
                    <div class="math-block"><span class="m-frac"><span class="num">n₀(²³⁸U)</span><span class="den">n<sub>t</sub>(²³⁸U)</span></span> = 1 + 0.350 = 1.350 &nbsp; ⇒ &nbsp; ln(1.350) ≈ 0.3001046</div>
                    <p>Tính thời gian sống trung bình <code>τ = t₁/₂ ÷ ln 2</code> của hạt nhân <code>²³⁸U</code> rồi nhân với <code>ln(1.350)</code>:</p>
                    <div class="math-block"><code>τ</code> = <span class="m-frac"><span class="num">4.47 tỷ năm</span><span class="den">0.6931472</span></span> ≈ 6.448848 tỷ năm<br/>⇒ <code>t</code> = 6.448848 tỷ năm × 0.3001046 = 1.93533 tỷ năm ≈ <b>1.94 tỷ năm</b></div>
                    <p>✅ <b>Chốt Bước 3:</b> Làm tròn đến 2 chữ số thập phân, tuổi địa chất của mẫu Zircon là <code>t = 1.94 tỷ năm</code>.</p>

                    <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra giới hạn địa chất &amp; Kết luận):</b></p>
                    <ul>
                      <li><b>Thử lại tỉ số đồng vị:</b> Sau <code>t = 1.93533 tỷ năm</code>, phân số <code>²³⁸U</code> còn lại là <code>exp(−0.6931472 × 1.93533 ÷ 4.47) = exp(−0.300105) = 0.740741</code>; phân số đã biến thành <code>²⁰⁶Pb</code> là <code>1 − 0.740741 = 0.259259</code>. Chia hai phân số: <code>0.259259 ÷ 0.740741 = 0.35000</code> (khớp tuyệt đối dữ kiện ICP-MS!).</li>
                      <li><b>Kiểm tra giới hạn vật lý:</b> Vì mới chỉ có <code>25.93%</code> lượng <code>²³⁸U</code> ban đầu phân rã (nhỏ hơn một nửa của <code>50%</code>), thời gian <code>t</code> bắt buộc phải nhỏ hơn một nửa chu kỳ bán rã (<code>&lt; 2.235 tỷ năm</code>) và nhỏ hơn tuổi của Hệ Mặt Trời / Trái Đất (<code>4.54 tỷ năm</code>). Giá trị <code>1.94 tỷ năm</code> (thuộc đại Cổ Nguyên Sinh — Paleoproterozoic) thỏa mãn trọn vẹn mọi ràng buộc vật lý!</li>
                    </ul>
                    <p>Vậy tuổi của mẫu khoáng vật Zircon cổ đại là <b><code>t = 1.94 tỷ năm</code></b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Quy chuẩn không gian hạt nhân theo phần trăm sống sót f của hạt mẹ ²³⁸U):</b> Đặt số mol <code>²³⁸U</code> hiện còn là <code>1.000 phần</code> thì số mol <code>²⁰⁶Pb</code> hiện có là <code>0.350 phần</code>, suy ra tổng quỹ hạt nhân <code>²³⁸U</code> lúc mới kết tinh là <code>1.000 + 0.350 = 1.350 phần</code>. Phần mol hạt nhân mẹ còn sống sót tới hôm nay là <code>f = 1.000 ÷ 1.350 = 20 ÷ 27 ≈ 0.740741</code> (tức <code>74.074%</code>).</p>

                    <p><b>Bước 2 (Tính trực tiếp số chu kỳ bán rã k đã trôi qua bằng logarit cơ số 2):</b> Theo định nghĩa chu kỳ bán rã, sau <code>k</code> chu kỳ bán rã thực (<code>k = t ÷ t₁/₂</code>), phân số hạt mẹ còn lại là <code>f = (0.5)<sup>k</sup> = 2<sup>−k</sup></code>. Giải tìm <code>k</code> bằng phép đổi cơ số logarit:</p>
                    <div class="math-block"><code>k</code> = −log₂(<code>f</code>) = log₂(1.350) = <span class="m-frac"><span class="num">log₁₀(1.350)</span><span class="den">log₁₀(2)</span></span> = <span class="m-frac"><span class="num">0.1303338</span><span class="den">0.3010300</span></span> = 0.432959 chu kỳ<br/>⇒ <code>t = k · t₁/₂</code> = 0.432959 × 4.47 tỷ năm = 1.9353 tỷ năm ≈ <b>1.94 tỷ năm</b></div>

                    <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Hai cách cho kết quả trùng khít đến chữ số thứ năm (<code>1.9353 tỷ năm</code>). <b>Cách 2</b> (tư duy theo số chu kỳ bán rã <code>k</code>) cung cấp bộ lọc ước lượng nhẩm siêu tốc trong phòng thi Olympiad: vì sau <code>0.5</code> chu kỳ bán rã tỉ số <code>N₀/N<sub>t</sub> = √2 ≈ 1.4142</code>, nhìn thấy <code>1.350 &lt; 1.4142</code> bạn biết ngay tức khắc <code>k &lt; 0.5</code> (tức đáp số phải nằm sát dưới <code>4.47 ÷ 2 = 2.235 tỷ năm</code>), giúp phát hiện và loại bỏ ngay lập tức mọi lỗi bấm nhầm dấu hoặc nhầm tỉ số!</p>
        `,
        finalAnswerHtml: "Tuổi của mẫu khoáng vật Zircon là <code>t = 1.94 tỷ năm</code>.",
        answerCalcHtml: "<code>n₀(²³⁸U)/n<sub>t</sub>(²³⁸U) = 1 + 0.350 = 1.350 ⇒ t = (4.47 ÷ ln 2) × ln(1.350) = 6.44885 × 0.300105 = 1.9353 ≈ 1.94 tỷ năm</code>.",
        answerVerifyHtml: "Phân số <code>²³⁸U</code> còn lại bằng <code>2<sup>−1.9353/4.47</sup> = 0.74074</code> (<code>74.07%</code>), phân số đã chuyển thành <code>²⁰⁶Pb</code> là <code>0.25926</code> (<code>25.93%</code>); chia <code>0.25926 ÷ 0.74074 = 0.3500</code> khớp hoàn hảo và đảm bảo <code>t = 1.94 tỷ năm &lt; 0.5 t₁/₂ = 2.235 tỷ năm</code>.",
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Các bẫy tử huyệt khi giải bài toán Đồng hồ phóng xạ trong đề IChO / USNCO</div>
                    <ul>
                      <li><b>Bẫy 1 (Thay trực tiếp ln(1 / 0.350) thay vì ln(1 + 0.350)):</b> Nhầm tỉ số <code>Pb/U = 0.350</code> là phần <code>²³⁸U</code> còn lại khiến học sinh bấm <code>(4.47 / ln 2) × ln(1 / 0.350)</code>, dẫn tới đáp số sai <code>6.77 tỷ năm</code> — lớn hơn cả tuổi Trái Đất (<code>4.54 tỷ năm</code>)!</li>
                      <li><b>Bẫy 2 (Bẫy tỉ số khối lượng vs tỉ số số mol trong đề biến thể):</b> Bài này cho sẵn <b>tỉ số số mol</b> <code>n(²⁰⁶Pb)/n(²³⁸U) = 0.350</code>. Nếu một đề thi khác cho <b>tỉ số khối lượng</b> <code>m(²⁰⁶Pb)/m(²³⁸U) = 0.350</code>, bạn bắt buộc phải nhân hệ số quy đổi số khối <code>(238 ÷ 206)</code> để ra tỉ số hạt nhân <code>0.4044</code> trước khi cộng <code>1</code>!</li>
                      <li><b>Bẫy 3 (Bấm nhầm log₁₀ thay cho ln mà quên nhân 2.3026):</b> Nếu bấm <code>(4.47 / ln 2) × log₁₀(1.350)</code> trên máy tính cầm tay sẽ ra đáp số sai <code>0.84 tỷ năm</code>.</li>
                    </ul>
        `
      },

      exam4: {
        title: "Năng Lượng Bền Hóa Trường Tinh Thể CFSE Và Bẫy Năng Lượng Ghép Đôi P Của Phức d³ & d⁶",
        exam: "Mendeleev IMChO Vòng 2 & IChO",
        twistSummary: "Tính chính xác độ lớn năng lượng bền hóa CFSE khi có mặt số hạng năng lượng ghép đôi (p − p₀)P — nơi phải trừ đi cặp electron vốn đã ghép sẵn ở ion tự do d⁶!",
        answerUnit: "cm⁻¹",
        answerPlaceholder: "Nhập tổng |CFSE₁| + |CFSE₂| theo cm⁻¹...",
        acceptedAnswers: ["38880"],
        statementHtml: `
          <p>Theo thuyết trường tinh thể, độ lớn năng lượng bền hóa trường tinh thể (<b>CFSE</b>, quy ước lấy giá trị dương cho hệ bền hơn so với trường cầu đối xứng) của cấu hình bát diện <code>t₂gˣ e<sub>gʸ</sub></code> được tính bởi công thức: <code>|CFSE| = (0.4x − 0.6y)Δ<sub>o</sub> − (p − p₀)P</code>, trong đó <code>p</code> là tổng số cặp electron đã ghép đôi trên phân lớp <code>3d</code> trong phức chất, còn <code>p₀</code> là số cặp electron vốn đã ghép đôi sẵn ở ion tự do tuân theo quy tắc Hund. Cho hai phức chất ammin bát diện: <code>[Cr(NH₃)₆]³⁺</code> (<code>Cr</code> có <code>Z = 24</code>) với <code>Δ<sub>o1</sub> = 21600 cm⁻¹</code>; và phức spin thấp <code>[Co(NH₃)₆]³⁺</code> (<code>Co</code> có <code>Z = 27</code>) với <code>Δ<sub>o2</sub> = 22900 cm⁻¹</code> và năng lượng ghép đôi trung bình của <code>Co³⁺</code> là <code>P = 21000 cm⁻¹</code>.</p>
                    <p>Tính tổng độ lớn năng lượng bền hóa trường tinh thể <code>|CFSE₁| + |CFSE₂|</code> của hai phức chất trên (theo đơn vị số sóng <code>cm⁻¹</code>).</p>
        `,
        hints: [
          "Xác định số electron <code>3d</code> của từng ion trung tâm: <code>Cr (Z = 24, [Ar]3d⁵4s¹) → Cr³⁺</code> là <code>3d³</code>; <code>Co (Z = 27, [Ar]3d⁷4s²) → Co³⁺</code> là <code>3d⁶</code>.",
          "Với <code>Cr³⁺ (3d³)</code>: cấu hình phức là <code>t₂g³ e<sub>g⁰</sub></code> (không có cặp ghép đôi nào: <code>p = p₀ = 0</code>) ⇒ <code>|CFSE₁| = 3 × 0.4 × Δ<sub>o1</sub> = 1.2 Δ<sub>o1</sub></code>.",
          "Cẩn thận tuyệt đối với <code>Co³⁺ (3d⁶)</code> spin thấp (<code>t₂g⁶ e<sub>g⁰</sub></code>): trong phức có <code>p = 3</code> cặp ghép đôi, nhưng ở ion tự do <code>3d⁶</code> (6 electron xếp vào 5 obitan!) bản thân nó <b>đã có sẵn <code>p₀ = 1</code> cặp ghép đôi</b>! Vậy chỉ tốn thêm <code>(3 − 1)P = 2P</code> năng lượng ghép đôi!"
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Năng lượng bền hóa trường tinh thể (<b>CFSE</b> — <i>Crystal Field Stabilization Energy</i>) đo lường độ hạ thấp năng lượng ròng của cấu hình electron <code>dⁿ</code> trong trường phối tử bất đối xứng (như bát diện <code>O<sub>h</sub></code>) so với khi ion đó đặt trong một trường cầu đối xứng hoàn hảo có cùng tổng điện tích phối tử. Vì trọng tâm năng lượng được bảo toàn (<code>3 × (−0.4Δ<sub>o</sub>) + 2 × (+0.6Δ<sub>o</sub>) = 0</code>), mỗi electron ở mức thấp <code>t₂g</code> đóng góp độ bền hóa <code>+0.4Δ<sub>o</sub></code>, mỗi electron ở mức cao <code>e<sub>g</sub></code> làm giảm độ bền hóa <code>−0.6Δ<sub>o</sub></code>. Điểm tinh tế nhất — và cũng là cái bẫy đánh gục nhiều thí sinh IChO nhất — nằm ở số hạng năng lượng ghép đôi <code>−(p − p₀)P</code>: khi ion tự do <code>Co³⁺ (3d⁶)</code> tồn tại trong trường cầu chưa tách mức, xếp 6 electron vào 5 obitan theo quy tắc Hund bản thân nó <b>đã bắt buộc phải có sẵn <code>p₀ = 1</code> cặp ghép đôi</b>! Do đó khi trường mạnh của <code>NH₃</code> ép <code>Co³⁺</code> vào cấu hình spin thấp <code>t₂g⁶ e<sub>g</sub>⁰</code> (có tổng cộng <code>p = 3</code> cặp), trường tinh thể chỉ phải trả chi phí cho <b><code>p − p₀ = 3 − 1 = 2</code> cặp ghép đôi phát sinh thêm</b> chứ tuyệt đối không phải <code>3P</code>!</p>
                    <ol>
                      <li><b>Mở khóa 1 (Xác định cấu hình dⁿ chuẩn và đếm số cặp ghép đôi vốn có p₀ ở ion tự do):</b> Viết cấu hình <code>Cr³⁺ (3d³ → p₀ = 0)</code> và <code>Co³⁺ (3d⁶ → p₀ = 1)</code> trên khung 5 obitan suy biến theo quy tắc Hund.</li>
                      <li><b>Mở khóa 2 (Xác lập cấu hình phức bát diện và đếm số cặp ghép đôi p trong phức):</b> Điền electron cho <code>[Cr(NH₃)₆]³⁺ (t₂g³ e<sub>g</sub>⁰ → p = 0)</code> và phức spin thấp <code>[Co(NH₃)₆]³⁺ (t₂g⁶ e<sub>g</sub>⁰ → p = 3)</code>, kiểm tra điều kiện tự diễn biến <code>Δ<sub>o2</sub> = 22900 cm⁻¹ &gt; P = 21000 cm⁻¹</code>.</li>
                      <li><b>Mở khóa 3 (Tính riêng |CFSE₁|, |CFSE₂| theo cm⁻¹ và kiểm chứng nhiệt động tại biên Δo = P):</b> Cộng hai độ lớn bền hóa và thử lại tính liên tục năng lượng giữa spin cao và spin thấp tại điểm chuyển pha <code>Δ<sub>o</sub> = P</code>.</li>
                    </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Xác lập cấu hình 3dⁿ &amp; Số cặp ghép đôi nền p₀ ở ion tự do):</b> Phân tích hai phức chất ammin bát diện đều ở cùng đơn vị số sóng <code>cm⁻¹</code>:</p>
                    <ul>
                      <li><b>Phức thứ nhất <code>[Cr(NH₃)₆]³⁺</code>:</b> Nguyên tử Crom (<code>Z = 24</code>) có cấu hình ngoại lệ bền bán bão hòa <code>[Ar] 3d⁵ 4s¹</code>. Khi mất 3 electron (1e ở <code>4s¹</code> và 2e ở <code>3d</code>) tạo cation <code>Cr³⁺</code> có cấu hình <code>[Ar] 3d³</code>. Ở ion tự do (5 obitan <code>3d</code> suy biến), 3 electron đứng độc thân ở 3 obitan khác nhau nên số cặp ghép đôi sẵn bằng <code>p₀₁ = 0</code>. Thông số tách trường <code>Δ<sub>o1</sub> = 21600 cm⁻¹</code>.</li>
                      <li><b>Phức thứ hai <code>[Co(NH₃)₆]³⁺</code> (spin thấp):</b> Nguyên tử Coban (<code>Z = 27</code>) có cấu hình <code>[Ar] 3d⁷ 4s²</code>. Khi mất 3 electron (2e ở <code>4s²</code> và 1e ở <code>3d</code>) tạo cation <code>Co³⁺</code> có cấu hình <code>[Ar] 3d⁶</code>. Ở ion tự do (6 electron xếp vào 5 obitan suy biến theo Hund: 1 obitan đầy 2e và 4 obitan chứa 1e), bản thân ion tự do đã có sẵn <code>p₀₂ = 1</code> cặp ghép đôi! Thông số tách trường <code>Δ<sub>o2</sub> = 22900 cm⁻¹</code> và năng lượng ghép đôi <code>P = 21000 cm⁻¹</code> (thỏa mãn <code>Δ<sub>o2</sub> &gt; P</code> nên trạng thái spin thấp là trạng thái cơ bản bền nhiệt động).</li>
                    </ul>
                    <p>✅ <b>Chốt Bước 1:</b> <code>Cr³⁺</code> là hệ <code>3d³</code> (<code>p₀₁ = 0</code>), còn <code>Co³⁺</code> là hệ <code>3d⁶</code> (<code>p₀₂ = 1</code>), mọi thông số đều đã đồng nhất theo đơn vị <code>cm⁻¹</code>.</p>

                    <p><b>Bước 2 (Áp dụng công thức độ lớn CFSE bát diện &amp; Xác định bộ chỉ số (x, y, p) trong phức):</b> Trong trường bát diện, công thức độ lớn năng lượng bền hóa trường tinh thể đối với cấu hình <code>t₂gˣ e<sub>g</sub>ʸ</code> là:</p>
                    <div class="math-block"><code>|CFSE|</code> = (0.4<code>x</code> − 0.6<code>y</code>)<code>Δ<sub>o</sub></code> − (<code>p − p₀</code>)<code>P</code></div>
                    <ul>
                      <li><b>Với <code>[Cr(NH₃)₆]³⁺ (3d³)</code>:</b> Cả 3 electron điền độc thân vào 3 obitan mức thấp <code>t₂g</code> tạo cấu hình duy nhất <code>t₂g³ e<sub>g</sub>⁰</code> (không phụ thuộc trường mạnh hay yếu). Do đó <code>x₁ = 3</code>, <code>y₁ = 0</code>, số cặp ghép đôi trong phức là <code>p₁ = 0</code> ⇒ số cặp ghép đôi tăng thêm <code>p₁ − p₀₁ = 0 − 0 = 0</code>.</li>
                      <li><b>Với <code>[Co(NH₃)₆]³⁺ (3d⁶, spin thấp)</code>:</b> Do <code>Δ<sub>o2</sub> &gt; P</code>, cả 6 electron ghép thành 3 cặp lấp đầy hoàn toàn phân mức <code>t₂g</code> tạo cấu hình <code>t₂g⁶ e<sub>g</sub>⁰</code>. Do đó <code>x₂ = 6</code>, <code>y₂ = 0</code>, tổng số cặp ghép đôi trong phức là <code>p₂ = 3</code> ⇒ số cặp electron bị trường tinh thể cưỡng bức ghép đôi thêm là <code>p₂ − p₀₂ = 3 − 1 = 2</code>.</li>
                    </ul>
                    <p>✅ <b>Chốt Bước 2:</b> Hệ thức chữ riêng cho hai phức là <code>|CFSE₁| = 1.2 Δ<sub>o1</sub></code> và <code>|CFSE₂| = 2.4 Δ<sub>o2</sub> − 2P</code>.</p>

                    <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Thay các giá trị số sóng vào từng biểu thức:</p>
                    <div class="math-block"><code>|CFSE₁|</code> = (0.4 × 3 − 0.6 × 0) × 21600 cm⁻¹ − 0 = 1.2 × 21600 cm⁻¹ = 25920 cm⁻¹</div>
                    <div class="math-block"><code>|CFSE₂|</code> = (0.4 × 6 − 0.6 × 0) × 22900 cm⁻¹ − (3 − 1) × 21000 cm⁻¹<br/>= 2.4 × 22900 − 2 × 21000 = 54960 − 42000 = 12960 cm⁻¹</div>
                    <p>Cộng tổng độ lớn năng lượng bền hóa trường tinh thể của hai phức chất ammin:</p>
                    <div class="math-block"><code>|CFSE₁| + |CFSE₂|</code> = 25920 cm⁻¹ + 12960 cm⁻¹ = <b>38880 cm⁻¹</b></div>
                    <p>✅ <b>Chốt Bước 3:</b> Tổng độ lớn năng lượng bền hóa trường tinh thể của hai phức đạt <code>38880 cm⁻¹</code>.</p>

                    <p><b>Bước 4 (Thử lại bằng điều kiện cân bằng pha spin Δ<sub>o</sub> = P &amp; Kết luận):</b></p>
                    <ul>
                      <li><b>Kiểm chứng nhiệt động học tự nhất quán:</b> Đối với cấu hình <code>3d⁶</code>, nếu ở trạng thái spin cao <code>t₂g⁴ e<sub>g</sub>²</code> (<code>p = p₀ = 1</code>) thì <code>|CFSE<sub>cao</sub>| = (0.4×4 − 0.6×2)Δ<sub>o</sub> = 0.4Δ<sub>o</sub></code>. Tại điểm biên chuyển tiếp spin nơi <code>|CFSE<sub>thấp</sub>| = |CFSE<sub>cao</sub>|</code>, ta phải có <code>2.4Δ<sub>o</sub> − 2P = 0.4Δ<sub>o</sub> ⇔ 2.0Δ<sub>o</sub> = 2P ⇔ Δ<sub>o</sub> = P</code>! Sự khớp khít hoàn hảo với định luật chuyển spin <code>Δ<sub>o</sub> = P</code> chứng minh hệ số <code>−2P</code> là chính xác tuyệt đối 100%!</li>
                      <li><b>Ý nghĩa vật lý – động học:</b> Tổng <code>38880 cm⁻¹</code> tương đương <code>≈ 465.1 kJ/mol</code> (lớn ngang năng lượng một liên kết cộng hóa trị bền!), giải thích vì sao <code>Cr³⁺ (d³)</code> và <code>Co³⁺ (d⁶ spin thấp)</code> là hai tâm phức <b>trơ động học</b> điển hình nhất trong hóa học vô cơ.</li>
                    </ul>
                    <p>Vậy tổng độ lớn năng lượng bền hóa trường tinh thể cần tìm là <b><code>38880 cm⁻¹</code></b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Chọn trạng thái Spin Cao làm gốc trung gian không tốn năng lượng ghép đôi và tính theo đơn vị Dq):</b> Đặt <code>10 Dq = Δ<sub>o</sub></code>. Ở mọi trạng thái spin cao (<code>p = p₀</code>), năng lượng ghép đôi triệt tiêu hoàn toàn! Khi đó với <code>[Cr(NH₃)₆]³⁺ (d³)</code>: <code>|CFSE₁| = 12 Dq₁ = 12 × 2160 = 25920 cm⁻¹</code>. Với trạng thái giả định spin cao của <code>Co³⁺ (t₂g⁴ e<sub>g</sub>²)</code>: <code>|CFSE₂,cao| = (4 × 4 − 2 × 6) Dq₂ = 4 Dq₂ = 4 × 2290 = 9160 cm⁻¹</code>.</p>

                    <p><b>Bước 2 (Cộng độ lợi năng lượng ròng khi hạ 2 electron từ mức e<sub>g</sub> xuống ghép đôi tại mức t₂g):</b> Để chuyển <code>Co³⁺</code> từ cấu hình spin cao <code>t₂g⁴ e<sub>g</sub>²</code> sang spin thấp <code>t₂g⁶ e<sub>g</sub>⁰</code>, ta chuyển đúng <code>2</code> electron từ tầng trên <code>e<sub>g</sub></code> xuống tầng dưới <code>t₂g</code>. Mỗi electron hạ tầng giải phóng năng lượng <code>+Δ<sub>o2</sub> = +22900 cm⁻¹</code> nhưng phải trả chi phí ghép đôi <code>−P = −21000 cm⁻¹</code>, tức thu lợi ròng <code>+(Δ<sub>o2</sub> − P) = +1900 cm⁻¹</code>:</p>
                    <div class="math-block"><code>|CFSE₂|</code> = <code>|CFSE₂,cao|</code> + 2(<code>Δ<sub>o2</sub> − P</code>) = 9160 + 2 × (22900 − 21000) = 9160 + 3800 = 12960 cm⁻¹<br/>⇒ <code>|CFSE₁| + |CFSE₂|</code> = 25920 + 12960 = <b>38880 cm⁻¹</b></div>

                    <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cả hai con đường đều dẫn đến kết quả duy nhất <code>38880 cm⁻¹</code>. Trong các kỳ thi Mendeleev và IChO áp lực thời gian cao, <b>Cách 2</b> (công thức vi sai <code>|CFSE<sub>thấp</sub>| = |CFSE<sub>cao</sub>| + k·(Δ<sub>o</sub> − P)</code> với <code>k</code> là số electron dời từ <code>e<sub>g</sub></code> xuống <code>t₂g</code>) được các huấn luyện viên đội tuyển quốc gia đặc biệt ưa chuộng vì bạn chỉ cần nhìn số electron nhảy tầng (<code>k = 1</code> cho <code>d⁴, d⁷</code>; <code>k = 2</code> cho <code>d⁵, d⁶</code>) mà không bao giờ sợ đếm nhầm <code>p₀</code> của ion tự do!</p>
        `,
        finalAnswerHtml: "Tổng độ lớn năng lượng bền hóa trường tinh thể là <code>38880 cm⁻¹</code> (<code>≈ 465.1 kJ/mol</code>).",
        answerCalcHtml: "<code>|CFSE₁| = 1.2 × 21600 = 25920 cm⁻¹</code>; <code>|CFSE₂| = 2.4 × 22900 − (3 − 1) × 21000 = 54960 − 42000 = 12960 cm⁻¹ ⇒ Tổng = 25920 + 12960 = 38880 cm⁻¹</code>.",
        answerVerifyHtml: "Đối chiếu qua trạng thái spin cao của <code>Co³⁺</code>: <code>|CFSE₂,cao| = 0.4 × 22900 = 9160 cm⁻¹ &lt; |CFSE₂,thấp| = 12960 cm⁻¹</code> (chênh lệch đúng bằng <code>2(Δ<sub>o2</sub> − P) = +3800 cm⁻¹ &gt; 0</code>, khẳng định phức spin thấp bền hơn spin cao đúng theo dữ kiện thực nghiệm).",
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Các bẫy sai lầm kinh điển của Bài 4 trong đề Mendeleev &amp; IChO</div>
                    <ul>
                      <li><b>Bẫy 1 (Trừ nhầm 3P thay vì 2P cho cấu hình d⁶ spin thấp):</b> Thấy <code>t₂g⁶</code> có 3 cặp electron nên trừ thẳng <code>3 × 21000 = 63000 cm⁻¹</code>, ra <code>|CFSE₂| = 54960 − 63000 = −8040 cm⁻¹</code> (dẫn tới đáp số sai <code>17880 cm⁻¹</code> hoặc <code>33960 cm⁻¹</code> nếu lấy trị tuyệt đối sai, đồng thời mâu thuẫn phi vật lý vì phức spin thấp lại kém bền hơn spin cao dù <code>Δ<sub>o2</sub> &gt; P</code>!).</li>
                      <li><b>Bẫy 2 (Quên hoàn toàn số hạng năng lượng ghép đôi −2P):</b> Chỉ tính phần tách obitan <code>1.2 × 21600 + 2.4 × 22900</code> mà bỏ qua <code>−2P</code>, dẫn tới đáp số sai khổng lồ <code>80880 cm⁻¹</code>.</li>
                      <li><b>Bẫy 3 (Xác định sai số electron 3d của Cr³⁺ hoặc Co³⁺):</b> Nhầm <code>Cr (Z = 24)</code> với <code>Mn (Z = 25)</code> hoặc <code>Co (Z = 27)</code> với <code>Ni (Z = 28)</code> làm sai toàn bộ hệ số <code>0.4x − 0.6y</code>.</li>
                    </ul>
        `
      }
    },

    /* ======================================================================
       403: ĐỘNG HỌC PHẢN ỨNG BẬC 1–2, PHƯƠNG TRÌNH ARRHENIUS & TRẠNG THÁI DỪNG
       ====================================================================== */
    {
      id: 403,
      grade: 4,
      domain: "phys",
      curriculumRank: 2,
      traditions: ["us","uk_eu","intl"],
      topic: "Chuyên đề 02: Động Học Tích Phân Bậc 1–2, Phương Trình Arrhenius & Xấp Xỉ Trạng Thái Dừng",
      shortTitle: "Động Học Phản Ứng Bậc 1–2, Phương Trình Arrhenius & Trạng Thái Dừng",
      title: "Xác Định Năng Lượng Hoạt Hóa Ea Của Phản Ứng Xà Phòng Hóa Este Theo Arrhenius",
      exam: "USNCO National & HSG Quốc Gia VChO",
      stars: 4,
      vizId: "chem_403_kinetics",
      vizTitle: "Đường Cong Động Học [A](t) Bậc 1 – Bậc 2 & Đồ Thị Tuyến Tính Arrhenius ln k Theo 1/T",
      vizGuideHtml: "Kéo thanh trượt năng lượng hoạt hóa <code>Ea</code> hoặc chuyển bậc phản ứng <b>Bậc 1 / Bậc 2</b> để quan sát độ dốc <code>−Ea/R</code> trên giản đồ Arrhenius và sự thay đổi chu kỳ bán hủy.",
      answerUnit: "kJ/mol",
      answerTolerance: {"value":50,"relTol":0.005,"absTol":0.25},
      answerPlaceholder: "Nhập năng lượng hoạt hóa Ea theo kJ/mol (VD: 50.0)...",
      acceptedAnswers: ["50","50.0","50,0"],
      statementHtml: `
        <p>Khảo sát động học phản ứng thủy phân este etyl axetat trong dung dịch kiềm (<code>CH₃COOC₂H₅ + OH⁻</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>CH₃COO⁻ + C₂H₅OH</code>) cho thấy hằng số tốc độ bậc hai tại nhiệt độ <code>t₁ = 27 °C</code> (<code>T₁ = 300 K</code>) là <code>k₁ = 0.110 L/(mol·s)</code>, và khi nâng nhiệt độ lên <code>t₂ = 47 °C</code> (<code>T₂ = 320 K</code>) thì hằng số tốc độ tăng lên thành <code>k₂ = 0.385 L/(mol·s)</code>. Giả sử thừa số tần số va chạm <code>A</code> và năng lượng hoạt hóa <code>E<sub>a</sub></code> không đổi trong khoảng nhiệt độ này; cho hằng số khí <code>R = 8.314 J/(mol·K)</code>.</p>
                <p>Tính năng lượng hoạt hóa <code>E<sub>a</sub></code> của phản ứng trên theo phương trình Arrhenius (theo đơn vị <code>kJ/mol</code>, làm tròn đến 1 chữ số thập phân).</p>
      `,
      hints: [
        "Từ phương trình Arrhenius <code>k = A · exp(−E<sub>a</sub> / RT)</code>, lấy logarit tự nhiên tại hai nhiệt độ <code>T₁, T₂</code> rồi trừ vế theo vế để khử hằng số <code>A</code>: <code>ln(k₂ ÷ k₁) = (E<sub>a</sub> ÷ R) · (1/T₁ − 1/T₂)</code>.",
        "Quy đồng mẫu số <code>(1/T₁ − 1/T₂) = (T₂ − T₁) ÷ (T₁ · T₂) = 20 ÷ (300 × 320)</code> để tránh sai số làm tròn khi bấm <code>1/300</code> và <code>1/320</code>!",
        "Kết quả <code>E<sub>a</sub></code> tính với <code>R = 8.314 J/(mol·K)</code> đang có đơn vị <code>J/mol</code> — nhớ chia cho <code>1000</code> để đổi ra <code>kJ/mol</code>!"
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Khi nâng nhiệt độ dung dịch xà phòng hóa etyl axetat từ <code>27 °C (300 K)</code> lên <code>47 °C (320 K)</code>, nhiệt độ tuyệt đối chỉ tăng vẻn vẹn <code>6.67%</code> (tần số va chạm tổng cộng tỷ lệ với <code>√T</code> chỉ tăng <code>~3.3%</code>!), thế nhưng hằng số tốc độ phản ứng lại nhảy vọt từ <code>0.110</code> lên <code>0.385 L/(mol·s)</code> — tăng gấp <b><code>3.50 lần</code></b>! Bí mật vật lý nằm ở đuôi năng lượng cao của <b>phân bố Maxwell–Boltzmann</b>: chỉ những cặp va chạm giữa <code>OH⁻</code> và nhóm cacbonyl <code>C=O</code> của este có tổng động năng dọc trục phản ứng vượt qua hàng rào thế năng trạng thái chuyển tiếp tứ diện (<b>năng lượng hoạt hóa <code>E<sub>a</sub></code></b>) mới bẻ gãy được liên kết và sinh sản phẩm. Tỉ phần va chạm vượt rào tuân theo hàm mũ cực nhạy <code>exp(−E<sub>a</sub> ÷ RT)</code>. Áp dụng công thức máy móc sẽ sai lệch nghiêm trọng nếu học sinh để nguyên độ Bách phân (<code>27</code> và <code>47 °C</code>), bấm tròn sớm hai số thập phân vô hạn <code>1/300</code> và <code>1/320</code>, hoặc quên đồng bộ đơn vị <code>J/mol</code> của hằng số khí <code>R = 8.314 J/(mol·K)</code> sang <code>kJ/mol</code>.</p>
                  <ol>
                    <li><b>Mở khóa 1 (Chuẩn hóa thang nhiệt độ tuyệt đối Kelvin và tỉ số tốc độ không thứ nguyên):</b> Xác lập <code>T₁ = 300 K</code>, <code>T₂ = 320 K</code> và tính chính xác hệ số tăng tốc <code>k₂ ÷ k₁ = 0.385 ÷ 0.110 = 3.500</code>.</li>
                    <li><b>Mở khóa 2 (Khử thừa số tần số va chạm A và quy đồng hiệu nghịch đảo nhiệt độ):</b> Lấy hiệu <code>ln k₂ − ln k₁</code> để khử ẩn <code>A</code>, đồng thời gộp <code>(1/T₁ − 1/T₂) = (T₂ − T₁) ÷ (T₁ · T₂)</code> thành phân số nguyên chính xác <code>1 ÷ 4800 K⁻¹</code> nhằm loại bỏ hoàn toàn sai số làm tròn trung gian.</li>
                    <li><b>Mở khóa 3 (Quy đổi chuẩn SI J/mol sang kJ/mol và thử lại thừa số tần số A):</b> Nhân với <code>R = 8.314 J/(mol·K)</code>, chia cho <code>1000</code> để ra <code>kJ/mol</code> rồi tính ngược hằng số <code>A</code> kiểm tra cả hai mốc nhiệt độ.</li>
                  </ol>
      `,
      solutions: [
        {
          tab: "Cách 1: Phương trình Arrhenius 2 điểm ★",
          title: "Khử thừa số tần số A và biến đổi giải tích chính xác qua hiệu nghịch đảo nhiệt độ",
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Đổi đơn vị chuẩn SI &amp; Kiểm tra điều kiện áp dụng Arrhenius):</b> Xét phản ứng thủy phân este trong kiềm (bậc hai tổng cộng): <code>CH₃COOC₂H₅ + OH⁻</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>CH₃COO⁻ + C₂H₅OH</code>:</p>
                      <ul>
                        <li><b>Trạng thái nhiệt độ thứ nhất:</b> <code>t₁ = 27 °C ⇒ T₁ = 27 + 273 = 300 K</code>; hằng số tốc độ bậc hai <code>k₁ = 0.110 L/(mol·s)</code>.</li>
                        <li><b>Trạng thái nhiệt độ thứ hai:</b> <code>t₂ = 47 °C ⇒ T₂ = 47 + 273 = 320 K</code>; hằng số tốc độ bậc hai <code>k₂ = 0.385 L/(mol·s)</code> (hai hằng số <code>k₁, k₂</code> đã cùng đơn vị nên tỉ số <code>k₂ ÷ k₁</code> hoàn toàn không thứ nguyên).</li>
                        <li><b>Hằng số khí lý tưởng &amp; giả thiết mô hình:</b> <code>R = 8.314 J/(mol·K)</code>, quy đổi <code>1 kJ = 1000 J</code>; trong dải nhiệt độ hẹp <code>ΔT = 20 K</code>, thừa số trước hàm mũ <code>A</code> và năng lượng hoạt hóa <code>E<sub>a</sub></code> được coi là hằng số độc lập với nhiệt độ.</li>
                      </ul>
                      <p>✅ <b>Chốt Bước 1:</b> Khi nhiệt độ tuyệt đối tăng từ <code>T₁ = 300 K</code> lên <code>T₂ = 320 K</code>, hằng số tốc độ tăng từ <code>0.110</code> lên <code>0.385 L/(mol·s)</code>.</p>

                      <p><b>Bước 2 (Thiết lập hệ phương trình Arrhenius logarit hóa &amp; Rút công thức chữ cho E<sub>a</sub>):</b> Phương trình Arrhenius mô tả sự phụ thuộc nhiệt độ của hằng số tốc độ có dạng <code>k = A · e<sup>−Ea/(R·T)</sup></code>. Lấy logarit tự nhiên (<code>ln</code>) hai vế tại từng nhiệt độ <code>T₁</code> và <code>T₂</code>:</p>
                      <div class="math-block">ln <code>k₁</code> = ln <code>A</code> − <span class="m-frac"><span class="num">E<sub>a</sub></span><span class="den">R · T₁</span></span> &nbsp;&nbsp;&nbsp; (1); &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ln <code>k₂</code> = ln <code>A</code> − <span class="m-frac"><span class="num">E<sub>a</sub></span><span class="den">R · T₂</span></span> &nbsp;&nbsp;&nbsp; (2)</div>
                      <p>Lấy phương trình <code>(2)</code> trừ vế theo vế cho phương trình <code>(1)</code> để triệt tiêu hoàn toàn ẩn số <code>ln A</code>, sau đó quy đồng mẫu số biểu thức nhiệt độ nhằm bảo toàn độ chính xác tuyệt đối:</p>
                      <div class="math-block">ln<span class="m-frac"><span class="num">k₂</span><span class="den">k₁</span></span> = <span class="m-frac"><span class="num">E<sub>a</sub></span><span class="den">R</span></span> · (<span class="m-frac"><span class="num">1</span><span class="den">T₁</span></span> − <span class="m-frac"><span class="num">1</span><span class="den">T₂</span></span>) = <span class="m-frac"><span class="num">E<sub>a</sub></span><span class="den">R</span></span> · <span class="m-frac"><span class="num">T₂ − T₁</span><span class="den">T₁ · T₂</span></span> &nbsp; ⇒ &nbsp; <code>E<sub>a</sub></code> = <span class="m-frac"><span class="num">R · T₁ · T₂</span><span class="den">T₂ − T₁</span></span> · ln<span class="m-frac"><span class="num">k₂</span><span class="den">k₁</span></span></div>
                      <ul>
                        <li>Tỉ số <code>k₂ ÷ k₁ &gt; 1</code> ứng với <code>T₂ &gt; T₁</code> đảm bảo cả <code>ln(k₂/k₁) &gt; 0</code> lẫn <code>(T₂ − T₁) &gt; 0</code>, cho năng lượng hoạt hóa dương <code>E<sub>a</sub> &gt; 0</code>.</li>
                        <li>Thứ nguyên của vế phải là <code>[J/(mol·K)] · [K · K ÷ K] · [1] = J/mol</code>.</li>
                      </ul>
                      <p>✅ <b>Chốt Bước 2:</b> Biểu thức giải tích tường minh không sai số làm tròn trung gian là <code>E<sub>a</sub> = [R · T₁ · T₂ ÷ (T₂ − T₁)] · ln(k₂ ÷ k₁)</code>.</p>

                      <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính riêng từng thừa số đại số:</p>
                      <div class="math-block"><span class="m-frac"><span class="num">k₂</span><span class="den">k₁</span></span> = <span class="m-frac"><span class="num">0.385</span><span class="den">0.110</span></span> = 3.500 &nbsp; ⇒ &nbsp; ln<span class="m-frac"><span class="num">k₂</span><span class="den">k₁</span></span> = ln(3.500) ≈ 1.252763</div>
                      <div class="math-block"><span class="m-frac"><span class="num">T₁ · T₂</span><span class="den">T₂ − T₁</span></span> = <span class="m-frac"><span class="num">300 K × 320 K</span><span class="den">320 K − 300 K</span></span> = <span class="m-frac"><span class="num">96000 K²</span><span class="den">20 K</span></span> = 4800 K</div>
                      <p>Nhân các thừa số với <code>R = 8.314 J/(mol·K)</code> rồi đổi từ <code>J/mol</code> sang <code>kJ/mol</code>:</p>
                      <div class="math-block"><code>E<sub>a</sub></code> = 8.314 <span class="m-frac"><span class="num">J</span><span class="den">mol·K</span></span> × 4800 K × 1.252763 = 39907.2 × 1.252763 = 49994.3 J/mol<br/>⇒ <code>E<sub>a</sub></code> = <span class="m-frac"><span class="num">49994.3 J/mol</span><span class="den">1000 J/kJ</span></span> = 49.9943 kJ/mol ≈ <b>50.0 kJ/mol</b></div>
                      <p>✅ <b>Chốt Bước 3:</b> Làm tròn đến 1 chữ số thập phân, năng lượng hoạt hóa của phản ứng xà phòng hóa là <code>E<sub>a</sub> = 50.0 kJ/mol</code>.</p>

                      <p><b>Bước 4 (Thử lại vào đề gốc thông qua thừa số tần số A &amp; Kết luận):</b></p>
                      <ul>
                        <li><b>Phục hồi thừa số tần số va chạm <code>A</code> và kiểm chứng chéo:</b> Từ mốc <code>T₁ = 300 K</code>, ta tính được <code>A = k₁ · exp[E<sub>a</sub> ÷ (R·T₁)] = 0.110 × exp[49994.3 ÷ (8.314 × 300)] = 0.110 × exp(20.0442) = 5.577 × 10⁷ L/(mol·s)</code>. Đem giá trị <code>A</code> này tính dự đoán tại <code>T₂ = 320 K</code>: <code>k₂ = 5.577 × 10⁷ × exp[−49994.3 ÷ (8.314 × 320)] = 5.577 × 10⁷ × exp(−18.7915) = 0.3850 L/(mol·s)</code> (khớp tuyệt đối 100%!).</li>
                        <li><b>Kiểm tra khoảng giá trị hóa lý thực nghiệm:</b> Phản ứng cộng nucleophin <code>OH⁻</code> vào nhóm cacbonyl este trong nước có hàng rào hoạt hóa thực nghiệm chuẩn nằm trong vùng <code>45 – 58 kJ/mol</code> (tương ứng hệ số nhiệt độ Van't Hoff <code>γ₁₀ = √3.50 ≈ 1.87</code> lần cho mỗi <code>10 K</code>), chứng tỏ <code>50.0 kJ/mol</code> hoàn toàn chuẩn xác.</li>
                      </ul>
                      <p>Vậy năng lượng hoạt hóa của phản ứng là <b><code>E<sub>a</sub> = 50.0 kJ/mol</code></b>.</p>
          `
        },
        {
          tab: "Cách 2: Hệ số góc đồ thị ln k – 1/T",
          title: "Tuyến tính hóa giản đồ Arrhenius Y = ln k theo biến nghịch đảo X = 1/T",
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập hệ trục tọa độ tuyến tính Arrhenius và tính tọa độ hai điểm thực nghiệm):</b> Viết lại phương trình Arrhenius dưới dạng hàm bậc nhất <code>Y = ln A + m · X</code> với trục tung <code>Y = ln k</code>, trục hoành <code>X = 1 ÷ T (K⁻¹)</code> và hệ số góc đường thẳng <code>m = −E<sub>a</sub> ÷ R</code>:</p>
                      <ul>
                        <li>Điểm thực nghiệm 1 (<code>300 K</code>): <code>X₁ = 1 ÷ 300 = 3.333333 × 10⁻³ K⁻¹</code>; <code>Y₁ = ln(0.110) = −2.207275</code>.</li>
                        <li>Điểm thực nghiệm 2 (<code>320 K</code>): <code>X₂ = 1 ÷ 320 = 3.125000 × 10⁻³ K⁻¹</code>; <code>Y₂ = ln(0.385) = −0.954512</code>.</li>
                      </ul>

                      <p><b>Bước 2 (Tính độ dốc âm m của đường thẳng Arrhenius và suy ra năng lượng hoạt hóa E<sub>a</sub>):</b></p>
                      <div class="math-block"><code>m</code> = <span class="m-frac"><span class="num">Y₂ − Y₁</span><span class="den">X₂ − X₁</span></span> = <span class="m-frac"><span class="num">(−0.954512) − (−2.207275)</span><span class="den">(3.125000 − 3.333333) × 10⁻³ K⁻¹</span></span> = <span class="m-frac"><span class="num">+1.252763</span><span class="den">−2.083333 × 10⁻⁴ K⁻¹</span></span> = −6013.26 K<br/>⇒ <code>E<sub>a</sub> = −m · R</code> = 6013.26 K × 8.314 J/(mol·K) = 49994.3 J/mol ≈ <b>50.0 kJ/mol</b></div>

                      <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Hai cách cho cùng giá trị <code>49.994 kJ/mol ≈ 50.0 kJ/mol</code>. Khi đề bài chỉ cho đúng 2 điểm nhiệt độ, <b>Cách 1</b> (quy đồng <code>T₁·T₂ ÷ (T₂ − T₁)</code>) bấm máy nhanh hơn và tránh phải ghi nhớ nhiều chữ số của <code>1/T</code>. Ngược lại, trong các đề thi thực hành và lý thuyết IChO cho bảng số liệu gồm <code>4 – 6</code> cặp giá trị <code>(T, k)</code> có nhiễu thực nghiệm, bạn <b>bắt buộc phải dùng Cách 2</b> (nhập cặp cột <code>X = 1/T, Y = ln k</code> vào chế độ hồi quy tuyến tính <i>Linear Regression</i> trên máy tính khoa học để xuất thẳng hệ số góc <code>m = −E<sub>a</sub>/R</code> và tung độ gốc <code>ln A</code>)!</p>
          `
        },
        {
          tab: "Cách 3: Đối chiếu quy tắc Van't Hoff γ",
          title: "Biến đổi giải tích chính xác qua hệ số nhiệt độ Van't Hoff trung bình γ₁₀",
          bodyHtml: `
            <p><b>Bước 1 (Định nghĩa hệ số nhiệt độ Van't Hoff trung bình γ₁₀ trên dải ΔT = 20 K):</b> Theo quy tắc động học thực nghiệm Van't Hoff, khi nhiệt độ tăng thêm <code>ΔT</code> Kelvin (tương ứng <code>n = (T₂ − T₁) ÷ 10</code> khoảng 10 độ), hằng số tốc độ tăng gấp <code>k₂ ÷ k₁ = (γ₁₀)ⁿ</code> lần. Với <code>T₁ = 300 K</code>, <code>T₂ = 320 K</code> (<code>n = 20 ÷ 10 = 2.0</code> khoảng 10 K) và <code>k₂ ÷ k₁ = 0.385 ÷ 0.110 = 3.500</code>, hệ số tăng tốc trung bình mỗi <code>10 K</code> thỏa mãn hệ thức đóng với năng lượng hoạt hóa Arrhenius:</p>
            <div class="math-block"><code>γ₁₀</code> = (${frac('k₂', 'k₁')})<sup>10 / (T₂ − T₁)</sup> = √3.500 ≈ 1.87083; &nbsp;&nbsp; ln <code>γ₁₀</code> = ${frac('10 · E<sub>a</sub>', 'R · T₁ · T₂')}</div>

            <p><b>Bước 2 (Thay ln γ₁₀ = ½ ln(3.500) trực tiếp để tránh sai số làm tròn trung gian):</b> Giữ nguyên biểu thức chính xác <code>ln γ₁₀ = ½ ln(0.385 ÷ 0.110) = ½ ln(3.500) = 0.6263815</code> cùng tích nhiệt độ Kelvin <code>T₁ · T₂ = 300 × 320 = 96,000 K²</code> và <code>R = 8.314 J/(mol·K)</code>:</p>
            <div class="math-block"><code>E<sub>a</sub></code> = ${frac('R · T₁ · T₂ · ln γ₁₀', '10')} = ${frac('8.314 J/(mol·K) × 96,000 K² × 0.6263815', '10 K')} = 49,994.3 J/mol ≈ <b>50.0 kJ/mol</b></div>

            <p><b>Bước 3 (Đối chiếu với Cách 1–2 &amp; Khi nào nên ưu tiên Cách 3 trong phòng thi IChO / USNCO / HSGQG):</b> Biểu thức <code>R · T₁ · T₂ · ln(γ₁₀) ÷ 10</code> hoàn toàn tương đương giải tích với Cách 1 và Cách 2 vì <code>ln(γ₁₀) ÷ 10 = ln(k₂/k₁) ÷ (T₂ − T₁)</code>, cho cùng kết quả chính xác <code>49.994 kJ/mol ≈ 50.0 kJ/mol</code>. Trong phòng thi IChO / USNCO / HSGQG, <b>Cách 3</b> có hai giá trị chiến thuật đặc biệt: (1) dùng làm <b>bộ lọc kiểm tra cảm quan vật lý</b> tức thì — vì phản ứng hóa học thông thường ở nhiệt độ phòng có <code>γ₁₀ ∈ [1.8 ; 4.0]</code> tương ứng <code>E<sub>a</sub> ∈ [45 ; 105] kJ/mol</code>, nên vừa thấy <code>γ₁₀ ≈ 1.87</code> là biết chắc chắn <code>E<sub>a</sub></code> phải xấp xỉ <code>50 kJ/mol</code> (phát hiện ngay nếu lỡ bấm nhầm Celsius ra <code>0.66 kJ/mol</code> hay bấm nhầm <code>log₁₀</code> ra <code>21.7 kJ/mol</code>!); và (2) giải cực nhanh các bài toán động học thực phẩm – dược phẩm cho sẵn dữ kiện dưới dạng <i>"cứ tăng 10 °C tốc độ phân hủy thuốc tăng γ lần"</i>.</p>
          `
        }
      ],
      finalAnswerHtml: "Năng lượng hoạt hóa của phản ứng là <code>E<sub>a</sub> = 50.0 kJ/mol</code>.",
      answerCalcHtml: "<code>E<sub>a</sub> = [8.314 × (300 × 320) ÷ (320 − 300)] × ln(0.385 ÷ 0.110) ÷ 1000 = 8.314 × 4800 × 1.252763 ÷ 1000 = 49.994 ≈ 50.0 kJ/mol</code>.",
      answerVerifyHtml: "Kiểm chứng qua hệ số góc Arrhenius <code>m = −6013.26 K</code> và hệ số tăng tốc nhiệt độ Van't Hoff: tăng <code>20 K</code> tốc độ tăng <code>3.50</code> lần (tức mỗi <code>10 K</code> tăng <code>√3.50 = 1.871</code> lần); thay ngược <code>E<sub>a</sub> = 49994 J/mol</code> tái tạo đúng tỷ số <code>exp[49994 × 20 ÷ (8.314 × 96000)] = 3.500</code>.",
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp ở Phương trình Arrhenius</div>
                  <ul>
                    <li><b>Bẫy 1 (Thay trực tiếp nhiệt độ Celsius 27 và 47 thay vì nhiệt độ tuyệt đối Kelvin 300 và 320):</b> Học sinh thấy <code>47 − 27 = 20</code> giống <code>320 − 300 = 20</code> nên chủ quan không đổi sang Kelvin, khiến tích mẫu số <code>T₁ · T₂</code> biến thành <code>27 × 47 = 1269</code> thay vì <code>96000</code> (dẫn tới đáp số sai thảm hại <code>0.66 kJ/mol</code>!).</li>
                    <li><b>Bẫy 2 (Bấm nhầm phím log₁₀ thay cho phím ln trên máy tính):</b> Dùng <code>log₁₀(3.50) = 0.54407</code> mà quên nhân hệ số chuyển cơ số <code>ln 10 = 2.30259</code>, dẫn tới đáp số sai <code>21.7 kJ/mol</code>.</li>
                    <li><b>Bẫy 3 (Làm tròn thô 1/300 ≈ 0.0033 và 1/320 ≈ 0.0031 ở bước trung gian):</b> Hiệu hai số gần bằng nhau <code>0.0033 − 0.0031 = 0.0002</code> (so với giá trị đúng <code>0.00020833</code>) gây sai số cắt cụt lên tới hơn <code>4%</code> (lệch đáp số lên <code>52.1 kJ/mol</code>, trượt khỏi dung sai chấm thi!).</li>
                  </ul>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Chất xúc tác (hoặc enzyme sinh học) làm tăng tốc độ phản ứng hàng triệu lần bằng cách mở ra một lộ trình trung gian mới có <b><code>E<sub>a</sub></code> thấp hơn</b>, nhưng hoàn toàn không làm thay đổi <code>ΔH°</code>, <code>ΔG°</code> và hằng số cân bằng <code>K = k<sub>thuận</sub> / k<sub>nghịch</sub></code> (vì nó hạ thấp hàng rào của cả chiều thuận lẫn chiều nghịch đúng một lượng bằng nhau!).</p>
      `,

      exam2: {
        title: "Động Học Tích Phân Phản Ứng Bậc Hai & Thời Gian Chuyển Hóa 80% Buta-1,3-đien",
        exam: "UKChO & USNCO National",
        twistSummary: "Phá bẫy chu kỳ bán hủy: ở phản ứng bậc 2, chu kỳ bán hủy KHÔNG phải hằng số mà tăng gấp đôi sau mỗi lần nồng độ giảm một nửa (t₁/₂ = 1 / k[A]₀)!",
        answerUnit: "s",
        answerTolerance: {"value":1000,"relTol":0.003,"absTol":1},
        answerPlaceholder: "Nhập thời gian t theo giây (VD: 1000)...",
        acceptedAnswers: ["1000"],
        statementHtml: `
          <p>Ở <code>600 K</code>, phản ứng đime hóa vòng hóa Diels–Alder của buta-1,3-đien ở pha khí: <code>2C₄H₆(k)</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>C₈H₁₂(k)</code> tuân theo phương trình động học <b>bậc hai</b> với định luật tốc độ <code>−d[C₄H₆]/dt = k · [C₄H₆]²</code> (dạng tích phân: <code>1/[A]<sub>t</sub> − 1/[A]₀ = k · t</code>). Khi xuất phát từ nồng độ ban đầu <code>[C₄H₆]₀ = 0.0200 mol/L</code>, thời gian cần thiết để đúng <code>50%</code> lượng <code>C₄H₆</code> đầu tiên phản ứng hết là <code>t₁/₂ = 250 s</code>.</p>
                    <p>Tính tổng thời gian <code>t</code> (kể từ thời điểm <code>t = 0</code>) để <b>80%</b> lượng <code>C₄H₆</code> ban đầu chuyển hóa thành sản phẩm trong bình thể tích không đổi (theo đơn vị <code>s</code>).</p>
        `,
        hints: [
          "Đừng dùng công thức mũ bậc 1! Với động học bậc 2: <code>1/[A]<sub>t</sub> − 1/[A]₀ = k · t</code>.",
          "Tại <code>50%</code> chuyển hóa (<code>[A] = ½[A]₀</code>), thay vào phương trình tích phân ta rút ra được cụm bất biến đặc trưng của bậc 2: <code>1 ÷ (k · [A]₀) = t₁/₂ = 250 s</code>!",
          "Tại <code>80%</code> chuyển hóa, lượng chất đầu <b>còn lại</b> là <code>20%</code>, tức <code>[A]<sub>t</sub> = 0.20[A]₀ = (1/5)[A]₀</code>! Thay vào <code>k · t = 1/(0.20[A]₀) − 1/[A]₀ = 4/[A]₀</code> để suy ra ngay <code>t</code> theo <code>t₁/₂</code>!"
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Sai lầm trực giác lớn nhất khi mới học động học hóa học là đem khái niệm "chu kỳ bán hủy không đổi" của phóng xạ hạt nhân (bậc 1) áp đặt sang mọi phản ứng! Ở phản ứng đime hóa vòng hóa Diels–Alder của buta-1,3-đien (<code>2C₄H₆ → C₈H₁₂</code>, tuân theo động học <b>bậc hai</b> <code>v = k[A]²</code>), phản ứng chỉ xảy ra khi <b>hai phân tử monome va chạm đôi trực tiếp vào nhau</b>. Khi <code>50%</code> lượng chất đầu tiên đã mất đi sau <code>250 giây</code>, mật độ phân tử còn lại trong bình giảm một nửa, làm xác suất hai phân tử tìm thấy nhau giảm đi <code>2² = 4</code> lần! Hệ quả là chu kỳ bán hủy lần thứ hai (để giảm từ <code>50%</code> xuống <code>25%</code>) không còn là <code>250 s</code> nữa mà kéo dài gấp đôi thành <code>500 s</code> (tổng cộng mất <code>750 s</code> mới đạt <code>75%</code> chuyển hóa!). Do đó để đạt <code>80%</code> chuyển hóa (chỉ còn lại <code>20%</code> chất đầu), thời gian chắc chắn phải vượt qua <code>750 s</code> và chạm đúng mốc <code>1000 s</code>!</p>
                    <ol>
                      <li><b>Mở khóa 1 (Phân biệt rạch ròi lượng đã chuyển hóa 80% và nồng độ còn lại [A]<sub>t</sub> = 20%[A]₀):</b> Phương trình tích phân động học luôn viết theo nồng độ chất phản ứng <i>đang còn mặt trong bình</i> <code>[A]<sub>t</sub> = (1 − 0.80)[A]₀ = 0.20[A]₀</code>.</li>
                      <li><b>Mở khóa 2 (Khai thác mốc bán hủy đầu tiên t₁/₂ = 250 s để tìm hằng số tốc độ k):</b> Thay <code>[A] = 0.50[A]₀</code> vào phương trình tích phân bậc hai <code>1/[A]<sub>t</sub> − 1/[A]₀ = k·t</code> để rút ra hệ thức đặc trưng <code>t₁/₂ = 1 ÷ (k·[A]₀)</code> và tính <code>k</code>.</li>
                      <li><b>Mở khóa 3 (Tính tổng thời gian t từ t = 0 đến khi còn 0.20[A]₀ và đối chiếu quy luật tỷ lệ x/(1 − x)):</b> Thay số tường minh và kiểm tra bằng chuỗi nhân đôi chu kỳ bán hủy bậc hai.</li>
                    </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra điều kiện đẳng tích &amp; Xác định nồng độ tại các mốc khảo sát):</b> Xét phản ứng đime hóa pha khí trong bình thể tích không đổi ở <code>T = 600 K</code> (đặt <code>A ≡ C₄H₆</code>):</p>
                    <ul>
                      <li><b>Phương trình tốc độ vi phân đề cho:</b> <code>−d[A]/dt = k · [A]²</code> (phản ứng động học bậc hai theo nồng độ <code>C₄H₆</code>).</li>
                      <li><b>Nồng độ ban đầu tại <code>t = 0</code>:</b> <code>[A]₀ = 0.0200 mol/L</code>.</li>
                      <li><b>Mốc chuyển hóa <code>50%</code> (<code>t₁/₂ = 250 s</code>):</b> Lượng <code>A</code> còn lại một nửa: <code>[A]₁/₂ = 0.50 × 0.0200 = 0.0100 mol/L</code>.</li>
                      <li><b>Mốc mục tiêu chuyển hóa <code>80%</code> (tại thời điểm <code>t</code> cần tìm):</b> Đã phản ứng <code>80%</code> nghĩa là lượng chất đầu <b>còn lại chưa phản ứng</b> bằng <code>20%</code>: <code>[A]<sub>t</sub> = (1 − 0.80) · [A]₀ = 0.20 × 0.0200 = 0.00400 mol/L</code>.</li>
                    </ul>
                    <p>✅ <b>Chốt Bước 1:</b> Bài toán quy về tìm thời điểm <code>t</code> để nồng độ <code>[C₄H₆]</code> hạ từ <code>0.0200 mol/L</code> xuống còn <code>0.00400 mol/L</code>, biết mốc xuống <code>0.0100 mol/L</code> mất <code>250 s</code>.</p>

                    <p><b>Bước 2 (Tích phân phương trình vi phân bậc hai &amp; Thiết lập liên hệ giữa k và t₁/₂):</b> Từ định luật tốc độ <code>−d[A]/dt = k · [A]²</code>, phân li biến số <code>−d[A] ÷ [A]² = k · dt</code> và lấy tích phân xác định từ trạng thái đầu <code>(0, [A]₀)</code> đến trạng thái <code>(t, [A]<sub>t</sub>)</code> ở nhiệt độ không đổi:</p>
                    <div class="math-block"><span class="m-frac"><span class="num">1</span><span class="den">[A]<sub>t</sub></span></span> − <span class="m-frac"><span class="num">1</span><span class="den">[A]₀</span></span> = <code>k · t</code></div>
                    <p>Áp dụng phương trình tích phân này tại mốc bán hủy đầu tiên (<code>t = t₁/₂</code> khi <code>[A]<sub>t</sub> = 0.50[A]₀</code>) để rút ra biểu thức của hằng số tốc độ <code>k</code>:</p>
                    <div class="math-block"><span class="m-frac"><span class="num">1</span><span class="den">0.50 · [A]₀</span></span> − <span class="m-frac"><span class="num">1</span><span class="den">[A]₀</span></span> = <span class="m-frac"><span class="num">2 − 1</span><span class="den">[A]₀</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">[A]₀</span></span> = <code>k · t₁/₂</code> &nbsp; ⇒ &nbsp; <code>k</code> = <span class="m-frac"><span class="num">1</span><span class="den">[A]₀ · t₁/₂</span></span></div>
                    <p>✅ <b>Chốt Bước 2:</b> Với động học bậc hai, tích số <code>k · [A]₀ = 1 ÷ t₁/₂</code> là hằng số đặc trưng của thí nghiệm và thời gian tổng quát được tính bởi <code>t = (1/[A]<sub>t</sub> − 1/[A]₀) ÷ k</code>.</p>

                    <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Trước tiên tính tường minh hằng số tốc độ bậc hai <code>k</code> từ dữ kiện <code>[A]₀ = 0.0200 mol/L</code> và <code>t₁/₂ = 250 s</code>:</p>
                    <div class="math-block"><code>k</code> = <span class="m-frac"><span class="num">1</span><span class="den">0.0200 mol/L × 250 s</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">5.00 mol·s/L</span></span> = 0.200 L/(mol·s)</div>
                    <p>Tiếp theo, thay <code>[A]<sub>t</sub> = 0.00400 mol/L</code>, <code>[A]₀ = 0.0200 mol/L</code> và <code>k = 0.200 L/(mol·s)</code> vào phương trình động học tích phân:</p>
                    <div class="math-block"><span class="m-frac"><span class="num">1</span><span class="den">[A]<sub>t</sub></span></span> − <span class="m-frac"><span class="num">1</span><span class="den">[A]₀</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">0.00400 mol/L</span></span> − <span class="m-frac"><span class="num">1</span><span class="den">0.0200 mol/L</span></span> = 250 L/mol − 50 L/mol = 200 L/mol</div>
                    <div class="math-block"><code>t</code> = <span class="m-frac"><span class="num">200 L/mol</span><span class="den">0.200 L/(mol·s)</span></span> = <b>1000 s</b></div>
                    <p>✅ <b>Chốt Bước 3:</b> Tổng thời gian kể từ lúc bắt đầu phản ứng để chuyển hóa <code>80%</code> lượng buta-1,3-đien là <code>t = 1000 s</code>.</p>

                    <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra chuỗi chu kỳ bán hủy nối tiếp &amp; Kết luận):</b></p>
                    <ul>
                      <li><b>Thử lại nồng độ tại <code>t = 1000 s</code>:</b> Từ <code>1/[A]<sub>t</sub> = 1/[A]₀ + k·t = 50 + 0.200 × 1000 = 250 L/mol ⇒ [A]<sub>t</sub> = 1 ÷ 250 = 0.00400 mol/L</code>. Độ chuyển hóa đạt <code>(0.0200 − 0.00400) ÷ 0.0200 = 0.800 = 80.0%</code> (khớp 100%).</li>
                      <li><b>Kiểm tra kẹp khoảng vật lý theo chuỗi bán hủy bậc hai:</b> Chu kỳ bán hủy thứ nhất (<code>0% → 50%</code>) tốn <code>250 s</code>; chu kỳ bán hủy thứ hai (<code>50% → 75%</code>, xuất phát từ nồng độ giảm nửa nên dài gấp đôi!) tốn <code>500 s</code> ⇒ đạt <code>75%</code> mất <code>250 + 500 = 750 s</code>; chu kỳ bán hủy thứ ba (<code>75% → 87.5%</code>) tốn <code>1000 s</code> ⇒ đạt <code>87.5%</code> mất <code>750 + 1000 = 1750 s</code>. Nghiệm <code>t(80%) = 1000 s</code> nằm hoàn toàn hợp lý ngay phía trên mốc <code>750 s</code>!</li>
                    </ul>
                    <p>Vậy tổng thời gian cần thiết để <code>80%</code> lượng <code>C₄H₆</code> chuyển hóa là <b><code>t = 1000 s</code></b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Thiết lập quy luật bất biến không thứ nguyên theo độ chuyển hóa x cho mọi phản ứng bậc hai):</b> Gọi <code>x ∈ [0; 1)</code> là phân số chất đầu đã chuyển hóa (ở đây <code>x = 0.80</code>), nồng độ còn lại là <code>[A]<sub>t</sub> = (1 − x)[A]₀</code>. Đưa vào phương trình tích phân bậc hai và rút nhân tử chung <code>1 ÷ [A]₀</code>:</p>
                    <div class="math-block"><code>k · t</code> = <span class="m-frac"><span class="num">1</span><span class="den">(1 − x)[A]₀</span></span> − <span class="m-frac"><span class="num">1</span><span class="den">[A]₀</span></span> = (<span class="m-frac"><span class="num">1 − (1 − x)</span><span class="den">1 − x</span></span>) · <span class="m-frac"><span class="num">1</span><span class="den">[A]₀</span></span> = <span class="m-frac"><span class="num">x</span><span class="den">1 − x</span></span> · <span class="m-frac"><span class="num">1</span><span class="den">[A]₀</span></span></div>

                    <p><b>Bước 2 (Thay trực tiếp cụm bất biến 1 ÷ (k·[A]₀) = t₁/₂ không cần tính k và không phụ thuộc giá trị [A]₀):</b> Chia hai vế cho <code>k</code> và thay <code>1 ÷ (k·[A]₀) = t₁/₂ = 250 s</code>, ta thu được định lý tỉ số "Đã phản ứng chia Còn lại" cực đẹp:</p>
                    <div class="math-block"><code>t(x)</code> = <span class="m-frac"><span class="num">x</span><span class="den">1 − x</span></span> · <code>t₁/₂</code> = <span class="m-frac"><span class="num">0.80</span><span class="den">1 − 0.80</span></span> × 250 s = <span class="m-frac"><span class="num">0.80</span><span class="den">0.20</span></span> × 250 s = 4 × 250 s = <b>1000 s</b></div>

                    <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cả hai cách đều cho kết quả chính xác <code>1000 s</code>. Trong phòng thi UKChO, USNCO và VChO, <b>Cách 2</b> (<code>t = [x ÷ (1 − x)] · t₁/₂</code>: muốn chuyển hóa <code>75% = 3/4</code> tốn <code>3 t₁/₂</code>; <code>80% = 4/5</code> tốn <code>4 t₁/₂</code>; <code>90% = 9/10</code> tốn <code>9 t₁/₂</code>; <code>99% = 99/100</code> tốn <code>99 t₁/₂</code>!) giúp giải nhẩm trong vòng 3 giây và vẫn giải được ngay cả khi đề bài cố tình <b>giấu không cho giá trị nồng độ đầu <code>[A]₀</code></b>!</p>
        `,
        finalAnswerHtml: "Thời gian để 80% lượng <code>C₄H₆</code> chuyển hóa là <code>t = 1000 s</code>.",
        answerCalcHtml: "<code>k = 1 ÷ (0.0200 × 250) = 0.200 L/(mol·s)</code>; <code>[A]<sub>t</sub> = 0.20 × 0.0200 = 0.00400 mol/L ⇒ t = (1/0.00400 − 1/0.0200) ÷ 0.200 = 200 ÷ 0.200 = 1000 s</code>.",
        answerVerifyHtml: "Kiểm chứng độc lập bằng quy luật không thứ nguyên bậc 2: <code>t(80%) = (80% ÷ 20%) × t₁/₂ = 4 × 250 s = 1000 s</code>; so sánh với mốc 2 chu kỳ bán hủy nối tiếp <code>t(75%) = 250 + 500 = 750 s &lt; 1000 s</code> hoàn toàn tương thích vật lý.",
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Các bẫy sai lầm chí mạng ở Bài 2 (Động học tích phân bậc hai)</div>
                    <ul>
                      <li><b>Bẫy 1 (Thay nhầm lượng ĐÃ PHẢN ỨNG 0.80[A]₀ vào vị trí nồng độ CÒN LẠI [A]<sub>t</sub>):</b> Nếu thay <code>[A]<sub>t</sub> = 0.80 × 0.0200 = 0.0160 M</code> vào công thức sẽ tính ra <code>t = (1/0.0160 − 50) ÷ 0.200 = 62.5 s</code> (mới chỉ là thời gian chuyển hóa <code>20%</code> — vô lý vì ngắn hơn cả thời gian chuyển hóa <code>50%</code> là <code>250 s</code>!).</li>
                      <li><b>Bẫy 2 (Áp dụng nhầm công thức hàm mũ của động học bậc nhất):</b> Tính theo bậc 1 <code>t = t₁/₂ · log₂(1 ÷ 0.20) = 250 × 2.3219 = 580.5 s</code> (bỏ qua sự chậm đi mạnh mẽ của tần suất va chạm đôi khi nồng độ loãng dần ở bậc 2!).</li>
                      <li><b>Bẫy 3 (Tưởng thời gian tỉ lệ thuận tuyến tính với phần trăm chuyển hóa):</b> Lập tam suất ngây thơ <code>50% → 250 s</code> nên <code>80% → (80/50) × 250 = 400 s</code> (chỉ đúng cho phản ứng bậc 0 trên bề mặt xúc tác bão hòa!).</li>
                    </ul>
        `
      },

      exam3: {
        title: "Xấp Xỉ Trạng Thái Dừng Bodenstein & Động Học Xúc Tác Enzyme Michaelis–Menten",
        exam: "IChO Competition & VChO",
        twistSummary: "Áp dụng nguyên lý trạng thái dừng d[ES]/dt = 0 cho phức trung gian enzyme – cơ chất để rút ra hằng số KM và tốc độ chuyển hóa ban đầu v₀.",
        answerUnit: "μM/s",
        answerTolerance: {"value":75,"relTol":0.005,"absTol":0.3},
        answerPlaceholder: "Nhập tốc độ v₀ theo μM/s (VD: 75)...",
        acceptedAnswers: ["75","75.0","75,0"],
        statementHtml: `
          <p>Ở <code>37 °C</code>, một enzyme <code>E</code> xúc tác chuyển hóa cơ chất <code>S</code> thành sản phẩm <code>P</code> thông qua phức trung gian <code>ES</code> theo cơ chế <b>Michaelis–Menten</b>:</p>
                    <div class="math-block"><code>E + S</code> <span class="chem-arrow"><span class="cond">k₁ / k₋₁</span><span class="arr">⇌</span></span> <code>ES</code> <span class="chem-arrow"><span class="cond">k₂</span><span class="arr">⟶</span></span> <code>E + P</code></div>
                    <p>Các hằng số tốc độ sơ cấp đo được lần lượt là: <code>k₁ = 2.0 × 10⁷ M⁻¹·s⁻¹</code>, <code>k₋₁ = 6.0 × 10³ s⁻¹</code> và <code>k₂ = 4.0 × 10³ s⁻¹</code>. Tiến hành thí nghiệm với tổng nồng độ enzyme ban đầu <code>[E]₀ = 2.5 × 10⁻⁸ M</code> và nồng độ cơ chất <code>[S] = 1.5 × 10⁻³ M</code> (với <code>[S] ≫ [E]₀</code>, thỏa mãn hoàn toàn xấp xỉ trạng thái dừng <code>d[ES]/dt = 0</code>).</p>
                    <p>Tính tốc độ tạo thành sản phẩm ban đầu <code>v₀ = d[P]/dt</code> (theo đơn vị <code>μM/s</code>, với <code>1 μM = 10⁻⁶ M</code>).</p>
        `,
        hints: [
          "Áp dụng điều kiện trạng thái dừng cho phức trung gian <code>ES</code>: tốc độ sinh ra bằng tổng tốc độ mất đi (cả phân li ngược <code>k₋₁</code> lẫn tạo sản phẩm <code>k₂</code>!): <code>k₁[E][S] = (k₋₁ + k₂)[ES]</code>.",
          "Đặt hằng số Michaelis <code>K<sub>M</sub> = (k₋₁ + k₂) ÷ k₁</code> và thay phương trình bảo toàn tâm enzyme <code>[E] = [E]₀ − [ES]</code> vào để rút ra phương trình Michaelis–Menten: <code>v₀ = k₂[E]₀[S] ÷ (K<sub>M</sub> + [S])</code>.",
          "Thay số tính <code>K<sub>M</sub></code>, tốc độ bão hòa cực đại <code>V<sub>max</sub> = k₂[E]₀</code> rồi đổi <code>v₀</code> ra đơn vị <code>μM/s</code> (nhân <code>M/s</code> với <code>10⁶</code>)."
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Trong cơ chế xúc tác enzyme <b>Michaelis–Menten</b> (<code>E + S ⇌ ES → E + P</code>), vì nồng độ cơ chất ban đầu lớn gấp hàng vạn lần tổng nồng độ enzyme (<code>[S] = 1.5 × 10⁻³ M = 60000 × [E]₀</code>), chỉ trong vài phần triệu giây đầu tiên (giai đoạn tiền dừng), nồng độ phức trung gian <code>[ES]</code> tăng nhanh tới một mức trần ổn định rồi giữ tốc độ biến thiên xấp xỉ bằng không (<code>d[ES]/dt ≈ 0</code> — <b>xấp xỉ trạng thái dừng Bodenstein / Briggs–Haldane</b>). Cái bẫy tinh vi nhất ở cấp độ IChO nằm ở sự phân biệt giữa <i>cân bằng nhanh</i> và <i>trạng thái dừng</i>: ở bài này hằng số cắt tạo sản phẩm <code>k₂ = 4.0 × 10³ s⁻¹</code> lớn ngang ngửa hằng số phân li ngược <code>k₋₁ = 6.0 × 10³ s⁻¹</code>! Nghĩa là phức <code>ES</code> vừa tạo ra bị rút đi nhanh chóng theo <b>cả hai con đường</b> (<code>k₋₁</code> quay về <code>E + S</code> VÀ <code>k₂</code> tiến sang <code>E + P</code>), nên hằng số Michaelis bắt buộc phải là <code>K<sub>M</sub> = (k₋₁ + k₂) ÷ k₁</code> chứ tuyệt đối không được lấy hằng số phân li <code>K<sub>d</sub> = k₋₁ ÷ k₁</code>! Đồng thời không bao giờ được viết <code>[E] ≈ [E]₀</code> vì phần lớn enzyme đang bị giam dưới dạng phức <code>ES</code>!</p>
                    <ol>
                      <li><b>Mở khóa 1 (Kiểm chứng điều kiện áp dụng trạng thái dừng [S] ≫ [E]₀ và viết phương trình cân bằng tốc độ cho ES):</b> Cân bằng tổng tốc độ hình thành <code>k₁[E][S]</code> với tổng tốc độ tiêu thụ hai nhánh <code>(k₋₁ + k₂)[ES]</code>.</li>
                      <li><b>Mở khóa 2 (Kết hợp phương trình bảo toàn tâm hoạt động enzyme [E]₀ = [E] + [ES]):</b> Khử nồng độ enzyme tự do <code>[E]</code> không đo được để rút ra biểu thức tường minh của <code>[ES]</code>, hằng số <code>K<sub>M</sub></code> và tốc độ bão hòa <code>V<sub>max</sub> = k₂[E]₀</code>.</li>
                      <li><b>Mở khóa 3 (Tính v₀ = d[P]/dt và quy đổi chính xác từ M/s sang μM/s):</b> Nhân kết quả chuẩn SI <code>M/s</code> với <code>10⁶ μM/M</code> và thử lại bằng cân bằng lưu lượng sơ cấp tại trạng thái dừng.</li>
                    </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra điều kiện Bodenstein &amp; Quy đổi hệ đơn vị nồng độ):</b> Từ sơ đồ cơ chế <code>E + S</code> <span class="chem-arrow"><span class="cond">k₁ / k₋₁</span><span class="arr">⇌</span></span> <code>ES</code> <span class="chem-arrow"><span class="cond">k₂</span><span class="arr">⟶</span></span> <code>E + P</code> ở <code>37 °C</code>:</p>
                    <ul>
                      <li><b>Bộ ba hằng số tốc độ sơ cấp:</b> Hằng số kết hợp bậc hai <code>k₁ = 2.0 × 10⁷ M⁻¹·s⁻¹</code>; hằng số phân li nghịch bậc nhất <code>k₋₁ = 6.0 × 10³ s⁻¹</code>; hằng số xúc tác chuyển hóa (<i>turnover number</i> <code>k<sub>cat</sub></code>) <code>k₂ = 4.0 × 10³ s⁻¹</code>.</li>
                      <li><b>Nồng độ đầu và kiểm chứng điều kiện trạng thái dừng:</b> Tổng nồng độ enzyme <code>[E]₀ = 2.5 × 10⁻⁸ M</code>; nồng độ cơ chất <code>[S] = 1.5 × 10⁻³ M</code>. Tỉ số <code>[S] ÷ [E]₀ = (1.5 × 10⁻³) ÷ (2.5 × 10⁻⁸) = 60000 ≫ 1</code>, đảm bảo nồng độ cơ chất tự do giữ nguyên bằng <code>1.5 × 10⁻³ M</code> và xấp xỉ trạng thái dừng <code>d[ES]/dt = 0</code> chính xác tuyệt đối.</li>
                      <li><b>Hệ số quy đổi đơn vị mục tiêu:</b> <code>1 μM = 10⁻⁶ M</code> ⇒ <code>1 M/s = 10⁶ μM/s</code>.</li>
                    </ul>
                    <p>✅ <b>Chốt Bước 1:</b> Hệ thỏa mãn nghiêm ngặt điều kiện Briggs–Haldane (<code>[S] = 60000 [E]₀</code>) với mọi hằng số sơ cấp đã chuẩn hóa theo <code>M</code> và <code>s</code>.</p>

                    <p><b>Bước 2 (Chứng minh phương trình Michaelis–Menten từ điều kiện trạng thái dừng &amp; Bảo toàn tâm Enzyme):</b> Áp dụng xấp xỉ trạng thái dừng cho tiểu phân trung gian <code>ES</code> (tốc độ sinh ra bằng tổng tốc độ mất đi qua cả hai mũi tên <code>k₋₁</code> và <code>k₂</code>):</p>
                    <div class="math-block"><span class="m-frac"><span class="num">d[ES]</span><span class="den">dt</span></span> = <code>k₁ · [E] · [S] − k₋₁ · [ES] − k₂ · [ES]</code> = 0 &nbsp; ⇔ &nbsp; <code>k₁ · [E] · [S] = (k₋₁ + k₂) · [ES]</code></div>
                    <p>Định nghĩa hằng số Michaelis <code>K<sub>M</sub> = (k₋₁ + k₂) ÷ k₁</code>, phương trình trên viết gọn thành <code>[E] · [S] = K<sub>M</sub> · [ES]</code>. Mặt khác, tại mọi thời điểm tổng nồng độ enzyme luôn bảo toàn giữa dạng tự do <code>[E]</code> và dạng gắn cơ chất <code>[ES]</code>: <code>[E]₀ = [E] + [ES] ⇒ [E] = [E]₀ − [ES]</code>. Thế <code>[E]</code> vào để giải ra <code>[ES]</code> và tốc độ tạo sản phẩm ban đầu <code>v₀ = d[P]/dt = k₂ · [ES]</code>:</p>
                    <div class="math-block">(<code>[E]₀ − [ES]</code>) · <code>[S] = K<sub>M</sub> · [ES]</code> &nbsp; ⇒ &nbsp; <code>[ES]</code> = <span class="m-frac"><span class="num">[E]₀ · [S]</span><span class="den">K<sub>M</sub> + [S]</span></span><br/>⇒ <code>v₀ = k₂ · [ES]</code> = <span class="m-frac"><span class="num">k₂ · [E]₀ · [S]</span><span class="den">K<sub>M</sub> + [S]</span></span> = <span class="m-frac"><span class="num">V<sub>max</sub> · [S]</span><span class="den">K<sub>M</sub> + [S]</span></span> &nbsp;&nbsp;&nbsp; (với &nbsp; <code>K<sub>M</sub></code> = <span class="m-frac"><span class="num">k₋₁ + k₂</span><span class="den">k₁</span></span>, &nbsp; <code>V<sub>max</sub> = k₂ · [E]₀</code>)</div>
                    <p>✅ <b>Chốt Bước 2:</b> Đã chứng minh trọn vẹn từ gốc hệ thức <code>v₀ = V<sub>max</sub> · [S] ÷ (K<sub>M</sub> + [S])</code> không bỏ sót số hạng <code>k₂</code> trong <code>K<sub>M</sub></code>.</p>

                    <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính lần lượt hằng số Michaelis <code>K<sub>M</sub></code>, tốc độ bão hòa cực đại <code>V<sub>max</sub></code> và tốc độ ban đầu <code>v₀</code>:</p>
                    <div class="math-block"><code>K<sub>M</sub></code> = <span class="m-frac"><span class="num">6.0 × 10³ s⁻¹ + 4.0 × 10³ s⁻¹</span><span class="den">2.0 × 10⁷ M⁻¹·s⁻¹</span></span> = <span class="m-frac"><span class="num">1.00 × 10⁴ s⁻¹</span><span class="den">2.0 × 10⁷ M⁻¹·s⁻¹</span></span> = 5.0 × 10⁻⁴ M = 0.50 × 10⁻³ M</div>
                    <div class="math-block"><code>V<sub>max</sub> = k₂ · [E]₀</code> = (4.0 × 10³ s⁻¹) × (2.5 × 10⁻⁸ M) = 1.00 × 10⁻⁴ M/s = 100.0 μM/s</div>
                    <p>Thay <code>V<sub>max</sub> = 100.0 μM/s</code>, <code>K<sub>M</sub> = 0.50 × 10⁻³ M</code> và <code>[S] = 1.5 × 10⁻³ M</code> vào biểu thức của <code>v₀</code>:</p>
                    <div class="math-block"><code>v₀</code> = 100.0 μM/s × <span class="m-frac"><span class="num">1.5 × 10⁻³ M</span><span class="den">0.50 × 10⁻³ M + 1.5 × 10⁻³ M</span></span> = 100.0 μM/s × <span class="m-frac"><span class="num">1.5</span><span class="den">2.0</span></span> = 100.0 × <span class="m-frac"><span class="num">3</span><span class="den">4</span></span> = <b>75.0 μM/s</b></div>
                    <p>✅ <b>Chốt Bước 3:</b> Tốc độ tạo thành sản phẩm ban đầu đạt <code>v₀ = 75.0 μM/s</code>.</p>

                    <p><b>Bước 4 (Thử lại trực tiếp vào phương trình vi phân gốc d[ES]/dt = 0 &amp; Kết luận):</b></p>
                    <ul>
                      <li><b>Kiểm toán nồng độ từng dạng enzyme:</b> Vì <code>[S] = 3 · K<sub>M</sub></code> nên đúng <code>3/4 = 75%</code> lượng enzyme tồn tại ở dạng <code>[ES] = 0.75 × 2.5 × 10⁻⁸ = 1.875 × 10⁻⁸ M</code>, và <code>25%</code> còn lại ở dạng tự do <code>[E] = 0.625 × 10⁻⁸ M</code> (tổng <code>1.875 + 0.625 = 2.500 × 10⁻⁸ M = [E]₀</code>).</li>
                      <li><b>Kiểm tra cân bằng dòng dừng:</b> Tốc độ sinh ra <code>ES</code> là <code>k₁[E][S] = (2.0 × 10⁷) × (0.625 × 10⁻⁸) × (1.5 × 10⁻³) = 1.875 × 10⁻⁴ M/s</code>; tổng tốc độ mất <code>ES</code> là <code>(k₋₁ + k₂)[ES] = (1.0 × 10⁴) × (1.875 × 10⁻⁸) = 1.875 × 10⁻⁴ M/s</code> (bằng nhau tới từng chữ số!), trong đó nhánh tạo sản phẩm <code>P</code> chiếm <code>40%</code> dòng này: <code>0.40 × 187.5 μM/s = 75.0 μM/s</code>!</li>
                    </ul>
                    <p>Vậy tốc độ tạo thành sản phẩm ban đầu là <b><code>v₀ = 75.0 μM/s</code></b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Thiết lập phương trình nghịch đảo kép Lineweaver–Burk / Cộng tính thời gian chu chuyển phân tử):</b> Thời gian trung bình để <code>1</code> phân tử tâm enzyme hoàn thành trọn vẹn <code>1</code> vòng xúc tác là <code>τ<sub>chu trình</sub> = [E]₀ ÷ v₀</code>, gồm tổng của thời gian chờ bắt gặp cơ chất thành công <code>K<sub>M</sub> ÷ (k₂[S])</code> và thời gian biến đổi hóa học trên tâm hoạt động <code>1 ÷ k₂</code>. Chia cho <code>[E]₀</code> cho phương trình tuyến tính nghịch đảo kép Lineweaver–Burk:</p>
                    <div class="math-block"><span class="m-frac"><span class="num">1</span><span class="den">v₀</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">V<sub>max</sub></span></span> + <span class="m-frac"><span class="num">K<sub>M</sub></span><span class="den">V<sub>max</sub></span></span> · <span class="m-frac"><span class="num">1</span><span class="den">[S]</span></span></div>

                    <p><b>Bước 2 (Thay số trực tiếp tính 1/v₀ theo đơn vị (μM/s)⁻¹ rồi lấy nghịch đảo):</b> Với <code>V<sub>max</sub> = 100.0 μM/s</code>, <code>K<sub>M</sub> = 5.0 × 10⁻⁴ M</code> và <code>[S] = 1.5 × 10⁻³ M</code>:</p>
                    <div class="math-block"><span class="m-frac"><span class="num">1</span><span class="den">v₀</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">100.0</span></span> + <span class="m-frac"><span class="num">5.0 × 10⁻⁴ M</span><span class="den">100.0 μM/s × 1.5 × 10⁻³ M</span></span> = 0.01000 + <span class="m-frac"><span class="num">1</span><span class="den">300.0</span></span> = <span class="m-frac"><span class="num">3 + 1</span><span class="den">300.0</span></span> = <span class="m-frac"><span class="num">4</span><span class="den">300.0</span></span> (μM/s)⁻¹<br/>⇒ <code>v₀</code> = <span class="m-frac"><span class="num">300.0</span><span class="den">4</span></span> = <b>75.0 μM/s</b></div>

                    <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cả hai cách đều cho kết quả chính xác <code>75.0 μM/s</code>. Trong các đề thi IChO phần Hóa sinh – Động học Enzyme khi xuất hiện thêm <b>chất ức chế cạnh tranh hoặc không cạnh tranh</b> (<code>I</code>), viết theo dạng nghịch đảo <b>Cách 2</b> (<code>1/v₀</code>) biến các phân thức cồng kềnh thành phép cộng đơn giản của các hệ số <code>α = 1 + [I]/K<sub>I</sub></code> và cho phép đọc trực tiếp tung độ gốc <code>1/V<sub>max</sub></code> cùng hoành độ gốc <code>−1/K<sub>M</sub></code> trên đồ thị thực nghiệm!</p>
        `,
        finalAnswerHtml: "Tốc độ tạo thành sản phẩm ban đầu là <code>v₀ = 75.0 μM/s</code>.",
        answerCalcHtml: "<code>K<sub>M</sub> = (6.0×10³ + 4.0×10³) ÷ (2.0×10⁷) = 5.0×10⁻⁴ M</code>; <code>V<sub>max</sub> = 4.0×10³ × 2.5×10⁻⁸ = 100.0 μM/s ⇒ v₀ = 100.0 × 1.5 ÷ (0.50 + 1.5) = 75.0 μM/s</code>.",
        answerVerifyHtml: "Tại <code>[S] = 1.5 mM = 3 K<sub>M</sub></code>, độ bão hòa tâm hoạt động của enzyme đạt <code>3 ÷ (1 + 3) = 75.0%</code>, cho <code>v₀ = 75.0% V<sub>max</sub> = 75.0 μM/s</code>; kiểm tra <code>d[ES]/dt = 187.5 − (112.5 + 75.0) = 0.0 μM/s</code> thỏa mãn tuyệt đối trạng thái dừng.",
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Các bẫy sai lầm kinh điển ở Bài 3 (Trạng thái dừng Enzyme Michaelis–Menten)</div>
                    <ul>
                      <li><b>Bẫy 1 (Bỏ sót k₂ trong tử số của K<sub>M</sub> — đánh đồng K<sub>M</sub> với hằng số phân li cân bằng nhanh K<sub>d</sub> = k₋₁/k₁):</b> Tính sai <code>K<sub>M</sub> = 6.0×10³ ÷ 2.0×10⁷ = 3.0 × 10⁻⁴ M</code>, dẫn tới <code>v₀ = 100 × 1.5 ÷ (0.3 + 1.5) = 83.3 μM/s</code>! Xấp xỉ cân bằng nhanh chỉ đúng khi <code>k₂ ≪ k₋₁</code>, hoàn toàn sai ở bài này vì <code>k₂ = 4000 s⁻¹</code> xấp xỉ <code>k₋₁ = 6000 s⁻¹</code>!</li>
                      <li><b>Bẫy 2 (Bỏ qua [ES] trong bảo toàn enzyme, viết ẩu [E]<sub>tự do</sub> ≈ [E]₀):</b> Nhầm lẫn giữa <code>[S] ≈ [S]₀</code> (hợp lệ!) với <code>[E] ≈ [E]₀</code> (sai trầm trọng vì <code>75%</code> enzyme đã biến thành <code>ES</code>!), dẫn tới <code>v₀ = k₂ · ([E]₀[S]/K<sub>M</sub>) = 300 μM/s &gt; V<sub>max</sub></code> (phi vật lý!).</li>
                      <li><b>Bẫy 3 (Đổi sai tiền tố micro μM sang M):</b> Nhầm <code>10⁻⁴ M/s</code> thành <code>10 μM/s</code> hoặc <code>1000 μM/s</code> (dẫn tới đáp số sai <code>7.5</code> hoặc <code>750</code>).</li>
                    </ul>
        `
      },

      exam4: {
        title: "Động Học Phản Ứng Bậc Nhất Song Song (Kiểm Soát Động Học Hai Nhánh Cạnh Tranh)",
        exam: "Mendeleev IMChO & IChO",
        twistSummary: "Trong phản ứng song song A → B (k₁) và A → C (k₂), chất đầu A suy giảm theo hằng số gộp (k₁ + k₂) còn tỉ số sản phẩm [B]/[C] luôn khóa cứng bằng k₁/k₂ tại mọi thời điểm!",
        answerUnit: "M",
        answerTolerance: {"value":0.15,"relTol":0.006,"absTol":0.002},
        answerPlaceholder: "Nhập nồng độ [B] theo M (VD: 0.150)...",
        acceptedAnswers: ["0.15","0.150","0,15","0,150"],
        statementHtml: `
          <p>Ở nhiệt độ không đổi, hợp chất hữu cơ <code>A</code> trong dung dịch phân hủy đồng thời theo hai hướng phản ứng bậc nhất song song không thuận nghịch:</p>
                    <div class="math-block">Nhánh 1: <code>A</code> <span class="chem-arrow"><span class="cond">k₁</span><span class="arr">⟶</span></span> <code>B</code> &nbsp; (<code>k₁ = 0.018 phút⁻¹</code>); &nbsp;&nbsp;&nbsp; Nhánh 2: <code>A</code> <span class="chem-arrow"><span class="cond">k₂</span><span class="arr">⟶</span></span> <code>C</code> &nbsp; (<code>k₂ = 0.012 phút⁻¹</code>)</div>
                    <p>Tại thời điểm bắt đầu khảo sát <code>t = 0</code>, dung dịch chỉ chứa chất <code>A</code> với nồng độ <code>[A]₀ = 0.500 M</code> (<code>[B]₀ = [C]₀ = 0</code>). Lấy <code>ln 2 = 0.69315</code>.</p>
                    <p>Tính nồng độ mol của sản phẩm <code>B</code> trong dung dịch tại thời điểm <code>t = 23.105 phút</code> (theo đơn vị <code>M</code>, làm tròn đến 3 chữ số thập phân).</p>
        `,
        hints: [
          "Viết phương trình tốc độ tiêu thụ tổng cộng của <code>A</code>: <code>−d[A]/dt = k₁[A] + k₂[A] = (k₁ + k₂)[A]</code>! Như vậy <code>A</code> giảm theo quy luật bậc 1 với hằng số tốc độ tổng <code>k<sub>tổng</sub> = k₁ + k₂ = 0.030 phút⁻¹</code>!",
          "Tính nồng độ <code>A</code> đã bị tiêu thụ sau <code>23.105 phút</code>: <code>Δ[A] = [A]₀ · [1 − exp(−k<sub>tổng</sub> · t)]</code> (để ý tích số <code>0.030 × 23.105</code> chính là <code>0.69315 = ln 2</code>!).",
          "Chia tốc độ hai nhánh <code>d[B] / d[C] = k₁ / k₂ = 3 / 2</code> ⇒ Phần mol sản phẩm rơi vào <code>B</code> luôn chiếm <code>k₁ ÷ (k₁ + k₂) = 60%</code> lượng <code>Δ[A]</code>!"
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Khi một chất đầu <code>A</code> đồng thời phân hủy không thuận nghịch theo hai con đường bậc nhất cạnh tranh <code>A → B (k₁)</code> và <code>A → C (k₂)</code>, trực giác sai lầm phổ biến nhất là tách bài toán thành hai phản ứng độc lập rồi áp công thức <code>[B] = [A]₀(1 − e<sup>−k₁t</sup>)</code> cho từng nhánh — cách làm đó vi phạm thô bạo định luật bảo toàn vật chất vì khi <code>t → ∞</code> sẽ cho <code>[B] + [C] = 2[A]₀</code>! Hãy hình dung một bể nước <code>A</code> có hai vòi xả mở cùng lúc với độ mở <code>k₁</code> và <code>k₂</code>: mực nước trong bể <code>A</code> phải rút cạn theo <b>tổng lưu lượng gộp <code>k<sub>tổng</sub> = k₁ + k₂</code></b> (<code>[A]<sub>t</sub> = [A]₀ · e<sup>−(k₁+k₂)t</sup></code>), trong khi tại mọi tích tắc thời gian <code>dt</code>, lượng nước chảy sang chậu <code>B</code> và chậu <code>C</code> luôn phân chia theo đúng <b>tỉ số độ mở hai vòi <code>d[B] : d[C] = k₁ : k₂</code></b>! Đây chính là định lý nền tảng của <b>Kiểm soát động học</b> (<i>Kinetic Control</i>) trong tổng hợp hữu cơ và hóa lý.</p>
                    <ol>
                      <li><b>Mở khóa 1 (Thiết lập tốc độ tiêu thụ tổng cộng của chất đầu A theo k<sub>tổng</sub> = k₁ + k₂):</b> Cộng hai tốc độ nhánh để tích phân chính xác nồng độ chất đầu còn lại <code>[A]<sub>t</sub></code> và tổng lượng chất đầu đã chuyển hóa <code>Δ[A] = [A]₀ − [A]<sub>t</sub></code>.</li>
                      <li><b>Mở khóa 2 (Chứng minh định lý bất biến tỉ lệ sản phẩm [B]<sub>t</sub> / [C]<sub>t</sub> = k₁ / k₂):</b> Chia hai phương trình vi phân tạo sản phẩm cho nhau để tìm phân số chọn lọc động học rơi vào nhánh <code>B</code> là <code>φ<sub>B</sub> = k₁ ÷ (k₁ + k₂)</code>.</li>
                      <li><b>Mở khóa 3 (Nhận diện tích số vàng k<sub>tổng</sub> · t = ln 2 và kiểm toán bảo toàn vật chất 3 cấu tử):</b> Tính chính xác <code>[B]<sub>t</sub> = φ<sub>B</sub> · Δ[A]</code> và kiểm tra <code>[A]<sub>t</sub> + [B]<sub>t</sub> + [C]<sub>t</sub> = [A]₀</code>.</li>
                    </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra tính đồng nhất đơn vị thời gian &amp; Điều kiện đầu):</b> Xét hệ hai phản ứng bậc nhất song song không thuận nghịch trong dung dịch đẳng nhiệt, đẳng tích:</p>
                    <ul>
                      <li><b>Hằng số tốc độ hai nhánh cạnh tranh:</b> Nhánh 1 (<code>A</code> <span class="chem-arrow"><span class="cond">k₁</span><span class="arr">⟶</span></span> <code>B</code>) có <code>k₁ = 0.018 phút⁻¹</code>; Nhánh 2 (<code>A</code> <span class="chem-arrow"><span class="cond">k₂</span><span class="arr">⟶</span></span> <code>C</code>) có <code>k₂ = 0.012 phút⁻¹</code>.</li>
                      <li><b>Nồng độ tại thời điểm gốc <code>t = 0</code>:</b> <code>[A]₀ = 0.500 M</code>; hai sản phẩm ban đầu chưa có mặt: <code>[B]₀ = 0 M</code>, <code>[C]₀ = 0 M</code>.</li>
                      <li><b>Thời điểm khảo sát:</b> <code>t = 23.105 phút</code> (cùng đơn vị <code>phút</code> với nghịch đảo thời gian <code>phút⁻¹</code> của <code>k₁, k₂</code> nên tích <code>k · t</code> hoàn toàn không thứ nguyên, không cần đổi sang giây); đề cho <code>ln 2 = 0.69315</code>.</li>
                    </ul>
                    <p>✅ <b>Chốt Bước 1:</b> Hệ xuất phát từ <code>[A]₀ = 0.500 M</code> thuần khiết với hai hằng số nhánh <code>k₁ = 0.018 phút⁻¹</code> và <code>k₂ = 0.012 phút⁻¹</code> trong thời gian <code>t = 23.105 phút</code>.</p>

                    <p><b>Bước 2 (Thiết lập hệ phương trình vi phân động học song song &amp; Định lý phân chia sản phẩm):</b> Tốc độ tiêu thụ chất <code>A</code> tại thời điểm bất kỳ bằng tổng tốc độ của hai nhánh phản ứng tiêu thụ nó:</p>
                    <div class="math-block">−<span class="m-frac"><span class="num">d[A]</span><span class="den">dt</span></span> = <code>k₁[A] + k₂[A] = (k₁ + k₂)[A] = k<sub>tổng</sub> · [A]</code> &nbsp; ⇒ &nbsp; <code>[A]<sub>t</sub> = [A]₀ · e<sup>−(k₁ + k₂)t</sup></code></div>
                    <p>Theo định luật bảo toàn vật chất (tỉ lệ mol <code>1 : 1</code> trên cả hai nhánh), tổng nồng độ hai sản phẩm sinh ra tại thời điểm <code>t</code> bằng đúng độ giảm nồng độ của <code>A</code>: <code>[B]<sub>t</sub> + [C]<sub>t</sub> = Δ[A] = [A]₀ − [A]<sub>t</sub></code>. Mặt khác, lập tỉ số hai phương trình tốc độ tạo sản phẩm <code>d[B]/dt = k₁[A]</code> và <code>d[C]/dt = k₂[A]</code> (với <code>[A] &gt; 0</code> tự rút gọn):</p>
                    <div class="math-block"><span class="m-frac"><span class="num">d[B]</span><span class="den">d[C]</span></span> = <span class="m-frac"><span class="num">k₁</span><span class="den">k₂</span></span> &nbsp; (với <code>[B]₀ = [C]₀ = 0</code>) &nbsp; ⇒ &nbsp; <span class="m-frac"><span class="num">[B]<sub>t</sub></span><span class="den">[C]<sub>t</sub></span></span> = <span class="m-frac"><span class="num">k₁</span><span class="den">k₂</span></span> &nbsp; ⇒ &nbsp; <code>[B]<sub>t</sub></code> = <span class="m-frac"><span class="num">k₁</span><span class="den">k₁ + k₂</span></span> · (<code>[A]₀ − [A]<sub>t</sub></code>)</div>
                    <p>✅ <b>Chốt Bước 2:</b> Chất <code>A</code> suy giảm theo hằng số gộp <code>k<sub>tổng</sub> = k₁ + k₂</code>, và nhánh <code>B</code> luôn nhận phân số cố định <code>φ<sub>B</sub> = k₁ ÷ (k₁ + k₂)</code> của lượng <code>Δ[A]</code>.</p>

                    <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính hằng số tốc độ tổng <code>k<sub>tổng</sub></code> và số mũ không thứ nguyên tại <code>t = 23.105 phút</code>:</p>
                    <div class="math-block"><code>k<sub>tổng</sub> = k₁ + k₂</code> = 0.018 phút⁻¹ + 0.012 phút⁻¹ = 0.030 phút⁻¹<br/>⇒ <code>k<sub>tổng</sub> · t</code> = 0.030 phút⁻¹ × 23.105 phút = 0.69315 = ln 2</div>
                    <p>Như vậy thời điểm <code>t = 23.105 phút</code> chính là đúng <b>1 chu kỳ bán hủy tổng cộng</b> của chất <code>A</code>! Suy ra nồng độ <code>A</code> còn lại và tổng lượng sản phẩm <code>Δ[A]</code>:</p>
                    <div class="math-block"><code>[A]<sub>t</sub></code> = 0.500 M × e<sup>−ln 2</sup> = 0.500 M × <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> = 0.250 M &nbsp; ⇒ &nbsp; <code>Δ[A]</code> = 0.500 − 0.250 = 0.250 M</div>
                    <p>Nhân với phân số chọn lọc động học của nhánh 1 để tìm nồng độ sản phẩm <code>B</code>:</p>
                    <div class="math-block"><code>[B]<sub>t</sub></code> = <span class="m-frac"><span class="num">0.018</span><span class="den">0.018 + 0.012</span></span> × 0.250 M = <span class="m-frac"><span class="num">0.018</span><span class="den">0.030</span></span> × 0.250 M = 0.600 × 0.250 M = <b>0.150 M</b></div>
                    <p>✅ <b>Chốt Bước 3:</b> Làm tròn đến 3 chữ số thập phân, nồng độ mol của sản phẩm <code>B</code> tại <code>t = 23.105 phút</code> là <code>[B] = 0.150 M</code>.</p>

                    <p><b>Bước 4 (Thử lại bằng bảo toàn tổng số mol toàn hệ &amp; Kiểm tra tỷ số chọn lọc &amp; Kết luận):</b></p>
                    <ul>
                      <li><b>Kiểm toán bảo toàn vật chất:</b> Tương tự, nồng độ sản phẩm nhánh 2 tại thời điểm đó là <code>[C]<sub>t</sub> = (0.012 ÷ 0.030) × 0.250 = 0.400 × 0.250 = 0.100 M</code>. Cộng cả 3 chất trong dung dịch: <code>[A]<sub>t</sub> + [B]<sub>t</sub> + [C]<sub>t</sub> = 0.250 + 0.150 + 0.100 = 0.500 M = [A]₀</code> (bảo toàn 100% không hụt một phần nghìn nào!).</li>
                      <li><b>Kiểm tra tỉ số kiểm soát động học:</b> <code>[B]<sub>t</sub> ÷ [C]<sub>t</sub> = 0.150 ÷ 0.100 = 1.50 = 3/2</code>, bằng chính xác <code>k₁ ÷ k₂ = 0.018 ÷ 0.012 = 1.50</code>.</li>
                    </ul>
                    <p>Vậy nồng độ sản phẩm <code>B</code> tại thời điểm <code>t = 23.105 phút</code> là <b><code>[B] = 0.150 M</code></b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Thế hàm mũ tường minh của [A](τ) vào phương trình vi phân riêng của nhánh B và lấy tích phân xác định):</b> Không cần đi qua phương trình tỉ lệ với chất <code>C</code>, ta thế trực tiếp nghiệm <code>[A](τ) = [A]₀ · e<sup>−(k₁+k₂)τ</sup></code> vào phương trình tốc độ sinh chất <code>B</code> là <code>d[B]/dτ = k₁ · [A](τ)</code> rồi lấy nguyên hàm từ <code>τ = 0</code> (<code>[B]₀ = 0</code>) tới <code>τ = t</code>:</p>
                    <div class="math-block"><code>[B]<sub>t</sub></code> = <code>k₁ · [A]₀</code> · <span class="m-frac"><span class="num">1 − e<sup>−(k₁ + k₂)t</sup></span><span class="den">k₁ + k₂</span></span></div>

                    <p><b>Bước 2 (Thay bộ thông số đề bài vào nghiệm giải tích đóng):</b> Với <code>k₁ = 0.018 phút⁻¹</code>, <code>k₁ + k₂ = 0.030 phút⁻¹</code>, <code>[A]₀ = 0.500 M</code> và <code>e<sup>−0.030 × 23.105</sup> = e<sup>−ln 2</sup> = 0.500</code>:</p>
                    <div class="math-block"><code>[B]<sub>t</sub></code> = (0.018 phút⁻¹ × 0.500 M) × <span class="m-frac"><span class="num">1 − 0.500</span><span class="den">0.030 phút⁻¹</span></span> = 0.300 M × 0.500 = <b>0.150 M</b></div>

                    <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Hai cách dẫn tới cùng một biểu thức toán học đóng và cùng đáp số <code>0.150 M</code>. <b>Cách 1</b> giúp hiểu sâu bản chất vật lý (tách bạch "tốc độ cạn bể chung" với "tỷ lệ chia vòi") để nhẩm cực nhanh khi có 3–4 nhánh song song (như 3 hướng thế <i>ortho / meta / para</i> vào nhân thơm!); trong khi kỹ thuật tích phân trực tiếp hàm mũ ở <b>Cách 2</b> là bàn đạp chuẩn mực để giải tiếp hệ phương trình vi phân <b>phản ứng nối tiếp</b> (<code>A → B → C</code>, phương trình Bateman) trong các đề thi Mendeleev và IChO nâng cao!</p>
        `,
        finalAnswerHtml: "Nồng độ sản phẩm <code>B</code> tại <code>t = 23.105 phút</code> là <code>[B] = 0.150 M</code>.",
        answerCalcHtml: "<code>k<sub>tổng</sub> = 0.018 + 0.012 = 0.030 phút⁻¹ ⇒ k<sub>tổng</sub>·t = 0.69315 = ln 2 ⇒ Δ[A] = 0.500 × (1 − 0.5) = 0.250 M ⇒ [B] = (0.018 ÷ 0.030) × 0.250 = 0.150 M</code>.",
        answerVerifyHtml: "Kiểm tra đồng thời cả 3 chất ở <code>t = 23.105 phút</code>: <code>[A] = 0.250 M</code>, <code>[B] = 0.150 M</code>, <code>[C] = 0.100 M</code> ⇒ tổng nồng độ <code>0.250 + 0.150 + 0.100 = 0.500 M = [A]₀</code> và tỉ số <code>[B]/[C] = 1.5 = k₁/k₂</code> khớp hoàn hảo.",
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Các bẫy sai lầm tử huyệt ở Bài 4 (Động học phản ứng bậc nhất song song)</div>
                    <ul>
                      <li><b>Bẫy 1 (Tích phân nhánh B với mũ riêng e<sup>−k₁t</sup> thay vì mũ tổng e<sup>−(k₁+k₂)t</sup>):</b> Bấm máy <code>[B] = 0.500 × (1 − e<sup>−0.018 × 23.105</sup>) = 0.500 × (1 − 0.660) = 0.170 M</code>! Dễ dàng bác bỏ lỗi này vì nếu tính tương tự <code>[C] = 0.500 × (1 − e<sup>−0.012 × 23.105</sup>) = 0.121 M</code> thì tổng <code>[A] + [B] + [C] = 0.250 + 0.170 + 0.121 = 0.541 M &gt; 0.500 M</code> (sinh thêm vật chất từ hư không!).</li>
                      <li><b>Bẫy 2 (Nhầm tỉ số phân nhánh k₁ / k₂ = 1.5 với phân số phần mol k₁ / (k₁ + k₂) = 0.60):</b> Nhân <code>Δ[A] = 0.250 M</code> với <code>0.018 ÷ 0.012 = 1.5</code> ra đáp số sai <code>0.375 M</code> (lớn hơn cả tổng lượng <code>A</code> đã phản ứng!).</li>
                      <li><b>Bẫy 3 (Quên trừ đi [A]<sub>t</sub> hoặc tính nhầm phần của chất C thay vì chất B):</b> Tính nhầm nhánh 2 (<code>0.400 × 0.250 = 0.100 M</code>) thay vì nhánh 1 (<code>0.150 M</code>).</li>
                    </ul>
        `
      }
    },

    /* ======================================================================
       402: PIN ĐIỆN HÓA NERNST & ĐỒ THỊ ĐIỆN PHÂN HỖN HỢP THEO THỜI GIAN
       ====================================================================== */
    {
      id: 402,
      grade: 4,
      domain: "phys",
      curriculumRank: 3,
      traditions: ["vn","us","intl"],
      topic: "Chuyên đề 03: Pin Điện Hóa Phương Trình Nernst, Giản Đồ Latimer & Đồ Thị Điện Phân Theo Thời Gian",
      shortTitle: "Pin Điện Hóa Nernst & Đồ Thị Điện Phân Hỗn Hợp Theo Thời Gian",
      title: "Sức Điện Động Pin Điện Hóa Zn – Ag Phi Chuẩn Theo Phương Trình Nernst",
      exam: "HSG Quốc Gia VChO & USNCO National",
      stars: 5,
      vizId: "chem_402_electro",
      vizTitle: "Mô Hình Pin Galvanic Cầu Muối KNO₃ & Đồ Thị Khối Lượng Điện Phân Theo Thời Gian t",
      vizGuideHtml: "Kéo thanh trượt nồng độ ion hoặc thời gian điện phân <code>t</code> để quan sát đồng hồ vôn kế Nernst đổi giá trị thực và điểm gãy khúc trên đồ thị điện phân nối tiếp.",
      answerUnit: "V",
      answerTolerance: {"value":1.462,"relTol":0.003,"absTol":0.003},
      answerPlaceholder: "Nhập sức điện động E(pin) theo V (VD: 1.462)...",
      acceptedAnswers: ["1.462","1,462"],
      statementHtml: `
        <p>Thiết lập một pin điện hóa Galvanic ở <code>T = 298.15 K</code> (<code>25 °C</code>) gồm hai nửa pin nối với nhau qua cầu muối <code>KNO₃</code> bão hòa theo sơ đồ quy ước IUPAC:</p>
                <div class="math-block"><code>(−) Zn(r) | Zn²⁺ (0.200 M) || Ag⁺ (0.0100 M) | Ag(r) (+)</code></div>
                <p>Biết thế điện cực khử chuẩn ở <code>25 °C</code> là <code>E°(Zn²⁺/Zn) = −0.760 V</code> và <code>E°(Ag⁺/Ag) = +0.800 V</code>; lấy hệ số Nernst chuẩn ở <code>25 °C</code> là <code>(R·T ÷ F)·ln 10 = 0.0592 V</code> (coi hệ số hoạt độ của các ion bằng <code>1</code>).</p>
                <p>Tính sức điện động <code>E<sub>pin</sub></code> của pin điện hóa trên ở <code>25 °C</code> (theo đơn vị <code>V</code>, làm tròn đến 3 chữ số thập phân).</p>
      `,
      hints: [
        "Tính sức điện động chuẩn của pin trước: <code>E°<sub>pin</sub> = E°(+) − E°(−) = E°(Ag⁺/Ag) − E°(Zn²⁺/Zn)</code>.",
        "Viết phương trình phản ứng tổng cộng trong pin với số electron trao đổi cân bằng <code>n = 2</code>: <code>Zn(r) + 2Ag⁺(dd) ⟶ Zn²⁺(dd) + 2Ag(r)</code>.",
        "Cẩn thận ở thương số phản ứng <code>Q</code>: vì hệ số của <code>Ag⁺</code> là <b>2</b> nên mẫu số phải bình phương: <code>Q = [Zn²⁺] ÷ [Ag⁺]²</code>! Thay vào <code>E<sub>pin</sub> = E°<sub>pin</sub> − (0.0592 ÷ 2) · log₁₀ Q</code>."
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Một pin điện hóa Galvanic là cỗ máy biến đổi trực tiếp độ giảm năng lượng tự do Gibbs (<code>ΔG &lt; 0</code>) của phản ứng oxi hóa – khử tự diễn biến thành công điện cực đại (<code>W′<sub>max</sub> = −ΔG = n · F · E<sub>pin</sub></code>) nhờ tách chất khử và chất oxi hóa ra hai ngăn riêng biệt nối qua cầu muối <code>KNO₃</code>. Ở điều kiện chuẩn (mọi ion có hoạt độ <code>1 M</code>), hiệu thế chuẩn của pin <code>Zn–Ag</code> đạt <code>E°<sub>pin</sub> = 1.560 V</code>. Khi nồng độ thực tế lệch khỏi <code>1 M</code> — cụ thể nồng độ chất oxi hóa <code>[Ag⁺]</code> ở catot giảm sâu xuống <code>0.0100 M</code> làm suy yếu "lực hút electron" tại cực dương, trong khi sản phẩm <code>[Zn²⁺]</code> ở anot là <code>0.200 M</code> — nguyên lý dịch chuyển cân bằng Le Chatelier báo trước động lực phản ứng thuận bị giảm nhẹ nên <code>E<sub>pin</sub></code> bắt buộc phải nhỏ hơn <code>1.560 V</code>. Một phép lắp công thức vội vàng sẽ sập bẫy ngay nếu học sinh nhân đôi thế khử chuẩn <code>E°(Ag⁺/Ag)</code> theo hệ số cân bằng <code>2Ag⁺</code>, hoặc quên bình phương nồng độ <code>[Ag⁺]²</code> dưới mẫu số của thương số phản ứng <code>Q</code>.</p>
                  <ol>
                    <li><b>Mở khóa 1 (Giải mã sơ đồ pin IUPAC và tính sức điện động chuẩn E°<sub>pin</sub>):</b> Xác định cực âm Anot bên trái (<code>Zn → Zn²⁺ + 2e</code>), cực dương Catot bên phải (<code>Ag⁺ + 1e → Ag</code>) và lấy hiệu <code>E°(+) − E°(−)</code> tuyệt đối không nhân hệ số tỉ lượng vào <code>E°</code>.</li>
                    <li><b>Mở khóa 2 (Cân bằng bảo toàn electron n = 2 và lập chính xác thương số phản ứng Q):</b> Ghép phản ứng toàn pin với bội chung nhỏ nhất <code>n = 2</code> electron để thấy rõ số mũ bậc hai của <code>[Ag⁺]²</code> ở mẫu số <code>Q = [Zn²⁺] ÷ [Ag⁺]²</code>.</li>
                    <li><b>Mở khóa 3 (Thay vào phương trình Nernst ở 25 °C và kiểm chứng bằng hiệu hai nửa pin):</b> Tính độ sụt thế <code>(0.0592 ÷ 2) · log₁₀ Q</code> và đối chiếu với hiệu thế thực tế của từng điện cực riêng rẽ.</li>
                  </ol>
      `,
      solutions: [
        {
          tab: "Cách 1: Nernst toàn pin (n = 2) ★",
          title: "Áp dụng phương trình Nernst trực tiếp cho phản ứng tổng quát trong pin Galvanic",
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Giải mã ký hiệu sơ đồ pin IUPAC &amp; Quy ước hoạt độ):</b> Từ sơ đồ pin chuẩn quốc tế <code>(−) Zn(r) | Zn²⁺ (0.200 M) || Ag⁺ (0.0100 M) | Ag(r) (+)</code> ở <code>T = 298.15 K (25 °C)</code>, ta trích xuất đầy đủ các thông số:</p>
                      <ul>
                        <li><b>Nửa pin trái — Anot (cực âm <code>−</code>, xảy ra sự oxi hóa):</b> <code>Zn(r)</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>Zn²⁺(dd) + 2e</code> với <code>[Zn²⁺] = 0.200 M</code> và thế khử chuẩn <code>E°(Zn²⁺/Zn) = −0.760 V</code>.</li>
                        <li><b>Nửa pin phải — Catot (cực dương <code>+</code>, xảy ra sự khử):</b> <code>Ag⁺(dd) + 1e</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>Ag(r)</code> với <code>[Ag⁺] = 0.0100 M = 1.00 × 10⁻² M</code> và thế khử chuẩn <code>E°(Ag⁺/Ag) = +0.800 V</code>.</li>
                        <li><b>Điều kiện chuẩn hóa nhiệt động:</b> Cầu muối <code>KNO₃</code> bão hòa triệt tiêu thế khuếch tán tiếp xúc lỏng; các pha rắn nguyên chất có hoạt độ đơn vị <code>a(Zn) = a(Ag) = 1</code>; hệ số hoạt độ ion bằng <code>1</code>; hệ số Nernst thập phân tại <code>25 °C</code> là <code>(R·T ÷ F)·ln 10 = 0.0592 V</code> (tương đương <code>59.2 mV</code> với quy đổi chuẩn <code>1 V = 1000 mV</code>, <code>1 mV = 10⁻³ V</code>).</li>
                      </ul>
                      <p>✅ <b>Chốt Bước 1:</b> Pin hoạt động với Anot <code>Zn</code> (<code>[Zn²⁺] = 0.200 M</code>) và Catot <code>Ag</code> (<code>[Ag⁺] = 0.0100 M</code>) tại <code>25 °C</code>.</p>

                      <p><b>Bước 2 (Cân bằng phản ứng tổng cộng trong pin &amp; Lập phương trình Nernst chữ tường minh):</b> Nhân bán phản ứng khử tại catot với <code>2</code> để cân bằng số electron trao đổi <code>n = 2</code> với bán phản ứng oxi hóa tại anot:</p>
                      <div class="math-block"><code>Zn(r) + 2Ag⁺(dd)</code> <span class="chem-arrow"><span class="cond">n = 2e</span><span class="arr">⟶</span></span> <code>Zn²⁺(dd) + 2Ag(r)</code></div>
                      <p>Vì thế điện cực chuẩn <code>E°</code> là <b>đại lượng cường độ</b> (<i>intensive property</i>, thứ nguyên năng lượng trên một đơn vị điện lượng <code>J/C = V</code>), giá trị <code>E°(Ag⁺/Ag) = +0.800 V</code> giữ nguyên không đổi khi nhân hệ số <code>2</code>. Từ hệ thức nhiệt động <code>ΔG = ΔG° + R·T·ln Q</code> và <code>ΔG = −n·F·E<sub>pin</sub></code>, phương trình Nernst ở <code>25 °C</code> có dạng tường minh:</p>
                      <div class="math-block"><code>E<sub>pin</sub></code> = <code>E°<sub>pin</sub></code> − <span class="m-frac"><span class="num">0.0592</span><span class="den">n</span></span> · log₁₀ <code>Q</code> = [<code>E°(Ag⁺/Ag) − E°(Zn²⁺/Zn)</code>] − <span class="m-frac"><span class="num">0.0592</span><span class="den">2</span></span> · log₁₀<span class="m-frac"><span class="num">[Zn²⁺]</span><span class="den">[Ag⁺]²</span></span></div>
                      <ul>
                        <li><code>E°<sub>pin</sub> = E°(+) − E°(−)</code> là sức điện động chuẩn của pin khi mọi hoạt độ bằng <code>1</code>.</li>
                        <li><code>n = 2</code> là số mol electron trao đổi trong phương trình hợp thức đã cân bằng tương ứng với biểu thức <code>Q</code>.</li>
                        <li><code>Q = [Zn²⁺] ÷ [Ag⁺]²</code> là thương số phản ứng (không chứa chất rắn <code>Zn, Ag</code> vì hoạt độ của chúng bằng <code>1</code>; <code>[Ag⁺]</code> mang số mũ <code>2</code> đúng bằng hệ số tỉ lượng!).</li>
                      </ul>
                      <p>✅ <b>Chốt Bước 2:</b> Công thức tính toán là <code>E<sub>pin</sub> = E°<sub>pin</sub> − (0.0592 ÷ 2) · log₁₀([Zn²⁺] ÷ [Ag⁺]²)</code>.</p>

                      <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính lần lượt sức điện động chuẩn <code>E°<sub>pin</sub></code>, thương số phản ứng <code>Q</code> và số hạng hiệu chỉnh nồng độ Nernst:</p>
                      <div class="math-block"><code>E°<sub>pin</sub></code> = (+0.800 V) − (−0.760 V) = +1.560 V</div>
                      <div class="math-block"><code>Q</code> = <span class="m-frac"><span class="num">0.200</span><span class="den">(0.0100)²</span></span> = <span class="m-frac"><span class="num">0.200</span><span class="den">1.00 × 10⁻⁴</span></span> = 2000 = 2.00 × 10³ &nbsp; ⇒ &nbsp; log₁₀ <code>Q</code> = log₁₀(2000) ≈ 3.30103</div>
                      <p>Thay <code>E°<sub>pin</sub> = 1.560 V</code>, <code>n = 2</code> và <code>log₁₀ Q = 3.30103</code> vào phương trình Nernst:</p>
                      <div class="math-block"><code>E<sub>pin</sub></code> = 1.560 V − <span class="m-frac"><span class="num">0.0592 V</span><span class="den">2</span></span> × 3.30103 = 1.560 V − 0.0296 V × 3.30103<br/>= 1.560 V − 0.09771 V = 1.46229 V ≈ <b>1.462 V</b></div>
                      <p>✅ <b>Chốt Bước 3:</b> Làm tròn đến 3 chữ số thập phân, sức điện động thực tế của pin là <code>E<sub>pin</sub> = 1.462 V</code>.</p>

                      <p><b>Bước 4 (Thử lại bằng nguyên lý Le Chatelier, Kiểm tra năng lượng Gibbs &amp; Kết luận):</b></p>
                      <ul>
                        <li><b>Kiểm tra chiều dịch chuyển vật lý:</b> So với trạng thái chuẩn (<code>Q = 1</code>), ở đây <code>Q = 2000 &gt; 1</code> (nồng độ chất đầu <code>Ag⁺</code> bị pha loãng 100 lần nên tích bình phương giảm 10000 lần, lớn hơn mức giảm 5 lần của <code>Zn²⁺</code>), làm giảm động lực tiến thuận ⇒ <code>E<sub>pin</sub> = 1.462 V &lt; E°<sub>pin</sub> = 1.560 V</code> là hoàn toàn hợp quy luật nhiệt động.</li>
                        <li><b>Kiểm tra tính tự diễn biến:</b> Vì <code>E<sub>pin</sub> = +1.462 V &gt; 0</code> nên <code>ΔG = −2 × 96485 × 1.46229 = −282.2 kJ/mol &lt; 0</code>, xác nhận cực <code>Zn</code> đóng vai trò cực âm <code>(−)</code> và cực <code>Ag</code> đóng vai trò cực dương <code>(+)</code> đúng như sơ đồ quy ước.</li>
                      </ul>
                      <p>Vậy sức điện động của pin điện hóa ở <code>25 °C</code> là <b><code>E<sub>pin</sub> = 1.462 V</code></b>.</p>
          `
        },
        {
          tab: "Cách 2: Thế khử riêng từng nửa pin",
          title: "Tính thế điện cực thực tế E(+) và E(−) độc lập rồi lấy hiệu số điện thế",
          bodyHtml: `
            <p><b>Bước 1 (Tính thế điện cực khử thực tế E(+) của bán pin bạc Bạc Ag⁺/Ag với n₁ = 1):</b> Áp dụng phương trình Nernst riêng cho cặp oxi hóa – khử liên hợp <code>Ag⁺(dd) + 1e ⇌ Ag(r)</code> tại ngăn phải:</p>
                      <div class="math-block"><code>E(+) = E(Ag⁺/Ag)</code> = <code>E°(Ag⁺/Ag)</code> + <span class="m-frac"><span class="num">0.0592</span><span class="den">1</span></span> · log₁₀<code>[Ag⁺]</code> = +0.800 + 0.0592 × log₁₀(10⁻²) = +0.800 − 0.11840 = +0.68160 V</div>

                      <p><b>Bước 2 (Tính thế điện cực khử thực tế E(−) của bán pin Kẽm Zn²⁺/Zn với n₂ = 2 rồi lấy hiệu hai cực):</b> Áp dụng phương trình Nernst dạng thế khử chuẩn IUPAC cho cặp <code>Zn²⁺(dd) + 2e ⇌ Zn(r)</code> tại ngăn trái:</p>
                      <div class="math-block"><code>E(−) = E(Zn²⁺/Zn)</code> = <code>E°(Zn²⁺/Zn)</code> + <span class="m-frac"><span class="num">0.0592</span><span class="den">2</span></span> · log₁₀<code>[Zn²⁺]</code> = −0.760 + 0.0296 × (−0.69897) = −0.78069 V<br/>⇒ <code>E<sub>pin</sub> = E(+) − E(−)</code> = (+0.68160 V) − (−0.78069 V) = 1.46229 V ≈ <b>1.462 V</b></div>

                      <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Hai cách khớp nhau tuyệt đối đến từng chữ số thứ 5 sau dấu phẩy (<code>1.46229 V</code>). Trong phòng thi VChO / USNCO, <b>Cách 2</b> (tính riêng từng điện cực) là chiến thuật chống sai số tối ưu khi hai nửa pin có hệ số electron lệch lớn và kèm theo pH phức tạp (chẳng hạn ghép cặp <code>MnO₄⁻ + 8H⁺ + 5e</code> với cặp <code>Cr₂O₇²⁻ + 14H⁺ + 6e</code> — nếu gộp chung thành phương trình <code>30e</code> ở Cách 1 thì mũ <code>48</code> hay <code>70</code> của <code>[H⁺]</code> trong <code>Q</code> sẽ gây tràn số máy tính bỏ túi, trong khi tính riêng từng nửa pin ở Cách 2 giữ mọi số mũ nhỏ gọn và trực quan tuyệt đối!).</p>
          `
        },
        {
          tab: "Cách 3: Qua năng lượng tự do Gibbs ΔG",
          title: "Phương pháp nhiệt động lực học đẳng nhiệt Van't Hoff ΔG = ΔG° + RT ln Q = −nFE(pin)",
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập cầu nối công điện cực đại với phương trình đẳng nhiệt nhiệt động Van't Hoff):</b> Đối với phản ứng tổng quát trong pin Galvanic <code>Zn(r) + 2Ag⁺(dd) ⇌ Zn²⁺(dd) + 2Ag(r)</code> trao đổi <code>n = 2</code> mol electron, công điện thuận nghịch cực đại do pin sinh ra bằng độ giảm năng lượng tự do Gibbs: <code>Δ<sub>r</sub>G = −n · F · E<sub>pin</sub></code> và tại trạng thái chuẩn <code>Δ<sub>r</sub>G° = −n · F · E°<sub>pin</sub></code>. Để đồng bộ tuyệt đối với hệ số Nernst quy ước của đề bài <code>(R · T ÷ F) · ln 10 = 0.0592 V</code> ở <code>298.15 K</code> (với <code>F = 96,485 C/mol</code>, suy ra <code>R · T · ln 10 = 0.0592 × 96,485 = 5711.91 J/mol</code>) và thương số phản ứng <code>Q = [Zn²⁺] ÷ [Ag⁺]² = 0.200 ÷ (0.0100)² = 2000</code>:</p>
            <div class="math-block"><code>Δ<sub>r</sub>G° = −n · F · E°<sub>pin</sub></code> = −2 × 96,485 C/mol × 1.560 V = −301,033.2 J/mol = −301.033 kJ/mol<br/><code>R · T · ln Q</code> = (<code>R · T · ln 10</code>) × log₁₀(2000) = 5711.91 J/mol × 3.30103 = +18,855.2 J/mol = +18.855 kJ/mol</div>

            <p><b>Bước 2 (Tổng hợp thế nhiệt động thực tế Δ<sub>r</sub>G và quy đổi ngược về sức điện động E<sub>pin</sub>):</b> Cộng hai số hạng năng lượng tự do Gibbs (ghi nhận <code>Δ<sub>r</sub>G &lt; 0</code> khẳng định chiều phóng điện tự diễn biến đúng quy ước cực dương Bạc – cực âm Kẽm) rồi chia cho điện lượng mol <code>−n · F = −192,970 C/mol</code>:</p>
            <div class="math-block"><code>Δ<sub>r</sub>G = Δ<sub>r</sub>G° + R · T · ln Q</code> = −301,033.2 + 18,855.2 = −282,178.0 J/mol (≈ −282.18 kJ/mol)<br/>⇒ <code>E<sub>pin</sub></code> = −${frac('Δ<sub>r</sub>G', 'n · F')} = ${frac('+282,178.0 J/mol', '2 × 96,485 C/mol')} = 1.46229 V ≈ <b>1.462 V</b></div>

            <p><b>Bước 3 (Đối chiếu với Cách 1–2 &amp; Khi nào nên ưu tiên Cách 3 trong phòng thi IChO / USNCO / HSGQG):</b> Nếu dùng trực tiếp hằng số SI chưa làm tròn <code>R = 8.314 J/(mol·K)</code> thì <code>RT ln(2000) = +18.841 kJ/mol</code> cho <code>E<sub>pin</sub> = 1.46236 V</code>, vẫn hội tụ chính xác tuyệt đối về <b><code>1.462 V</code></b> ở chữ số thập phân thứ ba như Cách 1 và Cách 2! Trong phòng thi IChO / USNCO / HSGQG, <b>Cách 3 (đi qua hàm trạng thái quảng tính <code>ΔG</code>)</b> là phương pháp bắt buộc và an toàn nhất khi bài toán kết hợp <b>tổ hợp nhiều bán phản ứng khác số electron</b> (giản đồ Latimer – Frost, pin nhiên liệu đa bậc) hoặc yêu cầu tính đồng thời <b>công điện hữu ích cực đại <code>W′<sub>max</sub> = −ΔG</code>, nhiệt tỏa thuận nghịch Peltier <code>q<sub>rev</sub> = T · ΔS</code> và hệ số nhiệt độ của pin <code>(∂E/∂T)<sub>P</sub> = ΔS/(nF)</code></b> — nơi chỉ có năng lượng tự do Gibbs mới được phép cộng đại số trực tiếp!</p>
          `
        }
      ],
      finalAnswerHtml: "Sức điện động của pin ở <code>25 °C</code> là <code>E<sub>pin</sub> = 1.462 V</code>.",
      answerCalcHtml: "<code>E°<sub>pin</sub> = 0.800 − (−0.760) = 1.560 V</code>; <code>Q = 0.200 ÷ (0.0100)² = 2000 ⇒ E<sub>pin</sub> = 1.560 − (0.0592 ÷ 2) × log₁₀(2000) = 1.560 − 0.09771 = 1.462 V</code>.",
      answerVerifyHtml: "Đối chiếu thế từng cực độc lập: <code>E(+) = +0.68160 V</code> và <code>E(−) = −0.78069 V ⇒ E(+) − E(−) = +1.46229 V</code>; kiểm tra biến thiên năng lượng tự do <code>ΔG = ΔG° + RT ln(2000) = −301.03 + 18.84 = −282.19 kJ/mol ⇒ E = −ΔG/(2F) = 1.462 V</code> (khớp 100%).",
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp trong bài toán Pin Nernst</div>
                  <ul>
                    <li><b>Bẫy 1 (Nhân đôi thế điện cực chuẩn E°(Ag⁺/Ag) theo hệ số cân bằng 2):</b> Nhân <code>2 × (+0.800 V) = +1.600 V</code> rồi tính <code>E°<sub>pin</sub> = 1.600 − (−0.760) = 2.360 V</code> (dẫn tới đáp số sai <code>2.262 V</code>). Hãy khắc cốt ghi tâm: <code>ΔG°</code> nhân 2 nhưng <code>E° = −ΔG°/(nF)</code> có cả tử lẫn mẫu cùng nhân 2 nên <b>không bao giờ đổi khi nhân hệ số phương trình</b>!</li>
                    <li><b>Bẫy 2 (Quên bình phương [Ag⁺]² trong thương số Q):</b> Viết <code>Q = [Zn²⁺] ÷ [Ag⁺] = 0.200 ÷ 0.0100 = 20</code> thay vì <code>2000</code>, làm độ sụt thế chỉ còn <code>0.0385 V</code> (dẫn tới đáp số sai <code>1.521 V</code>).</li>
                    <li><b>Bẫy 3 (Đảo ngược dấu cộng và dấu trừ trong phương trình Nernst hoặc đảo tử/mẫu Q):</b> Cộng <code>+0.0977 V</code> vào <code>1.560 V</code> thay vì trừ đi (dẫn tới đáp số sai <code>1.658 V</code> — vi phạm nguyên lý Le Chatelier khi pha loãng chất phản ứng <code>Ag⁺</code>!).</li>
                  </ul>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Khi pin phóng điện đến cạn kiệt hoàn toàn (đạt cân bằng hóa học, <code>E<sub>pin</sub> = 0 V</code>), thương số <code>Q</code> chạm hằng số cân bằng khổng lồ <code>K = 10<sup>2 × 1.560 / 0.0592</sup> ≈ 5.0 × 10⁵²</code>!</p>
      `,

      exam2: {
        title: "Định Luật Faraday & Độ Giảm Khối Lượng Dung Dịch Điện Phân Hỗn Hợp CuSO₄ + NaCl",
        exam: "Đề HSG Quốc Gia VChO & Chuyên THPT",
        twistSummary: "Phân tích trình tự phóng điện độc lập tại Catot và Anot theo tổng số mol electron ne = I·t/F khi cả hai điện cực đều bước sang giai đoạn điện phân nước!",
        answerUnit: "g",
        answerTolerance: {"value":24.4,"relTol":0.005,"absTol":0.08},
        answerPlaceholder: "Nhập độ giảm khối lượng dung dịch Δm (VD: 24.4)...",
        acceptedAnswers: ["24.4","24.40","24,4","24,40"],
        statementHtml: `
          <p>Tiến hành điện phân dung dịch <code>X</code> chứa đồng thời <code>0.20 mol CuSO₄</code> và <code>0.24 mol NaCl</code> bằng dòng điện một chiều có cường độ không đổi <code>I = 5.00 A</code> với điện cực trơ, có màng ngăn xốp và hiệu suất dòng điện đạt <code>100%</code>. Dừng điện phân tại thời điểm <code>t = 11580 giây</code>. Lấy hằng số Faraday <code>F = 96500 C/mol</code>; cho nguyên tử khối: <code>Cu = 64.0, Cl = 35.5, O = 16.0, H = 1.0</code> (bỏ qua sự bay hơi của nước và lượng khí hòa tan lại trong dung dịch).</p>
                    <p>Tính độ giảm khối lượng <code>Δm</code> của dung dịch sau <code>11580 giây</code> điện phân (theo đơn vị <code>g</code>).</p>
        `,
        hints: [
          "Tính tổng số mol electron đã truyền qua bình điện phân theo Định luật Faraday: <code>n<sub>e</sub> = (I × t) ÷ F = (5.00 × 11580) ÷ 96500</code>.",
          "Xét riêng <b>Catot (−)</b> với tổng quỹ <code>0.60 mol e</code>: <code>Cu²⁺</code> nhận trước (<code>0.20 mol Cu²⁺</code> mới chỉ hết <code>0.40 mol e</code>), phần <code>0.20 mol e</code> còn dư khử nước giải phóng khí <code>H₂</code>!",
          "Xét riêng <b>Anot (+)</b> với cùng tổng quỹ <code>0.60 mol e</code>: <code>Cl⁻</code> nhường trước (<code>0.24 mol Cl⁻</code> mới hết <code>0.24 mol e</code>), phần <code>0.36 mol e</code> còn dư oxi hóa nước giải phóng khí <code>O₂</code> (chú ý <code>4e</code> cho <code>1 O₂</code>!). Cộng khối lượng mọi kim loại bám cực và khí thoát ra!"
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Trong một bình điện phân mắc nối tiếp với nguồn điện một chiều cường độ không đổi <code>I = 5.00 A</code>, mạch ngoài đóng vai trò một "máy bơm electron" cưỡng bức: cứ mỗi mol electron bị hút ra khỏi các chất khử tại bề mặt Anot <code>(+)</code> thì có đúng bấy nhiêu mol electron được bơm vào các chất oxi hóa tại bề mặt Catot <code>(−)</code>. Sai lầm kinh điển nhất của học sinh THPT là cố viết các phương trình điện phân phân tử nối tiếp nhau — rất dễ rối loạn khi số mol ion ở hai cực cạn kiệt lệch pha thời gian với nhau (ở đây <code>Cl⁻</code> tại Anot hết ở mốc <code>0.24 mol e</code>, trong khi <code>Cu²⁺</code> tại Catot mãi tới mốc <code>0.40 mol e</code> mới hết!). Chìa khóa hóa lý triệt để nhất là lập <b>hai bảng sổ cái kế toán electron độc lập tại Catot và Anot</b> cùng có tổng định mức bằng <code>n<sub>e</sub> = I·t ÷ F</code>, sau đó cộng tổng khối lượng mọi pha rắn kết tủa bám lên điện cực và mọi chất khí bay thoát khỏi dung dịch!</p>
                    <ol>
                      <li><b>Mở khóa 1 (Định lượng tổng quỹ electron Faraday truyền qua bình điện phân):</b> Dùng định luật Faraday <code>n<sub>e</sub> = (I · t) ÷ F</code> để tìm chính xác tổng số mol electron trao đổi tại mỗi điện cực trong <code>11580 giây</code>.</li>
                      <li><b>Mở khóa 2 (Phân bổ độc lập quỹ electron theo trật tự ưu tiên phóng điện ở từng cực):</b> Tại Catot cho <code>Cu²⁺</code> nhận electron trước rồi mới đến <code>H₂O</code> tạo <code>H₂</code>; tại Anot cho <code>Cl⁻</code> nhường electron trước rồi mới đến <code>H₂O</code> tạo <code>O₂</code> (chú ý <code>4e</code> cho <code>1 O₂</code>!).</li>
                      <li><b>Mở khóa 3 (Kiểm toán bảo toàn khối lượng pha lỏng Δm và trung hòa điện tích dung dịch cuối):</b> Tổng hợp khối lượng <code>Cu↓, H₂↑, Cl₂↑, O₂↑</code> tách khỏi dung dịch và đối chiếu với đồ thị gãy khúc 3 giai đoạn.</li>
                    </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Đổi điện lượng chuẩn SI &amp; Tính tổng quỹ số mol electron Faraday):</b> Từ thông số bình điện phân có màng ngăn xốp và hiệu suất dòng <code>H = 100%</code>:</p>
                    <ul>
                      <li><b>Thành phần các ion ban đầu trong dung dịch <code>X</code>:</b> Từ <code>0.20 mol CuSO₄</code> và <code>0.24 mol NaCl</code> phân li hoàn toàn, dung dịch chứa <code>0.20 mol Cu²⁺</code>, <code>0.24 mol Na⁺</code>, <code>0.24 mol Cl⁻</code>, <code>0.20 mol SO₄²⁻</code> và dung môi <code>H₂O</code>.</li>
                      <li><b>Thông số dòng điện &amp; thời gian chuẩn SI:</b> Cường độ dòng một chiều <code>I = 5.00 A = 5.00 C/s</code>; thời gian điện phân <code>t = 11580 s</code>; hằng số Faraday đề cho <code>F = 96500 C/mol</code>.</li>
                      <li><b>Tổng điện lượng và số mol electron truyền qua mỗi điện cực:</b> <code>Q = I · t = 5.00 C/s × 11580 s = 57900 C</code> ⇒ <code>n<sub>e</sub> = Q ÷ F = 57900 ÷ 96500 = 0.600 mol</code>.</li>
                    </ul>
                    <p>✅ <b>Chốt Bước 1:</b> Trong <code>11580 giây</code>, cả Catot lẫn Anot đều trao đổi một tổng quỹ electron đúng bằng <code>n<sub>e</sub> = 0.600 mol</code>.</p>

                    <p><b>Bước 2 (Xác lập trật tự phóng điện điện hóa tại hai cực trơ &amp; Biểu thức độ giảm khối lượng Δm):</b> Xét quy luật nhiệt động học kết hợp quá thế điện cực trơ trong dung dịch nước:</p>
                    <ul>
                      <li><b>Tại Catot <code>(−)</code> (quá trình khử — nhận electron):</b> Trật tự tính oxi hóa là <code>Cu²⁺ &gt; H₂O (sinh H₂) ≫ Na⁺</code> (ion <code>Na⁺</code> không bao giờ bị điện phân trong dung dịch nước). Vậy <code>Cu²⁺</code> phóng điện hết trước, phần electron dư mới khử nước.</li>
                      <li><b>Tại Anot <code>(+)</code> (quá trình oxi hóa — nhường electron):</b> Ion có oxi bền <code>SO₄²⁻</code> không bị điện phân trong nước; do quá thế thoát khí <code>O₂</code> trên cực trơ lớn hơn <code>Cl₂</code> nên <code>Cl⁻</code> bị oxi hóa hết thành <code>Cl₂↑</code> trước, sau đó phần electron còn lại mới oxi hóa <code>H₂O</code> giải phóng <code>O₂↑</code>.</li>
                    </ul>
                    <p>Vì quá trình điện phân không thêm bất kỳ hóa chất ngoại lai nào vào bình, theo định luật bảo toàn khối lượng, độ giảm khối lượng của dung dịch bằng tổng khối lượng kim loại kết tủa bám lên catot cộng tổng khối lượng các khí bay ra khỏi pha lỏng:</p>
                    <div class="math-block"><code>Δm<sub>dd</sub></code> = <code>m(Cu↓) + m(H₂↑) + m(Cl₂↑) + m(O₂↑)</code></div>
                    <p>✅ <b>Chốt Bước 2:</b> Hai điện cực chia sẻ cùng quỹ <code>n<sub>e</sub> = 0.600 mol</code> nhưng đổi giai đoạn sang điện phân nước ở hai mốc khác nhau (<code>0.400 mol e</code> ở Catot và <code>0.240 mol e</code> ở Anot).</p>

                    <p><b>Bước 3 (Phân bổ tuần tự 0.600 mol electron ở từng điện cực &amp; Thay số tính Δm):</b></p>
                    <p><i>a) Sổ cái electron tại Catot <code>(−)</code> (tổng nhận <code>0.600 mol e</code>):</i></p>
                    <ul>
                      <li>Giai đoạn C1: <code>Cu²⁺ + 2e</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>Cu↓</code>. Toàn bộ <code>0.200 mol Cu²⁺</code> nhận tối đa <code>2 × 0.200 = 0.400 mol e &lt; 0.600 mol e</code> (vậy <code>Cu²⁺</code> điện phân hết sạch), tạo thành <code>0.200 mol Cu</code> kết tủa có khối lượng <code>m(Cu) = 0.200 × 64.0 = 12.80 g</code>.</li>
                      <li>Giai đoạn C2: <code>2H₂O + 2e</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>H₂↑ + 2OH⁻</code>. Nước nhận nốt lượng electron dư <code>0.600 − 0.400 = 0.200 mol e</code>, giải phóng <code>n(H₂) = 0.200 ÷ 2 = 0.100 mol</code> khí hiđro có khối lượng <code>m(H₂) = 0.100 × 2.0 = 0.20 g</code>.</li>
                    </ul>
                    <p><i>b) Sổ cái electron tại Anot <code>(+)</code> (tổng nhường <code>0.600 mol e</code>):</i></p>
                    <ul>
                      <li>Giai đoạn A1: <code>2Cl⁻</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>Cl₂↑ + 2e</code>. Toàn bộ <code>0.240 mol Cl⁻</code> nhường tối đa <code>0.240 mol e &lt; 0.600 mol e</code> (vậy <code>Cl⁻</code> điện phân hết sạch), giải phóng <code>n(Cl₂) = 0.240 ÷ 2 = 0.120 mol</code> khí clo có khối lượng <code>m(Cl₂) = 0.120 × 71.0 = 8.52 g</code>.</li>
                      <li>Giai đoạn A2: <code>2H₂O</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>O₂↑ + 4H⁺ + 4e</code>. Nước nhường nốt lượng electron còn thiếu <code>0.600 − 0.240 = 0.360 mol e</code>, giải phóng <code>n(O₂) = 0.360 ÷ 4 = 0.090 mol</code> khí oxy có khối lượng <code>m(O₂) = 0.090 × 32.0 = 2.88 g</code>.</li>
                    </ul>
                    <p>Cộng tất cả các chất rắn và khí đã tách khỏi dung dịch:</p>
                    <div class="math-block"><code>Δm<sub>dd</sub></code> = 12.80 g + 0.20 g + 8.52 g + 2.88 g = 24.40 g = <b>24.4 g</b></div>
                    <p>✅ <b>Chốt Bước 3:</b> Độ giảm khối lượng của dung dịch sau <code>11580 giây</code> điện phân bằng <code>Δm = 24.4 g</code>.</p>

                    <p><b>Bước 4 (Kiểm chứng bảo toàn điện tích &amp; Thành phần dung dịch sau điện phân &amp; Kết luận):</b></p>
                    <ul>
                      <li><b>Kiểm tra trung hòa điện của dung dịch cuối:</b> Khi khuếch tán cân bằng sau khi ngắt điện, lượng <code>0.360 mol H⁺</code> sinh ra ở Anot trung hòa hoàn toàn <code>0.200 mol OH⁻</code> sinh ra ở Catot (tạo lại <code>0.200 mol H₂O</code> nằm trong dung dịch), để lại <code>0.160 mol H⁺</code> tự do. Dung dịch cuối chứa <code>0.240 mol Na⁺</code>, <code>0.160 mol H⁺</code> (tổng điện tích dương <code>+0.400 mol</code>) và <code>0.200 mol SO₄²⁻</code> (tổng điện tích âm <code>−0.400 mol</code>) — bảo toàn điện tích khớp 100%!</li>
                      <li><b>Kiểm tra bảo toàn nguyên tố tổng thể:</b> So với tổng chất tan ban đầu (<code>0.20 × 160.0 + 0.24 × 58.5 = 46.04 g</code>), lượng chất tan cuối tương đương <code>0.12 mol Na₂SO₄ + 0.08 mol H₂SO₄ = 0.12 × 142.0 + 0.08 × 98.0 = 24.88 g</code> (giảm <code>21.16 g</code> chất tan); cộng với lượng nước bị tiêu hao ròng (<code>0.20 mol H₂O</code> ở Catot + <code>0.18 mol H₂O</code> ở Anot − <code>0.20 mol H₂O</code> tái tạo do <code>0.20 mol H⁺</code> trung hòa <code>0.20 mol OH⁻</code> = <code>0.18 mol H₂O = 3.24 g</code>) cho tổng độ giảm khối lượng <code>21.16 + 3.24 = 24.40 g</code> khớp tuyệt đối!</li>
                    </ul>
                    <p>Vậy độ giảm khối lượng dung dịch sau điện phân là <b><code>Δm = 24.4 g</code></b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Chia trục tiến trình điện phân n<sub>e</sub> ∈ [0; 0.60] thành 3 đoạn tuyến tính theo 2 điểm gãy khúc):</b> Trên đồ thị khối lượng giảm theo thời gian <code>Δm(t)</code>, hai mốc cạn kiệt ion là <code>n<sub>e1</sub> = 0.240 mol</code> (hết <code>Cl⁻</code> ở Anot) và <code>n<sub>e2</sub> = 0.400 mol</code> (hết <code>Cu²⁺</code> ở Catot) chia quá trình thành đúng 3 đoạn thẳng nối tiếp:</p>
                    <ul>
                      <li><b>Đoạn I (<code>0 → 0.240 mol e</code>, rộng <code>0.240 mol e</code>):</b> Điện phân tương đương <code>CuCl₂ ⟶ Cu↓ + Cl₂↑</code> (<code>2e</code> tách <code>135.0 g</code>).</li>
                      <li><b>Đoạn II (<code>0.240 → 0.400 mol e</code>, rộng <code>0.160 mol e</code>):</b> Điện phân <code>2CuSO₄ + 2H₂O ⟶ 2Cu↓ + O₂↑ + 2H₂SO₄</code> (<code>4e</code> tách <code>2×64 + 32 = 160.0 g</code>).</li>
                      <li><b>Đoạn III (<code>0.400 → 0.600 mol e</code>, rộng <code>0.200 mol e</code>):</b> Điện phân nước thuần túy <code>2H₂O ⟶ 2H₂↑ + O₂↑</code> (<code>2e</code> phân hủy <code>1 mol H₂O = 18.0 g</code>).</li>
                    </ul>

                    <p><b>Bước 2 (Cộng tích phân độ giảm khối lượng trên cả 3 đoạn đồ thị):</b></p>
                    <div class="math-block"><code>Δm</code> = (0.240 × <span class="m-frac"><span class="num">135.0</span><span class="den">2</span></span>) + (0.160 × <span class="m-frac"><span class="num">160.0</span><span class="den">4</span></span>) + (0.200 × <span class="m-frac"><span class="num">18.0</span><span class="den">2</span></span>)<br/>= 16.20 g + 6.40 g + 1.80 g = 24.40 g = <b>24.4 g</b></div>

                    <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Hai cách độc lập cho cùng kết quả <code>24.40 g</code>. <b>Cách 1</b> (tách độc lập sổ cái Catot / Anot) nhanh và ít nhầm nhất khi bài toán chỉ hỏi trạng thái tại 1 thời điểm cố định <code>t</code>; ngược lại, <b>Cách 2</b> (hệ số góc từng đoạn <code>67.5 → 40.0 → 9.0 g/mol e</code>) là chìa khóa vàng không thể thay thế để giải các bài toán <b>đồ thị điện phân ngược</b> đặc sản của đề thi HSG Quốc gia VChO (cho hình vẽ đường gấp khúc <code>Δm</code> theo <code>t</code> và yêu cầu giải ngược nồng độ từng muối ban đầu)!</p>
        `,
        finalAnswerHtml: "Độ giảm khối lượng của dung dịch là <code>Δm = 24.4 g</code>.",
        answerCalcHtml: "<code>n<sub>e</sub> = (5.00 × 11580) ÷ 96500 = 0.600 mol</code> ⇒ Catot: <code>0.20 mol Cu (12.80 g) + 0.10 mol H₂ (0.20 g)</code>; Anot: <code>0.12 mol Cl₂ (8.52 g) + 0.09 mol O₂ (2.88 g) ⇒ Δm = 24.40 g</code>.",
        answerVerifyHtml: "Kiểm chứng qua 3 đoạn hệ số góc đồ thị: <code>Δm₁(0→0.24e) = 16.20 g</code> + <code>Δm₂(0.24→0.40e) = 6.40 g</code> + <code>Δm₃(0.40→0.60e, điện phân 0.10 mol H₂O) = 1.80 g</code> = <code>24.40 g</code>; kiểm tra điện tích dung dịch cuối <code>0.24 Na⁺ + 0.16 H⁺ = 0.20 SO₄²⁻ × 2</code> cân bằng tuyệt đối.",
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Các bẫy sai lầm kinh điển trong bài toán Điện phân hỗn hợp VChO</div>
                    <ul>
                      <li><b>Bẫy 1 (Chia nhầm cho 2 thay vì cho 4 khi tính số mol khí O₂ ở Anot):</b> Quên rằng <code>2H₂O ⟶ O₂ + 4H⁺ + 4e</code> trao đổi <b>4 electron</b> cho 1 phân tử <code>O₂</code>, nhiều học sinh tính <code>n(O₂) = 0.360 ÷ 2 = 0.180 mol</code> (<code>5.76 g</code>), dẫn tới đáp số sai <code>27.28 g</code>!</li>
                      <li><b>Bẫy 2 (Bỏ sót giai đoạn điện phân nước ở Catot hoặc nghĩ điện phân tự dừng khi hết Cu²⁺):</b> Dừng tính toán tại <code>0.400 mol e</code> mà quên cộng <code>0.100 mol H₂ (0.20 g)</code> ở Catot (dẫn tới đáp số sai <code>24.20 g</code>) hoặc dừng cả hai cực ở <code>0.240 mol e</code> (ra sai <code>16.20 g</code>).</li>
                      <li><b>Bẫy 3 (Quên đổi thời gian về giây hoặc dùng sai hằng số Faraday):</b> Đề đã cho rõ <code>t = 11580 giây</code> và <code>F = 96500 C/mol</code> để ra số tròn <code>0.600 mol e</code>; nếu tự ý thay <code>F = 96485</code> rồi làm tròn ẩu ở bước giữa sẽ gây lệch chữ số cuối.</li>
                    </ul>
        `
      },

      exam3: {
        title: "Đo Tích Số Tan pKsp Của AgCl Bằng Pin Điện Hóa Nồng Độ Hai Điện Cực Bạc",
        exam: "IChO Preparatory & USNCO National",
        twistSummary: "Ứng dụng tinh tế của điện hóa phân tích: dùng hiệu điện thế giữa hai thanh Ag nhúng trong AgNO₃ và KCl bão hòa AgCl để đo nồng độ vết [Ag⁺] cỡ 10⁻⁹ M!",
        answerUnit: "",
        answerTolerance: {"value":9.77,"relTol":0.004,"absTol":0.03},
        answerPlaceholder: "Nhập giá trị pKsp của AgCl (VD: 9.77)...",
        acceptedAnswers: ["9.77","9,77"],
        statementHtml: `
          <p>Để xác định thực nghiệm tích số tan <code>K<sub>sp</sub></code> của bạc clorua (<code>AgCl</code>) ở <code>25 °C</code> (với hệ số Nernst <code>(R·T ÷ F)·ln 10 = 0.0592 V</code>), người ta lắp một <b>pin nồng độ</b> gồm hai điện cực bạc kim loại giống hệt nhau nối qua cầu muối <code>KNO₃</code>:</p>
                    <div class="math-block"><code>(−) Ag(r) | AgCl(r, bão hòa), KCl (0.100 M) || AgNO₃ (0.100 M) | Ag(r) (+)</code></div>
                    <p>Vôn kế số nội trở rất lớn đo được sức điện động của pin bằng <code>E<sub>pin</sub> = 0.460 V</code>. Coi các muối mạnh <code>KCl</code> và <code>AgNO₃</code> phân li hoàn toàn với hệ số hoạt độ bằng <code>1</code>.</p>
                    <p>Tính chỉ số tích số tan <code>pK<sub>sp</sub> = −log₁₀(K<sub>sp</sub>)</code> của <code>AgCl</code> ở <code>25 °C</code> (làm tròn đến 2 chữ số thập phân).</p>
        `,
        hints: [
          "Cả hai điện cực đều là cặp <code>Ag⁺/Ag</code> nên hiệu thế chuẩn của pin nồng độ bằng <code>E°<sub>pin</sub> = 0 V</code>, với <code>n = 1</code> electron: <code>E<sub>pin</sub> = 0.0592 · log₁₀([Ag⁺]<sub>(+)</sub> ÷ [Ag⁺]<sub>(−)</sub>)</code>.",
          "Ở cực dương, <code>[Ag⁺]<sub>(+)</sub> = 0.100 M</code>. Ở cực âm có kết tủa <code>AgCl</code> nằm cân bằng với <code>[Cl⁻] = 0.100 M</code>, nên <code>[Ag⁺]<sub>(−)</sub> = K<sub>sp</sub> ÷ 0.100 = 10 · K<sub>sp</sub></code>!",
          "Thế tỉ số <code>[Ag⁺]<sub>(+)</sub> ÷ [Ag⁺]<sub>(−)</sub> = 0.100 ÷ (10 · K<sub>sp</sub>) = 10⁻² ÷ K<sub>sp</sub></code> vào phương trình Nernst để giải trực tiếp ra <code>pK<sub>sp</sub> = −log₁₀ K<sub>sp</sub></code>!"
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Làm thế nào để đo được nồng độ ion bạc tự do siêu vi lượng cỡ một phần tỷ mol trên lít (<code>~10⁻⁹ M</code>) nằm cân bằng với kết tủa <code>AgCl</code> mà không một phép chuẩn độ thể tích hay cân phân tích trọng lượng nào chạm tới nổi? Câu trả lời của hóa lý phân tích là lắp một <b>pin nồng độ</b> (<i>concentration cell</i>): dùng hai thanh bạc kim loại giống hệt nhau nên thế chuẩn tự triệt tiêu hoàn toàn (<code>E°<sub>pin</sub> = 0 V</code>), biến vôn kế điện tử thành một "thước đo logarit nồng độ" siêu nhạy — cứ tỉ số <code>[Ag⁺]<sub>(+)</sub> ÷ [Ag⁺]<sub>(−)</sub></code> gấp <code>10</code> lần là vôn kế nhích thêm đúng <code>59.2 mV</code> ở <code>25 °C</code>! Điện áp đo được <code>0.460 V (460 mV)</code> tiết lộ ngay rằng nồng độ <code>[Ag⁺]</code> ở ngăn phải lớn gấp gần <code>60 triệu</code> lần ở ngăn trái nhờ lượng dư <code>Cl⁻ (0.100 M)</code> đã ép cân bằng kết tủa <code>AgCl</code> sát về bên trái. Sai lầm phổ biến nhất là nhìn thấy hai con số <code>0.100 M</code> ở hai ngăn giống nhau rồi vội vã gạch bỏ triệt tiêu chúng cho nhau!</p>
                    <ol>
                      <li><b>Mở khóa 1 (Thiết lập phương trình Nernst thuần túy cho pin nồng độ Ag⁺/Ag với E°<sub>pin</sub> = 0 và n = 1):</b> Viết <code>E<sub>pin</sub> = 0.0592 · log₁₀([Ag⁺]<sub>(+)</sub> ÷ [Ag⁺]<sub>(−)</sub>)</code> mà không cần biết giá trị cụ thể của <code>E°(Ag⁺/Ag)</code>.</li>
                      <li><b>Mở khóa 2 (Liên hệ nồng độ vết [Ag⁺]<sub>(−)</sub> tại cực âm với tích số tan Ksp):</b> Dùng điều kiện bão hòa <code>AgCl(r)</code> trong <code>KCl 0.100 M</code> để biểu diễn <code>[Ag⁺]<sub>(−)</sub> = K<sub>sp</sub> ÷ [Cl⁻]<sub>(−)</sub></code> và kiểm tra tính hợp lệ của xấp xỉ <code>[Cl⁻]<sub>(−)</sub> ≈ 0.100 M</code>.</li>
                      <li><b>Mở khóa 3 (Tách logarit của tích hai nồng độ 0.100 × 0.100 = 10⁻² để giải thẳng pKsp):</b> Biến đổi cẩn thận dấu của <code>−log₁₀ K<sub>sp</sub> = pK<sub>sp</sub></code> tránh nhầm <code>+2.00</code> thành <code>−2.00</code> hoặc <code>0</code>.</li>
                    </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Phân tích cấu trúc hai ngăn pin nồng độ &amp; Nồng độ ion chính):</b> Xét sơ đồ pin ở <code>T = 298.15 K (25 °C)</code>: <code>(−) Ag(r) | AgCl(r, bão hòa), KCl (0.100 M) || AgNO₃ (0.100 M) | Ag(r) (+)</code>:</p>
                    <ul>
                      <li><b>Ngăn phải — Catot <code>(+)</code>:</b> Muối mạnh <code>AgNO₃ 0.100 M</code> phân li hoàn toàn với hệ số hoạt độ bằng <code>1</code>, cung cấp nồng độ ion bạc tự do cao: <code>[Ag⁺]<sub>(+)</sub> = 0.100 M = 1.00 × 10⁻¹ M</code>.</li>
                      <li><b>Ngăn trái — Anot <code>(−)</code>:</b> Dung dịch chứa <code>KCl 0.100 M</code> phân li hoàn toàn cho <code>[Cl⁻]₀ = 0.100 M</code> và được làm bão hòa bởi kết tủa <code>AgCl(r)</code> nằm cân bằng dị thể <code>AgCl(r)</code> <span class="chem-arrow"><span class="cond">Ksp</span><span class="arr">⇌</span></span> <code>Ag⁺(dd) + Cl⁻(dd)</code>.</li>
                      <li><b>Thông số đo điện hóa:</b> Hai điện cực cùng làm bằng kim loại <code>Ag(r)</code> nguyên chất; sức điện động đo trên vôn kế nội trở rất lớn (dòng bằng 0, trạng thái thuận nghịch nhiệt động) là <code>E<sub>pin</sub> = 0.460 V</code> (<code>460 mV</code>, với <code>1 V = 1000 mV</code>); hệ số Nernst ở <code>25 °C</code> là <code>0.0592 V</code> (<code>59.2 mV</code>).</li>
                    </ul>
                    <p>✅ <b>Chốt Bước 1:</b> Đây là pin nồng độ thuận nghịch của cặp <code>Ag⁺/Ag</code> (<code>n = 1</code>, <code>E°<sub>pin</sub> = 0 V</code>) với <code>[Ag⁺]<sub>(+)</sub> = 0.100 M</code> và <code>E<sub>pin</sub> = 0.460 V</code>.</p>

                    <p><b>Bước 2 (Áp dụng phương trình Nernst &amp; Ghép biểu thức tích số tan K<sub>sp</sub> tại ngăn âm):</b> Phản ứng truyền chất ròng khi <code>1 mol</code> electron chạy từ cực âm sang cực dương là <code>Ag⁺<sub>(+)</sub></code> <span class="chem-arrow"><span class="cond">n = 1e</span><span class="arr">⟶</span></span> <code>Ag⁺<sub>(−)</sub></code> (bạc tan ra ở cực trái và kết tủa ở cực phải với lượng bằng nhau). Vì <code>E°(+) = E°(−) = E°(Ag⁺/Ag)</code> nên hiệu thế chuẩn bằng <code>0</code>, phương trình Nernst rút gọn thành:</p>
                    <div class="math-block"><code>E<sub>pin</sub></code> = 0 − <span class="m-frac"><span class="num">0.0592</span><span class="den">1</span></span> · log₁₀<span class="m-frac"><span class="num">[Ag⁺]<sub>(−)</sub></span><span class="den">[Ag⁺]<sub>(+)</sub></span></span> = 0.0592 · log₁₀<span class="m-frac"><span class="num">[Ag⁺]<sub>(+)</sub></span><span class="den">[Ag⁺]<sub>(−)</sub></span></span></div>
                    <p>Tại ngăn âm bão hòa <code>AgCl(r)</code>, tích số tan thỏa mãn <code>K<sub>sp</sub> = [Ag⁺]<sub>(−)</sub> · [Cl⁻]<sub>(−)</sub></code>. Do hiệu ứng ion chung của <code>0.100 M Cl⁻</code> ép độ tan của <code>AgCl</code> xuống cực nhỏ (<code>[Ag⁺]<sub>(−)</sub> ≪ 0.100 M</code>), nồng độ clorua lúc cân bằng bằng <code>[Cl⁻]<sub>(−)</sub> = 0.100 + [Ag⁺]<sub>(−)</sub> ≈ 0.100 M</code>. Rút <code>[Ag⁺]<sub>(−)</sub> = K<sub>sp</sub> ÷ [Cl⁻]<sub>(−)</sub></code> thế vào mẫu số của biểu thức Nernst:</p>
                    <div class="math-block"><code>E<sub>pin</sub></code> = 0.0592 · log₁₀<span class="m-frac"><span class="num">[Ag⁺]<sub>(+)</sub> · [Cl⁻]<sub>(−)</sub></span><span class="den">K<sub>sp</sub></span></span> = 0.0592 · [log₁₀(<code>[Ag⁺]<sub>(+)</sub> · [Cl⁻]<sub>(−)</sub></code>) − log₁₀ <code>K<sub>sp</sub></code>]</div>
                    <p>✅ <b>Chốt Bước 2:</b> Với định nghĩa <code>pK<sub>sp</sub> = −log₁₀ K<sub>sp</sub></code>, ta thu được hệ thức tuyến tính <code>E<sub>pin</sub> = 0.0592 · [pK<sub>sp</sub> + log₁₀([Ag⁺]<sub>(+)</sub> · [Cl⁻]<sub>(−)</sub>)]</code>.</p>

                    <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số giải tìm pK<sub>sp</sub>):</b> Tính tích hai nồng độ đã biết ở tử số logarit:</p>
                    <div class="math-block"><code>[Ag⁺]<sub>(+)</sub> · [Cl⁻]<sub>(−)</sub></code> = 0.100 × 0.100 = 0.0100 = 1.00 × 10⁻² &nbsp; ⇒ &nbsp; log₁₀(1.00 × 10⁻²) = −2.00</div>
                    <p>Thay <code>E<sub>pin</sub> = 0.460 V</code> và giá trị logarit <code>−2.00</code> vào phương trình để giải <code>pK<sub>sp</sub></code> từng bước:</p>
                    <div class="math-block">0.460 = 0.0592 · (<code>pK<sub>sp</sub></code> − 2.00) &nbsp; ⇔ &nbsp; <code>pK<sub>sp</sub></code> − 2.00 = <span class="m-frac"><span class="num">0.460</span><span class="den">0.0592</span></span> = 7.77027<br/>⇒ <code>pK<sub>sp</sub></code> = 7.77027 + 2.00 = 9.77027 ≈ <b>9.77</b></div>
                    <p>✅ <b>Chốt Bước 3:</b> Làm tròn đến 2 chữ số thập phân, chỉ số tích số tan của <code>AgCl</code> ở <code>25 °C</code> là <code>pK<sub>sp</sub> = 9.77</code>.</p>

                    <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm chứng xấp xỉ ion chung &amp; Kết luận):</b></p>
                    <ul>
                      <li><b>Kiểm tra độ chính xác của xấp xỉ <code>[Cl⁻]<sub>(−)</sub> ≈ 0.100 M</code>:</b> Từ <code>pK<sub>sp</sub> = 9.7703</code> suy ra <code>K<sub>sp</sub> = 10<sup>−9.7703</sup> = 1.697 × 10⁻¹⁰</code> ⇒ nồng độ bạc tự do ở ngăn âm là <code>[Ag⁺]<sub>(−)</sub> = 1.697 × 10⁻¹⁰ ÷ 0.100 = 1.697 × 10⁻⁹ M</code>. Sai số tương đối khi bỏ qua <code>1.7 × 10⁻⁹ M</code> cạnh <code>0.100 M</code> chỉ là <code>1.7 × 10⁻⁶ %</code> (nhỏ hơn một phần triệu phần trăm!).</li>
                      <li><b>Thử lại sức điện động &amp; Đối chiếu chuẩn IUPAC:</b> Thay ngược vào <code>E<sub>pin</sub> = 0.0592 × log₁₀(0.100 ÷ 1.697 × 10⁻⁹) = 0.0592 × 7.7703 = 0.4600 V</code> khớp 100%, và giá trị <code>K<sub>sp</sub> = 1.70 × 10⁻¹⁰</code> khớp sát với hằng số nhiệt động chuẩn quốc tế của <code>AgCl</code> ở <code>25 °C</code> (<code>1.77 × 10⁻¹⁰</code> khi hiệu chỉnh hệ số hoạt độ Debye–Hückel).</li>
                    </ul>
                    <p>Vậy chỉ số tích số tan của bạc clorua ở <code>25 °C</code> là <b><code>pK<sub>sp</sub> = 9.77</code></b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Tổ hợp trực tiếp hai bán phản ứng thành phản ứng kết tủa dị thể tổng cộng của toàn pin):</b> Xem ngăn trái là <b>điện cực loại hai bạc – bạc clorua</b> có bán phản ứng oxi hóa thực tế <code>Ag(r) + Cl⁻<sub>(−)</sub></code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>AgCl(r) + 1e</code>, và ngăn phải có bán phản ứng khử <code>Ag⁺<sub>(+)</sub> + 1e</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>Ag(r)</code>. Cộng hai vế triệt tiêu hoàn toàn kim loại <code>Ag(r)</code>, ta thu được phản ứng hóa học thực sự sinh công trong pin là phản ứng tạo kết tủa:</p>
                    <div class="math-block"><code>Ag⁺(0.100 M) + Cl⁻(0.100 M)</code> <span class="chem-arrow"><span class="cond">n = 1e</span><span class="arr">⟶</span></span> <code>AgCl(r)</code> &nbsp;&nbsp;&nbsp; với &nbsp; <code>K<sub>pư</sub></code> = <span class="m-frac"><span class="num">1</span><span class="den">K<sub>sp</sub></span></span> &nbsp; và &nbsp; <code>Q<sub>pư</sub></code> = <span class="m-frac"><span class="num">1</span><span class="den">[Ag⁺]<sub>(+)</sub> · [Cl⁻]<sub>(−)</sub></span></span> = 100</div>

                    <p><b>Bước 2 (Liên hệ năng lượng tự do Gibbs ΔG = ΔG° + RT ln Q<sub>pư</sub> với −nFE<sub>pin</sub>):</b> Chia hai vế của <code>−F·E<sub>pin</sub> = −R·T·ln K<sub>pư</sub> + R·T·ln Q<sub>pư</sub></code> cho <code>−F</code> tại <code>25 °C</code> (với <code>log₁₀ K<sub>pư</sub> = −log₁₀ K<sub>sp</sub> = pK<sub>sp</sub></code> và <code>log₁₀ Q<sub>pư</sub> = log₁₀(100) = 2.00</code>):</p>
                    <div class="math-block"><code>E<sub>pin</sub></code> = 0.0592 · (log₁₀ <code>K<sub>pư</sub></code> − log₁₀ <code>Q<sub>pư</sub></code>) = 0.0592 · (<code>pK<sub>sp</sub></code> − 2.00) = 0.460 V ⇒ <code>pK<sub>sp</sub></code> = 2.00 + <span class="m-frac"><span class="num">0.460</span><span class="den">0.0592</span></span> = <b>9.77</b></div>

                    <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cả hai cách đều hội tụ về đúng phương trình <code>0.0592(pK<sub>sp</sub> − 2.00) = 0.460</code>. <b>Cách 2</b> (nhìn thẳng vào phản ứng tổng cộng <code>Ag⁺ + Cl⁻ ⟶ AgCl↓</code> có <code>Q<sub>pư</sub> = 1 ÷ ([Ag⁺][Cl⁻])</code>) là tuyệt chiêu sư phạm của các đề thi IChO vì nó phơi bày bản chất nhiệt động học: cả <code>Ag⁺</code> ở ngăn phải lẫn <code>Cl⁻</code> ở ngăn trái đều nằm chung ở <b>vế chất tham gia</b> nên nồng độ của chúng bắt buộc phải <b>nhân với nhau</b> (<code>0.100 × 0.100 = 10⁻²</code>), xóa sổ 100% nguy cơ học sinh ngộ nhận triệt tiêu <code>0.100 ÷ 0.100 = 1</code>!</p>
        `,
        finalAnswerHtml: "Chỉ số tích số tan của <code>AgCl</code> ở <code>25 °C</code> là <code>pK<sub>sp</sub> = 9.77</code> (tức <code>K<sub>sp</sub> ≈ 1.70 × 10⁻¹⁰</code>).",
        answerCalcHtml: "<code>E<sub>pin</sub> = 0.0592 × log₁₀[(0.100 × 0.100) ÷ K<sub>sp</sub>] = 0.0592 × (pK<sub>sp</sub> − 2.00) = 0.460 V ⇒ pK<sub>sp</sub> = 2.00 + (0.460 ÷ 0.0592) = 9.7703 ≈ 9.77</code>.",
        answerVerifyHtml: "Từ <code>pK<sub>sp</sub> = 9.77 ⇒ K<sub>sp</sub> = 1.70 × 10⁻¹⁰ ⇒ [Ag⁺]<sub>(−)</sub> = 1.70 × 10⁻⁹ M</code>; kiểm tra hiệu điện thế <code>0.0592 × log₁₀(0.100 ÷ 1.70×10⁻⁹) = 0.460 V</code> khớp chính xác số đọc vôn kế và thỏa mãn hoàn toàn điều kiện <code>[Ag⁺]<sub>(−)</sub> ≪ 0.100 M</code>.",
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Các bẫy đại số logarit thường gặp nhất ở Bài 3 (Pin nồng độ đo K<sub>sp</sub>)</div>
                    <ul>
                      <li><b>Bẫy 1 (Triệt tiêu nhầm hai con số 0.100 M ở hai ngăn cho nhau):</b> Nhìn thấy cả <code>KCl</code> lẫn <code>AgNO₃</code> đều là <code>0.100 M</code> nên viết ẩu <code>E<sub>pin</sub> = 0.0592 · pK<sub>sp</sub></code>, dẫn tới đáp số sai <code>pK<sub>sp</sub> = 0.460 ÷ 0.0592 = 7.77</code> (lệch mất 2 bậc độ lớn, tức sai gấp 100 lần trị số <code>K<sub>sp</sub></code>!).</li>
                      <li><b>Bẫy 2 (Nhầm dấu −2.00 thành +2.00 khi khai triển log₁₀(10⁻² / K<sub>sp</sub>)):</b> Viết thành <code>pK<sub>sp</sub> + 2.00 = 7.77</code> rồi trừ đi 2, dẫn tới đáp số sai càng nặng hơn là <code>5.77</code>!</li>
                      <li><b>Bẫy 3 (Nhầm số electron trao đổi n = 2 vì thấy có hai thanh bạc Ag ở hai bên):</b> Trong phản ứng <code>Ag(trái) + Ag⁺(phải) ⟶ Ag⁺(trái) + Ag(phải)</code>, mỗi nguyên tử bạc tan ở cực trái chuyển đúng <b><code>n = 1</code> electron</b> sang cực phải để kết tủa 1 nguyên tử bạc, tuyệt đối không phải <code>n = 2</code>!</li>
                    </ul>
        `
      },

      exam4: {
        title: "Giản Đồ Latimer & Hằng Số Cân Bằng Tự Phân Hủy Của Ion Đồng(I) Trong Nước",
        exam: "Mendeleev IMChO & IChO Competition",
        twistSummary: "Nguyên tắc vàng của giản đồ thế khử Latimer: thế điện cực không có tính cộng tính trực tiếp mà phải bảo toàn năng lượng tự do Gibbs n₃E°₃ = n₁E°₁ − n₂E°₂!",
        answerUnit: "",
        answerTolerance: {"value":6.32,"relTol":0.006,"absTol":0.03},
        answerPlaceholder: "Nhập giá trị log₁₀ K (VD: 6.32)...",
        acceptedAnswers: ["6.32","6,32"],
        statementHtml: `
          <p>Trong dung dịch nước ở <code>25 °C</code> (hệ số Nernst <code>(R·T ÷ F)·ln 10 = 0.0592 V</code>), giản đồ thế khử chuẩn Latimer của nguyên tố đồng cho biết hai giá trị thực nghiệm: <code>E°(Cu²⁺/Cu) = +0.340 V</code> và <code>E°(Cu²⁺/Cu⁺) = +0.153 V</code>. Khi cho muối đồng(I) không tạo phức vào nước, ion <code>Cu⁺(dd)</code> tự oxi hóa – khử (tự phân hủy) theo cân bằng:</p>
                    <div class="math-block"><code>2Cu⁺(dd)</code> <span class="chem-arrow"><span class="arr">⇌</span></span> <code>Cu²⁺(dd) + Cu(r)</code></div>
                    <p>Tính giá trị <code>log₁₀ K</code> của hằng số cân bằng nhiệt động <code>K</code> của phản ứng tự phân hủy trên ở <code>25 °C</code> (làm tròn đến 2 chữ số thập phân).</p>
        `,
        hints: [
          "Trước hết phải tìm thế khử chuẩn chưa biết <code>E°(Cu⁺/Cu)</code> từ chu trình 2 bước: <code>Cu²⁺ (+1e) → Cu⁺ (+1e) → Cu</code> bằng tổng quá trình <code>Cu²⁺ (+2e) → Cu</code>.",
          "Áp dụng định luật bảo toàn năng lượng Gibbs (<code>ΔG° = −nFE°</code>): <code>1 · E°(Cu²⁺/Cu⁺) + 1 · E°(Cu⁺/Cu) = 2 · E°(Cu²⁺/Cu)</code> ⇒ Tính <code>E°(Cu⁺/Cu)</code>!",
          "Với phản ứng <code>2Cu⁺ ⇌ Cu²⁺ + Cu</code>, tách thành 2 bán phản ứng <code>Cu⁺ + 1e → Cu</code> (khử) và <code>Cu⁺ → Cu²⁺ + 1e</code> (oxi hóa) với số electron trao đổi <code>n<sub>pư</sub> = 1</code>! Tính <code>log₁₀ K = n<sub>pư</sub> · [E°(Cu⁺/Cu) − E°(Cu²⁺/Cu⁺)] ÷ 0.0592</code>."
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Giản đồ Latimer tóm tắt toàn bộ hóa học oxi hóa – khử của một nguyên tố trên một tia số theo chiều giảm dần số oxi hóa: <code>Cu²⁺ (+0.153 V) → Cu⁺ (E°ₓ) → Cu⁰</code>, kèm cầu nối tổng <code>Cu²⁺ (+0.340 V) → Cu⁰</code>. Vì thế điện cực chuẩn <code>E°</code> là tỉ số giữa biến thiên năng lượng tự do Gibbs và điện lượng truyền qua (<code>E° = −ΔG° ÷ (nF)</code> — một đại lượng cường độ giống như nhiệt độ hay mật độ!), bạn <b>không bao giờ được cộng trừ trực tiếp hai thế <code>E°</code> của các bước nối tiếp</b>! Đại lượng có tính cộng tính theo định luật Hess là <b>năng lượng tự do Gibbs <code>ΔG° = −nFE°</code></b> (hay tích số "điện lượng × thế" <code>n · E°</code>). Ngay khi tìm ra <code>E°(Cu⁺/Cu) = +0.527 V</code> lớn hơn hẳn <code>E°(Cu²⁺/Cu⁺) = +0.153 V</code> (trên giản đồ Latimer, thế bên phải lớn hơn thế bên trái!), ta nhận diện ngay ion <code>Cu⁺</code> là trạng thái trung gian không bền nhiệt động: một ion <code>Cu⁺</code> sẵn sàng cướp electron của chính một ion <code>Cu⁺</code> bên cạnh để tự phân hủy (<i>disproportionation</i>) thành <code>Cu²⁺</code> và <code>Cu</code> kim loại!</p>
                    <ol>
                      <li><b>Mở khóa 1 (Áp dụng định luật bảo toàn năng lượng Gibbs n₃E°₃ = n₁E°₁ + n₂E°₂ tìm thế khử ẩn):</b> Tính <code>E°(Cu⁺/Cu)</code> từ chu trình khép kín 2 electron <code>Cu²⁺ → Cu⁺ → Cu</code>.</li>
                      <li><b>Mở khóa 2 (Tách phản ứng tự phân hủy 2Cu⁺ ⇌ Cu²⁺ + Cu thành hai bán phản ứng 1 electron):</b> Xác định chính xác số electron thực sự chuyển giao giữa chất khử <code>Cu⁺</code> và chất oxi hóa <code>Cu⁺</code> là <code>n<sub>pư</sub> = 1</code> (chứ không phải <code>2</code>!).</li>
                      <li><b>Mở khóa 3 (Chuyển đổi hiệu thế chuẩn ΔE°<sub>pư</sub> sang hằng số cân bằng nhiệt động log₁₀ K):</b> Dùng hệ thức <code>ΔG°<sub>pư</sub> = −n<sub>pư</sub>FE°<sub>pư</sub> = −RT ln K</code> và kiểm chứng độc lập bằng phép tổ hợp <code>ΔG°</code> trực tiếp không qua thế trung gian.</li>
                    </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Vẽ cấu trúc giản đồ Latimer của Đồng &amp; Nguyên lý cộng tính ΔG°):</b> Từ dữ liệu thực nghiệm trong dung dịch nước ở <code>T = 298.15 K (25 °C)</code> với hệ số Nernst <code>(R·T ÷ F)·ln 10 = 0.0592 V</code> (tức <code>59.2 mV</code>, quy đổi chuẩn <code>1 V = 1000 mV</code>):</p>
                    <ul>
                      <li><b>Bán phản ứng tổng (cầu 2 electron):</b> <code>Cu²⁺(dd) + 2e</code> <span class="chem-arrow"><span class="arr">⇌</span></span> <code>Cu(r)</code> có <code>n<sub>tổng</sub> = 2</code>, <code>E°<sub>tổng</sub> = E°(Cu²⁺/Cu) = +0.340 V</code> ⇒ <code>ΔG°<sub>tổng</sub> = −2 · F · (+0.340)</code>.</li>
                      <li><b>Bán phản ứng chặng 1 (1 electron):</b> <code>Cu²⁺(dd) + 1e</code> <span class="chem-arrow"><span class="arr">⇌</span></span> <code>Cu⁺(dd)</code> có <code>n₁ = 1</code>, <code>E°₁ = E°(Cu²⁺/Cu⁺) = +0.153 V</code> ⇒ <code>ΔG°₁ = −1 · F · (+0.153)</code>.</li>
                      <li><b>Bán phản ứng chặng 2 (1 electron, ẩn số):</b> <code>Cu⁺(dd) + 1e</code> <span class="chem-arrow"><span class="arr">⇌</span></span> <code>Cu(r)</code> có <code>n₂ = 1</code>, <code>E°₂ = E°(Cu⁺/Cu)</code> ⇒ <code>ΔG°₂ = −1 · F · E°₂</code>.</li>
                    </ul>
                    <p>✅ <b>Chốt Bước 1:</b> Chu trình khép kín <code>Cu²⁺ (+1e) → Cu⁺ (+1e) → Cu</code> tuân theo định luật Hess cho năng lượng tự do Gibbs: <code>ΔG°<sub>tổng</sub> = ΔG°₁ + ΔG°₂</code>.</p>

                    <p><b>Bước 2 (Áp dụng quy tắc Luther tìm E°(Cu⁺/Cu) &amp; Thiết lập phương trình log₁₀ K cho cân bằng tự phân hủy):</b> Chia hai vế của <code>ΔG°<sub>tổng</sub> = ΔG°₁ + ΔG°₂</code> cho <code>−F</code>, ta có quy tắc cộng tích điện lượng – thế trên giản đồ Latimer:</p>
                    <div class="math-block"><code>n<sub>tổng</sub> · E°(Cu²⁺/Cu) = n₁ · E°(Cu²⁺/Cu⁺) + n₂ · E°(Cu⁺/Cu)</code></div>
                    <p>Tiếp theo, xét cân bằng tự oxi hóa – khử <code>2Cu⁺(dd)</code> <span class="chem-arrow"><span class="cond">K</span><span class="arr">⇌</span></span> <code>Cu²⁺(dd) + Cu(r)</code>. Phản ứng này là tổng của đúng hai bán phản ứng sơ cấp trao đổi <b><code>n<sub>pư</sub> = 1</code> electron</b>:</p>
                    <ul>
                      <li>Bán phản ứng khử (Catot giả định): <code>Cu⁺(dd) + 1e</code> <span class="chem-arrow"><span class="arr">⇌</span></span> <code>Cu(r)</code> với thế chuẩn <code>E°(+) = E°(Cu⁺/Cu)</code>.</li>
                      <li>Bán phản ứng oxi hóa (Anot giả định): <code>Cu⁺(dd)</code> <span class="chem-arrow"><span class="arr">⇌</span></span> <code>Cu²⁺(dd) + 1e</code> với thế khử chuẩn của cặp liên hợp <code>E°(−) = E°(Cu²⁺/Cu⁺)</code>.</li>
                    </ul>
                    <p>Từ <code>ΔG°<sub>pư</sub> = −n<sub>pư</sub> · F · E°<sub>pư</sub> = −R · T · ln K = −(F × 0.0592) · log₁₀ K</code>, rút ra biểu thức chữ tường minh:</p>
                    <div class="math-block"><code>log₁₀ K</code> = <span class="m-frac"><span class="num">n<sub>pư</sub> · [E°(Cu⁺/Cu) − E°(Cu²⁺/Cu⁺)]</span><span class="den">0.0592</span></span> &nbsp;&nbsp; (với <code>n<sub>pư</sub> = 1</code>)</div>
                    <p>✅ <b>Chốt Bước 2:</b> Phản ứng <code>2Cu⁺ ⇌ Cu²⁺ + Cu</code> có 1 ion <code>Cu⁺</code> truyền đúng <code>1</code> electron cho 1 ion <code>Cu⁺</code> còn lại nên <code>n<sub>pư</sub> = 1</code>.</p>

                    <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Giải tìm <code>E°(Cu⁺/Cu)</code> từ phương trình Latimer:</p>
                    <div class="math-block">2 × (+0.340 V) = 1 × (+0.153 V) + 1 × <code>E°(Cu⁺/Cu)</code><br/>⇒ <code>E°(Cu⁺/Cu)</code> = +0.680 V − 0.153 V = +0.527 V</div>
                    <p>Tính sức điện động chuẩn của phản ứng tự phân hủy <code>E°<sub>pư</sub></code> và thay vào biểu thức của <code>log₁₀ K</code>:</p>
                    <div class="math-block"><code>E°<sub>pư</sub></code> = (+0.527 V) − (+0.153 V) = +0.374 V<br/>⇒ <code>log₁₀ K</code> = <span class="m-frac"><span class="num">1 × 0.374 V</span><span class="den">0.0592 V</span></span> = 6.31757 ≈ <b>6.32</b></div>
                    <p>✅ <b>Chốt Bước 3:</b> Làm tròn đến 2 chữ số thập phân, giá trị logarit thập phân của hằng số cân bằng đạt <code>log₁₀ K = 6.32</code>.</p>

                    <p><b>Bước 4 (Kiểm chứng tiêu chuẩn bất ổn định Latimer / Frost &amp; Ý nghĩa hóa học thực nghiệm):</b></p>
                    <ul>
                      <li><b>Kiểm tra quy tắc Latimer:</b> Trên tia <code>Cu²⁺ (+0.153 V) → Cu⁺ (+0.527 V) → Cu⁰</code>, thế khử bên phải (<code>+0.527 V</code>) lớn hơn hẳn thế khử bên trái (<code>+0.153 V</code>), dẫn tới <code>E°<sub>pư</sub> = +0.374 V &gt; 0</code> và <code>K = [Cu²⁺] ÷ [Cu⁺]² = 10<sup>6.3176</sup> ≈ 2.08 × 10⁶ ≫ 1</code>!</li>
                      <li><b>Ý nghĩa thực nghiệm:</b> Nếu hòa tan muối <code>Cu₂SO₄</code> khan vào nước để tạo dung dịch có tổng đồng <code>1.0 M</code>, ở cân bằng nồng độ <code>[Cu⁺]</code> còn sót lại chỉ là <code>√(0.50 ÷ 2.08×10⁶) ≈ 4.9 × 10⁻⁴ M</code> (hơn <code>99.9%</code> biến ngay thành dung dịch xanh lam <code>CuSO₄</code> và bột <code>Cu</code> đỏ lắng xuống đáy!).</li>
                    </ul>
                    <p>Vậy giá trị cần tìm của hằng số cân bằng tự phân hủy là <b><code>log₁₀ K = 6.32</code></b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Tổ hợp đại số trực tiếp hai phương trình đề bài mà KHÔNG cần tìm thế trung gian E°(Cu⁺/Cu)):</b> Viết hai bán phản ứng đề bài đã cho kèm theo biến thiên năng lượng tự do Gibbs chuẩn <code>ΔG° = −nFE°</code> của chúng:</p>
                    <ul>
                      <li>Phương trình (A): <code>Cu²⁺(dd) + 2e</code> <span class="chem-arrow"><span class="arr">⇌</span></span> <code>Cu(r)</code> có <code>ΔG°<sub>A</sub> = −2 · F · (+0.340) = −0.680 · F</code>.</li>
                      <li>Phương trình (B): <code>Cu²⁺(dd) + 1e</code> <span class="chem-arrow"><span class="arr">⇌</span></span> <code>Cu⁺(dd)</code> có <code>ΔG°<sub>B</sub> = −1 · F · (+0.153) = −0.153 · F</code>.</li>
                    </ul>

                    <p><b>Bước 2 (Lấy tổ hợp tuyến tính (A) − 2×(B) để khử trực tiếp electron và rút thẳng log₁₀ K):</b> Khi lấy <code>(A) − 2×(B)</code>, toàn bộ <code>2e</code> ở hai vế tự triệt tiêu hoàn toàn, biến thành phương trình đích <code>2Cu⁺(dd)</code> <span class="chem-arrow"><span class="arr">⇌</span></span> <code>Cu²⁺(dd) + Cu(r)</code>:</p>
                    <div class="math-block"><code>ΔG°<sub>pư</sub> = ΔG°<sub>A</sub> − 2 · ΔG°<sub>B</sub></code> = −0.680 · <code>F</code> − 2 × (−0.153 · <code>F</code>) = −0.374 · <code>F</code><br/>Mà <code>ΔG°<sub>pư</sub> = −(F × 0.0592) · log₁₀ K</code> &nbsp; ⇒ &nbsp; <code>log₁₀ K</code> = <span class="m-frac"><span class="num">0.374</span><span class="den">0.0592</span></span> = 6.3176 ≈ <b>6.32</b></div>

                    <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Hai cách đều cho tích số bất biến <code>−ΔG°<sub>pư</sub> ÷ F = +0.374 V</code> và kết quả <code>6.32</code>. Tuy nhiên, trong các đề thi Mendeleev IMChO và IChO có phản ứng tự phân hủy hệ số bất đối xứng phức tạp (ví dụ <code>3ClO⁻ ⇌ ClO₃⁻ + 2Cl⁻</code> hay <code>3MnO₄²⁻ + 4H⁺ ⇌ 2MnO₄⁻ + MnO₂ + 2H₂O</code>), thí sinh dùng Cách 1 rất dễ lúng túng không biết chọn <code>n<sub>pư</sub> = 2</code>, <code>3</code> hay <code>4</code>; trái lại, <b>Cách 2</b> (tổ hợp tuyến tính trực tiếp các <code>ΔG° = −nFE°</code> sao cho electron triệt tiêu vừa khít!) hoàn toàn miễn nhiễm với bẫy chọn <code>n<sub>pư</sub></code> và ngắn gọn chỉ trong 2 dòng!</p>
        `,
        finalAnswerHtml: "<code>log₁₀ K = 6.32</code> (hằng số cân bằng <code>K ≈ 2.08 × 10⁶</code>).",
        answerCalcHtml: "<code>E°(Cu⁺/Cu) = 2 × 0.340 − 0.153 = +0.527 V ⇒ ΔE°<sub>pư</sub> = 0.527 − 0.153 = +0.374 V</code> (với <code>n<sub>pư</sub> = 1</code>) <code>⇒ log₁₀ K = 0.374 ÷ 0.0592 = 6.3176 ≈ 6.32</code>.",
        answerVerifyHtml: "Kiểm chứng độc lập qua tổ hợp tuyến tính Gibbs: <code>ΔG°<sub>pư</sub> = ΔG°(Cu²⁺→Cu) − 2·ΔG°(Cu²⁺→Cu⁺) = −2F(0.340 − 0.153) = −0.374F ⇒ log₁₀ K = 0.374 ÷ 0.0592 = 6.32</code> (khử hoàn toàn trung gian và xác nhận 100% <code>n<sub>pư</sub> = 1</code>!).",
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Hai bẫy chết người kinh điển của Giản đồ Latimer trong đề IChO &amp; VChO</div>
                    <ul>
                      <li><b>Bẫy 1 (Trừ trực tiếp hai thế chuẩn mà quên nhân hệ số electron n = 2):</b> Tính sai <code>E°(Cu⁺/Cu) = 0.340 − 0.153 = +0.187 V</code>, dẫn tới <code>ΔE°<sub>pư</sub> = 0.187 − 0.153 = 0.034 V</code> và ra đáp số sai thảm hại <code>log₁₀ K = 0.57</code>!</li>
                      <li><b>Bẫy 2 (Thay nhầm n<sub>pư</sub> = 2 vì nhìn thấy hệ số 2 đứng trước 2Cu⁺ ở vế trái):</b> Tính đúng <code>ΔE°<sub>pư</sub> = +0.374 V</code> nhưng nhân nhầm với <code>n = 2</code>: <code>(2 × 0.374) ÷ 0.0592</code>, dẫn tới đáp số sai gấp đôi <code>log₁₀ K = 12.64</code>! Nhớ rằng trong <code>2Cu⁺ → Cu²⁺ + Cu</code>, hai ion <code>Cu⁺</code> đóng hai vai khác nhau (1 ion khử + 1 ion oxi hóa) chỉ trao đổi đúng <code>1</code> electron!</li>
                      <li><b>Bẫy 3 (Lấy ngược dấu E°<sub>trái</sub> − E°<sub>phải</sub>):</b> Lấy <code>0.153 − 0.527 = −0.374 V</code> dẫn tới <code>log₁₀ K = −6.32</code> (tưởng nhầm <code>Cu⁺</code> bền trong nước!).</li>
                    </ul>
        `
      }
    },

    /* ======================================================================
       404: TÍCH SỐ TAN Ksp, KẾT TỦA PHÂN ĐOẠN & CÂN BẰNG TẠO PHỨC
       ====================================================================== */
    {
      id: 404,
      grade: 4,
      domain: "analyt",
      curriculumRank: 4,
      traditions: ["vn","ru_eu","intl"],
      topic: "Chuyên đề 04: Tích Số Tan Ksp, Kết Tủa Phân Đoạn, Ảnh Hưởng Của pH & Cân Bằng Tạo Phức Cạnh Tranh",
      shortTitle: "Tích Số Tan Ksp, Kết Tủa Phân Đoạn & Cân Bằng Tạo Phức",
      title: "Kết Tủa Phân Đoạn Cl⁻ Và Chỉ Thị CrO₄²⁻ Trong Phép Chuẩn Độ Bạc Phương Pháp Mohr",
      exam: "HSG Quốc Gia VChO & USNCO National",
      stars: 5,
      vizId: "chem_404_ksp",
      vizTitle: "Giản Đồ Logarit Kết Tủa Phân Đoạn & Cửa Sổ pH / Tạo Phức Hòa Tan Kết Tủa",
      vizGuideHtml: "Kéo thanh trượt lượng thuốc thử <code>Ag⁺</code> (hoặc <code>pH</code>) để quan sát thời điểm chạm ngưỡng <code>Ksp₁</code>, đoạn sụt giảm nồng độ ion thứ nhất và khoảnh khắc chỉ thị đỏ gạch <code>Ag₂CrO₄</code> xuất hiện.",
      answerUnit: "μM",
      answerTolerance: {"value":18,"relTol":0.006,"absTol":0.2},
      answerPlaceholder: "Nhập nồng độ [Cl⁻] còn lại theo μM (VD: 18.0)...",
      acceptedAnswers: ["18","18.0","18,0"],
      statementHtml: `
        <p>Trong phương pháp <b>chuẩn độ kết tủa Mohr</b> xác định ion clorua, bình nón ở <code>25 °C</code> chứa dung dịch gồm <code>NaCl 0.100 M</code> và chất chỉ thị kali cromat <code>K₂CrO₄ 0.0100 M</code>. Nhỏ rất chậm dung dịch <code>AgNO₃</code> đặc (bỏ qua sự biến đổi thể tích dung dịch trong bình) và khuấy đều. Cho tích số tan ở <code>25 °C</code>: <code>K<sub>sp</sub>(AgCl) = 1.80 × 10⁻¹⁰</code> (kết tủa trắng) và <code>K<sub>sp</sub>(Ag₂CrO₄) = 1.00 × 10⁻¹²</code> (kết tủa đỏ gạch).</p>
                <p>Tính nồng độ ion <code>Cl⁻</code> còn sót lại trong dung dịch ngay tại khoảnh khắc kết tủa đỏ gạch <code>Ag₂CrO₄</code> vừa bắt đầu xuất hiện (theo đơn vị <code>μM</code>, với <code>1 μM = 10⁻⁶ mol/L</code>).</p>
      `,
      hints: [
        "Đừng nhìn <code>1.00 × 10⁻¹² &lt; 1.80 × 10⁻¹⁰</code> mà tưởng <code>Ag₂CrO₄</code> kết tủa trước! Hãy tính ngưỡng nồng độ <code>[Ag⁺]</code> cần thiết để từng muối bắt đầu kết tủa vì hai muối có <b>tỉ lệ hợp thức khác nhau</b> (<code>1:1</code> so với <code>2:1</code>)!",
        "Để <code>AgCl</code> bắt đầu kết tủa cần <code>[Ag⁺]₁ = K<sub>sp</sub>(AgCl) ÷ 0.100 = 1.80 × 10⁻⁹ M</code>. Để <code>Ag₂CrO₄</code> bắt đầu kết tủa cần <code>[Ag⁺]₂ = √[K<sub>sp</sub>(Ag₂CrO₄) ÷ [CrO₄²⁻]]</code> (nhớ lấy căn bậc hai vì có <code>[Ag⁺]²</code>!).",
        "Tại thời điểm <code>[Ag⁺]</code> vừa chạm ngưỡng <code>[Ag⁺]₂</code>, hai kết tủa cùng nằm cân bằng với dung dịch nên <code>[Cl⁻] = K<sub>sp</sub>(AgCl) ÷ [Ag⁺]₂</code>. Đổi ra <code>μM</code> (nhân <code>10⁶</code>)."
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Khi nhìn thấy hai hằng số tích số tan <code>K<sub>sp</sub>(AgCl) = 1.80 × 10⁻¹⁰</code> và <code>K<sub>sp</sub>(Ag₂CrO₄) = 1.00 × 10⁻¹²</code>, phản xạ cảm tính đầu tiên của rất nhiều học sinh là kết luận <i>"<code>10⁻¹² &lt; 1.8 × 10⁻¹⁰</code> nên kết tủa đỏ gạch <code>Ag₂CrO₄</code> phải xuất hiện trước!"</i> — và thế là sập ngay cái bẫy nổi tiếng nhất của Hóa học phân tích! Về mặt vật lý – toán học, <code>K<sub>sp</sub>(AgCl) = [Ag⁺][Cl⁻]</code> mang thứ nguyên <b><code>M²</code></b> (muối tỉ lệ <code>1 : 1</code>), còn <code>K<sub>sp</sub>(Ag₂CrO₄) = [Ag⁺]²[CrO₄²⁻]</code> mang thứ nguyên <b><code>M³</code></b> (muối tỉ lệ <code>2 : 1</code>); hai đại lượng khác thứ nguyên giống như "diện tích mét vuông" và "thể tích mét khối" nên <b>tuyệt đối không được so sánh trực tiếp trị số với nhau</b>! Thước đo chung duy nhất quyết định ai kết tủa trước là <b>ngưỡng nồng độ thuốc thử <code>[Ag⁺]</code> cần thiết để chạm bão hòa</b>: nhờ phép khai căn bậc hai trong <code>√(10⁻¹² ÷ 0.01) = 10⁻⁵ M</code>, <code>Ag₂CrO₄</code> đòi hỏi nồng độ <code>[Ag⁺]</code> cao gấp hơn <code>5500 lần</code> so với ngưỡng của <code>AgCl</code> (<code>1.8 × 10⁻⁹ M</code>). Chính độ trễ tuyệt đẹp này biến <code>K₂CrO₄</code> thành chất chỉ thị điểm cuối hoàn hảo cho phép chuẩn độ bạc <b>phương pháp Mohr</b>!</p>
                  <ol>
                    <li><b>Mở khóa 1 (Tính riêng ngưỡng nồng độ [Ag⁺] bắt đầu xuất hiện kết tủa cho từng anion):</b> Dùng đúng số mũ hợp thức (bậc 1 cho <code>AgCl</code>, căn bậc hai cho <code>Ag₂CrO₄</code>) để chứng minh chặt chẽ <code>AgCl</code> kết tủa trước từ rất sớm.</li>
                    <li><b>Mở khóa 2 (Áp dụng điều kiện đồng cân bằng dị thể tại điểm bắt đầu xuất hiện chỉ thị đỏ gạch):</b> Ngay khoảnh khắc hạt <code>Ag₂CrO₄</code> đầu tiên vừa hình thành, nồng độ <code>[Ag⁺]</code> trong toàn bình bị khóa tại ngưỡng <code>[Ag⁺]₂</code> trong khi kết tủa <code>AgCl(r)</code> vẫn đang nằm cân bằng bão hòa.</li>
                    <li><b>Mở khóa 3 (Giải tìm [Cl⁻] còn sót lại theo M, đổi sang μM và đánh giá sai số chuẩn độ):</b> Thay <code>[Ag⁺]₂</code> vào <code>K<sub>sp</sub>(AgCl)</code>, nhân <code>10⁶</code> để ra <code>μM</code> và kiểm chứng bằng hằng số cân bằng trao đổi hai kết tủa.</li>
                  </ol>
      `,
      solutions: [
        {
          tab: "Cách 1: So sánh ngưỡng [Ag⁺] ★",
          title: "Chứng minh trình tự kết tủa phân đoạn và giải điều kiện đồng bão hòa tại điểm cuối",
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra thứ nguyên K<sub>sp</sub> &amp; Quy đổi đơn vị mục tiêu):</b> Trong bình nón chuẩn độ Mohr ở <code>25 °C</code> (bỏ qua sự biến thiên thể tích khi nhỏ dung dịch <code>AgNO₃</code> đặc):</p>
                      <ul>
                        <li><b>Chất cần xác định (clorua):</b> Nồng độ ban đầu <code>[Cl⁻]₀ = 0.100 M</code>; tạo kết tủa trắng <code>AgCl(r)</code> <span class="chem-arrow"><span class="arr">⇌</span></span> <code>Ag⁺ + Cl⁻</code> (tỉ lệ <code>1 : 1</code>) có <code>K<sub>sp1</sub> = K<sub>sp</sub>(AgCl) = 1.80 × 10⁻¹⁰</code> (thứ nguyên <code>M²</code>).</li>
                        <li><b>Chất chỉ thị điểm cuối (cromat):</b> Nồng độ ban đầu <code>[CrO₄²⁻]₀ = 0.0100 M</code>; tạo kết tủa đỏ gạch <code>Ag₂CrO₄(r)</code> <span class="chem-arrow"><span class="arr">⇌</span></span> <code>2Ag⁺ + CrO₄²⁻</code> (tỉ lệ <code>2 : 1</code>) có <code>K<sub>sp2</sub> = K<sub>sp</sub>(Ag₂CrO₄) = 1.00 × 10⁻¹²</code> (thứ nguyên <code>M³</code>).</li>
                        <li><b>Quy đổi đơn vị nồng độ vi lượng:</b> <code>1 μM = 10⁻⁶ mol/L = 10⁻⁶ M</code> (tức <code>1 M = 10⁶ μM</code>).</li>
                      </ul>
                      <p>✅ <b>Chốt Bước 1:</b> Hai muối <code>AgCl</code> (<code>1:1</code>) và <code>Ag₂CrO₄</code> (<code>2:1</code>) khác bậc hợp thức nên phải quy toàn bộ về cùng một trục so sánh duy nhất là nồng độ ion bạc tự do <code>[Ag⁺]</code>.</p>

                      <p><b>Bước 2 (Thiết lập ngưỡng nồng độ [Ag⁺] khởi phát kết tủa &amp; Phương trình đồng bão hòa):</b> Một kết tủa bắt đầu tách pha rắn ngay khi tích số ion trong dung dịch vừa chạm tới hằng số tích số tan (<code>Q<sub>sp</sub> = K<sub>sp</sub></code>):</p>
                      <div class="math-block">• Ngưỡng tạo <code>AgCl↓</code>: &nbsp; <code>[Ag⁺]₁</code> = <span class="m-frac"><span class="num">K<sub>sp</sub>(AgCl)</span><span class="den">[Cl⁻]₀</span></span>; &nbsp;&nbsp;&nbsp;&nbsp; • Ngưỡng tạo <code>Ag₂CrO₄↓</code>: &nbsp; <code>[Ag⁺]₂</code> = √<span class="m-frac"><span class="num">K<sub>sp</sub>(Ag₂CrO₄)</span><span class="den">[CrO₄²⁻]₀</span></span></div>
                      <p>Nếu chứng minh được <code>[Ag⁺]₁ &lt; [Ag⁺]₂</code>, khi nhỏ từ từ <code>AgNO₃</code> vào bình, nồng độ <code>[Ag⁺]</code> tăng dần sẽ chạm ngưỡng <code>[Ag⁺]₁</code> trước để kết tủa <code>AgCl</code> trắng, kéo <code>[Cl⁻]</code> giảm liên tục. Ngay tại khoảnh khắc <code>[Ag⁺]</code> leo tới ngưỡng <code>[Ag⁺]₂</code> (hạt <code>Ag₂CrO₄</code> đỏ gạch đầu tiên vừa nhú lên nên <code>[CrO₄²⁻]</code> vẫn giữ nguyên <code>0.0100 M</code>), dung dịch vẫn đang tiếp xúc cân bằng bão hòa với pha rắn <code>AgCl(r)</code>, do đó nồng độ clorua còn sót lại <code>[Cl⁻]<sub>sót</sub></code> bị khóa bởi hệ thức:</p>
                      <div class="math-block"><code>[Ag⁺]₂ · [Cl⁻]<sub>sót</sub> = K<sub>sp</sub>(AgCl)</code> &nbsp; ⇒ &nbsp; <code>[Cl⁻]<sub>sót</sub></code> = <span class="m-frac"><span class="num">K<sub>sp</sub>(AgCl)</span><span class="den">[Ag⁺]₂</span></span></div>
                      <p>✅ <b>Chốt Bước 2:</b> Nồng độ <code>[Cl⁻]</code> còn lại tại thời điểm xuất hiện màu đỏ gạch bằng <code>K<sub>sp</sub>(AgCl) ÷ √[K<sub>sp</sub>(Ag₂CrO₄) ÷ [CrO₄²⁻]₀]</code>.</p>

                      <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính tường minh hai ngưỡng nồng độ <code>[Ag⁺]₁</code> và <code>[Ag⁺]₂</code>:</p>
                      <div class="math-block"><code>[Ag⁺]₁</code> = <span class="m-frac"><span class="num">1.80 × 10⁻¹⁰</span><span class="den">0.100</span></span> = 1.80 × 10⁻⁹ M</div>
                      <div class="math-block"><code>[Ag⁺]₂</code> = √<span class="m-frac"><span class="num">1.00 × 10⁻¹²</span><span class="den">0.0100</span></span> = √(1.00 × 10⁻¹⁰) = 1.00 × 10⁻⁵ M</div>
                      <p>Vì <code>[Ag⁺]₁ = 1.80 × 10⁻⁹ M ≪ [Ag⁺]₂ = 1.00 × 10⁻⁵ M</code> (nhỏ hơn <code>5556 lần</code>!), chắc chắn <code>AgCl</code> kết tủa trước gần như hoàn toàn. Thay <code>[Ag⁺]₂ = 1.00 × 10⁻⁵ M</code> vào phương trình cân bằng của <code>AgCl</code> và đổi ra <code>μM</code>:</p>
                      <div class="math-block"><code>[Cl⁻]<sub>sót</sub></code> = <span class="m-frac"><span class="num">1.80 × 10⁻¹⁰</span><span class="den">1.00 × 10⁻⁵</span></span> = 1.80 × 10⁻⁵ M = 1.80 × 10⁻⁵ × 10⁶ μM = <b>18.0 μM</b></div>
                      <p>✅ <b>Chốt Bước 3:</b> Ngay khi kết tủa đỏ gạch <code>Ag₂CrO₄</code> bắt đầu xuất hiện, nồng độ ion <code>Cl⁻</code> còn sót lại là <code>18.0 μM</code>.</p>

                      <p><b>Bước 4 (Thử lại tích số ion cả hai muối, Đánh giá độ chính xác chuẩn độ &amp; Kết luận):</b></p>
                      <ul>
                        <li><b>Thử lại điều kiện đồng bão hòa:</b> Tại <code>[Ag⁺] = 1.00 × 10⁻⁵ M</code>, <code>[Cl⁻] = 1.80 × 10⁻⁵ M</code>, <code>[CrO₄²⁻] = 0.0100 M</code>: ta có <code>Q<sub>sp</sub>(AgCl) = (1.00×10⁻⁵)(1.80×10⁻⁵) = 1.80 × 10⁻¹⁰ = K<sub>sp</sub>(AgCl)</code> và <code>Q<sub>sp</sub>(Ag₂CrO₄) = (1.00×10⁻⁵)²(0.0100) = 1.00 × 10⁻¹² = K<sub>sp</sub>(Ag₂CrO₄)</code> (cả hai phương trình cân bằng thỏa mãn chính xác 100%!).</li>
                        <li><b>Ý nghĩa hóa phân tích:</b> Tỉ lệ <code>Cl⁻</code> đã được kết tủa tại điểm đổi màu chỉ thị đạt <code>(0.100 − 0.000018) ÷ 0.100 × 100% = 99.982%</code> (chỉ còn sót <code>0.018%</code>, chứng minh sai số chỉ thị của phép chuẩn độ Mohr nhỏ không đáng kể!).</li>
                      </ul>
                      <p>Vậy nồng độ ion <code>Cl⁻</code> còn sót lại trong dung dịch là <b><code>18.0 μM</code></b>.</p>
          `
        },
        {
          tab: "Cách 2: Cân bằng trao đổi kết tủa",
          title: "Thiết lập trực tiếp hằng số cân bằng chuyển hóa dị thể giữa hai pha rắn AgCl và Ag₂CrO₄",
          bodyHtml: `
            <p><b>Bước 1 (Tổ hợp trực tiếp cân bằng trao đổi anion giữa hai pha rắn cùng tồn tại):</b> Tại đúng khoảnh khắc hạt rắn <code>Ag₂CrO₄(r)</code> đầu tiên xuất hiện bên cạnh <code>AgCl(r)</code>, hệ đạt cân bằng chuyển hóa dị thể (lấy <code>2</code> lần cân bằng tan của <code>AgCl</code> cộng với chiều nghịch cân bằng tan của <code>Ag₂CrO₄</code> để khử hoàn toàn trung gian <code>[Ag⁺]</code>):</p>
                      <div class="math-block"><code>2AgCl(r) + CrO₄²⁻(dd)</code> <span class="chem-arrow"><span class="cond">K<sub>ex</sub></span><span class="arr">⇌</span></span> <code>Ag₂CrO₄(r) + 2Cl⁻(dd)</code><br/><code>K<sub>ex</sub></code> = <span class="m-frac"><span class="num">[Cl⁻]²</span><span class="den">[CrO₄²⁻]</span></span> = <span class="m-frac"><span class="num">[K<sub>sp</sub>(AgCl)]²</span><span class="den">K<sub>sp</sub>(Ag₂CrO₄)</span></span> = <span class="m-frac"><span class="num">(1.80 × 10⁻¹⁰)²</span><span class="den">1.00 × 10⁻¹²</span></span> = 3.24 × 10⁻⁸ M</div>

                      <p><b>Bước 2 (Giải trực tiếp [Cl⁻] tại nồng độ chỉ thị ban đầu [CrO₄²⁻] = 0.0100 M):</b></p>
                      <div class="math-block"><code>[Cl⁻]<sub>sót</sub></code> = √(<code>K<sub>ex</sub> · [CrO₄²⁻]₀</code>) = √(3.24 × 10⁻⁸ × 0.0100) = √(3.24 × 10⁻¹⁰) = 1.80 × 10⁻⁵ M = <b>18.0 μM</b></div>

                      <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cả hai cách đều hội tụ về đúng <code>18.0 μM</code>. <b>Cách 1</b> luôn cần kiểm tra trước để chắc chắn kết tủa nào ra đầu tiên; còn một khi đã biết hai pha rắn cùng nằm cân bằng với dung dịch, <b>Cách 2</b> (phương trình trao đổi pha rắn <code>K<sub>ex</sub></code>) khử sạch nồng độ cation kim loại trung gian và đặc biệt nhanh trong các bài toán xử lý cáu cặn công nghiệp hoặc địa hóa học khoáng vật (ví dụ tính tỷ lệ <code>[SO₄²⁻] / [CO₃²⁻]</code> khi chuyển thạch cao <code>CaSO₄</code> thành <code>CaCO₃</code> hay chuyển <code>PbSO₄</code> thành <code>PbCrO₄</code>)!</p>
          `
        },
        {
          tab: "Cách 3: Giản đồ logarit pAg",
          title: "Tuyến tính hóa cân bằng kết tủa trên hệ tọa độ logarit âm (pAg, pCl, pCrO₄)",
          bodyHtml: `
            <p><b>Bước 1 (Tuyến tính hóa hai điều kiện tích số tan sang thang đo logarit âm pX = −log₁₀[X]):</b> Tương tự thang đo <code>pH</code> trong chuẩn độ axit – bazơ, phép chuẩn độ kết tủa bạc học (<i>argentometry</i>) biến các phương trình bậc cao của <code>K<sub>sp</sub></code> thành hệ phương trình bậc nhất thuần túy thông qua phép lấy logarit thập phân đổi dấu: với <code>pK<sub>sp</sub>(AgCl) = −log₁₀(1.80 × 10⁻¹⁰) = 9.74473</code>, <code>pK<sub>sp</sub>(Ag₂CrO₄) = −log₁₀(1.00 × 10⁻¹²) = 12.0000</code> và nồng độ chỉ thị <code>pCrO₄ = −log₁₀(0.0100) = 2.0000</code>:</p>
            <div class="math-block">• Pha rắn <code>AgCl</code> bão hòa: &nbsp; <code>pAg + pCl = pK<sub>sp</sub>(AgCl)</code> = 9.74473<br/>• Điểm chớm xuất hiện <code>Ag₂CrO₄</code> đỏ gạch: &nbsp; <code>2 · pAg + pCrO₄ = pK<sub>sp</sub>(Ag₂CrO₄)</code> = 12.0000</div>

            <p><b>Bước 2 (Giải hệ bậc nhất tìm tọa độ điểm cuối pAg<sub>cuối</sub> và suy ngược nồng độ [Cl⁻]<sub>sót</sub>):</b> Vì tại điểm chớm xuất hiện hạt tinh thể <code>Ag₂CrO₄</code> đầu tiên (<code>pAg<sub>cuối</sub> = 5.0000</code>, lớn hơn rất nhiều so với ngưỡng bắt đầu kết tủa <code>AgCl</code> tại <code>pAg<sub>đầu</sub> = 9.74473 − 1.0000 = 8.74473</code>, chú ý <code>pAg</code> giảm nghĩa là <code>[Ag⁺]</code> tăng!), hai pha rắn cùng nằm cân bằng với một giá trị <code>pAg</code> chung duy nhất:</p>
            <div class="math-block"><code>pAg<sub>cuối</sub></code> = ${frac('12.0000 − 2.0000', '2')} = 5.0000 &nbsp; ⇒ &nbsp; <code>pCl<sub>sót</sub></code> = 9.74473 − 5.0000 = 4.74473<br/>⇒ <code>[Cl⁻]<sub>sót</sub></code> = 10<sup>−4.74473</sup> M = 1.800 × 10⁻⁵ M = <b>18.0 μM</b></div>

            <p><b>Bước 3 (Đối chiếu với Cách 1–2 &amp; Khi nào nên ưu tiên Cách 3 trong phòng thi IChO / USNCO / HSGQG):</b> Phép trừ logarit <code>pCl = 9.74473 − 5.0000</code> chính là ảnh logarit của phép chia <code>K<sub>sp</sub>(AgCl) ÷ [Ag⁺]</code> ở Cách 1 và khai căn <code>K<sub>ex</sub></code> ở Cách 2, khử hoàn toàn rủi ro quên khai căn bậc hai của muối <code>A₂B</code> (vì số mũ <code>2</code> của <code>[Ag⁺]²</code> đã biến thành hệ số nhân tuyến tính <code>2 · pAg</code> ngay trước mắt!). Trong các đề thi Hóa phân tích IChO / USNCO / HSGQG yêu cầu <b>vẽ đường cong chuẩn độ kết tủa <code>pAg – V(AgNO₃)</code>, đánh giá sai số chỉ thị chuẩn độ (<i>titration error</i>) hoặc đọc giản đồ vùng ưu thế logarit Sillén</b> cho hỗn hợp đa halogenua (<code>I⁻, Br⁻, Cl⁻, CrO₄²⁻</code>), <b>Cách 3 (thang đo <code>pAg</code>)</b> là ngôn ngữ chuẩn mực giúp xác định độ rộng bước nhảy và chọn nồng độ chỉ thị tối ưu chỉ bằng các phép cộng trừ nhẩm!</p>
          `
        }
      ],
      finalAnswerHtml: "Nồng độ ion <code>Cl⁻</code> còn sót lại khi chỉ thị đỏ gạch xuất hiện chỉ là <code>18.0 μM</code> (<code>1.80 × 10⁻⁵ M</code>, đạt hiệu suất kết tủa <code>99.982%</code>).",
      answerCalcHtml: "<code>[Ag⁺]₂ = √(1.00×10⁻¹² ÷ 0.0100) = 1.00×10⁻⁵ M</code> (<code>≫ [Ag⁺]₁ = 1.80×10⁻⁹ M</code>) <code>⇒ [Cl⁻]<sub>sót</sub> = (1.80×10⁻¹⁰ ÷ 1.00×10⁻⁵) × 10⁶ = 18.0 μM</code>.",
      answerVerifyHtml: "Kiểm chứng qua cân bằng trao đổi hai kết tủa: <code>K<sub>ex</sub> = (1.80×10⁻¹⁰)² ÷ 1.00×10⁻¹² = 3.24×10⁻⁸ ⇒ [Cl⁻] = √(3.24×10⁻⁸ × 0.0100) = 1.80×10⁻⁵ M = 18.0 μM</code> (đạt hiệu suất kết tủa <code>99.982%</code> lượng <code>Cl⁻</code> ban đầu).",
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp trong Chuẩn độ kết tủa Mohr</div>
                  <ul>
                    <li><b>Bẫy 1 (So sánh trực tiếp trị số K<sub>sp</sub> khác thứ nguyên mà không khai căn):</b> Thấy <code>1.00 × 10⁻¹² &lt; 1.80 × 10⁻¹⁰</code> nên tưởng <code>Ag₂CrO₄</code> kết tủa trước ngay từ giọt <code>AgNO₃</code> đầu tiên, dẫn tới kết luận sai hoàn toàn rằng <code>[Cl⁻] = 0.100 M = 10⁵ μM</code> chưa hề phản ứng!</li>
                    <li><b>Bẫy 2 (Quên lấy căn bậc hai khi tính ngưỡng [Ag⁺]₂ của muối tỉ lệ 2:1 Ag₂CrO₄):</b> Tính nhầm <code>[Ag⁺]₂ = 1.00 × 10⁻¹² ÷ 0.0100 = 1.00 × 10⁻¹⁰ M</code> rồi suy ra <code>[Cl⁻] = 1.80 M</code> (lớn hơn cả nồng độ đầu <code>0.100 M</code>!).</li>
                    <li><b>Bẫy 3 (Bẫy giới hạn cửa sổ pH thực hành 6.5 ≤ pH ≤ 10 của chuẩn độ Mohr):</b> Trong các câu hỏi lý thuyết đi kèm đề VChO/IChO, nhớ rằng chuẩn độ Mohr thất bại trong môi trường axit (<code>pH &lt; 6.5</code> do <code>2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O</code> làm mất ion <code>CrO₄²⁻</code>) và thất bại trong môi trường kiềm mạnh (<code>pH &gt; 10</code> do tạo kết tủa <code>Ag₂O↓</code> đen nâu!).</li>
                  </ul>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Trong thực tế nếu xét cả sự pha loãng gấp đôi thể tích khi nhỏ dung dịch <code>AgNO₃ 0.100 M</code> bằng thể tích <code>NaCl 0.100 M</code>, nồng độ chỉ thị <code>[CrO₄²⁻]</code> lúc cuối giảm còn <code>0.0050 M</code> nên các phòng lab chuẩn thường pha sẵn <code>K₂CrO₄</code> sao cho tại điểm tương đương <code>[CrO₄²⁻] ≈ 0.005–0.01 M</code> để điểm dừng trùng khít điểm tương đương lý thuyết <code>[Ag⁺] = √K<sub>sp</sub>(AgCl) = 1.34 × 10⁻⁵ M</code>!</p>
      `,

      exam2: {
        title: "Hòa Tan Kết Tủa AgCl Bằng Phức Điamminbạc(I) (Cân Bằng Ghép Ksp × β₂)",
        exam: "HSG Quốc Gia VChO & IChO Preparatory",
        twistSummary: "Tổ hợp hai cân bằng ngược chiều (Ksp rất nhỏ × hằng số bền phức β₂ lớn) kèm bẫy bảo toàn tổng nồng độ NH₃ (gồm cả NH₃ tự do lúc cân bằng + NH₃ đã nằm trong phức)!",
        answerUnit: "M",
        answerTolerance: {"value":0.62,"relTol":0.01,"absTol":0.006},
        answerPlaceholder: "Nhập nồng độ NH₃ tối thiểu C₀ theo M (VD: 0.62)...",
        acceptedAnswers: ["0.62","0,62","0.619","0,619"],
        statementHtml: `
          <p>Ở <code>25 °C</code>, bạc clorua có tích số tan <code>K<sub>sp</sub>(AgCl) = 1.80 × 10⁻¹⁰</code>, còn ion phức điamminbạc(I) <code>[Ag(NH₃)₂]⁺</code> có hằng số bền tổng cộng <code>β₂ = 1.60 × 10⁷</code> (ứng với cân bằng <code>Ag⁺ + 2NH₃</code> <span class="chem-arrow"><span class="arr">⇌</span></span> <code>[Ag(NH₃)₂]⁺</code>; bỏ qua sự tạo phức bậc một <code>[Ag(NH₃)]⁺</code> và sự bazơ hóa rất yếu của <code>NH₃</code> với nước). Người ta cần hòa tan hoàn toàn <code>0.0300 mol AgCl</code> rắn vào <code>1.00 L</code> dung dịch amoniac có nồng độ ban đầu <code>C₀</code> (xem thể tích dung dịch không đổi bằng <code>1.00 L</code>).</p>
                    <p>Tính nồng độ ban đầu tối thiểu <code>C₀</code> của dung dịch <code>NH₃</code> cần dùng để hòa tan vừa hết <code>0.0300 mol AgCl</code> (theo đơn vị <code>M</code>, làm tròn đến 2 chữ số thập phân).</p>
        `,
        hints: [
          "Nhân hai cân bằng lại với nhau để được phản ứng hòa tan kết tủa tổng quát: <code>AgCl(r) + 2NH₃(dd) ⇌ [Ag(NH₃)₂]⁺(dd) + Cl⁻(dd)</code> có hằng số cân bằng <code>K = K<sub>sp</sub> · β₂</code>!",
          "Khi <code>0.0300 mol AgCl</code> vừa tan hết hạt rắn cuối cùng trong <code>1.00 L</code>, nồng độ sản phẩm trong dung dịch là <code>[[Ag(NH₃)₂]⁺] ≈ 0.0300 M</code> và <code>[Cl⁻] = 0.0300 M</code>. Thay vào biểu thức <code>K</code> để giải ra nồng độ <code>[NH₃]<sub>cb</sub></code> còn tự do lúc cân bằng!",
          "<b>Cảnh báo bẫy cuối:</b> <code>[NH₃]<sub>cb</sub></code> mới chỉ là lượng <code>NH₃</code> <i>còn dư tự do</i> để giữ phức không bị phân hủy ngược! Nồng độ <code>C₀</code> ban đầu phải cộng thêm lượng <code>NH₃</code> đã chui vào trong <code>0.0300 M</code> phức chất: <code>C₀ = [NH₃]<sub>cb</sub> + 2 × 0.0300</code>!"
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Bản thân bạc clorua hầu như không tan trong nước (<code>S₀ ≈ 1.34 × 10⁻⁵ M</code>) vì cân bằng <code>AgCl(r) ⇌ Ag⁺ + Cl⁻</code> có <code>K<sub>sp</sub> = 1.80 × 10⁻¹⁰</code> cực nhỏ. Thế nhưng khi thêm <code>NH₃</code>, các phân tử amoniac lập tức vây quanh và "bắt cóc" ion <code>Ag⁺</code> tự do vào ion phức bền <code>[Ag(NH₃)₂]⁺</code> (<code>β₂ = 1.60 × 10⁷</code>), kéo nồng độ <code>[Ag⁺]</code> tự do tụt sâu xuống dưới ngưỡng bão hòa và buộc tinh thể <code>AgCl</code> phải tan tiếp ra theo nguyên lý Le Chatelier! Tuy nhiên, hãy nhìn thật kỹ hằng số cân bằng ghép của phản ứng hòa tan <code>K = K<sub>sp</sub> · β₂ = 2.88 × 10⁻³</code>: giá trị này vẫn nhỏ hơn <code>1</code> rất nhiều (<code>√K ≈ 0.0537</code>)! Điều đó có nghĩa là phản ứng hòa tan <b>không hề chạy hoàn toàn một chiều theo tỉ lệ hợp thức 1 : 2</b> (nếu chỉ bỏ vào <code>2 × 0.0300 = 0.0600 M NH₃</code> thì hầu hết <code>AgCl</code> vẫn nằm trơ dưới đáy cốc!). Ta bắt buộc phải duy trì một lượng lớn <code>NH₃</code> <b>nằm dư tự do ở trạng thái cân bằng</b> (<code>~0.559 M</code>) để giữ phức không phân hủy ngược, rồi cộng với phần <code>NH₃</code> <b>đã chui vào nằm trong phức</b> (<code>0.060 M</code>) mới ra tổng nồng độ gốc <code>C₀</code>!</p>
                    <ol>
                      <li><b>Mở khóa 1 (Tổ hợp hai cân bằng dị thể và tạo phức thành một phương trình hòa tan duy nhất):</b> Nhân <code>K = K<sub>sp</sub> · β₂ = 2.88 × 10⁻³</code> cho phản ứng <code>AgCl(r) + 2NH₃(dd) ⇌ [Ag(NH₃)₂]⁺ + Cl⁻</code>.</li>
                      <li><b>Mở khóa 2 (Xác lập nồng độ các ion sản phẩm tại giới hạn vừa tan hết hạt tinh thể AgCl cuối cùng):</b> Trong <code>1.00 L</code>, toàn bộ <code>0.0300 mol AgCl</code> tan ra cho <code>[Cl⁻] = 0.0300 M</code> và <code>[[Ag(NH₃)₂]⁺] ≈ 0.0300 M</code> (kiểm chứng lượng <code>[Ag⁺]</code> tự do không đáng kể), từ đó giải ra <code>[NH₃]<sub>cb</sub></code> tự do.</li>
                      <li><b>Mở khóa 3 (Áp dụng định luật bảo toàn tổng nồng độ phối tử C₀ = [NH₃]<sub>cb</sub> + 2[[Ag(NH₃)₂]⁺]):</b> Cộng đủ cả hai phần amoniac (tự do + liên kết trong phức) để khóa chặt đáp số cuối cùng.</li>
                    </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra giả thiết đơn giản hóa &amp; Xác định nồng độ tan mục tiêu):</b> Xét quá trình hòa tan vừa hết <code>0.0300 mol AgCl(r)</code> vào <code>V = 1.00 L</code> dung dịch <code>NH₃</code> nồng độ đầu <code>C₀</code> ở <code>25 °C</code>:</p>
                    <ul>
                      <li><b>Các hằng số cân bằng nhiệt động:</b> Tích số tan <code>K<sub>sp</sub>(AgCl) = 1.80 × 10⁻¹⁰</code>; hằng số bền tổng cộng của phức điamminbạc(I) <code>β₂ = 1.60 × 10⁷</code>; bỏ qua phức bậc một <code>[Ag(NH₃)]⁺</code> và sự proton hóa rất nhỏ của <code>NH₃</code> với nước.</li>
                      <li><b>Nồng độ bạc clorua cần hòa tan hoàn toàn:</b> Với <code>V = 1.00 L</code> không đổi, độ tan mol yêu cầu đúng tại ranh giới vừa mất hạt rắn cuối cùng là <code>S = 0.0300 mol ÷ 1.00 L = 0.0300 M</code>.</li>
                      <li><b>Bảo toàn nguyên tố Clo và Bạc khi vừa tan hết:</b> Toàn bộ <code>Cl⁻</code> đi vào dung dịch nên <code>[Cl⁻] = S = 0.0300 M</code>; tổng bạc tan <code>C<sub>Ag</sub> = [Ag⁺] + [[Ag(NH₃)₂]⁺] = 0.0300 M</code>.</li>
                    </ul>
                    <p>✅ <b>Chốt Bước 1:</b> Tại điểm giới hạn vừa tan hết kết tủa (vẫn còn tiếp xúc vi phân với hạt <code>AgCl</code> cuối cùng nên cân bằng bão hòa vẫn có hiệu lực), dung dịch có <code>[Cl⁻] = 0.0300 M</code> và <code>C<sub>Ag</sub> = 0.0300 M</code>.</p>

                    <p><b>Bước 2 (Tổ hợp hằng số cân bằng hòa tan K = K<sub>sp</sub> · β₂ &amp; Lập phương trình bảo toàn amoniac):</b> Cộng hai cân bằng đồng thời tồn tại trong dung dịch:</p>
                    <ul>
                      <li>Cân bằng hòa tan kết tủa: <code>AgCl(r)</code> <span class="chem-arrow"><span class="cond">Ksp</span><span class="arr">⇌</span></span> <code>Ag⁺(dd) + Cl⁻(dd)</code> &nbsp; (<code>K<sub>sp</sub> = 1.80 × 10⁻¹⁰</code>).</li>
                      <li>Cân bằng tạo phức bền: <code>Ag⁺(dd) + 2NH₃(dd)</code> <span class="chem-arrow"><span class="cond">β₂</span><span class="arr">⇌</span></span> <code>[Ag(NH₃)₂]⁺(dd)</code> &nbsp; (<code>β₂ = 1.60 × 10⁷</code>).</li>
                    </ul>
                    <p>Thu được cân bằng hòa tan tổng quát kèm hằng số cân bằng ghép <code>K</code>:</p>
                    <div class="math-block"><code>AgCl(r) + 2NH₃(dd)</code> <span class="chem-arrow"><span class="cond">K</span><span class="arr">⇌</span></span> <code>[Ag(NH₃)₂]⁺(dd) + Cl⁻(dd)</code>, &nbsp;&nbsp;&nbsp; <code>K</code> = <span class="m-frac"><span class="num">[[Ag(NH₃)₂]⁺] · [Cl⁻]</span><span class="den">[NH₃]<sub>cb</sub>²</span></span> = <code>K<sub>sp</sub> · β₂</code></div>
                    <p>Kiểm tra nồng độ ion <code>Ag⁺</code> tự do tại điểm vừa bão hòa: <code>[Ag⁺] = K<sub>sp</sub> ÷ [Cl⁻] = (1.80 × 10⁻¹⁰) ÷ 0.0300 = 6.00 × 10⁻⁹ M ≪ 0.0300 M</code>. Do đó <code>99.99998%</code> lượng bạc tan nằm ở dạng phức <code>[[Ag(NH₃)₂]⁺] = 0.0300 − 6.00 × 10⁻⁹ = 0.0300 M</code>. Áp dụng định luật bảo toàn nồng độ phối tử amoniac (mỗi ion phức chứa <code>2</code> phân tử <code>NH₃</code>):</p>
                    <div class="math-block"><code>C₀ = [NH₃]<sub>cb</sub> + 2 · [[Ag(NH₃)₂]⁺]</code></div>
                    <p>✅ <b>Chốt Bước 2:</b> Tìm <code>[NH₃]<sub>cb</sub></code> từ <code>(0.0300 ÷ [NH₃]<sub>cb</sub>)² = K<sub>sp</sub> · β₂</code> rồi cộng <code>2 × 0.0300 M</code> sẽ ra nồng độ gốc tối thiểu <code>C₀</code>.</p>

                    <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính hằng số cân bằng <code>K</code> và căn bậc hai dương <code>√K</code>:</p>
                    <div class="math-block"><code>K = K<sub>sp</sub> · β₂</code> = (1.80 × 10⁻¹⁰) × (1.60 × 10⁷) = 2.88 × 10⁻³ &nbsp; ⇒ &nbsp; √<code>K</code> = √(2.88 × 10⁻³) ≈ 0.0536656</div>
                    <p>Khai căn bậc hai hai vế phương trình cân bằng <code>(0.0300)² ÷ [NH₃]<sub>cb</sub>² = K</code> để giải nồng độ <code>NH₃</code> tự do lúc cân bằng:</p>
                    <div class="math-block"><span class="m-frac"><span class="num">0.0300 M</span><span class="den">[NH₃]<sub>cb</sub></span></span> = √<code>K</code> = 0.0536656 &nbsp; ⇒ &nbsp; <code>[NH₃]<sub>cb</sub></code> = <span class="m-frac"><span class="num">0.0300 M</span><span class="den">0.0536656</span></span> = 0.559017 M</div>
                    <p>Cộng thêm lượng <code>NH₃</code> đã tham gia tạo <code>0.0300 M</code> phức chất <code>[Ag(NH₃)₂]⁺</code> để thu được nồng độ đầu tối thiểu <code>C₀</code>:</p>
                    <div class="math-block"><code>C₀</code> = 0.559017 M + 2 × 0.0300 M = 0.559017 M + 0.0600 M = 0.619017 M ≈ <b>0.62 M</b></div>
                    <p>✅ <b>Chốt Bước 3:</b> Làm tròn đến 2 chữ số thập phân, nồng độ <code>NH₃</code> ban đầu tối thiểu cần dùng là <code>C₀ = 0.62 M</code> (chính xác <code>0.619 M</code>).</p>

                    <p><b>Bước 4 (Thử lại bài toán thuận tìm độ tan S từ C₀ = 0.6190 M &amp; Kết luận):</b></p>
                    <ul>
                      <li><b>Thử lại bài toán ngược:</b> Giả sử hòa tan lượng dư <code>AgCl</code> vào dung dịch <code>NH₃</code> có <code>C₀ = 0.619017 M</code>, gọi <code>S</code> là độ tan: <code>S ÷ (0.619017 − 2S) = 0.0536656 ⇒ S × (1 + 2 × 0.0536656) = 0.619017 × 0.0536656 ⇒ 1.107331 · S = 0.033220 ⇒ S = 0.03000 M</code> (vừa khít <code>0.0300 mol</code> trong <code>1.00 L</code>!).</li>
                      <li><b>Kiểm tra giả thiết bỏ qua sự bazơ hóa của <code>NH₃</code>:</b> Với <code>[NH₃]<sub>cb</sub> ≈ 0.56 M</code> và <code>K<sub>b</sub>(NH₃) = 1.8 × 10⁻⁵</code>, nồng độ <code>[NH₄⁺] = [OH⁻] ≈ √(0.56 × 1.8×10⁻⁵) ≈ 0.0032 M</code> (chỉ chiếm <code>~0.5%</code> tổng lượng <code>NH₃</code>, nhỏ hơn sai số làm tròn <code>0.01 M</code> của đáp số!).</li>
                    </ul>
                    <p>Vậy nồng độ ban đầu tối thiểu của dung dịch <code>NH₃</code> cần dùng là <b><code>C₀ = 0.62 M</code></b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Thiết lập trực tiếp bảng cân bằng 3 dòng ICE đặt ẩn C₀ ngay từ đầu để khóa cứng bảo toàn vật chất):</b> Xét phản ứng <code>AgCl(r) + 2NH₃(dd)</code> <span class="chem-arrow"><span class="cond">K = 2.88×10⁻³</span><span class="arr">⇌</span></span> <code>[Ag(NH₃)₂]⁺(dd) + Cl⁻(dd)</code> tính trên <code>1.00 L</code> dung dịch:</p>
                    <ul>
                      <li><b>Ban đầu (I):</b> <code>[NH₃] = C₀ (M)</code>; &nbsp; <code>[[Ag(NH₃)₂]⁺] = 0</code>; &nbsp; <code>[Cl⁻] = 0</code>.</li>
                      <li><b>Phản ứng vừa hết 0.0300 mol AgCl (C):</b> <code>Δ[NH₃] = −2 × 0.0300 = −0.0600 M</code>; &nbsp; <code>Δ[[Ag(NH₃)₂]⁺] = +0.0300 M</code>; &nbsp; <code>Δ[Cl⁻] = +0.0300 M</code>.</li>
                      <li><b>Cân bằng giới hạn bão hòa (E):</b> <code>[NH₃]<sub>cb</sub> = (C₀ − 0.0600) M</code>; &nbsp; <code>[[Ag(NH₃)₂]⁺] = 0.0300 M</code>; &nbsp; <code>[Cl⁻] = 0.0300 M</code>.</li>
                    </ul>

                    <p><b>Bước 2 (Thay dòng cân bằng (E) vào biểu thức hằng số K và giải trực tiếp ẩn C₀):</b></p>
                    <div class="math-block"><span class="m-frac"><span class="num">(0.0300)²</span><span class="den">(C₀ − 0.0600)²</span></span> = 2.88 × 10⁻³ &nbsp; ⇒ &nbsp; <code>C₀</code> − 0.0600 = <span class="m-frac"><span class="num">0.0300</span><span class="den">√(2.88 × 10⁻³)</span></span> = 0.55902 M<br/>⇒ <code>C₀</code> = 0.55902 + 0.0600 = 0.61902 M ≈ <b>0.62 M</b></div>

                    <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Hai cách đồng nhất về bản chất nhiệt động và cùng ra <code>0.6190 M ≈ 0.62 M</code>. Tuy nhiên, thống kê chấm thi HSG Quốc gia VChO cho thấy hơn 40% thí sinh làm theo Cách 1 do hưng phấn khi giải ra được <code>[NH₃] = 0.56 M</code> đã vội vàng ghi ngay <code>0.56 M</code> vào ô đáp số mà quên cộng <code>+0.0600 M</code>! Kỷ luật viết dòng cân bằng <code>(C₀ − 2S)</code> theo bảng ICE của <b>Cách 2</b> buộc ẩn số giải ra cuối cùng chính là <code>C₀</code>, bảo vệ bạn 100% khỏi lỗi mất điểm đáng tiếc nhất này!</p>
        `,
        finalAnswerHtml: "Nồng độ <code>NH₃</code> ban đầu tối thiểu cần dùng là <code>C₀ = 0.62 M</code> (chính xác <code>0.619 M</code>).",
        answerCalcHtml: "<code>K = K<sub>sp</sub> · β₂ = 1.80×10⁻¹⁰ × 1.60×10⁷ = 2.88×10⁻³ ⇒ [NH₃]<sub>cb</sub> = 0.0300 ÷ √(2.88×10⁻³) = 0.5590 M ⇒ C₀ = 0.5590 + 2(0.0300) = 0.6190 ≈ 0.62 M</code>.",
        answerVerifyHtml: "Kiểm tra ngược bảng ICE tại <code>C₀ = 0.6190 M</code>: sau khi tạo <code>0.0300 M [Ag(NH₃)₂]⁺</code> và <code>0.0300 M Cl⁻</code>, lượng <code>NH₃</code> tự do còn <code>0.5590 M</code>, cho thương số <code>(0.0300)² ÷ (0.5590)² = 2.88 × 10⁻³ = K<sub>sp</sub>·β₂</code> chính xác tuyệt đối.",
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Các bẫy sai lầm kinh điển ở Bài 2 (Hòa tan kết tủa bằng phản ứng tạo phức)</div>
                    <ul>
                      <li><b>Bẫy 1 (Quên cộng lượng phối tử nằm trong phức 2 × 0.0300 = 0.0600 M vào C₀):</b> Dừng bài giải ở nồng độ cân bằng tự do <code>[NH₃]<sub>cb</sub> = 0.559 M ≈ 0.56 M</code> (dẫn tới đáp số sai <code>0.56 M</code> — thiếu gần <code>10%</code> tổng lượng amoniac cần pha!).</li>
                      <li><b>Bẫy 2 (Tưởng phản ứng tạo phức chạy hoàn toàn 100% nên lấy C₀ = 2 × 0.0300 = 0.06 M):</b> Thấy <code>β₂ = 1.6 × 10⁷</code> lớn nên ngộ nhận chỉ cần tỉ lệ hợp thức <code>1 : 2</code>, quên rằng tích <code>K = K<sub>sp</sub> · β₂ = 2.88 × 10⁻³ ≪ 1</code> rất nhỏ (dẫn tới đáp số sai <code>0.06 M</code>!).</li>
                      <li><b>Bẫy 3 (Quên bình phương [NH₃]² ở mẫu số biểu thức hằng số cân bằng K):</b> Viết <code>K = (0.0300)² ÷ [NH₃]</code> mà không khai căn, ra <code>[NH₃]<sub>cb</sub> = 9×10⁻⁴ ÷ 2.88×10⁻³ = 0.3125 M</code> (dẫn tới đáp số sai <code>0.37 M</code>).</li>
                    </ul>
        `
      },

      exam3: {
        title: "Ảnh Hưởng Của Môi Trường Đệm Axit (pH = 3.00) Đến Độ Tan Của Khoáng Vật CaF₂",
        exam: "Mendeleev IMChO & HSG Quốc Gia VChO",
        twistSummary: "Khi anion của kết tủa là bazơ liên hợp của axit yếu (F⁻ + H⁺ ⇌ HF), môi trường axit kéo F⁻ thành HF làm tăng mạnh độ tan biểu kiến theo hệ số α(F⁻)!",
        answerUnit: "mmol/L",
        answerTolerance: {"value":0.398,"relTol":0.012,"absTol":0.005},
        answerPlaceholder: "Nhập độ tan S theo mmol/L (VD: 0.398)...",
        acceptedAnswers: ["0.398","0,398","0.40","0,40"],
        statementHtml: `
          <p>Khoáng vật fluorite (<code>CaF₂</code>) có tích số tan ở <code>25 °C</code> là <code>K<sub>sp</sub> = 3.90 × 10⁻¹¹</code>. Biết axit flohiđric <code>HF</code> là một axit yếu có hằng số phân li <code>Kₐ = 6.50 × 10⁻⁴</code> ở <code>25 °C</code>. Cho lượng dư bột <code>CaF₂</code> rắn nguyên chất vào một dung dịch đệm có đệm năng lớn được ghim cố định tại <code>pH = 3.00</code> (tức nồng độ cân bằng <code>[H⁺] = 1.00 × 10⁻³ M</code> giữ nguyên không đổi trong suốt quá trình hòa tan; các thành phần của hệ đệm không tạo phức hay kết tủa với <code>Ca²⁺</code>).</p>
                    <p>Tính độ tan mol cân bằng <code>S</code> của <code>CaF₂</code> trong dung dịch đệm <code>pH = 3.00</code> trên (theo đơn vị <code>mmol/L</code>, với <code>1 mmol/L = 10⁻³ mol/L</code>, làm tròn đến 3 chữ số thập phân).</p>
        `,
        hints: [
          "Gọi <code>S (mol/L)</code> là độ tan mol của <code>CaF₂</code>: khi đó <code>[Ca²⁺] = S</code>, còn tổng nồng độ mọi dạng chứa flo tan trong dung dịch phải tuân theo bảo toàn hợp thức: <code>C<sub>F</sub> = [F⁻] + [HF] = 2S</code>!",
          "Biểu diễn <code>[HF]</code> theo <code>[F⁻]</code> từ hằng số axit: <code>[HF] = ([H⁺] ÷ Kₐ) · [F⁻]</code> ⇒ <code>2S = [F⁻] · (1 + [H⁺]/Kₐ)</code>!",
          "Rút <code>[F⁻] = 2S ÷ (1 + [H⁺]/Kₐ)</code> thế vào <code>K<sub>sp</sub> = [Ca²⁺] · [F⁻]²</code> để giải ra <code>S</code> theo <code>mol/L</code> rồi nhân <code>1000</code> để đổi sang <code>mmol/L</code>."
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Nếu thả bột khoáng vật fluorite (<code>CaF₂</code>) vào nước cất trung tính (<code>pH = 7.00</code>), ion <code>F⁻</code> hầu như không bị thủy phân nên độ tan chỉ đạt mức nền <code>S₀ = ∛(K<sub>sp</sub> ÷ 4) = 0.214 mmol/L</code>. Nhưng điều gì xảy ra khi thả <code>CaF₂</code> vào một dung dịch đệm axit mạnh mẽ ghim cứng ở <code>pH = 3.00</code> (<code>[H⁺] = 1.00 × 10⁻³ M</code>, tức axit hơn cả <code>pKₐ = 3.19</code> của <code>HF</code>!)? Ngay khi mạng tinh thể <code>CaF₂</code> nhả ion <code>F⁻</code> ra dung dịch, các proton <code>H⁺</code> dồi dào của hệ đệm lập tức chộp lấy hơn <code>60%</code> số ion <code>F⁻</code> đó để khóa thành phân tử axit yếu <code>HF</code> không phân li! Vì biểu thức tích số tan <code>K<sub>sp</sub> = [Ca²⁺][F⁻]²</code> chỉ "nhìn thấy" nồng độ ion <code>[F⁻]</code> tự do chứ không tính <code>[HF]</code>, tinh thể <code>CaF₂</code> bị đánh lừa rằng dung dịch chưa bão hòa và buộc phải tan thêm mạnh mẽ cho tới khi phần <code>[F⁻]</code> tự do còn sót lại đủ chạm ngưỡng <code>K<sub>sp</sub></code>! Một phép giải cẩu thả sẽ thất bại ngay nếu học sinh quên hệ số hợp thức <b><code>2</code></b> trong bảo toàn nguyên tố Flo <code>C<sub>F</sub> = [F⁻] + [HF] = 2S</code> (dẫn tới mất nhân tử <code>4</code> trong <code>4S³</code>), hoặc lầm tưởng <code>[H⁺]</code> bị giảm đi trong khi đề đã khẳng định dung dịch đệm ghim cố định <code>pH = 3.00</code>.</p>
                    <ol>
                      <li><b>Mở khóa 1 (Thiết lập bảo toàn nồng độ hợp thức giữa Canxi và tổng các dạng chứa Flo):</b> Gọi độ tan mol của <code>CaF₂</code> là <code>S (mol/L)</code>, lập tức khóa hai phương trình gốc <code>[Ca²⁺] = S</code> và <code>C<sub>F</sub> = [F⁻] + [HF] = 2S</code>.</li>
                      <li><b>Mở khóa 2 (Biểu diễn nồng độ [F⁻] tự do theo độ tan S và hằng số axit Kₐ tại pH cố định):</b> Từ <code>Kₐ = [H⁺][F⁻] ÷ [HF]</code> rút ra <code>[HF] = ([H⁺] ÷ Kₐ)[F⁻]</code>, suy ra hệ số khuếch đại proton hóa <code>1 + [H⁺] ÷ Kₐ</code>.</li>
                      <li><b>Mở khóa 3 (Thế vào biểu thức K<sub>sp</sub> = [Ca²⁺][F⁻]² giải phương trình bậc ba thuần nhất 4S³ và đổi ra mmol/L):</b> Khai căn bậc ba chính xác rồi nhân <code>1000</code> để chuyển từ <code>mol/L</code> sang <code>mmol/L</code>.</li>
                    </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Đổi pH sang nồng độ [H⁺] chuẩn &amp; Định nghĩa ẩn độ tan S):</b> Xét cân bằng hòa tan bột <code>CaF₂(r)</code> dư vào dung dịch đệm ở <code>25 °C</code>:</p>
                    <ul>
                      <li><b>Các hằng số cân bằng ở <code>25 °C</code>:</b> Tích số tan của canxi florua <code>K<sub>sp</sub> = 3.90 × 10⁻¹¹</code>; hằng số phân li axit yếu <code>HF</code> là <code>Kₐ = 6.50 × 10⁻⁴</code>.</li>
                      <li><b>Điều kiện môi trường đệm ghim pH:</b> Dung dịch có đệm năng lớn giữ cố định <code>pH = 3.00</code> tại trạng thái cân bằng ⇒ nồng độ ion hiđro tự do cố định bằng <code>[H⁺] = 10<sup>−3.00</sup> = 1.00 × 10⁻³ M</code>; các cấu tử đệm trơ không tạo phức hay kết tủa phụ với <code>Ca²⁺</code>.</li>
                      <li><b>Định nghĩa ẩn và quy đổi đơn vị:</b> Gọi <code>S</code> (đơn vị <code>mol/L</code>) là độ tan mol cân bằng của <code>CaF₂</code>; sau khi giải ra <code>S (mol/L)</code> sẽ nhân với <code>10³ mmol/mol = 1000</code> để đổi sang đơn vị <code>mmol/L</code>.</li>
                    </ul>
                    <p>✅ <b>Chốt Bước 1:</b> Dung dịch bão hòa <code>CaF₂</code> ở trạng thái cân bằng có <code>[H⁺] = 1.00 × 10⁻³ M</code> không đổi, <code>K<sub>sp</sub> = 3.90 × 10⁻¹¹</code> và <code>Kₐ = 6.50 × 10⁻⁴</code>.</p>

                    <p><b>Bước 2 (Thiết lập hệ phương trình bảo toàn vật chất hợp thức &amp; Rút biểu thức chữ cho S):</b> Khi <code>S (mol)</code> tinh thể <code>CaF₂</code> tan vào <code>1 L</code> dung dịch đệm, xảy ra hai cân bằng ghép nối tiếp:</p>
                    <div class="math-block"><code>CaF₂(r)</code> <span class="chem-arrow"><span class="cond">Ksp</span><span class="arr">⇌</span></span> <code>Ca²⁺(dd) + 2F⁻(dd)</code>; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <code>F⁻(dd) + H⁺(dd)</code> <span class="chem-arrow"><span class="cond">1 / Ka</span><span class="arr">⇌</span></span> <code>HF(dd)</code></div>
                    <ul>
                      <li><b>Bảo toàn nồng độ Canxi:</b> Ion <code>Ca²⁺</code> không bị thủy phân ở <code>pH = 3.00</code> nên <code>[Ca²⁺] = S</code>.</li>
                      <li><b>Bảo toàn tổng nồng độ Flo (tỉ lệ hợp thức <code>2 : 1</code> với Canxi!):</b> Cứ <code>1</code> ion <code>Ca²⁺</code> tan ra phải đi kèm tổng cộng <code>2</code> tiểu phân chứa Flo (tồn tại dưới hai dạng <code>F⁻</code> tự do và <code>HF</code> liên hợp; dạng <code>HF₂⁻</code> không đáng kể ở nồng độ loãng <code>&lt; 10⁻³ M</code>): <code>C<sub>F</sub> = [F⁻] + [HF] = 2S</code>.</li>
                    </ul>
                    <p>Từ biểu thức hằng số axit <code>Kₐ = ([H⁺] · [F⁻]) ÷ [HF]</code> suy ra <code>[HF] = ([H⁺] ÷ Kₐ) · [F⁻]</code>. Thế vào phương trình bảo toàn Flo rồi thay cả <code>[Ca²⁺]</code> lẫn <code>[F⁻]</code> vào tích số tan <code>K<sub>sp</sub></code>:</p>
                    <div class="math-block">2<code>S</code> = <code>[F⁻]</code> · (1 + <span class="m-frac"><span class="num">[H⁺]</span><span class="den">Kₐ</span></span>) &nbsp; ⇒ &nbsp; <code>[F⁻]</code> = <span class="m-frac"><span class="num">2S</span><span class="den">1 + [H⁺] ÷ Kₐ</span></span><br/>⇒ <code>K<sub>sp</sub> = [Ca²⁺] · [F⁻]²</code> = <code>S</code> · (<span class="m-frac"><span class="num">2S</span><span class="den">1 + [H⁺] ÷ Kₐ</span></span>)² = <span class="m-frac"><span class="num">4 · S³</span><span class="den">(1 + [H⁺] ÷ Kₐ)²</span></span></div>
                    <p>✅ <b>Chốt Bước 2:</b> Phương trình giải tích chính xác của độ tan theo <code>[H⁺]</code> là <code>S³ = [K<sub>sp</sub> · (1 + [H⁺] ÷ Kₐ)²] ÷ 4</code>.</p>

                    <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính thừa số proton hóa không thứ nguyên <code>(1 + [H⁺] ÷ Kₐ)</code> tại <code>[H⁺] = 1.00 × 10⁻³ M</code>:</p>
                    <div class="math-block">1 + <span class="m-frac"><span class="num">[H⁺]</span><span class="den">Kₐ</span></span> = 1 + <span class="m-frac"><span class="num">1.00 × 10⁻³</span><span class="den">6.50 × 10⁻⁴</span></span> = 1 + <span class="m-frac"><span class="num">10.0</span><span class="den">6.50</span></span> = 1 + 1.538462 = 2.538462</div>
                    <p>Bình phương thừa số trên: <code>(2.538462)² = 6.443787</code>. Thay cùng <code>K<sub>sp</sub> = 3.90 × 10⁻¹¹</code> vào biểu thức của <code>S³</code>:</p>
                    <div class="math-block"><code>S³</code> = <span class="m-frac"><span class="num">3.90 × 10⁻¹¹ × 6.443787</span><span class="den">4</span></span> = <span class="m-frac"><span class="num">2.513077 × 10⁻¹⁰</span><span class="den">4</span></span> = 6.28269 × 10⁻¹¹ (mol/L)³ = 62.8269 × 10⁻¹² (mol/L)³</div>
                    <p>Khai căn bậc ba để tìm <code>S</code> theo <code>mol/L</code> và nhân <code>1000</code> chuyển sang <code>mmol/L</code>:</p>
                    <div class="math-block"><code>S</code> = ∛(62.8269 × 10⁻¹²) = 3.97541 × 10⁻⁴ mol/L = 0.397541 mmol/L ≈ <b>0.398 mmol/L</b></div>
                    <p>✅ <b>Chốt Bước 3:</b> Làm tròn đến 3 chữ số thập phân, độ tan mol cân bằng của <code>CaF₂</code> trong đệm <code>pH = 3.00</code> là <code>S = 0.398 mmol/L</code>.</p>

                    <p><b>Bước 4 (Thử lại nồng độ từng cấu tử vào cả hai hằng số K<sub>sp</sub> và Kₐ &amp; Kết luận):</b></p>
                    <ul>
                      <li><b>Kiểm toán nồng độ vi mô tại cân bằng:</b> Với <code>S = 3.9754 × 10⁻⁴ M</code>, ta có <code>[Ca²⁺] = 3.9754 × 10⁻⁴ M</code>; tổng Flo <code>2S = 7.9508 × 10⁻⁴ M</code> được chia thành <code>[F⁻] = 7.9508 × 10⁻⁴ ÷ 2.53846 = 3.1321 × 10⁻⁴ M</code> (<code>39.4%</code>) và <code>[HF] = 4.8187 × 10⁻⁴ M</code> (<code>60.6%</code>).</li>
                      <li><b>Thử lại đồng thời hai hằng số cân bằng:</b> <code>[Ca²⁺]·[F⁻]² = (3.9754×10⁻⁴) × (3.1321×10⁻⁴)² = 3.900 × 10⁻¹¹ = K<sub>sp</sub></code> (khớp 100%!); <code>[H⁺][F⁻] ÷ [HF] = (1.00×10⁻³ × 3.1321×10⁻⁴) ÷ 4.8187×10⁻⁴ = 6.500 × 10⁻⁴ = Kₐ</code> (khớp 100%!). Độ tan tăng <code>0.398 ÷ 0.214 = 1.86 lần</code> so với nước tinh khiết đúng như dự đoán Le Chatelier.</li>
                    </ul>
                    <p>Vậy độ tan cân bằng của <code>CaF₂</code> ở <code>pH = 3.00</code> là <b><code>S = 0.398 mmol/L</code></b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Áp dụng phương pháp Tích số tan điều kiện K<sub>sp</sub>′ và hệ số phản ứng phụ Ringbom α<sub>F(H)</sub>):</b> Trong hóa học phân tích nâng cao (chuẩn Mendeleev / IChO), ở <code>pH</code> cố định ta định nghĩa hệ số tạo phản ứng phụ proton hóa của ion florua là <code>α<sub>F(H)</sub> = C<sub>F</sub> ÷ [F⁻] = 1 + [H⁺] ÷ Kₐ = 33 ÷ 13 ≈ 2.53846</code> (nghịch đảo của phân số mol tự do <code>α<sub>F⁻</sub> = Kₐ ÷ (Kₐ + [H⁺]) = 13 ÷ 33</code>). Khi đó <b>tích số tan điều kiện</b> <code>K<sub>sp</sub>′</code> tính theo tổng nồng độ phân tích <code>C<sub>Ca</sub></code> và <code>C<sub>F</sub></code> là hằng số tại <code>pH = 3.00</code>:</p>
                    <div class="math-block"><code>K<sub>sp</sub>′ = C<sub>Ca</sub> · (C<sub>F</sub>)² = K<sub>sp</sub> · [α<sub>F(H)</sub>]²</code> = 3.90 × 10⁻¹¹ × (<span class="m-frac"><span class="num">33</span><span class="den">13</span></span>)² = 2.51308 × 10⁻¹⁰</div>

                    <p><b>Bước 2 (Giải trực tiếp như muối 1:2 không thủy phân 4S³ = K<sub>sp</sub>′):</b> Vì <code>C<sub>Ca</sub> = S</code> và <code>C<sub>F</sub> = 2S</code>, ta có ngay:</p>
                    <div class="math-block">4<code>S³ = K<sub>sp</sub>′</code> &nbsp; ⇒ &nbsp; <code>S</code> = ∛<span class="m-frac"><span class="num">2.51308 × 10⁻¹⁰</span><span class="den">4</span></span> = 3.9754 × 10⁻⁴ M = <b>0.398 mmol/L</b></div>

                    <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Hai cách dẫn tới cùng một biểu thức giải tích và đáp số <code>0.398 mmol/L</code>. Khi chỉ có axit đơn chức <code>HF</code>, Cách 1 rất tự nhiên; nhưng khi bạn gặp đề thi VChO / IChO về độ tan của muối <b>axit đa chức kết hợp tạo phức kim loại</b> (ví dụ hòa tan <code>Ca₃(PO₄)₂</code> hay <code>ZnNH₄PO₄</code> hoặc <code>PbS</code> trong dung dịch đệm có mặt EDTA, nơi cả cation lẫn anion đa nấc đều tham gia 3–4 cân bằng phụ!), phương pháp nhân các hệ số Ringbom <code>K<sub>sp</sub>′ = K<sub>sp</sub> · α<sub>M</sub><sup>a</sup> · α<sub>X</sub><sup>b</sup></code> của <b>Cách 2</b> rút ngắn 2 trang giấy biến đổi đại số xuống đúng 2 dòng công thức tổng quát!</p>
        `,
        finalAnswerHtml: "Độ tan của <code>CaF₂</code> ở <code>pH = 3.00</code> là <code>S = 0.398 mmol/L</code> (tăng <code>1.86</code> lần so với trong nước nguyên chất).",
        answerCalcHtml: "<code>α<sub>F(H)</sub> = 1 + (1.00×10⁻³ ÷ 6.50×10⁻⁴) = 2.53846 ⇒ S = ∛[3.90×10⁻¹¹ × (2.53846)² ÷ 4] = 3.9754×10⁻⁴ mol/L ≈ 0.398 mmol/L</code>.",
        answerVerifyHtml: "Trong nước trung tính <code>S₀ = ∛(3.90×10⁻¹¹ ÷ 4) = 0.2136 mmol/L</code>; ở <code>pH = 3.00</code> hệ số khuếch đại độ tan lý thuyết là <code>(α<sub>F(H)</sub>)<sup>2/3</sup> = (2.53846)<sup>2/3</sup> = 1.861</code> ⇒ <code>S = 0.2136 × 1.861 = 0.3975 ≈ 0.398 mmol/L</code> (khớp 100%).",
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Các bẫy đại số &amp; đơn vị kinh điển ở Bài 3 (Độ tan phụ thuộc pH)</div>
                    <ul>
                      <li><b>Bẫy 1 (Quên hệ số hợp thức 2 trong C<sub>F</sub> = 2S dẫn tới thiếu chia 4 trong S³):</b> Viết nhầm <code>[F⁻] + [HF] = S</code> nên giải <code>S³ = 3.90×10⁻¹¹ × 6.4438 = 2.513×10⁻¹⁰</code>, dẫn tới đáp số sai <code>S = 0.631 mmol/L</code> (lớn gấp <code>∛4 ≈ 1.59</code> lần đáp số đúng!).</li>
                      <li><b>Bẫy 2 (Quên bình phương thừa số (1 + [H⁺]/Kₐ)² khi thế vào [F⁻]²):</b> Chỉ nhân bậc nhất <code>3.90×10⁻¹¹ × 2.5385 ÷ 4</code> rồi khai căn bậc ba, dẫn tới đáp số sai <code>0.291 mmol/L</code>.</li>
                      <li><b>Bẫy 3 (Quên đổi đơn vị từ mol/L sang mmol/L hoặc khai căn bậc hai thay vì căn bậc ba):</b> Ghi nguyên <code>0.000398</code> vào ô yêu cầu <code>mmol/L</code>, hoặc bấm nhầm phím căn bậc hai <code>√(6.28×10⁻¹¹)</code> ra đáp số sai <code>0.0079 mmol/L</code>.</li>
                    </ul>
        `
      },

      exam4: {
        title: "Độ Rộng Cửa Sổ pH Tách Chọn Lọc Hoàn Toàn Ion Fe³⁺ Khỏi Dung Dịch Mg²⁺",
        exam: "Đề HSG Quốc Gia VChO Ngày 1 & IChO",
        twistSummary: "Bài toán thiết kế quy trình thủy luyện tách hai cation kim loại: tìm khoảng [pH(min), pH(max)] sao cho cation thứ nhất kết tủa hoàn toàn (≤ 10⁻⁶ M) trước khi cation thứ hai chạm ngưỡng kết tủa!",
        answerUnit: "",
        answerTolerance: {"value":5.67,"relTol":0.005,"absTol":0.02},
        answerPlaceholder: "Nhập độ rộng cửa sổ ΔpH (VD: 5.67)...",
        acceptedAnswers: ["5.67","5,67"],
        statementHtml: `
          <p>Một dung dịch thủy luyện quặng ở <code>25 °C</code> (<code>K<sub>w</sub> = 1.00 × 10⁻¹⁴</code>) chứa đồng thời hai cation kim loại <code>Fe³⁺ 0.0100 M</code> và <code>Mg²⁺ 0.100 M</code>. Cho tích số tan ở <code>25 °C</code>: <code>K<sub>sp</sub>(Fe(OH)₃) = 1.00 × 10⁻³⁸</code> và <code>K<sub>sp</sub>(Mg(OH)₂) = 1.00 × 10⁻¹¹</code>. Trong hóa học phân tích định lượng, một ion kim loại được xem là đã <b>kết tủa hoàn toàn</b> khi nồng độ còn lại của nó trong dung dịch giảm xuống <code>≤ 1.00 × 10⁻⁶ M</code>. Người ta điều chỉnh tăng dần <code>pH</code> của dung dịch (coi thể tích dung dịch không đổi) vào vùng cửa sổ <code>pH<sub>min</sub> ≤ pH &lt; pH<sub>max</sub></code> sao cho <code>Fe³⁺</code> đã kết tủa hoàn toàn thành <code>Fe(OH)₃</code> nhưng <code>Mg(OH)₂</code> vẫn chưa bắt đầu kết tủa.</p>
                    <p>Tính độ rộng cửa sổ tách chọn lọc <code>ΔpH = pH<sub>max</sub> − pH<sub>min</sub></code> (làm tròn đến 2 chữ số thập phân).</p>
        `,
        hints: [
          "Cận dưới <code>pH<sub>min</sub></code> là giá trị <code>pH</code> tại đó nồng độ <code>Fe³⁺</code> đã hạ xuống đúng ngưỡng kết tủa hoàn toàn <code>[Fe³⁺] = 1.00 × 10⁻⁶ M</code> (chứ KHÔNG phải nồng độ ban đầu <code>0.0100 M</code>!): tính <code>[OH⁻]₁ = ∛[K<sub>sp</sub>(Fe(OH)₃) ÷ 10⁻⁶]</code> rồi suy ra <code>pH<sub>min</sub></code>.",
          "Cận trên <code>pH<sub>max</sub></code> là giá trị <code>pH</code> tại đó <code>Mg(OH)₂</code> vừa chạm ngưỡng bắt đầu kết tủa từ nồng độ ban đầu <code>[Mg²⁺]₀ = 0.100 M</code>: tính <code>[OH⁻]₂ = √[K<sub>sp</sub>(Mg(OH)₂) ÷ 0.100]</code> rồi suy ra <code>pH<sub>max</sub></code>.",
          "Lấy hiệu số <code>ΔpH = pH<sub>max</sub> − pH<sub>min</sub></code>."
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Trong công nghệ thủy luyện quặng đa kim và hóa học phân tích định tính – định lượng, việc tách rời hoàn toàn tạp chất sắt (<code>Fe³⁺ 0.0100 M</code>) ra khỏi dung dịch muối magie giá trị (<code>Mg²⁺ 0.100 M</code>) chỉ bằng cách nâng dần độ <code>pH</code> dựa trên độ chênh lệch khổng lồ tới 27 bậc độ lớn giữa hai tích số tan: <code>K<sub>sp</sub>(Fe(OH)₃) = 10⁻³⁸</code> so với <code>K<sub>sp</sub>(Mg(OH)₂) = 10⁻¹¹</code>! Cái bẫy tư duy khiến rất nhiều thí sinh mất điểm ở bài toán thiết kế "cửa sổ pH tách chọn lọc" là nhầm lẫn giữa mốc <b>BẮT ĐẦU kết tủa</b> và mốc <b>KẾT TỦA HOÀN TOÀN</b> của ion thứ nhất: ở <code>pH = 2.00</code>, hạt <code>Fe(OH)₃</code> đầu tiên bắt đầu xuất hiện nhưng vẫn còn tới <code>99.99%</code> lượng <code>Fe³⁺</code> bơi tự do trong nước! Cửa sổ <i>tách hoàn toàn</i> chỉ thực sự mở cánh cửa dưới (<code>pH<sub>min</sub></code>) khi nồng độ <code>[Fe³⁺]</code> tự do đã bị ép tụt xuống ngưỡng định lượng <code>1.00 × 10⁻⁶ M</code>, và đóng cánh cửa trên (<code>pH<sub>max</sub></code>) ngay sát trước khoảnh khắc hạt <code>Mg(OH)₂</code> đầu tiên bắt đầu vẩn đục từ nồng độ gốc <code>[Mg²⁺]₀ = 0.100 M</code>!</p>
                    <ol>
                      <li><b>Mở khóa 1 (Định vị chính xác cận dưới pH<sub>min</sub> tại ngưỡng kết tủa hoàn toàn [Fe³⁺] = 1.00 × 10⁻⁶ M):</b> Không dùng nồng độ đầu <code>0.0100 M</code> của sắt, mà thay <code>[Fe³⁺]<sub>sót</sub> = 1.00 × 10⁻⁶ M</code> vào căn bậc ba <code>[OH⁻]₁ = ∛(10⁻³⁸ ÷ 10⁻⁶)</code>.</li>
                      <li><b>Mở khóa 2 (Định vị chính xác cận trên pH<sub>max</sub> tại ngưỡng bắt đầu kết tủa từ [Mg²⁺]₀ = 0.100 M):</b> Thay toàn bộ nồng độ đầu <code>0.100 M</code> của magie vào căn bậc hai <code>[OH⁻]₂ = √(10⁻¹¹ ÷ 0.100)</code> để đảm bảo chưa mất một hạt <code>Mg²⁺</code> nào.</li>
                      <li><b>Mở khóa 3 (Tính bề rộng cửa sổ vận hành ΔpH = pH<sub>max</sub> − pH<sub>min</sub> và kiểm chứng tại điểm giữa cửa sổ):</b> Trừ hai mốc pH giữ đủ phân số tối giản trước khi làm tròn đến 2 chữ số thập phân.</li>
                    </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Phân định rõ 2 mốc ranh giới của cửa sổ tách chọn lọc):</b> Xét dung dịch hỗn hợp hai cation ở <code>25 °C</code> (<code>K<sub>w</sub> = [H⁺][OH⁻] = 1.00 × 10⁻¹⁴ ⇒ pH + pOH = 14.00</code>, thể tích không đổi):</p>
                    <ul>
                      <li><b>Ion cần kết tủa tách sạch hoàn toàn (<code>Fe³⁺</code>):</b> Nồng độ ban đầu <code>[Fe³⁺]₀ = 0.0100 M</code>, tích số tan <code>K<sub>sp</sub>(Fe(OH)₃) = [Fe³⁺][OH⁻]³ = 1.00 × 10⁻³⁸</code>. Tiêu chuẩn đã kết tủa hoàn toàn đòi hỏi nồng độ còn lại trong dung dịch <code>[Fe³⁺] ≤ 1.00 × 10⁻⁶ M</code> (tức đã tách đi <code>≥ 99.99%</code> lượng sắt!).</li>
                      <li><b>Ion cần giữ nguyên hoàn toàn trong dung dịch (<code>Mg²⁺</code>):</b> Nồng độ ban đầu <code>[Mg²⁺]₀ = 0.100 M</code>, tích số tan <code>K<sub>sp</sub>(Mg(OH)₂) = [Mg²⁺][OH⁻]² = 1.00 × 10⁻¹¹</code>. Yêu cầu chưa bắt đầu kết tủa đòi hỏi <code>[Mg²⁺]₀ · [OH⁻]² &lt; K<sub>sp</sub>(Mg(OH)₂)</code>.</li>
                    </ul>
                    <p>✅ <b>Chốt Bước 1:</b> Biên dưới <code>pH<sub>min</sub></code> ứng với <code>[Fe³⁺] = 1.00 × 10⁻⁶ M</code> (kết thúc kết tủa sắt), còn biên trên <code>pH<sub>max</sub></code> ứng với <code>[Mg²⁺] = 0.100 M</code> (khởi phát kết tủa magie).</p>

                    <p><b>Bước 2 (Thiết lập biểu thức nồng độ [OH⁻] và pH tại hai biên pH<sub>min</sub>, pH<sub>max</sub>):</b></p>
                    <ul>
                      <li><b>Tại biên dưới <code>pH<sub>min</sub></code>:</b> Cân bằng <code>Fe(OH)₃(r)</code> <span class="chem-arrow"><span class="arr">⇌</span></span> <code>Fe³⁺ + 3OH⁻</code> đạt tới giới hạn định lượng <code>[Fe³⁺]<sub>cuối</sub> = 1.00 × 10⁻⁶ M</code>:</li>
                    </ul>
                    <div class="math-block"><code>[OH⁻]₁</code> = ∛<span class="m-frac"><span class="num">K<sub>sp</sub>(Fe(OH)₃)</span><span class="den">[Fe³⁺]<sub>cuối</sub></span></span>; &nbsp;&nbsp;&nbsp;&nbsp; <code>pH<sub>min</sub> = 14.00 + log₁₀([OH⁻]₁) = 14.00 − pOH₁</code></div>
                    <ul>
                      <li><b>Tại biên trên <code>pH<sub>max</sub></code>:</b> Dung dịch <code>Mg²⁺</code> ở nồng độ nguyên vẹn <code>[Mg²⁺]₀ = 0.100 M</code> vừa chạm sát mặt phẳng bão hòa <code>Mg(OH)₂(r)</code> <span class="chem-arrow"><span class="arr">⇌</span></span> <code>Mg²⁺ + 2OH⁻</code>:</li>
                    </ul>
                    <div class="math-block"><code>[OH⁻]₂</code> = √<span class="m-frac"><span class="num">K<sub>sp</sub>(Mg(OH)₂)</span><span class="den">[Mg²⁺]₀</span></span>; &nbsp;&nbsp;&nbsp;&nbsp; <code>pH<sub>max</sub> = 14.00 + log₁₀([OH⁻]₂) = 14.00 − pOH₂</code></div>
                    <p>✅ <b>Chốt Bước 2:</b> Nếu <code>pH<sub>min</sub> &lt; pH<sub>max</sub></code>, hai quá trình kết tủa tách rời hoàn toàn và độ rộng cửa sổ pH an toàn bằng <code>ΔpH = pH<sub>max</sub> − pH<sub>min</sub></code>.</p>

                    <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính tường minh giá trị <code>pH<sub>min</sub></code>:</p>
                    <div class="math-block"><code>[OH⁻]₁</code> = ∛<span class="m-frac"><span class="num">1.00 × 10⁻³⁸</span><span class="den">1.00 × 10⁻⁶</span></span> = ∛(1.00 × 10⁻³²) = 10<sup>−32/3</sup> M<br/>⇒ <code>pOH₁</code> = −log₁₀(10<sup>−32/3</sup>) = <span class="m-frac"><span class="num">32</span><span class="den">3</span></span> ≈ 10.6667 &nbsp; ⇒ &nbsp; <code>pH<sub>min</sub></code> = 14.00 − <span class="m-frac"><span class="num">32</span><span class="den">3</span></span> = <span class="m-frac"><span class="num">10</span><span class="den">3</span></span> ≈ 3.3333</div>
                    <p>Tính tường minh giá trị <code>pH<sub>max</sub></code>:</p>
                    <div class="math-block"><code>[OH⁻]₂</code> = √<span class="m-frac"><span class="num">1.00 × 10⁻¹¹</span><span class="den">0.100</span></span> = √(1.00 × 10⁻¹⁰) = 1.00 × 10⁻⁵ M<br/>⇒ <code>pOH₂</code> = −log₁₀(1.00 × 10⁻⁵) = 5.0000 &nbsp; ⇒ &nbsp; <code>pH<sub>max</sub></code> = 14.00 − 5.0000 = 9.0000</div>
                    <p>Vì <code>3.3333 &lt; 9.0000</code>, tồn tại cửa sổ tách chọn lọc rất rộng <code>3.33 ≤ pH &lt; 9.00</code> có bề rộng là:</p>
                    <div class="math-block"><code>ΔpH = pH<sub>max</sub> − pH<sub>min</sub></code> = 9.0000 − <span class="m-frac"><span class="num">10</span><span class="den">3</span></span> = <span class="m-frac"><span class="num">17</span><span class="den">3</span></span> ≈ 5.6667 ≈ <b>5.67</b></div>
                    <p>✅ <b>Chốt Bước 3:</b> Làm tròn đến 2 chữ số thập phân, độ rộng cửa sổ pH tách chọn lọc hoàn toàn là <code>ΔpH = 5.67</code>.</p>

                    <p><b>Bước 4 (Thử lại tại điểm vận hành công nghiệp pH = 6.00 &amp; Kết luận):</b></p>
                    <ul>
                      <li><b>Kiểm chứng thực tế tại tâm cửa sổ <code>pH = 6.00</code> (<code>[OH⁻] = 1.00 × 10⁻⁸ M</code>):</b> Nồng độ sắt còn sót trong nước lọc chỉ là <code>[Fe³⁺] = 10⁻³⁸ ÷ (10⁻⁸)³ = 1.00 × 10⁻¹⁴ M ≪ 10⁻⁶ M</code> (sắt đã bị loại bỏ tuyệt đối!); trong khi tích số ion của magie mới là <code>Q<sub>sp</sub>(Mg(OH)₂) = 0.100 × (10⁻⁸)² = 1.00 × 10⁻¹⁷ ≪ K<sub>sp</sub> = 10⁻¹¹</code> (nhỏ hơn một triệu lần ngưỡng kết tủa, bảo toàn <code>100%</code> lượng <code>Mg²⁺</code>!).</li>
                      <li><b>Ứng dụng công nghệ thủy luyện:</b> Cửa sổ rộng <code>5.67</code> đơn vị pH cho phép nhà máy chỉ cần khuấy trực tiếp bột <code>MgO</code> hoặc <code>MgCO₃</code> (tự đệm pH quanh <code>5.5 – 7.5</code> mà không đưa bất kỳ ion lạ nào vào dung dịch!) để kết tủa lọc sạch hoàn toàn tạp chất sắt.</li>
                    </ul>
                    <p>Vậy độ rộng cửa sổ pH tách chọn lọc là <b><code>ΔpH = 5.67</code></b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Biến đổi giải tích trực tiếp hiệu ΔpH = ΔpOH khử hoàn toàn tích số ion của nước K<sub>w</sub>):</b> Từ hệ thức <code>pH = pK<sub>w</sub> − pOH</code> ở bất kỳ nhiệt độ nào, khi lấy hiệu hai giá trị pH, hằng số tự phân li của nước <code>pK<sub>w</sub></code> tự động triệt tiêu hoàn toàn:</p>
                    <div class="math-block"><code>ΔpH = pH<sub>max</sub> − pH<sub>min</sub> = (pK<sub>w</sub> − pOH₂) − (pK<sub>w</sub> − pOH₁) = pOH₁ − pOH₂</code></div>

                    <p><b>Bước 2 (Lấy logarit trực tiếp hai biểu thức pK<sub>sp</sub> để rút phân số chính xác 17/3):</b> Từ <code>pK<sub>sp</sub>(Fe(OH)₃) = pFe<sub>cuối</sub> + 3·pOH₁</code> (<code>38.00 = 6.00 + 3·pOH₁ ⇒ pOH₁ = 32/3</code>) và <code>pK<sub>sp</sub>(Mg(OH)₂) = pMg₀ + 2·pOH₂</code> (<code>11.00 = 1.00 + 2·pOH₂ ⇒ pOH₂ = 5.00</code>):</p>
                    <div class="math-block"><code>ΔpH = pOH₁ − pOH₂</code> = <span class="m-frac"><span class="num">38.00 − 6.00</span><span class="den">3</span></span> − <span class="m-frac"><span class="num">11.00 − 1.00</span><span class="den">2</span></span> = <span class="m-frac"><span class="num">32</span><span class="den">3</span></span> − 5 = <span class="m-frac"><span class="num">17</span><span class="den">3</span></span> ≈ <b>5.67</b></div>

                    <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cả hai cách đều cho phân số tối giản chính xác <code>17/3 ≈ 5.67</code>. <b>Cách 2</b> không những giảm một nửa số phép bấm máy (không cần trừ qua trung gian <code>14.00</code> hai lần nên loại bỏ sai số làm tròn kép), mà còn chỉ ra một sự thật hóa lý sâu sắc cho các đề thi IChO công nghiệp: <b>bề rộng cửa sổ <code>ΔpH</code> hoàn toàn độc lập với <code>K<sub>w</sub></code></b> (khi bể thủy luyện vận hành ở <code>75 °C</code> nơi <code>pK<sub>w</sub> ≈ 12.70 ≠ 14.00</code>, cả hai biên <code>pH<sub>min</sub></code> và <code>pH<sub>max</sub></code> cùng tịnh tiến song song, còn bề rộng <code>pOH₁ − pOH₂</code> tính trực tiếp từ <code>pK<sub>sp</sub></code> không hề mắc lỗi dùng nhầm con số <code>14.00</code> của <code>25 °C</code>!).</p>
        `,
        finalAnswerHtml: "Độ rộng cửa sổ pH tách chọn lọc hoàn toàn <code>Fe³⁺</code> khỏi <code>Mg²⁺</code> là <code>ΔpH = 5.67</code> (vùng <code>pH</code> từ <code>3.33</code> đến <code>9.00</code>).",
        answerCalcHtml: "<code>pOH₁ = (38 − 6) ÷ 3 = 32/3 ⇒ pH<sub>min</sub> = 3.3333</code>; <code>pOH₂ = (11 − 1) ÷ 2 = 5.00 ⇒ pH<sub>max</sub> = 9.0000 ⇒ ΔpH = 9.0000 − 3.3333 = 17/3 ≈ 5.67</code>.",
        answerVerifyHtml: "Trên trục pH: <code>Fe(OH)₃</code> bắt đầu tủa ở <code>pH = 2.00</code>, tủa hoàn toàn (<code>10⁻⁶ M</code>) ở <code>pH<sub>min</sub> = 3.33</code>; <code>Mg(OH)₂</code> bắt đầu tủa ở <code>pH<sub>max</sub> = 9.00</code> và tủa hoàn toàn ở <code>pH = 11.50</code> ⇒ khoảng tách sạch hoàn toàn <code>[3.33; 9.00)</code> rộng đúng <code>5.67</code> đơn vị.",
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Các bẫy sai lầm phổ biến nhất ở Bài 4 (Cửa sổ pH tách chọn lọc cation)</div>
                    <ul>
                      <li><b>Bẫy 1 (Tính nhầm pH<sub>min</sub> tại điểm Fe(OH)₃ BẮT ĐẦU kết tủa từ 0.0100 M thay vì KẾT TỦA HOÀN TOÀN tại 10⁻⁶ M):</b> Thay <code>[Fe³⁺]₀ = 10⁻² M</code> ra <code>pOH₁ = 36/3 = 12.00 ⇒ pH<sub>bắt đầu</sub> = 2.00</code>, rồi lấy <code>9.00 − 2.00</code> dẫn tới đáp số sai <code>ΔpH = 7.00</code> (tại <code>pH = 2.5</code> nằm trong khoảng sai này, phần lớn sắt vẫn chưa kết tủa!).</li>
                      <li><b>Bẫy 2 (Áp nhầm ngưỡng 10⁻⁶ M cho cả Mg²⁺ ở biên trên pH<sub>max</sub>):</b> Thay <code>[Mg²⁺] = 10⁻⁶ M</code> thay vì <code>[Mg²⁺]₀ = 0.100 M</code> làm <code>pH<sub>max</sub></code> vọt lên <code>11.50</code> (dẫn tới đáp số sai <code>8.17</code> — khi đó toàn bộ sản phẩm <code>Mg²⁺</code> cũng đã rớt hết xuống bùn thải cùng với sắt!).</li>
                      <li><b>Bẫy 3 (Quên đổi từ pOH sang pH ở một trong hai biên hoặc khai căn sai bậc 2 và bậc 3):</b> Nhầm <code>Fe(OH)₃</code> thành căn bậc hai hoặc lấy thẳng <code>pOH₁ = 10.67</code> trừ <code>pH<sub>max</sub> = 9.00</code> ra sai <code>1.67</code>.</li>
                    </ul>
        `
      }
    },

    /* ======================================================================
       405: THỦY PHÂN PEPTIT, VÒNG HAWORTH ĐƯỜNG & TỔNG HỢP HỮU CƠ ĐA BƯỚC
       ====================================================================== */
    {
      id: 405,
      grade: 4,
      domain: "org",
      curriculumRank: 5,
      traditions: ["vn","uk_eu","intl"],
      topic: "Chuyên đề 05: Giải Trình Tự Peptit Bằng Enzyme, Vòng Haworth Cacbohidrat & Tổng Hợp Đa Bước",
      shortTitle: "Thủy Phân Peptit, Vòng Haworth Đường & Tổng Hợp Hữu Cơ Đa Bước",
      title: "Giải Mã Trình Tự Hexapeptit Sinh Học Bằng Thoái Phân Edman, Trypsin & Chymotrypsin",
      exam: "IChO Competition & Đề HSG Quốc Gia VChO Ngày 2",
      stars: 5,
      vizId: "chem_405_peptid",
      vizTitle: "Bản Đồ Cắt Chọn Lọc Liên Kết Peptit (Edman / Trypsin / Chymotrypsin) & Vòng Haworth Anome",
      vizGuideHtml: "Nhấp chọn chế độ <b>Giải Trình Tự Peptit</b> hoặc <b>Quay Hỗ Biến Vòng Haworth</b> và kéo thanh trượt tiến trình để quan sát nhát cắt đặc hiệu đầu C của <code>Lys, Phe</code> và cân bằng mở–đóng vòng <code>α ↔ β</code>.",
      answerUnit: "",
      answerPlaceholder: "Nhập mã 6 chữ số trình tự từ đầu N đến đầu C...",
      acceptedAnswers: ["364251"],
      statementHtml: `
        <p>Một hexapeptit mạch hở <code>X</code> được tạo thành từ <code>6</code> gốc α-amino axit khác nhau gồm: <code>Gly</code>, <code>Ala</code>, <code>Val</code>, <code>Lys</code>, <code>Glu</code> và <code>Phe</code>. Để xác định trình tự chính xác từ <b>đầu N</b> (mang nhóm <code>–NH₂</code> tự do) đến <b>đầu C</b> (mang nhóm <code>–COOH</code> tự do), người ta thực hiện 4 thí nghiệm sinh hóa đặc hiệu:</p>
                <p>1) <b>Thoái phân Edman</b> (với phenyl isothioxianat <code>C₆H₅–N=C=S</code> cắt chọn lọc duy nhất amino axit ở đầu <b>N</b>) thu được dẫn xuất PTH của <b><code>Val</code></b>.<br/>2) Thủy phân <code>X</code> bằng enzyme <b>Trypsin</b> (chỉ cắt liên kết peptit ở phía nhóm cacboxyl <code>–CO–</code> của amino axit kiềm <code>Lys</code> hoặc <code>Arg</code>) thu được hai mảnh tripeptit <code>T₁</code> và <code>T₂</code>.<br/>3) Thủy phân <code>X</code> bằng enzyme <b>Chymotrypsin</b> (chỉ cắt liên kết peptit ở phía nhóm cacboxyl <code>–CO–</code> của amino axit thơm <code>Phe, Tyr, Trp</code>) thu được một đipeptit <code>C₁</code> (có chứa <code>Val</code>) và một tetrapeptit <code>C₂</code>.<br/>4) Thủy phân axit không hoàn toàn mảnh <code>T₂</code> thu được hỗn hợp chứa hai đipeptit <code>Ala–Glu</code> và <code>Glu–Gly</code>.</p>
                <p>Gán mã chữ số cho 6 amino axit theo thứ tự: <code>Gly = 1</code>, <code>Ala = 2</code>, <code>Val = 3</code>, <code>Lys = 4</code>, <code>Glu = 5</code>, <code>Phe = 6</code>.</p>
                <p>Hãy xác định mã số gồm 6 chữ số biểu diễn đúng trình tự từ <b>đầu N đến đầu C</b> của hexapeptit <code>X</code>.</p>
      `,
      hints: [
        "Đánh số 6 ô vị trí của chuỗi peptit từ trái (đầu N) sang phải (đầu C): <code>[1]–[2]–[3]–[4]–[5]–[6]</code>. Thí nghiệm (1) khóa cứng ô <code>[1] = Val (3)</code>!",
        "Enzyme <b>Trypsin</b> cắt ở phía sau (phía đầu C) của <code>Lys</code> chia mạch 6 thành hai mảnh tripeptit <code>3 + 3</code> (tức cắt giữa ô <code>[3]</code> và ô <code>[4]</code>) ⇒ Ô <code>[3]</code> bắt buộc phải là <code>Lys (4)</code>!",
        "Enzyme <b>Chymotrypsin</b> cắt ở phía sau của <code>Phe</code> tạo mảnh đipeptit <code>C₁</code> chứa <code>Val</code> (tức mảnh <code>[1]–[2]</code>, cắt giữa <code>[2]</code> và <code>[3]</code>) ⇒ Ô <code>[2]</code> là <code>Phe (6)</code>! Ghép nốt mảnh <code>T₂ = [4]–[5]–[6]</code> từ dữ kiện <code>Ala–Glu</code> chồng lấp với <code>Glu–Gly</code>!"
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Giải mã cấu trúc bậc một (trình tự amino axit) của một chuỗi peptit sinh học là bài toán thám tử phân tử kinh điển từng mang về giải Nobel Hóa học cho Frederick Sanger: vì thủy phân hoàn toàn chỉ cho biết "túi gạch gồm những viên nào" mà làm mất sạch thứ tự sắp xếp, các nhà hóa sinh phải dùng những "con dao mổ phân tử" cắt chọn lọc tại các mối nối đặc hiệu rồi <b>ghép chồng lấp các mảnh vỡ</b> (<i>overlapping fragments</i>). Toàn bộ bài toán xoay quanh hai quy tắc hóa lập thể – cơ chế không được phép sai lệch một ly: thứ nhất, chuỗi peptit luôn có tính định hướng nghiêm ngặt từ <b>đầu N bên trái</b> (nhóm <code>–NH₂</code> tự do) sang <b>đầu C bên phải</b> (nhóm <code>–COOH</code> tự do), nên đipeptit <code>Ala–Glu</code> hoàn toàn khác <code>Glu–Ala</code>; thứ hai, túi hoạt động của cả hai enzyme <i>endopeptidase</i> (<b>Trypsin</b> nhận diện mạch nhánh bazơ tích điện dương của <code>Lys, Arg</code>; <b>Chymotrypsin</b> nhận diện vòng thơm kỵ nước của <code>Phe, Tyr, Trp</code>) đều định vị gốc đặc hiệu vào hốc <code>S₁</code> rồi cắt liên kết amid ở <b>ngay phía bên phải (phía cacboxyl <code>–CO–</code>)</b> của gốc đó! Bất kỳ sự nhầm lẫn nào sang cắt phía đầu N sẽ đảo lộn toàn bộ bản đồ chuỗi.</p>
                  <ol>
                    <li><b>Mở khóa 1 (Dựng khung 6 ô tọa độ [1]–[2]–[3]–[4]–[5]–[6] từ đầu N sang đầu C và ghim mốc đầu N):</b> Dùng kết quả thoái phân Edman với <code>C₆H₅–N=C=S</code> để khóa cứng ô đầu tiên <code>[1] = Val (3)</code>.</li>
                    <li><b>Mở khóa 2 (Định vị tọa độ của Lys và Phe từ kích thước mảnh cắt Trypsin &amp; Chymotrypsin):</b> Nhát cắt bên phải <code>Lys</code> chia mạch 6 thành <code>3 + 3</code> khóa cứng <code>[3] = Lys (4)</code>; nhát cắt bên phải <code>Phe</code> tách mảnh 2 gốc chứa <code>Val</code> khóa cứng <code>[2] = Phe (6)</code>.</li>
                    <li><b>Mở khóa 3 (Khôi phục nửa sau T₂ = [4]–[5]–[6] bằng kỹ thuật chồng lấp đipeptit và mã hóa 6 chữ số):</b> Nối <code>Ala–Glu</code> với <code>Glu–Gly</code> qua mắt xích chung <code>Glu</code> để hoàn tất toàn chuỗi và kiểm chứng ngược trên cả 4 thí nghiệm.</li>
                  </ol>
      `,
      solutions: [
        {
          tab: "Cách 1: Định vị tọa độ nhát cắt Enzyme ★",
          title: "Suy luận tuần tự từng vị trí [1] → [6] dựa trên tính đặc hiệu đầu C của Protease",
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Thiết lập hệ trục định hướng N → C &amp; Quy tắc đặc hiệu hóa sinh):</b> Biểu diễn hexapeptit mạch hở <code>X</code> theo quy ước chuẩn IUPAC từ đầu N (trái) sang đầu C (phải): <code>H₂N–[1]–[2]–[3]–[4]–[5]–[6]–COOH</code> gồm đúng 6 gốc khác nhau <code>{Gly(1), Ala(2), Val(3), Lys(4), Glu(5), Phe(6)}</code>:</p>
                      <ul>
                        <li><b>Thí nghiệm (1) — Thoái phân Edman (<code>C₆H₅–N=C=S</code>):</b> Thuốc thử cộng nucleophin chọn lọc vào nhóm <code>–NH₂</code> tự do duy nhất ở đầu mạch rồi đóng vòng tách riêng gốc số <code>[1]</code> dưới dạng dẫn xuất phenylthiohydantoin (PTH) của <code>Val</code>.</li>
                        <li><b>Thí nghiệm (2) — Enzyme Trypsin:</b> Chỉ thủy phân liên kết peptit ở phía đầu C (<code>–CO–↓NH–</code>) của amino axit kiềm <code>Lys</code> hoặc <code>Arg</code>. Trong 6 gốc của <code>X</code> chỉ có duy nhất <code>1</code> gốc kiềm là <code>Lys</code>, cắt tạo hai tripeptit <code>T₁</code> (3 gốc) và <code>T₂</code> (3 gốc).</li>
                        <li><b>Thí nghiệm (3) — Enzyme Chymotrypsin:</b> Chỉ thủy phân liên kết peptit ở phía đầu C (<code>–CO–↓NH–</code>) của amino axit thơm <code>Phe, Tyr, Trp</code>. Trong <code>X</code> chỉ có duy nhất <code>1</code> gốc thơm là <code>Phe</code>, cắt tạo một đipeptit <code>C₁</code> (2 gốc, chứa <code>Val</code>) và một tetrapeptit <code>C₂</code> (4 gốc).</li>
                        <li><b>Thí nghiệm (4) — Thủy phân axit không hoàn toàn <code>T₂</code>:</b> Tạo hai đipeptit định hướng <code>Ala–Glu</code> và <code>Glu–Gly</code>.</li>
                      </ul>
                      <p>✅ <b>Chốt Bước 1:</b> Mỗi enzyme Trypsin và Chymotrypsin chỉ thực hiện đúng 1 nhát cắt nội mạch ở ngay bên phải của <code>Lys</code> và bên phải của <code>Phe</code>.</p>

                      <p><b>Bước 2 (Xác lập chính xác 3 vị trí nửa đầu N [1]–[2]–[3] từ Thí nghiệm 1, 2 và 3):</b></p>
                      <ul>
                        <li><b>Từ Thí nghiệm (1):</b> Gốc đầu N bắt buộc là <code>[1] = Val</code> (mã <code>3</code>).</li>
                        <li><b>Từ Thí nghiệm (2):</b> Để một nhát cắt duy nhất chia chuỗi <code>[1]–[2]–[3]–[4]–[5]–[6]</code> thành hai mảnh tripeptit đều có 3 gốc, vị trí đứt gãy bắt buộc phải nằm giữa ô <code>[3]</code> và ô <code>[4]</code>:</li>
                      </ul>
                      <div class="math-block"><code>H₂N–[1]–[2]–[3] ↓ [4]–[5]–[6]–COOH</code> &nbsp; ⇒ &nbsp; <code>T₁ = [1]–[2]–[3]</code> &nbsp; và &nbsp; <code>T₂ = [4]–[5]–[6]</code></div>
                      <ul>
                        <li>Vì Trypsin cắt ở bên phải của <code>Lys</code> nên gốc đứng ngay sát bên trái vết cắt phải là <code>[3] = Lys</code> (mã <code>4</code>). Đồng thời vì <code>T₁</code> chứa đầu N (<code>Val</code>), nên mảnh 3 gốc còn lại <code>T₂</code> chính là nửa đầu C <code>[4]–[5]–[6]</code>!</li>
                        <li><b>Từ Thí nghiệm (3):</b> Một nhát cắt duy nhất chia chuỗi 6 gốc thành mảnh 2 gốc và mảnh 4 gốc chỉ có thể cắt ở <code>[2]↓[3]</code> hoặc <code>[4]↓[5]</code>. Vì mảnh đipeptit <code>C₁</code> chứa <code>Val</code> (vốn đang đứng ở ô <code>[1]</code>!), vết cắt của Chymotrypsin bắt buộc nằm giữa ô <code>[2]</code> và ô <code>[3]</code> (<code>C₁ = [1]–[2]</code>, <code>C₂ = [3]–[4]–[5]–[6]</code>). Do Chymotrypsin cắt ở bên phải của <code>Phe</code> nên ô <code>[2] = Phe</code> (mã <code>6</code>)!</li>
                      </ul>
                      <p>✅ <b>Chốt Bước 2:</b> Ba vị trí đầu tiên từ đầu N đã được khóa cứng là <code>T₁ = Val–Phe–Lys</code> (ứng với 3 chữ số đầu <code>364</code>).</p>

                      <p><b>Bước 3 (Ghép chồng lấp mảnh T₂ = [4]–[5]–[6] &amp; Chuyển đổi sang mã số 6 chữ số):</b> Ba gốc còn lại nằm trong tripeptit <code>T₂ = [4]–[5]–[6]</code> là tập hợp <code>{Gly, Ala, Glu}</code>. Theo Thí nghiệm (4), cắt không hoàn toàn <code>T₂</code> thu được hai đipeptit <code>H₂N–Ala–Glu–COOH</code> (cho biết <code>Ala</code> đứng liền trước <code>Glu</code>) và <code>H₂N–Glu–Gly–COOH</code> (cho biết <code>Glu</code> đứng liền trước <code>Gly</code>). Xếp chồng lấp hai mảnh qua gốc trung tâm <code>Glu</code>:</p>
                      <div class="math-block"><code>Ala — Glu</code><br/>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code>Glu — Gly</code> &nbsp; ⇒ &nbsp; <code>T₂ = Ala–Glu–Gly</code> &nbsp; (vị trí <code>[4] = Ala, [5] = Glu, [6] = Gly</code>)</div>
                      <p>Ráp nối <code>T₁</code> và <code>T₂</code> theo đúng chiều từ đầu N đến đầu C và đối chiếu bảng mã <code>(Gly=1, Ala=2, Val=3, Lys=4, Glu=5, Phe=6)</code>:</p>
                      <div class="math-block"><code>X = H₂N–Val(3)–Phe(6)–Lys(4)–Ala(2)–Glu(5)–Gly(1)–COOH</code> &nbsp; ⇒ &nbsp; Mã số: <b>364251</b></div>
                      <p>✅ <b>Chốt Bước 3:</b> Trình tự đầy đủ của hexapeptit <code>X</code> là <code>Val–Phe–Lys–Ala–Glu–Gly</code>, mã số <code>364251</code>.</p>

                      <p><b>Bước 4 (Thử lại toàn diện trên cả 4 thí nghiệm độc lập &amp; Kiểm tra ngoại lệ Proline):</b></p>
                      <ul>
                        <li><b>Đối chiếu ngược 4 phép thử:</b> Với <code>Val–Phe–Lys–Ala–Glu–Gly</code>: (1) Đầu N tự do là <code>Val</code> → Edman cho PTH-<code>Val</code> (khớp!); (2) Sau <code>Lys</code> là <code>Ala</code> (không phải <code>Pro</code> nên cắt bình thường) → Trypsin cho <code>Val–Phe–Lys</code> + <code>Ala–Glu–Gly</code> (hai tripeptit, khớp!); (3) Sau <code>Phe</code> là <code>Lys</code> → Chymotrypsin cho <code>Val–Phe</code> (đipeptit chứa <code>Val</code>) + <code>Lys–Ala–Glu–Gly</code> (tetrapeptit, khớp!); (4) <code>Ala–Glu–Gly</code> thủy phân một phần cho <code>Ala–Glu</code> và <code>Glu–Gly</code> (khớp 100%!).</li>
                      </ul>
                      <p>Vậy mã số 6 chữ số biểu diễn trình tự hexapeptit <code>X</code> là <b><code>364251</code></b>.</p>
          `
        },
        {
          tab: "Cách 2: Ma trận giao tập hợp mảnh",
          title: "Phương pháp đại số giao tập hợp mảnh Sanger (Fragment Overlap Set Intersection)",
          bodyHtml: `
            <p><b>Bước 1 (Dựng tập hợp cấu tử từng mảnh từ dưới lên từ dữ kiện thủy phân axit):</b> Thí nghiệm (4) xác lập ngay lập tức mảnh tripeptit <code>T₂ = Ala–Glu–Gly</code> (gồm 3 gốc <code>{Ala, Glu, Gly}</code> và không chứa <code>Lys</code>!). Lấy phần bù trong tổng 6 gốc của <code>X</code>, mảnh tripeptit kia bắt buộc chứa tập <code>T₁ = {Val, Phe, Lys}</code>. Vì <code>T₁</code> chứa <code>Lys</code> (điểm cắt đầu C của Trypsin) và chứa <code>Val</code> (đầu N của toàn chuỗi theo Edman), ta suy ra ngay mà không cần đếm ô: <code>T₁</code> đứng ở nửa đầu N, <code>T₂</code> đứng ở nửa đầu C, và <code>T₁</code> có đầu N là <code>Val</code>, đầu C là <code>Lys</code> ⇒ <code>T₁ = Val–Phe–Lys</code>!</p>

                      <p><b>Bước 2 (Kiểm chứng giao tập hợp với mảnh cắt Chymotrypsin C₁ và C₂):</b> Lấy giao của tập tiền tố <code>T₁</code> với mảnh đipeptit <code>C₁</code> (chứa <code>Val</code> và kết thúc bởi gốc thơm <code>Phe</code>):</p>
                      <div class="math-block"><code>C₁ = Val–Phe</code>; &nbsp;&nbsp; <code>T₁ = Val–Phe–Lys</code>; &nbsp;&nbsp; <code>T₂ = Ala–Glu–Gly</code><br/>⇒ Hàn nối chồng lấp qua <code>C₂ = Lys–Ala–Glu–Gly</code>: &nbsp; <code>X = Val–Phe–Lys–Ala–Glu–Gly</code> &nbsp; ⇒ &nbsp; <b>364251</b></div>

                      <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Hai cách độc lập dẫn tới duy nhất trình tự <code>Val–Phe–Lys–Ala–Glu–Gly (364251)</code>. Với peptit ngắn 5–6 gốc, Cách 1 (đánh số ô tọa độ) rất trực quan; nhưng trong các bài thi IChO và VChO Ngày 2 khảo sát <b>nonapeptit hoặc dodecapeptit (9 – 12 gốc)</b> có nhiều gốc <code>Lys, Arg, Phe, Tyr, Met</code> tạo ra 4–5 mảnh rời chưa biết mảnh nào đứng trước mảnh nào, phương pháp <b>dựng mảnh con rồi lấy giao chồng lấp tập hợp của Cách 2</b> là thuật toán chuẩn duy nhất để lắp ráp toàn mạch không bao giờ bị rẽ nhánh thử-sai!</p>
          `
        }
      ],
      finalAnswerHtml: "Trình tự của hexapeptit <code>X</code> là <code>Val–Phe–Lys–Ala–Glu–Gly</code>, ứng với mã số <code>364251</code>.",
      answerCalcHtml: "<code>[1] = Val (3)</code> (Edman); <code>[3] = Lys (4)</code> (Trypsin 3+3); <code>[2] = Phe (6)</code> (Chymotrypsin 2+4 có Val); <code>[4]–[5]–[6] = Ala(2)–Glu(5)–Gly(1)</code> <code>⇒ 364251</code>.",
      answerVerifyHtml: "Kiểm chứng toàn bộ nhát cắt trên <code>Val–Phe–Lys–Ala–Glu–Gly</code>: đầu N = <code>Val</code> ✓; cắt sau <code>Lys</code> → <code>Val–Phe–Lys</code> (3) + <code>Ala–Glu–Gly</code> (3) ✓; cắt sau <code>Phe</code> → <code>Val–Phe</code> (2, chứa Val) + <code>Lys–Ala–Glu–Gly</code> (4) ✓; cắt <code>T₂</code> → <code>Ala–Glu</code> + <code>Glu–Gly</code> ✓.",
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy hóa sinh kinh điển trong Giải trình tự Peptit (VChO / IChO)</div>
                  <ul>
                    <li><b>Bẫy 1 (Cắt nhầm ở phía đầu N thay vì đầu C của Lys và Phe):</b> Tưởng Trypsin cắt trước <code>Lys</code> (giữa <code>[3]↓[4]</code> làm <code>[4] = Lys</code>) và Chymotrypsin cắt trước <code>Phe</code> (giữa <code>[2]↓[3]</code> làm <code>[3] = Phe</code>), dẫn tới trình tự sai hoàn toàn (ví dụ mã sai <code>326451</code>). Luôn nhớ: Trypsin, Chymotrypsin và <code>CNBr</code> đều cắt ở <b>bên phải (đầu C)</b>!</li>
                    <li><b>Bẫy 2 (Đọc ngược chiều đipeptit Ala–Glu và Glu–Gly thành Gly–Glu–Ala):</b> Viết ngược mảnh <code>T₂</code> từ phải qua trái thành <code>Gly–Glu–Ala</code> (<code>152</code>), dẫn tới mã đáp số sai <code>364152</code>!</li>
                    <li><b>Bẫy 3 (Quên quy tắc ức chế lập thể của Proline trong đề nâng cao):</b> Nếu liên kết sau gốc nhận diện là <code>–Lys–Pro–</code> hoặc <code>–Phe–Pro–</code> thì vòng pyrrolidine cứng của Proline ngăn cản cả Trypsin lẫn Chymotrypsin cắt liên kết đó.</li>
                  </ul>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Nếu <code>Lys</code> hoặc <code>Phe</code> tình cờ nằm ở chính <b>đầu C cuối cùng</b> (ô <code>#6</code>) của toàn chuỗi peptit thì enzyme tương ứng sẽ <i>không tạo ra mảnh cắt nào</i> vì sau ô <code>#6</code> không còn liên kết peptit — đây chính là dấu hiệu vàng để nhận diện amino axit đầu C khi không dùng Carboxypeptidase!</p>
      `,

      exam2: {
        title: "Cân Bằng Quay Hỗ Biến (Mutarotation) Giữa Hai Anome α Và β Của Vòng Haworth D-Glucozơ",
        exam: "UKChO & HSG Quốc Gia VChO",
        twistSummary: "Giải thích và định lượng tỉ lệ đồng phân anome α / β trong dung dịch nước thông qua góc quay cực riêng cân bằng của hệ hai vòng piranozơ Haworth.",
        answerUnit: "%",
        answerTolerance: {"value":63.6,"relTol":0.005,"absTol":0.2},
        answerPlaceholder: "Nhập % số mol dạng β-D-glucopiranozơ (VD: 63.6)...",
        acceptedAnswers: ["63.6","63,6"],
        statementHtml: `
          <p>Trong dung dịch nước ở <code>25 °C</code>, D-glucozơ tồn tại chủ yếu ở hai dạng vòng 6 cạnh <i>piranozơ</i> (biểu diễn trên công thức <b>Haworth</b>) khác nhau về cấu hình tại cacbon anome <code>C1</code>: đồng phân <code>α-D-glucopiranozơ</code> (nhóm <code>–OH</code> ở <code>C1</code> hướng xuống dưới mặt phẳng vòng Haworth, có góc quay cực riêng <code>[α]<sub>α</sub> = +112.2°</code>) và đồng phân <code>β-D-glucopiranozơ</code> (nhóm <code>–OH</code> ở <code>C1</code> hướng lên trên mặt phẳng vòng Haworth, bền hơn về mặt lập thể, có góc quay cực riêng <code>[α]<sub>β</sub> = +18.7°</code>). Hai dạng này chuyển hóa qua lại với nhau thông qua một lượng vết không đáng kể (<code>&lt; 0.01%</code>) dạng anđehit mạch hở cho tới khi góc quay cực riêng của dung dịch dừng ổn định ở giá trị cân bằng <code>[α]<sub>cb</sub> = +52.7°</code>.</p>
                    <p>Tính phần trăm số mol của đồng phân <b><code>β-D-glucopiranozơ</code></b> trong hỗn hợp cân bằng ở <code>25 °C</code> (theo đơn vị <code>%</code>, làm tròn đến 1 chữ số thập phân).</p>
        `,
        hints: [
          "Bỏ qua lượng vết <code>&lt; 0.01%</code> dạng mạch hở và vòng furanozơ: gọi <code>x</code> là phần mol của dạng <code>β</code> (<code>0 &lt; x &lt; 1</code>), thì phần mol của dạng <code>α</code> là <code>(1 − x)</code>.",
          "Góc quay cực riêng của hỗn hợp là trung bình cộng gia quyền theo phần mol (hoặc phần khối lượng, hai đại lượng trùng nhau vì <code>α</code> và <code>β</code> là hai đồng phân có cùng <code>M = 180</code>!): <code>18.7·x + 112.2·(1 − x) = 52.7</code>.",
          "Giải phương trình bậc nhất tìm <code>x</code> và nhân với <code>100%</code>."
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Nếu bạn hòa tan tinh thể <code>α-D-glucopiranozơ</code> tinh khiết mới kết tinh vào nước và đặt ngay vào ống phân cực kế, góc quay cực riêng ban đầu là <code>+112.2°</code> nhưng giảm dần theo thời gian cho đến khi dừng cứng ở <code>+52.7°</code>; ngược lại nếu xuất phát từ tinh thể <code>β-D-glucopiranozơ</code> tinh khiết (<code>+18.7°</code>), góc quay cực lại tăng dần lên rồi cũng dừng ở đúng <code>+52.7°</code>! Hiện tượng <b>quay hỗ biến (<i>mutarotation</i>)</b> này chứng minh nhóm hemiaxetal vòng 6 cạnh tại cacbon anome <code>C1</code> tự mở vòng thuận nghịch qua lượng vết (<code>&lt; 0.01%</code>) anđehit mạch hở để đạt cân bằng nhiệt động giữa hai đồng phân anome <code>α</code> và <code>β</code>. Vì sao trong nước dạng <code>β</code> lại thắng thế áp đảo (<code>~63.6%</code>)? Trên cấu dạng ghế 3D <code>⁴C₁</code> thực tế (khác với hình chiếu phẳng Haworth!), <code>β-D-glucopiranozơ</code> sở hữu <b>cả 5 nhóm thế cồng kềnh</b> (4 nhóm <code>–OH</code> ở <code>C1..C4</code> và nhóm <code>–CH₂OH</code> ở <code>C5</code>) nằm trọn ở vị trí <b>liên kết biên (equatorial)</b> thoáng đãng và dễ tạo liên kết hiđro với nước, trong khi dạng <code>α</code> có nhóm <code>C1–OH</code> ở vị trí trục (axial) chịu lực đẩy không gian 1,3-điaxial! Công thức trộn chỉ áp dụng đúng khi chứng minh được phần khối lượng trùng với phần mol và bỏ qua hợp lệ lượng vết mạch hở.</p>
                    <ol>
                      <li><b>Mở khóa 1 (Chứng minh sự đồng nhất giữa phần khối lượng và phần mol của hai đồng phân anome):</b> Vì <code>α</code> và <code>β</code> đều có cùng công thức phân tử <code>C₆H₁₂O₆ (M = 180.16 g/mol)</code> và tổng hai dạng piranozơ chiếm <code>≈ 100%</code>, gọi phần mol của <code>β</code> là <code>x</code> thì phần mol của <code>α</code> là <code>(1 − x)</code>.</li>
                      <li><b>Mở khóa 2 (Áp dụng định luật cộng tính góc quay cực Biot cho hỗn hợp không tương tác quang học chéo):</b> Thiết lập phương trình bậc nhất <code>[α]<sub>β</sub> · x + [α]<sub>α</sub> · (1 − x) = [α]<sub>cb</sub></code>.</li>
                      <li><b>Mở khóa 3 (Giải tìm x dưới dạng phân số tối giản 7/11 và kiểm chứng nhiệt động học ΔG°):</b> Chuyển sang phần trăm làm tròn 1 chữ số thập phân và kiểm tra vị trí trọng tâm đòn bẩy giữa <code>+18.7°</code> và <code>+112.2°</code>.</li>
                    </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra tổng phần mol &amp; Quy ước cấu hình Anome vòng Haworth):</b> Khảo sát hệ cân bằng đồng phân hóa của D-glucozơ (<code>C₆H₁₂O₆</code>, <code>M = 180.16 g/mol</code>) trong dung dịch nước ở <code>25 °C</code>:</p>
                    <ul>
                      <li><b>Đồng phân <code>α-D-glucopiranozơ</code>:</b> Trên công thức vòng phẳng Haworth, nhóm <code>–OH</code> hemiaxetal tại <code>C1</code> hướng xuống dưới (ngược phía <i>trans</i> với nhóm <code>–CH₂OH</code> ở <code>C5</code>); góc quay cực riêng <code>[α]<sub>α</sub> = +112.2°</code>.</li>
                      <li><b>Đồng phân <code>β-D-glucopiranozơ</code>:</b> Nhóm <code>–OH</code> tại <code>C1</code> hướng lên trên (cùng phía <i>cis</i> với <code>–CH₂OH</code> ở <code>C5</code>, ứng với vị trí <i>equatorial</i> bền lập thể trên ghế <code>⁴C₁</code>); góc quay cực riêng <code>[α]<sub>β</sub> = +18.7°</code>.</li>
                      <li><b>Trạng thái cân bằng quay hỗ biến:</b> Góc quay cực riêng ổn định tại <code>[α]<sub>cb</sub> = +52.7°</code>. Do dạng anđehit mạch hở trung gian chiếm chưa tới <code>0.01%</code> (bỏ qua hoàn toàn trong sai số <code>0.1%</code>), gọi <code>x</code> (<code>0 &lt; x &lt; 1</code>) là phần mol của dạng <code>β-D-glucopiranozơ</code> thì phần mol của dạng <code>α-D-glucopiranozơ</code> bằng <code>1 − x</code>.</li>
                    </ul>
                    <p>✅ <b>Chốt Bước 1:</b> Hỗn hợp cân bằng là hệ nhị phân hai đồng phân cùng khối lượng mol <code>M = 180.16 g/mol</code> có phần mol <code>x<sub>β</sub> = x</code> và <code>x<sub>α</sub> = 1 − x</code>.</p>

                    <p><b>Bước 2 (Chứng minh phương trình cộng tính góc quay cực riêng từ định luật Biot):</b> Theo định luật phân cực kế Biot cho ống đo chiều dài <code>l</code> chứa hỗn hợp các chất quang hoạt độc lập có nồng độ khối lượng <code>c<sub>α</sub>, c<sub>β</sub></code> (với tổng nồng độ <code>c<sub>tổng</sub> = c<sub>α</sub> + c<sub>β</sub></code>):</p>
                    <div class="math-block"><code>α<sub>đo</sub> = l · (c<sub>β</sub> · [α]<sub>β</sub> + c<sub>α</sub> · [α]<sub>α</sub>) = l · c<sub>tổng</sub> · [α]<sub>cb</sub></code> &nbsp; ⇒ &nbsp; <code>[α]<sub>cb</sub></code> = <span class="m-frac"><span class="num">c<sub>β</sub></span><span class="den">c<sub>tổng</sub></span></span> · <code>[α]<sub>β</sub></code> + <span class="m-frac"><span class="num">c<sub>α</sub></span><span class="den">c<sub>tổng</sub></span></span> · <code>[α]<sub>α</sub></code></div>
                    <p>Vì hai đồng phân có cùng khối lượng mol phân tử <code>M</code> nên tỉ số nồng độ khối lượng trùng khít với phần mol: <code>c<sub>β</sub> ÷ c<sub>tổng</sub> = (n<sub>β</sub> · M) ÷ [(n<sub>β</sub> + n<sub>α</sub>) · M] = x</code> và <code>c<sub>α</sub> ÷ c<sub>tổng</sub> = 1 − x</code>. Ta thu được phương trình chữ tường minh:</p>
                    <div class="math-block"><code>[α]<sub>β</sub> · x + [α]<sub>α</sub> · (1 − x) = [α]<sub>cb</sub></code></div>
                    <p>✅ <b>Chốt Bước 2:</b> Phương trình định lượng phần mol dạng <code>β</code> là <code>x = ([α]<sub>α</sub> − [α]<sub>cb</sub>) ÷ ([α]<sub>α</sub> − [α]<sub>β</sub>)</code>.</p>

                    <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Thay <code>[α]<sub>β</sub> = +18.7°</code>, <code>[α]<sub>α</sub> = +112.2°</code> và <code>[α]<sub>cb</sub> = +52.7°</code> vào phương trình và biến đổi từng dòng:</p>
                    <div class="math-block">18.7° · <code>x</code> + 112.2° · (1 − <code>x</code>) = 52.7°<br/>⇔ 18.7° · <code>x</code> + 112.2° − 112.2° · <code>x</code> = 52.7°<br/>⇔ (112.2° − 18.7°) · <code>x</code> = 112.2° − 52.7° &nbsp; ⇔ &nbsp; 93.5° · <code>x</code> = 59.5°</div>
                    <p>Rút gọn phân số (cả tử và mẫu đều chia hết cho <code>8.5</code>!) và quy ra phần trăm số mol:</p>
                    <div class="math-block"><code>x</code> = <span class="m-frac"><span class="num">59.5°</span><span class="den">93.5°</span></span> = <span class="m-frac"><span class="num">595</span><span class="den">935</span></span> = <span class="m-frac"><span class="num">7</span><span class="den">11</span></span> ≈ 0.636364 &nbsp; ⇒ &nbsp; <code>%n(β)</code> = 0.636364 × 100% ≈ <b>63.6%</b></div>
                    <p>✅ <b>Chốt Bước 3:</b> Làm tròn đến 1 chữ số thập phân, đồng phân <code>β-D-glucopiranozơ</code> chiếm <code>63.6%</code> số mol hỗn hợp cân bằng.</p>

                    <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra chênh lệch năng lượng Gibbs ΔG° &amp; Kết luận):</b></p>
                    <ul>
                      <li><b>Thử lại góc quay cực riêng cân bằng:</b> Với <code>x<sub>β</sub> = 7/11 (≈ 63.64%)</code> và <code>x<sub>α</sub> = 4/11 (≈ 36.36%)</code>, ta tính lại: <code>[α]<sub>cb</sub> = (7/11) × (+18.7°) + (4/11) × (+112.2°) = (130.9° + 448.8°) ÷ 11 = 579.7° ÷ 11 = +52.70°</code> (khớp tuyệt đối không lệch một chữ số nào!).</li>
                      <li><b>Kiểm tra nhiệt động học lập thể:</b> Hằng số cân bằng <code>K = [β]/[α] = 7/4 = 1.750 &gt; 1</code> tương ứng <code>ΔG°(α → β) = −8.314 × 298.15 × ln(1.750) = −1.39 kJ/mol &lt; 0</code>, phản ánh đúng độ bền vượt trội của cấu dạng ghế toàn-biên (<i>all-equatorial</i>) solvát hóa trong nước của <code>β-D-glucopiranozơ</code>.</li>
                    </ul>
                    <p>Vậy phần trăm số mol của đồng phân <code>β-D-glucopiranozơ</code> ở cân bằng là <b><code>63.6%</code></b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Áp dụng Quy tắc Đòn bẩy quang học / Đường chéo để tìm trực tiếp hằng số cân bằng K<sub>eq</sub>):</b> Xét cân bằng đồng phân hóa thuận nghịch <code>α-D-glucopiranozơ</code> <span class="chem-arrow"><span class="cond">K<sub>eq</sub></span><span class="arr">⇌</span></span> <code>β-D-glucopiranozơ</code>. Trên trục số góc quay cực <code>[+18.7° (β) ——— +52.7° (cb) ——————— +112.2° (α)]</code>, tỉ số số mol cân bằng tỉ lệ nghịch với khoảng cách từ mỗi dạng tới điểm trọng tâm <code>+52.7°</code>:</p>
                    <div class="math-block"><code>K<sub>eq</sub></code> = <span class="m-frac"><span class="num">n(β)</span><span class="den">n(α)</span></span> = <span class="m-frac"><span class="num">[α]<sub>α</sub> − [α]<sub>cb</sub></span><span class="den">[α]<sub>cb</sub> − [α]<sub>β</sub></span></span> = <span class="m-frac"><span class="num">112.2 − 52.7</span><span class="den">52.7 − 18.7</span></span> = <span class="m-frac"><span class="num">59.5</span><span class="den">34.0</span></span> = <span class="m-frac"><span class="num">7</span><span class="den">4</span></span> = 1.750</div>

                    <p><b>Bước 2 (Suy ra phần trăm số mol dạng β trực tiếp từ tỉ số nguyên tối giản 7 : 4):</b></p>
                    <div class="math-block"><code>%n(β)</code> = <span class="m-frac"><span class="num">K<sub>eq</sub></span><span class="den">1 + K<sub>eq</sub></span></span> × 100% = <span class="m-frac"><span class="num">7</span><span class="den">7 + 4</span></span> × 100% = <span class="m-frac"><span class="num">700%</span><span class="den">11</span></span> = 63.636% ≈ <b>63.6%</b></div>

                    <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cả hai cách đều cho tỉ số vàng <code>7/11 ≈ 63.6%</code>. Trong các đề thi UKChO, VChO và IChO kết hợp <b>động học mở–đóng vòng thuận nghịch bậc nhất</b> (<code>α ⇌ β</code> với <code>k<sub>thuận</sub>, k<sub>nghịch</sub></code> và yêu cầu tính đồng thời <code>K<sub>eq</sub> = k<sub>thuận</sub> ÷ k<sub>nghịch</sub></code>, <code>ΔG°</code> và phần trăm anome!), <b>Cách 2</b> cho ngay hằng số cân bằng <code>K<sub>eq</sub> = 1.750</code> chỉ bằng một phép chia khoảng cách trên trục số, đồng thời giúp kiểm tra dấu trực quan: vì <code>52.7°</code> nằm gần <code>18.7°</code> hơn rất nhiều so với <code>112.2°</code> nên dạng <code>β</code> bắt buộc phải chiếm trên <code>50%</code>!</p>
        `,
        finalAnswerHtml: "Tại cân bằng quay hỗ biến ở <code>25 °C</code>, dạng <code>β-D-glucopiranozơ</code> chiếm <code>63.6%</code> (tỉ lệ mol <code>β : α = 7 : 4</code>).",
        answerCalcHtml: "<code>%n(β) = [(112.2° − 52.7°) ÷ (112.2° − 18.7°)] × 100% = (59.5 ÷ 93.5) × 100% = (7 ÷ 11) × 100% = 63.636% ≈ 63.6%</code>.",
        answerVerifyHtml: "Thử lại trọng tâm quang học từ tỉ lệ nguyên <code>n(β) : n(α) = 7 : 4</code>: <code>(7 × 18.7° + 4 × 112.2°) ÷ (7 + 4) = (130.9° + 448.8°) ÷ 11 = +52.70°</code> khớp chính xác tuyệt đối với góc quay cực cân bằng.",
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Các bẫy sai lầm thường gặp ở Bài 2 (Mutarotation &amp; Vòng Haworth)</div>
                    <ul>
                      <li><b>Bẫy 1 (Trả lời nhầm phần trăm của đồng phân α = 36.4% thay vì đồng phân β = 63.6%):</b> Đặt <code>x</code> là phần mol của dạng <code>α</code> đầu tiên theo thói quen thứ tự bảng chữ cái rồi giải ra <code>34.0 ÷ 93.5 = 36.4%</code> và điền thẳng vào ô đáp số mà quên lấy <code>100% − 36.4% = 63.6%</code>!</li>
                      <li><b>Bẫy 2 (Bẫy cặp đồng phân không cùng khối lượng mol M trong đề biến thể):</b> Công thức <code>[α]<sub>cb</sub> = x₁[α]₁ + x₂[α]₂</code> theo <i>phần mol</i> chỉ đúng khi hai chất là đồng phân (cùng <code>M = 180</code>). Nếu trộn hai chất quang hoạt khác khối lượng mol (như thủy phân saccarozơ <code>M = 342</code> hoặc hỗn hợp glucozơ + mantozơ), định luật Biot tính theo <b>nồng độ khối lượng g/mL</b> nên phải nhân trọng số khối lượng mol <code>M<sub>i</sub></code>!</li>
                      <li><b>Bẫy 3 (Ngộ nhận mọi cacbohidrat đều có hiện tượng quay hỗ biến):</b> Chỉ các đường còn nhóm <code>–OH</code> anome tự do (đường khử) mới có <i>mutarotation</i>; saccarozơ và các ankyl glicozit đã khóa chặt cacbon anome nên không mở vòng được trong nước trung tính!</li>
                    </ul>
        `
      },

      exam3: {
        title: "Bảo Toàn Khối Lượng Thủy Phân Kiềm Pentapeptit Chứa Gốc Axit Đicacboxylic Glu",
        exam: "Đề HSG Quốc Gia VChO & Tuyển Chọn Chuyên Hóa",
        twistSummary: "Xử lý bẫy nhóm chức mạch nhánh: gốc axit glutamic (Glu) sở hữu thêm 1 nhóm –COOH tự do ở mạch bên nên tiêu tốn thêm NaOH và sinh thêm 1 phân tử H₂O khi thủy phân kiềm!",
        answerUnit: "g",
        answerTolerance: {"value":64.7,"relTol":0.004,"absTol":0.08},
        answerPlaceholder: "Nhập khối lượng chất rắn khan m (VD: 64.7)...",
        acceptedAnswers: ["64.7","64,7"],
        statementHtml: `
          <p>Đun nóng hoàn toàn <code>0.100 mol</code> một pentapeptit mạch hở <code>P</code> có thành phần cấu tạo gồm <code>2</code> gốc glyxin (<code>Gly</code>, <code>M = 75.0</code>), <code>2</code> gốc alanin (<code>Ala</code>, <code>M = 89.0</code>) và <code>1</code> gốc axit glutamic (<code>Glu</code>, <code>M = 147.0</code> — là α-amino axit có <code>1</code> nhóm <code>–NH₂</code> và <b><code>2</code> nhóm <code>–COOH</code></b>) với dung dịch chứa đúng <code>0.700 mol NaOH</code>. Sau khi phản ứng thủy phân hoàn toàn kết thúc, cô cạn dung dịch cẩn thận đến khối lượng không đổi thu được <code>m gam</code> hỗn hợp chất rắn khan. Cho <code>Na = 23.0, O = 16.0, H = 1.0</code>.</p>
                    <p>Tính khối lượng chất rắn khan <code>m</code> thu được sau khi cô cạn (theo đơn vị <code>g</code>).</p>
        `,
        hints: [
          "Tính khối lượng mol phân tử của pentapeptit mạch hở <code>P</code> (gồm 5 gốc amino axit nối với nhau bằng <b>4 liên kết peptit</b>, tức đã tách đi <code>4</code> phân tử <code>H₂O</code>): <code>M(P) = 2×75 + 2×89 + 147 − 4×18</code>.",
          "Đếm tổng số nhóm <code>–COOH</code> thu được khi thủy phân 1 phân tử <code>P</code>: có 5 gốc amino axit nhưng gốc <code>Glu</code> có 2 nhóm <code>–COOH</code> ⇒ tổng cộng có <b>6 nhóm <code>–COOH</code></b> phản ứng với tối đa <code>6 NaOH</code> (vậy với <code>0.100 mol P</code> và <code>0.700 mol NaOH</code> thì <code>NaOH</code> còn dư <code>0.100 mol</code>!).",
          "Tính số mol <code>H₂O</code> tách ra khi trung hòa (hoặc cộng thẳng khối lượng 3 muối <code>GlyNa, AlaNa, GluNa₂</code> cùng <code>NaOH</code> dư!)."
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Trong các bài toán thủy phân peptit mạch hở bằng dung dịch kiềm <code>NaOH</code>, hàng vạn học sinh từng bị sập bẫy bởi một "công thức mẹo truyền miệng" thiếu điều kiện biên: <i>"1 mol peptit mạch hở tác dụng với NaOH dư luôn sinh ra đúng 1 mol H₂O!"</i>. Công thức đó chỉ đúng khi toàn bộ các mắt xích amino axit đều có đúng <code>1</code> nhóm <code>–COOH</code> (như <code>Gly, Ala, Val, Leu, Lys, Phe</code>)! Hãy nhìn vào bản chất cơ chế gồm hai khâu triệt tiêu nước lẫn nhau của một pentapeptit <code>P</code> chứa gốc <b>axit glutamic (<code>Glu</code> — axit α-aminođicacboxylic có 2 nhóm <code>–COOH</code>)</b>: ở khâu cắt đứt <code>4</code> liên kết amid <code>–CO–NH–</code> nội mạch, phân tử phải <b>tiêu thụ vào <code>4</code> phân tử <code>H₂O</code></b> để giải phóng <code>2 Gly + 2 Ala + 1 Glu</code>; nhưng ở khâu trung hòa axit – bazơ ngay sau đó, hỗn hợp 5 amino axit này lại mang tới <b><code>2(1) + 2(1) + 1(2) = 6</code> nhóm <code>–COOH</code></b> tác dụng với <code>6 NaOH</code> để <b>nhả trả lại <code>6</code> phân tử <code>H₂O</code></b>! Hiệu số ròng là mỗi phân tử <code>P</code> sinh ra <code>6 − 4 = 2</code> phân tử <code>H₂O</code> (tổng quát là <code>1 + k</code> phân tử <code>H₂O</code> với <code>k</code> là tổng số nhóm <code>–COOH</code> phụ ở mạch nhánh của <code>Glu/Asp</code>) và tiêu tốn <code>6 NaOH</code> chứ không phải <code>5 NaOH</code>!</p>
                    <ol>
                      <li><b>Mở khóa 1 (Xác lập phân tử khối M(P) của pentapeptit mạch hở và kiểm tra chất dư):</b> Trừ đi <code>4 × 18.0 = 72.0 g/mol</code> của 4 liên kết peptit để tính <code>m(P)</code>, đồng thời so sánh <code>0.700 mol NaOH</code> với lượng phản ứng tối đa <code>6 × 0.100 = 0.600 mol</code> để xác nhận <code>NaOH</code> dư <code>0.100 mol</code>.</li>
                      <li><b>Mở khóa 2 (Đếm chính xác lượng nước bay hơi khi cô cạn từ tổng số nhóm –COOH tự do ban đầu):</b> Xác lập phương trình hợp thức <code>P + 6NaOH → 2GlyNa + 2AlaNa + GluNa₂ + 2H₂O</code>, suy ra <code>n(H₂O bay hơi) = 0.200 mol</code>.</li>
                      <li><b>Mở khóa 3 (Áp dụng bảo toàn khối lượng và kiểm chứng chéo bằng phương pháp cộng muối khan trực tiếp):</b> Tính <code>m = m(P) + m(NaOH ban đầu) − m(H₂O bay hơi)</code> và đối chiếu với tổng khối lượng <code>GlyNa + AlaNa + GluNa₂ + NaOH dư</code>.</li>
                    </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Phân tích cấu tạo nhóm chức của pentapeptit P &amp; Khối lượng chất đầu):</b> Xét phản ứng đun nóng hoàn toàn <code>0.100 mol</code> pentapeptit mạch hở <code>P</code> với <code>0.700 mol NaOH</code> rồi cô cạn đến chất rắn khan:</p>
                    <ul>
                      <li><b>Thành phần gốc amino axit của 1 phân tử <code>P</code>:</b> Gồm <code>2</code> gốc <code>Gly</code> (<code>M = 75.0 g/mol</code>, 1 nhóm <code>–NH₂</code>, 1 nhóm <code>–COOH</code>), <code>2</code> gốc <code>Ala</code> (<code>M = 89.0 g/mol</code>, 1 nhóm <code>–NH₂</code>, 1 nhóm <code>–COOH</code>) và <code>1</code> gốc <code>Glu</code> (<code>M = 147.0 g/mol</code>, 1 nhóm <code>–NH₂</code>, <b>2 nhóm <code>–COOH</code></b>).</li>
                      <li><b>Số liên kết peptit &amp; phân tử khối <code>M(P)</code>:</b> Chuỗi mạch hở <code>n = 5</code> gốc amino axit được nối bởi <code>n − 1 = 4</code> liên kết peptit (đã ngưng tụ tách đi 4 phân tử <code>H₂O</code> với <code>M(H₂O) = 18.0 g/mol</code>): <code>M(P) = 2×75.0 + 2×89.0 + 147.0 − 4×18.0 = 403.0 g/mol</code>.</li>
                      <li><b>Lượng kiềm ban đầu:</b> <code>n(NaOH)<sub>bđ</sub> = 0.700 mol</code> với <code>M(NaOH) = 23.0 + 16.0 + 1.0 = 40.0 g/mol</code>.</li>
                    </ul>
                    <p>✅ <b>Chốt Bước 1:</b> Đem phản ứng <code>0.100 mol P</code> (<code>M = 403.0 g/mol</code>) với <code>0.700 mol NaOH</code> (<code>M = 40.0 g/mol</code>).</p>

                    <p><b>Bước 2 (Chứng minh phương trình hợp thức thủy phân kiềm &amp; Xác định chất giới hạn, lượng H₂O sinh ra):</b> Tách cơ chế phản ứng của <code>1</code> phân tử <code>P</code> thành hai giai đoạn cộng gộp để không bao giờ đếm sai hệ số nước:</p>
                    <ul>
                      <li><i>Giai đoạn cắt mạch amid:</i> <code>P + 4H₂O</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>2Gly + 2Ala + Glu</code> (tiêu tốn <code>4 H₂O</code>, giải phóng tổng cộng <code>2×1 + 2×1 + 1×2 = 6</code> nhóm <code>–COOH</code>).</li>
                      <li><i>Giai đoạn trung hòa thành muối natri:</i> <code>2Gly + 2Ala + Glu + 6NaOH</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>2GlyNa + 2AlaNa + GluNa₂ + 6H₂O</code> (giải phóng <code>6 H₂O</code>, trong đó <code>Glu</code> tạo muối đinatri glutamat <code>GluNa₂</code>!).</li>
                    </ul>
                    <p>Cộng hai giai đoạn (rút gọn <code>4 H₂O</code> ở hai vế), ta được phương trình hợp thức chính xác và công thức bảo toàn khối lượng khi cô cạn:</p>
                    <div class="math-block"><code>P + 6NaOH</code> <span class="chem-arrow"><span class="cond">t°</span><span class="arr">⟶</span></span> <code>2GlyNa + 2AlaNa + GluNa₂ + 2H₂O</code><br/><code>m<sub>rắn khan</sub> = m(P) + m(NaOH)<sub>bđ</sub> − m(H₂O)<sub>sinh ra bay hơi</sub></code></div>
                    <p>So sánh tỉ lệ mol: <code>0.100 mol P</code> phản ứng tối đa với <code>6 × 0.100 = 0.600 mol NaOH &lt; 0.700 mol NaOH</code> ban đầu ⇒ <code>P</code> phản ứng hết 100%, <code>NaOH</code> còn dư <code>0.700 − 0.600 = 0.100 mol</code> (chất rắn không bay hơi, nằm lại hoàn toàn trong hỗn hợp rắn khan!) và số mol nước sinh ra là <code>n(H₂O) = 2 × 0.100 = 0.200 mol</code>.</p>
                    <p>✅ <b>Chốt Bước 2:</b> Phản ứng tính theo <code>0.100 mol P</code>, sinh ra <code>0.200 mol H₂O</code> bay hơi khi cô cạn cùng toàn bộ dung môi, còn toàn bộ <code>0.700 mol NaOH</code> (gồm phần đã vào muối và phần dư) nằm trong rắn khan.</p>

                    <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính tường minh khối lượng từng hạng tử trong phương trình bảo toàn khối lượng:</p>
                    <div class="math-block"><code>m(P)</code> = 0.100 mol × 403.0 g/mol = 40.30 g</div>
                    <div class="math-block"><code>m(NaOH)<sub>bđ</sub></code> = 0.700 mol × 40.0 g/mol = 28.00 g; &nbsp;&nbsp;&nbsp; <code>m(H₂O)<sub>sinh ra</sub></code> = 0.200 mol × 18.0 g/mol = 3.60 g</div>
                    <p>Thay vào biểu thức bảo toàn khối lượng tìm khối lượng chất rắn khan <code>m</code>:</p>
                    <div class="math-block"><code>m</code> = 40.30 g + 28.00 g − 3.60 g = 68.30 g − 3.60 g = 64.70 g = <b>64.7 g</b></div>
                    <p>✅ <b>Chốt Bước 3:</b> Khối lượng hỗn hợp chất rắn khan thu được sau khi cô cạn đến khối lượng không đổi là <code>m = 64.7 g</code>.</p>

                    <p><b>Bước 4 (Thử lại bằng kiểm toán thành phần nguyên tố Na, N và khối lượng từng muối &amp; Kết luận):</b></p>
                    <ul>
                      <li><b>Kiểm toán bảo toàn nguyên tố Natri và Nitơ:</b> Hỗn hợp rắn khan gồm <code>0.200 mol GlyNa</code>, <code>0.200 mol AlaNa</code>, <code>0.100 mol GluNa₂</code> và <code>0.100 mol NaOH dư</code>. Tổng số mol <code>Na</code> là <code>0.200×1 + 0.200×1 + 0.100×2 + 0.100×1 = 0.700 mol</code> (bằng đúng <code>n(NaOH)<sub>bđ</sub></code>!); tổng số mol <code>N</code> là <code>0.200 + 0.200 + 0.100 = 0.500 mol</code> (bằng đúng <code>5 × 0.100 mol</code> của pentapeptit!).</li>
                      <li><b>Tính bền nhiệt khi cô cạn:</b> Ở điều kiện cô cạn dung dịch nước thông thường, chỉ dung môi <code>H₂O</code> và nước phản ứng bay hơi, còn các muối amino axetat natri và <code>NaOH</code> rắn (<code>T<sub>nc</sub> = 318 °C</code>) hoàn toàn không bay hơi.</li>
                    </ul>
                    <p>Vậy khối lượng chất rắn khan thu được là <b><code>m = 64.7 g</code></b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Quy đổi trực tiếp về hỗn hợp các muối khan và kiềm dư — KHÔNG cần tính M(P) và KHÔNG cần viết phương trình nước!):</b> Khi thay thế nguyên tử <code>H (1.0)</code> trong mỗi nhóm <code>–COOH</code> bằng nguyên tử <code>Na (23.0)</code> để tạo nhóm <code>–COONa</code>, phân tử khối tăng thêm đúng <code>ΔM = 23.0 − 1.0 = +22.0 g/mol</code> cho mỗi nhóm <code>–COONa</code>. Từ bảo toàn gốc amino axit của <code>0.100 mol P</code> và bảo toàn nguyên tố Natri (<code>0.700 mol Na</code>), hỗn hợp chất rắn khan cuối cùng bắt buộc gồm đúng 4 cấu tử tường minh:</p>
                    <ul>
                      <li><code>n(GlyNa) = 2 × 0.100 = 0.200 mol</code> &nbsp; có <code>M(GlyNa) = 75.0 + 22.0 = 97.0 g/mol</code>.</li>
                      <li><code>n(AlaNa) = 2 × 0.100 = 0.200 mol</code> &nbsp; có <code>M(AlaNa) = 89.0 + 22.0 = 111.0 g/mol</code>.</li>
                      <li><code>n(GluNa₂) = 1 × 0.100 = 0.100 mol</code> &nbsp; có <code>M(GluNa₂) = 147.0 + 2 × 22.0 = 191.0 g/mol</code> (có 2 nhóm <code>–COONa</code>!).</li>
                      <li><code>n(NaOH dư) = 0.700 − (0.200 + 0.200 + 2 × 0.100) = 0.100 mol</code> &nbsp; có <code>M(NaOH) = 40.0 g/mol</code>.</li>
                    </ul>

                    <p><b>Bước 2 (Cộng trực tiếp khối lượng 4 chất rắn khan):</b></p>
                    <div class="math-block"><code>m</code> = (0.200 × 97.0) + (0.200 × 111.0) + (0.100 × 191.0) + (0.100 × 40.0)<br/>= 19.40 g + 22.20 g + 19.10 g + 4.00 g = 64.70 g = <b>64.7 g</b></div>

                    <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Hai cách hoàn toàn độc lập đều cho đúng <code>64.70 g</code>. Trong các kỳ thi Chuyên Hóa và HSG Quốc gia VChO, <b>Cách 2</b> (đi thẳng từ trạng thái đầu tới giỏ muối cuối cùng bằng bảo toàn gốc + bảo toàn Natri) là "tấm khiên kim cương" được mọi thủ khoa tin dùng: nó bỏ qua hoàn toàn phép tính phân tử khối peptit <code>M(P)</code> và không bao giờ dính bẫy đếm sai số phân tử <code>H₂O</code> dù đề bài có trộn lẫn <b>peptit vòng</b> (không sinh nước ở đầu C!), <b>este của peptit</b> (sinh ancol bay hơi!), hay hỗn hợp nhiều peptit chứa đồng thời <code>Glu, Asp, Lys, Tyr</code> (phenol <code>–OH</code> của <code>Tyr</code> cũng phản ứng với <code>NaOH</code> sinh thêm <code>1 H₂O</code>!)!</p>
        `,
        finalAnswerHtml: "Khối lượng chất rắn khan thu được sau cô cạn là <code>m = 64.7 g</code>.",
        answerCalcHtml: "<code>M(P) = 2(75) + 2(89) + 147 − 4(18) = 403.0 g/mol ⇒ m = 0.100 × 403.0 + 0.700 × 40.0 − 0.200 × 18.0 = 40.30 + 28.00 − 3.60 = 64.7 g</code>.",
        answerVerifyHtml: "Kiểm chứng độc lập bằng tổng khối lượng muối khan + kiềm dư: <code>m = 0.200×97.0 (GlyNa) + 0.200×111.0 (AlaNa) + 0.100×191.0 (GluNa₂) + 0.100×40.0 (NaOH dư) = 19.40 + 22.20 + 19.10 + 4.00 = 64.70 g</code> (khớp 100%).",
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Các bẫy sai lầm kinh điển ở Bài 3 (Thủy phân kiềm Peptit chứa Glu / Asp)</div>
                    <ul>
                      <li><b>Bẫy 1 (Áp máy móc mẹo "1 peptit + NaOH → 1 H₂O" quên nhóm –COOH thứ hai của Glu):</b> Chỉ trừ đi <code>0.100 mol H₂O (1.80 g)</code> thay vì <code>0.200 mol H₂O (3.60 g)</code>, dẫn tới đáp số sai <code>40.30 + 28.00 − 1.80 = 66.5 g</code>!</li>
                      <li><b>Bẫy 2 (Bỏ quên lượng NaOH còn dư 0.100 mol trong chất rắn khan sau cô cạn):</b> Chỉ lấy <code>0.600 mol NaOH</code> vừa đủ phản ứng để đưa vào bảo toàn khối lượng (hoặc chỉ cộng 3 muối mà quên <code>+ 4.00 g NaOH dư</code>), dẫn tới đáp số sai <code>60.7 g</code>!</li>
                      <li><b>Bẫy 3 (Trừ nhầm 5 phân tử H₂O thay vì 4 phân tử H₂O khi tính M của pentapeptit mạch hở):</b> Tính <code>M(P) = 475 − 5×18 = 385 g/mol</code> (nhầm với peptit mạch vòng diketopiperazine/cyclopeptide!), dẫn tới đáp số sai <code>62.9 g</code>.</li>
                    </ul>
        `
      },

      exam4: {
        title: "Tổng Hợp Xanh Đa Bước Dược Chất Ibuprofen (Quy Trình Xúc Tác BHC 3 Giai Đoạn)",
        exam: "IChO Competition & UKChO",
        twistSummary: "Tính toán hiệu suất toàn chuỗi tổng hợp nối tiếp h₁ × h₂ × h₃ và phân tích bước đột phá Hóa học xanh (Atom Economy) trong công nghiệp dược phẩm hiện đại.",
        answerUnit: "kg",
        answerTolerance: {"value":174.42,"relTol":0.004,"absTol":0.2},
        answerPlaceholder: "Nhập khối lượng Ibuprofen thu được theo kg (VD: 174.42)...",
        acceptedAnswers: ["174.42","174,42"],
        statementHtml: `
          <p>Quy trình hóa học xanh <b>BHC</b> (đoạt giải thưởng Tổng thống Mỹ về Hóa học Xanh) tổng hợp hoạt chất giảm đau – kháng viêm <b>Ibuprofen</b> (<i>axit 2-(4-isobutylphenyl)propanoic</i>, <code>C₁₃H₁₈O₂</code>, <code>M = 206.0 g/mol</code>) từ nguyên liệu đầu <b>isobutylbenzen</b> (<code>C₁₀H₁₄</code>, <code>M = 134.0 g/mol</code>) chỉ qua <code>3</code> bước xúc tác nối tiếp (tỉ lệ mol khung thơm <code>1 : 1 : 1 : 1</code>):</p>
                    <p>• <b>Bước 1 (Acyl hóa Friedel–Crafts ở vị trí para):</b> Tác dụng với anhiđrit axetic <code>(CH₃CO)₂O</code> trong xúc tác <code>HF</code> lỏng thu hồi tuần hoàn tạo <i>4-isobutylaxetophenon</i> (<code>C₁₂H₁₆O</code>), hiệu suất <code>h₁ = 90.0%</code>.<br/>• <b>Bước 2 (Hiđro hóa chọn lọc nhóm cacbonyl):</b> Tác dụng với khí <code>H₂</code> trên xúc tác <code>Raney-Ni</code> tạo ancol bậc hai <i>1-(4-isobutylphenyl)etanol</i> (<code>C₁₂H₁₈O</code>), hiệu suất <code>h₂ = 98.0%</code>.<br/>• <b>Bước 3 (Cacbonyl hóa xúc tác kim loại chuyển tiếp):</b> Tác dụng với khí <code>CO</code> dưới xúc tác phức <code>Pd</code> tạo trực tiếp <b>Ibuprofen</b> (<code>C₁₃H₁₈O₂</code>), hiệu suất <code>h₃ = 96.0%</code>.</p>
                    <p>Tính khối lượng dược chất <code>Ibuprofen</code> tinh khiết sản xuất được từ một mẻ <code>134.0 kg</code> nguyên liệu đầu <i>isobutylbenzen</i> tinh khiết (theo đơn vị <code>kg</code>, làm tròn đến 2 chữ số thập phân).</p>
        `,
        hints: [
          "Đổi khối lượng nguyên liệu đầu sang số kilomol (<code>1 kmol = 10³ mol</code>, ứng với <code>kg</code> và <code>kg/kmol</code>): <code>n₀ = 134.0 kg ÷ 134.0 kg/kmol = 1.000 kmol</code>.",
          "Trong chuỗi tổng hợp đa bước tuyến tính (không phân nhánh hội tụ), hiệu suất toàn phần bằng <b>tích</b> hiệu suất của từng bước thành phần: <code>H<sub>tổng</sub> = h₁ × h₂ × h₃</code>.",
          "Mỗi phân tử <i>isobutylbenzen</i> chứa 1 vòng thơm chuyển thành 1 phân tử <i>Ibuprofen</i>: <code>m(Ibuprofen) = n₀ × H<sub>tổng</sub> × 206.0 kg/kmol</code>."
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Quy trình công nghiệp <b>BHC</b> tổng hợp thuốc giảm đau – kháng viêm <b>Ibuprofen</b> là biểu tượng kinh điển của <b>12 Nguyên tắc Hóa học Xanh</b> (<i>Green Chemistry</i>) thường xuyên xuất hiện trong đề thi IChO và UKChO: thay vì đi đường vòng 6 bước cổ điển của hãng Boots thải bỏ 60% khối lượng nguyên tử ra môi trường, quy trình BHC biến <i>isobutylbenzen</i> (<code>C₁₀H₁₄</code>) thành <i>Ibuprofen</i> (<code>C₁₃H₁₈O₂</code>) chỉ qua <code>3</code> bước xúc tác liên tiếp (<code>HF</code> thu hồi tuần hoàn → <code>Raney-Ni</code> → phức <code>Pd</code>), trong đó Bước 2 (<code>+H₂</code>) và Bước 3 (<code>+CO</code>) là các phản ứng cộng hợp có <b>độ kinh tế nguyên tử (<i>Atom Economy</i>) tuyệt đối 100%</b>! Về mặt định lượng công nghệ hóa học, trong một dây chuyền tổng hợp <b>tuyến tính nối tiếp không phân nhánh</b> với tỉ lệ bảo toàn khung vòng thơm <code>1 : 1 : 1 : 1</code>, hiệu suất toàn chuỗi phải tuân theo <b>quy luật nhân xác suất chuyển hóa</b> <code>H<sub>tổng</sub> = h₁ × h₂ × h₃</code> (chứ tuyệt đối không phải phép cộng hay trung bình cộng!), và làm việc trên hệ đơn vị công nghiệp đồng bộ <code>kg ↔ kmol ↔ kg/kmol</code> giúp triệt tiêu mọi rủi ro nhầm lẫn thừa số <code>10³</code>!</p>
                    <ol>
                      <li><b>Mở khóa 1 (Đồng bộ hóa hệ đơn vị kỹ thuật hóa học kg – kmol):</b> Quy đổi mẻ nguyên liệu đầu <code>134.0 kg</code> <i>isobutylbenzen</i> (<code>M = 134.0 kg/kmol</code>) ra số kilomol chính xác <code>n₀ = 1.000 kmol</code>.</li>
                      <li><b>Mở khóa 2 (Theo dõi nhãn bảo toàn khung benzen 1 : 1 và lập tích hiệu suất 3 giai đoạn):</b> Nhân chính xác ba hiệu suất thập phân <code>H<sub>tổng</sub> = 0.900 × 0.980 × 0.960 = 0.84672</code> không làm tròn cắt cụt ở bước trung gian.</li>
                      <li><b>Mở khóa 3 (Tính khối lượng dược chất Ibuprofen theo kg và kiểm chứng bằng bảng cân bằng bán thành phẩm):</b> Nhân <code>n₀ · H<sub>tổng</sub></code> với <code>M(Ibuprofen) = 206.0 kg/kmol</code> và kiểm tra chỉ số kinh tế nguyên tử <code>AE</code> của toàn quy trình.</li>
                    </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Chuẩn hóa đơn vị kilomol công nghiệp &amp; Kiểm tra khối lượng mol):</b> Xét mẻ sản xuất dược chất <b>Ibuprofen</b> từ nguyên liệu đầu tinh khiết qua dây chuyền 3 bước xúc tác BHC:</p>
                    <ul>
                      <li><b>Nguyên liệu đầu (<i>isobutylbenzen</i>, <code>C₁₀H₁₄</code>):</b> Phân tử khối <code>M₀ = 10×12.0 + 14×1.0 = 134.0 g/mol = 134.0 kg/kmol</code> (với <code>1 kmol = 10³ mol</code>); khối lượng mẻ đầu vào <code>m₀ = 134.0 kg</code>.</li>
                      <li><b>Sản phẩm đích (<i>Ibuprofen</i>, <code>C₁₃H₁₈O₂</code>):</b> Phân tử khối <code>M<sub>sp</sub> = 13×12.0 + 18×1.0 + 2×16.0 = 206.0 g/mol = 206.0 kg/kmol</code>.</li>
                      <li><b>Hiệu suất từng công đoạn nối tiếp (dạng số thập phân không thứ nguyên):</b> Bước 1 (acyl hóa Friedel–Crafts): <code>h₁ = 90.0% = 0.900</code>; Bước 2 (hiđro hóa trên <code>Raney-Ni</code>): <code>h₂ = 98.0% = 0.980</code>; Bước 3 (cacbonyl hóa xúc tác <code>Pd</code>): <code>h₃ = 96.0% = 0.960</code>.</li>
                    </ul>
                    <p>✅ <b>Chốt Bước 1:</b> Mẻ sản xuất xuất phát từ <code>n₀ = 134.0 kg ÷ 134.0 kg/kmol = 1.000 kmol</code> <i>isobutylbenzen</i> tinh khiết.</p>

                    <p><b>Bước 2 (Thiết lập sơ đồ bảo toàn khung vòng thơm 1 : 1 &amp; Công thức hiệu suất chuỗi nối tiếp):</b> Viết chuỗi 3 phương trình hóa học của quy trình BHC:</p>
                    <ul>
                      <li>(1) <code>C₁₀H₁₄ + (CH₃CO)₂O</code> <span class="chem-arrow"><span class="cond">HF, h₁ = 90.0%</span><span class="arr">⟶</span></span> <code>C₁₂H₁₆O + CH₃COOH</code> &nbsp; (số kilomol thu được: <code>n₁ = n₀ · h₁</code>).</li>
                      <li>(2) <code>C₁₂H₁₆O + H₂</code> <span class="chem-arrow"><span class="cond">Raney-Ni, h₂ = 98.0%</span><span class="arr">⟶</span></span> <code>C₁₂H₁₈O</code> &nbsp; (số kilomol thu được: <code>n₂ = n₁ · h₂ = n₀ · h₁ · h₂</code>).</li>
                      <li>(3) <code>C₁₂H₁₈O + CO</code> <span class="chem-arrow"><span class="cond">Pd, h₃ = 96.0%</span><span class="arr">⟶</span></span> <code>C₁₃H₁₈O₂ (Ibuprofen)</code> &nbsp; (số kilomol thu được: <code>n₃ = n₂ · h₃ = n₀ · h₁ · h₂ · h₃</code>).</li>
                    </ul>
                    <p>Mỗi phân tử <i>isobutylbenzen</i> chứa đúng <code>1</code> nhân thơm <code>–C₆H₄–</code> chuyển nguyên vẹn vào <code>1</code> phân tử <i>Ibuprofen</i> (tỉ lệ hợp thức chuỗi <code>1 : 1 : 1 : 1</code>). Do đó hiệu suất toàn phần <code>H<sub>tổng</sub></code> và khối lượng sản phẩm cuối <code>m(Ibuprofen)</code> được xác định bởi:</p>
                    <div class="math-block"><code>H<sub>tổng</sub> = h₁ · h₂ · h₃</code>; &nbsp;&nbsp;&nbsp;&nbsp; <code>m(Ibuprofen)</code> = <span class="m-frac"><span class="num">m₀</span><span class="den">M₀</span></span> · (<code>h₁ · h₂ · h₃</code>) · <code>M<sub>sp</sub></code></div>
                    <p>✅ <b>Chốt Bước 2:</b> Không cần đi qua khối lượng các chất trung gian <code>C₁₂H₁₆O</code> và <code>C₁₂H₁₈O</code>, khối lượng Ibuprofen tính trực tiếp từ tích số <code>n₀ · (h₁ · h₂ · h₃) · M<sub>sp</sub></code>.</p>

                    <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính chính xác hiệu suất toàn phần của cả 3 giai đoạn (giữ toàn bộ 5 chữ số thập phân, tuyệt đối không làm tròn ở bước giữa!):</p>
                    <div class="math-block"><code>H<sub>tổng</sub></code> = 0.900 × 0.980 × 0.960 = 0.8820 × 0.960 = 0.84672 &nbsp; (tức 84.672%)</div>
                    <p>Tính số kilomol và khối lượng dược chất <code>Ibuprofen</code> tinh khiết thu được từ <code>n₀ = 1.000 kmol</code> nguyên liệu đầu:</p>
                    <div class="math-block"><code>n(Ibuprofen)</code> = 1.000 kmol × 0.84672 = 0.84672 kmol<br/>⇒ <code>m(Ibuprofen)</code> = 0.84672 kmol × 206.0 kg/kmol = 174.42432 kg ≈ <b>174.42 kg</b></div>
                    <p>✅ <b>Chốt Bước 3:</b> Làm tròn đến 2 chữ số thập phân, khối lượng <code>Ibuprofen</code> tinh khiết sản xuất được là <code>174.42 kg</code>.</p>

                    <p><b>Bước 4 (Thử lại giới hạn lý thuyết, Đánh giá Độ kinh tế nguyên tử Hóa học xanh &amp; Kết luận):</b></p>
                    <ul>
                      <li><b>Kiểm tra giới hạn lý thuyết <code>100%</code>:</b> Nếu cả 3 bước đạt hiệu suất tuyệt đối <code>100%</code>, <code>1.000 kmol (134.0 kg)</code> nguyên liệu đầu sẽ tăng khối lượng nhờ gắn thêm mảnh <code>C₃H₄O₂ (+72.0 kg/kmol)</code> để tạo tối đa <code>206.00 kg Ibuprofen</code>. Với hiệu suất thực <code>84.672%</code>, lượng thu được <code>206.00 × 0.84672 = 174.424 kg &lt; 206.00 kg</code> khớp 100%!</li>
                      <li><b>Chỉ số Hóa học xanh (Atom Economy):</b> Phương trình gộp toàn quy trình <code>C₁₀H₁₄ + C₄H₆O₃ + H₂ + CO → C₁₃H₁₈O₂ + CH₃COOH</code> có độ kinh tế nguyên tử <code>AE = 206.0 ÷ (134.0 + 102.0 + 2.0 + 28.0) = 206.0 ÷ 266.0 = 77.44%</code> (và đạt tới <code>99%</code> nguyên liệu hữu ích khi thu hồi sản phẩm đồng hành axit axetic <code>CH₃COOH</code>!).</li>
                    </ul>
                    <p>Vậy khối lượng dược chất <code>Ibuprofen</code> tinh khiết thu được là <b><code>174.42 kg</code></b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Lập bảng cân bằng vật chất khối lượng từng bán thành phẩm qua từng phân xưởng phản ứng):</b> Trong thực tế điều hành nhà máy dược phẩm GMP, kỹ sư công nghệ phải cân kiểm soát khối lượng bán thành phẩm cô lập ở cuối mỗi công đoạn:</p>
                    <ul>
                      <li><b>Cuối Bước 1 (<i>4-isobutylaxetophenon</i>, <code>C₁₂H₁₆O</code>, <code>M₁ = 176.0 kg/kmol</code>):</b> Từ <code>1.000 kmol C₁₀H₁₄</code> với <code>h₁ = 90.0%</code> thu được <code>n₁ = 0.900 kmol</code> ⇒ khối lượng bán thành phẩm 1 là <code>m₁ = 0.900 × 176.0 = 158.40 kg</code>.</li>
                      <li><b>Cuối Bước 2 (<i>1-(4-isobutylphenyl)etanol</i>, <code>C₁₂H₁₈O</code>, <code>M₂ = 178.0 kg/kmol</code>):</b> Nạp <code>158.40 kg C₁₂H₁₆O</code> vào nồi hiđro hóa (<code>h₂ = 98.0%</code>) thu được <code>n₂ = (158.40 ÷ 176.0) × 0.980 = 0.8820 kmol</code> ⇒ khối lượng bán thành phẩm 2 là <code>m₂ = 0.8820 × 178.0 = 156.996 kg</code> (lưu ý khối lượng giảm nhẹ dù cộng thêm <code>H₂</code> vì mất <code>2%</code> hiệu suất!).</li>
                    </ul>

                    <p><b>Bước 2 (Tính khối lượng sản phẩm cuối tại phân xưởng Cacbonyl hóa Bước 3):</b> Nạp <code>156.996 kg C₁₂H₁₈O</code> vào lò phản ứng xúc tác <code>Pd / CO</code> với hiệu suất <code>h₃ = 96.0%</code>:</p>
                    <div class="math-block"><code>m(Ibuprofen)</code> = <span class="m-frac"><span class="num">156.996 kg</span><span class="den">178.0 kg/kmol</span></span> × 0.960 × 206.0 kg/kmol = 0.84672 × 206.0 = 174.4243 kg ≈ <b>174.42 kg</b></div>

                    <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Khi viết thành chuỗi phân số liên tiếp ở Cách 2, các khối lượng mol trung gian <code>176.0</code> ở tử và <code>176.0</code> ở mẫu (cũng như <code>178.0</code> và <code>178.0</code>) tự giản ước sạch cho nhau để quay về đúng công thức gọn nhẹ của <b>Cách 1</b>! Vì vậy trong phòng thi, dùng <b>Cách 1</b> cho tổng hợp tuyến tính giúp tiết kiệm 3 phút tính <code>M₁, M₂</code>; chỉ khi đề thi IChO yêu cầu tính <b>hệ số rác thải E-factor của từng giai đoạn</b> hoặc bài toán thuộc dạng <b>tổng hợp hội tụ</b> (ghép hai nhánh <code>A + B → C</code> ở bước cuối, cần tìm chất thiếu – chất dư giữa hai phân xưởng!) thì bảng khối lượng từng bước của <b>Cách 2</b> mới phát huy vai trò quyết định!</p>
        `,
        finalAnswerHtml: "Khối lượng dược chất <code>Ibuprofen</code> tinh khiết thu được là <code>174.42 kg</code> (hiệu suất tổng <code>84.67%</code>).",
        answerCalcHtml: "<code>n₀ = 134.0 ÷ 134.0 = 1.000 kmol</code>; <code>H<sub>tổng</sub> = 0.900 × 0.980 × 0.960 = 0.84672 ⇒ m(Ibuprofen) = 1.000 × 0.84672 × 206.0 = 174.424 ≈ 174.42 kg</code>.",
        answerVerifyHtml: "Theo dõi qua khối lượng bán thành phẩm từng bước: <code>134.0 kg (C₁₀H₁₄) → 158.40 kg (C₁₂H₁₆O, 0.900 kmol) → 156.996 kg (C₁₂H₁₈O, 0.8820 kmol) → 174.424 kg (C₁₃H₁₈O₂, 0.84672 kmol)</code> khớp chính xác đến từng gam!",
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Các bẫy sai lầm kinh điển ở Bài 4 (Tổng hợp hữu cơ đa bước &amp; Hóa học xanh)</div>
                    <ul>
                      <li><b>Bẫy 1 (Cộng trừ tuyến tính phần trăm hao hụt hoặc lấy trung bình cộng ba hiệu suất):</b> Tính sai <code>H<sub>tổng</sub> = 100% − (10% + 2% + 4%) = 84.0%</code> (ra đáp số sai <code>173.04 kg</code>) hoặc lấy trung bình cộng <code>(90 + 98 + 96) ÷ 3 = 94.67%</code> (ra đáp số sai <code>195.01 kg</code> — vượt quá cả giới hạn <code>90%</code> của riêng Bước 1!).</li>
                      <li><b>Bẫy 2 (Làm tròn sớm hiệu suất trung gian H<sub>tổng</sub> ≈ 0.85 trước khi nhân với 206.0 kg):</b> Làm tròn <code>0.84672 → 0.85</code> khiến khối lượng nhảy vọt lên <code>0.85 × 206.0 = 175.10 kg</code> (sai lệch mất <code>+0.68 kg</code>, trượt thẳng khỏi dung sai <code>±0.20 kg</code> của đề thi!).</li>
                      <li><b>Bẫy 3 (Quên nhân hệ số tỉ lệ phân tử khối 206.0 ÷ 134.0 mà nhân hiệu suất trực tiếp vào 134.0 kg):</b> Lấy <code>134.0 kg × 0.84672 = 113.46 kg</code> (quên rằng phân tử được gắn thêm nhóm chức từ anhiđrit axetic, <code>H₂</code> và <code>CO</code> làm tăng khối lượng mol từ <code>134</code> lên <code>206</code>!).</li>
                    </ul>
        `
      }
    },

    /* ======================================================================
       407: ĐÓNG VÒNG DIELS–ALDER [4+2] ENDO/EXO, ROBINSON & TỔNG HỢP HỘI TỤ
       ====================================================================== */
    {
      id: 407,
      grade: 4,
      domain: "org",
      curriculumRank: 6,
      traditions: ["eu_cont", "uk_eu", "intl"],
      topic: "Chuyên đề 06: Phản Ứng Quanh Vòng Diels–Alder [4+2] Endo/Exo, Đóng Vòng Robinson & Tổng Hợp Hội Tụ",
      shortTitle: "Đóng Vòng Diels–Alder [4+2] Endo/Exo, Robinson & Tổng Hợp Hội Tụ",
      title: "Chọn Lọc Lập Thể Endo/Exo Theo Phương Trình Eyring Trong Đóng Vòng Diels–Alder [4+2]",
      exam: "Olimpiada Chemiczna (Ba Lan) & IChO Official Competition",
      stars: 5,
      vizId: "chem_407_diels",
      vizTitle: "Tương Tác Quỹ Đạo Biên HOMO–LUMO [4+2] Endo/Exo, Chuỗi Đóng Vòng Robinson & Cây Tổng Hợp Hội Tụ",
      vizGuideHtml: "Chuyển đổi hướng tiếp cận <i>endo / exo</i> của anhiđrit maleic trên xiclopenta-1,3-đien, điều chỉnh nhiệt độ <code>T</code> hoặc so sánh cây tổng hợp tuyến tính với tổng hợp hội tụ để quan sát tỉ lệ đồng phân và hiệu suất thu hồi.",
      answerUnit: "%",
      answerTolerance: {"value": 90.0, "relTol": 0.006, "absTol": 0.3},
      answerPlaceholder: "Nhập phần trăm mol sản phẩm endo theo % (VD: 90.0)...",
      acceptedAnswers: ["90", "90.0"],
      statementHtml: `
        <p>Trong phản ứng đóng vòng Diels–Alder <code>[4+2]</code> dưới kiểm soát động học giữa xiclopenta-1,3-đien (<code>C₅H₆</code>) và anhiđrit maleic (<code>C₄H₂O₃</code>) ở nhiệt độ <code>T = 300 K</code>, hai nhánh cộng hợp đồng bộ cạnh tranh song song tạo ra hai đồng phân lập thể cầu hai vòng norbornen là <i>endo</i> và <i>exo</i>. Nhờ tương tác quỹ đạo thứ cấp (<i>Secondary Orbital Interaction</i>) cùng pha giữa các thùy <code>π*</code> cacbonyl trên <code>LUMO</code> của anhiđrit maleic với các thùy <code>C2–C3</code> trên <code>HOMO (ψ₂)</code> của xiclopenta-1,3-đien, trạng thái chuyển tiếp <i>endo</i> được bền hóa nên có năng lượng tự do hoạt hóa thấp hơn hướng <i>exo</i> một lượng <code>ΔΔG<sup>‡</sup> = ΔG<sup>‡</sup>(exo) − ΔG<sup>‡</sup>(endo) = 5.480 kJ/mol</code>. Lấy hằng số khí <code>R = 8.314 J·mol⁻¹·K⁻¹</code>, theo thuyết trạng thái chuyển tiếp Eyring tỉ số hai hằng số tốc độ là <code>k<sub>endo</sub> ÷ k<sub>exo</sub> = exp(ΔΔG<sup>‡</sup> ÷ RT)</code>.</p>
        <p>Tính phần trăm số mol sản phẩm <i>endo</i> thu được trong hỗn hợp sản phẩm dưới kiểm soát động học ở <code>300 K</code> (theo đơn vị <code>%</code>, làm tròn đến 1 chữ số thập phân).</p>
      `,
      hints: [
        "Đổi độ chênh năng lượng tự do hoạt hóa <code>ΔΔG<sup>‡</sup> = 5.480 kJ/mol</code> về đơn vị chuẩn SI là <code>5480 J/mol</code> để đồng nhất thứ nguyên với tích <code>R · T = 8.314 × 300 = 2494.2 J/mol</code>!",
        "Tính tỉ số hằng số tốc độ hai nhánh song song không thuận nghịch: <code>r = k<sub>endo</sub> ÷ k<sub>exo</sub> = exp(5480 ÷ 2494.2)</code>.",
        "Đừng nhầm tỉ số <code>r = n<sub>endo</sub> ÷ n<sub>exo</sub> ≈ 9.00</code> với phần trăm! Phần trăm mol sản phẩm <i>endo</i> phải tính trên tổng hai đồng phân: <code>%endo = [r ÷ (1 + r)] × 100%</code>."
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Trong phản ứng đóng vòng quanh vòng <code>[π4<sub>s</sub> + π2<sub>s</sub>]</code> giữa xiclopenta-1,3-đien và anhiđrit maleic, sản phẩm <i>exo</i> (vòng anhiđrit quay ra xa cầu <code>–CH₂–</code> nhỏ gọn, tránh lực đẩy không gian với mặt dưới bộ khung norbornen) mới là đồng phân <b>bền nhiệt động học hơn</b>! Thế nhưng ở nhiệt độ phòng <code>T = 300 K</code>, phản ứng gần như không thuận nghịch nên rơi hoàn toàn vào chế độ <b>kiểm soát động học</b> (<i>Kinetic Control</i>): nhánh nào có rào cản năng lượng tự do hoạt hóa <code>ΔG<sup>‡</sup></code> thấp hơn sẽ chạy nhanh hơn theo hàm mũ Eyring và chiếm lĩnh hỗn hợp sản phẩm. Khi anhiđrit maleic chui xuống ngay bên dưới hệ <code>π</code> của đien (hướng tiếp cận <b><i>endo</i></b>), ngoài hai liên kết <code>σ</code> mới đang hình thành ở hai đầu <code>C1–C4</code>, các obitan trống trên hai nhóm <code>C=O</code> của <code>LUMO</code> đienophin còn xen phủ cùng dấu bổ trợ với hai thùy trong <code>C2, C3</code> của <code>HOMO (ψ₂)</code> đien (quy tắc cộng <i>endo</i> Alder – Woodward – Hoffmann), kéo rào cản <code>ΔG<sup>‡</sup>(endo)</code> tụt xuống thấp hơn <code>ΔG<sup>‡</sup>(exo)</code> đúng <code>5.480 kJ/mol</code>. Hai sai lầm chí mạng khi bấm máy là quên đổi <code>kJ/mol → J/mol</code> (khiến số mũ tiến về <code>0</code> và ra sai tỉ lệ <code>50% : 50%</code>) hoặc nhầm tỉ số hai nhánh <code>r = 9.0</code> thành <code>9.0%</code> hay <code>99%</code>!</p>
        <ol>
          <li><b>Mở khóa 1 (Đồng bộ hóa thứ nguyên năng lượng nhiệt RT và rào hoạt hóa ΔΔG<sup>‡</sup>):</b> Chuyển <code>ΔΔG<sup>‡</sup> = 5.480 kJ/mol = 5480 J/mol</code> để chia cho năng lượng nhiệt mol <code>RT = 2494.2 J/mol</code> thu được số mũ không thứ nguyên chính xác.</li>
          <li><b>Mở khóa 2 (Giải tỉ số tốc độ Eyring cho hai phản ứng song song cùng bậc):</b> Từ <code>v<sub>endo</sub> = k<sub>endo</sub>[Đien][Đienophin]</code> và <code>v<sub>exo</sub> = k<sub>exo</sub>[Đien][Đienophin]</code>, tích nồng độ tự triệt tiêu hoàn toàn, cho <code>n<sub>endo</sub> ÷ n<sub>exo</sub> = k<sub>endo</sub> ÷ k<sub>exo</sub> = exp(ΔΔG<sup>‡</sup> ÷ RT)</code>.</li>
          <li><b>Mở khóa 3 (Chuẩn hóa từ tỉ số chênh lệch r sang phần mol x<sub>endo</sub>):</b> Dùng biến đổi bảo toàn tổng số mol hai đồng phân <code>%endo = [r ÷ (1 + r)] × 100%</code> và kiểm tra giới hạn vật lý khi <code>ΔΔG<sup>‡</sup> &gt; 0</code> thì <code>%endo &gt; 50%</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: "Cách 1: Thuyết trạng thái chuyển tiếp Eyring ★",
          title: "Chứng minh tỉ lệ phân nhánh động học song song từ phương trình Eyring – Polanyi",
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Đổi đơn vị chuẩn SI &amp; Thiết lập sơ đồ hai nhánh động học song song):</b> Xét hai hướng cộng đóng vòng <code>[4+2]</code> cạnh tranh đồng thời và không thuận nghịch ở nhiệt độ thấp <code>T = 300 K</code> giữa xiclopenta-1,3-đien (<code>D</code>) và anhiđrit maleic (<code>M</code>):</p>
            <ul>
              <li><b>Độ chênh năng lượng tự do hoạt hóa chuẩn SI:</b> <code>ΔΔG<sup>‡</sup> = ΔG<sup>‡</sup>(exo) − ΔG<sup>‡</sup>(endo) = 5.480 kJ/mol = 5.480 × 1000 J/mol = 5480 J/mol</code> (dấu dương xác nhận trạng thái chuyển tiếp <i>endo</i> nằm thấp hơn trạng thái chuyển tiếp <i>exo</i>).</li>
              <li><b>Nhiệt độ tuyệt đối và tích năng lượng nhiệt mol:</b> <code>T = 300 K</code>; hằng số khí <code>R = 8.314 J·mol⁻¹·K⁻¹</code> ⇒ <code>R · T = 8.314 × 300 = 2494.2 J/mol</code>.</li>
              <li><b>Cơ chế động học:</b> Hai nhánh <code>D + M → Sản phẩm endo (k<sub>endo</sub>)</code> và <code>D + M → Sản phẩm exo (k<sub>exo</sub>)</code> đều là phản ứng lưỡng phân tử đồng bộ bậc hai sơ cấp xuất phát từ cùng một hỗn hợp tác chất tại mọi thời điểm <code>t</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Hệ có <code>ΔΔG<sup>‡</sup> = 5480 J/mol</code> và năng lượng nhiệt mol <code>R · T = 2494.2 J/mol</code> dưới chế độ kiểm soát động học hoàn toàn.</p>

            <p><b>Bước 2 (Áp dụng phương trình Eyring &amp; Định lý phân nhánh động học song song lập biểu thức chữ):</b> Theo thuyết trạng thái chuyển tiếp Eyring, hằng số tốc độ mỗi nhánh tại nhiệt độ <code>T</code> là <code>k = (k<sub>B</sub>T ÷ h) · exp(−ΔG<sup>‡</sup> ÷ RT)</code> (với hệ số truyền qua <code>κ = 1</code> như nhau cho hai hướng đóng vòng cùng bản chất). Chia vế theo vế hai phương trình tốc độ tức thời <code>d[endo]/dt = k<sub>endo</sub>[D][M]</code> và <code>d[exo]/dt = k<sub>exo</sub>[D][M]</code>, thừa số tiền mũ phổ quát <code>k<sub>B</sub>T ÷ h</code> và tích nồng độ <code>[D][M]</code> tự triệt tiêu hoàn toàn:</p>
            <div class="math-block"><span class="m-frac"><span class="num">d[endo]</span><span class="den">d[exo]</span></span> = <span class="m-frac"><span class="num">k<sub>endo</sub></span><span class="den">k<sub>exo</sub></span></span> = <span class="m-frac"><span class="num">exp[−ΔG<sup>‡</sup>(endo) ÷ RT]</span><span class="den">exp[−ΔG<sup>‡</sup>(exo) ÷ RT]</span></span> = exp(<span class="m-frac"><span class="num">ΔG<sup>‡</sup>(exo) − ΔG<sup>‡</sup>(endo)</span><span class="den">R · T</span></span>) = exp(<span class="m-frac"><span class="num">ΔΔG<sup>‡</sup></span><span class="den">R · T</span></span>)</div>
            <p>Tích phân từ <code>t = 0</code> (khi chưa có sản phẩm: <code>n<sub>endo</sub> = n<sub>exo</sub> = 0</code>) tới thời điểm bất kỳ cho tỉ số mol bất biến <code>r = n<sub>endo</sub> ÷ n<sub>exo</sub> = k<sub>endo</sub> ÷ k<sub>exo</sub></code>. Từ bảo toàn tổng hai đồng phân <code>n<sub>tổng</sub> = n<sub>endo</sub> + n<sub>exo</sub></code>, phần trăm số mol đồng phân <i>endo</i> được xác định bởi:</p>
            <div class="math-block"><code>%endo</code> = <span class="m-frac"><span class="num">n<sub>endo</sub></span><span class="den">n<sub>endo</sub> + n<sub>exo</sub></span></span> × 100% = <span class="m-frac"><span class="num">r</span><span class="den">1 + r</span></span> × 100%, &nbsp;&nbsp;&nbsp; với &nbsp; <code>r</code> = exp(<span class="m-frac"><span class="num">ΔΔG<sup>‡</sup></span><span class="den">R · T</span></span>)</div>
            <p>✅ <b>Chốt Bước 2:</b> Phần trăm sản phẩm động học <i>endo</i> phụ thuộc duy nhất vào tỉ số không thứ nguyên <code>ΔΔG<sup>‡</sup> ÷ (R · T)</code> qua hàm <code>%endo = 100% × r ÷ (1 + r)</code>.</p>

            <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Trước hết tính chính xác số mũ không thứ nguyên rồi lấy hàm mũ tự nhiên <code>e<sup>u</sup></code>:</p>
            <div class="math-block"><code>u</code> = <span class="m-frac"><span class="num">ΔΔG<sup>‡</sup></span><span class="den">R · T</span></span> = <span class="m-frac"><span class="num">5480 J/mol</span><span class="den">2494.2 J/mol</span></span> = 2.1970973 &nbsp; ⇒ &nbsp; <code>r</code> = <span class="m-frac"><span class="num">k<sub>endo</sub></span><span class="den">k<sub>exo</sub></span></span> = e<sup>2.1970973</sup> = 8.998854 ≈ 9.00</div>
            <p>Thay giá trị chưa làm tròn <code>r = 8.998854</code> vào công thức phần trăm mol để tránh sai số làm tròn trung gian:</p>
            <div class="math-block"><code>%endo</code> = <span class="m-frac"><span class="num">8.998854</span><span class="den">1 + 8.998854</span></span> × 100% = <span class="m-frac"><span class="num">8.998854</span><span class="den">9.998854</span></span> × 100% = 89.99885% ≈ <b>90.0%</b></div>
            <p>✅ <b>Chốt Bước 3:</b> Làm tròn đến 1 chữ số thập phân, sản phẩm <i>endo</i> chiếm <code>90.0%</code> số mol hỗn hợp động học (đồng phân <i>exo</i> chỉ chiếm <code>10.0%</code>).</p>

            <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra giới hạn nhiệt động – động học &amp; Kết luận):</b></p>
            <ul>
              <li><b>Thử lại ngược độ chênh rào hoạt hóa:</b> Từ <code>%endo = 90.0%</code> và <code>%exo = 10.0%</code>, ta có <code>r = 90.0 ÷ 10.0 = 9.00</code> ⇒ <code>ΔΔG<sup>‡</sup> = R · T · ln(9.00) = 2494.2 × 2.197225 = 5480.3 J/mol = 5.480 kJ/mol</code> (khớp tuyệt đối 4 chữ số có nghĩa của đề bài!).</li>
              <li><b>Ý nghĩa hóa lý hữu cơ sâu sắc:</b> Chỉ một sự bền hóa quỹ đạo thứ cấp rất khiêm tốn cỡ một liên kết hiđro yếu (<code>5.48 kJ/mol ≈ 1.31 kcal/mol</code>) ở <code>300 K</code> đã đủ khuếch đại tốc độ hình thành đồng phân <i>endo</i> lên gấp <code>9.00</code> lần hướng <i>exo</i>! Nếu đun nóng lâu ở nhiệt độ cao (<code>~470 K</code>) nơi phản ứng retro-Diels–Alder mở vòng thuận nghịch xảy ra, hệ mới dịch chuyển dần sang kiểm soát nhiệt động giàu đồng phân <i>exo</i> bền hơn.</li>
            </ul>
            <p>Vậy phần trăm mol sản phẩm <i>endo</i> thu được trong hỗn hợp động học là <b><code>90.0%</code></b>.</p>
          `
        },
        {
          tab: "Cách 2: Hàm phân bố Fermi–Logistic & Quy tắc log₁₀",
          title: "Tính trực tiếp một bước qua hàm sigmoid năng lượng tự do và quy chuẩn 5.74 kJ/mol mỗi bậc 10",
          bodyHtml: `
            <p><b>Bước 1 (Rút gọn trực tiếp biểu thức %endo về hàm phân bố Logistic hai mức năng lượng không qua biến trung gian r):</b> Chia cả tử và mẫu của <code>%endo = k<sub>endo</sub> ÷ (k<sub>endo</sub> + k<sub>exo</sub>) × 100%</code> cho <code>k<sub>endo</sub></code>, ta thu được hàm sigmoid thống kê Boltzmann–Eyring cực gọn (loại bỏ hoàn toàn nguy cơ tràn số hoặc làm tròn sớm của <code>r</code>):</p>
            <div class="math-block"><code>%endo</code> = <span class="m-frac"><span class="num">100%</span><span class="den">1 + (k<sub>exo</sub> ÷ k<sub>endo</sub>)</span></span> = <span class="m-frac"><span class="num">100%</span><span class="den">1 + exp(−ΔΔG<sup>‡</sup> ÷ RT)</span></span></div>

            <p><b>Bước 2 (Đối chiếu qua thang logarit thập phân chuẩn Olympiad 2.3026 RT = 5.743 kJ/mol tại 300 K):</b> Trong Hóa hữu cơ vật lý (Olimpiada Chemiczna &amp; IChO), năng lượng chuyển đổi một bậc thập phân (tỉ lệ <code>10 : 1</code>) ở <code>300 K</code> là hằng số vàng <code>E₁₀ = R · T · ln 10 = 2494.2 × 2.302585 = 5743.1 J/mol = 5.743 kJ/mol</code>. Thay số trực tiếp:</p>
            <div class="math-block"><code>log₁₀(k<sub>endo</sub> ÷ k<sub>exo</sub>)</code> = <span class="m-frac"><span class="num">5.480 kJ/mol</span><span class="den">5.7431 kJ/mol</span></span> = 0.95419 &nbsp; ⇒ &nbsp; <code>%endo</code> = <span class="m-frac"><span class="num">100%</span><span class="den">1 + 10<sup>−0.95419</sup></span></span> = <span class="m-frac"><span class="num">100%</span><span class="den">1 + 0.111125</span></span> = <b>90.0%</b></div>

            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cả hai cách đều hội tụ chính xác về <code>89.999% ≈ 90.0%</code>. Trong phòng thi Olympiad quốc tế khi gặp các bài toán chọn lọc quang học (<i>ee%</i> trong xúc tác bất đối xứng <code>ee = tanh(ΔΔG<sup>‡</sup> ÷ 2RT)</code>) hoặc chọn lọc vùng/lập thể có <code>ΔΔG<sup>‡</sup></code> lớn (<code>15–25 kJ/mol</code>), <b>mốc nhẩm 5.7 kJ/mol ≈ tỉ lệ 10 : 1 (91%), 11.5 kJ/mol ≈ 100 : 1 (99%), 17.2 kJ/mol ≈ 1000 : 1 (99.9%) của Cách 2</b> giúp bạn kiểm soát bậc độ lớn của đáp số ngay trong 2 giây trước cả khi chạm tay vào máy tính!</p>
          `
        }
      ],
      finalAnswerHtml: "Hỗn hợp sản phẩm động học ở <code>300 K</code> chứa <code>90.0%</code> đồng phân <i>endo</i> (tỉ lệ <i>endo</i> : <i>exo</i> = <code>9.0 : 1.0</code>).",
      answerCalcHtml: "<code>ΔΔG<sup>‡</sup> = 5480 J/mol</code>; <code>RT = 8.314 × 300 = 2494.2 J/mol ⇒ k<sub>endo</sub>/k<sub>exo</sub> = exp(5480 ÷ 2494.2) = 8.999 ≈ 9.00 ⇒ %endo = 8.999 ÷ (1 + 8.999) × 100% = 90.0%</code>.",
      answerVerifyHtml: "Kiểm chứng hai chiều: với <code>%endo = 90.0%</code> thì <code>%exo = 10.0% ⇒ k<sub>endo</sub>/k<sub>exo</sub> = 9.00 ⇒ ΔΔG<sup>‡</sup> = 8.314 × 300 × ln(9.00) = 5480.3 J/mol = 5.480 kJ/mol</code> (khớp tuyệt đối đề gốc và quy chuẩn <code>5.74 kJ/mol ↔ 10 : 1</code> ở <code>300 K</code>).",
      trapHtml: `
        <div class="trap-title">⚠️ Các bẫy động học lập thể kinh điển ở Bài 1 (Đóng vòng Diels–Alder Endo/Exo)</div>
        <ul>
          <li><b>Bẫy 1 (Quên đổi ΔΔG<sup>‡</sup> từ kJ/mol sang J/mol trước khi chia cho R = 8.314 J·mol⁻¹·K⁻¹):</b> Nếu bấm thẳng <code>exp(5.480 ÷ 2494.2) = exp(0.002197) = 1.0022</code>, thí sinh sẽ thu được đáp số sai lệch hoàn toàn <code>50.1%</code>!</li>
          <li><b>Bẫy 2 (Viết thẳng tỉ số r = 9.0 làm đáp số hoặc chia nhầm r / 100 thay vì r / (1 + r)):</b> Ra được <code>k<sub>endo</sub> / k<sub>exo</sub> = 9.0</code> nhưng vội kết luận <code>90%</code> bằng cảm tính sai hoặc nhầm tỉ lệ <code>9 : 1</code> thành <code>88.9%</code> (chia cho 9 thay vì chia cho <code>9 + 1 = 10</code>!).</li>
          <li><b>Bẫy 3 (Đảo ngược dấu số mũ vì tưởng sản phẩm exo ít cản trở không gian hơn nên tốc độ tạo thành nhanh hơn):</b> Ở <code>300 K</code> dưới kiểm soát động học, tương tác quỹ đạo thứ cấp làm <code>ΔG<sup>‡</sup>(endo) &lt; ΔG<sup>‡</sup>(exo)</code> nên <i>endo</i> là sản phẩm chính (<code>90.0%</code>); nếu đảo dấu thành <code>exp(−2.197) = 1/9</code> sẽ ra đáp số ngược <code>10.0%</code>!</li>
        </ul>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Sự đối lập giữa <b>sản phẩm động học <i>endo</i></b> (ưu tiên ở nhiệt độ thấp, thời gian ngắn nhờ tương tác quỹ đạo biên thứ cấp HOMO–LUMO) và <b>sản phẩm nhiệt động <i>exo</i></b> (ưu tiên khi đun nóng thuận nghịch lâu dài, điển hình là phản ứng furan + maleimit) là thước đo kinh điển nhất để phân biệt hai chế độ điều khiển phản ứng hữu cơ trong đề thi IChO!</p>
      `,

      exam2: {
        title: "Bảo Toàn Đối Xứng Đóng Vòng Đồng Bộ Syn [4+2] Trên 4 Tâm Bất Đối Mới Của Vòng Xiclohexen",
        exam: "Olimpiada Chemiczna (Ba Lan) & USNCO Part II",
        twistSummary: "Kết hợp quy tắc Out–In–Cis trên đien (2E,4E) với cộng syn trên đienophin trans (E) để khóa cứng 16 cấu hình lý thuyết xuống chỉ còn đúng 1 cặp đối quang racemic (2 đồng phân)!",
        answerUnit: "đồng phân",
        answerTolerance: {"value": 2, "relTol": 0.001, "absTol": 0.01},
        answerPlaceholder: "Nhập tổng số đồng phân lập thể sản phẩm (VD: 2)...",
        acceptedAnswers: ["2"],
        statementHtml: `
          <p>Thực hiện phản ứng đóng vòng Diels–Alder đồng bộ (<i>concerted suprafacial syn-addition</i>, tuân theo quy tắc bảo toàn đối xứng obitan Woodward–Hoffmann <code>[π4<sub>s</sub> + π2<sub>s</sub>]</code>) giữa đien đối xứng <code>(2E,4E)-hexa-2,4-đien</code> (<code>CH₃–CH=CH–CH=CH–CH₃</code>, phản ứng qua cấu dạng phẳng <i>s-cis</i>) và đienophin đối xứng cấu hình <i>trans</i> là <code>(E)-but-2-enđinitril</code> (fumaronitril, <code>NC–CH=CH–CN</code>). Sản phẩm cộng đóng vòng là dẫn xuất <code>4,5-đixiano-3,6-đimetylxiclohex-1-en</code> chứa tới <code>4</code> nguyên tử cacbon bất đối mới hình thành liên tiếp trên vòng xiclohexen tại các vị trí <code>C3, C4, C5, C6</code>.</p>
          <p>Xác định tổng số đồng phân lập thể sản phẩm tạo ra từ phản ứng trên khi xét đầy đủ cấu hình lập thể không gian tại cả <code>4</code> tâm bất đối mới (<code>C3, C4, C5, C6</code>).</p>
        `,
        hints: [
          "Xét riêng đien <code>(2E,4E)-hexa-2,4-đien</code> ở cấu dạng chữ C (<i>s-cis</i>): cả hai nhóm <code>–CH₃</code> đầu mạch đều chĩa ra phía ngoài (<i>out – out</i>). Theo quy tắc đồng bộ <b>Out–In–Cis</b>, hai nhóm cùng hướng <i>out</i> bắt buộc phải nằm <b>cùng một phía (<i>cis</i>)</b> đối với nhau tại <code>C3</code> và <code>C6</code> trên vòng xiclohexen!",
          "Xét riêng đienophin <i>trans</i> fumaronitril <code>(E)-NC–CH=CH–CN</code>: vì phản ứng cộng hợp <i>syn</i> một bước không quay quanh liên kết, quan hệ <b><i>trans</i></b> giữa hai nhóm <code>–CN</code> tại <code>C4</code> và <code>C5</code> được bảo toàn tuyệt đối (một nhóm hướng lên, một nhóm hướng xuống)!",
          "Vì đienophin là <i>trans</i> đối xứng nên trong MỌI hướng tiếp cận luôn có đúng 1 nhóm <code>–CN</code> nằm <i>endo</i> và 1 nhóm <code>–CN</code> nằm <i>exo</i> (không tách thành hai cặp <i>endo / exo</i> riêng như đienophin <i>cis</i>!). Hãy kiểm tra xem phân tử sản phẩm có mặt phẳng hay tâm đối xứng không để kết luận nó là 1 hợp chất <i>meso</i> hay 1 cặp đối quang (<code>2</code> enantiomer)!"
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Nhìn thấy vòng sản phẩm <code>4,5-đixiano-3,6-đimetylxiclohex-1-en</code> sở hữu tới <code>4</code> nguyên tử cacbon bất đối (<code>C3, C4, C5, C6</code>), phản xạ công thức học vẹt <code>2ⁿ = 2⁴ = 16</code> (hoặc trừ đối xứng còn <code>10</code> đồng phân cấu hình tổng cộng của khung cấu tạo đó) sẽ sập bẫy ngay lập tức! Điểm kỳ diệu của phản ứng Diels–Alder <code>[π4<sub>s</sub> + π2<sub>s</sub>]</code> là tính <b>đặc thù lập thể tuyệt đối</b> (<i>100% stereospecificity</i>): hai liên kết <code>σ</code> mới <code>C3–C4</code> và <code>C6–C5</code> khép lại đồng thời trên cùng một mặt phẳng tiếp cận mà không qua bất kỳ trung gian lưỡng cực hay gốc tự do nào kịp quay tự do. Do đó cấu hình tương đối của cặp <code>(C3, C6)</code> bị khóa cứng <code>100%</code> là <b><i>cis</i></b> (do hai nhóm <code>–CH₃</code> của <code>(2E,4E)</code> đều ở vị trí <i>out</i>), còn cấu hình tương đối của cặp <code>(C4, C5)</code> bị khóa cứng <code>100%</code> là <b><i>trans</i></b> (bảo toàn từ fumaronitril). Hơn nữa, khác hẳn với đienophin <i>cis</i> (như maleonitril có hai chế độ <i>endo-endo</i> và <i>exo-exo</i> khác nhau), ở đienophin <i>trans</i> đối xứng thì hễ đầu <code>C4–CN</code> chĩa vào dưới đien (<i>endo</i>) thì đầu <code>C5–CN</code> tự động chĩa ra ngoài (<i>exo</i>)! Kết hợp hai ràng buộc <code>(3,6)-cis</code> và <code>(4,5)-trans</code> phá vỡ mặt phẳng gương đối xứng của vòng xiclohexen, biến sản phẩm duy nhất thành một phân tử thủ tính (<i>chiral</i>, nhóm điểm <code>C₁</code>) tồn tại dưới dạng <b>hỗn hợp racemic <code>1 : 1</code> gồm đúng <code>2</code> chất đối quang</b>!</p>
          <ol>
            <li><b>Mở khóa 1 (Áp dụng quy tắc Out–In–Cis khóa cấu hình tương đối tại C3 và C6 của đien):</b> Xác nhận ở cấu dạng <i>s-cis</i> của <code>(2E,4E)-hexa-2,4-đien</code>, hai nhóm <code>–CH₃</code> cùng hướng ra ngoài (<i>out, out</i>) nên khi xoay đồng bộ (<i>disrotatory-like</i>) tạo liên kết <code>σ</code> trên cùng một mặt sẽ nằm <b><i>cis</i></b> với nhau (cùng nét đậm hoặc cùng nét đứt).</li>
            <li><b>Mở khóa 2 (Áp dụng bảo toàn lập thể syn khóa cấu hình tương đối tại C4 và C5 của đienophin):</b> Fumaronitril có cấu hình <code>(E)</code> (<i>trans</i>) nên hai nhóm <code>–CN</code> ở <code>C4, C5</code> bắt buộc nằm ngược phía nhau (một nét đậm, một nét đứt), đồng thời tự triệt tiêu sự phân nhánh <i>endo/exo</i> diastereomer.</li>
            <li><b>Mở khóa 3 (Kiểm tra yếu tố đối xứng σ, i, S<sub>n</sub> để đếm chính xác cặp đối quang):</b> Phối hợp <code>(3-lên-Me, 6-lên-Me)</code> với <code>(4-xuống-CN, 5-lên-CN)</code> và ảnh gương <code>(4-lên-CN, 5-xuống-CN)</code> để chứng minh hai cấu trúc không chồng khít lên nhau và có cấu hình tuyệt đối đối lập hoàn toàn <code>(3R,4R,5R,6S)</code> vs <code>(3S,4S,5S,6R)</code>!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Dựng cấu dạng phản ứng s-cis của đien &amp; Hình học phẳng của đienophin):</b> Đánh số chuẩn vòng sản phẩm <code>4,5-đixiano-3,6-đimetylxiclohex-1-en</code> sao cho nối đôi mới nằm ở <code>C1=C2</code>, hai cacbon đầu mút của đien trở thành <code>C3</code> và <code>C6</code>, còn hai cacbon của đienophin trở thành <code>C4</code> và <code>C5</code>:</p>
          <ul>
            <li><b>Hình học của đien <code>(2E,4E)-hexa-2,4-đien</code>:</b> Khi quay liên kết đơn trung tâm về cấu dạng chữ C phẳng <i>s-cis</i> (nhóm điểm đối xứng <code>C<sub>2v</sub></code>), cả hai nối đôi đầu mạch đều mang cấu hình <code>E</code> nên hai nhóm <code>–CH₃</code> ở <code>C3</code> và <code>C6</code> đều chĩa ra ngoài lề (vị trí <i>out</i>), còn hai nguyên tử <code>–H</code> đều chĩa vào lòng chữ C (vị trí <i>in</i>).</li>
            <li><b>Hình học của đienophin <code>(E)-NC–CH=CH–CN</code> (fumaronitril):</b> Phân tử phẳng đối xứng tâm (nhóm điểm <code>C<sub>2h</sub></code>), trong đó hai nhóm thế <code>–CN</code> tại <code>C4</code> và <code>C5</code> nằm đối diện nhau (<i>trans</i>) qua trục nối đôi <code>C=C</code>.</li>
            <li><b>Bản chất cơ chế:</b> Cộng đóng vòng đồng bộ <code>[π4<sub>s</sub> + π2<sub>s</sub>]</code> xảy ra trong một bước duy nhất từ hai tác chất đều phi thủ tính (<i>achiral</i>, quang học không hoạt động).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Đien đối xứng <code>(2E,4E)</code> có cặp nhóm <code>–CH₃</code> kiểu <i>(out, out)</i>, còn đienophin đối xứng <code>(E)</code> có cặp nhóm <code>–CN</code> kiểu <i>trans</i>.</p>

          <p><b>Bước 2 (Áp dụng định luật bảo toàn lập thể Woodward–Hoffmann khóa cấu hình tương đối của 4 tâm C3..C6):</b> Xét sự tiến vào của đienophin từ mặt dưới của mặt phẳng đien <i>s-cis</i> để tạo đồng thời hai liên kết <code>σ</code> mới <code>C3–C4</code> và <code>C6–C5</code>:</p>
          <div class="math-block"><code>Đien (out-CH₃, out-CH₃)</code> + <code>Đienophin (trans-CN, CN)</code> &nbsp; ⟶ &nbsp; <code>Vòng Xiclohexen [(3,6)-cis-đimetyl ; (4,5)-trans-đixiano]</code></div>
          <ul>
            <li><b>Tại cặp tâm <code>(C3, C6)</code> — Quy tắc Out–In–Cis:</b> Khi hai thùy dưới của obitan <code>p<sub>z</sub></code> tại <code>C3</code> và <code>C6</code> cụp đồng bộ xuống dưới để ghép với đienophin, cả hai nhóm <code>–CH₃</code> đang nằm ở vị trí <i>out</i> cùng bị bật ngửa lên mặt trên (cùng mang nét đậm <b>▲</b>: <code>3-lên-CH₃, 6-lên-CH₃</code>). Vậy <code>C3</code> và <code>C6</code> bắt buộc <code>100%</code> ở cấu hình <b><i>cis</i></b> với nhau!</li>
            <li><b>Tại cặp tâm <code>(C4, C5)</code> — Quy tắc cộng <i>syn</i> và triệt tiêu <i>endo/exo</i>:</b> Vì đienophin cộng <i>syn</i> lên một mặt nối đôi <code>(E)</code> nên hai nhóm <code>–CN</code> giữ nguyên vị trí <b><i>trans</i></b> trên vòng (một nhóm hướng lên <b>▲</b>, một nhóm hướng xuống <b>▽</b>). Hơn nữa, vì hai nhóm <code>–CN</code> nằm <i>trans</i> đối xứng, ở bất kỳ tư thế chồng lấp nào cũng luôn có <b>đúng 1 nhóm <code>–CN</code> hướng vào dưới đien (<i>endo</i> → xuống ▽) và đúng 1 nhóm <code>–CN</code> hướng ra ngoài (<i>exo</i> → lên ▲)</b> — hoàn toàn không tồn tại cặp đồng phân dia <i>endo ≠ exo</i>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Toàn bộ sản phẩm của phản ứng đều có chung một bộ quan hệ lập thể tương đối duy nhất: hai nhóm <code>–CH₃ (C3, C6)</code> nằm <i>cis</i> và hai nhóm <code>–CN (C4, C5)</code> nằm <i>trans</i>.</p>

          <p><b>Bước 3 (Kiểm kê toàn bộ 4 tư thế tiếp cận không gian &amp; Xác định cấu hình tuyệt đối R/S):</b> Ta liệt kê đủ <code>2 (mặt đien) × 2 (mặt đienophin) = 4</code> tổ hợp va chạm hình học và rút gọn bằng phép quay cứng vật lý trong không gian 3 chiều:</p>
          <div class="math-block"><b>Đồng phân (I):</b> <code>(3▲-CH₃, 4▽-CN, 5▲-CN, 6▲-CH₃)</code> &nbsp; ≡ &nbsp; Cấu hình tuyệt đối <code>(3R, 4R, 5R, 6S)</code><br/><b>Đồng phân (II):</b> <code>(3▲-CH₃, 4▲-CN, 5▽-CN, 6▲-CH₃)</code> &nbsp; ≡ &nbsp; Cấu hình tuyệt đối <code>(3S, 4S, 5S, 6R)</code></div>
          <ul>
            <li><b>Khi đienophin tiến vào từ mặt dưới đien (<code>3▲-CH₃, 6▲-CH₃</code>):</b> Mặt thứ nhất của fumaronitril cho <b>Đồng phân (I)</b> <code>(4▽-CN, 5▲-CN)</code>; lật mặt kia của fumaronitril cho <b>Đồng phân (II)</b> <code>(4▲-CN, 5▽-CN)</code>.</li>
            <li><b>Khi đienophin tiến vào từ mặt trên đien (<code>3▽-CH₃, 6▽-CH₃</code>):</b> Ta thu được <code>(3▽-CH₃, 4▲-CN, 5▽-CN, 6▽-CH₃)</code> và <code>(3▽-CH₃, 4▽-CN, 5▲-CN, 6▽-CH₃)</code>. Thực hiện phép quay cứng cả vòng xiclohexen một góc <code>180°</code> quanh trục nằm trong mặt phẳng vòng đi qua trung điểm <code>C1=C2</code> và trung điểm <code>C4–C5</code> (phép quay này hoán vị <code>C3 ↔ C6</code>, <code>C4 ↔ C5</code> đồng thời đảo <code>▲ ↔ ▽</code>!): cấu trúc thứ nhất biến thành chính xác <code>(3▲-CH₃, 4▲-CN, 5▽-CN, 6▲-CH₃) =</code> <b>Đồng phân (II)</b>, và cấu trúc thứ hai biến thành chính xác <code>(3▲-CH₃, 4▽-CN, 5▲-CN, 6▲-CH₃) =</code> <b>Đồng phân (I)</b>!</li>
            <li><b>Chứng minh (I) và (II) không trùng nhau (không phải <i>meso</i>):</b> Lấy đối xứng gương của <b>(I)</b> qua mặt phẳng trung trực vuông góc với <code>C1=C2</code> và <code>C4–C5</code> (hoán vị <code>3 ↔ 6</code>, <code>4 ↔ 5</code> nhưng giữ nguyên hướng <code>▲/▽</code>), <b>(I)</b> biến thành đúng <b>(II)</b>! Nếu cố quay <b>(I)</b> trong không gian để chồng lên <b>(II)</b>: giữ nguyên <code>(3▲-CH₃, 6▲-CH₃)</code> thì không thể đổi <code>(4▽, 5▲)</code> thành <code>(4▲, 5▽)</code>; còn nếu lật <code>180°</code> vòng thì hai nhóm <code>–CH₃</code> lại lật xuống <code>(3▽, 6▽)</code>! Xác định theo thứ tự ưu tiên Cahn–Ingold–Prelog (tại <code>C3</code>: <code>–C4H(CN)– &gt; –C2H=C1H– &gt; –CH₃ &gt; –H</code>; tại <code>C4</code>: <code>–CN &gt; –C5H(CN)– &gt; –C3H(CH₃)– &gt; –H</code>), <b>(I)</b> là <code>(3R,4R,5R,6S)</code> và <b>(II)</b> là đối quang đảo ngược cả 4 tâm <code>(3S,4S,5S,6R)</code>!</li>
          </ul>
          <p>✅ <b>Chốt Bước 3:</b> Bốn hướng va chạm hội tụ về đúng <b><code>2</code> đồng phân lập thể</b> là cặp đối quang <code>(3R,4R,5R,6S)</code> và <code>(3S,4S,5S,6R)</code> với tỉ lệ <code>1 : 1</code> (hỗn hợp racemic).</p>

          <p><b>Bước 4 (Kiểm chứng định luật bảo toàn tính phi quang hoạt &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra tính quang hoạt tổng cộng:</b> Hai chất đầu <code>(2E,4E)-hexa-2,4-đien</code> và fumaronitril cùng dung môi đều phi thủ tính (<code>[α] = 0°</code>), nên hai trạng thái chuyển tiếp dẫn tới <b>(I)</b> và <b>(II)</b> là ảnh gương của nhau, có năng lượng tự do hoạt hóa <code>ΔG<sup>‡</sup></code> bằng nhau tuyệt đối ⇒ sinh ra hỗn hợp racemic <code>50% (I) : 50% (II)</code> có góc quay cực tổng bằng <code>0°</code> (tuân thủ nghiêm ngặt nguyên lý Pasteur!).</li>
            <li><b>Kiểm tra đối chứng phổ NMR:</b> Vì hai chất đối quang cho cùng một phổ cộng hưởng từ trong dung môi thường, nhưng bên trong mỗi phân tử <b>(I)</b> không còn mặt phẳng gương hay trục <code>C₂</code> (nhóm điểm <code>C₁</code>!), hai nhóm <code>–CH₃</code> tại <code>C3</code> và <code>C6</code> (một nhóm <i>cis</i> với <code>C4–CN</code> kề nó, một nhóm <i>trans</i> với <code>C5–CN</code> kề nó!) trở thành không tương đương hóa học và cho <b>2 tín hiệu doublet tách biệt</b> trên phổ <code>¹H-NMR</code> — bằng chứng thực nghiệm sắc bén xác nhận sự triệt tiêu đối xứng của sản phẩm!</li>
          </ul>
          <p>Vậy phản ứng tạo ra tất cả <b><code>2</code> đồng phân lập thể</b> sản phẩm.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phân rã bậc tự do tổ hợp 2⁴ = 16 cấu hình bằng 3 toán tử ràng buộc đối xứng liên tiếp):</b> Với <code>4</code> tâm bất đối <code>(C3, C4, C5, C6)</code> trên khung vòng đối xứng hai đầu, không gian cấu hình nhị phân chưa ràng buộc có <code>N₀ = 2⁴ = 16</code> bộ chỉ số <code>(R/S)⁴</code>. Ta áp lần lượt 3 định lý cắt giảm bậc tự do của cơ chế quanh vòng:</p>
          <ul>
            <li><b>Ràng buộc 1 (Khóa Out–In–Cis trên đien):</b> Loại bỏ toàn bộ nửa không gian có hai nhóm <code>–CH₃ (C3, C6)</code> nằm <i>trans</i> ⇒ giảm một nửa: <code>16 ÷ 2 = 8</code> tổ hợp.</li>
            <li><b>Ràng buộc 2 (Khóa cộng <i>syn</i> trên đienophin <i>trans</i>):</b> Loại bỏ toàn bộ nửa không gian có hai nhóm <code>–CN (C4, C5)</code> nằm <i>cis</i> ⇒ giảm tiếp một nửa: <code>8 ÷ 2 = 4</code> trạng thái tiếp cận.</li>
          </ul>

          <p><b>Bước 2 (Chia cho bậc đối xứng quay thuần túy |C₂| = 2 của cặp tác chất để khử cấu trúc trùng lặp):</b> Trong <code>4</code> trạng thái tiếp cận còn lại, tổ hợp hệ phẳng (đien <code>C<sub>2v</sub></code> + fumaronitril <code>C<sub>2h</sub></code>) có phép quay cứng <code>C₂ (180°)</code> biến mặt trên đien thành mặt dưới đien đồng thời giữ nguyên hình học trạng thái chuyển tiếp, trong khi bản thân sản phẩm có nhóm điểm <code>C₁</code> (bậc quay riêng <code>|G<sub>sp</sub>| = 1</code>, không có mặt phẳng gương <i>meso</i>):</p>
          <div class="math-block"><code>N<sub>đồng phân</sub></code> = <span class="m-frac"><span class="num">2⁴</span><span class="den">2<sub>(khóa đien)</sub> × 2<sub>(khóa đienophin)</sub> × 2<sub>(quay C₂ trùng nhau)</sub></span></span> = <span class="m-frac"><span class="num">16</span><span class="den">8</span></span> = <b>2 đồng phân</b> &nbsp; (1 cặp đối quang racemic)</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Cả hai phương pháp đều khẳng định đáp số chính xác bằng <code>2</code>. Trong các kỳ thi Olimpiada Chemiczna (Ba Lan) và USNCO Part II khi đề bài hỏi liên hoàn cho 3 cặp tác chất khác nhau: (a) <code>(2E,4E) + trans-fumaronitril → 2</code> (1 cặp đối quang); (b) <code>(2E,4E) + cis-maleonitril → 2</code> (nhưng là <b>2 đồng phân dia dạng <i>meso</i> không quang hoạt</b>: một <i>endo</i> và một <i>exo</i>!); (c) <code>(2E,4Z) + trans-fumaronitril → 4</code> (2 cặp đối quang racemic!), phương pháp đếm nhóm điểm đối xứng của <b>Cách 2</b> giúp phân biệt rạch ròi từng trường hợp trong 30 giây mà không bao giờ vẽ nhầm hình chiếu 3D!</p>
        `,
        finalAnswerHtml: "Phản ứng tạo ra đúng <code>2</code> đồng phân lập thể sản phẩm (một cặp đối quang racemic: <code>(3R,4R,5R,6S)</code> và <code>(3S,4S,5S,6R)</code>).",
        answerCalcHtml: "<code>(2E,4E)-đien (out, out) ⇒ (3,6)-cis</code>; <code>(E)-fumaronitril ⇒ (4,5)-trans</code> (tự cân bằng 1 CN <i>endo</i> + 1 CN <i>exo</i>); sản phẩm thuộc nhóm điểm <code>C₁</code> (phi đối xứng, không <i>meso</i>) ⇒ tồn tại đúng <code>1 cặp đối quang = 2 đồng phân lập thể</code>.",
        answerVerifyHtml: "Kiểm chứng bằng cấu hình CIP đầy đủ của 4 tâm: đối chiếu gương <code>(3R,4R,5R,6S) ↔ (3S,4S,5S,6R)</code> thấy hai bộ nhãn không trùng nhau dưới phép hoán vị quay trục <code>C₂</code> của khung xiclohexen (quay <code>180°</code> chỉ hoán vị vị trí <code>3↔6, 4↔5</code> giữ nguyên nhãn thành <code>(3S,4R,5R,6R)</code> khác hẳn!), chứng minh chắc chắn có đúng <code>2</code> đồng phân đối quang.",
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Các bẫy lập thể không gian cực hiểm ở Bài 2 (Diels–Alder 4 tâm bất đối)</div>
          <ul>
            <li><b>Bẫy 1 (Nhân đôi giả tạo cho 2 hướng endo và exo nên ra đáp số sai 4 đồng phân):</b> Học sinh quen thuộc với đienophin <i>cis</i> (như anhiđrit maleic) có hai sản phẩm dia <i>endo ≠ exo</i> nên lấy <code>2 (endo/exo) × 2 (đối quang) = 4</code>! Với đienophin <b><i>trans</i> đối xứng</b> như fumaronitril, hễ một nhóm <code>–CN</code> quay vào <i>endo</i> thì nhóm <code>–CN</code> kia bắt buộc quay ra <i>exo</i>, nên <i>endo</i> ở <code>C4</code> và <i>endo</i> ở <code>C5</code> chỉ là hai đối quang của cùng một cặp duy nhất (đáp số đúng là <code>2</code>, không phải <code>4</code>!).</li>
            <li><b>Bẫy 2 (Tưởng hai tác chất đều đối xứng nên sản phẩm phải là hợp chất meso duy nhất → đáp số sai 1):</b> Quên mất rằng <code>(3,6)-cis</code> có mặt phẳng gương <code>σ</code>, nhưng <code>(4,5)-trans</code> lại có trục quay <code>C₂</code> (không có mặt phẳng gương <code>σ</code>!) — hai yếu tố đối xứng lệch pha nhau (<code>σ ∩ C₂ = ∅</code>) triệt tiêu sạch cả hai, biến phân tử sản phẩm thành thủ tính (<i>chiral</i>) gồm <code>2</code> đối quang!</li>
            <li><b>Bẫy 3 (Áp máy móc công thức 2ⁿ = 2⁴ = 16 hoặc 10 đồng phân mà quên tính đặc thù lập thể 100% của cơ chế đồng bộ):</b> Các đồng phân <code>(3,6)-trans</code> hay <code>(4,5)-cis</code> bị cấm hoàn toàn về mặt đối xứng obitan nên không sinh ra một vết nào!</li>
          </ul>
        `
      },

      exam3: {
        title: "Chuỗi Đóng Vòng Robinson Bất Đối Xứng Xúc Tác L-Proline Tổng Hợp Xeton Wieland–Miescher",
        exam: "UKChO Round 2 (RSC) & IChO Preparatory",
        twistSummary: "Theo dõi bảo toàn bộ khung nhị vòng steroid qua chuỗi 2 giai đoạn Cộng hợp liên hợp 1,4-Michael + Ngưng tụ Aldol nội phân tử tách nước (phản ứng Hajos–Parrish–Eder–Sauer–Wiechert).",
        answerUnit: "g",
        answerTolerance: {"value": 24.208, "relTol": 0.006, "absTol": 0.1},
        answerPlaceholder: "Nhập khối lượng xeton Wieland–Miescher theo g (VD: 24.2)...",
        acceptedAnswers: ["24.2", "24.21"],
        statementHtml: `
          <p>Xeton hai vòng <i>Wieland–Miescher</i> (<code>C₁₁H₁₄O₂</code>, <code>M = 178.0 g/mol</code> — viên gạch nền tảng để tổng hợp toàn phần các hoocmôn steroid và hoạt chất kháng ung thư Taxol) được điều chế từ <code>25.20 g</code> <code>2-metylxiclohexan-1,3-đion</code> (<code>C₇H₁₀O₂</code>, <code>M = 126.0 g/mol</code>) tác dụng với lượng dư metyl vinyl xeton (<code>CH₃–CO–CH=CH₂</code>, <code>MVK</code>) qua chuỗi đóng vòng Robinson hai bước liên tiếp: <b>Bước 1</b> là phản ứng cộng hợp liên hợp 1,4-Michael tạo trixeton trung gian <code>2-metyl-2-(3-oxobutyl)xiclohexan-1,3-đion</code> đạt hiệu suất <code>85.0%</code>; <b>Bước 2</b> là phản ứng ngưng tụ aldol nội phân tử tách một phân tử <code>H₂O</code> dưới xúc tác hữu cơ bất đối xứng amino axit <code>L-proline</code> tạo hệ enon hai vòng <i>Wieland–Miescher</i> đạt hiệu suất tinh chế <code>80.0%</code>.</p>
          <p>Tính khối lượng xeton <i>Wieland–Miescher</i> tinh khiết thu được sau hai bước (theo đơn vị <code>g</code>, làm tròn đến 1 chữ số thập phân).</p>
        `,
        hints: [
          "Xác định chất giới hạn: metyl vinyl xeton dùng dư nên mọi phép tính lượng chất phải quy theo <code>2-metylxiclohexan-1,3-đion</code> ban đầu: <code>n₀ = 25.20 ÷ 126.0 = 0.2000 mol</code>.",
          "Kiểm tra tỉ lệ mol hợp thức của chuỗi đóng vòng Robinson: <code>1 mol</code> đixeton (<code>C₇H₁₀O₂</code>) + <code>1 mol MVK (C₄H₆O)</code> → <code>1 mol</code> trixeton trung gian (<code>C₁₁H₁₆O₃</code>) → tách <code>1 mol H₂O</code> cho đúng <code>1 mol</code> xeton <i>Wieland–Miescher</i> (<code>C₁₁H₁₄O₂</code>)!",
          "Nhân số mol ban đầu <code>n₀</code> với tích hiệu suất hai bước nối tiếp <code>0.850 × 0.800 = 0.680</code> rồi nhân với khối lượng mol sản phẩm <code>M = 178.0 g/mol</code>!"
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Đóng vòng <b>Robinson</b> (<i>Robinson Annulation</i>, phát minh bởi Sir Robert Robinson năm 1935 — Nobel Hóa học 1947) là chiến lược ghép thêm một vòng xiclohexenon 6 cạnh mới lên một vòng xeton có sẵn chỉ bằng hai phản ứng cacbonyl cổ điển nối đuôi nhau: (1) <b>Cộng 1,4-Michael</b> giữa carbanion enolat bền của <code>2-metylxiclohexan-1,3-đion</code> (<code>pKₐ ≈ 5.2</code>, rất dễ tách proton ở giữa hai nhóm <code>C=O</code>!) vào cacbon <code>β</code> thiếu electron của <code>CH₃–CO–CH=CH₂</code>, sinh ra trixeton đối xứng tiền thủ tính <code>C₁₁H₁₆O₃</code>; và (2) <b>Ngưng tụ Aldol nội phân tử tách nước</b>: phân tử xúc tác <code>L-proline</code> kết hợp với nhóm <code>C=O</code> mạch nhánh tạo trung gian enamin rồi chọn lọc tấn công vào <i>một trong hai</i> nhóm <code>C=O</code> đối xứng gương trên vòng 6 cạnh (phản ứng bất đối xứng hóa <i>Hajos–Parrish–Eder–Sauer–Wiechert</i>, nền tảng giải Nobel Hóa học 2021 về xúc tác hữu cơ!), khép vòng tạo <code>(S)-(+)-Wieland–Miescher ketone</code> (<code>C₁₁H₁₄O₂</code>) kèm tách <code>1</code> phân tử <code>H₂O</code>! Sai lầm phổ biến của học sinh là quên trừ khối lượng phân tử nước tách ra ở bước ngưng tụ aldol (lấy nhầm <code>M = 126 + 70 = 196 g/mol</code> thay vì <code>178 g/mol</code>) hoặc cộng trung bình hai hiệu suất thay vì nhân tích hiệu suất nối tiếp!</p>
          <ol>
            <li><b>Mở khóa 1 (Thiết lập phương trình hợp thức từng giai đoạn và kiểm chứng bảo toàn nguyên tố C, H, O):</b> Đối chiếu <code>C₇H₁₀O₂ (126.0) + C₄H₆O (70.0) → C₁₁H₁₆O₃ (196.0) → C₁₁H₁₄O₂ (178.0) + H₂O (18.0)</code> để khẳng định tỉ lệ bảo toàn khung cacbon <code>1 : 1 : 1</code>.</li>
            <li><b>Mở khóa 2 (Tính số mol sản phẩm trung gian và sản phẩm cuối qua hiệu suất nối tiếp):</b> Xuất phát từ chất hết <code>n₀ = 25.20 ÷ 126.0 = 0.2000 mol</code>, áp dụng <code>n₂ = n₀ · η₁ · η₂</code>.</li>
            <li><b>Mở khóa 3 (Quy ra khối lượng sản phẩm tinh chế và kiểm chứng Độ kinh tế nguyên tử AE):</b> Nhân số mol thực thu với <code>M<sub>WM</sub> = 178.0 g/mol</code> và đối chiếu với khối lượng lý thuyết cực đại khi hiệu suất 100%.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm chứng phương trình bảo toàn nguyên tử &amp; Xác định số mol chất giới hạn):</b> Viết chuỗi phương trình hóa học thu gọn của quy trình đóng vòng Robinson hai bước:</p>
          <ul>
            <li><b>Giai đoạn 1 (Cộng hợp liên hợp 1,4-Michael, hiệu suất <code>η₁ = 85.0% = 0.850</code>):</b> <code>C₇H₁₀O₂ + C₄H₆O (dư) ⟶ C₁₁H₁₆O₃</code> (trixeton trung gian có <code>M<sub>TG</sub> = 126.0 + 70.0 = 196.0 g/mol</code>).</li>
            <li><b>Giai đoạn 2 (Ngưng tụ Aldol nội phân tử tách nước xúc tác <code>L-proline</code>, hiệu suất <code>η₂ = 80.0% = 0.800</code>):</b> <code>C₁₁H₁₆O₃ ⟶ C₁₁H₁₄O₂ + H₂O</code> (xeton <i>Wieland–Miescher</i> có <code>M<sub>WM</sub> = 196.0 − 18.0 = 178.0 g/mol</code>, khớp hoàn toàn dữ kiện đề bài).</li>
            <li><b>Số mol chất đầu giới hạn <code>2-metylxiclohexan-1,3-đion</code>:</b> Vì metyl vinyl xeton được dùng dư nên toàn bộ lượng sản phẩm tính theo <code>C₇H₁₀O₂</code>: <code>n₀ = m₀ ÷ M₀ = 25.20 g ÷ 126.0 g/mol = 0.2000 mol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Lượng chất đầu giới hạn là <code>n₀(C₇H₁₀O₂) = 0.2000 mol</code> và tỉ lệ hợp thức toàn chuỗi là <code>1 mol C₇H₁₀O₂ : 1 mol C₁₁H₁₆O₃ : 1 mol C₁₁H₁₄O₂</code>.</p>

          <p><b>Bước 2 (Thiết lập hệ thức hiệu suất chuỗi phản ứng nối tiếp &amp; Biểu thức khối lượng sản phẩm):</b> Với chuỗi hai phản ứng nối tiếp có tỉ lệ hợp thức <code>1 : 1</code>, số mol trixeton thu được sau Bước 1 là <code>n₁ = n₀ · η₁</code>, và số mol xeton <i>Wieland–Miescher</i> tinh khiết thu được sau Bước 2 là <code>n₂ = n₁ · η₂ = n₀ · (η₁ · η₂)</code>. Nhân với khối lượng mol <code>M<sub>WM</sub></code>, ta có biểu thức chữ tường minh:</p>
          <div class="math-block"><code>m<sub>WM</sub> = n₂ · M<sub>WM</sub> = n₀ · η₁ · η₂ · M<sub>WM</sub></code> = (<span class="m-frac"><span class="num">m₀</span><span class="den">M₀</span></span>) · <code>η₁ · η₂ · M<sub>WM</sub></code></div>
          <ul>
            <li>Tích <code>η<sub>tổng</sub> = η₁ · η₂</code> là hiệu suất tổng cộng của chuỗi tổng hợp hai bước.</li>
            <li>Tỉ số <code>m₀ ÷ M₀ = n₀</code> là số mol cực đại theo lý thuyết nếu cả hai bước đạt hiệu suất <code>100%</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Công thức tính không nhảy bước là <code>m<sub>WM</sub> = n₀ · η₁ · η₂ · M<sub>WM</sub></code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính tuần tự số mol qua từng giai đoạn thực nghiệm rồi nhân với khối lượng mol <code>178.0 g/mol</code>:</p>
          <div class="math-block"><code>n₁(C₁₁H₁₆O₃)</code> = 0.2000 mol × 0.850 = 0.1700 mol &nbsp; ⇒ &nbsp; <code>n₂(C₁₁H₁₄O₂)</code> = 0.1700 mol × 0.800 = 0.1360 mol</div>
          <p>(Hoặc qua hiệu suất tổng của chuỗi 2 bước: <code>η<sub>tổng</sub> = 0.850 × 0.800 = 0.6800 = 68.0% ⇒ n₂ = 0.2000 × 0.6800 = 0.1360 mol</code>). Khối lượng xeton <i>Wieland–Miescher</i> tinh chế thu được là:</p>
          <div class="math-block"><code>m<sub>WM</sub></code> = 0.1360 mol × 178.0 g/mol = 24.208 g ≈ <b>24.2 g</b></div>
          <p>✅ <b>Chốt Bước 3:</b> Làm tròn đến 1 chữ số thập phân, khối lượng xeton <i>Wieland–Miescher</i> tinh khiết thu được là <code>24.2 g</code>.</p>

          <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra cân bằng khối lượng toàn quy trình &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra khối lượng lý thuyết 100% và sự tăng khối lượng khung cacbon:</b> Mặc dù hiệu suất tổng chỉ đạt <code>68.0%</code>, khối lượng sản phẩm <code>24.208 g</code> lại gần xấp xỉ khối lượng chất đầu <code>25.20 g</code> vì mỗi phân tử chất đầu đã gắn thêm mảnh <code>+C₄H₄ (+52.0 g/mol = +70.0 MVK − 18.0 H₂O)</code>, nâng khối lượng lý thuyết <code>100%</code> lên <code>0.2000 × 178.0 = 35.60 g</code> (và <code>24.208 ÷ 35.60 = 0.6800 = 68.0%</code> khớp tuyệt đối!).</li>
            <li><b>Kiểm tra chỉ số Hóa học xanh (Atom Economy):</b> Độ kinh tế nguyên tử của phản ứng đóng vòng Robinson đạt mức cực cao <code>AE = 178.0 ÷ (126.0 + 70.0) × 100% = 90.82%</code> vì sản phẩm phụ duy nhất tách ra là nước sạch (<code>H₂O</code>), đồng thời xúc tác <code>L-proline</code> chỉ dùng lượng nhỏ (<code>3–5 mol%</code>) mà đạt độ dư đối quang <code>ee &gt; 93%</code>!</li>
          </ul>
          <p>Vậy khối lượng xeton <i>Wieland–Miescher</i> tinh chế thu được là <b><code>24.2 g</code></b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Thiết lập hệ số phóng đại khối lượng khung vòng bảo toàn M<sub>WM</sub> / M₀ không cần qua số mol trung gian):</b> Vì toàn bộ <code>7</code> nguyên tử cacbon của vòng đixeton đầu đi trọn vẹn vào đúng <code>1</code> phân tử hệ nhị vòng <i>Wieland–Miescher</i> (bảo toàn số khung nhị vòng <code>1 : 1</code>), khối lượng sản phẩm lý thuyết cực đại tỉ lệ thuận trực tiếp với khối lượng chất đầu theo hệ số phân tử khối bất biến <code>k<sub>m</sub> = M<sub>WM</sub> ÷ M₀ = 178.0 ÷ 126.0 = 89 ÷ 63</code>.</p>

          <p><b>Bước 2 (Nhân trực tiếp khối lượng đầu với hệ số phân tử khối và tích hiệu suất hai bước):</b></p>
          <div class="math-block"><code>m<sub>WM</sub></code> = <code>m₀</code> × (<span class="m-frac"><span class="num">M<sub>WM</sub></span><span class="den">M₀</span></span>) × (<code>η₁ · η₂</code>) = 25.20 g × <span class="m-frac"><span class="num">178.0</span><span class="den">126.0</span></span> × (0.850 × 0.800) = 35.60 g × 0.680 = 24.208 g ≈ <b>24.2 g</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Phép giản ước <code>25.20 ÷ 126.0 = 0.2000</code> nằm ẩn ngay trong tỉ số khối lượng của <b>Cách 2</b>, trả về cùng đáp số chính xác <code>24.208 g ≈ 24.2 g</code>. Trong các bài thi tổng hợp toàn phần hợp chất thiên nhiên của UKChO và IChO kéo dài 8–12 bước liên tiếp (<i>Total Synthesis of Steroids / Taxol / Strychnine</i>), bạn tuyệt đối không nên tính khối lượng từng chất trung gian ở giữa: chỉ cần kiểm tra bảo toàn tỉ lệ khung vòng <code>1 : 1</code> rồi áp dụng công thức một dòng <code>m<sub>cuối</sub> = m<sub>đầu</sub> · (M<sub>cuối</sub> ÷ M<sub>đầu</sub>) · ∏ η<sub>i</sub></code> của <b>Cách 2</b> là triệt tiêu hoàn toàn sai số làm tròn qua nhiều chặng!</p>
        `,
        finalAnswerHtml: "Khối lượng xeton <i>Wieland–Miescher</i> tinh chế được là <code>24.2 g</code> (chính xác <code>24.208 g</code>, hiệu suất tổng <code>68.0%</code>).",
        answerCalcHtml: "<code>n₀(C₇H₁₀O₂) = 25.20 ÷ 126.0 = 0.2000 mol</code>; <code>η<sub>tổng</sub> = 0.850 × 0.800 = 0.680 ⇒ n(WM) = 0.2000 × 0.680 = 0.1360 mol ⇒ m(WM) = 0.1360 × 178.0 = 24.208 ≈ 24.2 g</code>.",
        answerVerifyHtml: "Kiểm chứng khối lượng lý thuyết 100%: <code>0.2000 mol × (126.0 + 70.0 − 18.0) g/mol = 35.60 g</code>; qua Bước 1 còn <code>0.1700 mol</code> trixeton (<code>33.32 g</code>), qua Bước 2 tách nước đạt 80% thu <code>0.1360 mol × 178.0 = 24.208 g</code> (tỉ lệ <code>24.208 ÷ 35.60 = 68.0%</code> khớp tuyệt đối).",
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Các bẫy tổng hợp hữu cơ thường gặp nhất ở Bài 3 (Đóng vòng Robinson)</div>
          <ul>
            <li><b>Bẫy 1 (Quên tách 1 phân tử H₂O ở bước ngưng tụ aldol thành xeton α,β-không no):</b> Nếu học sinh tự tính phân tử khối sản phẩm bằng cách cộng <code>126.0 + 70.0 = 196.0 g/mol</code> (đây mới là sản phẩm cộng aldol β-hiđroxixeton <code>C₁₁H₁₆O₃</code> chưa tách nước!) sẽ ra đáp số sai <code>0.1360 × 196.0 = 26.66 g</code>!</li>
            <li><b>Bẫy 2 (Áp nhầm hiệu suất trực tiếp lên khối lượng chất đầu 25.20 × 0.680 mà quên đổi theo khối lượng mol):</b> Bấm <code>25.20 × 0.85 × 0.80 = 17.14 g</code> là sai bản chất hóa học vì hiệu suất phản ứng <code>η%</code> luôn được định nghĩa theo tỉ lệ <b>số mol</b> (<code>n<sub>thực</sub> ÷ n<sub>lý thuyết</sub></code>) chứ không phải tỉ lệ gam trực tiếp giữa hai chất có <code>M</code> khác nhau!</li>
            <li><b>Bẫy 3 (Tưởng xúc tác bất đối xứng L-proline chỉ chuyển hóa tối đa 50% như phân giải động học racemic):</b> Đixeton đầu và trixeton trung gian là phân tử <b>tiền thủ tính đối xứng (<i>achiral meso-like prochiral</i>)</b> chứ không phải hỗn hợp racemic, nên phản ứng khử đối xứng hóa (<i>desymmetrization</i>) có hiệu suất cực đại lý thuyết là <b><code>100%</code></b> (chứ không bị giới hạn ở trần <code>50%</code>)!</li>
          </ul>
        `
      },

      exam4: {
        title: "Ưu Thế Số Học Của Chiến Lược Tổng Hợp Hội Tụ (Convergent) So Với Tổng Hợp Tuyến Tính (Linear)",
        exam: "Baltic & Nordic Chemistry Olympiad (BChO / NChO) & IChO",
        twistSummary: "Chứng minh định lý Chuỗi Tuyến Tính Dài Nhất (Longest Linear Sequence — LLS) của E. J. Corey: dù tổng số phản ứng tăng từ 6 lên 7 bước, sơ đồ hội tụ vẫn nâng hiệu suất thu nhận dược chất từ 26.21% vọt lên 40.96%!",
        answerUnit: "%",
        answerTolerance: {"value": 40.96, "relTol": 0.005, "absTol": 0.1},
        answerPlaceholder: "Nhập hiệu suất tổng theo nguyên liệu đầu M₁ (VD: 40.96)...",
        acceptedAnswers: ["40.96", "41.0"],
        statementHtml: `
          <p>Trong thiết kế tổng hợp ngược (<i>Retrosynthetic Analysis</i> — giải Nobel Hóa học 1990 của E. J. Corey) để điều chế một phân tử dược chất đích <code>T</code>, nếu đi theo sơ đồ <b>tổng hợp tuyến tính</b> gồm <code>6</code> bước nối tiếp nhau (<code>A₀ ⟶ A₁ ⟶ A₂ ⟶ A₃ ⟶ A₄ ⟶ A₅ ⟶ A₆ = T</code>) với hiệu suất mỗi bước đều bằng <code>80.0%</code> thì hiệu suất tổng cộng chỉ đạt <code>0.800⁶ × 100% = 26.21%</code>. Để khắc phục sự hao hụt lũy tiến này, nhà hóa học thiết kế lại theo sơ đồ <b>tổng hợp hội tụ (<i>convergent synthesis</i>)</b>: điều chế song song mảnh <code>X</code> qua <code>3</code> bước nối tiếp (hiệu suất <code>80.0%</code> mỗi bước, xuất phát từ <code>1.00 mol</code> nguyên liệu đầu <code>M₁</code>) và điều chế độc lập mảnh <code>Y</code> qua <code>3</code> bước nối tiếp (hiệu suất <code>80.0%</code> mỗi bước, xuất phát từ <code>1.00 mol</code> nguyên liệu đầu <code>M₂</code>), sau đó ghép hai mảnh <code>X + Y ⟶ T</code> theo đúng tỉ lệ hợp thức <code>1 : 1</code> ở bước cuối cùng với hiệu suất cũng bằng <code>80.0%</code>.</p>
          <p>Tính hiệu suất tổng thu nhận dược chất <code>T</code> tính theo <code>1.00 mol</code> nguyên liệu đầu <code>M₁</code> trong sơ đồ tổng hợp hội tụ trên (theo đơn vị <code>%</code>, làm tròn đến 2 chữ số thập phân).</p>
        `,
        hints: [
          "Tính riêng số mol mảnh <code>X</code> thu được ở cuối Nhánh 1 (sau <code>3</code> bước nối tiếp từ <code>1.00 mol M₁</code>): <code>n(X) = 1.00 × 0.800³ = 0.512 mol</code>.",
          "Tính riêng số mol mảnh <code>Y</code> thu được ở cuối Nhánh 2 (sau <code>3</code> bước độc lập từ <code>1.00 mol M₂</code>): <code>n(Y) = 1.00 × 0.800³ = 0.512 mol</code> ⇒ Khi ghép <code>X + Y → T</code> tỉ lệ <code>1 : 1</code>, cả hai mảnh vừa khít không mảnh nào bị thiếu!",
          "Nhân số mol ở nút ghép <code>0.512 mol</code> với hiệu suất bước ghép cuối <code>80.0%</code>: <code>n(T) = 0.512 × 0.800</code> (chú ý <b>tuyệt đối không</b> nhân <code>0.800³ × 0.800³ × 0.800 = 0.800⁷</code>!)."
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao trong công nghiệp hóa dược hiện đại (như tổng hợp thuốc chống HIV <i>Indinavir</i>, kháng thể liên hợp hay tiền chất <i>Halichondrin B / Eribulin</i> dài trên 60 bước!), không một nhà hóa học nào đi nối từng mẩu nhỏ theo một sợi dây thẳng tắp từ đầu đến cuối? Bởi vì trên dây chuyền <b>tuyến tính</b>, một sự hao hụt <code>20%</code> ở bước thứ 5 hay thứ 6 sẽ <b>phá hủy luôn toàn bộ công sức và khối lượng quý giá</b> đã tích lũy qua cả 4–5 bước trước đó (hiệu suất suy giảm theo hàm mũ <code>h<sup>N</sup></code>)! Ngược lại, trong <b>tổng hợp hội tụ</b> (<i>Convergent Synthesis</i>), hai nửa phân tử phức tạp <code>X</code> và <code>Y</code> được chế tạo độc lập trong hai bình cầu song song: sự hao hụt <code>20%/bước</code> khi làm mảnh <code>Y</code> ở Bình 2 hoàn toàn <b>không làm mất một nguyên tử nào</b> của mảnh <code>X</code> đang nằm an toàn ở Bình 1! Cái bẫy lớn nhất mà hơn một nửa thí sinh chưa học lý thuyết đồ thị tổng hợp mắc phải là thấy tổng cộng có <code>3 + 3 + 1 = 7</code> phản ứng hóa học trong phòng thí nghiệm nên nhắm mắt bấm <code>0.800⁷ = 20.97%</code> (thấp hơn cả tổng hợp tuyến tính 6 bước!), quên mất rằng hai nhánh chạy song song độc lập chứ không phải nối tiếp trên cùng một dòng vật chất!</p>
          <ol>
            <li><b>Mở khóa 1 (Theo dõi cân bằng số mol độc lập trên hai nhánh song song M₁ → X và M₂ → Y):</b> Tính chính xác lượng chất thực tế đi tới nút hội tụ từ mỗi bình phản ứng: <code>n(X) = 1.00 × 0.800³ = 0.512 mol</code> và <code>n(Y) = 1.00 × 0.800³ = 0.512 mol</code>.</li>
            <li><b>Mở khóa 2 (Kiểm tra bài toán chất giới hạn tại nút ghép hội tụ X + Y → T):</b> Với tỉ lệ hợp thức <code>1 : 1</code>, lượng sản phẩm tối đa trước khi nhân hiệu suất bước ghép được quyết định bởi <code>min[n(X), n(Y)] = 0.512 mol</code>, sau đó nhân hiệu suất bước ghép <code>0.800</code>.</li>
            <li><b>Mở khóa 3 (Khái quát hóa bằng Định lý Chuỗi Tuyến Tính Dài Nhất LLS và định lượng hệ số vượt trội so với sơ đồ tuyến tính):</b> Đối chiếu <code>H<sub>hội tụ</sub> = 0.800⁴ = 40.96%</code> với <code>H<sub>tuyến tính</sub> = 0.800⁶ = 26.21%</code> để làm rõ mức tăng sản lượng gấp <code>1.5625</code> lần.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Phân tách cấu trúc đồ thị cây phản ứng &amp; Kiểm tra lượng nguyên liệu đầu hai nhánh):</b> Sơ đồ tổng hợp hội tụ dược chất đích <code>T</code> gồm hai nhánh điều chế song song độc lập hội tụ về một nút ghép cuối cùng:</p>
          <ul>
            <li><b>Nhánh 1 (Điều chế mảnh <code>X</code> từ nguyên liệu chuẩn <code>M₁</code>):</b> Xuất phát từ <code>n₀(M₁) = 1.00 mol</code>, đi qua <code>k₁ = 3</code> bước nối tiếp (<code>M₁ ⟶ X₁ ⟶ X₂ ⟶ X</code>) với hiệu suất mỗi bước <code>h = 80.0% = 0.800</code>.</li>
            <li><b>Nhánh 2 (Điều chế mảnh <code>Y</code> từ nguyên liệu phụ trợ <code>M₂</code>):</b> Xuất phát độc lập từ <code>n₀(M₂) = 1.00 mol</code>, đi qua <code>k₂ = 3</code> bước nối tiếp (<code>M₂ ⟶ Y₁ ⟶ Y₂ ⟶ Y</code>) với hiệu suất mỗi bước <code>h = 80.0% = 0.800</code>.</li>
            <li><b>Bước ghép hội tụ cuối cùng:</b> Phản ứng <code>X + Y ⟶ T</code> theo tỉ lệ hợp thức <code>1 : 1 : 1</code> với hiệu suất <code>h<sub>ghép</sub> = 80.0% = 0.800</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Mặc dù toàn sơ đồ thực hiện tổng cộng <code>3 + 3 + 1 = 7</code> phản ứng riêng rẽ, mỗi nguyên tử của nguyên liệu đầu <code>M₁</code> chỉ phải trải qua đúng <code>3 + 1 = 4</code> bước biến đổi hóa học để đi tới phân tử đích <code>T</code>.</p>

          <p><b>Bước 2 (Thiết lập phương trình số mol từng nhánh &amp; Điều kiện chất giới hạn tại nút ghép X + Y ⟶ T):</b> Trên mỗi nhánh đơn tuyến tính riêng biệt, số mol chất thu được bằng số mol đầu nhân tích hiệu suất các bước của riêng nhánh đó. Tại nút ghép tỉ lệ <code>1 : 1</code>, số mol phản ứng lý thuyết bị chặn bởi giá trị nhỏ hơn trong hai lượng <code>n(X)</code> và <code>n(Y)</code>:</p>
          <div class="math-block"><code>n(X) = n₀(M₁) · h³</code>; &nbsp;&nbsp; <code>n(Y) = n₀(M₂) · h³</code> &nbsp; ⇒ &nbsp; <code>n(T) = min[n(X), n(Y)] · h<sub>ghép</sub></code></div>
          <p>Theo định nghĩa chuẩn IUPAC của hóa tổng hợp hữu cơ, hiệu suất tổng thu nhận dược chất đích <code>T</code> tính trên nguyên liệu đầu <code>M₁</code> (với tỉ lệ hợp thức <code>1 mol M₁</code> cấu thành nên <code>1 mol T</code>) là:</p>
          <div class="math-block"><code>H<sub>hội tụ</sub>(theo M₁)</code> = <span class="m-frac"><span class="num">n(T)</span><span class="den">n₀(M₁)</span></span> × 100%</div>
          <p>✅ <b>Chốt Bước 2:</b> Hệ thức tổng quát tại nút ghép hai nhánh song song tỉ lệ <code>1 : 1</code> là <code>n(T) = min[n(X), n(Y)] · h<sub>ghép</sub></code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính tường minh số mol của mảnh <code>X</code> và mảnh <code>Y</code> đem vào bình ghép cuối cùng:</p>
          <div class="math-block"><code>n(X)</code> = 1.00 mol × (0.800)³ = 1.00 × 0.512 = 0.5120 mol<br/><code>n(Y)</code> = 1.00 mol × (0.800)³ = 1.00 × 0.512 = 0.5120 mol</div>
          <p>Vì <code>n(X) = n(Y) = 0.5120 mol</code> khớp đúng tỉ lệ hợp thức <code>1 : 1</code>, cả hai mảnh cùng phản ứng vừa đủ (<code>min[0.5120, 0.5120] = 0.5120 mol</code>). Nhân với hiệu suất bước ghép <code>h<sub>ghép</sub> = 0.800</code> rồi chia cho <code>n₀(M₁) = 1.00 mol</code>:</p>
          <div class="math-block"><code>n(T)</code> = 0.5120 mol × 0.800 = 0.4096 mol &nbsp; ⇒ &nbsp; <code>H<sub>hội tụ</sub></code> = <span class="m-frac"><span class="num">0.4096 mol</span><span class="den">1.00 mol</span></span> × 100% = <b>40.96%</b></div>
          <p>✅ <b>Chốt Bước 3:</b> Hiệu suất tổng thu nhận dược chất <code>T</code> theo nguyên liệu đầu <code>M₁</code> đạt chính xác <code>40.96%</code>.</p>

          <p><b>Bước 4 (Đối chiếu định lượng với sơ đồ tuyến tính, Kiểm tra giới hạn bảo toàn &amp; Kết luận):</b></p>
          <ul>
            <li><b>Định lượng lợi ích đột phá của chiến lược hội tụ:</b> So với sơ đồ tuyến tính 6 bước (<code>H<sub>tuyến tính</sub> = 0.800⁶ = 0.262144 = 26.21%</code>), thiết kế hội tụ thu được <code>0.4096 mol</code> thay vì <code>0.2621 mol</code> dược chất <code>T</code> từ cùng <code>1.00 mol M₁</code> — tăng thêm <code>+14.75</code> điểm phần trăm tuyệt đối, tương đương sản lượng thuốc tăng gấp <code>0.4096 ÷ 0.262144 = 1 ÷ 0.800² = 1.5625 lần</code> (tăng <code>+56.25%</code> lượng thuốc thu hồi!).</li>
            <li><b>Kiểm tra tính đối xứng hai nguyên liệu:</b> Nếu tính hiệu suất theo <code>1.00 mol M₂</code> (hoặc tính theo tổng số cặp mol <code>(M₁, M₂)</code> nạp vào theo đúng hợp thức <code>M₁ + M₂ → T</code>), kết quả cũng đều bằng <code>0.4096 ÷ 1.00 = 40.96%</code>, hoàn toàn nhất quán về mặt bảo toàn khung phân tử.</li>
          </ul>
          <p>Vậy hiệu suất tổng thu nhận dược chất <code>T</code> trong sơ đồ hội tụ là <b><code>40.96%</code></b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Áp dụng Định lý Chuỗi Tuyến Tính Dài Nhất — Longest Linear Sequence LLS trên đồ thị cây tổng hợp):</b> Trong lý thuyết đồ thị tổng hợp ngược (<i>Corey Retrosynthetic Tree Theory</i>), một quy trình tổng hợp không chu trình là một cây có gốc tại sản phẩm đích <code>T</code> và các lá là nguyên liệu đầu <code>M₁, M₂...</code>. Khi các nhánh phụ được cung cấp đủ lượng hợp thức không gây thiếu hụt tại nút ghép, hiệu suất tổng tính từ một lá chính <code>M₁</code> tới gốc <code>T</code> <b>chỉ phụ thuộc vào độ sâu đường đi <code>L<sub>LLS</sub></code> nối từ <code>M₁</code> tới <code>T</code></b>, hoàn toàn độc lập với số bước nằm trên các nhánh song song khác!</p>

          <p><b>Bước 2 (Đếm độ dài đường đi L<sub>LLS</sub> từ M₁ tới T và tính lũy thừa phân số tối giản):</b> Đường đi duy nhất của các nguyên tử thuộc <code>M₁</code> là <code>M₁ → X₁ → X₂ → X → T</code> gồm đúng <code>L<sub>LLS</sub> = 3 + 1 = 4</code> cạnh liên tiếp, mỗi cạnh có hệ số truyền <code>h = 4/5 = 0.800</code>:</p>
          <div class="math-block"><code>H<sub>hội tụ</sub> = h<sup>L<sub>LLS</sub></sup></code> × 100% = (<span class="m-frac"><span class="num">4</span><span class="den">5</span></span>)⁴ × 100% = <span class="m-frac"><span class="num">256</span><span class="den">625</span></span> × 100% = <b>40.96%</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Hai cách cho kết quả trùng khít tuyệt đối <code>256/625 = 40.96%</code>. Trong các đề thi BChO và IChO vẽ sơ đồ tổng hợp toàn phần phức tạp gồm 3–4 nhánh phụ chập vào nhau ở nhiều tầng khác nhau, <b>Định lý LLS của Cách 2</b> cho phép bạn chỉ dùng bút tô đậm đường đi từ nguyên liệu đắt tiền nhất tới sản phẩm cuối, đếm số mũi tên trên đường tô đậm đó để bấm máy trong 5 giây — với một chốt kiểm tra duy nhất là luôn xác nhận nhánh phụ không bị thiếu mol tại nút ghép (như đã kiểm chứng ở Cách 1)!</p>
        `,
        finalAnswerHtml: "Hiệu suất tổng thu nhận dược chất <code>T</code> tính theo <code>1.00 mol M₁</code> trong sơ đồ hội tụ là <code>40.96%</code> (cao gấp <code>1.5625</code> lần sơ đồ tuyến tính <code>26.21%</code>).",
        answerCalcHtml: "<code>n(X) = 1.00 × 0.800³ = 0.512 mol</code>; <code>n(Y) = 1.00 × 0.800³ = 0.512 mol</code>; ghép <code>1 : 1</code> hiệu suất <code>80.0% ⇒ n(T) = 0.512 × 0.800 = 0.4096 mol ⇒ H = (0.4096 ÷ 1.00) × 100% = 40.96%</code>.",
        answerVerifyHtml: "Kiểm chứng qua Định lý Chuỗi Tuyến Tính Dài Nhất (<code>LLS = 3 + 1 = 4</code> bước từ <code>M₁</code> tới <code>T</code>): <code>H = 0.800⁴ × 100% = (4/5)⁴ × 100% = 256/625 × 100% = 40.96%</code>; tỉ số vượt trội so với tuyến tính 6 bước là <code>0.800⁴ ÷ 0.800⁶ = 1 ÷ 0.64 = 1.5625</code> lần.",
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Các bẫy tư duy sơ đồ tổng hợp đa bước thường gặp ở Bài 4</div>
          <ul>
            <li><b>Bẫy 1 (Nhân gộp tất cả 7 mũi tên phản ứng của cả hai nhánh song song thành 0.800⁷):</b> Thấy Nhánh 1 có 3 bước, Nhánh 2 có 3 bước và bước ghép cuối là 7 bước nên bấm <code>0.800⁷ × 100% = 20.97%</code>! Sai lầm này coi hai bình phản ứng độc lập như nối tiếp nhau, dẫn tới nghịch lý phi lý là tổng hợp hội tụ lại tệ hơn tổng hợp tuyến tính!</li>
            <li><b>Bẫy 2 (Quên nhân hiệu suất 80.0% của bước ghép cuối cùng X + Y → T):</b> Dừng lại ở hiệu suất tạo mảnh <code>X</code> là <code>0.800³ × 100% = 51.20%</code> mà quên bước ghép nối thứ tư để tạo ra <code>T</code>.</li>
            <li><b>Bẫy 3 (Chia nhầm cho tổng số mol M₁ + M₂ = 2.00 mol dẫn tới đáp số sai 20.48%):</b> Phản ứng tổng quát có phương trình hợp thức <code>1 M₁ + 1 M₂ → 1 T</code> (cứ 1 mol <code>M₁</code> và 1 mol <code>M₂</code> tạo tối đa lý thuyết <b><code>1.00 mol T</code></b> chứ không phải <code>2.00 mol T</code>!), nên dù tính theo <code>M₁</code>, theo <code>M₂</code> hay theo <code>n<sub>lý thuyết</sub>(T) = 1.00 mol</code> thì mẫu số vẫn là <code>1.00 mol</code> và hiệu suất vẫn là <code>40.96%</code>!</li>
          </ul>
        `
      }
    },

    /* ======================================================================
       406: GIẢI MÃ PHỔ KHỐI MS – HỒNG NGOẠI IR & ĐỘ BẤT BÃO HÒA DBE
       ====================================================================== */
    {
      id: 406,
      grade: 4,
      domain: "lab",
      curriculumRank: 7,
      traditions: ["uk_eu","us","intl"],
      topic: "Chuyên đề 07: Độ Bất Bão Hòa DBE, Giải Mã Tổ Hợp Phổ Khối Lượng EI-MS & Phổ Hồng Ngoại IR",
      shortTitle: "Giải Mã Phổ Khối MS – Hồng Ngoại IR & Độ Bất Bão Hòa DBE",
      title: "Giải Mã Cấu Trúc Đồng Phân Xeton Từ Phân Mảnh α-Cleavage & Chuyển Vị McLafferty Trên MS – IR",
      exam: "UKChO & IChO Preparatory",
      stars: 5,
      vizId: "chem_406_spec",
      vizTitle: "Tổ Hợp Phổ Khối Lượng EI-MS (Vạch m/z) & Phổ Truyền Qua Hồng Ngoại IR (%T Theo cm⁻¹)",
      vizGuideHtml: "Nhấp vào các đỉnh vạch phổ <code>m/z</code> hoặc kéo thanh trượt quét số sóng <code>cm⁻¹</code> để đọc tên mảnh ion phân cắt (<code>M⁺•</code>, base peak, McLafferty) và dao động liên kết tương ứng.",
      answerUnit: "",
      answerPlaceholder: "Nhập giá trị tổng S = DBE + m/z(McLafferty) + k...",
      acceptedAnswers: ["61"],
      statementHtml: `
        <p>Một hợp chất hữu cơ đơn chức <code>X</code> có mạch cacbon <b>không phân nhánh</b>, chỉ chứa <code>C, H, O</code> với thành phần phần trăm khối lượng <code>%C = 69.77%</code>, <code>%H = 11.63%</code> (còn lại là oxy; cho <code>C = 12, H = 1, O = 16</code>). Phân tích tổ hợp phổ học của <code>X</code> ghi nhận:</p>
                <p>• <b>Phổ hồng ngoại (IR):</b> Có một dải hấp thụ rất mạnh, sắc nhọn tại <code>1718 cm⁻¹</code>; hoàn toàn không có dải hấp thụ trong vùng <code>3200–3600 cm⁻¹</code> và không có cặp peak kép cộng hưởng Fermi tại <code>2720 / 2820 cm⁻¹</code>.<br/>• <b>Phổ khối lượng va chạm electron (EI-MS):</b> Xuất hiện peak ion phân tử <code>[M]⁺•</code> tại <code>m/z = 86</code>; vạch cơ sở cao nhất (<i>base peak</i>, cường độ <code>100%</code>) tại <code>m/z = 43</code>; đặc biệt xuất hiện một vạch phân mảnh chuyển vị <b>McLafferty</b> rõ nét tại <code>m/z = m<sub>Mc</sub></code> (do ion phân tử tách loại một phân tử etilen trung hòa <code>C₂H₄</code> thông qua trạng thái chuyển tiếp vòng 6 cạnh chuyển nguyên tử hiđro ở vị trí <code>γ</code> sang oxy cacbonyl).</p>
                <p>Biết tên thay thế IUPAC của <code>X</code> có dạng <i>pentan-k-on</i> và gọi <code>DBE</code> là độ bất bão hòa của <code>X</code>.</p>
                <p>Hãy tính giá trị tổng <code>S = DBE + m<sub>Mc</sub> + k</code>.</p>
      `,
      hints: [
        "Từ <code>M = 86</code> và <code>%C, %H</code> tìm công thức phân tử của <code>X</code> là <code>C₅H₁₀O</code> ⇒ Tính độ bất bão hòa <code>DBE = (2×5 + 2 − 10) ÷ 2</code>.",
        "Dải IR <code>1718 cm⁻¹</code> (dao động <code>C=O</code>), không có <code>–OH</code> và không có <code>–CHO</code> khẳng định <code>X</code> là xeton mạch thẳng: chỉ có 2 ứng viên là <i>pentan-2-on</i> (<code>CH₃–CO–CH₂CH₂CH₃</code>) và <i>pentan-3-on</i> (<code>CH₃CH₂–CO–CH₂CH₃</code>).",
        "Đối chiếu phổ MS: chất nào cắt mạch <code>α</code> cạnh nhóm <code>C=O</code> sinh ra ion acylium <code>[CH₃–C≡O]⁺</code> tại <code>m/z = 43</code> VÀ có nguyên tử <code>H</code> ở cacbon <code>γ</code> để chuyển vị McLafferty tách <code>C₂H₄ (28 u)</code> tạo mảnh <code>m<sub>Mc</sub> = 86 − 28 = 58</code>?"
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Trong xác định cấu trúc hợp chất hữu cơ hiện đại, mỗi phương pháp phổ học cung cấp một mảnh ghép không thể thay thế: <b>phổ hồng ngoại (IR)</b> đọc tần số dao động cộng hưởng của liên kết phân cực để chỉ điểm nhóm chức (ở đây đỉnh nhọn rất mạnh tại <code>1718 cm⁻¹</code> cùng sự vắng mặt hoàn toàn của <code>O–H</code> và cặp cộng hưởng Fermi <code>2720/2820 cm⁻¹</code> của <code>–CHO</code> thu hẹp chất <code>X</code> mạch thẳng <code>C₅H₁₀O</code> về đúng hai đồng phân xeton: <i>pentan-2-on</i> và <i>pentan-3-on</i>!). Làm sao phân biệt hai đồng phân xeton này khi phổ IR của chúng gần như trùng khít nhau? Đó là sân khấu độc tôn của <b>phổ khối lượng va chạm electron (EI-MS)</b>! Khi chùm electron <code>70 eV</code> bắn bật 1 electron cặp không liên kết trên oxy cacbonyl tạo ion phân tử radical <code>[M]⁺• (m/z = 86)</code>, hai cơ chế phân mảnh đặc trưng lập tức phán quyết cấu trúc: (1) <b>Phân cắt <code>α</code> (<i>α-cleavage</i>)</b> ưu tiên vứt bỏ gốc ankyl lớn hơn để tạo cation acylium bền cộng hưởng bát tử <code>[R–C≡O⁺ ↔ R–C⁺=O]</code> (<i>pentan-2-on</i> cho base peak <code>[CH₃CO]⁺</code> tại <code>m/z = 43</code>, còn <i>pentan-3-on</i> chỉ cho <code>[C₂H₅CO]⁺</code> tại <code>m/z = 57</code>!); và (2) <b>Chuyển vị McLafferty</b> qua vòng chuyển tiếp 6 cạnh đòi hỏi bắt buộc phải có <b>nguyên tử hiđro ở cacbon vị trí <code>γ</code></b> — điều kiện mà chỉ <i>pentan-2-on</i> có được còn <i>pentan-3-on</i> hoàn toàn bất lực!</p>
                  <ol>
                    <li><b>Mở khóa 1 (Thiết lập công thức phân tử chính xác từ M = 86, %C, %H và tính độ bất bão hòa DBE):</b> Tìm số nguyên tử <code>C, H, O</code> của <code>X</code> là <code>C₅H₁₀O</code> và khẳng định <code>DBE = 1</code> nằm trọn ở một liên kết đôi <code>C=O</code>.</li>
                    <li><b>Mở khóa 2 (Loại trừ ancol, anđehit bằng phổ IR và chốt chỉ số vị trí k từ base peak α-cleavage m/z = 43):</b> Khẳng định mảnh <code>m/z = 43</code> là ion axetylium <code>[CH₃–C≡O]⁺</code> của <i>pentan-2-on</i> (<code>k = 2</code>).</li>
                    <li><b>Mở khóa 3 (Viết cơ chế chuyển vị vòng 6 cạnh McLafferty tách etilen trung hòa C₂H₄ để tìm m<sub>Mc</sub> và tổng S):</b> Trừ khối lượng phân tử etilen (<code>28 u</code>) khỏi <code>86</code> để xác lập <code>m<sub>Mc</sub> = 58</code> rồi cộng <code>S = DBE + m<sub>Mc</sub> + k</code>.</li>
                  </ol>
      `,
      solutions: [
        {
          tab: "Cách 1: Giải phổ tích hợp DBE–IR–MS ★",
          title: "Quy trình 4 bước chuẩn quốc tế phối hợp phân tích nguyên tố, nhóm chức IR và cơ chế phân mảnh MS",
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Xác lập công thức phân tử &amp; Tính độ bất bão hòa DBE):</b> Từ peak ion phân tử trên phổ EI-MS <code>[M]⁺•</code> tại <code>m/z = 86</code> suy ra khối lượng phân tử danh định của <code>X</code> là <code>M = 86 g/mol</code>. Thành phần phần trăm khối lượng của oxy là <code>%O = 100% − 69.77% − 11.63% = 18.60%</code>. Số nguyên tử từng nguyên tố trong một phân tử <code>X</code> (<code>C<sub>x</sub>H<sub>y</sub>O<sub>z</sub></code>) là:</p>
                      <div class="math-block"><code>x</code> = <span class="m-frac"><span class="num">86 × 69.77%</span><span class="den">12</span></span> = <span class="m-frac"><span class="num">60.00</span><span class="den">12</span></span> = 5; &nbsp;&nbsp; <code>y</code> = <span class="m-frac"><span class="num">86 × 11.63%</span><span class="den">1</span></span> = 10.00 = 10; &nbsp;&nbsp; <code>z</code> = <span class="m-frac"><span class="num">86 × 18.60%</span><span class="den">16</span></span> = <span class="m-frac"><span class="num">16.00</span><span class="den">16</span></span> = 1</div>
                      <p>Vậy công thức phân tử của <code>X</code> là <code>C₅H₁₀O</code>. Áp dụng công thức độ bất bão hòa (tổng số vòng và liên kết <code>π</code>):</p>
                      <div class="math-block"><code>DBE</code> = <span class="m-frac"><span class="num">2 × 5 + 2 − 10</span><span class="den">2</span></span> = <span class="m-frac"><span class="num">2</span><span class="den">2</span></span> = 1</div>
                      <p>✅ <b>Chốt Bước 1:</b> Chất <code>X</code> có công thức phân tử <code>C₅H₁₀O</code> và độ bất bão hòa <code>DBE = 1</code>.</p>

                      <p><b>Bước 2 (Giải mã phổ hồng ngoại IR để khoanh vùng đồng phân cấu tạo):</b> Đối chiếu các dải hấp thụ trên phổ IR của <code>X</code> (mạch cacbon <b>không phân nhánh</b>, đơn chức):</p>
                      <ul>
                        <li><b>Đỉnh rất mạnh, sắc nhọn tại <code>1718 cm⁻¹</code>:</b> Dao động hóa trị kéo – nén đặc trưng của liên kết đôi cacbonyl <code>C=O</code> mạch hở không liên hợp. Riêng nhóm <code>C=O</code> này đã chiếm trọn <code>1</code> liên kết <code>π</code> = <code>DBE</code>, chứng tỏ phần khung hiđrocacbon còn lại no hoàn toàn và mạch hở!</li>
                        <li><b>Không có dải hấp thụ vùng <code>3200 – 3600 cm⁻¹</code>:</b> Loại trừ hoàn toàn nhóm <code>–OH</code> (ancol không no, enol, axit).</li>
                        <li><b>Không có cặp peak kép cộng hưởng Fermi tại <code>2720 / 2820 cm⁻¹</code>:</b> Loại trừ dao động <code>C(O)–H</code> của anđehit <i>pentanal</i> (<code>CH₃CH₂CH₂CH₂CHO</code>).</li>
                      </ul>
                      <p>Với khung 5 cacbon mạch thẳng không phân nhánh mang một chức xeton nội mạch, chỉ còn duy nhất <b>2 ứng viên đồng phân vị trí</b>: <i>pentan-2-on</i> (<code>CH₃–CO–CH₂CH₂CH₃</code>, ứng với <code>k = 2</code>) hoặc <i>pentan-3-on</i> (<code>CH₃CH₂–CO–CH₂CH₃</code>, ứng với <code>k = 3</code>).</p>
                      <p>✅ <b>Chốt Bước 2:</b> Phổ IR xác lập <code>X</code> là xeton no mạch thẳng <i>pentan-k-on</i> với <code>k ∈ {2, 3}</code>.</p>

                      <p><b>Bước 3 (Giải mã cơ chế phân mảnh α-cleavage &amp; Chuyển vị McLafferty chốt k, m<sub>Mc</sub> và tính tổng S):</b> So sánh hai cơ chế phân mảnh sơ cấp của ion phân tử trên phổ EI-MS:</p>
                      <ul>
                        <li><b>Phân mảnh cắt <code>α</code> (<i>α-cleavage</i>) xác định <code>k</code>:</b> Nếu <code>X</code> là <i>pentan-3-on</i> (<code>C₂H₅–CO–C₂H₅</code>), cắt liên kết cạnh <code>C=O</code> mất gốc <code>•C₂H₅ (29 u)</code> chỉ tạo được ion propionylium <code>[C₂H₅–C≡O]⁺</code> tại <code>m/z = 86 − 29 = 57</code> (không thể tạo ion acylium ở <code>43</code>!). Trái lại, với <b><i>pentan-2-on</i></b> (<code>CH₃–CO–CH₂CH₂CH₃</code>), theo quy tắc Stevenson ưu tiên tách gốc tự do lớn hơn <code>•CH₂CH₂CH₃ (43 u)</code>, phân tử tạo ngay base peak cường độ <code>100%</code> là cation axetylium bền bát tử <code>[CH₃–C≡O]⁺</code> tại <code>m/z = 86 − 43 = 43</code>! Vậy chắc chắn <code>X</code> là <b><i>pentan-2-on</i></b> ⇒ <code>k = 2</code>.</li>
                        <li><b>Chuyển vị McLafferty xác định <code>m<sub>Mc</sub></code>:</b> Trong <i>pentan-2-on</i> (<code>CH₃–C(=O)–C<sub>α</sub>H₂–C<sub>β</sub>H₂–C<sub>γ</sub>H₃</code>), nguyên tử oxy cacbonyl bắt lấy 1 nguyên tử hiđro ở cacbon vị trí <code>γ</code> (<code>C5</code>) qua trạng thái chuyển tiếp vòng 6 cạnh đồng thời bẻ gãy liên kết <code>C<sub>α</sub>–C<sub>β</sub></code>, tách loại phân tử etilen trung hòa <code>CH₂=CH₂</code> (<code>M = 28 u</code>) và tạo mảnh ion radical enol <code>[CH₂=C(OH)CH₃]⁺•</code>:</li>
                      </ul>
                      <div class="math-block"><code>[CH₃–CO–CH₂–CH₂–CH₃]⁺• (m/z = 86)</code> <span class="chem-arrow"><span class="cond">McLafferty</span><span class="arr">⟶</span></span> <code>[CH₂=C(OH)CH₃]⁺• (m<sub>Mc</sub>) + CH₂=CH₂ (28)</code><br/>⇒ <code>m<sub>Mc</sub></code> = 86 − 28 = 58</div>
                      <p>Cộng ba đại lượng để thu giá trị tổng <code>S</code>:</p>
                      <div class="math-block"><code>S = DBE + m<sub>Mc</sub> + k</code> = 1 + 58 + 2 = <b>61</b></div>
                      <p>✅ <b>Chốt Bước 3:</b> Với <code>DBE = 1</code>, <code>m<sub>Mc</sub> = 58</code> và <code>k = 2</code>, giá trị tổng cần tìm là <code>S = 61</code>.</p>

                      <p><b>Bước 4 (Thử lại tính tự nhất quán toàn phổ MS – IR &amp; Kết luận):</b></p>
                      <ul>
                        <li><b>Kiểm chứng chéo điều kiện McLafferty trên đồng phân đối chứng:</b> Ở <i>pentan-3-on</i> (<code>CH₃–C<sub>β</sub>H₂–CO–C<sub>α</sub>H₂–C<sub>β</sub>H₃</code>), cả hai nhánh etyl đều kết thúc tại cacbon <code>β</code> (hoàn toàn không tồn tại cacbon <code>γ</code>!), nên <i>pentan-3-on</i> không thể có vạch chuyển vị McLafferty <code>m/z = 58</code>. Như vậy cả hai dữ kiện MS (<code>m/z = 43</code> và <code>m/z = 58</code>) cùng hội tụ tuyệt đối về duy nhất cấu trúc <i>pentan-2-on</i> (<code>k = 2</code>)!</li>
                        <li><b>Kiểm tra bảo toàn số khối và số electron:</b> <code>86 (OE⁺•) = 58 (OE⁺•) + 28 (phân tử trung hòa chẵn e)</code> và <code>86 (OE⁺•) = 43 (EE⁺) + 43 (gốc tự do •C₃H₇)</code> hoàn toàn bảo toàn cả số hạt nhân lẫn tính chẵn lẻ electron.</li>
                      </ul>
                      <p>Vậy giá trị tổng cần tìm là <b><code>S = 61</code></b>.</p>
          `
        },
        {
          tab: "Cách 2: Định lý Chẵn – Lẻ Parity MS",
          title: "Giải mã siêu tốc qua quy tắc chẵn – lẻ khối lượng của mảnh cắt đơn liên kết (EE⁺) vs chuyển vị (OE⁺•)",
          bodyHtml: `
            <p><b>Bước 1 (Áp dụng Định lý Parity Khối lượng cho ion phân tử không chứa Nitơ):</b> Phân tử <code>C₅H₁₀O</code> (<code>DBE = 1</code>, không chứa nguyên tử Nitơ) có ion phân tử là cation-gốc mang số lẻ electron (<code>OE⁺•</code>) với khối lượng danh định là <b>số chẵn</b> (<code>M = 86</code>). Theo định luật bảo toàn spin trong phổ khối lượng:</p>
                      <ul>
                        <li>Mọi phép <b>đứt gãy đơn giản 1 liên kết σ</b> (như cắt <code>α</code> tách gốc tự do ankyl <code>•C<sub>n</sub>H<sub>2n+1</sub></code> có khối lượng lẻ <code>29, 43, 15...</code>) bắt buộc sinh ra cation chẵn electron (<code>EE⁺</code>) có <b><code>m/z</code> là số LẺ</b>! Nhìn vào base peak lẻ <code>m/z = 43</code> ứng với <code>[C<sub>m</sub>H<sub>2m+1</sub>CO]⁺</code>: <code>14m + 1 + 28 = 43 ⇒ m = 1 (CH₃CO⁺)</code>, chỉ định trực tiếp nhóm metyl xeton <i>pentan-2-on</i> (<code>k = 2</code>)!</li>
                      </ul>

                      <p><b>Bước 2 (Dùng dấu hiệu khối lượng CHẴN để khóa mảnh chuyển vị hai liên kết McLafferty):</b> Ngược lại, một mảnh ion xuất phát từ <code>M = 86 (chẵn)</code> mà lại mang <b><code>m/z</code> là số CHẴN</b> thì bắt buộc phải là mảnh <code>OE⁺•</code> sinh ra do <b>chuyển vị đứt đồng thời 2 liên kết</b> để tách loại một phân tử olefin trung hòa khối lượng chẵn <code>C<sub>n</sub>H<sub>2n</sub></code>! Với nhánh propyl <code>–CH₂–CH₂–CH₃</code> của <i>pentan-2-on</i>, olefin duy nhất tách ra từ liên kết <code>C<sub>α</sub>–C<sub>β</sub></code> là <code>C₂H₄ (28 u)</code>:</p>
                      <div class="math-block"><code>m<sub>Mc</sub></code> = 86 (chẵn) − 28 (chẵn, <code>C₂H₄</code>) = 58 (chẵn) &nbsp; ⇒ &nbsp; <code>S = DBE + m<sub>Mc</sub> + k</code> = 1 + 58 + 2 = <b>61</b></div>

                      <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Hai cách đều dẫn đến kết quả duy nhất <code>S = 61</code>. Trong các đề thi UKChO và IChO khi phổ khối EI-MS vẽ một rừng 20–30 vạch <code>m/z</code> sát nhau, <b>bộ lọc Chẵn – Lẻ của Cách 2</b> là "kính nhìn xuyên đêm" của các cao thủ phổ học: giữa hàng loạt vạch lẻ (<code>15, 29, 43, 57, 71...</code>), hễ thấy nổi lên một vạch <b>số chẵn nổi bật</b> (như <code>58</code> của metyl xeton, <code>60</code> của axit cacboxylic, <code>74</code> của metyl este!), bạn nhận diện được ngay trong 1 giây đó chính là đỉnh chuyển vị McLafferty hoặc retro-Diels–Alder để suy ngược cấu trúc mạch nhánh!</p>
          `
        }
      ],
      finalAnswerHtml: "Chất <code>X</code> là <i>pentan-2-on</i> (<code>DBE = 1, m<sub>Mc</sub> = 58, k = 2</code>) ⇒ <code>S = 61</code>.",
      answerCalcHtml: "<code>C₅H₁₀O ⇒ DBE = 1</code>; base peak <code>m/z = 43 ([CH₃CO]⁺) ⇒</code> <i>pentan-2-on</i> (<code>k = 2</code>); McLafferty tách <code>C₂H₄ (28) ⇒ m<sub>Mc</sub> = 86 − 28 = 58 ⇒ S = 1 + 58 + 2 = 61</code>.",
      answerVerifyHtml: "Kiểm chứng cấu trúc <i>pentan-2-on</i> (<code>CH₃COCH₂CH₂CH₃</code>): <code>M = 86</code> (%C = <code>60/86 = 69.77%</code>, %H = <code>10/86 = 11.63%</code> ✓); IR xeton no <code>1718 cm⁻¹</code> ✓; cắt <code>α</code> mất <code>•C₃H₇ (43)</code> cho <code>[CH₃CO]⁺ (43)</code> ✓; chuyển vị <code>H<sub>γ</sub></code> ở <code>C5</code> mất <code>C₂H₄ (28)</code> cho <code>m/z = 58</code> ✓.",
      trapHtml: `
        <div class="trap-title">⚠️ Sai lầm &amp; Bẫy phổ học thường gặp ở Bài 1 (EI-MS &amp; IR hợp chất Cacbonyl)</div>
                  <ul>
                    <li><b>Bẫy 1 (Nhầm mảnh chuyển vị McLafferty tách CO (28) với tách C₂H₄ (28) nên gán sai cho cả pentan-3-on):</b> Dù <code>CO</code> và <code>C₂H₄</code> cùng có khối lượng danh định <code>28 u</code>, chuyển vị McLafferty là sự tách <b>anken <code>C₂H₄</code></b> nhờ hiđro ở vị trí <code>γ</code>! Nếu không kiểm tra điều kiện cần phải có <code>H<sub>γ</sub></code> mà chọn nhầm <i>pentan-3-on</i> (<code>k = 3</code>) sẽ dẫn tới đáp số sai <code>S = 62</code>!</li>
                    <li><b>Bẫy 2 (Lấy nhầm khối lượng phân tử etilen tách ra m = 28 làm m<sub>Mc</sub> thay vì ion tích điện 58):</b> Máy khối phổ chỉ ghi nhận các <b>tiểu phân mang điện tích dương</b> (<code>[CH₂=C(OH)CH₃]⁺•</code> có <code>m/z = 58</code>), còn phân tử trung hòa <code>C₂H₄ (28)</code> bị bơm chân không hút bỏ không bao giờ hiện vạch chuyển vị! Nếu thay nhầm <code>m<sub>Mc</sub> = 28</code> sẽ ra đáp số sai <code>S = 31</code>!</li>
                    <li><b>Bẫy 3 (Quên cộng +2 trong tử số công thức DBE = (2C + 2 − H)/2):</b> Tính nhầm <code>DBE = (2×5 − 10)/2 = 0</code> dẫn tới đáp số sai <code>S = 60</code>.</li>
                  </ul>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Tổ hợp 4 phổ <b>MS</b> (cho khối lượng phân tử &amp; mảnh ghép), <b>IR</b> (cho nhóm chức), <b>¹H-NMR</b> và <b>¹³C-NMR</b> (cho khung đối xứng cacbon – hiđro) là bộ tứ công cụ không thể tách rời giúp các nhà hóa học giải mã cấu trúc của mọi hợp chất thiên nhiên mới chỉ với vài miligam mẫu!</p>
      `,

      exam2: {
        title: "Vân Tay Tổ Hợp Đồng Vị Halogen ³⁵Cl/³⁷Cl Và ⁷⁹Br/⁸¹Br Trên Cụm Vạch M : (M+2) : (M+4)",
        exam: "UKChO & USNCO National",
        twistSummary: "Dùng khai triển đa thức xác suất nhị thức (3 + 1)(1 + 1) để giải mã ngay số lượng và bản chất nguyên tử Clo – Brom từ chùm peak ion phân tử trên phổ khối MS.",
        answerUnit: "",
        answerPlaceholder: "Nhập mã 3 chữ số tỉ lệ tối giản abc (VD: 341)...",
        acceptedAnswers: ["341"],
        statementHtml: `
          <p>Trong tự nhiên, nguyên tố Clo gồm hai đồng vị bền <code>³⁵Cl</code> và <code>³⁷Cl</code> với tỉ lệ kel-mol tự nhiên là <code>3 : 1</code> (<code>75.0% : 25.0%</code>), còn nguyên tố Brom gồm hai đồng vị bền <code>⁷⁹Br</code> và <code>⁸¹Br</code> với tỉ lệ tự nhiên xấp xỉ đúng <code>1 : 1</code> (<code>50.0% : 50.0%</code>). Đưa hợp chất <i>1-bromo-2-cloetan</i> (<code>C₂H₄BrCl</code>) vào máy phổ khối lượng EI-MS (bỏ qua đóng góp rất nhỏ của đồng vị <code>¹³C</code> và <code>²H</code>). Vùng ion phân tử xuất hiện cụm 3 vạch cách đều nhau 2 đơn vị khối lượng gồm: <code>[M]⁺•</code> (tại <code>m/z = 142</code>), <code>[M + 2]⁺•</code> (tại <code>m/z = 144</code>) và <code>[M + 4]⁺•</code> (tại <code>m/z = 146</code>) có tỉ lệ cường độ tương đối tối giản là <code>a : b : c</code> (với <code>a, b, c</code> là các số nguyên dương có ước chung lớn nhất bằng <code>1</code>).</p>
                    <p>Xác định số tự nhiên có 3 chữ số <code>abc</code> biểu diễn đúng tỉ lệ cường độ <code>I(M) : I(M + 2) : I(M + 4) = a : b : c</code>.</p>
        `,
        hints: [
          "Liệt kê các tổ hợp đồng vị tạo nên từng mức khối lượng: vạch <code>M (142)</code> chỉ tạo từ cặp nhẹ nhất <code>(³⁵Cl, ⁷⁹Br)</code>; vạch <code>M + 4 (146)</code> chỉ tạo từ cặp nặng nhất <code>(³⁷Cl, ⁸¹Br)</code>.",
          "Riêng vạch ở giữa <code>M + 2 (144)</code> được đóng góp bởi <b>hai tổ hợp độc lập</b>: <code>(³⁵Cl, ⁸¹Br)</code> HOẶC <code>(³⁷Cl, ⁷⁹Br)</code>!",
          "Nhân xác suất độc lập của hai vị trí halogen: <code>P(M) = (3/4)×(1/2)</code>, <code>P(M+2) = (3/4)(1/2) + (1/4)(1/2)</code>, <code>P(M+4) = (1/4)×(1/2)</code> rồi quy về tỉ số nguyên tối giản <code>a : b : c</code>!"
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Khác với phép cân hóa học vĩ mô chỉ cho biết nguyên tử khối trung bình cộng gia quyền (<code>Cl = 35.45</code>, <code>Br = 79.90</code>), máy phổ khối lượng EI-MS phân tách và đếm từng phân tử đơn lẻ theo khối lượng đồng vị chính xác (<i>isotopologues</i>) — tuyệt đối không có phân tử nào ngoài đời thực nặng <code>143.35 u</code> cả! Vì Clo tự nhiên gồm <code>³⁵Cl : ³⁷Cl = 3 : 1</code> và Brom tự nhiên gồm <code>⁷⁹Br : ⁸¹Br = 1 : 1</code> (cả hai cặp đều cách nhau đúng <code>Δm = +2 u</code>!), một hợp chất chứa đồng thời 1 nguyên tử Clo và 1 nguyên tử Brom như <i>1-bromo-2-cloetan</i> (<code>C₂H₄BrCl</code>) sẽ biểu diễn trên vùng ion phân tử một cụm 3 vạch <code>M (142) : M+2 (144) : M+4 (146)</code> mang "dấu vân tay xác suất" độc nhất vô nhị. Cái bẫy dễ sập nhất là nghĩ có 3 mức khối lượng ứng với 3 cách ghép nên đếm sót mất rằng mức khối lượng ở giữa <code>M + 2 (144)</code> được tạo thành từ <b>hai tổ hợp đồng vị vật lý hoàn toàn khác nhau</b> cộng gộp cường độ lại: hoặc Clo nhẹ đi cặp với Brom nặng <code>(³⁵Cl, ⁸¹Br)</code>, HOẶC Clo nặng đi cặp với Brom nhẹ <code>(³⁷Cl, ⁷⁹Br)</code>!</p>
                    <ol>
                      <li><b>Mở khóa 1 (Kiểm tra khối lượng từng isotopologue của C₂H₄BrCl và phân hoạch không gian mẫu 4 trạng thái):</b> Xác nhận phần khung <code>¹²C₂¹H₄ = 28 u</code> ghép với 4 tổ hợp độc lập <code>(³⁵Cl/³⁷Cl) × (⁷⁹Br/⁸¹Br)</code> tạo đúng 3 đỉnh <code>142, 144, 146</code>.</li>
                      <li><b>Mở khóa 2 (Áp dụng quy tắc nhân xác suất độc lập và quy tắc cộng hai biến cố xung khắc tại vạch M + 2):</b> Tính chính xác xác suất của từng đỉnh <code>P(142), P(144), P(146)</code> trên mẫu số chung là <code>8</code>.</li>
                      <li><b>Mở khóa 3 (Rút gọn về bộ ba số nguyên tối giản đôi một nguyên tố cùng nhau a : b : c và đối chiếu đa thức sinh):</b> Kiểm tra <code>ƯCLN(a, b, c) = 1</code>, tổng xác suất bằng <code>100%</code> và ghép thành mã 3 chữ số <code>abc</code>.</li>
                    </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Xác định phân bố xác suất đồng vị &amp; Khối lượng danh định các vạch):</b> Xét phân tử <i>1-bromo-2-cloetan</i> (<code>C₂H₄BrCl</code>) khi bỏ qua đóng góp rất nhỏ của <code>¹³C</code> và <code>²H</code> (khung hiđrocacbon cố định là <code>¹²C₂¹H₄</code> có khối lượng <code>2 × 12 + 4 × 1 = 28 u</code>):</p>
                    <ul>
                      <li><b>Phân bố đồng vị tại vị trí nguyên tử Clo:</b> Tỉ lệ tự nhiên <code>³⁵Cl : ³⁷Cl = 3 : 1</code> ⇒ xác suất gặp <code>³⁵Cl</code> là <code>P(³⁵Cl) = 3 ÷ (3 + 1) = 3/4</code> (<code>0.75</code>); xác suất gặp <code>³⁷Cl</code> là <code>P(³⁷Cl) = 1 ÷ (3 + 1) = 1/4</code> (<code>0.25</code>).</li>
                      <li><b>Phân bố đồng vị tại vị trí nguyên tử Brom:</b> Tỉ lệ tự nhiên <code>⁷⁹Br : ⁸¹Br = 1 : 1</code> ⇒ xác suất gặp <code>⁷⁹Br</code> là <code>P(⁷⁹Br) = 1/2</code> (<code>0.50</code>); xác suất gặp <code>⁸¹Br</code> là <code>P(⁸¹Br) = 1/2</code> (<code>0.50</code>).</li>
                      <li><b>Ba mức khối lượng ion phân tử:</b> Tổ hợp nhẹ nhất <code>28 + 35 + 79 = 142 (M)</code>; tổ hợp trung gian tăng 2 đơn vị <code>144 (M + 2)</code>; tổ hợp nặng nhất tăng 4 đơn vị <code>28 + 37 + 81 = 146 (M + 4)</code>.</li>
                    </ul>
                    <p>✅ <b>Chốt Bước 1:</b> Không gian mẫu của cặp vị trí <code>(Cl, Br)</code> gồm <code>2 × 2 = 4</code> đồng phân đồng vị (<i>isotopologues</i>) độc lập thống kê, hội tụ vào đúng 3 vạch <code>m/z = 142, 144, 146</code>.</p>

                    <p><b>Bước 2 (Thiết lập biểu thức xác suất tổ hợp cho từng vạch M, M + 2 và M + 4):</b> Vì sự hiện diện của đồng vị Clo tại cacbon <code>C2</code> và đồng vị Brom tại cacbon <code>C1</code> trong tự nhiên là hai biến cố độc lập hoàn toàn, xác suất đồng thời của mỗi cặp bằng tích hai xác suất thành phần:</p>
                    <div class="math-block"><code>P(M) = P(³⁵Cl) · P(⁷⁹Br)</code><br/><code>P(M + 2) = P(³⁵Cl) · P(⁸¹Br) + P(³⁷Cl) · P(⁷⁹Br)</code><br/><code>P(M + 4) = P(³⁷Cl) · P(⁸¹Br)</code></div>
                    <ul>
                      <li>Vạch <code>M (142)</code> chỉ có <b>1</b> con đường hình thành duy nhất: <code>(³⁵Cl, ⁷⁹Br)</code>.</li>
                      <li>Vạch <code>M + 2 (144)</code> là hợp của <b>2</b> biến cố xung khắc cùng cho tổng khối lượng halogen bằng <code>116 u</code>: <code>(³⁵Cl + ⁸¹Br = 116)</code> HOẶC <code>(³⁷Cl + ⁷⁹Br = 116)</code> nên bắt buộc phải cộng hai xác suất lại!</li>
                      <li>Vạch <code>M + 4 (146)</code> chỉ có <b>1</b> con đường hình thành duy nhất: <code>(³⁷Cl, ⁸¹Br)</code>.</li>
                    </ul>
                    <p>✅ <b>Chốt Bước 2:</b> Tỉ lệ cường độ tương đối <code>I(M) : I(M + 2) : I(M + 4)</code> tỉ lệ thuận trực tiếp với <code>P(M) : P(M + 2) : P(M + 4)</code>.</p>

                    <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số tìm mã abc):</b> Thay các phân số xác suất vào ba biểu thức:</p>
                    <div class="math-block"><code>P(M)</code> = <span class="m-frac"><span class="num">3</span><span class="den">4</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> = <span class="m-frac"><span class="num">3</span><span class="den">8</span></span> = 0.375 &nbsp; (37.5%)</div>
                    <div class="math-block"><code>P(M + 2)</code> = (<span class="m-frac"><span class="num">3</span><span class="den">4</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">2</span></span>) + (<span class="m-frac"><span class="num">1</span><span class="den">4</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">2</span></span>) = <span class="m-frac"><span class="num">3</span><span class="den">8</span></span> + <span class="m-frac"><span class="num">1</span><span class="den">8</span></span> = <span class="m-frac"><span class="num">4</span><span class="den">8</span></span> = 0.500 &nbsp; (50.0%)</div>
                    <div class="math-block"><code>P(M + 4)</code> = <span class="m-frac"><span class="num">1</span><span class="den">4</span></span> × <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">8</span></span> = 0.125 &nbsp; (12.5%)</div>
                    <p>Nhân cả ba tỉ số với mẫu số chung <code>8</code> để đưa về bộ số nguyên dương:</p>
                    <div class="math-block"><code>a : b : c</code> = <span class="m-frac"><span class="num">3</span><span class="den">8</span></span> : <span class="m-frac"><span class="num">4</span><span class="den">8</span></span> : <span class="m-frac"><span class="num">1</span><span class="den">8</span></span> = 3 : 4 : 1 &nbsp;&nbsp; (với <code>ƯCLN(3, 4, 1) = 1</code> tối giản) &nbsp; ⇒ &nbsp; Mã số <code>abc</code> = <b>341</b></div>
                    <p>✅ <b>Chốt Bước 3:</b> Tỉ lệ cường độ tối giản là <code>3 : 4 : 1</code>, ứng với số tự nhiên 3 chữ số <code>341</code>.</p>

                    <p><b>Bước 4 (Thử lại bằng chuẩn hóa xác suất &amp; Đối chiếu khối lượng mol trung bình hóa học):</b></p>
                    <ul>
                      <li><b>Kiểm tra định luật bảo toàn tổng xác suất:</b> <code>P(142) + P(144) + P(146) = 3/8 + 4/8 + 1/8 = 8/8 = 1.000 (100%)</code> — khẳng định không bỏ sót và không tính trùng bất kỳ đồng phân đồng vị nào!</li>
                      <li><b>Kiểm chứng tuyệt đẹp bằng khối lượng phân tử trung bình:</b> Lấy trung bình gia quyền của 3 vạch MS theo tỉ lệ <code>3 : 4 : 1</code>: <code>M<sub>tb</sub> = (3 × 142 + 4 × 144 + 1 × 146) ÷ (3 + 4 + 1) = (426 + 576 + 146) ÷ 8 = 1148 ÷ 8 = 143.50 u</code>. Trong khi đó cộng từ bảng tuần hoàn hóa học (với <code>Cl = 35.5</code> ứng với 3:1 và <code>Br = 80.0</code> ứng với 1:1): <code>28.0 + 35.5 + 80.0 = 143.50 u</code> (trùng khớp 100% đến từng phần trăm đơn vị u!).</li>
                    </ul>
                    <p>Vậy số tự nhiên có 3 chữ số cần tìm là <b><code>341</code></b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Thiết lập hàm đa thức sinh đồng vị G(x) cho phân tử đa halogen bất kỳ):</b> Trong giải tích tổ hợp phổ khối lượng (UKChO / IChO), ta gán biến hình thức <code>x⁰ = 1</code> cho đồng vị nhẹ gốc và biến <code>x¹</code> cho bước nhảy khối lượng <code>+2 u</code> của đồng vị nặng. Khi đó một nguyên tử Clo (<code>³⁵Cl : ³⁷Cl = 3 : 1</code>) được đại diện bởi nhị thức <code>(3 + x)</code>, còn một nguyên tử Brom (<code>⁷⁹Br : ⁸¹Br = 1 : 1</code>) được đại diện bởi nhị thức <code>(1 + x)</code>. Với phân tử chứa <code>m</code> nguyên tử Clo và <code>n</code> nguyên tử Brom, đa thức sinh cường độ cụm vạch là <code>G(x) = (3 + x)<sup>m</sup> · (1 + x)<sup>n</sup></code>.</p>

                    <p><b>Bước 2 (Khai triển tích đại số cho m = 1, n = 1 và đọc trực tiếp bộ hệ số):</b></p>
                    <div class="math-block"><code>G(x) = (3 + x)¹ · (1 + x)¹ = 3 · 1 + (3 · 1 + 1 · 1)x + 1 · x² = 3x⁰ + 4x¹ + 1x²</code></div>
                    <p>Hệ số đi kèm <code>x⁰ (M)</code>, <code>x¹ (M + 2)</code>, <code>x² (M + 4)</code> lần lượt là <code>a = 3, b = 4, c = 1</code> (đã tối giản), ghép ngay được mã số <b><code>341</code></b>!</p>

                    <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Phép nhân phân phối <code>3·1x + 1x·1 = 4x</code> trong đa thức <b>Cách 2</b> chính là biểu diễn đại số tự động của phép cộng hai trường hợp suy biến khối lượng <code>(³⁵Cl, ⁸¹Br) + (³⁷Cl, ⁷⁹Br)</code> ở Cách 1! Khi đề thi IChO nâng lên hợp chất chứa 3–4 nguyên tử halogen hỗn tạp (như <code>CHBr₂Cl</code> có <code>(3 + x)(1 + x)² = 3 + 7x + 5x² + x³ → 3:7:5:1</code> hay thuốc trừ sâu đa clo), vẽ cây xác suất Cách 1 rất dễ sót nhánh, trong khi nhân đa thức <b>Cách 2</b> giải quyết gọn ghẽ trong 10 giây với độ chính xác tuyệt đối 100%!</p>
        `,
        finalAnswerHtml: "Tỉ lệ cường độ cụm vạch ion phân tử là <code>3 : 4 : 1</code>, ứng với mã số <code>341</code>.",
        answerCalcHtml: "<code>P(M) = (3/4)(1/2) = 3/8</code>; <code>P(M+2) = (3/4)(1/2) + (1/4)(1/2) = 4/8</code>; <code>P(M+4) = (1/4)(1/2) = 1/8 ⇒ a : b : c = 3 : 4 : 1 → 341</code>.",
        answerVerifyHtml: "Khai triển đa thức sinh đồng vị <code>(3 + x)(1 + x) = 3 + 4x + x²</code> xác nhận tỉ lệ tối giản <code>3 : 4 : 1</code> (tổng tỉ phần <code>3 + 4 + 1 = 8</code>; khối lượng trung bình <code>(3×142 + 4×144 + 1×146) ÷ 8 = 143.5 u = 28 + 35.5 + 80.0 u</code> khớp 100%).",
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Các bẫy tổ hợp xác suất phổ biến nhất ở Bài 2 (Cụm vạch đồng vị MS)</div>
                    <ul>
                      <li><b>Bẫy 1 (Đếm thiếu một trong hai tổ hợp ở vạch giữa M + 2 hoặc tưởng ba vạch có tỉ lệ 3 : 2 : 1):</b> Quên mất có hai cách ghép khác nhau cho <code>m/z = 144</code> nên chỉ lấy một nhánh hoặc cộng nhầm, dẫn tới mã sai <code>311</code>, <code>321</code> hoặc <code>331</code>! Đỉnh <code>M + 2</code> của dẫn xuất <code>BrCl</code> có đặc điểm nhận dạng nổi bật là <b>cao hơn cả đỉnh gốc <code>M</code></b> (<code>4 &gt; 3</code>, tức trên phổ chuẩn hóa base peak vùng này thì <code>M+2</code> đạt <code>100%</code> còn <code>M</code> đạt <code>75%</code>)!</li>
                      <li><b>Bẫy 2 (Nhầm vân tay 1Cl + 1Br với 2Cl hoặc 2Br):</b> Thuộc vẹt máy móc tỉ lệ của điclo <code>(3 + x)² = 9 : 6 : 1</code> (mã sai <code>961</code>) hoặc đibrom <code>(1 + x)² = 1 : 2 : 1</code> (mã sai <code>121</code>).</li>
                      <li><b>Bẫy 3 (Tưởng Flo ¹⁹F hoặc Iot ¹²⁷I cũng tạo cụm vạch M + 2):</b> Trong các đề tổng hợp có chứa <code>F</code> hoặc <code>I</code>, hãy nhớ cả <code>¹⁹F</code> lẫn <code>¹²⁷I</code> đều là nguyên tố <b>đơn đồng vị 100% trong tự nhiên</b> nên đóng góp nhân tử bằng <code>1</code> (không làm sinh thêm bất kỳ vạch <code>M + 2</code> nào!).</li>
                    </ul>
        `
      },

      exam3: {
        title: "Độ Bất Bão Hòa Tổng Quát DBE & Quy Tắc Nitơ Cho Dược Chất Đa Dị Nguyên Tử",
        exam: "IChO Preparatory & HSG Quốc Gia VChO",
        twistSummary: "Áp dụng công thức DBE = C + 1 − (H + X − N)/2 cho phân tử chứa đồng thời C, H, Cl, N, O và đối chiếu số vòng + liên kết π.",
        answerUnit: "",
        answerPlaceholder: "Nhập giá trị độ bất bão hòa DBE...",
        acceptedAnswers: ["5"],
        statementHtml: `
          <p>Trong kiểm nghiệm chuyển hóa dược động học của thuốc gây tê cục bộ <i>Lidocaine</i>, các nhà hóa học phân lập được một chất chuyển hóa clorua hóa <code>Y</code> có công thức phân tử <code>C₁₂H₁₇ClN₂O₂</code>. Phổ cộng hưởng từ và hồng ngoại xác nhận cấu trúc của <code>Y</code> chứa một vòng benzen thơm, một nhóm chức amit (<code>–CO–NH–</code>), một nhóm hiđroxyl gắn trên vòng thơm (<code>–OH</code>), một nhóm amin bậc ba mạch hở và một nguyên tử clo gắn trên nhân thơm (không còn vòng hay liên kết bội nào khác).</p>
                    <p>Tính độ bất bão hòa <code>DBE</code> (tổng số vòng và liên kết <code>π</code>) của hợp chất <code>C₁₂H₁₇ClN₂O₂</code>.</p>
        `,
        hints: [
          "Trong công thức độ bất bão hòa tổng quát cho hợp chất cộng hóa trị chứa <code>C</code> (hóa trị 4), <code>H</code> và halogen <code>X</code> (hóa trị 1), <code>N</code> (hóa trị 3), <code>O</code> (hóa trị 2): oxy hóa trị 2 chèn vào mạch không làm thay đổi số hiđro bão hòa nên <b>không xuất hiện</b> trong công thức <code>DBE</code>!",
          "Halogen <code>Cl</code> thay thế <code>1 H</code> nên cộng chung với <code>H</code>; trái lại mỗi nguyên tử <code>N</code> hóa trị 3 mang thêm 1 vị trí gắn <code>H</code> nên phải <b>trừ đi <code>N</code></b> ở trong ngoặc (tức cộng <code>+N/2</code> ra ngoài!): <code>DBE = C + 1 − (H + X − N) ÷ 2</code>.",
          "Thay <code>C = 12, H = 17, X = 1, N = 2</code> vào công thức và kiểm chứng lại bằng tổng <code>DBE</code> của vòng benzen + nhóm amit!"
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Độ bất bão hòa <b>DBE</b> (<i>Double Bond Equivalent</i>, hay chỉ số thiếu hụt hiđro <b>IHD</b>) đếm chính xác tổng số vòng và số liên kết <code>π</code> trong bất kỳ phân tử hữu cơ nào trước cả khi ta nhìn thấy một đỉnh phổ! Nhưng vì sao trong công thức tổng quát cho hợp chất đa dị nguyên tử <code>C<sub>c</sub>H<sub>h</sub>X<sub>x</sub>N<sub>n</sub>O<sub>o</sub></code>, oxy <code>O</code> biến mất hoàn toàn, halogen <code>Cl</code> đứng cùng phe với <code>H</code> (mang dấu trừ), còn nitơ <code>N</code> lại đứng ngược phe (mang dấu cộng <code>+N/2</code>)? Hãy xuất phát từ ankan no mạch hở gốc <code>C₁₂H₂₆</code> (<code>2c + 2 = 26</code> vị trí hóa trị đơn): (1) chèn một nguyên tử oxy hóa trị <code>2</code> (<code>–O–</code>) vào giữa bất kỳ liên kết <code>C–C</code> hay <code>C–H</code> nào cũng giữ nguyên số hiđro bằng <code>26</code> ⇒ số lượng <code>O</code> không ảnh hưởng đến độ bão hòa; (2) thay <code>1 H</code> hóa trị <code>1</code> bằng <code>1 Cl</code> hóa trị <code>1</code> giảm <code>1 H</code> nhưng vẫn no ⇒ phải gộp <code>(h + x)</code> làm tổng số nguyên tử hóa trị một; (3) trái lại, mỗi khi chèn một cầu <code>–NH–</code> (Nitơ hóa trị <code>3</code>!) vào mạch no thì phân tử <b>ôm thêm được <code>1</code> nguyên tử H nữa</b>, nâng trần bão hòa tối đa của <code>12 C</code> và <code>2 N</code> lên tới <code>H<sub>max</sub> = 2(12) + 2 + 2 = 28</code>! Đếm xem phân tử thực tế thiếu bao nhiêu cặp nguyên tử hóa trị một so với trần <code>28</code> sẽ ra ngay <code>DBE</code> mà không bao giờ sợ nhầm dấu!</p>
                    <ol>
                      <li><b>Mở khóa 1 (Kiểm kê đầy đủ số lượng và hóa trị cộng hóa trị chuẩn của từng loại nguyên tử trong C₁₂H₁₇ClN₂O₂):</b> Phân loại rõ <code>c = 12 (C)</code>, tổng nguyên tử hóa trị một <code>h + x = 17 + 1 = 18 (H + Cl)</code>, nguyên tử hóa trị ba <code>n = 2 (N)</code> và nguyên tử hóa trị hai <code>o = 2 (O)</code>.</li>
                      <li><b>Mở khóa 2 (Thiết lập trần bão hòa tối đa 2c + 2 + n và công thức DBE tổng quát):</b> Lấy hiệu <code>[(2c + 2 + n) − (h + x)] ÷ 2</code> để tính chính xác <code>DBE</code>.</li>
                      <li><b>Mở khóa 3 (Kiểm chứng chéo độc lập từ bảng kê nhóm chức phổ học và Quy tắc Nitơ):</b> Cộng số vòng + liên kết <code>π</code> của vòng benzen, nhóm amit, phenol, amin bậc ba và kiểm tra tính chẵn lẻ của phân tử khối <code>M</code>.</li>
                    </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm kê thành phần nguyên tử &amp; Các đơn vị cấu trúc đã biết của Y):</b> Xét chất chuyển hóa dược động học <code>Y</code> của thuốc gây tê <i>Lidocaine</i> có công thức phân tử <code>C₁₂H₁₇ClN₂O₂</code>:</p>
                    <ul>
                      <li><b>Số lượng từng nguyên tố theo hóa trị cộng hóa trị tiêu chuẩn:</b> Cacbon (hóa trị 4): <code>c = 12</code>; Hiđro (hóa trị 1): <code>h = 17</code>; Halogen Clo (hóa trị 1): <code>x = 1</code>; Nitơ (hóa trị 3): <code>n = 2</code>; Oxy (hóa trị 2): <code>o = 2</code>.</li>
                      <li><b>Dữ kiện cấu trúc từ phổ NMR và IR:</b> Phân tử <code>Y</code> chứa <code>1</code> vòng benzen thơm, <code>1</code> nhóm chức amit (<code>–CO–NH–</code>), <code>1</code> nhóm <code>–OH</code> gắn trên nhân thơm, <code>1</code> nhóm amin bậc ba mạch hở và <code>1</code> nguyên tử <code>–Cl</code> gắn trên nhân thơm (không còn vòng hay liên kết bội nào khác).</li>
                    </ul>
                    <p>✅ <b>Chốt Bước 1:</b> Công thức phân tử <code>C₁₂H₁₇ClN₂O₂</code> có bộ chỉ số <code>(c = 12, h = 17, x = 1, n = 2, o = 2)</code> với mọi nguyên tố đều ở trạng thái hóa trị cộng hóa trị chuẩn.</p>

                    <p><b>Bước 2 (Chứng minh từ gốc &amp; Áp dụng công thức độ bất bão hòa DBE cho hợp chất đa dị nguyên tử):</b> Xét một khung phân tử cộng hóa trị no, mạch hở hoàn toàn chứa <code>c</code> nguyên tử Cacbon và <code>n</code> nguyên tử Nitơ cùng <code>o</code> nguyên tử Oxy: tổng số vị trí hóa trị một tối đa có thể gắn lên khung này là <code>N<sub>bão hòa</sub> = 2c + 2 + n</code> (mỗi <code>O</code> hóa trị 2 chèn vào mạch thêm 2 hóa trị nhưng tốn đúng 2 hóa trị nối nên đóng góp bằng <code>0</code>; mỗi <code>N</code> hóa trị 3 chèn vào mạch tốn 2 hóa trị nối nhưng dư ra <code>+1</code> vị trí gắn nguyên tử hóa trị một!). Trong phân tử thực tế, tổng số nguyên tử hóa trị một đang có mặt là <code>(h + x)</code>. Vì cứ mỗi vòng khép kín hoặc mỗi liên kết <code>π</code> hình thành sẽ lấy bớt đi đúng <code>2</code> nguyên tử hóa trị một, ta có công thức chữ chính xác:</p>
                    <div class="math-block"><code>DBE</code> = <span class="m-frac"><span class="num">(2c + 2 + n) − (h + x)</span><span class="den">2</span></span> = <code>c</code> + 1 − <span class="m-frac"><span class="num">h + x − n</span><span class="den">2</span></span></div>
                    <p>✅ <b>Chốt Bước 2:</b> Công thức chuẩn xác là <code>DBE = c + 1 − (h + x − n) ÷ 2</code> (trong đó halogen <code>x</code> cộng với <code>h</code>, còn nitơ <code>n</code> mang dấu trừ ở tử số phân thức, tức <code>+n/2</code> khi phá ngoặc).</p>

                    <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số):</b> Thay lần lượt <code>c = 12</code>, <code>h = 17</code>, <code>x = 1</code>, <code>n = 2</code> vào biểu thức:</p>
                    <div class="math-block"><code>h + x − n</code> = 17 + 1 − 2 = 16 &nbsp; ⇒ &nbsp; <span class="m-frac"><span class="num">h + x − n</span><span class="den">2</span></span> = <span class="m-frac"><span class="num">16</span><span class="den">2</span></span> = 8</div>
                    <div class="math-block"><code>DBE</code> = 12 + 1 − 8 = 13 − 8 = <b>5</b></div>
                    <p>(Hoặc nhẩm trực tiếp qua trần bão hòa: khung <code>12 C + 2 N</code> bão hòa mạch hở cần tối đa <code>2(12) + 2 + 2 = 28</code> nguyên tử hóa trị một; thực tế có <code>17 H + 1 Cl = 18</code> nguyên tử ⇒ thiếu <code>28 − 18 = 10</code> nguyên tử, tương đương <code>10 ÷ 2 = 5</code> đơn vị bất bão hòa!).</p>
                    <p>✅ <b>Chốt Bước 3:</b> Độ bất bão hòa của hợp chất <code>C₁₂H₁₇ClN₂O₂</code> bằng <code>DBE = 5</code>.</p>

                    <p><b>Bước 4 (Thử lại bằng kiểm kê cấu trúc nhóm chức thực tế &amp; Quy tắc Nitơ phổ khối):</b></p>
                    <ul>
                      <li><b>Đối chiếu tổng số vòng và liên kết <code>π</code> từ cấu tạo của <code>Y</code>:</b>
                        (1) Một vòng benzen thơm đóng góp <code>1 vòng + 3 liên kết π = 4</code> đơn vị <code>DBE</code>;
                        (2) Một nhóm chức amit (<code>–C(=O)–NH–</code>) có 1 liên kết đôi <code>C=O</code> đóng góp <code>1 liên kết π = 1</code> đơn vị <code>DBE</code>;
                        (3) Các nhóm còn lại (<code>–OH</code> phenol, <code>–Cl</code> thơm và amin bậc ba mạch hở <code>–NR₂</code>) chỉ chứa toàn liên kết đơn <code>σ</code> nên đóng góp <code>0</code> đơn vị <code>DBE</code>.
                        Tổng cấu trúc = <code>4 + 1 + 0 = 5</code> (khớp tuyệt đối 100% với kết quả tính từ công thức phân tử!).</li>
                      <li><b>Kiểm chứng tính hợp lệ hóa trị bằng Quy tắc Nitơ:</b> Phân tử chứa số nguyên tử Nitơ <b>chẵn</b> (<code>n = 2</code>) nên khối lượng phân tử danh định (tính với đồng vị chính <code>¹²C, ¹H, ³⁵Cl, ¹⁴N, ¹⁶O</code>) bắt buộc phải là <b>số chẵn</b>: <code>M = 12×12 + 17×1 + 35 + 2×14 + 2×16 = 144 + 17 + 35 + 28 + 32 = 256</code> (số chẵn — công thức phân tử hoàn toàn hợp lệ!).</li>
                    </ul>
                    <p>Vậy độ bất bão hòa của chất chuyển hóa <code>C₁₂H₁₇ClN₂O₂</code> là <b><code>DBE = 5</code></b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Áp dụng Định lý Đồ thị Liên kết Euler tổng quát cho mọi nguyên tố hóa trị bất kỳ):</b> Coi phân tử cộng hóa trị là một đồ thị liên thông gồm các đỉnh nguyên tử loại <code>i</code> có số lượng <code>n<sub>i</sub></code> và bậc hóa trị liên kết <code>v<sub>i</sub></code>: tổng số đỉnh là <code>V = ∑ n<sub>i</sub></code> và tổng số cạnh liên kết (kể cả bội số của liên kết đôi/ba) là <code>E = ½ ∑ (n<sub>i</sub> · v<sub>i</sub>)</code>. Theo định lý hạng chu trình Euler trong lý thuyết đồ thị, tổng số vòng độc lập cộng số liên kết <code>π</code> luôn bằng <code>DBE = E − V + 1</code>, rút gọn thành công thức vạn năng không cần nhớ dấu riêng cho từng nguyên tố:</p>
                    <div class="math-block"><code>DBE</code> = 1 + <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> · ∑ <code>n<sub>i</sub> · (v<sub>i</sub> − 2)</code></div>

                    <p><b>Bước 2 (Thay bậc hóa trị v<sub>C</sub> = 4, v<sub>N</sub> = 3, v<sub>O</sub> = 2, v<sub>H</sub> = v<sub>Cl</sub> = 1 vào công thức Euler):</b> Nhận thấy mọi nguyên tử hóa trị 2 như <code>O</code> có <code>v<sub>O</sub> − 2 = 0</code> tự động triệt tiêu:</p>
                    <div class="math-block"><code>DBE</code> = 1 + <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> × [12 × (4 − 2) + 2 × (3 − 2) + 2 × (2 − 2) + 17 × (1 − 2) + 1 × (1 − 2)]<br/>= 1 + <span class="m-frac"><span class="num">1</span><span class="den">2</span></span> × [24 + 2 + 0 − 17 − 1] = 1 + <span class="m-frac"><span class="num">8</span><span class="den">2</span></span> = 1 + 4 = <b>5</b></div>

                    <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Khai triển công thức Euler ở Cách 2 cho lại chính xác <code>1 + c + n/2 − h/2 − x/2</code> của Cách 1 và cùng ra đáp số <code>DBE = 5</code>. Điểm ưu việt vượt bậc của <b>Cách 2</b> trong các kỳ thi VChO và IChO là khi đề bài cho các hợp chất cơ nguyên tố lạ chứa đồng thời <b>Bo (<code>v = 3</code>), Silic/Gecmani (<code>v = 4</code>), Photpho hóa trị 3 hoặc 5, Lưu huỳnh hóa trị 2, 4 hoặc 6</b>: thay vì hoang mang không biết cộng hay trừ nguyên tố mới, bạn chỉ việc thay đúng hóa trị thực tế <code>(v<sub>i</sub> − 2)</code> vào công thức đồ thị Euler là ra kết quả chính xác tuyệt đối!</p>
        `,
        finalAnswerHtml: "Độ bất bão hòa của hợp chất <code>C₁₂H₁₇ClN₂O₂</code> là <code>DBE = 5</code>.",
        answerCalcHtml: "<code>C₁₂H₁₇ClN₂O₂ (c = 12, h = 17, x = 1, n = 2, o = 2) ⇒ DBE = c + 1 − (h + x − n) ÷ 2 = 12 + 1 − (17 + 1 − 2) ÷ 2 = 13 − 8 = 5</code>.",
        answerVerifyHtml: "Kiểm chứng độc lập từ cấu tạo phổ học: <code>1 vòng benzen (4 DBE) + 1 nhóm amit –CO–NH– (1 DBE) + nhóm –OH, –Cl, amin bậc ba (0 DBE) = 5 DBE</code>; kiểm tra Quy tắc Nitơ với <code>2 N</code> (chẵn) cho <code>M(³⁵Cl) = 256</code> (chẵn) hợp lệ 100%.",
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Các bẫy dấu đại số kinh điển nhất ở Bài 3 (Công thức DBE đa dị nguyên tử)</div>
                    <ul>
                      <li><b>Bẫy 1 (Đổi nhầm dấu của Nitơ thành cộng chung với H và Cl ở phần bị trừ):</b> Viết sai công thức thành <code>DBE = C + 1 − (H + X + N) ÷ 2 = 12 + 1 − (17 + 1 + 2) ÷ 2 = 13 − 10 = 3</code>! Con số sai <code>3</code> này mâu thuẫn ngay lập tức với đề bài vì riêng một vòng benzen thơm đã đòi hỏi tối thiểu <code>DBE = 4</code>!</li>
                      <li><b>Bẫy 2 (Bỏ sót nguyên tử Clo hoặc trừ nhầm Oxy vào công thức DBE):</b> Nếu quên cộng <code>x = 1 (Cl)</code> sẽ ra số bán nguyên vô lý <code>13 − (17 − 2)/2 = 5.5</code> (mọi phân tử trung hòa bền không phải gốc tự do đều bắt buộc có <code>DBE</code> là số nguyên không âm!); hoặc nếu đem <code>o = 2 (O)</code> trừ hoặc cộng nhầm vào tử số sẽ làm lệch đáp số thành <code>4</code> hoặc <code>6</code>.</li>
                      <li><b>Bẫy 3 (Đếm nhầm cặp electron p liên hợp của nhóm –OH phenol, –Cl hoặc N-amit thành liên kết π bổ sung):</b> Sự liên hợp <code>p–π</code> làm bền hóa liên kết nhưng không làm tăng thêm số bậc bất bão hòa <code>DBE</code>!</li>
                    </ul>
        `
      },

      exam4: {
        title: "Định Luật Hooke Trong Phổ Hồng Ngoại IR & Độ Dịch Chuyển Đồng Vị Deuteri (CHCl₃ → CDCl₃)",
        exam: "IChO Competition & Cambridge C3L6",
        twistSummary: "Liên hệ tần số dao động hóa trị hồng ngoại với căn bậc hai khối lượng rút gọn μ = m₁m₂/(m₁ + m₂) để dự đoán sự dịch chuyển đỉnh hấp thụ khi đánh dấu đồng vị nặng ²D!",
        answerUnit: "cm⁻¹",
        answerTolerance: {"value":2216,"relTol":0.003,"absTol":3},
        answerPlaceholder: "Nhập số sóng ν̃(C–D) theo cm⁻¹ (VD: 2216)...",
        acceptedAnswers: ["2216"],
        statementHtml: `
          <p>Trong quang phổ hồng ngoại (<b>IR</b>), dao động hóa trị kéo – nén dọc trục liên kết cộng hóa trị giữa hai nguyên tử có khối lượng <code>m₁</code> và <code>m₂</code> được mô hình hóa chính xác bởi dao động tử điều hòa tuân theo định luật Hooke với số sóng hấp thụ:</p>
                    <div class="math-block"><code>ν̃</code> = <span class="m-frac"><span class="num">1</span><span class="den">2πc</span></span> · √<span class="m-frac"><span class="num">k</span><span class="den">μ</span></span>, &nbsp;&nbsp;&nbsp; trong đó &nbsp; <code>μ</code> = <span class="m-frac"><span class="num">m₁ · m₂</span><span class="den">m₁ + m₂</span></span></div>
                    <p>với <code>k</code> là hằng số lực của liên kết (đặc trưng cho độ bền liên kết điện tử, không thay đổi khi thay thế đồng vị theo xấp xỉ Born–Oppenheimer) và <code>μ</code> là <b>khối lượng rút gọn</b> của cặp nguyên tử dao động. Trên phổ IR của clorofom thường (<code>CHCl₃</code>), dao động hóa trị của liên kết <code>¹²C–¹H</code> xuất hiện sắc nét tại số sóng <code>ν̃₁ = 3020 cm⁻¹</code>. Người ta thay thế nguyên tử <code>¹H</code> (<code>m<sub>H</sub> = 1.00 u</code>) bằng đồng vị nặng đơteri <code>²D</code> (<code>m<sub>D</sub> = 2.00 u</code>) để điều chế dung môi <code>CDCl₃</code> (cho khối lượng nguyên tử <code>¹²C</code> là <code>m<sub>C</sub> = 12.00 u</code>).</p>
                    <p>Tính số sóng hấp thụ <code>ν̃₂</code> của dao động hóa trị <code>¹²C–²D</code> dự đoán theo mô hình dao động tử điều hòa hai nguyên tử trên (theo đơn vị <code>cm⁻¹</code>, làm tròn đến hàng đơn vị).</p>
        `,
        hints: [
          "Vì hằng số lực <code>k</code> và các hằng số <code>2πc</code> hoàn toàn giống nhau cho cả <code>C–H</code> và <code>C–D</code>, lập tỉ số <code>ν̃₂ ÷ ν̃₁ = √(μ₁ ÷ μ₂)</code> giúp khử sạch mọi hằng số vật lý!",
          "Đừng lấy <code>μ₁ ÷ μ₂ = 1 ÷ 2</code>! Phải tính <b>khối lượng rút gọn</b>: <code>μ₁(C–H) = (12.00 × 1.00) ÷ (12.00 + 1.00) = 12/13 u</code> và <code>μ₂(C–D) = (12.00 × 2.00) ÷ (12.00 + 2.00) = 24/14 = 12/7 u</code>!",
          "Thay tỉ số <code>μ₁ ÷ μ₂ = (12/13) ÷ (12/7) = 7/13</code> vào <code>ν̃₂ = 3020 × √(7 ÷ 13)</code>."
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Trong quang phổ hồng ngoại (<b>IR</b>), một liên kết cộng hóa trị không phải là một thanh sắt cứng đơ mà hoạt động giống hệt một <b>chiếc lò xo lượng tử</b> nối hai quả nặng nguyên tử <code>m₁</code> và <code>m₂</code>! Khi thay nguyên tử hiđro thường <code>¹H (1.00 u)</code> trong clorofom <code>CHCl₃</code> bằng đồng vị nặng đơteri <code>²D (2.00 u)</code> để tạo dung môi phổ cộng hưởng từ nổi tiếng <code>CDCl₃</code>, cấu trúc đám mây electron của liên kết hoàn toàn không đổi (theo <b>xấp xỉ Born–Oppenheimer</b>, độ cứng lò xo liên kết <code>k</code> của <code>C–D</code> bằng hệt của <code>C–H</code>!), chỉ có khối lượng hạt nhân tăng lên làm dao động chậm lại và kéo đỉnh hấp thụ IR tụt xuống số sóng thấp hơn. Thế nhưng vì sao bạn <b>tuyệt đối không được lấy <code>3020 ÷ √2 = 2135 cm⁻¹</code></b>? Bởi vì nguyên tử <code>¹²C (12.00 u)</code> không phải là bức tường bê tông nặng vô hạn đứng yên! Khi <code>H</code> hoặc <code>D</code> bung ra xa thì chính hạt nhân <code>¹²C</code> cũng phải giật lùi nhẹ ngược chiều để bảo toàn khối tâm của hệ hai vật — hiệu ứng giật lùi hai vật đó được định lượng chính xác bởi <b>khối lượng rút gọn <code>μ = (m₁ · m₂) ÷ (m₁ + m₂)</code></b>, biến tỉ số tần số thực sự thành <code>√(7 ÷ 13)</code> thay vì <code>√(1 ÷ 2)</code>!</p>
                    <ol>
                      <li><b>Mở khóa 1 (Thiết lập bất biến hằng số lực liên kết k<sub>C–D</sub> = k<sub>C–H</sub> theo nguyên lý Born–Oppenheimer):</b> Nhận diện rằng khi lập tỉ số <code>ν̃₂ ÷ ν̃₁</code> từ định luật Hooke, toàn bộ hằng số vật lý <code>2πc</code>, độ cứng liên kết <code>k</code> và hệ số đổi đơn vị khối lượng nguyên tử <code>u → kg</code> đều tự triệt tiêu sạch!</li>
                      <li><b>Mở khóa 2 (Tính chính xác hai khối lượng rút gọn μ₁(¹²C–¹H) và μ₂(¹²C–²D) dưới dạng phân số tối giản):</b> Tính <code>μ₁ = 12/13 u</code> và <code>μ₂ = 12/7 u</code> mà không làm tròn sớm.</li>
                      <li><b>Mở khóa 3 (Nhân ν̃₁ = 3020 cm⁻¹ với hệ số dịch chuyển đồng vị √(μ₁ / μ₂) = √(7 / 13) và kiểm chứng hằng số lực SI):</b> Làm tròn đến hàng đơn vị <code>cm⁻¹</code> và kiểm tra độ cứng lò xo liên kết thực tế theo đơn vị <code>N/m</code>.</li>
                    </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra điều kiện bất biến Born–Oppenheimer &amp; Mô hình dao động tử hai nguyên tử):</b> Xét phép thế đồng vị từ liên kết <code>¹²C–¹H</code> trong <code>CHCl₃</code> sang liên kết <code>¹²C–²D</code> trong <code>CDCl₃</code>:</p>
                    <ul>
                      <li><b>Số sóng hấp thụ thực nghiệm của dao động hóa trị gốc:</b> <code>ν̃₁ = ν̃(¹²C–¹H) = 3020 cm⁻¹</code>.</li>
                      <li><b>Khối lượng nguyên tử các đồng vị tham gia liên kết:</b> Nguyên tử cacbon <code>m<sub>C</sub> = 12.00 u</code>; nguyên tử hiđro nhẹ <code>m<sub>H</sub> = 1.00 u</code>; nguyên tử đơteri nặng <code>m<sub>D</sub> = 2.00 u</code>.</li>
                      <li><b>Điều kiện vật lý lượng tử:</b> Vì cấu hình điện tử chỉ phụ thuộc vào điện tích hạt nhân (cùng <code>Z = 1</code> cho cả <code>¹H</code> và <code>²D</code>), thế năng điện tử và hằng số lực (độ cứng liên kết) hoàn toàn bất biến khi thay thế đồng vị: <code>k(¹²C–²D) = k(¹²C–¹H) = k</code>.</li>
                    </ul>
                    <p>✅ <b>Chốt Bước 1:</b> Hai dao động tử điều hòa <code>¹²C–¹H</code> và <code>¹²C–²D</code> có cùng hằng số lực <code>k</code>, chỉ khác nhau ở khối lượng rút gọn <code>μ₁</code> và <code>μ₂</code>.</p>

                    <p><b>Bước 2 (Áp dụng định luật Hooke quang phổ hồng ngoại &amp; Lập tỉ số khử hằng số lực k):</b> Viết phương trình số sóng dao động điều hòa cho hai liên kết:</p>
                    <div class="math-block"><code>ν̃₁</code> = <span class="m-frac"><span class="num">1</span><span class="den">2πc</span></span> · √<span class="m-frac"><span class="num">k</span><span class="den">μ₁</span></span>; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <code>ν̃₂</code> = <span class="m-frac"><span class="num">1</span><span class="den">2πc</span></span> · √<span class="m-frac"><span class="num">k</span><span class="den">μ₂</span></span></div>
                    <p>Chia vế theo vế <code>ν̃₂</code> cho <code>ν̃₁</code>, cụm hằng số <code>1 ÷ (2πc)</code> và căn hằng số lực <code>√k</code> tự giản ước hoàn toàn; đồng thời vì tỉ số <code>μ₁ ÷ μ₂</code> không thứ nguyên nên ta giữ trực tiếp đơn vị khối lượng nguyên tử thống nhất (<code>u</code>) cho cả tử và mẫu mà không cần nhân hệ số <code>1.66054 × 10⁻²⁷ kg/u</code>:</p>
                    <div class="math-block"><span class="m-frac"><span class="num">ν̃₂</span><span class="den">ν̃₁</span></span> = √<span class="m-frac"><span class="num">μ₁</span><span class="den">μ₂</span></span> &nbsp; ⇒ &nbsp; <code>ν̃₂ = ν̃₁</code> · √<span class="m-frac"><span class="num">μ₁</span><span class="den">μ₂</span></span> &nbsp;&nbsp;&nbsp; (với &nbsp; <code>μ₁</code> = <span class="m-frac"><span class="num">m<sub>C</sub> · m<sub>H</sub></span><span class="den">m<sub>C</sub> + m<sub>H</sub></span></span>, &nbsp; <code>μ₂</code> = <span class="m-frac"><span class="num">m<sub>C</sub> · m<sub>D</sub></span><span class="den">m<sub>C</sub> + m<sub>D</sub></span></span>)</div>
                    <p>✅ <b>Chốt Bước 2:</b> Hệ thức dự đoán độ dịch chuyển đồng vị hồng ngoại chính xác là <code>ν̃₂ = ν̃₁ · √(μ₁ ÷ μ₂)</code>.</p>

                    <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính chính xác khối lượng rút gọn <code>μ₁</code> của cặp <code>¹²C–¹H</code> và <code>μ₂</code> của cặp <code>¹²C–²D</code> dưới dạng phân số tối giản:</p>
                    <div class="math-block"><code>μ₁(¹²C–¹H)</code> = <span class="m-frac"><span class="num">12.00 × 1.00</span><span class="den">12.00 + 1.00</span></span> = <span class="m-frac"><span class="num">12</span><span class="den">13</span></span> u ≈ 0.923077 u</div>
                    <div class="math-block"><code>μ₂(¹²C–²D)</code> = <span class="m-frac"><span class="num">12.00 × 2.00</span><span class="den">12.00 + 2.00</span></span> = <span class="m-frac"><span class="num">24</span><span class="den">14</span></span> u = <span class="m-frac"><span class="num">12</span><span class="den">7</span></span> u ≈ 1.714286 u</div>
                    <p>Lập tỉ số hai khối lượng rút gọn (nhân tử <code>12</code> ở tử số tự triệt tiêu tuyệt đẹp!) rồi khai căn bậc hai và nhân với <code>ν̃₁ = 3020 cm⁻¹</code>:</p>
                    <div class="math-block"><span class="m-frac"><span class="num">μ₁</span><span class="den">μ₂</span></span> = <span class="m-frac"><span class="num">12 ÷ 13</span><span class="den">12 ÷ 7</span></span> = <span class="m-frac"><span class="num">7</span><span class="den">13</span></span> ≈ 0.5384615 &nbsp; ⇒ &nbsp; √<span class="m-frac"><span class="num">μ₁</span><span class="den">μ₂</span></span> = √<span class="m-frac"><span class="num">7</span><span class="den">13</span></span> ≈ 0.7337994</div>
                    <div class="math-block"><code>ν̃₂</code> = 3020 cm⁻¹ × 0.7337994 = 2216.074 cm⁻¹ ≈ <b>2216 cm⁻¹</b></div>
                    <p>✅ <b>Chốt Bước 3:</b> Làm tròn đến hàng đơn vị, số sóng hấp thụ hồng ngoại dự đoán của dao động hóa trị <code>¹²C–²D</code> là <code>ν̃₂ = 2216 cm⁻¹</code>.</p>

                    <p><b>Bước 4 (Kiểm chứng giới hạn vật lý hai vật, Đối chiếu thực nghiệm &amp; Kết luận):</b></p>
                    <ul>
                      <li><b>Kiểm tra bất đẳng thức giới hạn khối tâm:</b> Nếu nguyên tử <code>C</code> nặng vô hạn (<code>m<sub>C</sub> → ∞</code>) thì tỉ số bằng <code>1/√2 ≈ 0.7071</code> (<code>2135 cm⁻¹</code>); nếu hai nguyên tử bằng nhau (<code>m<sub>C</sub> → 0</code>) thì tỉ số tiến tới <code>1.000</code>. Với <code>m<sub>C</sub> = 12 u</code> hữu hạn, hệ số <code>0.7338</code> nằm kẹp chặt trong khoảng <code>(0.7071; 1.000)</code> là hoàn toàn chuẩn xác về mặt cơ học cổ điển và lượng tử!</li>
                      <li><b>Đối chiếu phổ IR thực nghiệm của <code>CDCl₃</code>:</b> Đỉnh <code>2216 cm⁻¹</code> rơi ngay vào "vùng im lặng hồng ngoại" (<code>2000 – 2300 cm⁻¹</code>, nơi hầu như không có liên kết hữu cơ thông thường nào hấp thụ trừ <code>C≡C, C≡N</code>), giúp nhận diện vết đánh dấu đồng vị <code>²D</code> cực kỳ sắc nét (giá trị đo thực nghiệm của <code>CDCl₃</code> là <code>~2254 cm⁻¹</code>, nhỉnh hơn <code>1.7%</code> do tính phi điều hòa của hố thế Morse ở mức dao động cơ bản thấp hơn của <code>C–D</code>!).</li>
                    </ul>
                    <p>Vậy số sóng hấp thụ dự đoán của dao động hóa trị <code>¹²C–²D</code> là <b><code>ν̃₂ = 2216 cm⁻¹</code></b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Đổi toàn bộ sang hệ đơn vị chuẩn SI để xác định trực tiếp hằng số độ cứng lò xo liên kết k theo N/m):</b> Dùng đơn vị khối lượng nguyên tử chuẩn <code>1 u = 1.66054 × 10⁻²⁷ kg</code> và tốc độ ánh sáng theo centimet trên giây <code>c = 2.99792 × 10¹⁰ cm/s</code>:</p>
                    <ul>
                      <li>Khối lượng rút gọn chuẩn SI của <code>¹²C–¹H</code>: <code>μ₁ = (12 ÷ 13) × 1.66054 × 10⁻²⁷ kg = 1.53281 × 10⁻²⁷ kg</code>.</li>
                      <li>Tần số góc dao động của <code>¹²C–¹H</code>: <code>ω₁ = 2π · c · ν̃₁ = 2π × (2.99792 × 10¹⁰ cm/s) × 3020 cm⁻¹ = 5.68857 × 10¹⁴ rad/s</code>.</li>
                      <li>Hằng số lực (độ cứng) của liên kết đơn <code>C–H</code>: <code>k = μ₁ · ω₁² = (1.53281 × 10⁻²⁷ kg) × (5.68857 × 10¹⁴ s⁻¹)² = 496.01 N/m</code> (đúng chuẩn độ cứng điển hình <code>~500 N/m</code> của liên kết đơn cộng hóa trị!).</li>
                    </ul>

                    <p><b>Bước 2 (Thay hằng số lực k = 496.01 N/m và μ₂ chuẩn SI để tính ngược ra ν̃₂):</b> Với <code>μ₂ = (12 ÷ 7) × 1.66054 × 10⁻²⁷ kg = 2.84664 × 10⁻²⁷ kg</code>:</p>
                    <div class="math-block"><code>ν̃₂</code> = <span class="m-frac"><span class="num">1</span><span class="den">2πc</span></span> · √<span class="m-frac"><span class="num">k</span><span class="den">μ₂</span></span> = <span class="m-frac"><span class="num">1</span><span class="den">2π × 2.99792 × 10¹⁰ cm/s</span></span> × √<span class="m-frac"><span class="num">496.01 N/m</span><span class="den">2.84664 × 10⁻²⁷ kg</span></span><br/>= <span class="m-frac"><span class="num">4.17427 × 10¹⁴ s⁻¹</span><span class="den">1.88365 × 10¹¹ cm/s</span></span> = 2216.05 cm⁻¹ ≈ <b>2216 cm⁻¹</b></div>

                    <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Hai cách khớp nhau tuyệt đối ở kết quả <code>2216 cm⁻¹</code>. Khi đề bài chỉ hỏi sự dịch chuyển đồng vị giữa hai phổ IR, lập tỉ số không thứ nguyên ở <b>Cách 1</b> nhanh gấp 4 lần và không cần nhớ giá trị <code>1 u</code> hay <code>c</code>. Tuy nhiên, trong các bài thi IChO và Cambridge C3L6 đầy đủ nhiều ý nhỏ, đề bài gần như luôn yêu cầu ở Ý (a) <i>"Tính hằng số lực <code>k (N/m)</code> của liên kết <code>C–H</code> và năng lượng dao động điểm không <code>E₀ = ½ h c ν̃</code>"</i> trước khi hỏi Ý (b) <i>"Tính số sóng của <code>C–D</code> và hiệu ứng đồng vị động học <code>k<sub>H</sub>/k<sub>D</sub></code>"</i> — nắm vững quy trình đổi chuẩn SI <code>c (cm/s)</code> và <code>μ (kg)</code> của <b>Cách 2</b> giúp bạn lấy trọn điểm tuyệt đối cả bài toán lớn!</p>
        `,
        finalAnswerHtml: "Số sóng hấp thụ dự đoán của dao động hóa trị <code>C–D</code> là <code>ν̃₂ = 2216 cm⁻¹</code>.",
        answerCalcHtml: "<code>μ₁(¹²C–¹H) = (12.00 × 1.00) ÷ (12.00 + 1.00) = 12/13 u</code>; <code>μ₂(¹²C–²D) = (12.00 × 2.00) ÷ (12.00 + 2.00) = 12/7 u ⇒ ν̃₂ = 3020 × √[(12/13) ÷ (12/7)] = 3020 × √(7/13) = 2216.07 ≈ 2216 cm⁻¹</code>.",
        answerVerifyHtml: "Kiểm chứng qua hằng số lực SI của liên kết đơn <code>C–H</code>: <code>k = μ₁(2πcν̃₁)² ≈ 496.0 N/m</code> (chuẩn liên kết đơn <code>~500 N/m</code>, liên kết đôi <code>~1000 N/m</code>, liên kết ba <code>~1500 N/m</code>), thay lại với <code>μ₂ = 2.8466×10⁻²⁷ kg</code> tái tạo chính xác <code>ν̃₂ = 2216 cm⁻¹</code>.",
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Các bẫy sai lầm phổ biến nhất ở Bài 4 (Định luật Hooke &amp; Dịch chuyển đồng vị IR)</div>
                    <ul>
                      <li><b>Bẫy 1 (Chia thẳng cho √2 mà quên tính khối lượng rút gọn với nguyên tử Cacbon m<sub>C</sub> = 12 u):</b> Lầm tưởng <code>μ₁ ÷ μ₂ = m<sub>H</sub> ÷ m<sub>D</sub> = 1 ÷ 2</code> nên bấm <code>3020 ÷ √2 = 2135 cm⁻¹</code> (sai lệch tới <code>81 cm⁻¹</code> — vượt quá gần 30 lần dung sai chấm thi <code>±3 cm⁻¹</code> của IChO!).</li>
                      <li><b>Bẫy 2 (Đảo ngược tỉ số khối lượng rút gọn thành √(μ₂ / μ₁) = √(13 / 7) hoặc quên khai căn bậc hai):</b> Nhân nhầm <code>3020 × √(13/7) = 4116 cm⁻¹</code> (đồng vị nặng hơn mà lại dao động nhanh hơn — vi phạm định luật quán tính vật lý!) hoặc quên lấy căn <code>3020 × (7/13) = 1626 cm⁻¹</code>.</li>
                      <li><b>Bẫy 3 (Sai lệch lũy thừa 10² khi tính hằng số lực k theo SI do để c = 3.00 × 10⁸ m/s nhân trực tiếp với cm⁻¹):</b> Nếu tính <code>k</code> ở Cách 2 mà quên đổi <code>ν̃ (cm⁻¹)</code> sang <code>m⁻¹ (× 100)</code> hoặc đổi <code>c</code> sang <code>3.00 × 10¹⁰ cm/s</code>, hằng số lực <code>k</code> sẽ bị hụt đi <code>100² = 10000</code> lần!</li>
                    </ul>
        `
      }
    },

    /* ======================================================================
       408: GIẢI MÃ PHỔ CỘNG HƯỞNG TỪ ¹H-NMR & ¹³C-NMR (δ ppm, TÁCH VẠCH & J)
       ====================================================================== */
    {
      id: 408,
      grade: 4,
      domain: "lab",
      curriculumRank: 8,
      traditions: ["intl", "ru_eu", "latam", "vn"],
      topic: "Chuyên đề 08: Giải Mã Phổ Cộng Hưởng Từ Hạt Nhân ¹H-NMR & ¹³C-NMR (qNMR, Tách Vạch Spin & J-Coupling)",
      shortTitle: "Giải Mã Phổ Cộng Hưởng Từ ¹H-NMR & ¹³C-NMR (δ ppm, Tách Vạch & J)",
      title: "Phân Tích Định Lượng Tuyệt Đối Bằng Cộng Hưởng Từ Hạt Nhân (qNMR) Qua Chuẩn Nội Đimetyl Sunfon",
      exam: "IChO Preparatory & Olimpiada Iberoamericana de Química (OIAQ)",
      stars: 5,
      vizId: "chem_408_nmr",
      vizTitle: "Phổ Kế Cộng Hưởng Từ ¹H-NMR / ¹³C-NMR: Tích Phân qNMR, Quy Đổi Hz ↔ ppm, Tautome & Cây Tách Vạch ABX",
      vizGuideHtml: "Thay đổi tần số từ trường máy phổ (<code>100–600 MHz</code>), tỉ lệ tích phân hoặc hằng số ghép <code>³J<sub>trans</sub> / ³J<sub>cis</sub></code> để quan sát cây tách vạch đa bội và khoảng cách đỉnh theo <code>Hz</code> và <code>ppm</code>.",
      answerUnit: "mg",
      answerTolerance: {"value": 87.0, "relTol": 0.005, "absTol": 0.3},
      answerPlaceholder: "Nhập khối lượng metyl pivalat theo mg (VD: 87.0)...",
      acceptedAnswers: ["87", "87.0"],
      statementHtml: `
        <p>Trong kỹ thuật phân tích định lượng cộng hưởng từ hạt nhân (<b><code>qNMR</code></b> — phương pháp định lượng sơ cấp được Dược điển Quốc tế công nhận vì không cần dựng đường chuẩn của chính chất cần đo), người ta cân chính xác hỗn hợp gồm <code>47.0 mg</code> chất chuẩn nội tinh khiết đimetyl sunfon <code>(CH₃)₂SO₂</code> (<code>M<sub>std</sub> = 94.0 g/mol</code>, cho một vạch đơn <i>singlet</i> sắc nét tương ứng <code>6H</code> tại <code>δ = 3.00 ppm</code>) cùng với <code>m</code> (<code>mg</code>) este tinh khiết metyl pivalat <code>(CH₃)₃C–COOCH₃</code> (<code>C₆H₁₂O₂</code>, <code>M<sub>X</sub> = 116.0 g/mol</code>, nhóm <i>tert</i>-butyl cho một vạch đơn <i>singlet</i> tương ứng <code>9H</code> tại <code>δ = 1.20 ppm</code>) rồi hòa tan hoàn toàn vào cùng một ống dung môi đơteri hóa <code>CDCl₃</code>. Sau khi ghi phổ <code>¹H-NMR</code> ở chế độ hồi phục từ hóa đầy đủ, tỉ lệ diện tích tích phân giữa hai đỉnh đo được là <code>I(1.20 ppm) : I(3.00 ppm) = 2.25 : 1.00</code>.</p>
        <p>Tính khối lượng <code>m</code> của este metyl pivalat có trong mẫu hỗn hợp trên (theo đơn vị <code>mg</code>).</p>
      `,
      hints: [
        "Trong phổ <code>¹H-NMR</code> định lượng, diện tích tích phân <code>I</code> của một vạch tỉ lệ thuận với <b>tổng số mol hạt nhân <code>¹H</code> tạo nên riêng vạch đó</b>: <code>I ∝ N · n</code> (với <code>N</code> là số nguyên tử H tương đương của vạch đó trong 1 phân tử, và <code>n</code> là số mol phân tử chất)!",
        "Đừng lấy tổng <code>12H</code> của toàn phân tử <code>C₆H₁₂O₂</code>! Vạch <code>δ = 1.20 ppm</code> chỉ thuộc về nhóm <i>tert</i>-butyl <code>(CH₃)₃C–</code> có <code>N<sub>X</sub> = 9</code> proton (3 proton còn lại của <code>–OCH₃</code> nằm ở vạch khác tại <code>δ ≈ 3.65 ppm</code>)!",
        "Tính số milimol chuẩn nội <code>n<sub>std</sub> = 47.0 ÷ 94.0 = 0.500 mmol</code>, rồi từ <code>I<sub>X</sub> ÷ I<sub>std</sub> = (9 · n<sub>X</sub>) ÷ (6 · n<sub>std</sub>) = 2.25</code> giải ra <code>n<sub>X</sub></code> và <code>m = n<sub>X</sub> · 116.0</code>!"
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Khác hoàn toàn với quang phổ hấp thụ UV–Vis hay hồng ngoại IR (nơi mỗi chất có hệ số hấp thụ mol <code>ε</code> phụ thuộc phức tạp vào cấu trúc đám mây electron, bắt buộc phải có chất chuẩn đúng y hệt chất phân tích để lập đường chuẩn), quang phổ cộng hưởng từ proton <b><code>¹H-NMR</code></b> khi ghi với thời gian chờ hồi phục đủ dài (<code>d₁ ≥ 5 T₁</code>) sở hữu một đặc tính vật lý lượng tử vô giá: <b>mọi hạt nhân <code>¹H</code> dù nằm trong bất kỳ phân tử hữu cơ nào cũng có đáp ứng diện tích tích phân bằng nhau tuyệt đối <code>1 : 1</code>!</b> Nhờ đó, một chất chuẩn nội rẻ tiền, bền vững, không bay hơi như đimetyl sunfon <code>(CH₃)₂SO₂</code> có thể định lượng chính xác hàng nghìn dược chất mới lạ mà chưa từng có mẫu chuẩn đối chiếu! Bí quyết duy nhất quyết định thắng bại ở bài toán <code>qNMR</code> là phân biệt rạch ròi giữa <b>tổng số nguyên tử H trong công thức phân tử</b> (<code>12H</code> của <code>C₆H₁₂O₂</code>) với <b>số nguyên tử H tương đương đóng góp vào đúng đỉnh phổ đang lấy tích phân</b> (<code>N<sub>X</sub> = 9H</code> của nhóm <code>(CH₃)₃C–</code> tại <code>1.20 ppm</code> vs <code>N<sub>std</sub> = 6H</code> của hai nhóm metyl đối xứng trong <code>(CH₃)₂SO₂</code> tại <code>3.00 ppm</code>)!</p>
        <ol>
          <li><b>Mở khóa 1 (Quy đổi khối lượng chuẩn nội sang số milimol phân tử n<sub>std</sub>):</b> Dùng đơn vị đồng bộ <code>mg</code> và <code>mg/mmol</code> (trị số bằng <code>g/mol</code>) để tính ngay <code>n<sub>std</sub> = 47.0 mg ÷ 94.0 mg/mmol = 0.500 mmol</code> mà không cần nhân chia <code>10⁻³</code> rườm rà.</li>
          <li><b>Mở khóa 2 (Chuẩn hóa diện tích tích phân về "diện tích trên 1 proton" I ÷ N):</b> Áp dụng định luật cơ bản của <code>qNMR</code>: <code>n<sub>X</sub> ÷ n<sub>std</sub> = (I<sub>X</sub> ÷ N<sub>X</sub>) ÷ (I<sub>std</sub> ÷ N<sub>std</sub>)</code> với <code>N<sub>X</sub> = 9</code> và <code>N<sub>std</sub> = 6</code>.</li>
          <li><b>Mở khóa 3 (Nhân số milimol n<sub>X</sub> với M<sub>X</sub> = 116.0 mg/mmol và kiểm chứng ngược tỉ số proton):</b> Tính khối lượng <code>m (mg)</code> của metyl pivalat và đối chiếu tổng số milimol hạt nhân <code>¹H</code> ở hai đỉnh.</li>
        </ol>
      `,
      solutions: [
        {
          tab: "Cách 1: Định luật bảo toàn đáp ứng hạt nhân ¹H ★",
          title: "Thiết lập tỉ lệ tổng số milimol proton cộng hưởng tại từng vạch đặc trưng",
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Đồng bộ đơn vị miligam – milimol &amp; Gán số proton tương đương của từng đỉnh):</b> Kiểm kê đầy đủ các thông số cấu trúc và khối lượng của hai hợp chất tinh khiết cùng nằm trong một ống đo <code>CDCl₃</code> (có cùng thể tích dung dịch <code>V</code>):</p>
            <ul>
              <li><b>Chất chuẩn nội đimetyl sunfon <code>(CH₃)₂SO₂</code>:</b> Khối lượng <code>m<sub>std</sub> = 47.0 mg</code>; khối lượng mol <code>M<sub>std</sub> = 94.0 g/mol = 94.0 mg/mmol</code> ⇒ số milimol chuẩn nội là <code>n<sub>std</sub> = 47.0 mg ÷ 94.0 mg/mmol = 0.500 mmol</code>. Hai nhóm <code>–CH₃</code> đối xứng hoàn toàn qua nhóm <code>–SO₂–</code> và không có proton lân cận nên tất cả <code>N<sub>std</sub> = 6</code> proton cùng cộng hưởng tại một vạch <i>singlet</i> duy nhất <code>δ = 3.00 ppm</code>.</li>
              <li><b>Chất phân tích metyl pivalat <code>(CH₃)₃C–COOCH₃</code> (<code>C₆H₁₂O₂</code>):</b> Khối lượng cần tìm <code>m (mg)</code>; khối lượng mol <code>M<sub>X</sub> = 116.0 g/mol = 116.0 mg/mmol</code>. Ba nhóm metyl trong gốc <i>tert</i>-butyl <code>(CH₃)₃C–</code> gắn vào cacbon bậc bốn không mang H nên tương đương hóa học và từ học hoàn toàn, cho vạch <i>singlet</i> tại <code>δ = 1.20 ppm</code> ứng với đúng <code>N<sub>X</sub> = 9</code> proton (nhóm <code>–OCH₃</code> gồm <code>3H</code> còn lại cho một vạch <i>singlet</i> tách biệt ở <code>δ ≈ 3.65 ppm</code>, không nằm trong tích phân ở <code>1.20 ppm</code>!).</li>
              <li><b>Tỉ số tích phân thực nghiệm:</b> <code>I<sub>X</sub>(1.20 ppm) : I<sub>std</sub>(3.00 ppm) = 2.25 : 1.00</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Chuẩn nội có <code>n<sub>std</sub> = 0.500 mmol</code> (<code>N<sub>std</sub> = 6H</code> tại <code>3.00 ppm</code>), chất phân tích có <code>N<sub>X</sub> = 9H</code> tại <code>1.20 ppm</code> và <code>M<sub>X</sub> = 116.0 mg/mmol</code>.</p>

            <p><b>Bước 2 (Áp dụng định luật tỉ lệ tuyến tính qNMR &amp; Lập phương trình chữ tìm số mol n<sub>X</sub>):</b> Khi xung kích thích và thời gian hồi phục từ hóa dọc được thiết lập chuẩn xác, diện tích tích phân <code>I<sub>k</sub></code> của mỗi cụm đỉnh tỉ lệ thuận với nồng độ mol hạt nhân <code>¹H</code> thuộc cụm đó trong ống đo. Vì cả hai chất nằm chung trong cùng một thể tích dung dịch <code>V</code> nên thể tích <code>V</code> tự giản ước, cho diện tích tỉ lệ trực tiếp với số milimol proton <code>n<sub>H</sub> = N · n</code>:</p>
            <div class="math-block"><span class="m-frac"><span class="num">I<sub>X</sub>(1.20 ppm)</span><span class="den">I<sub>std</sub>(3.00 ppm)</span></span> = <span class="m-frac"><span class="num">N<sub>X</sub> · n<sub>X</sub></span><span class="den">N<sub>std</sub> · n<sub>std</sub></span></span> &nbsp; ⇒ &nbsp; <code>n<sub>X</sub> = n<sub>std</sub></code> · (<span class="m-frac"><span class="num">I<sub>X</sub></span><span class="den">I<sub>std</sub></span></span>) · (<span class="m-frac"><span class="num">N<sub>std</sub></span><span class="den">N<sub>X</sub></span></span>)</div>
            <ul>
              <li>Tỉ số <code>I<sub>X</sub> ÷ I<sub>std</sub></code> là tỉ số diện tích đo trực tiếp trên phổ đồ.</li>
              <li>Nhân tử hiệu chỉnh đối xứng <code>N<sub>std</sub> ÷ N<sub>X</sub> = 6 ÷ 9 = 2 ÷ 3</code> quy đổi từ tỉ lệ số hạt nhân <code>¹H</code> về tỉ lệ số phân tử hai chất!</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Khối lượng chất phân tích được xác định bởi <code>m = n<sub>X</sub> · M<sub>X</sub> = n<sub>std</sub> · (I<sub>X</sub> ÷ I<sub>std</sub>) · (N<sub>std</sub> ÷ N<sub>X</sub>) · M<sub>X</sub></code>.</p>

            <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Thay <code>n<sub>std</sub> = 0.500 mmol</code>, <code>I<sub>X</sub> ÷ I<sub>std</sub> = 2.25 ÷ 1.00 = 2.25</code> và <code>N<sub>std</sub> ÷ N<sub>X</sub> = 6 ÷ 9</code> vào biểu thức của <code>n<sub>X</sub></code>:</p>
            <div class="math-block"><code>n<sub>X</sub></code> = 0.500 mmol × <span class="m-frac"><span class="num">2.25</span><span class="den">1.00</span></span> × <span class="m-frac"><span class="num">6</span><span class="den">9</span></span> = 0.500 × 2.25 × <span class="m-frac"><span class="num">2</span><span class="den">3</span></span> = 0.500 × 1.500 = 0.750 mmol</div>
            <p>Nhân số milimol metyl pivalat <code>n<sub>X</sub> = 0.750 mmol</code> với khối lượng mol <code>M<sub>X</sub> = 116.0 mg/mmol</code>:</p>
            <div class="math-block"><code>m</code> = <code>n<sub>X</sub> · M<sub>X</sub></code> = 0.750 mmol × 116.0 mg/mmol = <b>87.0 mg</b></div>
            <p>✅ <b>Chốt Bước 3:</b> Khối lượng este metyl pivalat có trong mẫu hỗn hợp bằng đúng <code>87.0 mg</code>.</p>

            <p><b>Bước 4 (Thử lại vào đề gốc, Kiểm tra cân bằng milimol proton &amp; Kết luận):</b></p>
            <ul>
              <li><b>Thử lại tỉ lệ diện tích từ lượng chất vừa tìm được:</b> <code>87.0 mg</code> metyl pivalat (<code>0.750 mmol</code>) cung cấp cho đỉnh <code>1.20 ppm</code> tổng cộng <code>9 × 0.750 = 6.75 mmol</code> proton <code>¹H</code>; trong khi <code>47.0 mg</code> đimetyl sunfon (<code>0.500 mmol</code>) cung cấp cho đỉnh <code>3.00 ppm</code> tổng cộng <code>6 × 0.500 = 3.00 mmol</code> proton <code>¹H</code>. Lập tỉ số <code>6.75 ÷ 3.00 = 2.25 : 1.00</code> (trùng khớp 100% dữ kiện máy đo!).</li>
              <li><b>Kiểm tra đỉnh đối chứng nội phân tử thứ ba trên cùng phổ đồ:</b> Với <code>0.750 mmol</code> metyl pivalat, vạch <i>singlet</i> của nhóm metoxi <code>–OCH₃ (3H)</code> ở <code>δ ≈ 3.65 ppm</code> chứa <code>3 × 0.750 = 2.25 mmol ¹H</code>, nên diện tích tích phân của nó so với chuẩn nội phải bằng <code>2.25 ÷ 3.00 = 0.75</code> (và <code>I(1.20) : I(3.65) = 2.25 : 0.75 = 3 : 1 = 9H : 3H</code> hoàn toàn tự nhất quán!).</li>
            </ul>
            <p>Vậy khối lượng metyl pivalat trong mẫu là <b><code>m = 87.0 mg</code></b>.</p>
          `
        },
        {
          tab: "Cách 2: Công thức Dược điển chuẩn hóa 1-Proton",
          title: "Chuẩn hóa diện tích đơn vị i = I / N và dùng công thức một dòng của Dược điển USP / Ph. Eur.",
          bodyHtml: `
            <p><b>Bước 1 (Chuẩn hóa diện tích mỗi vạch phổ về diện tích đơn vị trên 1 proton i<sub>1H</sub> = I ÷ N):</b> Trong thực hành kiểm nghiệm <code>qNMR</code> của Dược điển Mỹ (<i>USP &lt;761&gt;</i>) và Châu Âu, ngay khi đọc phổ ta chia lập tức diện tích mỗi cụm cho số proton <code>N</code> tạo ra cụm đó để thu được "trọng số mol phân tử tương đối" <code>i<sub>1H</sub></code>:</p>
            <ul>
              <li>Với chuẩn nội <code>(CH₃)₂SO₂ (6H)</code>: <code>i<sub>std</sub> = 1.00 ÷ 6 = 1/6</code> đơn vị diện tích trên mỗi proton.</li>
              <li>Với metyl pivalat tại <code>1.20 ppm (9H)</code>: <code>i<sub>X</sub> = 2.25 ÷ 9 = 0.250 = 1/4</code> đơn vị diện tích trên mỗi proton.</li>
            </ul>

            <p><b>Bước 2 (Áp dụng phương trình khối lượng trực tiếp Dược điển không qua bước tính số mol):</b> Vì tỉ số <code>i<sub>X</sub> ÷ i<sub>std</sub> = (1/4) ÷ (1/6) = 6/4 = 1.50</code> chính là tỉ số mol <code>n<sub>X</sub> ÷ n<sub>std</sub></code>, nhân thẳng với tỉ số phân tử khối và <code>m<sub>std</sub></code>:</p>
            <div class="math-block"><code>m</code> = <code>m<sub>std</sub></code> × (<span class="m-frac"><span class="num">i<sub>X</sub></span><span class="den">i<sub>std</sub></span></span>) × (<span class="m-frac"><span class="num">M<sub>X</sub></span><span class="den">M<sub>std</sub></span></span>) = 47.0 mg × 1.50 × <span class="m-frac"><span class="num">116.0</span><span class="den">94.0</span></span> = (<span class="m-frac"><span class="num">47.0</span><span class="den">94.0</span></span>) × 1.50 × 116.0 = 0.500 × 174.0 = <b>87.0 mg</b></div>

            <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Hai cách dẫn tới cùng đáp số chính xác <code>87.0 mg</code>. Ưu điểm lớn nhất của phép chuẩn hóa <code>i<sub>1H</sub> = I ÷ N</code> ở <b>Cách 2</b> phát huy khi mẫu thử Olympiad là hỗn hợp <b>3 đến 4 chất hữu cơ đồng thời</b> trong cùng một ống <code>CDCl₃</code>: chỉ cần viết chỉ số <code>i<sub>1H</sub> = I ÷ N</code> ngay trên đỉnh mỗi vạch phổ, tỉ lệ các con số <code>i<sub>1H</sub></code> đó chính là <b>tỉ lệ số mol trực tiếp</b> của cả 4 chất trong hỗn hợp mà không sợ bao giờ nhân chéo nhầm <code>N<sub>X</sub></code> với <code>N<sub>std</sub></code>!</p>
          `
        }
      ],
      finalAnswerHtml: "Khối lượng este metyl pivalat có trong mẫu là <code>m = 87.0 mg</code> (tương ứng <code>0.750 mmol</code>).",
      answerCalcHtml: "<code>n<sub>std</sub> = 47.0 ÷ 94.0 = 0.500 mmol (6H)</code>; <code>n<sub>X</sub> = 0.500 × (2.25 ÷ 1.00) × (6 ÷ 9) = 0.750 mmol ⇒ m = 0.750 × 116.0 = 87.0 mg</code>.",
      answerVerifyHtml: "Kiểm chứng bằng tổng số milimol proton cộng hưởng: <code>n<sub>H</sub>(1.20 ppm) = 9 × (87.0 ÷ 116.0) = 6.75 mmol H</code>; <code>n<sub>H</sub>(3.00 ppm) = 6 × (47.0 ÷ 94.0) = 3.00 mmol H ⇒ I(1.20) : I(3.00) = 6.75 : 3.00 = 2.25 : 1.00</code> (khớp 100%).",
      trapHtml: `
        <div class="trap-title">⚠️ Các bẫy sai lầm chí mạng thường gặp ở Bài 1 (Định lượng qNMR chuẩn nội)</div>
        <ul>
          <li><b>Bẫy 1 (Lấy tổng 12H trong công thức C₆H₁₂O₂ thay vì 9H của riêng đỉnh tert-butyl tại 1.20 ppm):</b> Thay nhầm <code>N<sub>X</sub> = 12</code> khiến <code>n<sub>X</sub> = 0.500 × 2.25 × (6 ÷ 12) = 0.5625 mmol</code>, dẫn tới đáp số sai <code>65.25 mg</code>! Luôn nhớ quy tắc sắt đá: tích phân của đỉnh nào chỉ đếm số proton tạo ra <i>riêng đỉnh đó</i>!</li>
          <li><b>Bẫy 2 (Nhân ngược tỉ số số proton N<sub>X</sub> / N<sub>std</sub> = 9 / 6 thay vì 6 / 9):</b> Phân tử càng có nhiều H tương đương trên một đỉnh (<code>9H</code> so với <code>6H</code>) thì cùng 1 mol chất đã cho đỉnh to gấp <code>1.5</code> lần rồi, nên muốn tìm số mol phải chia cho <code>9</code> và nhân với <code>6</code>! Nếu nhân ngược <code>0.500 × 2.25 × (9/6)</code> sẽ ra đáp số sai <code>195.75 mg</code>!</li>
          <li><b>Bẫy 3 (Quên nhân phân tử khối mà cho rằng diện tích tích phân tỉ lệ với khối lượng gam):</b> Lấy thẳng <code>47.0 × 2.25 × (6/9) = 70.5 mg</code> (bỏ sót tỉ số <code>M<sub>X</sub> / M<sub>std</sub> = 116.0 / 94.0</code>).</li>
        </ul>
      `,
      mindsetHtml: `
        <p><b>Mở rộng &amp; Tổng quát hóa:</b> Trong thực tế kiểm nghiệm độ tinh khiết dược chất (<code>P<sub>X</sub>%</code>) khi đã cân trước cả khối lượng mẫu thô <code>m<sub>mẫu</sub></code>, công thức <code>qNMR</code> tổng quát là <code>P<sub>X</sub>% = (m<sub>tính theo qNMR</sub> ÷ m<sub>mẫu cân thực tế</sub>) × P<sub>std</sub>%</code> — cho phép phát hiện ngay lượng tạp chất trơ hoặc dung môi tồn dư không hiện trên phổ UV!</p>
      `,

      exam2: {
        title: "Quy Đổi Hằng Số Ghép Spin J (Hz) Sang Độ Rộng Cụm Vạch Quartet Δδ (ppm) Theo Tần Số Từ Trường",
        exam: "International Mendeleev Olympiad (IMChO) & VChO Ngày 2",
        twistSummary: "Phân biệt bất biến nội tại J (Hz) không phụ thuộc từ trường với khoảng rộng biểu kiến Δδ (ppm) co giãn tỉ lệ nghịch với tần số máy phổ f₀ = 400 MHz trên cụm 4 vạch có 3 khoảng kề nhau.",
        answerUnit: "ppm",
        answerTolerance: {"value": 0.054, "relTol": 0.01, "absTol": 0.001},
        answerPlaceholder: "Nhập khoảng cách Δδ giữa hai vạch ngoài cùng theo ppm (VD: 0.054)...",
        acceptedAnswers: ["0.054"],
        statementHtml: `
          <p>Trên máy quang phổ cộng hưởng từ hạt nhân <code>¹H-NMR</code> hoạt động ở tần số Larmor cơ sở <code>f₀ = 400 MHz</code> (<code>400 × 10⁶ Hz</code>), tín hiệu của nhóm metylen <code>–O–CH₂–</code> trong phân tử etyl axetat (<code>CH₃COOCH₂CH₃</code>) bị tách vạch spin–spin bậc nhất bởi <code>3</code> proton tương đương của nhóm <code>–CH₃</code> kề bên thành một cụm <code>4</code> vạch đối xứng (<i>quartet</i>, tỉ lệ cường độ tam giác Pascal <code>1 : 3 : 3 : 1</code>) có tâm tại độ dịch chuyển hóa học <code>δ₀ = 4.120 ppm</code>. Khoảng cách tần số giữa hai vạch kề nhau bất kỳ trong cụm <i>quartet</i> bằng hằng số ghép spin <code>³J = 7.2 Hz</code>.</p>
          <p>Tính khoảng cách độ dịch chuyển hóa học <code>Δδ</code> giữa hai vạch ngoài cùng (vạch thứ nhất và vạch thứ tư) của cụm <i>quartet</i> này trên thang đo <code>ppm</code>.</p>
        `,
        hints: [
          "Cẩn thận bẫy 'trồng cây – khoảng cách'! Một cụm <i>quartet</i> có <code>4</code> vạch thẳng đứng cách đều nhau (Vạch 1 – Vạch 2 – Vạch 3 – Vạch 4) thì giữa vạch số 1 và vạch số 4 có đúng <b><code>4 − 1 = 3</code> khoảng cách kề nhau</b> (chứ không phải 4 khoảng!): <code>Δν₁₄ = 3 × J</code>!",
          "Hiểu đúng định nghĩa đơn vị <code>ppm</code> (<i>parts per million</i> = phần triệu tần số máy): trên máy <code>f₀ = 400 MHz = 400 × 10⁶ Hz</code>, mỗi <code>1.000 ppm</code> tương ứng với đúng <code>400 Hz</code>!",
          "Tính tổng khoảng tần số <code>Δν₁₄ = 3 × 7.2 = 21.6 Hz</code> rồi chia cho <code>400 Hz/ppm</code> để thu được <code>Δδ (ppm)</code>!"
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao trên mọi phổ đồ <code>¹H-NMR</code> quốc tế, vị trí tâm cụm vạch luôn báo cáo theo đơn vị không thứ nguyên <b><code>δ (ppm)</code></b>, còn hằng số tách vạch ghép spin <b><code>J</code></b> lại bắt buộc báo cáo theo đơn vị tần số tuyệt đối <b><code>Hz</code></b>? Bởi vì độ dịch chuyển hóa học bắt nguồn từ dòng điện cảm ứng che chắn của đám mây electron tỷ lệ thuận với từ trường ngoài <code>B₀</code> (nên chia <code>Δν ÷ f₀ × 10⁶</code> ra <code>ppm</code> giúp <code>δ₀ = 4.120 ppm</code> trở thành hằng số giống hệt nhau trên cả máy <code>100 MHz</code> lẫn máy <code>800 MHz</code>!). Trái lại, tương tác ghép spin–spin gián tiếp qua liên kết cộng hóa trị (<i>Fermi contact coupling</i>) là tương tác từ nội phân tử giữa các hạt nhân với nhau, nên khoảng tách <code>³J = 7.2 Hz</code> là <b>bất biến vật lý tuyệt đối theo Hz</b> không hề thay đổi theo nam châm máy đo! Hệ quả là khi chiếu cụm <i>quartet</i> rộng <code>3J = 21.6 Hz</code> lên trục <code>δ (ppm)</code> của máy <code>400 MHz</code> (<code>1 ppm = 400 Hz</code>), bề rộng biểu kiến trên thang <code>ppm</code> bằng <code>21.6 ÷ 400 = 0.054 ppm</code> (và nếu nâng lên máy siêu dẫn <code>800 MHz</code>, bề rộng <code>Δδ</code> co gọn lại một nửa còn <code>0.027 ppm</code>, giúp tách rời hoàn toàn các cụm vạch từng bị chồng chập ở máy từ trường thấp!). Hai bẫy kinh điển nhất là nhân nhầm <code>4 × J</code> thay vì <code>(4 − 1) × J = 3J</code> và quên thừa số <code>10⁶</code> khi đổi <code>MHz ↔ ppm</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Đếm chính xác số khoảng ghép spin giữa hai vạch biên của cụm quartet):</b> Áp dụng quy tắc <code>n + 1 = 4</code> vạch tương ứng với <code>(4 − 1) = 3</code> khoảng cách đều <code>J</code>, suy ra tổng độ rộng tần số <code>Δν₁₄ = 3 · J = 21.6 Hz</code>.</li>
            <li><b>Mở khóa 2 (Thiết lập hệ thức quy đổi chuẩn giữa độ lệch tần số Δν (Hz) và độ lệch hóa học Δδ (ppm)):</b> Từ định nghĩa IUPAC <code>δ (ppm) = [(ν − ν<sub>TMS</sub>) ÷ f₀] × 10⁶</code>, rút ra <code>Δδ (ppm) = Δν (Hz) ÷ f₀ (MHz)</code>.</li>
            <li><b>Mở khóa 3 (Kiểm chứng độc lập bằng cách dựng tọa độ δ của cả 4 vạch quanh tâm 4.120 ppm):</b> Tính cụ thể <code>δ₁, δ₂, δ₃, δ₄</code> ứng với 4 trạng thái spin tổng <code>M<sub>I</sub> ∈ {−3/2, −1/2, +1/2, +3/2}</code> của nhóm <code>–CH₃</code> rồi lấy <code>δ₄ − δ₁</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Đồng bộ hóa tần số Larmor chuẩn SI &amp; Cấu trúc bội của cụm quartet):</b> Xét cụm tín hiệu cộng hưởng của nhóm <code>–O–CH₂–</code> trong etyl axetat trên máy phổ <code>¹H-NMR</code>:</p>
          <ul>
            <li><b>Tần số hoạt động danh định của phổ kế:</b> <code>f₀ = 400 MHz = 400 × 10⁶ Hz</code>.</li>
            <li><b>Độ bội và hằng số ghép spin bậc ba:</b> Do ghép với <code>n = 3</code> proton tương đương của nhóm <code>–CH₃</code> lân cận (mỗi hạt nhân <code>¹H</code> có spin <code>I = 1/2</code>), tín hiệu tách thành <code>n + 1 = 4</code> vạch cách đều nhau (cụm <i>quartet</i> cường độ <code>1 : 3 : 3 : 1</code>) có tâm tại <code>δ₀ = 4.120 ppm</code> và khoảng cách giữa hai vạch liền kề là <code>J = 7.2 Hz = 7.2 s⁻¹</code>.</li>
            <li><b>Số khoảng cách giữa hai vạch ngoài cùng:</b> Xếp 4 vạch theo thứ tự tần số tăng dần <code>ν₁ &lt; ν₂ &lt; ν₃ &lt; ν₄</code>, giữa vạch biên thứ nhất (<code>ν₁</code>) và vạch biên thứ tư (<code>ν₄</code>) có đúng <code>4 − 1 = 3</code> khoảng liền kề: <code>(ν₂ − ν₁) + (ν₃ − ν₂) + (ν₄ − ν₃)</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Khoảng cách tần số tổng cộng giữa vạch số 1 và vạch số 4 gồm đúng <code>3</code> khoảng hằng số ghép <code>J</code> trên máy phổ có <code>f₀ = 400 × 10⁶ Hz</code>.</p>

          <p><b>Bước 2 (Áp dụng định nghĩa thang đo độ dịch chuyển hóa học IUPAC δ (ppm) &amp; Lập hệ thức chữ):</b> Theo định nghĩa chuẩn IUPAC, độ dịch chuyển hóa học <code>δ</code> (tính theo phần triệu, <code>ppm</code>) của một vạch có tần số <code>ν (Hz)</code> so với chất chuẩn <code>TMS</code> (<code>ν<sub>TMS</sub></code>) trên máy tần số <code>f₀ (Hz)</code> là <code>δ = [(ν − ν<sub>TMS</sub>) ÷ f₀] × 10⁶</code>. Lấy hiệu số độ dịch chuyển hóa học giữa vạch ngoài cùng thứ tư và vạch ngoài cùng thứ nhất, số hạng <code>ν<sub>TMS</sub></code> tự triệt tiêu:</p>
          <div class="math-block"><code>Δδ = δ₄ − δ₁</code> = <span class="m-frac"><span class="num">ν₄ − ν₁</span><span class="den">f₀ (Hz)</span></span> × 10⁶ = <span class="m-frac"><span class="num">3 · J (Hz)</span><span class="den">f₀ (MHz) × 10⁶ Hz/MHz</span></span> × 10⁶ = <span class="m-frac"><span class="num">3 · J (Hz)</span><span class="den">f₀ (MHz)</span></span></div>
          <ul>
            <li>Tử số <code>Δν₁₄ = ν₄ − ν₁ = 3 · J</code> là bề rộng toàn cụm <i>quartet</i> theo đơn vị <code>Hz</code>.</li>
            <li>Nhờ <code>1 MHz = 10⁶ Hz</code> khớp khít với nhân tử <code>10⁶</code> của đơn vị phần triệu (<code>ppm</code>), tỉ số <code>Hz ÷ MHz</code> cho trực tiếp giá trị theo đơn vị <code>ppm</code> (tức trên máy <code>400 MHz</code>, cứ <code>1.000 ppm</code> ứng với đúng <code>400 Hz</code>!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Công thức quy đổi chính xác cho bề rộng hai vạch biên của cụm <i>quartet</i> là <code>Δδ (ppm) = (3 · J) ÷ f₀(MHz)</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số kèm đơn vị):</b> Tính khoảng cách tần số <code>Δν₁₄</code> theo <code>Hz</code> rồi chia cho hệ số quy đổi <code>400 Hz/ppm</code>:</p>
          <div class="math-block"><code>Δν₁₄ = 3 · J</code> = 3 × 7.2 Hz = 21.6 Hz</div>
          <div class="math-block"><code>Δδ</code> = <span class="m-frac"><span class="num">21.6 Hz</span><span class="den">400 × 10⁶ Hz</span></span> × 10⁶ ppm = <span class="m-frac"><span class="num">21.6</span><span class="den">400</span></span> ppm = <b>0.054 ppm</b></div>
          <p>✅ <b>Chốt Bước 3:</b> Khoảng cách độ dịch chuyển hóa học giữa hai vạch ngoài cùng của cụm <i>quartet</i> là <code>Δδ = 0.054 ppm</code>.</p>

          <p><b>Bước 4 (Thử lại bằng bảng tọa độ 4 đỉnh thực tế trên phổ đồ &amp; Kiểm tra giới hạn vật lý):</b></p>
          <ul>
            <li><b>Phục hồi tọa độ chính xác cả 4 vạch quanh tâm <code>δ₀ = 4.120 ppm</code>:</b> Một khoảng kề nhau có độ rộng <code>δ<sub>J</sub> = 7.2 ÷ 400 = 0.018 ppm</code>. Vì cụm 4 vạch đối xứng qua tâm <code>4.120 ppm</code> tại các vị trí <code>δ₀ − 1.5δ<sub>J</sub></code>, <code>δ₀ − 0.5δ<sub>J</sub></code>, <code>δ₀ + 0.5δ<sub>J</sub></code>, <code>δ₀ + 1.5δ<sub>J</sub></code>, bốn đỉnh xuất hiện lần lượt tại: <code>δ₁ = 4.093 ppm</code>, <code>δ₂ = 4.111 ppm</code>, <code>δ₃ = 4.129 ppm</code> và <code>δ₄ = 4.147 ppm</code>. Kiểm tra lại: trung bình cộng <code>(4.093 + 4.111 + 4.129 + 4.147) ÷ 4 = 4.120 ppm</code> ✓; hiệu số hai vạch biên <code>4.147 − 4.093 = 0.054 ppm</code> ✓!</li>
            <li><b>Kiểm tra điều kiện xấp xỉ phổ bậc nhất (<i>First-Order Condition</i>):</b> Nhóm <code>–CH₃</code> của etyl axetat cộng hưởng ở <code>δ(CH₃) ≈ 1.26 ppm</code> ⇒ hiệu tần số giữa hai nhóm ghép cặp với nhau là <code>Δν₀ = (4.12 − 1.26) × 400 = 1144 Hz</code>, thỏa mãn <code>Δν₀ ÷ J = 1144 ÷ 7.2 ≈ 159 ≫ 10</code>, chứng minh cụm <i>quartet</i> tuân theo tách vạch bậc nhất lý tưởng <code>1 : 3 : 3 : 1</code> mà không bị méo hiệu ứng mái nhà (<i>roofing effect</i>)!</li>
          </ul>
          <p>Vậy khoảng cách <code>Δδ</code> giữa hai vạch ngoài cùng của cụm <i>quartet</i> là <b><code>0.054 ppm</code></b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Biểu diễn dịch chuyển từng vạch theo số lượng tử từ spin tổng M<sub>I</sub> của 3 proton hàng xóm –CH₃):</b> Ba proton của nhóm <code>–CH₃</code> có tổng hình chiếu spin dọc từ trường nhận 4 giá trị rời rạc <code>M<sub>I</sub> ∈ {−3/2, −1/2, +1/2, +3/2}</code> (ứng với tổ hợp <code>βββ</code> có 1 cách; <code>αββ, βαβ, ββα</code> có 3 cách; <code>ααβ, αβα, βαα</code> có 3 cách; <code>ααα</code> có 1 cách → giải thích từ gốc tỉ lệ <code>1 : 3 : 3 : 1</code>!). Độ dịch tần số của mỗi vạch là <code>ν(M<sub>I</sub>) = ν₀ + J · M<sub>I</sub></code>, hay đổi ngay một khoảng <code>δ<sub>J</sub> = J ÷ f₀(MHz) = 7.2 ÷ 400 = 0.018 ppm</code> để viết phương trình tọa độ <code>δ(M<sub>I</sub>) = δ₀ + δ<sub>J</sub> · M<sub>I</sub></code>.</p>

          <p><b>Bước 2 (Tính hiệu trực tiếp giữa hai trạng thái cực trị song song ααα (M<sub>I</sub> = +3/2) và βββ (M<sub>I</sub> = −3/2)):</b></p>
          <div class="math-block"><code>Δδ = δ(+3/2) − δ(−3/2)</code> = [4.120 + <span class="m-frac"><span class="num">3</span><span class="den">2</span></span>(0.018)] − [4.120 − <span class="m-frac"><span class="num">3</span><span class="den">2</span></span>(0.018)] = 4.147 − 4.093 = <b>0.054 ppm</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Hai cách đều dẫn tới kết quả chính xác <code>0.054 ppm</code>. Trong các đề thi thực chiến IMChO và VChO Ngày 2, đề bài thường in bảng danh sách đỉnh máy xuất ra (ví dụ: <i>"4.15, 4.13, 4.11, 4.09 (2H, q)"</i>) và bắt học sinh làm bài toán ngược tìm <code>δ₀</code> và hằng số ghép <code>J (Hz)</code> để phân biệt liên kết <i>cis/trans</i> hay cấu dạng ghế axial/equatorial: nắm vững biểu diễn tọa độ spin <code>δ(M<sub>I</sub>) = δ₀ + (J/f₀)M<sub>I</sub></code> của <b>Cách 2</b> giúp bạn lấy hiệu hai vạch biên chia <code>3</code> rồi nhân <code>f₀</code> (giảm sai số làm tròn của máy in đi 3 lần so với trừ hai vạch sát nhau!). </p>
        `,
        finalAnswerHtml: "Khoảng cách độ dịch chuyển hóa học giữa hai vạch ngoài cùng của cụm <i>quartet</i> là <code>Δδ = 0.054 ppm</code> (ứng với <code>3J = 21.6 Hz</code> trên máy <code>400 MHz</code>).",
        answerCalcHtml: "<code>4 vạch quartet ⇒ 3 khoảng J ⇒ Δν₁₄ = 3 × 7.2 = 21.6 Hz</code>; trên máy <code>f₀ = 400 MHz</code> (<code>1 ppm = 400 Hz</code>): <code>Δδ = 21.6 ÷ 400 = 0.054 ppm</code>.",
        answerVerifyHtml: "Dựng 4 vạch quanh tâm <code>4.120 ppm</code> với bước nhảy <code>7.2 ÷ 400 = 0.018 ppm</code>: <code>4.093, 4.111, 4.129, 4.147 ppm ⇒ δ₄ − δ₁ = 4.147 − 4.093 = 0.054 ppm</code> và trung bình cộng đúng bằng <code>4.120 ppm</code>.",
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Các bẫy phổ học cực kỳ phổ biến ở Bài 2 (Tách vạch &amp; Quy đổi Hz ↔ ppm)</div>
          <ul>
            <li><b>Bẫy 1 (Nhân 4 × J thay vì 3 × J cho cụm 4 vạch quartet, hoặc chỉ lấy 1 × J):</b> Nhầm "4 vạch" thành "4 khoảng" nên tính <code>4 × 7.2 ÷ 400 = 0.072 ppm</code>, hoặc đọc sót chữ "hai vạch ngoài cùng" nên lấy <code>1 × 7.2 ÷ 400 = 0.018 ppm</code>! Hãy luôn nhớ: cụm <code>m</code> vạch cách đều luôn có bề rộng biên là <code>(m − 1) · J</code>!</li>
            <li><b>Bẫy 2 (Dùng nhầm giá trị tâm δ₀ = 4.120 ppm nhân hoặc chia vào công thức tính Δδ):</b> Giá trị tâm <code>δ₀ = 4.120 ppm</code> chỉ quyết định cụm vạch nằm ở đâu trên trục ngang, hoàn toàn triệt tiêu khi tính khoảng rộng <code>Δδ = δ₄ − δ₁</code>!</li>
            <li><b>Bẫy 3 (Nhân 400 thay vì chia 400 hoặc nhầm 1 MHz = 10³ Hz):</b> Bấm <code>21.6 × 400 = 8640</code> hoặc lệch lũy thừa <code>10³</code> ra <code>54 ppm</code> (vượt quá cả toàn bộ thang đo <code>0 – 12 ppm</code> của phổ <code>¹H-NMR</code> thông thường!).</li>
          </ul>
        `
      },

      exam3: {
        title: "Xác Định Thành Phần Cân Bằng Tautome Hóa Keto–Enol Của Axetylaxeton Từ Phổ ¹H-NMR",
        exam: "IChO Official Competition & VChO Ngày 2",
        twistSummary: "Tận dụng thang thời gian chậm của NMR để ghi nhận đồng thời cả hai dạng đồng phân động Keto (–CH₂–, 2H) và Enol chelat liên kết hiđro nội phân tử (=CH–, 1H) mà không cần tách hóa học!",
        answerUnit: "%",
        answerTolerance: {"value": 85.0, "relTol": 0.005, "absTol": 0.2},
        answerPlaceholder: "Nhập phần trăm số mol dạng Enol lúc cân bằng (VD: 85.0)...",
        acceptedAnswers: ["85", "85.0"],
        statementHtml: `
          <p>Phổ cộng hưởng từ <code>¹H-NMR</code> của axetylaxeton (<code>pentan-2,4-đion</code>, <code>C₅H₈O₂</code>) ghi trong dung môi ít phân cực <code>CDCl₃</code> ở <code>298 K</code> cho thấy sự đồng tồn tại ở trạng thái cân bằng nhiệt động của hai dạng đồng phân tautome: dạng <b>Keto</b> <code>CH₃–CO–CH₂–CO–CH₃</code> (nhóm metylen hoạt động <code>–CH₂–</code> ở giữa gồm <code>2H</code> cho vạch đơn <i>singlet</i> tại <code>δ = 3.60 ppm</code>) và dạng <b>Enol</b> tạo vòng chelat 6 cạnh bền nhờ liên kết hiđro nội phân tử <code>CH₃–C(OH)=CH–CO–CH₃</code> (proton vinylic <code>=CH–</code> gồm <code>1H</code> cho vạch đơn <i>singlet</i> tại <code>δ = 5.50 ppm</code>). Kết quả lấy tích phân hai đỉnh đặc trưng này trên cùng một phổ đồ thu được <code>I(5.50 ppm) = 17.0</code> đơn vị diện tích và <code>I(3.60 ppm) = 6.0</code> đơn vị diện tích.</p>
          <p>Tính phần trăm số mol của dạng <b>Enol</b> tại trạng thái cân bằng trong dung dịch <code>CDCl₃</code> ở <code>298 K</code> (theo đơn vị <code>%</code>).</p>
        `,
        hints: [
          "Vì sao ta không thể chuẩn độ bằng nước brom để đo cân bằng Keto–Enol chính xác? Vì vừa nhỏ <code>Br₂</code> ăn bớt Enol thì Keto lập tức chuyển sang Enol theo nguyên lý Le Chatelier! Trong khi đó phép đo <code>¹H-NMR</code> không xâm lấn nên chụp ảnh tức thời tỉ lệ thực lúc cân bằng!",
          "Chuẩn hóa diện tích tích phân về số proton của từng đỉnh: vạch Enol ở <code>5.50 ppm (=CH–)</code> do <b><code>1H</code></b> tạo ra nên đại lượng tỉ lệ với số mol Enol là <code>17.0 ÷ 1 = 17.0</code>; còn vạch Keto ở <code>3.60 ppm (–CH₂–)</code> do <b><code>2H</code></b> tạo ra nên đại lượng tỉ lệ với số mol Keto chỉ bằng <code>6.0 ÷ 2 = 3.0</code>!",
          "Tính phần trăm số mol dạng Enol: <code>%Enol = [17.0 ÷ (17.0 + 3.0)] × 100%</code>."
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Ở các monoxeton thông thường như axeton <code>CH₃COCH₃</code>, dạng Keto chiếm hơn <code>99.999%</code> vì liên kết đôi <code>C=O</code> cộng với <code>C–H</code> bền hơn nhiều so với <code>C=C</code> cộng <code>O–H</code>. Thế nhưng ở <code>β</code>-đixeton như <i>axetylaxeton</i> (<code>pentan-2,4-đion</code>) hòa tan trong dung môi không tạo liên kết hiđro cạnh tranh như <code>CDCl₃</code>, cân bằng lại đảo chiều ngoạn mục nghiêng hẳn sang dạng <b><i>cis</i>-Enol</b> nhờ <b>hai động lực cộng hưởng đồng thời</b>: (1) hình thành hệ liên hợp <code>π</code> phẳng kéo dài <code>HO–C=CH–C=O</code> và (2) khép vòng chelat 6 cạnh phẳng không sức căng qua liên kết hiđro nội phân tử cực mạnh <code>O–H···O=C</code> (đẩy proton <code>–OH</code> enol dịch chuyển xuống tận vùng trường cực thấp <code>δ ≈ 15.4 ppm</code>!). Đặc biệt hơn, tốc độ trao đổi proton chuyển hóa <code>Keto ⇌ Enol</code> (<code>~0.1–1 s⁻¹</code>) đủ nhanh để bạn không thể chưng cất tách riêng hai lọ ở nhiệt độ phòng, nhưng lại <b>chậm hơn rất nhiều so với thang thời gian cộng hưởng từ</b> (<code>Δν ≈ 760 Hz</code>), giúp phổ <code>¹H-NMR</code> "đóng băng" và hiện rõ hai bộ tín hiệu sắc nét cạnh nhau như hai hợp chất độc lập! Sai lầm duy nhất cần cảnh giác tuyệt đối là quên chia đôi diện tích vạch <code>–CH₂– (2H)</code> của dạng Keto (lấy nhầm <code>17 ÷ (17 + 6) = 73.9%</code>)!</p>
          <ol>
            <li><b>Mở khóa 1 (Gán đúng số hạt nhân ¹H tương đương trên mỗi phân tử cho hai vạch chỉ thị):</b> Mỗi phân tử Enol đóng góp đúng <code>N<sub>Enol</sub> = 1</code> proton vào đỉnh vinylic <code>=CH– (5.50 ppm)</code>; mỗi phân tử Keto đóng góp đúng <code>N<sub>Keto</sub> = 2</code> proton vào đỉnh metylen <code>–CH₂– (3.60 ppm)</code>.</li>
            <li><b>Mở khóa 2 (Chuẩn hóa diện tích về đại lượng tỉ lệ trực tiếp với nồng độ mol cân bằng [Enol] và [Keto]):</b> Chia diện tích mỗi đỉnh cho số proton của đỉnh đó: <code>[Enol] ∝ I(5.50) ÷ 1 = 17.0</code> và <code>[Keto] ∝ I(3.60) ÷ 2 = 3.0</code>.</li>
            <li><b>Mở khóa 3 (Tính phần trăm mol %Enol, hằng số cân bằng K<sub>enol</sub> và năng lượng tự do chuẩn Δ<sub>r</sub>G°):</b> Lấy <code>17.0 ÷ (17.0 + 3.0) × 100%</code> và kiểm chứng tính hợp lý nhiệt động học của vòng chelat nội phân tử ở <code>298 K</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Viết phương trình cân bằng tautome hóa &amp; Xác định hệ số proton của từng tín hiệu):</b> Trong ống đo <code>CDCl₃</code> ở nhiệt độ không đổi <code>T = 298 K</code>, axetylaxeton thiết lập cân bằng đồng phân hóa động tỉ lệ phân tử <code>1 : 1</code>:</p>
          <ul>
            <li><b>Phương trình cân bằng tautome:</b> <code>CH₃–CO–CH₂–CO–CH₃ (Keto) ⇌ CH₃–C(OH)=CH–CO–CH₃ (Enol vòng liên kết H nội phân tử)</code>.</li>
            <li><b>Đỉnh đại diện cho dạng Enol tại <code>δ = 5.50 ppm</code>:</b> Thuộc về nhóm methin vinylic <code>=CH–</code> chứa <code>N<sub>Enol</sub> = 1</code> proton trên mỗi phân tử Enol, có diện tích tích phân <code>I<sub>Enol</sub> = I(5.50 ppm) = 17.0</code>.</li>
            <li><b>Đỉnh đại diện cho dạng Keto tại <code>δ = 3.60 ppm</code>:</b> Thuộc về nhóm metylen <code>–CH₂–</code> kẹp giữa hai nhóm cacbonyl chứa <code>N<sub>Keto</sub> = 2</code> proton tương đương trên mỗi phân tử Keto, có diện tích tích phân <code>I<sub>Keto</sub> = I(3.60 ppm) = 6.0</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Trên cùng một phổ đồ, tín hiệu <code>5.50 ppm</code> có trọng số <code>N<sub>Enol</sub> = 1H/phân tử</code> (<code>I = 17.0</code>) và tín hiệu <code>3.60 ppm</code> có trọng số <code>N<sub>Keto</sub> = 2H/phân tử</code> (<code>I = 6.0</code>).</p>

          <p><b>Bước 2 (Thiết lập hệ thức liên hệ giữa diện tích tích phân ¹H-NMR và nồng độ mol cân bằng):</b> Vì cả hai dạng đồng phân cùng hòa tan đồng thể trong một ống mẫu nên diện tích tích phân của mỗi vạch tỉ lệ thuận với tích của nồng độ mol dạng đồng phân nhân số proton tương đương tạo ra vạch đó (<code>I<sub>k</sub> = c<sub>máy</sub> · N<sub>k</sub> · [Dạng k]</code>, với <code>c<sub>máy</sub></code> là hằng số khuếch đại chung của cùng một lần quét phổ):</p>
          <div class="math-block"><code>[Enol]</code> = <span class="m-frac"><span class="num">1</span><span class="den">c<sub>máy</sub></span></span> · <span class="m-frac"><span class="num">I(5.50 ppm)</span><span class="den">N<sub>Enol</sub></span></span>; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <code>[Keto]</code> = <span class="m-frac"><span class="num">1</span><span class="den">c<sub>máy</sub></span></span> · <span class="m-frac"><span class="num">I(3.60 ppm)</span><span class="den">N<sub>Keto</sub></span></span></div>
          <p>Thay vào định nghĩa phần trăm số mol (cũng bằng phần trăm nồng độ mol trong cùng thể tích <code>V</code>) của dạng Enol tại trạng thái cân bằng, hằng số máy <code>1 ÷ c<sub>máy</sub></code> tự giản ước hoàn toàn:</p>
          <div class="math-block"><code>%Enol</code> = <span class="m-frac"><span class="num">[Enol]</span><span class="den">[Enol] + [Keto]</span></span> × 100% = <span class="m-frac"><span class="num">I(5.50) ÷ 1</span><span class="den">[I(5.50) ÷ 1] + [I(3.60) ÷ 2]</span></span> × 100%</div>
          <p>✅ <b>Chốt Bước 2:</b> Hệ thức chuẩn hóa chính xác là <code>%Enol = [I(5.50)/1] ÷ [I(5.50)/1 + I(3.60)/2] × 100%</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước &amp; Thay số):</b> Tính diện tích chuẩn hóa trên <code>1</code> proton (đại diện cho số phần mol tương đối) của từng dạng tautome:</p>
          <div class="math-block"><code>i<sub>Enol</sub></code> = <span class="m-frac"><span class="num">17.0</span><span class="den">1</span></span> = 17.0 &nbsp; (phần mol); &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <code>i<sub>Keto</sub></code> = <span class="m-frac"><span class="num">6.0</span><span class="den">2</span></span> = 3.0 &nbsp; (phần mol)</div>
          <p>Tổng số phần mol của cả hai dạng đồng phân trong dung dịch bằng <code>17.0 + 3.0 = 20.0</code>. Phần trăm số mol của dạng Enol tại cân bằng là:</p>
          <div class="math-block"><code>%Enol</code> = <span class="m-frac"><span class="num">17.0</span><span class="den">17.0 + 3.0</span></span> × 100% = <span class="m-frac"><span class="num">17.0</span><span class="den">20.0</span></span> × 100% = 0.850 × 100% = <b>85.0%</b></div>
          <p>✅ <b>Chốt Bước 3:</b> Tại trạng thái cân bằng trong <code>CDCl₃</code> ở <code>298 K</code>, dạng <b>Enol</b> chiếm <code>85.0%</code> số mol (dạng Keto chỉ chiếm <code>15.0%</code>).</p>

          <p><b>Bước 4 (Thử lại toàn diện trên cả 4 cụm đỉnh của phổ đồ &amp; Đối chiếu nhiệt động học):</b></p>
          <ul>
            <li><b>Dự đoán và kiểm chứng toàn bộ phổ đồ <code>¹H-NMR</code> của hỗn hợp <code>85% Enol : 15% Keto</code>:</b> Với <code>17</code> phần mol Enol và <code>3</code> phần mol Keto, trên cùng thang tích phân đó: đỉnh <code>–OH</code> chelat của Enol (<code>1H</code> tại <code>δ ≈ 15.4 ppm</code>) sẽ có tích phân đúng bằng <code>17.0</code>; đỉnh <code>=CH– (1H, 5.50 ppm)</code> bằng <code>17.0</code>; đỉnh <code>–CH₂– (2H, 3.60 ppm)</code> của Keto bằng <code>2 × 3.0 = 6.0</code>; hai nhóm <code>–CH₃</code> của Enol (tương đương nhau do proton nhảy cực nhanh giữa hai oxy, <code>6H</code> tại <code>δ ≈ 2.05 ppm</code>) có tích phân <code>6 × 17.0 = 102.0</code>; và hai nhóm <code>–CH₃</code> của Keto (<code>6H</code> tại <code>δ ≈ 2.24 ppm</code>) có tích phân <code>6 × 3.0 = 18.0</code>. Tổng tích phân toàn phổ = <code>17 + 17 + 102 + 6 + 18 = 160.0</code> đơn vị, chia cho <code>20.0</code> phần mol bằng đúng <code>8.0 H/phân tử</code> (khớp 100% công thức <code>C₅H₈O₂</code>!).</li>
            <li><b>Kiểm chứng nhiệt động học dung môi:</b> Hằng số cân bằng <code>K<sub>enol</sub> = 85.0 ÷ 15.0 = 17/3 ≈ 5.67</code> ứng với <code>Δ<sub>r</sub>G° = −RT ln(5.67) = −4.30 kJ/mol</code> ở <code>298 K</code> — hoàn toàn phù hợp với hiệu ứng bền hóa liên hợp + liên kết hiđro nội phân tử trong <code>CDCl₃</code>!</li>
          </ul>
          <p>Vậy phần trăm số mol dạng <b>Enol</b> tại trạng thái cân bằng là <b><code>85.0%</code></b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Tính trực tiếp hằng số cân bằng tautome hóa K<sub>enol</sub> = [Enol] ÷ [Keto] trước khi quy ra phần mol):</b> Đối với cân bằng đồng phân hóa <code>Keto ⇌ Enol</code> có tỉ lượng <code>1 : 1</code>, hằng số cân bằng nhiệt động không thứ nguyên được xác định trực tiếp từ tỉ số hai tích phân đã chia số proton:</p>
          <div class="math-block"><code>K<sub>enol</sub></code> = <span class="m-frac"><span class="num">[Enol]</span><span class="den">[Keto]</span></span> = <span class="m-frac"><span class="num">I(5.50) ÷ 1</span><span class="den">I(3.60) ÷ 2</span></span> = <span class="m-frac"><span class="num">2 · I(5.50)</span><span class="den">I(3.60)</span></span> = <span class="m-frac"><span class="num">2 × 17.0</span><span class="den">6.0</span></span> = <span class="m-frac"><span class="num">34.0</span><span class="den">6.0</span></span> = <span class="m-frac"><span class="num">17</span><span class="den">3</span></span> ≈ 5.667</div>

          <p><b>Bước 2 (Chuyển từ hằng số cân bằng K<sub>enol</sub> sang phần trăm đồng phân Enol và Δ<sub>r</sub>G°):</b> Với mọi cân bằng <code>A ⇌ B</code>, phần mol của sản phẩm <code>B</code> luôn bằng <code>K ÷ (1 + K)</code>:</p>
          <div class="math-block"><code>%Enol</code> = <span class="m-frac"><span class="num">K<sub>enol</sub></span><span class="den">1 + K<sub>enol</sub></span></span> × 100% = <span class="m-frac"><span class="num">17 ÷ 3</span><span class="den">1 + (17 ÷ 3)</span></span> × 100% = <span class="m-frac"><span class="num">17</span><span class="den">20</span></span> × 100% = <b>85.0%</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Hai cách đều dẫn tới phân số tối giản <code>17/20 = 85.0%</code>. Trong các đề thi IChO tích hợp Hóa lý – Hóa hữu cơ (ví dụ đo phổ <code>¹H-NMR</code> của <code>pentan-2,4-đion</code> ở hai nhiệt độ <code>298 K</code> và <code>338 K</code> rồi bắt tính biến thiên enthalpy <code>Δ<sub>r</sub>H°</code> và entropy <code>Δ<sub>r</sub>S°</code> của quá trình enol hóa qua phương trình Van 't Hoff <code>ln(K₂/K₁) = −(Δ<sub>r</sub>H°/R)(1/T₂ − 1/T₁)</code>!), tính trực tiếp <code>K<sub>enol</sub> = 2·I<sub>enol</sub> / I<sub>keto</sub></code> theo <b>Cách 2</b> là con đường chuẩn mực và trực diện nhất!</p>
        `,
        finalAnswerHtml: "Tại trạng thái cân bằng trong <code>CDCl₃</code> ở <code>298 K</code>, dạng <b>Enol</b> chiếm <code>85.0%</code> số mol (hằng số cân bằng <code>K<sub>enol</sub> = 17/3 ≈ 5.67</code>).",
        answerCalcHtml: "<code>i<sub>Enol</sub> = I(5.50) ÷ 1 = 17.0</code>; <code>i<sub>Keto</sub> = I(3.60) ÷ 2 = 3.0 ⇒ %Enol = 17.0 ÷ (17.0 + 3.0) × 100% = (17 ÷ 20) × 100% = 85.0%</code>.",
        answerVerifyHtml: "Kiểm chứng bảo toàn toàn bộ <code>8H</code> của <code>C₅H₈O₂</code>: <code>85% Enol (1H OH + 1H =CH– + 6H CH₃) + 15% Keto (2H –CH₂– + 6H CH₃)</code> cho tỉ số hai vạch chỉ thị <code>(0.85 × 1) : (0.15 × 2) = 0.85 : 0.30 = 17.0 : 6.0</code> khớp tuyệt đối đề bài.",
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Các bẫy phổ học &amp; Cấu trúc thường gặp ở Bài 3 (Tautome Keto–Enol trên ¹H-NMR)</div>
          <ul>
            <li><b>Bẫy 1 (Quên chia 2 cho diện tích đỉnh –CH₂– gồm 2 proton của dạng Keto):</b> Lấy trực tiếp hai con số tích phân thô <code>17.0 ÷ (17.0 + 6.0) × 100% = 73.9%</code>! Đây là lỗi mất điểm phổ biến số 1 trong các đề thi IChO và UKChO về cân bằng đồng phân!</li>
            <li><b>Bẫy 2 (Đếm nhầm dạng Enol có 2 proton ở vị trí giữa hoặc cộng luôn cả proton –OH vào đỉnh 5.50 ppm):</b> Khi chuyển từ <code>–CH₂–CO–</code> sang <code>=CH–C(OH)–</code>, một trong hai proton ở <code>C3</code> đã nhảy sang nguyên tử oxy tạo nhóm <code>–OH</code> chelat (cộng hưởng riêng ở tít vùng trường thấp <code>δ ≈ 15.4 ppm</code>!), nên tại cacbon <code>C3</code> của Enol chỉ còn đúng <b><code>1H</code></b> vinylic ở <code>5.50 ppm</code>!</li>
            <li><b>Bẫy 3 (Ngộ nhận mọi dung môi đều cho 85% Enol như CDCl₃):</b> Nếu đổi dung môi từ <code>CDCl₃</code> sang nước nặng <code>D₂O</code> phân cực tạo liên kết hiđro mạnh với cả hai nhóm <code>C=O</code> của dạng Keto (đồng thời trao đổi mất tín hiệu <code>–OH</code> và làm biến mất chậm vạch <code>–CH₂–</code> thành <code>–CD₂–</code>!), dạng <b>Keto</b> lại thắng thế chiếm tới <code>~84%</code>!</li>
          </ul>
        `
      },

      exam4: {
        title: "Giải Mã Cây Tách Vạch Kép Của Kép (Doublet of Doublets — dd) Hệ Spin Vinyl ABX Trong Stiren",
        exam: "UKChO Round 2 (RSC) & IChO Official Competition",
        twistSummary: "Dựng cây tách vạch nhị phân hai tầng với hai hằng số ghép không tương đương ³J(trans) = 17.6 Hz và ³J(cis) = 10.8 Hz để tìm khoảng cách giữa hai vạch phía trong gần tâm nhất Δν₂₃ = J(trans) − J(cis).",
        answerUnit: "Hz",
        answerTolerance: {"value": 6.8, "relTol": 0.005, "absTol": 0.05},
        answerPlaceholder: "Nhập khoảng cách tần số giữa hai vạch trong theo Hz (VD: 6.8)...",
        acceptedAnswers: ["6.8"],
        statementHtml: `
          <p>Trong phân tử stiren (<code>C₆H₅–CH<sub>X</sub>=CH<sub>A</sub>H<sub>B</sub></code>), ba proton trên nhóm vinyl tạo thành hệ spin không tương đương <code>ABX</code> điển hình: proton methin <code>H<sub>X</sub></code> (gắn trực tiếp cạnh vòng benzen, cộng hưởng quanh <code>δ ≈ 6.72 ppm</code>) ghép spin bậc ba đồng thời nhưng <b>không bằng nhau</b> với proton ở vị trí <i>trans</i> đối diện qua nối đôi là <code>H<sub>A</sub></code> (hằng số ghép <code>³J<sub>trans</sub> = 17.6 Hz</code>) và với proton ở vị trí <i>cis</i> cùng phía nối đôi là <code>H<sub>B</sub></code> (hằng số ghép <code>³J<sub>cis</sub> = 10.8 Hz</code>). Kết quả là tín hiệu của <code>H<sub>X</sub></code> không tách thành vạch ba <i>triplet</i> mà tách thành một cụm vạch <b>kép của kép</b> (<i>doublet of doublets — <code>dd</code></i>) gồm <code>4</code> vạch đơn có tỉ lệ cường độ xấp xỉ <code>1 : 1 : 1 : 1</code>.</p>
          <p>Tính khoảng cách tần số <code>Δν</code> giữa <b>hai vạch nằm ở phía trong gần tâm cụm <code>dd</code> nhất</b> (tức khoảng cách giữa Vạch 2 và Vạch 3 khi xếp <code>4</code> vạch của cụm <code>dd</code> theo thứ tự tần số tăng dần, theo đơn vị <code>Hz</code>).</p>
        `,
        hints: [
          "Chọn tâm cộng hưởng gốc chưa tách vạch của <code>H<sub>X</sub></code> làm mốc tọa độ <code>0.0 Hz</code> để vẽ cây tách vạch 2 tầng đối xứng cực kỳ trực quan!",
          "<b>Tầng 1 (ghép lớn hơn <code>³J<sub>trans</sub> = 17.6 Hz</code>):</b> Vạch gốc <code>0.0 Hz</code> tách đôi đối xứng sang hai bên một lượng <code>±(17.6 ÷ 2) = ±8.8 Hz</code> (cho 2 nhánh tại <code>−8.8 Hz</code> và <code>+8.8 Hz</code>).",
          "<b>Tầng 2 (ghép nhỏ hơn <code>³J<sub>cis</sub> = 10.8 Hz</code>):</b> Mỗi nhánh trên lại tách đôi đối xứng thêm <code>±(10.8 ÷ 2) = ±5.4 Hz</code>! Viết đủ 4 tọa độ tần số từ âm sang dương rồi lấy hiệu số giữa Vạch số 3 và Vạch số 2!"
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Quy tắc học vẹt sơ cấp <i>"có <code>n</code> proton lân cận thì tách thành <code>n + 1</code> vạch"</i> thực chất chỉ là trường hợp suy biến đặc biệt khi tất cả <code>n</code> proton hàng xóm đều ghép spin <b>bằng nhau hoàn toàn</b> (<code>J₁ = J₂</code>)! Trong nhóm vinyl <code>–CH<sub>X</sub>=CH<sub>A</sub>H<sub>B</sub></code> của stiren, sự quay quanh liên kết đôi <code>C=C</code> bị khóa cứng: góc nhị diện giữa <code>H<sub>X</sub></code> và <code>H<sub>A</sub></code> (<i>trans</i>) bằng <code>180°</code> cho sự xen phủ obitan qua 3 liên kết đạt cực đại theo quy luật Karplus (<code>³J<sub>trans</sub> = 17.6 Hz</code>), lớn hơn hẳn góc nhị diện <code>0°</code> giữa <code>H<sub>X</sub></code> và <code>H<sub>B</sub></code> (<i>cis</i>, <code>³J<sub>cis</sub> = 10.8 Hz</code>). Do đó quy tắc tổng quát đúng phải là <b>quy tắc nhân cây nhị phân</b> <code>(n<sub>A</sub> + 1)(n<sub>B</sub> + 1) = (1 + 1)(1 + 1) = 4</code> vạch đều nhau <code>1 : 1 : 1 : 1</code> (cụm <b><code>dd</code></b>)! Bẫy nguy hiểm nhất trong mọi đề thi UKChO Round 2 và IChO khi đọc phổ <code>dd</code> thực tế là: học sinh nhìn khoảng hở giữa Vạch 2 và Vạch 3 ở chính giữa cụm <code>dd</code> rồi ngỡ rằng khoảng hở đó là một hằng số ghép <code>J</code>! Thực ra, hai nhánh bên trong tiến lại gần nhau từ hai phía (<code>−J<sub>trans</sub>/2 + J<sub>cis</sub>/2</code> và <code>+J<sub>trans</sub>/2 − J<sub>cis</sub>/2</code>), nên khoảng cách giữa chúng bằng <b>hiệu hai hằng số ghép <code>J<sub>trans</sub> − J<sub>cis</sub> = 6.8 Hz</code></b> (và nếu cho <code>J<sub>cis</sub></code> tiến dần tới bằng <code>J<sub>trans</sub></code>, khoảng cách này co về <code>0 Hz</code>, làm Vạch 2 và Vạch 3 chập làm một đỉnh cao gấp đôi tạo thành vạch ba <i>triplet</i> <code>1 : 2 : 1</code>)!</p>
          <ol>
            <li><b>Mở khóa 1 (Thiết lập hệ quy chiếu tần số tương đối Δν lấy tâm cụm dd làm gốc 0.0 Hz):</b> Đưa bài toán về trục tọa độ đối xứng quanh <code>ν₀</code> để thấy rõ vị trí 4 đỉnh mà không phụ thuộc vào tần số MHz của máy đo.</li>
            <li><b>Mở khóa 2 (Triển khai cây tách vạch hai tầng liên tiếp ±J<sub>trans</sub>/2 rồi ±J<sub>cis</sub>/2):</b> Xác định chính xác tọa độ của cả 4 vạch: <code>−14.2 Hz, −3.4 Hz, +3.4 Hz, +14.2 Hz</code> theo đúng trật tự tăng dần.</li>
            <li><b>Mở khóa 3 (Lấy hiệu tọa độ hai vạch trong ν₃ − ν₂ và kiểm chứng quy tắc trích xuất J₁, J₂ trên phổ thực nghiệm):</b> Tính <code>(+3.4) − (−3.4) = 6.8 Hz</code> và kiểm tra ngược <code>ν₂ − ν₁ = 10.8 Hz</code>, <code>ν₃ − ν₁ = 17.6 Hz</code>, <code>ν₄ − ν₁ = 28.4 Hz</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Kiểm tra tính không tương đương của hệ spin ABX &amp; Chọn gốc tọa độ tần số):</b> Xét hạt nhân quan sát <code>H<sub>X</sub></code> trong nhóm vinyl <code>C₆H₅–CH<sub>X</sub>=CH<sub>A</sub>H<sub>B</sub></code> của stiren:</p>
          <ul>
            <li><b>Hai đối tác ghép spin bậc ba không tương đương:</b> Proton <i>trans</i> <code>H<sub>A</sub></code> (<code>n<sub>A</sub> = 1</code>) có hằng số ghép lớn <code>J₁ = ³J<sub>trans</sub> = 17.6 Hz</code>; proton <i>cis</i> <code>H<sub>B</sub></code> (<code>n<sub>B</sub> = 1</code>) có hằng số ghép nhỏ hơn <code>J₂ = ³J<sub>cis</sub> = 10.8 Hz</code> (thỏa mãn bất đẳng thức <code>J₁ &gt; J₂ &gt; 0</code>).</li>
            <li><b>Số vạch và tỉ lệ cường độ bậc nhất:</b> Tổng số vạch thành phần là <code>(1 + 1) × (1 + 1) = 4</code> vạch đơn có tỉ lệ diện tích <code>1 : 1 : 1 : 1</code> (ký hiệu phổ học: <code>dd</code>).</li>
            <li><b>Chọn hệ trục tần số tương đối:</b> Gọi <code>ν₀</code> là tần số cộng hưởng Larmor của <code>H<sub>X</sub></code> khi chưa có tương tác ghép spin; ta đặt độ lệch tần số <code>f = ν − ν₀</code> (lấy tâm cụm <code>dd</code> làm gốc <code>f = 0.0 Hz</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Tâm cụm <code>dd</code> đặt tại <code>f = 0.0 Hz</code>, chịu hai phép tách đôi đối xứng độc lập với <code>J₁ = 17.6 Hz</code> và <code>J₂ = 10.8 Hz</code>.</p>

          <p><b>Bước 2 (Xây dựng cây tách vạch nhị phân hai tầng &amp; Lập biểu thức chữ cho tọa độ 4 đỉnh):</b> Trong phép tách vạch bậc nhất, mỗi phép ghép spin với hằng số <code>J</code> chia một mức tần số thành hai nhánh dịch chuyển đối xứng <code>−J ÷ 2</code> và <code>+J ÷ 2</code>:</p>
          <ul>
            <li><b>Tầng 1 (Tách bởi hằng số ghép lớn <code>J₁ = ³J<sub>trans</sub></code>):</b> Vạch gốc <code>0</code> tách thành hai nhánh mẹ tại <code>f<sub>trái</sub> = −J₁ ÷ 2</code> và <code>f<sub>phải</sub> = +J₁ ÷ 2</code>.</li>
            <li><b>Tầng 2 (Tách tiếp mỗi nhánh mẹ bởi hằng số ghép nhỏ <code>J₂ = ³J<sub>cis</sub></code>):</b> Mỗi nhánh mẹ tách tiếp một lượng <code>±J₂ ÷ 2</code>, sinh ra 4 đỉnh có tọa độ đại số sắp xếp chặt chẽ theo thứ tự tăng dần (vì <code>J₁ &gt; J₂ &gt; 0</code> nên <code>−J₁/2 + J₂/2 &lt; 0 &lt; +J₁/2 − J₂/2</code>, hai nhánh con không cắt chéo qua tâm!):</li>
          </ul>
          <div class="math-block"><code>f₁ = −(J₁ + J₂) ÷ 2</code> &nbsp; &lt; &nbsp; <code>f₂ = −(J₁ − J₂) ÷ 2</code> &nbsp; &lt; &nbsp; <code>f₃ = +(J₁ − J₂) ÷ 2</code> &nbsp; &lt; &nbsp; <code>f₄ = +(J₁ + J₂) ÷ 2</code></div>
          <p>Khoảng cách tần số giữa hai vạch nằm ở phía trong gần tâm cụm <code>dd</code> nhất (Vạch số 2 tại <code>f₂</code> và Vạch số 3 tại <code>f₃</code>) là:</p>
          <div class="math-block"><code>Δν₂₃ = ν₃ − ν₂ = f₃ − f₂</code> = [<span class="m-frac"><span class="num">+(J₁ − J₂)</span><span class="den">2</span></span>] − [<span class="m-frac"><span class="num">−(J₁ − J₂)</span><span class="den">2</span></span>] = <code>J₁ − J₂ = ³J<sub>trans</sub> − ³J<sub>cis</sub></code></div>
          <p>✅ <b>Chốt Bước 2:</b> Với mọi cụm <code>dd</code> có <code>J₁ &gt; J₂</code>, khoảng cách giữa hai vạch trong cùng luôn bằng hiệu dương <code>Δν₂₃ = J₁ − J₂</code>.</p>

          <p><b>Bước 3 (Biến đổi số học tuần tự từng tầng cây tách vạch &amp; Thay số kèm đơn vị):</b> Tính tường minh tọa độ từng tầng để đối chiếu trực tiếp với biểu thức chữ:</p>
          <ul>
            <li><b>Sau Tầng 1 (<code>±17.6 ÷ 2 = ±8.8 Hz</code>):</b> Hai nhánh mẹ nằm tại <code>−8.8 Hz</code> và <code>+8.8 Hz</code>.</li>
            <li><b>Sau Tầng 2 (<code>±10.8 ÷ 2 = ±5.4 Hz</code>):</b> Bốn vạch con của cụm <code>dd</code> nằm lần lượt tại:</li>
          </ul>
          <div class="math-block">Vạch 1: <code>f₁</code> = −8.8 − 5.4 = −14.2 Hz; &nbsp;&nbsp;&nbsp;&nbsp; Vạch 2: <code>f₂</code> = −8.8 + 5.4 = −3.4 Hz<br/>Vạch 3: <code>f₃</code> = +8.8 − 5.4 = +3.4 Hz; &nbsp;&nbsp;&nbsp;&nbsp; Vạch 4: <code>f₄</code> = +8.8 + 5.4 = +14.2 Hz</div>
          <p>Lấy hiệu tọa độ giữa hai vạch phía trong (Vạch 3 và Vạch 2):</p>
          <div class="math-block"><code>Δν₂₃ = f₃ − f₂</code> = (+3.4 Hz) − (−3.4 Hz) = 17.6 Hz − 10.8 Hz = <b>6.8 Hz</b></div>
          <p>✅ <b>Chốt Bước 3:</b> Khoảng cách tần số giữa hai vạch phía trong gần tâm cụm <code>dd</code> nhất bằng <code>6.8 Hz</code>.</p>

          <p><b>Bước 4 (Kiểm chứng toàn bộ ma trận khoảng cách 4 vạch &amp; Giới hạn suy biến thành triplet):</b></p>
          <ul>
            <li><b>Kiểm tra quy tắc đọc hằng số ghép thật trên phổ <code>dd</code> thực nghiệm:</b> Từ dãy 4 tọa độ <code>(−14.2; −3.4; +3.4; +14.2) Hz</code>, khoảng cách giữa Vạch 1 và Vạch 2 bằng <code>(−3.4) − (−14.2) = 10.8 Hz = ³J<sub>cis</sub></code> ✓; khoảng cách giữa Vạch 1 và Vạch 3 (chứ không phải Vạch 2!) bằng <code>(+3.4) − (−14.2) = 17.6 Hz = ³J<sub>trans</sub></code> ✓; và khoảng cách hai vạch biên ngoài cùng Vạch 1 đến Vạch 4 bằng <code>(+14.2) − (−14.2) = 28.4 Hz = J<sub>trans</sub> + J<sub>cis</sub></code> ✓!</li>
            <li><b>Kiểm tra giới hạn vật lý liên tục khi <code>J₂ → J₁</code>:</b> Nếu hai proton hàng xóm trở nên tương đương (<code>J₂ = J₁</code>), công thức <code>Δν₂₃ = J₁ − J₂</code> cho <code>Δν₂₃ = 0 Hz</code>: Vạch 2 và Vạch 3 trùng khít tại tâm <code>0.0 Hz</code> với cường độ cộng gộp <code>1 + 1 = 2</code>, biến cụm <code>dd (1 : 1 : 1 : 1)</code> thành cụm <i>triplet</i> chuẩn <code>(1 : 2 : 1)</code> một cách hoàn hảo!</li>
          </ul>
          <p>Vậy khoảng cách tần số giữa hai vạch nằm ở phía trong gần tâm cụm <code>dd</code> nhất là <b><code>6.8 Hz</code></b>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Thiết lập biểu thức năng lượng giao thoa từ Hamiltonian spin bậc nhất theo 4 tổ hợp trạng thái spin α/β của cặp H<sub>A</sub>, H<sub>B</sub>):</b> Mỗi proton lân cận <code>H<sub>A</sub></code> và <code>H<sub>B</sub></code> đóng vai trò một nam châm vi mô định hướng song song (<code>α, m = +1/2</code>) hoặc đối song song (<code>β, m = −1/2</code>) với từ trường ngoài, làm dịch chuyển tần số của <code>H<sub>X</sub></code> một lượng <code>f(m<sub>A</sub>, m<sub>B</sub>) = J<sub>AX</sub> · m<sub>A</sub> + J<sub>BX</sub> · m<sub>B</sub></code>. Có đúng <code>2 × 2 = 4</code> tổ hợp đồng xác suất (<code>25%</code> mỗi trạng thái → giải thích từ gốc tỉ lệ <code>1 : 1 : 1 : 1</code>!):</p>
          <ul>
            <li>Hai nam châm cùng ngược chiều <code>(β<sub>A</sub>, β<sub>B</sub>)</code>: trường nội cộng hưởng âm cực đại <code>f₁ = −8.8 − 5.4 = −14.2 Hz</code> (biên trái).</li>
            <li>Hai nam châm <b>ngược chiều nhau triệt tiêu bớt nhau</b> <code>(β<sub>A</sub>, α<sub>B</sub>)</code> và <code>(α<sub>A</sub>, β<sub>B</sub>)</code>: cho chính <b>hai vạch nằm sát tâm nhất</b> là <code>f₂ = −J<sub>AX</sub>/2 + J<sub>BX</sub>/2</code> và <code>f₃ = +J<sub>AX</sub>/2 − J<sub>BX</sub>/2</code>!</li>
            <li>Hai nam châm cùng thuận chiều <code>(α<sub>A</sub>, α<sub>B</sub>)</code>: trường nội cộng hưởng dương cực đại <code>f₄ = +8.8 + 5.4 = +14.2 Hz</code> (biên phải).</li>
          </ul>

          <p><b>Bước 2 (Tính hiệu trực tiếp giữa hai trạng thái spin đối kháng (α<sub>A</sub>, β<sub>B</sub>) và (β<sub>A</sub>, α<sub>B</sub>)):</b></p>
          <div class="math-block"><code>Δν₂₃ = f(α<sub>A</sub>, β<sub>B</sub>) − f(β<sub>A</sub>, α<sub>B</sub>)</code> = (+<span class="m-frac"><span class="num">17.6</span><span class="den">2</span></span> − <span class="m-frac"><span class="num">10.8</span><span class="den">2</span></span>) − (−<span class="m-frac"><span class="num">17.6</span><span class="den">2</span></span> + <span class="m-frac"><span class="num">10.8</span><span class="den">2</span></span>) = |17.6 − 10.8| = <b>6.8 Hz</b></div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b> Công thức tổ hợp spin <code>f = ∑ J<sub>k</sub> m<sub>k</sub></code> ở <b>Cách 2</b> hoàn toàn bất biến đối với thứ tự vẽ cây (dù bạn tách bởi <code>10.8 Hz</code> trước rồi <code>17.6 Hz</code> sau hay ngược lại thì 4 trạng thái <code>(±1/2, ±1/2)</code> vẫn bất biến 100%!). Khi đề thi UKChO Round 2 hoặc IChO nâng lên cụm <b>8 vạch <code>ddd</code></b> (ghép với 3 proton không tương đương <code>J₁ &gt; J₂ &gt; J₃</code> trong vòng epoxit, đường vòng ghế piranozơ hay stiren thế), viết tổ hợp dấu <code>(±J₁ ± J₂ ± J₃)/2</code> của <b>Cách 2</b> tìm được ngay tọa độ cả 8 vạch chỉ trong 15 giây mà không cần vẽ sơ đồ cây 3 tầng rối mắt!</p>
        `,
        finalAnswerHtml: "Khoảng cách tần số giữa hai vạch phía trong gần tâm cụm <code>dd</code> nhất (Vạch 2 và Vạch 3) là <code>Δν = 6.8 Hz</code> (<code>= ³J<sub>trans</sub> − ³J<sub>cis</sub></code>).",
        answerCalcHtml: "Tọa độ 4 vạch <code>dd</code> quanh tâm: <code>±(17.6 ÷ 2) ± (10.8 ÷ 2) = ±8.8 ± 5.4 ⇒ −14.2; −3.4; +3.4; +14.2 Hz ⇒ Δν₂₃ = (+3.4) − (−3.4) = 17.6 − 10.8 = 6.8 Hz</code>.",
        answerVerifyHtml: "Kiểm tra tổng 3 khoảng kề nhau của cụm <code>dd</code>: <code>(ν₂ − ν₁) + (ν₃ − ν₂) + (ν₄ − ν₃) = 10.8 + 6.8 + 10.8 = 28.4 Hz</code>, đúng bằng bề rộng biên tổng hai hằng số ghép <code>J<sub>trans</sub> + J<sub>cis</sub> = 17.6 + 10.8 = 28.4 Hz</code>!",
        altMethodAndTrapHtml: `
          <div class="trap-title">⚠️ Các bẫy giải phổ đa bội bậc cao kinh điển nhất ở Bài 4 (Hệ spin ABX cụm dd)</div>
          <ul>
            <li><b>Bẫy 1 (Tưởng khoảng cách giữa hai vạch kề nhau số 2 và số 3 cũng bằng J<sub>cis</sub> = 10.8 Hz hoặc bằng trung bình cộng 14.2 Hz):</b> Quên mất hai nhánh bên trong mọc ngược chiều nhau tiến về tâm nên khoảng hở giữa chúng bị thu hẹp còn <code>J₁ − J₂ = 6.8 Hz</code>! Ngược lại, khi đọc phổ thực nghiệm có 4 vạch cách nhau <code>10.8 – 6.8 – 10.8 Hz</code>, tuyệt đối không được báo cáo <code>J = 6.8 Hz</code> mà phải lấy <code>ν₃ − ν₁ = 10.8 + 6.8 = 17.6 Hz</code>!</li>
            <li><b>Bẫy 2 (Quên nhân 2 khi lấy hiệu từ tâm f₃ = +3.4 Hz nên trả lời sai 3.4 Hz):</b> Giá trị <code>(17.6 − 10.8) ÷ 2 = 3.4 Hz</code> chỉ là khoảng cách từ <i>tâm ảo <code>0.0 Hz</code></i> tới Vạch 3, còn khoảng cách từ Vạch 2 (<code>−3.4 Hz</code>) tới Vạch 3 (<code>+3.4 Hz</code>) phải gấp đôi bằng <code>6.8 Hz</code>!</li>
            <li><b>Bẫy 3 (Cộng thay vì trừ hai hằng số ghép J₁ + J₂ = 28.4 Hz):</b> Con số <code>28.4 Hz</code> là khoảng cách giữa <b>hai vạch ngoài cùng</b> (Vạch 1 và Vạch 4), không phải hai vạch nằm ở phía trong gần tâm nhất!</li>
          </ul>
        `
      }
    }
  ];

  /* ========================================================================
     BÁCH KHOA LÝ THUYẾT & CÔNG THỨC CẤP ĐỘ 4 (401..408)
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
    404: {
      name: 'Cân Bằng Kết Tủa Dị Thể Ksp, Tích Số Tan Điều Kiện Theo pH & Hòa Tan Tạo Phức',
      formulaHtml: `
        <code>M<sub>a</sub>X<sub>b</sub>(r)</code> ${eqRxn('')} <code>aM<sup>b+</sup> + bX<sup>a−</sup></code>: &nbsp; <code>K<sub>sp</sub> = [M<sup>b+</sup>]ᵃ [X<sup>a−</sup>]ᵇ</code>; &nbsp;&nbsp;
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
    407: {
      name: 'Phản Ứng Quanh Vòng Diels–Alder [4+2] (Endo/Exo, Woodward–Hoffmann), Đóng Vòng Robinson & Tổng Hợp Hội Tụ',
      formulaHtml: `
        ${frac('k<sub>endo</sub>', 'k<sub>exo</sub>')} = exp(${frac('ΔΔG<sup>‡</sup>', 'R · T')}); &nbsp;&nbsp;
        <b>Robinson:</b> <code>1,4-Michael + Aldol (−H₂O)</code>; &nbsp;&nbsp;
        <b>Hội tụ:</b> <code>H<sub>conv</sub> = h<sup>L<sub>LLS</sub></sup></code>
      `,
      symbolsHtml: '<code>ΔΔG<sup>‡</sup> = ΔG<sup>‡</sup>(exo) − ΔG<sup>‡</sup>(endo)</code>: năng lượng bền hóa trạng thái chuyển tiếp <i>endo</i> nhờ tương tác quỹ đạo thứ cấp HOMO–LUMO; <code>[π4<sub>s</sub> + π2<sub>s</sub>]</code>: đóng vòng đồng bộ cùng mặt (<i>suprafacial</i>); <code>L<sub>LLS</sub></code>: số bước trên chuỗi tuyến tính dài nhất.',
      operationHtml: 'Phản ứng Diels–Alder là quá trình cộng hợp quanh vòng đồng bộ một bước giữa đien liên hợp ở cấu dạng phẳng <i>s-cis</i> (<code>4e π</code>) và đienophin (<code>2e π</code>, hoạt hóa mạnh khi gắn nhóm hút electron làm hạ mức <code>LUMO</code>). Cơ chế đồng bộ bảo toàn <code>100%</code> cấu hình tương đối của cả đien (quy tắc <b>Out–In–Cis</b>) lẫn đienophin (cộng <i>syn</i>), đồng thời ưu tiên động học hướng <i>endo</i>. Trong chiến lược tổng hợp đa bước, đóng vòng Robinson kiến tạo khung xiclohexenon hai vòng với độ kinh tế nguyên tử <code>&gt; 90%</code>, còn sơ đồ <b>tổng hợp hội tụ</b> rút ngắn chuỗi tuyến tính dài nhất <code>L<sub>LLS</sub></code> giúp tăng vọt hiệu suất thu hồi so với sơ đồ tuyến tính.',
      applicationsHtml: 'Tổng hợp toàn phần steroid (xeton Wieland–Miescher), prostaglandin, thuốc kháng virus cúm Oseltamivir (Tamiflu), hoạt chất chống ung thư Taxol / Eribulin và vật liệu polymer tự liền vết nứt dựa trên cân bằng Diels–Alder / retro-Diels–Alder.',
      examFormulas: {
        1: '<b>Bài 1 (Động học Eyring Endo/Exo):</b> Đổi <code>ΔΔG<sup>‡</sup></code> sang <code>J/mol</code> để tính <code>r = exp(ΔΔG<sup>‡</sup> / RT)</code> rồi chuẩn hóa <code>%endo = 100% × r / (1 + r)</code>.',
        2: '<b>Bài 2 (Đối xứng lập thể 4 tâm bất đối):</b> Khóa <code>(3,6)-cis</code> từ đien <code>(2E,4E)</code> và <code>(4,5)-trans</code> từ đienophin <code>(E)</code> tạo phân tử thủ tính nhóm điểm <code>C₁</code> (<code>2</code> đối quang racemic).',
        3: '<b>Bài 3 (Đóng vòng Robinson Wieland–Miescher):</b> Bảo toàn khung <code>1 : 1</code> qua cộng Michael và ngưng tụ aldol tách <code>1 H₂O</code> (<code>M = 126 + 70 − 18 = 178 g/mol</code>).',
        4: '<b>Bài 4 (Tổng hợp Hội tụ vs Tuyến tính):</b> Tính riêng số mol từng nhánh song song tới nút ghép rồi nhân hiệu suất bước ghép (<code>H = h⁴ = 40.96% &gt; h⁶ = 26.21%</code>).'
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
    },
    408: {
      name: 'Phổ Cộng Hưởng Từ Hạt Nhân ¹H-NMR & ¹³C-NMR: Định Lượng qNMR, Quy Đổi Hz ↔ ppm & Cây Tách Vạch Đa Bội',
      formulaHtml: `
        <b>qNMR:</b> ${frac('n<sub>X</sub>', 'n<sub>std</sub>')} = (${frac('I<sub>X</sub>', 'I<sub>std</sub>')}) · (${frac('N<sub>std</sub>', 'N<sub>X</sub>')}); &nbsp;&nbsp;
        <code>Δδ (ppm)</code> = ${frac('Δν (Hz)', 'f₀ (MHz)')}; &nbsp;&nbsp;
        <b>Cụm dd:</b> <code>Δν₂₃ = |J₁ − J₂|</code>
      `,
      symbolsHtml: '<code>δ (ppm)</code>: độ dịch chuyển hóa học so với chuẩn <code>TMS (0.00 ppm)</code>; <code>I</code>: diện tích tích phân vạch phổ; <code>N</code>: số hạt nhân <code>¹H</code> tương đương đóng góp vào vạch đó; <code>J (Hz)</code>: hằng số ghép spin–spin (độc lập với từ trường ngoài <code>B₀</code>); <code>f₀ (MHz)</code>: tần số Larmor của máy phổ.',
      operationHtml: 'Số lượng cụm tín hiệu trên phổ <code>¹H-NMR</code> và <code>¹³C-NMR</code> (phổ khử ghép rộng dải proton <code>¹³C{¹H}</code>) phản ánh số nhóm hạt nhân không tương đương hóa học theo đối xứng phân tử. Trên phổ <code>¹H-NMR</code>: (1) vị trí <code>δ (ppm)</code> cho biết môi trường điện tử che chắn/khử chắn; (2) diện tích tích phân <code>I</code> tỉ lệ thuận tuyệt đối với số mol proton <code>N · n</code>; và (3) cấu trúc tách vạch tuân theo cây nhị phân tổng quát <code>∏(n<sub>k</sub> + 1)</code> với các hằng số ghép đặc trưng cấu trúc hình học (<code>³J<sub>trans</sub> 12–18 Hz &gt; ³J<sub>cis</sub> 6–12 Hz</code>; <code>³J<sub>aa</sub> 8–13 Hz &gt; ³J<sub>ee</sub> 1–5 Hz</code> theo góc nhị diện Karplus).',
      applicationsHtml: 'Giải mã cấu trúc không gian 3D của hợp chất thiên nhiên và dược chất mới, định lượng độ tinh khiết chuẩn sơ cấp <code>qNMR</code> trong Dược điển Quốc tế, đo cân bằng động tautome/cấu dạng và nền tảng vật lý của chụp cộng hưởng từ hạt nhân y sinh <b>MRI</b>.',
      examFormulas: {
        1: '<b>Bài 1 (Định lượng qNMR chuẩn nội):</b> Chuẩn hóa diện tích mỗi đỉnh về 1 proton <code>i = I / N</code> rồi áp dụng <code>m<sub>X</sub> = m<sub>std</sub> · (i<sub>X</sub> / i<sub>std</sub>) · (M<sub>X</sub> / M<sub>std</sub>)</code>.',
        2: '<b>Bài 2 (Bề rộng cụm Quartet Hz → ppm):</b> Cụm <code>4</code> vạch có <code>3</code> khoảng <code>J</code> nên <code>Δδ₁₄ = 3J ÷ f₀(MHz)</code>.',
        3: '<b>Bài 3 (Cân bằng Tautome Keto–Enol):</b> Chia tích phân vạch <code>=CH– (Enol)</code> cho <code>1</code> và vạch <code>–CH₂– (Keto)</code> cho <code>2</code> trước khi tính phần trăm mol.',
        4: '<b>Bài 4 (Cây tách vạch dd hệ ABX Stiren):</b> Bốn vạch tại <code>±J₁/2 ± J₂/2</code> cho khoảng cách hai vạch trong bằng <code>|J₁ − J₂|</code> và hai vạch biên ngoài bằng <code>J₁ + J₂</code>.'
      }
    }
  };

  /* ========================================================================
     HỒ SƠ SƯ PHẠM SÂU 6 TRỤ CỘT CẤP ĐỘ 4 (401..408 — THEO LỘ TRÌNH CĐ 01..08)
     ======================================================================== */
  window.DEEP_PEDAGOGY_LEVEL_4 = {
    401: {
      theoryConditionsHtml: 'Trong phức chất <b>tứ diện</b> (như <code>[CoCl₄]²⁻, [NiCl₄]²⁻</code>), thứ tự tách mức bị <b>đảo ngược hoàn toàn</b> so với bát diện (mức <code>e</code> nằm dưới, mức <code>t₂</code> nằm trên) và thông số tách rất nhỏ (<code>Δ<sub>t</sub> ≈ (4/9)Δ<sub>o</sub> &lt; P</code>), nên hầu như mọi phức tứ diện của kim loại chuyển tiếp dãy 3d đều có cấu hình <b>spin cao</b>! Với phức <code>d⁸</code> phối tử trường mạnh (như <code>[Ni(CN)₄]²⁻</code> hay mọi phức của <code>Pt²⁺, Pd²⁺, Au³⁺</code>), hình học ưu tiên chuyển sang <b>vuông phẳng</b> nghịch từ (<code>n = 0</code>).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Vật liệu chuyển tiếp spin (<i>Spin-Crossover Complexes</i> của <code>Fe²⁺</code>) có thể đổi màu và đổi từ tính (thuận từ ↔ nghịch từ) tức thì dưới xung ánh sáng laser hoặc thay đổi nhiệt độ vài độ C, đang được nghiên cứu làm bộ nhớ quang – từ mật độ siêu cao cấp phân tử.',
      problems: {
        1: {
          howToThinkHtml: 'Nhìn thấy bước sóng <code>λ (nm)</code> của phức <code>d¹</code> (hoặc <code>d⁹</code> như <code>Cu²⁺</code> chỉ có 1 hố electron!): lập tức nhớ hằng số chuyển đổi <code>Δ<sub>o</sub> (kJ/mol) ≈ 119705 ÷ λ(nm)</code> để kiểm chứng kết quả tính chi tiết từ <code>Nₐ·h·c / λ</code>!',
          theoryApplyHtml: 'Phép đồng nhất trực tiếp năng lượng photon hấp thụ cực đại với thông số tách trường bát diện <code>Δ<sub>o</sub> = (Nₐ · h · c) ÷ λ<sub>max</sub></code> chỉ nghiệm đúng chính xác tuyệt đối cho các cấu hình đơn electron hoặc đơn hố <b><code>d¹</code> (như <code>Ti³⁺</code>) và <code>d⁹</code> (như <code>Cu²⁺</code>)</b>: vì chỉ có duy nhất một trạng thái kích thích cùng độ bội spin (<code>²T₂g → ²E<sub>g</sub></code>, <code>ΔS = 0</code>), đỉnh hấp thụ không bị pha trộn bởi lực đẩy tĩnh điện giữa các electron <code>d–d</code> (tham số Racah <code>B</code> trên giản đồ Tanabe–Sugano) như ở các hệ <code>d²..d⁸</code>!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu thay 6 phối tử <code>H₂O</code> bằng 6 phối tử <code>CN⁻</code> (đứng xa hơn về bên phải dãy quang hóa), đỉnh hấp thụ <code>λ<sub>max</sub></code> sẽ dịch chuyển về phía bước sóng ngắn hơn (tím/UV) hay dài hơn (đỏ)? (Đáp số: <code>Δ<sub>o</sub></code> tăng nên <code>λ<sub>max</sub></code> giảm — dịch chuyển <i>hypsochromic</i> về vùng sóng ngắn!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Vị trí trên dãy quang hóa trường phối tử:</b> Phối tử <code>CN⁻</code> vừa cho σ mạnh vừa nhận π ngược (<i>π-acceptor</i>) nên nằm ở đầu trường mạnh bên phải dãy quang hóa, tạo năng lượng tách mức bát diện lớn hơn hẳn nước: <code>Δ<sub>o</sub>([Ti(CN)₆]³⁻) &gt; Δ<sub>o</sub>([Ti(H₂O)₆]³⁺)</code>.</li><li><b>Quan hệ nghịch đảo Planck – Einstein:</b> Vì <code>λ<sub>max</sub> = (Nₐ · h · c) ÷ Δ<sub>o</sub></code> tỉ lệ nghịch với <code>Δ<sub>o</sub></code> nên khi <code>Δ<sub>o</sub></code> tăng, bước sóng hấp thụ cực đại bắt buộc giảm xuống.</li></ul><div class="math-block">Δ<sub>o</sub>(CN⁻) &gt; Δ<sub>o</sub>(H₂O) ⟹ <b>λ<sub>max</sub> giảm (&lt; 498 nm, dịch chuyển <i>hypsochromic</i> về phía tím / tử ngoại UV)</b></div><p><b>Kiểm chứng hóa học:</b> Thực nghiệm phổ UV–Vis của <code>[Ti(CN)₆]³⁻</code> có <code>ν̃ ≈ 22,300 cm⁻¹</code> (<code>λ<sub>max</sub> ≈ 448 nm &lt; 498 nm</code>), chuyển vùng hấp thụ từ lục–lam sang lam–chàm làm phức đổi sang màu vàng cam bổ phụ.</p>'
        },
        2: {
          howToThinkHtml: 'Luôn viết cấu hình nguyên tử trung hòa trước rồi bứt electron lớp ngoài cùng <code>4s</code> trước khi bứt <code>3d</code>! Sau đó kiểm tra vị trí phối tử trên dãy quang hóa để quyết định điền Hund toàn bộ 5 obitan trước (trường yếu) hay điền kín 3 obitan <code>t₂g</code> trước (trường mạnh).',
          theoryApplyHtml: 'Công thức chỉ tính theo spin <code>μ<sub>s</sub> = √[n(n + 2)] μ<sub>B</sub></code> đạt độ chính xác tốt cho phức bát diện kim loại dãy <code>3d</code> vì trường phối tử đã dập tắt phần lớn mô-men động lượng quỹ đạo. Bảng tra nhanh từ <code>n → μ<sub>s</sub></code>: <code>n=1 → 1.73</code>; <code>n=2 → 2.83</code>; <code>n=3 → 3.87</code>; <code>n=4 → 4.90</code>; <code>n=5 → 5.92 μ<sub>B</sub></code> (phần nguyên của <code>μ<sub>s</sub></code> luôn bằng đúng <code>n</code> hoặc xấp xỉ <code>n + 0.9</code> — mẹo đọc ngược ra <code>n</code> tức thì khi đề cho sẵn số đo cân từ Gouy!).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Một phức chất bát diện của <code>Co²⁺ (Z = 27)</code> có mô-men từ đo được là <code>1.85 μ<sub>B</sub></code>. Hãy cho biết phức đó thuộc loại spin cao hay spin thấp? (Đáp số: <code>Co²⁺ (3d⁷)</code> spin cao có <code>n = 3 → 3.87 μ<sub>B</sub></code>, còn spin thấp <code>t₂g⁶e<sub>g¹</sub></code> có <code>n = 1 → 1.73 μ<sub>B</sub></code>, vậy phức là <b>spin thấp</b>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Xác định cấu hình electron d của cation Co²⁺ (Z = 27):</b> Từ nguyên tử <code>Co ([Ar]3d⁷4s²)</code> tách 2 electron lớp ngoài <code>4s²</code> được ion trung tâm <code>Co²⁺</code> có cấu hình <code>3d⁷</code>.</li><li><b>Đối chiếu mô-men từ lý thuyết hai trạng thái spin bát diện:</b> Cấu hình spin cao (<code>t₂g⁵e<sub>g</sub>²</code>) có <code>n = 3</code> electron độc thân cho <code>μ<sub>s</sub> = √[3(3 + 2)] = √15 ≈ 3.87 μ<sub>B</sub></code>; cấu hình spin thấp (<code>t₂g⁶e<sub>g</sub>¹</code>) chỉ có <code>n = 1</code> electron độc thân cho <code>μ<sub>s</sub> = √[1(1 + 2)] = √3 ≈ 1.73 μ<sub>B</sub></code>.</li></ul><div class="math-block">μ<sub>đo</sub> = 1.85 μ<sub>B</sub> ≈ 1.73 μ<sub>B</sub> (n = 1, t₂g⁶e<sub>g</sub>¹) ⟹ Phức thuộc loại <b>bát diện spin thấp (trường mạnh)</b></div><p><b>Kiểm chứng hóa học:</b> Phần chênh nhỏ <code>1.85 − 1.73 = 0.12 μ<sub>B</sub></code> là đóng góp quỹ đạo thứ cấp hoàn toàn bình thường (trong khi phức spin cao của <code>Co²⁺</code> thực nghiệm luôn đạt <code>4.3 – 5.2 μ<sub>B</sub></code>); phức <code>d⁷</code> spin thấp còn chịu hiệu ứng biến dạng Jahn–Teller mạnh do electron lẻ trên <code>e<sub>g</sub>¹</code>.</p>'
        },
        3: {
          howToThinkHtml: 'Trong mọi bài toán định tuổi phóng xạ (<code>¹⁴C</code> thì đo hoạt độ trực tiếp <code>A<sub>t</sub> / A₀</code>, còn <code>U–Pb, K–Ar, Rb–Sr</code> thì đo tỉ số Con/Mẹ hiện tại!), câu hỏi đầu tiên luôn là: <i>"Đề cho Con/Ban đầu hay Con/Còn lại?"</i>. Với Con/Còn lại = <code>R</code> thì <code>N₀ / N<sub>t</sub> = 1 + R</code>!',
          theoryApplyHtml: 'Phương trình định tuổi địa chất <code>t = (t₁/₂ ÷ ln 2) · ln[1 + n<sub>t</sub>(²⁰⁶Pb)/n<sub>t</sub>(²³⁸U)]</code> dựa trên 3 điều kiện biên vật lý – hạt nhân nghiêm ngặt của tinh thể Zircon (<code>ZrSiO₄</code>): (1) loại trừ tuyệt đối chì nguyên sinh lúc kết tinh mắc-ma tại <code>t = 0</code> (<code>n₀(²⁰⁶Pb) = 0</code>) và giữ hệ kín địa hóa; (2) đạt trạng thái <b>cân bằng thế kỷ</b> (mọi hạt nhân trung gian trong họ phân rã có <code>t₁/₂ ≤ 2.45 × 10⁵ năm ≪ 4.47 × 10⁹ năm</code> nên không tích tụ đáng kể, bảo đảm <code>n₀(²³⁸U) = n<sub>t</sub>(²³⁸U) + n<sub>t</sub>(²⁰⁶Pb)</code>); và (3) hằng số phân rã <code>λ</code> bất biến với nhiệt độ và áp suất địa tầng.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Các nhà địa chất kiểm tra xem mẫu Zircon có bị rò rỉ chì hay không bằng cách đo đồng thời cặp đồng hồ thứ hai trên cùng tinh thể đó là <code>²³⁵U → ²⁰⁷Pb</code> (<code>t₁/₂ = 0.704 tỷ năm</code>). Với mẫu Zircon <code>1.935 tỷ năm</code> tuổi ở Bài 3, tỉ số <code>n(²⁰⁷Pb) / n(²³⁵U)</code> phải bằng bao nhiêu để hai đồng hồ khớp nhau (đường <i>Concordia</i>)? (Đáp số: <code>exp(1.9353 × ln 2 / 0.704) − 1 = 5.72</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Phương trình phân rã bậc nhất của đồng hồ thứ hai (²³⁵U → ²⁰⁷Pb):</b> Để mẫu Zircon là hệ kín không rò rỉ chì (nằm đúng trên đường cong <i>Concordia</i>), cả hai đồng hồ phải chỉ cùng một tuổi địa chất <code>t = 1.9353 tỷ năm</code> vừa xác định ở Bài 3.</li><li><b>Thay số với chu kỳ bán rã t₁/₂(²³⁵U) = 0.704 tỷ năm:</b> Áp dụng <code>n<sub>t</sub>(²⁰⁷Pb) ÷ n<sub>t</sub>(²³⁵U) = exp(λ₂₃₅ · t) − 1</code> với <code>λ₂₃₅ = ln 2 ÷ 0.704</code>.</li></ul><div class="math-block"><span class="m-frac"><span class="num">n(²⁰⁷Pb)</span><span class="den">n(²³⁵U)</span></span> = exp(<span class="m-frac"><span class="num">1.9353 × ln 2</span><span class="den">0.704</span></span>) − 1 = exp(1.9054) − 1 = 6.722 − 1 = <b>5.72</b></div><p><b>Kiểm chứng hóa học:</b> Vì <code>²³⁵U</code> phân rã nhanh gấp <code>4.47 ÷ 0.704 ≈ 6.35</code> lần <code>²³⁸U</code>, sau gần 2 tỷ năm phần lớn <code>²³⁵U</code> đã chuyển thành <code>²⁰⁷Pb</code> (tỉ số <code>5.72 &gt; 1</code>), cho phép kiểm định chéo sự thất thoát chì cực kỳ nhạy bén!</p>'
        },
        4: {
          howToThinkHtml: 'Khi tính <code>CFSE</code> có năng lượng ghép đôi <code>P</code>, luôn vẽ hai khung 5 ô vuông cạnh nhau: khung trái là ion tự do <code>dⁿ</code> (đếm <code>p₀</code> cặp), khung phải là phức chất <code>t₂gˣe<sub>gʸ</sub></code> (đếm <code>p</code> cặp). Hiệu số <code>(p − p₀)</code> mới là số cặp bị trường tinh thể <i>cưỡng bức</i> ghép thêm!',
          theoryApplyHtml: 'Công thức độ lớn năng lượng bền hóa trường tinh thể bát diện <code>|CFSE| = (0.4x − 0.6y)Δ<sub>o</sub> − (p − p₀)P</code> chọn trạng thái ion tự do đặt trong trường cầu đối xứng (nơi <code>p₀</code> cặp electron vốn đã ghép sẵn theo quy tắc Hund) làm gốc năng lượng <code>0</code>. Do đó, với <code>d¹, d², d³</code> và toàn bộ các phức spin cao (<code>d⁴..d¹⁰</code> khi <code>Δ<sub>o</sub> &lt; P</code>), luôn có <code>p = p₀</code> nên số hạng <code>P</code> triệt tiêu bằng <code>0</code>; chi phí <code>−(p − p₀)P</code> chỉ khác không ở phức bát diện <b>spin thấp</b> (<code>Δ<sub>o</sub> &gt; P</code>) của 4 cấu hình <code>d⁴ (−1P), d⁵ (−2P), d⁶ (−2P vì p = 3, p₀ = 1)</code> và <code>d⁷ (−1P)</code>!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Giải thích bằng <code>CFSE</code> vì sao khi hòa tan <code>CoCl₂</code> vào dung dịch <code>NH₃</code> ngoài không khí, oxy không khí tự động oxi hóa rất dễ dàng <code>[Co(NH₃)₆]²⁺</code> thành <code>[Co(NH₃)₆]³⁺</code> dù <code>[Co(H₂O)₆]²⁺</code> trong nước lại hoàn toàn không bị không khí oxi hóa! (Đáp số: Phức <code>NH₃</code> của <code>Co³⁺</code> nhảy sang <code>d⁶</code> spin thấp thu được món lời <code>CFSE</code> khổng lồ <code>2.4Δ<sub>o</sub> − 2P</code>, làm giảm mạnh thế khử <code>E°(Co³⁺/Co²⁺)</code> từ <code>+1.84 V</code> trong nước xuống chỉ còn <code>+0.10 V</code> trong <code>NH₃</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>So sánh bước nhảy CFSE khi oxi hóa Co²⁺ (3d⁷) → Co³⁺ (3d⁶):</b> Trong môi trường <code>H₂O</code>, trường phối tử yếu hơn hoặc chỉ mấp mé ngưỡng ghép đôi và không bù đắp nổi năng lượng hydrat hóa/ghép đôi nên <code>E°([Co(H₂O)₆]³⁺/[Co(H₂O)₆]²⁺) = +1.84 V &gt; E°(O₂/H₂O) = +1.23 V</code> (oxy không thể oxi hóa được!).</li><li><b>Hiệu ứng bùng nổ CFSE trong phối tử trường mạnh hơn NH₃:</b> Khi phối trí <code>6 NH₃</code>, phức <code>[Co(NH₃)₆]³⁺</code> chuyển hẳn sang cấu hình <code>d⁶</code> spin thấp kín <code>t₂g⁶e<sub>g</sub>⁰</code> đạt cực đại <code>|CFSE| = 2.4Δ<sub>o</sub> − 2P</code> vượt xa <code>[Co(NH₃)₆]²⁺ (0.8Δ′<sub>o</sub>)</code>.</li></ul><div class="math-block">E°([Co(NH₃)₆]³⁺/[Co(NH₃)₆]²⁺) = <b>+0.10 V</b> ≪ E°(O₂, H₂O/OH⁻) = +0.40 V ⟹ <b>O₂ tự oxi hóa dễ dàng!</b></div><p><b>Kiểm chứng hóa học:</b> Khoản lời bền hóa trường tinh thể của cấu hình <code>t₂g⁶</code> spin thấp đã kéo thế khử chuẩn của cặp <code>Co(III)/Co(II)</code> tụt xuống hơn <code>1.74 V</code>, đảo chiều hoàn toàn phản ứng với oxy không khí.</p>'
        }
      }
    },
    403: {
      theoryConditionsHtml: 'Bậc phản ứng chỉ có thể bằng hệ số tỉ lượng phương trình đối với các <b>tác dụng cơ bản sơ cấp một bước</b> (<i>elementary steps</i>); đối với phản ứng tổng quát, bậc phản ứng bắt buộc phải xác định từ thực nghiệm hoặc suy diễn từ cơ chế qua xấp xỉ trạng thái dừng / bước quyết định tốc độ (RDS) và có thể là số nguyên, phân số (như <code>3/2</code> trong nhiệt phân <code>CH₃CHO</code>), số 0 hoặc thậm chí phụ thuộc vào vùng nồng độ (như enzyme Michaelis–Menten: bậc 1 khi <code>[S] ≪ K<sub>M</sub></code> nhưng chuyển sang bậc 0 khi bão hòa <code>[S] ≫ K<sub>M</sub></code>)!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Trong phát triển thuốc điều trị ung thư và kháng virus, các nhà hóa dược thiết kế các phân tử tương tự trạng thái chuyển tiếp (<i>transition-state analogs</i>) có hằng số ức chế <code>K<sub>i</sub></code> cỡ picomol (<code>10⁻¹² M</code>) khóa cứng túi hoạt động của enzyme đích dựa trên đồ thị động học Michaelis–Menten / Lineweaver–Burk.',
      problems: {
        1: {
          howToThinkHtml: 'Kiểm tra chiều biến thiên trước và sau khi bấm máy: phản ứng sơ cấp thông thường luôn có <code>E<sub>a</sub> &gt; 0</code> (thường trong khoảng <code>30 – 250 kJ/mol</code>), nghĩa là nhiệt độ cao hơn luôn đi với hằng số tốc độ <code>k</code> lớn hơn!',
          theoryApplyHtml: 'Phương trình Arrhenius hai điểm nhiệt độ <code>ln(k₂/k₁) = (E<sub>a</sub>/R) · (1/T₁ − 1/T₂)</code> giả định trên dải nhiệt độ khảo sát hẹp (<code>300 K → 320 K</code>, không chuyển cơ chế và không sôi dung môi), cả thừa số tần số va chạm <code>A</code> lẫn năng lượng hoạt hóa <code>E<sub>a</sub></code> đều coi như không đổi. Khi giải số, bắt buộc đổi nhiệt độ sang Kelvin, quy đồng <code>(1/T₁ − 1/T₂) = (T₂ − T₁) ÷ (T₁ · T₂)</code> để triệt tiêu sai số cắt cụt của hai nghịch đảo gần nhau, và đồng bộ <code>R = 8.314 J/(mol·K)</code> trước khi chia <code>1000</code> sang <code>kJ/mol</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Từ kết quả <code>E<sub>a</sub> = 50.0 kJ/mol</code> ở Bài 1, hãy dự đoán hằng số tốc độ bậc hai <code>k₃</code> của phản ứng xà phòng hóa etyl axetat khi đun nóng lên <code>67 °C (340 K)</code> và tính thừa số tiền mũ Arrhenius <code>A</code> (Đáp số: <code>k₃ = 0.385 × exp[(50000 ÷ 8.314) × 20 ÷ (320 × 340)] = 1.16 L/(mol·s)</code> và thừa số tần số <code>A = k₁ · exp(E<sub>a</sub> / RT₁) ≈ 5.58 × 10⁷ L/(mol·s)</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Dự đoán hằng số tốc độ k₃ ở T₃ = 67 °C = 340 K:</b> Áp dụng phương trình Arrhenius từ mốc <code>T₂ = 320 K (k₂ = 0.385 L·mol⁻¹·s⁻¹)</code> với <code>E<sub>a</sub> = 50,000 J/mol</code> và <code>R = 8.314 J/(mol·K)</code>.</li><li><b>Xác định thừa số tiền mũ (tần số va chạm định hướng) A:</b> Từ <code>k₁ = A · exp[−E<sub>a</sub> ÷ (R · T₁)]</code> tại <code>T₁ = 300 K (k₁ = 0.110)</code> suy ra <code>A = k₁ · exp[E<sub>a</sub> ÷ (R · T₁)]</code>.</li></ul><div class="math-block">k₃ = 0.385 × exp[<span class="m-frac"><span class="num">50,000</span><span class="den">8.314</span></span> × <span class="m-frac"><span class="num">340 − 320</span><span class="den">320 × 340</span></span>] = <b>1.16 L/(mol·s)</b> &nbsp;;&nbsp; A ≈ <b>5.58 × 10⁷ L/(mol·s)</b></div><p><b>Kiểm chứng hóa học:</b> Tăng từ <code>320 K</code> lên <code>340 K</code> tốc độ tăng <code>1.163 ÷ 0.385 = 3.02</code> lần (nhỏ hơn nhẹ mức <code>3.50</code> lần của khoảng <code>300 → 320 K</code> vì thừa số <code>1/(T₁T₂)</code> giảm dần khi nhiệt độ cao lên!).</p>'
        },
        2: {
          howToThinkHtml: 'Nhìn vào thứ nguyên của hằng số tốc độ <code>k</code> (hoặc quy luật kéo dài chu kỳ bán hủy) là nhận diện được ngay bậc phản ứng tổng cộng kể cả khi đề cố tình giấu bậc: <code>s⁻¹</code> (<code>t₁/₂</code> cố định) là <b>bậc 1</b>; <code>L/(mol·s) = M⁻¹·s⁻¹</code> (<code>t₁/₂</code> tỉ lệ nghịch với <code>[A]₀</code>, cứ giảm nửa nồng độ thì chu kỳ sau dài gấp đôi!) là <b>bậc 2</b>; còn <code>mol/(L·s) = M·s⁻¹</code> là <b>bậc 0</b>!',
          theoryApplyHtml: 'Với phương trình đề cho sẵn <code>−d[C₄H₆]/dt = k[C₄H₆]²</code> trong bình đẳng tích – đẳng nhiệt, tích phân trực tiếp ra <code>1/[A]<sub>t</sub> − 1/[A]₀ = kt</code> (chú ý quy ước IUPAC: nếu đề định nghĩa tốc độ phản ứng chuẩn hóa theo hệ số tỉ lượng <code>v = −½ d[C₄H₆]/dt = k′[C₄H₆]²</code> thì <code>k = 2k′</code>, nhưng bất biến không thứ nguyên theo chu kỳ bán hủy <code>t(x) = [x ÷ (1 − x)] · t₁/₂</code> vẫn giữ nguyên <code>t = 4 · t₁/₂ = 1000 s</code>!).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu tăng nồng độ ban đầu của <code>C₄H₆</code> ở Bài 2 lên gấp đôi thành <code>0.0400 mol/L</code> ở cùng <code>600 K</code>, thời gian để chuyển hóa <code>80%</code> lúc này là bao nhiêu giây? (Đáp số: Với bậc 2, tăng gấp đôi nồng độ đầu làm rút ngắn một nửa chu kỳ bán hủy còn <code>125 s</code> ⇒ thời gian đạt 80% giảm còn <code>500 s</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Quy luật nghịch đảo nồng độ đầu của chu kỳ bán hủy bậc 2:</b> Với phản ứng bậc hai <code>1/[A]<sub>t</sub> − 1/[A]₀ = kt</code>, chu kỳ bán hủy <code>t′₁/₂ = 1 ÷ (k · [A]′₀)</code> tỉ lệ nghịch với nồng độ đầu; khi nâng <code>[C₄H₆]′₀ = 0.0400 M = 2 × 0.0200 M</code> ở cùng <code>600 K (k = 0.200 L·mol⁻¹·s⁻¹)</code> thì <code>t′₁/₂ = 250 ÷ 2 = 125 s</code>.</li><li><b>Tính thời gian đạt độ chuyển hóa x = 80% (còn 20% = 0.00800 M):</b></li></ul><div class="math-block">t′₈₀% = <span class="m-frac"><span class="num">0.80</span><span class="den">1 − 0.80</span></span> × t′₁/₂ = 4 × 125 s = <b>500 s</b> &nbsp;(hoặc <span class="m-frac"><span class="num">1/0.00800 − 1/0.0400</span><span class="den">0.200</span></span> = <b>500 s</b>)</div><p><b>Kiểm chứng hóa học:</b> Khác hẳn phản ứng bậc nhất (nơi thời gian chuyển hóa <code>80%</code> độc lập với nồng độ đầu), ở phản ứng bậc hai tăng gấp đôi nồng độ làm va chạm lưỡng phân tử tăng gấp 4, rút ngắn một nửa thời gian đạt <code>80%</code>.</p>'
        },
        3: {
          howToThinkHtml: 'Gặp bất kỳ cơ chế nào có tiểu phân trung gian <code>I</code>: viết tất cả mũi tên đi VÀO <code>I</code> cộng lại ở vế trái, tất cả mũi tên đi RA khỏi <code>I</code> cộng lại ở vế phải! Đừng bao giờ bỏ sót mũi tên nghịch <code>k₋₁</code>!',
          theoryApplyHtml: 'Xấp xỉ trạng thái dừng Briggs–Haldane (<code>d[ES]/dt ≈ 0</code>) dẫn tới phương trình Michaelis–Menten <code>v₀ = V<sub>max</sub>[S] ÷ (K<sub>M</sub> + [S])</code> chỉ hợp lệ nghiêm ngặt khi đo <b>tốc độ ban đầu <code>v₀</code></b> (sản phẩm <code>[P] ≈ 0</code> chưa gây phản ứng nghịch) dưới điều kiện dư cơ chất áp đảo <b><code>[S]₀ ≫ [E]₀</code></b> (ở đây <code>[S] = 60,000 × [E]₀</code> giữ <code>[S]</code> tự do không đổi). Đồng thời bắt buộc dùng bảo toàn tổng tâm hoạt động <code>[E]₀ = [E]<sub>tự do</sub> + [ES]</code> với <code>K<sub>M</sub> = (k₋₁ + k₂)/k₁</code> (chỉ xấp xỉ bằng hằng số phân li <code>K<sub>S</sub> = k₋₁/k₁</code> khi <code>k₂ ≪ k₋₁</code>!).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính hiệu suất xúc tác <code>k<sub>cat</sub> / K<sub>M</sub></code> của enzyme ở Bài 3 và so sánh với giới hạn khuếch tán trong nước (<code>~10⁸–10⁹ M⁻¹·s⁻¹</code>): (Đáp số: <code>k₂ / K<sub>M</sub> = 4000 ÷ (5×10⁻⁴) = 8.0 × 10⁶ M⁻¹·s⁻¹</code> — một enzyme có hiệu quả xúc tác rất cao!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Tính hằng số hiệu suất xúc tác đặc trưng k<sub>cat</sub> / K<sub>M</sub>:</b> Trong cơ chế Michaelis–Menten của Bài 3, số vòng quay tâm hoạt động là <code>k<sub>cat</sub> = k₂ = 4.0 × 10³ s⁻¹</code> và hằng số Michaelis là <code>K<sub>M</sub> = (6.0 × 10³ + 4.0 × 10³) ÷ (2.0 × 10⁷) = 5.0 × 10⁻⁴ M</code>.</li><li><b>So sánh với giới hạn kiểm soát khuếch tán (Diffusion Limit):</b></li></ul><div class="math-block"><span class="m-frac"><span class="num">k<sub>cat</sub></span><span class="den">K<sub>M</sub></span></span> = <span class="m-frac"><span class="num">4.0 × 10³ s⁻¹</span><span class="den">5.0 × 10⁻⁴ M</span></span> = <b>8.0 × 10⁶ M⁻¹·s⁻¹</b> &nbsp;(tiệm cận giới hạn khuếch tán 10⁸–10⁹ M⁻¹·s⁻¹)</div><p><b>Kiểm chứng hóa học:</b> Ở miền cơ chất rất loãng <code>[S] ≪ K<sub>M</sub></code>, phương trình tốc độ thu gọn thành bậc hai biểu kiến <code>v₀ ≈ (k<sub>cat</sub>/K<sub>M</sub>)[E]₀[S]</code>; giá trị <code>8.0 × 10⁶ M⁻¹·s⁻¹</code> bằng <code>40%</code> của <code>k₁</code> (cứ 5 lần gặp gỡ có 2 lần tạo thẳng sản phẩm!), chứng tỏ enzyme đạt hiệu quả tiến hóa rất cao.</p>'
        },
        4: {
          howToThinkHtml: 'Khắc ghi nguyên lý <b>Kiểm soát động học (Kinetic Control)</b> của phản ứng song song không thuận nghịch: tỉ số nồng độ hai sản phẩm <code>[B]/[C] = k₁/k₂</code> là hằng số bất biến từ giây đầu tiên cho tới tận khi <code>t → ∞</code>!',
          theoryApplyHtml: 'Đối với hệ hai phản ứng <b>cùng bậc nhất</b> cạnh tranh song song và <b>không thuận nghịch</b> từ chung chất đầu <code>A</code> trong bình đẳng nhiệt – đẳng tích (với điều kiện biên chưa có sản phẩm lúc đầu <code>[B]₀ = [C]₀ = 0</code>), tốc độ tiêu thụ <code>A</code> tuân theo hằng số gộp <code>k<sub>tổng</sub> = k₁ + k₂</code>: tổng lượng sản phẩm tại thời điểm <code>t</code> là <code>[B]<sub>t</sub> + [C]<sub>t</sub> = [A]₀(1 − e<sup>−(k₁ + k₂)t</sup>)</code>, còn tỉ số chọn lọc <code>[B]<sub>t</sub> ÷ [C]<sub>t</sub> = k₁ ÷ k₂</code> giữ nguyên bất biến (lưu ý nếu hai nhánh khác bậc phản ứng theo <code>A</code> thì tỉ số sản phẩm sẽ biến thiên theo nồng độ <code>[A]</code>!).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu hai nhánh ở Bài 4 là <b>thuận nghịch</b> (có thể quay ngược về <code>A</code> khi để thời gian rất dài hoặc đun nóng), tỉ số <code>[B]/[C]</code> lúc <code>t → ∞</code> còn bằng <code>k₁/k₂</code> nữa không? (Đáp số: Lúc đầu ở thời gian ngắn vẫn bằng <code>k₁/k₂</code> — kiểm soát động học; nhưng khi <code>t → ∞</code> hệ chuyển sang <b>kiểm soát nhiệt động</b> với <code>[B]<sub>∞</sub> / [C]<sub>∞</sub> = K₁ / K₂ = exp[−(G°<sub>B</sub> − G°<sub>C</sub>)/RT]</code> ưu tiên sản phẩm bền hơn!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Sự chuyển pha từ Kiểm soát Động học sang Kiểm soát Nhiệt động:</b> Nếu hai nhánh trở thành thuận nghịch (<code>B ⇌ A ⇌ C</code>), tại thời điểm rất ngắn (<code>t → 0</code>, phản ứng nghịch chưa đáng kể) tỉ số <code>[B]/[C]</code> vẫn xấp xỉ <code>k₁/k₂ = 1.50</code>. Nhưng khi <code>t → ∞</code>, hệ tiến tới trạng thái cân bằng nhiệt động toàn cục nên tỉ số <b>KHÔNG còn bằng <code>k₁/k₂</code> nữa</b>!</li><li><b>Thiết lập tỉ số cân bằng lúc t → ∞:</b> Tại cân bằng có <code>[B]<sub>∞</sub> = K₁[A]<sub>∞</sub></code> và <code>[C]<sub>∞</sub> = K₂[A]<sub>∞</sub></code>.</li></ul><div class="math-block">Khi t → ∞ : &nbsp; <span class="m-frac"><span class="num">[B]<sub>∞</sub></span><span class="den">[C]<sub>∞</sub></span></span> = <span class="m-frac"><span class="num">K₁</span><span class="den">K₂</span></span> = exp(−<span class="m-frac"><span class="num">G°<sub>B</sub> − G°<sub>C</sub></span><span class="den">R · T</span></span>) ≠ <span class="m-frac"><span class="num">k₁</span><span class="den">k₂</span></span> &nbsp;(<b>Kiểm soát nhiệt động</b>)</div><p><b>Kiểm chứng hóa học:</b> Sản phẩm nào có mức năng lượng tự do Gibbs chuẩn thấp hơn (bền nhiệt động hơn) sẽ chiếm ưu thế áp đảo khi <code>t → ∞</code>, bất chấp rào hoạt hóa tạo ra nó cao hay thấp.</p>'
        }
      }
    },
    402: {
      theoryConditionsHtml: 'Phương trình Nernst dạng nồng độ giả định dung dịch loãng lý tưởng (hệ số hoạt độ <code>γ<sub>i</sub> = 1</code>) và áp suất khí bằng <code>1 bar</code>. Nếu phản ứng điện cực có mặt ion <code>H⁺</code> hoặc <code>OH⁻</code> (như <code>MnO₄⁻ + 8H⁺ + 5e ⇌ Mn²⁺ + 4H₂O</code> hay điện cực oxy <code>O₂ + 4H⁺ + 4e ⇌ 2H₂O</code>), thế điện cực phụ thuộc cực mạnh vào <b>pH của dung dịch</b> (giảm <code>0.0592 V</code> cho mỗi đơn vị pH khi tỉ lệ <code>H⁺ : e</code> là <code>1 : 1</code>)!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Giản đồ Pourbaix (đồ thị 2 chiều <code>E</code> theo <code>pH</code> xây dựng trực tiếp từ phương trình Nernst và <code>K<sub>sp</sub> / Kₐ</code>) là cẩm nang bắt buộc của kỹ sư chống ăn mòn tàu biển, đường ống dầu khí và thủy luyện pin xe điện tái chế.',
      problems: {
        1: {
          howToThinkHtml: 'Quy tắc kiểm tra dấu Nernst trong 2 giây: viết phương trình phản ứng tự xảy ra trong pin (<code>E°<sub>pin</sub> &gt; 0</code>). Nếu nồng độ sản phẩm tăng hoặc chất đầu giảm (<code>Q &gt; 1</code>), phản ứng yếu đi nên <code>E<sub>pin</sub> &lt; E°<sub>pin</sub></code>; ngược lại nếu <code>Q &lt; 1</code> thì <code>E<sub>pin</sub> &gt; E°<sub>pin</sub></code>!',
          theoryApplyHtml: 'Khi ghép bán phản ứng oxi hóa <code>Zn ⟶ Zn²⁺ + 2e</code> với bán phản ứng khử <code>Ag⁺ + 1e ⟶ Ag</code> theo bội chung nhỏ nhất <code>n = 2</code> electron trao đổi, cần phân biệt rạch ròi: năng lượng tự do Gibbs <code>ΔG° = −nFE°</code> là đại lượng quảng tính (nhân theo hệ số phương trình), nhưng thế điện cực chuẩn <code>E°</code> là <b>đại lượng cường độ</b> (<code>J/C = V</code>) nên giữ nguyên không đổi khi nhân đôi phương trình bạc, trong khi thương số phản ứng <code>Q = [Zn²⁺] ÷ [Ag⁺]²</code> bắt buộc bình phương nồng độ <code>[Ag⁺]</code> và gán hoạt độ đơn vị <code>a = 1</code> cho hai kim loại rắn nguyên chất.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu nhỏ thêm <code>NH₃</code> đặc dư vào riêng ngăn dương <code>Ag⁺</code> của pin Bài 1 để khóa <code>Ag⁺</code> thành phức <code>[Ag(NH₃)₂]⁺</code>, sức điện động của pin tăng hay giảm? (Đáp số: <code>[Ag⁺]</code> tự do giảm hàng chục triệu lần làm <code>Q</code> tăng vọt, khiến <code>E<sub>pin</sub></code> sụt giảm mạnh khoảng <code>0.43 V</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Hiệu ứng tạo phức bền làm tụt thế khử catot E(+):</b> Khi thêm <code>NH₃</code> đặc dư (ví dụ đạt <code>[NH₃] ≈ 1.0 M</code>) vào ngăn phải, ion <code>Ag⁺ (0.0100 M)</code> bị khóa gần như hoàn toàn thành phức <code>[Ag(NH₃)₂]⁺ (β₂ = 1.6 × 10⁷)</code>, kéo nồng độ tự do tụt xuống <code>[Ag⁺] = 0.0100 ÷ (1.6 × 10⁷ × 1.0²) = 6.25 × 10⁻¹⁰ M</code>!</li><li><b>Định lượng độ giảm sức điện động của pin:</b> Thế cực âm <code>Zn²⁺/Zn</code> giữ nguyên trong khi <code>Q = [Zn²⁺] ÷ [Ag⁺]²</code> tăng lên <code>(1.6 × 10⁷)²</code> lần.</li></ul><div class="math-block">ΔE<sub>pin</sub> = ΔE(+) = −0.0592 × log₁₀(1.6 × 10⁷) ≈ <b>−0.43 V</b> ⟹ <b>E<sub>pin</sub> giảm mạnh</b> (từ 1.462 V xuống ~1.036 V)</div><p><b>Kiểm chứng hóa học:</b> Ngược lại, nếu nhỏ <code>NH₃</code> đặc dư vào ngăn âm <code>Zn²⁺</code> (tạo <code>[Zn(NH₃)₄]²⁺</code> làm giảm <code>[Zn²⁺]</code> tự do và giảm <code>Q</code>) thì sức điện động của pin sẽ <b>tăng lên</b>!</p>'
        },
        2: {
          howToThinkHtml: 'Không bao giờ viết phương trình phân tử cho điện phân hỗn hợp có từ 2 muối trở lên! Hãy lập hai cột <b>Catot (−)</b> và <b>Anot (+)</b> song song, xếp hàng các ion theo thứ tự ưu tiên phóng điện rồi trừ dần vào tổng quỹ <code>n<sub>e</sub> = I·t / F</code>.',
          theoryApplyHtml: 'Điều kiện biên vật lý của bình điện phân dung dịch hỗn hợp trên <b>điện cực trơ có màng ngăn xốp</b> (ngăn khí <code>Cl₂</code> ở anot phản ứng phụ với <code>OH⁻</code> sinh ra ở catot tạo nước Javen!) với hiệu suất dòng Faraday <code>100%</code> là cả hai cực trao đổi cùng một tổng quỹ <code>n<sub>e</sub> = (I · t) ÷ F = 0.600 mol</code>, nhưng mốc chuyển sang điện phân nước ở hai cực hoàn toàn lệch pha nhau (Anot hết <code>Cl⁻</code> tại <code>0.24 mol e</code>, Catot hết <code>Cu²⁺</code> tại <code>0.40 mol e</code>). Độ giảm khối lượng dung dịch <code>Δm</code> chỉ cộng đúng kim loại bám cực (<code>Cu↓</code>) và các khí thoát khỏi pha lỏng (<code>Cl₂↑, O₂↑, H₂↑</code>).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu nhúng một thanh <code>Al</code> dư vào dung dịch thu được sau khi dừng điện phân ở Bài 2 (biết <code>Al</code> phản ứng hết với axit dư), thể tích khí <code>H₂</code> (đkc <code>24.79 L/mol</code>) thoát ra thêm là bao nhiêu? (Đáp số: Dung dịch cuối dư <code>0.36 − 0.20 = 0.16 mol H⁺</code> ⇒ sinh thêm <code>0.08 mol H₂ = 1.983 L</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Kiểm toán môi trường axit – bazơ của dung dịch sau 11,580 s (n<sub>e</sub> = 0.600 mol):</b> Ở catot, sau khi nhận <code>0.40 mol e</code> kết tủa hết <code>0.20 mol Cu²⁺</code>, còn <code>0.20 mol e</code> khử nước sinh <code>0.20 mol OH⁻</code>. Ở anot, sau khi nhường <code>0.24 mol e</code> hết <code>0.24 mol Cl⁻</code>, còn <code>0.36 mol e</code> oxi hóa nước sinh <code>0.36 mol H⁺</code>.</li><li><b>Trung hòa nội bộ và phản ứng với thanh Al dư:</b> Trộn dung dịch còn dư <code>n(H⁺)<sub>dư</sub> = 0.36 − 0.20 = 0.16 mol</code> (ứng với <code>0.08 mol H₂SO₄</code>); nhúng <code>Al</code> dư giải phóng <code>n(H₂) = ½ n(H⁺)<sub>dư</sub> = 0.080 mol</code>.</li></ul><div class="math-block">V(H₂, đkc) = 0.080 mol × 24.79 L/mol = <b>1.983 L</b> &nbsp;(≈ <b>1.98 L</b>)</div><p><b>Kiểm chứng hóa học:</b> Bảo toàn điện tích dung dịch cuối trước khi nhúng <code>Al</code>: <code>0.24 mol Na⁺ + 0.16 mol H⁺ = 0.40 mol (+) = 2 × 0.20 mol SO₄²⁻</code> khớp tuyệt đối 100%!</p>'
        },
        3: {
          howToThinkHtml: 'Khi gặp một điện cực kim loại nhúng trong dung dịch chứa anion tạo kết tủa (hoặc phối tử tạo phức) với chính cation kim loại đó (điện cực loại 2 như <code>Ag/AgCl/Cl⁻</code> hay <code>Hg/Hg₂Cl₂/Cl⁻</code> calomel), cách đơn giản và ít nhầm dấu nhất là dùng luôn cặp gốc <code>E°(Mⁿ⁺/M)</code> rồi thế nồng độ vết <code>[Mⁿ⁺] = K<sub>sp</sub> / [X⁻]ⁿ</code> vào!',
          theoryApplyHtml: 'Trong pin nồng độ đối xứng gồm hai điện cực bạc (một cực loại 1 <code>Ag⁺/Ag</code> và một cực loại 2 <code>Ag/AgCl(r)/Cl⁻</code> đo ở dòng bằng không trên vôn kế nội trở cao tại <code>25 °C</code>), thế chuẩn <code>E°(Ag⁺/Ag) = +0.800 V</code> tự động triệt tiêu hoàn toàn (<code>E°<sub>pin</sub> = 0 V</code>). Điều kiện hợp lệ để xấp xỉ <code>[Cl⁻]<sub>(−)</sub> ≈ C₀(KCl) = 0.100 M</code> trong <code>[Ag⁺]<sub>(−)</sub> = K<sub>sp</sub> ÷ [Cl⁻]<sub>(−)</sub></code> là hiệu ứng ion chung ép độ tan <code>AgCl</code> xuống siêu vết (<code>1.7 × 10⁻⁹ M ≪ 0.100 M</code>); đồng thời phản ứng toàn pin là <code>Ag⁺<sub>(+)</sub> + Cl⁻<sub>(−)</sub> ⟶ AgCl(r)</code> nên hai nồng độ <code>0.100 M</code> nhân nhau thành <code>10⁻²</code> chứ không khử nhau!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính thế điện cực chuẩn <code>E°(AgCl/Ag, Cl⁻)</code> ở <code>25 °C</code> từ <code>E°(Ag⁺/Ag) = +0.800 V</code> và <code>pK<sub>sp</sub> = 9.77</code> vừa đo được (Đáp số: <code>0.800 − 0.0592 × 9.77 = +0.222 V</code> — chính là thế chuẩn của điện cực tham chiếu bạc clorua phổ biến nhất trong mọi máy đo pH hiện đại!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Định nghĩa trạng thái chuẩn của điện cực loại 2 (Ag/AgCl/Cl⁻):</b> Thế chuẩn <code>E°(AgCl/Ag, Cl⁻)</code> ứng với bán phản ứng <code>AgCl(r) + 1e</code> <span class="chem-arrow"><span class="arr">⇌</span></span> <code>Ag(r) + Cl⁻(dd)</code> tại hoạt độ chuẩn <code>[Cl⁻] = 1.00 M</code>, nơi nồng độ bạc tự do bị khóa ở <code>[Ag⁺] = K<sub>sp</sub> ÷ 1.00 = K<sub>sp</sub> = 10<sup>−9.77</sup> M</code>.</li><li><b>Liên hệ Nernst với thế chuẩn cặp loại 1 E°(Ag⁺/Ag) = +0.800 V:</b></li></ul><div class="math-block">E°(AgCl/Ag, Cl⁻) = E°(Ag⁺/Ag) + 0.0592 · log₁₀ K<sub>sp</sub> = +0.800 − 0.0592 × 9.7703 = <b>+0.222 V</b></div><p><b>Kiểm chứng hóa học:</b> Giá trị <code>+0.222 V</code> (so với điện cực hiđro chuẩn SHE ở <code>25 °C</code>) trùng khít sổ tay điện hóa quốc tế cho điện cực tham chiếu Bạc – Bạc Clorua tích hợp trong các đầu dò đo <code>pH</code> hiện đại.</p>'
        },
        4: {
          howToThinkHtml: 'Vẽ sơ đồ tia số oxi hóa giảm dần từ trái sang phải (Latimer): <code>Cu²⁺ —(+0.153 V)→ Cu⁺ —(E°ₓ)→ Cu⁰</code>, và mũi tên bắc cầu ở dưới từ <code>Cu²⁺ —(+0.340 V)→ Cu⁰</code>. Ghi số electron lên từng mũi tên và viết phương trình "tích độ dài × thế": <code>1×0.153 + 1×E°ₓ = 2×0.340</code>!',
          theoryApplyHtml: 'Trên giản đồ thế khử chuẩn <b>Latimer</b>, các thế điện cực <code>E°</code> không được cộng trừ trực tiếp khi khác số electron trao đổi vì chỉ có năng lượng tự do Gibbs <code>ΔG° = −nFE°</code> là hàm trạng thái, dẫn tới quy tắc cộng tích điện lượng Luther <code>n<sub>tổng</sub>E°<sub>tổng</sub> = n₁E°₁ + n₂E°₂</code>. Dấu hiệu nhiệt động cần và đủ để tiểu phân trung gian tự phân hủy là <b><code>E°<sub>phải</sub> (+0.527 V) &gt; E°<sub>trái</sub> (+0.153 V)</code></b>; và khi áp dụng <code>log₁₀ K = n<sub>pư</sub> · ΔE° ÷ 0.0592</code> cho phương trình <code>2Cu⁺ ⇌ Cu²⁺ + Cu</code>, phải xác định đúng chỉ có <b><code>n<sub>pư</sub> = 1</code></b> electron truyền từ 1 ion <code>Cu⁺</code> sang 1 ion <code>Cu⁺</code> kia!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Vì sao <code>Cu⁺</code> không bền trong nước tạo <code>CuSO₄ + Cu</code>, nhưng khi có mặt ion <code>I⁻</code> thì ngược lại chính <code>Cu²⁺</code> lại oxi hóa <code>I⁻</code> để về hết kết tủa bền <code>CuI↓</code> của đồng(I)? (Đáp số: Kết tủa <code>CuI</code> có <code>K<sub>sp</sub> ≈ 10⁻¹²</code> cực nhỏ kéo nồng độ <code>[Cu⁺]</code> tự do tụt sâu, đảo ngược chiều thế khử <code>E°(Cu²⁺/CuI)</code> lên tới <code>+0.86 V &gt; E°(I₂/I⁻) = +0.54 V</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Sự đảo chiều thế khử do kết tủa CuI siêu ít tan (K<sub>sp</sub> ≈ 1.0 × 10⁻¹²):</b> Khi có mặt <code>I⁻ (1 M)</code>, ion <code>Cu⁺</code> sinh ra bị khóa ngay vào mạng tinh thể rắn cộng hóa trị phân cực <code>CuI↓</code> làm nồng độ tự do <code>[Cu⁺]</code> tụt xuống <code>~10⁻¹² M</code>, nâng thế khử của bán phản ứng <code>Cu²⁺ + I⁻ + 1e</code> <span class="chem-arrow"><span class="arr">⇌</span></span> <code>CuI↓</code> tăng vọt lên theo phương trình Nernst:</li><li><b>So sánh với thế chuẩn cặp I₂/I⁻ (+0.536 V):</b></li></ul><div class="math-block">E°(Cu²⁺, I⁻/CuI) = E°(Cu²⁺/Cu⁺) − 0.0592 · log₁₀ K<sub>sp</sub>(CuI) ≈ +0.153 + 0.0592 × 12 = <b>+0.863 V &gt; +0.54 V</b></div><p><b>Kiểm chứng hóa học:</b> Vì <code>+0.863 V &gt; +0.536 V</code>, phản ứng <code>2Cu²⁺ + 4I⁻</code> <span class="chem-arrow"><span class="arr">⟶</span></span> <code>2CuI↓(trắng) + I₂</code> tự diễn biến hoàn toàn (nền tảng của phép chuẩn độ iot – thiosunfat định lượng đồng!).</p>'
        }
      }
    },
    404: {
      theoryConditionsHtml: 'Trong các bài toán tích số tan nâng cao của VChO &amp; IChO, phải luôn kiểm tra <b>các cân bằng phụ cạnh tranh</b> của cả cation lẫn anion với dung môi nước: anion của axit yếu (<code>S²⁻, CO₃²⁻, PO₄³⁻, CN⁻, F⁻, CrO₄²⁻</code>) sẽ bị proton hóa theo pH; còn cation kim loại điện tích cao (<code>Fe³⁺, Al³⁺, Bi³⁺, Hg²⁺</code>) lại bị thủy phân tạo phức hiđroxo nếu không có axit dư giữ pH thấp!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Liệu pháp giải độc kim loại nặng (như ngộ độc Chì, Thủy ngân, Đồng trong bệnh Wilson) sử dụng các phối tử đa càng tạo phức vòng càng cua siêu bền như <code>CaNa₂EDTA</code> hay <code>D-penicillamine</code> (<code>log β &gt; 18</code>) để hòa tan và kéo sạch các cặn kim loại độc ra khỏi mô cơ thể qua đường thận.',
      problems: {
        1: {
          howToThinkHtml: 'Quy trình 3 bước chuẩn cho mọi bài toán kết tủa phân đoạn 2 ion <code>X, Y</code> bằng thuốc thử <code>R</code>: (1) Tính <code>[R]₁</code> để <code>X</code> bắt đầu kết tủa và <code>[R]₂</code> để <code>Y</code> bắt đầu kết tủa; (2) Chất nào có <code>[R]</code> nhỏ hơn sẽ kết tủa trước; (3) Thay giá trị <code>[R]</code> lớn hơn vào <code>K<sub>sp</sub></code> của chất kết tủa trước để biết lượng còn sót!',
          theoryApplyHtml: 'Tuyệt đối không so sánh trực tiếp trị số thô của <code>K<sub>sp</sub>(AgCl) = 1.80 × 10⁻¹⁰ (M²)</code> với <code>K<sub>sp</sub>(Ag₂CrO₄) = 1.00 × 10⁻¹² (M³)</code> vì hai muối <b>khác hẳn kiểu hợp thức và thứ nguyên</b>! Quy tắc bắt buộc là quy về ngưỡng nồng độ thuốc thử <code>[Ag⁺]</code> (muối <code>1:1</code> không khai căn cho <code>1.80 × 10⁻⁹ M</code>, muối <code>2:1</code> khai căn bậc hai cho <code>1.00 × 10⁻⁵ M</code>); đồng thời thực nghiệm chuẩn độ Mohr đòi hỏi môi trường <code>6.5 ≤ pH ≤ 9.0</code> (tránh <code>pH &lt; 6.5</code> proton hóa <code>CrO₄²⁻ → HCrO₄⁻/Cr₂O₇²⁻</code> và tránh <code>pH &gt; 9.0</code> tạo kết tủa <code>Ag₂O</code>!).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Muốn điểm xuất hiện kết tủa <code>Ag₂CrO₄</code> trùng khít 100% với điểm tương đương lý thuyết của phép chuẩn độ <code>NaCl</code> (nơi <code>[Ag⁺] = [Cl⁻] = √K<sub>sp</sub>(AgCl) = 1.342 × 10⁻⁵ M</code>), nồng độ chỉ thị <code>[CrO₄²⁻]</code> tại điểm tương đương phải được pha bằng bao nhiêu? (Đáp số: <code>[CrO₄²⁻] = 1.00×10⁻¹² ÷ (1.80×10⁻¹⁰) = 5.56 × 10⁻³ M</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Xác định nồng độ [Ag⁺] tại đúng điểm tương đương lý thuyết:</b> Tại điểm tương đương khi lượng <code>Ag⁺</code> thêm vào vừa bằng lượng <code>Cl⁻</code> ban đầu, dung dịch chính là dung dịch bão hòa của <code>AgCl</code> nguyên chất nên <code>[Ag⁺]<sub>tđ</sub> = [Cl⁻]<sub>tđ</sub> = √K<sub>sp</sub>(AgCl) = √(1.80 × 10⁻¹⁰) = 1.3416 × 10⁻⁵ M</code>.</li><li><b>Giải nồng độ chỉ thị [CrO₄²⁻] lý tưởng để Ag₂CrO₄ vừa chớm kết tủa tại [Ag⁺]<sub>tđ</sub>:</b></li></ul><div class="math-block">[CrO₄²⁻]<sub>lý tưởng</sub> = <span class="m-frac"><span class="num">K<sub>sp</sub>(Ag₂CrO₄)</span><span class="den">[Ag⁺]<sub>tđ</sub>²</span></span> = <span class="m-frac"><span class="num">1.00 × 10⁻¹²</span><span class="den">1.80 × 10⁻¹⁰</span></span> = <b>5.56 × 10⁻³ M</b> &nbsp;(tức 5.56 mM)</div><p><b>Kiểm chứng hóa học:</b> Trong thực hành chuẩn độ Mohr thực tế, ở nồng độ <code>5.56 mM</code> màu vàng của <code>CrO₄²⁻</code> hơi đậm che khuất sắc đỏ gạch đầu tiên nên người ta thường pha loãng hơn (<code>~2–5 mM</code>) kèm chuẩn độ mẫu trắng (<i>blank titration</i>) để trừ sai số chỉ thị!</p>'
        },
        2: {
          howToThinkHtml: 'Khi nhân hai hằng số cân bằng <code>K = K<sub>sp</sub> · β₂</code>, hãy nhìn giá trị của <code>K</code> ngay lập tức: nếu <code>K ≪ 1</code> (như <code>2.88 × 10⁻³</code> ở đây) nghĩa là phản ứng hòa tan <b>không tự chạy hết theo tỉ lệ hợp thức 1:2</b> mà cần một lượng lớn phối tử tự do nằm dư lúc cân bằng!',
          theoryApplyHtml: 'Khi tổ hợp cân bằng tan với cân bằng tạo phức <code>AgCl(r) + 2NH₃ ⇌ [Ag(NH₃)₂]⁺ + Cl⁻</code> có hằng số nhỏ <code>K = K<sub>sp</sub> · β₂ = 2.88 × 10⁻³ ≪ 1</code>, phản ứng không tự chạy hoàn toàn theo tỉ lệ hợp thức <code>1 : 2</code> mà đòi hỏi một nền phối tử tự do dư lớn (<code>[NH₃]<sub>cb</sub> = 0.559 M</code>) để giữ tích số ion dưới ngưỡng bão hòa. Tại đúng ranh giới vừa tan hết hạt rắn <code>AgCl</code> cuối cùng, bắt buộc phải thỏa mãn đồng thời phương trình cân bằng <code>S² ÷ [NH₃]<sub>cb</sub>² = K</code> (với <code>[Ag⁺]<sub>tự do</sub> ≈ 6 × 10⁻⁹ M ≪ S</code>) và phương trình <b>bảo toàn phối tử</b> <code>C₀(NH₃) = [NH₃]<sub>cb</sub> + 2 · [[Ag(NH₃)₂]⁺]</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Thay <code>AgCl</code> bằng <code>0.0300 mol AgI</code> (<code>K<sub>sp</sub> = 8.5 × 10⁻¹⁷</code>) thì cần dung dịch <code>NH₃</code> nồng độ bao nhiêu mới hòa tan hết trong <code>1.00 L</code>? (Đáp số: <code>K = 1.36 × 10⁻⁹ ⇒ [NH₃] ≈ 813 M</code> — vượt xa nồng độ <code>NH₃</code> đặc bão hòa <code>~15 M</code>, chứng minh định lượng vì sao <code>AgI</code> hoàn toàn không tan trong <code>NH₃</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Tính hằng số cân bằng hòa tan AgI trong NH₃:</b> Tổ hợp <code>AgI(r) + 2NH₃</code> <span class="chem-arrow"><span class="arr">⇌</span></span> <code>[Ag(NH₃)₂]⁺ + I⁻</code> có hằng số cân bằng cực nhỏ <code>K = K<sub>sp</sub>(AgI) × β₂ = (8.5 × 10⁻¹⁷) × (1.60 × 10⁷) = 1.36 × 10⁻⁹</code>.</li><li><b>Nồng độ NH₃ tối thiểu lý thuyết để hòa tan S = 0.0300 M AgI:</b> Từ <code>S ÷ [NH₃]<sub>cb</sub> = √K = 3.688 × 10⁻⁵</code> suy ra <code>[NH₃]<sub>cb</sub> = 0.0300 ÷ (3.688 × 10⁻⁵) = 813.5 M</code>.</li></ul><div class="math-block">C₀(NH₃) = 813.5 + 2(0.0300) ≈ <b>814 M</b> &nbsp;(vượt xa giới hạn bão hòa vật lý của NH₃ đặc ~15 M!)</div><p><b>Kiểm chứng hóa học:</b> Con số phi vật lý <code>814 M</code> chứng minh định lượng vì sao <code>AgCl</code> tan dễ trong <code>NH₃</code> loãng, <code>AgBr</code> chỉ tan trong <code>NH₃</code> đặc, còn <code>AgI</code> hoàn toàn không tan trong <code>NH₃</code> ở mọi nồng độ (muốn hòa tan <code>AgI</code> phải dùng phối tử mạnh hơn như <code>CN⁻</code> hoặc <code>S₂O₃²⁻</code>!).</p>'
        },
        3: {
          howToThinkHtml: 'Phân biệt cực kỹ 2 dạng đề: Dạng A (như Bài 3) là hòa tan vào <b>dung dịch đệm có pH cố định sẵn</b> (khi đó <code>[H⁺]</code> là hằng số đã biết, giải một dòng ra <code>S</code>); Dạng B là hòa tan vào dung dịch axit mạnh loãng chưa đệm (như <code>HCl 10⁻³ M</code>) — khi đó chính <code>F⁻</code> tan ra sẽ ăn bớt <code>H⁺</code> làm pH tăng lên nên phải viết thêm phương trình bảo toàn proton!',
          theoryApplyHtml: 'Điều kiện biên then chốt khi hòa tan muối ít tan của axit yếu <code>MA₂</code> (<code>CaF₂</code>) vào <b>dung dịch đệm có đệm năng lớn ghim cố định pH</b> là nồng độ cân bằng <code>[H⁺] = 10<sup>−pH</sup> = 1.00 × 10⁻³ M</code> được khóa không đổi (khác hẳn hòa tan vào axit loãng không đệm nơi <code>F⁻</code> ăn bớt <code>H⁺</code>!). Ghép bảo toàn hợp thức tổng flo <code>C<sub>F</sub> = [F⁻] + [HF] = [F⁻](1 + [H⁺]/Kₐ) = 2S</code> vào <code>K<sub>sp</sub> = [Ca²⁺][F⁻]² = 4S³ ÷ (1 + [H⁺]/Kₐ)²</code> cho hệ số khuếch đại độ tan tổng quát của mọi muối <code>MA₂</code> là <code>S ÷ S₀ = (1 + [H⁺]/Kₐ)<sup>2/3</sup></code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Hãy tính độ tan mol cân bằng <code>S</code> của khoáng vật fluorite <code>CaF₂</code> trong dung dịch đệm cố định ở <code>pH = 2.00</code> (<code>25 °C</code>) và giải thích vì sao kem đánh răng chứa ion <code>F⁻</code> giúp men răng chống ăn mòn axit vượt trội (Đáp số: Tại <code>pH = 2.00</code>, <code>1 + 10⁻² / (6.5×10⁻⁴) = 16.385 ⇒ S = ∛(3.9×10⁻¹¹ × 16.385² / 4) = 1.38 mmol/L</code> — tăng gấp <code>6.4</code> lần; ion <code>F⁻</code> thay thế nhóm <code>OH⁻</code> dễ bị proton hóa của hydroxyapatite thành fluorapatite bền axit hơn hẳn!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Tính hệ số proton hóa của F⁻ ở đệm pH = 2.00 ([H⁺] = 1.00 × 10⁻² M):</b> Với <code>Kₐ(HF) = 6.50 × 10⁻⁴</code>, thừa số phân bố phụ là <code>α<sub>F(H)</sub> = 1 + ([H⁺] ÷ Kₐ) = 1 + (1.00 × 10⁻² ÷ 6.50 × 10⁻⁴) = 16.3846</code>.</li><li><b>Tính độ tan mol S của CaF₂ ở pH = 2.00:</b> Thay <code>[Ca²⁺] = S</code> và <code>[F⁻] = 2S ÷ α<sub>F(H)</sub></code> vào <code>K<sub>sp</sub> = 3.90 × 10⁻¹¹</code>.</li></ul><div class="math-block">S = ∛[<span class="m-frac"><span class="num">3.90 × 10⁻¹¹ × (16.3846)²</span><span class="den">4</span></span>] = 1.378 × 10⁻³ M ≈ <b>1.38 mmol/L</b> &nbsp;(gấp 6.4 lần độ tan trong nước nguyên chất!)</div><p><b>Kiểm chứng hóa học:</b> Men răng tự nhiên là <i>hydroxyapatite</i> <code>Ca₅(PO₄)₃OH</code> dễ bị axit vi khuẩn hòa tan do nhóm <code>OH⁻</code> có tính bazơ rất mạnh (<code>pK<sub>b</sub> = 0</code>); ion <code>F⁻</code> chuyển bề mặt men thành <i>fluorapatite</i> <code>Ca₅(PO₄)₃F</code> có cả <code>K<sub>sp</sub></code> nhỏ hơn lẫn <code>F⁻</code> ít bị proton hóa hơn hẳn <code>OH⁻</code>!</p>'
        },
        4: {
          howToThinkHtml: 'Vẽ trục ngang <code>pH</code> từ <code>0</code> đến <code>14</code> và đánh dấu 4 mốc: <code>[Fe bắt đầu: 2.00] === [Fe xong (10⁻⁶ M): 3.33] ---------- CỬA SỔ TÁCH SẠCH ---------- [Mg bắt đầu: 9.00] === [Mg xong: 10.5]</code>. Bức tranh trục số giúp không bao giờ lấy nhầm mốc!',
          theoryApplyHtml: 'Để tách chọn lọc định lượng hoàn toàn cation <code>Fe³⁺</code> khỏi dung dịch chứa <code>Mg²⁺</code> mà không làm thất thoát <code>Mg²⁺</code>, hai biên của cửa sổ hoạt động <code>pH<sub>min</sub> ≤ pH &lt; pH<sub>max</sub></code> phải áp dụng hai tiêu chuẩn nồng độ bất đối xứng: cận dưới <code>pH<sub>min</sub> = 3.33</code> phải tính tại ngưỡng <b>kết tủa hoàn toàn</b> theo quy chuẩn Hóa phân tích quốc tế (<code>[Fe³⁺]<sub>còn lại</sub> = 1.00 × 10⁻⁶ M</code>, không lấy mốc mới chớm vẩn đục <code>pH = 2.00</code>!), còn cận trên <code>pH<sub>max</sub> = 9.00</code> phải tính tại ngưỡng <b>vừa chạm bão hòa</b> của nồng độ gốc nguyên vẹn <code>[Mg²⁺]₀ = 0.100 M</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Có thể tách hoàn toàn <code>Fe²⁺ 0.010 M</code> (<code>K<sub>sp</sub>(Fe(OH)₂) = 8.0 × 10⁻¹⁶</code>) khỏi <code>Mg²⁺ 0.100 M</code> chỉ bằng cách chỉnh pH không? (Đáp số: <code>Fe²⁺</code> kết tủa hoàn toàn tại <code>[OH⁻] = √(8×10⁻¹⁶ / 10⁻⁶) = 2.83×10⁻⁵ M → pH = 9.45 &gt; 9.00</code> — hai vùng chồng lấn nhau nên <b>không tách sạch được</b> nếu không oxi hóa <code>Fe²⁺</code> lên <code>Fe³⁺</code> trước bằng <code>H₂O₂</code> hoặc <code>HNO₃</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Tính ngưỡng pH cần thiết để kết tủa hoàn toàn Fe²⁺ ([Fe²⁺]<sub>sót</sub> ≤ 1.00 × 10⁻⁶ M):</b> Từ <code>K<sub>sp</sub>(Fe(OH)₂) = 8.0 × 10⁻¹⁶</code>, ta có <code>[OH⁻]<sub>min</sub> = √(8.0 × 10⁻¹⁶ ÷ 1.0 × 10⁻⁶) = 2.828 × 10⁻⁵ M ⇒ pOH = 4.55 ⇒ pH<sub>min</sub>(Fe²⁺) = 14.00 − 4.55 = 9.45</code>.</li><li><b>Đối chiếu với ngưỡng bắt đầu kết tủa Mg(OH)₂ (pH<sub>max</sub> = 9.00 từ Bài 4):</b></li></ul><div class="math-block">pH<sub>hoàn toàn</sub>(Fe²⁺) = <b>9.45 &gt; pH<sub>bắt đầu</sub>(Mg²⁺) = 9.00</b> ⟹ <b>KHÔNG thể tách sạch bằng chỉnh pH đơn thuần!</b></div><p><b>Kiểm chứng hóa học:</b> Khi nâng <code>pH</code> vượt quá <code>9.00</code> để ép nốt <code>Fe²⁺</code> xuống dưới <code>10⁻⁶ M</code> thì <code>Mg(OH)₂</code> đã đồng kết tủa hàng loạt; vì vậy quy trình thủy luyện bắt buộc phải sục khí/thêm <code>H₂O₂</code> hoặc <code>HNO₃</code> oxi hóa <code>Fe²⁺ → Fe³⁺</code> rồi tách sạch ở <code>pH ≈ 4–5</code>!</p>'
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
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính điểm đẳng điện <code>pI</code> xấp xỉ của hexapeptit <code>X = Val–Phe–Lys–Ala–Glu–Gly</code> biết phân tử chứa 1 nhóm <code>–NH₂</code> đầu N (<code>pKₐ ≈ 8.0</code>), 1 nhóm <code>–NH₂</code> nhánh <code>Lys</code> (<code>pKₐ ≈ 10.5</code>), 1 nhóm <code>–COOH</code> đầu C (<code>pKₐ ≈ 3.2</code>) và 1 nhóm <code>–COOH</code> nhánh <code>Glu</code> (<code>pKₐ ≈ 4.3</code>): (Đáp số: Dạng lưỡng cực trung hòa điện nằm giữa nấc mất proton của <code>Glu (4.3)</code> và đầu N <code>(8.0)</code> ⇒ <code>pI = ½(4.3 + 8.0) ≈ 6.15</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Lập bảng điện tích ròng của hexapeptit X theo sự mất dần proton từ môi trường rất axit:</b> Ở <code>pH ≪ 3</code>, dạng proton hóa tối đa <code>H₄X²⁺</code> (hai nhóm <code>–COOH</code> trung hòa, hai nhóm <code>–NH₃⁺</code> của đầu N và nhánh <code>Lys</code> mang điện <code>+2</code>). Qua <code>pKₐ₁ = 3.2</code> (đầu C) thành <code>H₃X⁺ (+1)</code>; qua <code>pKₐ₂ = 4.3</code> (nhánh <code>Glu</code>) thành dạng lưỡng cực trung hòa <b><code>H₂X⁰ (điện tích = 0)</code></b>; qua <code>pKₐ₃ = 8.0</code> (đầu N) thành <code>HX⁻ (−1)</code>.</li><li><b>Lấy trung bình cộng hai hằng số pKₐ kẹp sát hai bên dạng trung hòa điện H₂X⁰:</b></li></ul><div class="math-block">pI = <span class="m-frac"><span class="num">pKₐ(Glu) + pKₐ(NH₃⁺ đầu N)</span><span class="den">2</span></span> = <span class="m-frac"><span class="num">4.3 + 8.0</span><span class="den">2</span></span> = <b>6.15</b></div><p><b>Kiểm chứng hóa học:</b> Tuyệt đối không cộng trung bình cả 4 giá trị <code>pKₐ</code> (sẽ ra sai <code>6.50</code>): điểm đẳng điện <code>pI</code> chỉ quyết định bởi hai nấc phân li trực tiếp sinh ra và tiêu thụ dạng trung hòa điện <code>H₂X⁰</code>!</p>'
        },
        2: {
          howToThinkHtml: 'Gặp bài toán trộn 2 dạng đồng phân cân bằng có góc quay cực biết trước: dùng ngay sơ đồ đường chéo trên trục số <code>[18.7° ——— 52.7° ——————— 112.2°]</code>: chất nào có góc quay cực gần <code>52.7°</code> hơn thì chất đó chiếm tỉ lệ nhiều hơn (<code>52.7</code> gần <code>18.7</code> hơn nên dạng <code>β</code> chắc chắn <code>&gt; 50%</code>)!',
          theoryApplyHtml: 'Liên kết với nhiệt động học: từ tỉ số cân bằng <code>K = [β]/[α] = 59.5 / 34.0 = 1.750</code>, ta tính được luôn độ chênh năng lượng tự do chuẩn giữa hai anome trong nước là <code>ΔG° = −RT ln(1.750) = −1.39 kJ/mol</code> nghiêng về dạng <code>β</code>!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Vì sao ở trạng thái tự do trong dung môi ít phân cực (có hiệu ứng anomeric lập thể điện tử mạnh giữa cặp e oxy vòng với <code>σ*(C1–X)</code>), các dẫn xuất glucopiranozyl halogenua lại ưu tiên dạng <code>α</code> (axial) hơn dạng <code>β</code>, nhưng trong dung dịch nước thì dạng <code>β-D-glucozơ</code> (equatorial) lại bền hơn? (Đáp số: Nước solvát hóa tạo liên kết hiđro cực mạnh với <code>β-OH</code> nằm chìa thoáng ở biên equatorial, lấn át hiệu ứng anomeric nội phân tử!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Bản chất hiệu ứng Anomeric trong dung môi ít phân cực:</b> Ở các dẫn xuất glucopiranozyl halogenua <code>C1–X</code> (<code>X = Cl, Br, OAc</code>), orbital phản liên kết <code>σ*(C1–X)</code> nằm ở vị trí <i>axial</i> của anome <code>α</code> có hướng song song đối trục hoàn hảo để nhận mật độ electron siêu liên hợp từ cặp tự do <code>n<sub>p</sub></code> của nguyên tử oxy trong vòng (<code>n<sub>O</sub> → σ*<sub>C1–X</sub></code>), đồng thời hai mômen lưỡng cực trái hướng tự triệt tiêu lực đẩy tĩnh điện.</li><li><b>Sự đảo chiều bởi solvát hóa liên kết hiđro của nước:</b></li></ul><div class="math-block">Dung môi ít phân cực: <b>ưu tiên α (hiệu ứng anomeric n<sub>O</sub> → σ*)</b> &nbsp;;&nbsp; Trong nước: <b>ưu tiên β (63.6%, solvát hóa H₂O lấn át!)</b></div><p><b>Kiểm chứng hóa học:</b> Trong nước phân cực cao (<code>ε ≈ 80</code>), hiệu ứng tĩnh điện nội phân tử bị che chắn mạnh, trong khi nhóm <code>β-OH</code> ở vị trí <i>equatorial</i> thoáng lập thể tạo mạng liên kết hiđro bền hơn với nước và tránh hoàn toàn tương tác đẩy <i>1,3-diaxial</i>.</p>'
        },
        3: {
          howToThinkHtml: 'Khi gặp bài toán hỗn hợp hoặc peptit chứa <code>Glu / Asp / Lys</code> tác dụng với <code>NaOH</code> hoặc <code>HCl</code>, cách an toàn và nhanh gấp đôi lập phương trình peptit là <b>quy thẳng về các muối đầu cuối</b> (<code>GlyNa, AlaNa, GluNa₂</code> + kiềm dư) dựa trên bảo toàn từng gốc amino axit và bảo toàn nguyên tố Natri!',
          theoryApplyHtml: 'Trong phản ứng thủy phân kiềm hoàn toàn một <code>n</code>-peptit mạch hở, cứ cắt <code>(n − 1)</code> liên kết peptit tiêu tốn <code>(n − 1) H₂O</code> nhưng trung hòa <code>n</code> đầu C giải phóng <code>n H₂O</code> (tức peptit chỉ gồm amino axit đơn chức luôn tách ròng đúng <code>1 H₂O</code>); mỗi nhóm chức axit mạch nhánh dôi thêm (như <code>–COOH</code> nhánh của <code>Glu, Asp</code> hay <code>–OH</code> phenol của <code>Tyr</code>) sẽ ăn thêm <code>1 NaOH</code> và sinh thêm <code>1 H₂O</code> bay hơi khi cô cạn! Kiểm toán bảo toàn Natri chốt tức khắc: <code>0.20 GlyNa + 0.20 AlaNa + 0.10 GluNa₂ (0.20 Na) + 0.10 NaOH<sub>dư</sub> = 0.70 mol Na</code>.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu thay <code>0.700 mol NaOH</code> ở Bài 3 bằng dung dịch chứa <code>0.700 mol HCl</code> dư rồi cô cạn nhẹ (giả sử <code>HCl</code> dư bay hơi hết khi làm khô chân không), khối lượng muối amoni clorua khan thu được là bao nhiêu? (Đáp số: Cả 5 gốc chỉ có đúng 5 nhóm <code>–NH₂</code> nhận <code>0.500 mol HCl</code>, cộng thêm <code>0.400 mol H₂O</code> thủy phân 4 liên kết peptit: <code>m = 40.30 + 0.400×18 + 0.500×36.5 = 65.75 g</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Phân tích tỉ lượng thủy phân axit của pentapeptit P = (Gly)₂(Ala)₂(Glu) (0.100 mol, M = 403.0 g/mol):</b> Thủy phân hoàn toàn <code>4</code> liên kết peptit gắn cố định <code>4 × 0.100 = 0.400 mol H₂O</code> vào khung amino axit.</li><li><b>Đếm số nhóm bazơ nhận HCl (chú ý Glu chỉ có 1 nhóm –NH₂!):</b> Khác với kiềm (nơi <code>Glu</code> ăn 2 <code>NaOH</code>), trong axit <code>HCl</code> cả 5 gốc amino axit đều chỉ có đúng <code>1</code> nhóm <code>–NH₂</code> mỗi gốc, nên <code>0.100 mol P</code> chỉ gắn tối đa <code>5 × 0.100 = 0.500 mol HCl</code> (còn <code>0.200 mol HCl</code> dư bay hơi hết khi làm khô chân không).</li></ul><div class="math-block">m<sub>muối clorua khan</sub> = m<sub>P</sub> + m(H₂O<sub>pư</sub>) + m(HCl<sub>pư</sub>) = 40.30 + 0.400 × 18.0 + 0.500 × 36.5 = <b>65.75 g</b></div><p><b>Kiểm chứng hóa học:</b> Cộng trực tiếp từng muối <code>0.200 mol Gly·HCl (111.5) + 0.200 mol Ala·HCl (125.5) + 0.100 mol Glu·HCl (183.5) = 22.30 + 25.10 + 18.35 = 65.75 g</code> khớp tuyệt đối!</p>'
        },
        4: {
          howToThinkHtml: 'Trong bài toán dây chuyền sản xuất hóa dược theo tấn hoặc kilôgam, mẹo giữ đơn vị trong sáng nhất là dùng <b>kilomol (<code>kmol</code>)</b> đi cặp với <b>kilôgam (<code>kg</code>)</b> — mọi con số phân tử khối <code>134, 206</code> giữ nguyên y hệt như tính gam và mol mà không cần nhân chia <code>10³</code> hay <code>10⁶</code>!',
          theoryApplyHtml: 'Theo dõi một "nhãn nguyên tố hoặc khung vòng bảo toàn" (ở đây là vòng benzen <code>C₆H₄</code>: 1 mol chất đầu có 1 vòng benzen → 1 mol Ibuprofen có 1 vòng benzen) giúp bỏ qua hoàn toàn khối lượng phân tử của các chất trung gian!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Ibuprofen có 1 nguyên tử cacbon bất đối ở vị trí α cạnh nhóm <code>–COOH</code>, trong đó chỉ có đồng phân <code>(S)-(+)-Ibuprofen</code> có hoạt tính kháng viêm tức thì (cơ thể người có enzyme isomerase tự chuyển chậm dạng <code>(R)</code> sang <code>(S)</code>!). Hãy xác định cấu hình <code>(S)</code> theo thứ tự ưu tiên CIP của 4 nhóm gắn vào <code>C*</code>: (Đáp số: <code>–COOH (1) &gt; –C₆H₄CH₂CH(CH₃)₂ (2) &gt; –CH₃ (3) &gt; –H (4)</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Xếp hạng ưu tiên Cahn–Ingold–Prelog (CIP) quanh tâm C* (vị trí C2 của Ibuprofen):</b> Tâm <code>C*</code> gắn 4 nhóm <code>–COOH</code>, <code>–C₆H₄–CH₂CH(CH₃)₂</code>, <code>–CH₃</code> và <code>–H</code>. Nhóm <code>–H (Z = 1)</code> có hạng thấp nhất <code>#4</code>. Ba nhóm còn lại đều gắn qua nguyên tử <code>C (Z = 6)</code> nên xét tiếp tập nguyên tử ở lớp liên kết thứ hai:</li><li><b>So sánh bộ ba nguyên tử ảo lớp 2:</b> <code>–COOH</code> có <code>C(O,O,O)</code> đạt hạng <code>#1</code>; vòng thơm <code>–C₆H₄R</code> có <code>C(C,C,C)</code> đạt hạng <code>#2</code>; metyl <code>–CH₃</code> có <code>C(H,H,H)</code> đạt hạng <code>#3</code>.</li></ul><div class="math-block">Thứ tự CIP: <b>–COOH (1) &gt; –C₆H₄CH₂CH(CH₃)₂ (2) &gt; –CH₃ (3) &gt; –H (4)</b> &nbsp;(quay 1 → 2 → 3 ngược chiều kim đồng hồ khi –H hướng ra xa ⇒ <b>(S)</b>)</div><p><b>Kiểm chứng hóa học:</b> Dược phẩm <i>Dexibuprofen</i> lưu hành lâm sàng chính là đồng phân <code>(S)-(+)-Ibuprofen</code> tinh khiết quang học, giúp giảm một nửa liều uống và phát huy tác dụng giảm đau nhanh hơn dạng racemic.</p>'
        }
      }
    },
    407: {
      theoryConditionsHtml: 'Điều kiện tiên quyết để phản ứng Diels–Alder <code>[4+2]</code> xảy ra thuận lợi dưới kích thích nhiệt: (1) Đien liên hợp bắt buộc phải quay được về cấu dạng phẳng <b><i>s-cis</i></b> (các đien bị khóa cứng ở cấu dạng <i>s-trans</i> ngoài vòng không thể đóng vòng <code>[4+2]</code>, trong khi đien bị khóa cứng ở cấu dạng <i>s-cis</i> như <i>xiclopenta-1,3-đien</i> hay <i>furan</i> phản ứng cực nhanh ngay ở nhiệt độ phòng!); (2) Trong phản ứng nhu cầu điện tử thường (<i>Normal Electron-Demand Diels–Alder</i>), nhóm đẩy electron (<code>–OCH₃, –OSiMe₃</code> như đien Danishefsky) nâng mức <code>HOMO</code> của đien và nhóm hút electron (<code>–CHO, –CN, –COOR</code>) hạ mức <code>LUMO</code> của đienophin giúp thu hẹp khe năng lượng <code>ΔE<sub>HOMO–LUMO</sub></code>.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Phản ứng đóng vòng <i>Bioorthogonal Inverse-Electron-Demand Diels–Alder</i> (<code>IEDDA</code> giữa vòng <i>1,2,4,5-tetrazine</i> và <i>trans-cyclooctene</i>) có hằng số tốc độ kỷ lục <code>k &gt; 10⁵ M⁻¹·s⁻¹</code> ngay bên trong tế bào sống mà không cần xúc tác kim loại độc, đang được ứng dụng để gắn thuốc phóng xạ/huỳnh quang trực tiếp lên kháng thể tiêu diệt khối u trúng đích (nền tảng Hóa học Click sinh trực giao — Nobel Hóa học 2022)!',
      problems: {
        1: {
          howToThinkHtml: 'Gặp bài toán tỉ lệ sản phẩm cạnh tranh từ độ chênh rào năng lượng tự do <code>ΔΔG<sup>‡</sup></code>: bước đầu tiên luôn là kiểm tra đơn vị <code>J/mol</code> của cả tử (<code>ΔΔG<sup>‡</sup></code>) và mẫu (<code>RT</code>), sau đó nhẩm ngay mốc chuẩn ở <code>298–300 K</code>: <code>ΔΔG<sup>‡</sup> ≈ 5.7 kJ/mol ↔ tỉ lệ 10 : 1 (~91%)</code>!',
          theoryApplyHtml: 'Phân biệt rạch ròi: <code>ΔΔG<sup>‡</sup></code> (hiệu hai đỉnh đồi trạng thái chuyển tiếp) quyết định tỉ lệ <b>kiểm soát động học</b> thông qua <code>k₁/k₂ = exp(ΔΔG<sup>‡</sup>/RT)</code>; còn <code>ΔG°</code> (hiệu hai thung lũng sản phẩm) quyết định tỉ lệ <b>kiểm soát nhiệt động</b> thông qua <code>K₁/K₂ = exp(−ΔΔG°/RT)</code>!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu thực hiện cùng phản ứng ở Bài 1 ở nhiệt độ khô đá – axeton lạnh sâu <code>T = 200 K</code> (giả sử <code>ΔΔG<sup>‡</sup> = 5.480 kJ/mol</code> hầu như không đổi theo nhiệt độ), phần trăm đồng phân <i>endo</i> thu được tăng hay giảm và bằng bao nhiêu? (Đáp số: Nhiệt độ càng thấp chọn lọc động học càng sắc nét: <code>r = exp[5480 / (8.314 × 200)] = 27.0 ⇒ %endo = 27 / 28 × 100% = 96.4%</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Áp dụng phương trình tỉ số chọn lọc Eyring tại nhiệt độ lạnh sâu T = 200 K (−73 °C):</b> Với độ chênh rào năng lượng tự do hoạt hóa <code>ΔΔG<sup>‡</sup> = 5480 J/mol</code> không đổi và <code>R · T = 8.314 × 200 = 1662.8 J/mol</code>, tỉ số tốc độ <code>r = k<sub>endo</sub> ÷ k<sub>exo</sub></code> tăng theo hàm mũ khi hạ nhiệt độ.</li><li><b>Tính tỉ số r và phần trăm mol sản phẩm endo:</b></li></ul><div class="math-block">r = exp(<span class="m-frac"><span class="num">5480</span><span class="den">8.314 × 200</span></span>) = exp(3.29565) = 27.00 ⟹ %endo = <span class="m-frac"><span class="num">27.00</span><span class="den">1 + 27.00</span></span> × 100% = <b>96.4%</b> &nbsp;(<b>tăng mạnh</b> từ 90.0%!)</div><p><b>Kiểm chứng hóa học:</b> Vì <code>200 K = (2/3) × 300 K</code> nên số mũ tăng gấp <code>1.5</code> lần, kéo tỉ số chọn lọc từ <code>9.00</code> lên đúng <code>(9.00)<sup>1.5</sup> = 27.00</code>! Đây là nguyên lý vàng vì sao các phản ứng kiểm soát động học bất đối xứng luôn chạy ở nhiệt độ thấp (<code>−78 °C</code>).</p>'
        },
        2: {
          howToThinkHtml: 'Quy trình 3 câu hỏi vàng giải mọi bài toán lập thể Diels–Alder trong 20 giây:<br/>1) Trên <b>đien <i>s-cis</i></b>: hai nhóm thế đầu mạch là <i>(out, out) / (in, in)</i> → <b>cis</b>, hay <i>(out, in)</i> → <b>trans</b>?<br/>2) Trên <b>đienophin</b>: <i>cis (Z)</i> → giữ nguyên <b>cis</b> (có tách cặp <i>endo ≠ exo</i>), hay <i>trans (E)</i> → giữ nguyên <b>trans</b>?<br/>3) Ghép lên vòng 6 cạnh rồi tìm mặt phẳng gương <code>σ</code>: nếu có <code>σ</code> là <b>meso (1 chất)</b>, không có <code>σ</code> là <b>cặp đối quang (2 chất)</b>!',
          theoryApplyHtml: 'Theo quy tắc bảo toàn đối xứng obitan Woodward–Hoffmann cho đóng vòng nhiệt đồng bộ cùng mặt <code>[π4<sub>s</sub> + π2<sub>s</sub>]</code>, cấu hình tương đối của 4 tâm bất đối mới bị khóa cứng 100%: cặp nhóm metyl <code>(out, out)</code> trên đien phẳng <i>s-cis</i> đối xứng <code>C<sub>2v</sub></code> bắt buộc chuyển thành <code>(3,6)-cis</code>, còn cặp <code>–CN</code> trên đienophin <i>trans</i> đối xứng tâm <code>C<sub>2h</sub></code> bắt buộc giữ nguyên <code>(4,5)-trans</code>. Vì đienophin <i>trans</i> luôn đặt đồng thời 1 nhóm <code>–CN</code> hướng <i>endo</i> và 1 nhóm <code>–CN</code> hướng <i>exo</i> nên hai chế độ tiếp cận không tạo đồng phân dia mà tạo đúng <b>1 cặp đối quang racemic nhóm điểm <code>C₁</code> (<code>2</code> đồng phân)</b>!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Thay <code>(E)-fumaronitril</code> ở Bài 2 bằng đồng phân <i>cis</i> là <code>(Z)-maleonitril</code>, phản ứng với <code>(2E,4E)-hexa-2,4-đien</code> tạo ra bao nhiêu đồng phân lập thể và chúng có tính quang hoạt không? (Đáp số: Vẫn tạo ra <b><code>2</code> đồng phân lập thể</b>, nhưng cả hai đều là hợp chất <b><i>meso</i> không quang hoạt</b> quan hệ đồng phân dia với nhau: một đồng phân <i>endo</i> <code>all-cis</code> và một đồng phân <i>exo</i> <code>cis-anti-cis</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Bảo toàn đối xứng đóng vòng đồng bộ syn [π4<sub>s</sub> + π2<sub>s</sub>]:</b> Đien đối xứng <code>(2E,4E)-hexa-2,4-đien</code> vẫn khóa hai nhóm <code>–CH₃</code> ở cấu hình <code>(3,6)-cis</code>, còn đienophin <code>(Z)-maleonitril</code> khóa hai nhóm <code>–CN</code> ở cấu hình <code>(4,5)-cis</code>.</li><li><b>Phân tách hai hướng tiếp cận endo và exo:</b> Hướng <i>endo</i> đặt cả hai nhóm <code>–CN</code> cùng phía hoặc ngược phía quy ước tạo đồng phân <code>all-cis (3R,4S,5R,6S)</code>; hướng <i>exo</i> tạo đồng phân <code>cis-anti-cis (3R,4R,5S,6S)</code>. Cả hai phân tử đều có <b>mặt phẳng đối xứng gương <code>σ</code></b> đi vuông góc qua trung điểm liên kết <code>C1=C2</code> và <code>C4–C5</code>!</li></ul><div class="math-block">Tổng cộng: <b>2 đồng phân lập thể</b> (1 <i>endo</i> + 1 <i>exo</i>, quan hệ đồng phân dia), cả hai đều là hợp chất <b><i>meso</i> không quang hoạt ([α] = 0°)</b></div><p><b>Kiểm chứng hóa học:</b> Trái ngược sắc nét với Bài 2 (nơi <i>trans</i>-fumaronitril cho 1 cặp đối quang <code>C₁</code> quang hoạt từng chất), <i>cis</i>-maleonitril bảo toàn mặt phẳng gương <code>C<sub>s</sub></code> nên sinh ra 2 chất <i>meso</i> phi thủ tính!</p>'
        },
        3: {
          howToThinkHtml: 'Khi gặp chuỗi đóng vòng Robinson (hoặc Aldol), luôn kiểm tra xem đề bài dừng ở sản phẩm cộng <b>β-hiđroxixeton</b> (chưa tách nước) hay đi tới hệ <b>enon liên hợp α,β-không no</b> (đã tách <code>−18 g/mol H₂O</code>)! Tên gọi "ngưng tụ aldol" hoặc công thức <code>C₁₁H₁₄O₂</code> có <code>DBE = 5</code> (2 vòng + 2 C=O + 1 C=C) xác nhận chắc chắn đã tách nước!',
          theoryApplyHtml: 'Phản ứng Hajos–Parrish xúc tác bởi <code>(S)-proline</code> tự nhiên chọn lọc tấn công vào 1 trong 2 nhóm cacbonyl tiền thủ tính (<i>enantiotopic carbonyls</i>) thông qua trạng thái chuyển tiếp Zimmerman–Traxler có liên kết hiđro từ nhóm <code>–COOH</code> của proline.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu thay xúc tác <code>L-proline</code> (tức <code>(S)-proline</code>) ở Bài 3 bằng đối quang nhân tạo <code>D-proline</code> (<code>(R)-proline</code>) với cùng điều kiện và hiệu suất, khối lượng sản phẩm và góc quay cực riêng <code>[α]<sub>D</sub></code> của xeton <i>Wieland–Miescher</i> thu được thay đổi thế nào? (Đáp số: Khối lượng tinh chế giữ nguyên <code>24.2 g</code>, nhưng thu được chất đối quang <code>(R)-(−)-Wieland–Miescher ketone</code> có góc quay cực bằng nhau về độ lớn và ngược dấu hoàn toàn!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Nguyên lý đối xứng gương của xúc tác bất đối xứng (Enantiomeric Catalysis):</b> Trong môi trường hoàn toàn phi thủ tính của các tác chất đầu (<i>2-metylxiclohexan-1,3-đion</i> và <i>MVK</i>), trạng thái chuyển tiếp tạo bởi <code>D-proline</code> là ảnh gương chính xác của trạng thái chuyển tiếp tạo bởi <code>L-proline</code>, nên có cùng mức năng lượng tự do hoạt hóa <code>ΔG<sup>‡</sup></code> và cùng hiệu suất tổng hợp.</li><li><b>Hệ quả lên khối lượng và góc quay cực riêng [α]<sub>D</sub>:</b></li></ul><div class="math-block">m<sub>sản phẩm</sub> = <b>24.2 g (giữ nguyên)</b> &nbsp;;&nbsp; Thu được đối quang <b>(R)-(−)-Wieland–Miescher</b> có <b>[α]<sub>D</sub> = −[α]<sub>D, (S)</sub></b> (cùng độ lớn, ngược dấu!)</div><p><b>Kiểm chứng hóa học:</b> Khả năng chọn tự do <code>L-proline</code> hay <code>D-proline</code> để lấy chính xác đối quang <code>(S)-(+)</code> hoặc <code>(R)-(−)</code> mong muốn là ưu thế tuyệt đối của xúc tác hữu cơ nhỏ gọn (<i>organocatalysis</i> — Giải Nobel Hóa học 2021) so với enzyme tự nhiên chỉ có một dạng đối quang duy nhất.</p>'
        },
        4: {
          howToThinkHtml: 'Luôn vẽ sơ đồ nhánh như một "dòng sông hợp lưu": hiệu suất dọc theo cùng một nhánh thì <b>nhân nối tiếp</b>, còn hai nhánh chảy song song tới ngã ba sông thì phải <b>so sánh lượng mol <code>min(n<sub>X</sub>, n<sub>Y</sub>)</code></b> tại ngã ba rồi mới nhân hiệu suất đoạn sông chính cuối cùng!',
          theoryApplyHtml: 'Định lý Chuỗi Tuyến Tính Dài Nhất (<b>Longest Linear Sequence</b>: <code>H<sub>conv</sub> = h<sup>L<sub>LLS</sub></sup></code>) chỉ đạt giá trị cực đại này khi tại mọi nút ghép hội tụ <code>X + Y ⟶ T</code>, các nhánh phụ song song đều cung cấp đủ số mol theo hợp thức (<code>n<sub>Y</sub> ≥ n<sub>X</sub></code> cho ghép <code>1 : 1</code>) để nhánh chứa nguyên liệu chuẩn <code>M₁</code> không bị thiếu tác chất ghép! Khi chia một chuỗi tuyến tính <code>2n</code> bước thành 2 nhánh hội tụ cân đối (giảm độ sâu đường đi từ <code>2n</code> xuống <code>n + 1</code>), hiệu suất tổng được khuếch đại lên gấp <code>h<sup>n+1</sup> ÷ h<sup>2n</sup> = 1 ÷ h<sup>n−1</sup></code> lần (với <code>n = 3, h = 0.80</code> tăng gấp <code>1 ÷ 0.80² = 1.5625</code> lần!).',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu phân tử lớn gồm 4 mảnh ghép đối xứng bậc hai: bước 1 điều chế song song 4 mảnh <code>A, B, C, D</code> (mỗi mảnh tốn 2 bước, <code>80%/bước</code>); bước 2 ghép song song <code>A+B → AB</code> và <code>C+D → CD</code> (<code>80%/bước</code>); bước 3 ghép <code>AB + CD → T</code> (<code>80%</code>). Chuỗi <code>LLS</code> dài mấy bước và hiệu suất đạt bao nhiêu so với tổng hợp tuyến tính 11 bước cùng số phản ứng? (Đáp số: Tổng cộng có tới <code>4×2 + 2 + 1 = 11</code> phản ứng, tuyến tính 11 bước chỉ đạt <code>0.80¹¹ = 8.59%</code>, trong khi sơ đồ hội tụ nhị phân 2 tầng có <code>LLS = 2 + 1 + 1 = 4</code> bước đạt <code>0.80⁴ = 40.96%</code> — cao gấp gần <b><code>4.8</code> lần</b>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Xác định độ dài chuỗi tuyến tính dài nhất (LLS) của cây hội tụ nhị phân 2 tầng:</b> Đi từ một nguyên liệu đầu bất kỳ (ví dụ <code>M<sub>A</sub></code>) tới đích <code>T</code> chỉ qua: <code>2</code> bước điều chế mảnh <code>A</code> + <code>1</code> bước ghép <code>A + B → AB</code> + <code>1</code> bước ghép cuối <code>AB + CD → T</code>, tức <code>L<sub>LLS</sub> = 2 + 1 + 1 = 4</code> bước nối tiếp!</li><li><b>Đối chiếu hiệu suất với sơ đồ tuyến tính 11 bước (cùng tổng số 4×2 + 2 + 1 = 11 phản ứng, h = 80%/bước):</b></li></ul><div class="math-block">H<sub>hội tụ</sub> = 0.80⁴ × 100% = <b>40.96%</b> &nbsp;vs&nbsp; H<sub>tuyến tính 11 bước</sub> = 0.80¹¹ × 100% = <b>8.59%</b> &nbsp;(vượt trội gấp <b>4.77 lần</b>!)</div><p><b>Kiểm chứng hóa học:</b> Ngoài hiệu suất tăng gần 5 lần, nếu chẳng may xảy ra sự cố hỏng mẻ ghép cuối ở sơ đồ tuyến tính thì mất trắng công sức 10 bước trước, còn ở sơ đồ hội tụ rủi ro được cô lập thành các nhánh ngắn độc lập (chiến lược chuẩn tổng hợp peptit, dendrimer và macrolide).</p>'
        }
      }
    },
    406: {
      theoryConditionsHtml: 'Công thức <code>DBE = C + 1 − (H + X − N)/2</code> giả định các nguyên tố ở trạng thái hóa trị cộng hóa trị tiêu chuẩn thấp nhất (<code>C = 4, N = 3, O/S = 2, H/X = 1</code>). Nếu phân tử chứa nguyên tố ở mức oxi hóa mở rộng bát tử (như <code>S(VI)</code> trong nhóm sunfon <code>–SO₂–</code>, <code>P(V)</code> trong <code>R₃P=O</code> hay muối amoni bậc bốn <code>R₄N⁺Cl⁻</code>), hãy đưa về dạng công thức cấu tạo cộng hóa trị tương đương hoặc đếm trực tiếp từ khung liên kết!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Kính viễn vọng không gian <b>James Webb (JWST)</b> đang hoạt động ngoài vũ trụ chính là một máy quang phổ hồng ngoại khổng lồ: bằng cách đọc các vạch hấp thụ dao động IR của <code>CH₄, CO₂, H₂O, SO₂</code> và hợp chất lưu huỳnh đi xuyên qua khí quyển các ngoại hành tinh cách Trái Đất hàng trăm năm ánh sáng, các nhà hóa học thiên thể giải mã thành phần khí quyển mà không cần bay tới đó!',
      problems: {
        1: {
          howToThinkHtml: 'Thứ tự chuẩn 3 bước khi mở bất kỳ đề bài phổ tổng hợp nào của UKChO / IChO:<br/><b>Bước 1:</b> Tính ngay <code>DBE</code> từ công thức phân tử (nếu <code>DBE ≥ 4</code> nghi ngờ ngay vòng benzen!).<br/><b>Bước 2:</b> Quét phổ <b>IR</b> ở 3 vùng vàng: <code>3200–3600 (O–H, N–H)</code>, <code>2100–2260 (C≡C, C≡N)</code> và <code>1650–1780 cm⁻¹ (C=O)</code>.<br/><b>Bước 3:</b> Tính hiệu số khối lượng bị mất <code>Δm = M − (m/z)</code> trên phổ <b>MS</b> (mất <code>15 = CH₃</code>, mất <code>18 = H₂O</code>, mất <code>28 = C₂H₄/CO</code>, mất <code>29 = C₂H₅/CHO</code>, mất <code>43 = C₃H₇/CH₃CO</code>)!',
          theoryApplyHtml: 'Điều kiện cấu trúc bắt buộc để hợp chất cacbonyl xảy ra <b>chuyển vị McLafferty</b> trên phổ khối <code>EI-MS</code> là mạch nhánh gắn vào nhóm <code>C=O</code> phải đủ dài để chứa <b>ít nhất một nguyên tử hiđro ở cacbon vị trí <code>γ</code></b> (<code>H<sub>γ</sub></code> chuyển sang oxy cacbonyl qua trạng thái chuyển tiếp vòng 6 cạnh đồng thời cắt đứt liên kết <code>C<sub>α</sub>–C<sub>β</sub></code> tách olefin trung hòa). Trong các đồng phân <code>C₅H₁₀O</code> (<code>DBE = 1, IR = 1718 cm⁻¹</code>), sự đồng hiện diện của base peak lẻ cắt <code>α</code> <code>[CH₃C≡O]⁺ (m/z = 43)</code> và mảnh ion-gốc khối lượng chẵn McLafferty <code>[CH₂=C(OH)CH₃]⁺• (m/z = 58)</code> loại trừ tuyệt đối <i>pentan-3-on</i> (không có <code>C<sub>γ</sub></code>), khóa cứng duy nhất <i>pentan-2-on</i> (<code>k = 2</code>)!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Đồng phân xeton mạch nhánh <i>3-metylbutan-2-on</i> (<code>CH₃–CO–CH(CH₃)₂</code>) cũng có nhóm <code>CH₃CO–</code> cho vạch <code>m/z = 43</code>; hỏi trên phổ MS của nó có xuất hiện vạch chuyển vị McLafferty <code>m/z = 58</code> hay không? (Đáp số: <b>KHÔNG!</b> Vì mạch isopropyl chỉ dài tới cacbon <code>β</code>, không có cacbon <code>γ</code> nên không thể chuyển vị McLafferty — giúp phân biệt ngay cả <i>pentan-2-on</i> với <i>3-metylbutan-2-on</i>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Kiểm tra điều kiện hình học 6 tâm của chuyển vị McLafferty trên 3-metylbutan-2-on:</b> Viết khai triển mạch cacbon quanh nhóm cacbonyl <code>C=O</code> của <code>CH₃–C(=O)–C<sup>α</sup>H(C<sup>β</sup>H₃)₂</code>: nhánh bên trái chỉ là metyl (chỉ có <code>C<sup>α</sup></code>), còn nhánh isopropyl bên phải chỉ kéo dài tới hai nhóm metyl ở vị trí <b><code>C<sup>β</sup></code></b>, hoàn toàn <b>không tồn tại nguyên tử cacbon vị trí <code>γ</code> (<code>C<sup>γ</sup>–H</code>)</b>!</li><li><b>Kết luận phổ khối lượng EI-MS:</b></li></ul><div class="math-block">CH₃–CO–CH(CH₃)₂ : không có H<sub>γ</sub> ⟹ <b>KHÔNG xuất hiện peak McLafferty m/z = 58</b> (chỉ có α-cleavage m/z = 43 và 71)</div><p><b>Kiểm chứng hóa học:</b> Sự vắng mặt hoàn toàn của đỉnh chẵn <code>m/z = 58</code> trên phổ EI-MS thực nghiệm (NIST WebBook) giúp phân biệt tức thì hai đồng phân <i>pentan-2-on</i> và <i>3-metylbutan-2-on</i> dù cả hai đều có <code>M = 86</code>, <code>IR ≈ 1718 cm⁻¹</code> và base peak <code>m/z = 43</code>!</p>'
        },
        2: {
          howToThinkHtml: 'Nhìn cụm peak ion phân tử cách nhau <code>2 đơn vị (M, M+2, M+4...)</code> trên phổ MS là lập tức nghĩ tới <b>Clo (3:1)</b> và <b>Brom (1:1)</b> (vì Flo <code>¹⁹F</code> và Iot <code>¹²⁷I</code> đều chỉ có <b>1 đồng vị tự nhiên duy nhất 100%</b> nên không bao giờ tạo vạch <code>M+2</code>!).',
          theoryApplyHtml: 'Phương pháp hàm sinh đa thức đồng vị <code>G(x) = (3 + x)ᵐ(1 + x)ⁿ</code> (với số mũ của <code>x</code> đếm số hạt nhân halogen nặng <code>³⁷Cl</code> hoặc <code>⁸¹Br</code> mỗi hạt tăng <code>+2 u</code>) dựa trên sự phân bố <b>độc lập thống kê</b> của các đồng vị tự nhiên (<code>³⁵Cl : ³⁷Cl ≈ 3 : 1</code>, <code>⁷⁹Br : ⁸¹Br ≈ 1 : 1</code>) và bỏ qua vệ tinh <code>M + 1</code> rất nhỏ của <code>¹³C</code> (<code>1.1%</code> mỗi C). Phép nhân đa thức tự động cộng gộp mọi tổ hợp đồng khối lượng cho bất kỳ phân tử đa halogen nào: <code>C₂H₄BrCl</code> có <code>(3 + x)(1 + x) = 3 + 4x + x² → 3 : 4 : 1</code>, hay <code>CHCl₃</code> (3 Clo) có <code>(3 + x)³ → 27 : 27 : 9 : 1</code>!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Một hợp chất hữu cơ chứa brom và clo cho cụm 4 vạch <code>M : M+2 : M+4 : M+6</code> có tỉ lệ cường độ <code>3 : 7 : 5 : 1</code>. Hãy xác định số nguyên tử Cl và Br trong phân tử! (Đáp số: Phân tích nhân tử <code>3 + 7x + 5x² + x³ = (3 + x)(1 + x)²</code> ⇒ chứa <b>1 nguyên tử Cl và 2 nguyên tử Br</b>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Mã hóa cụm vạch thành đa thức sinh đồng vị G(x):</b> Gán <code>x</code> là bước nhảy khối lượng <code>+2 u</code> của mỗi hạt nhân đồng vị nặng (<code>³⁷Cl</code> với tỉ số <code>3 + x</code>; <code>⁸¹Br</code> với tỉ số <code>1 + x</code>). Bốn vạch <code>M : (M+2) : (M+4) : (M+6) = 3 : 7 : 5 : 1</code> ứng với đa thức bậc ba <code>G(x) = 3 + 7x + 5x² + x³</code> (tổng số nguyên tử Cl và Br bằng bậc đa thức <code>m + n = 3</code>).</li><li><b>Phân tích đa thức thành nhân tử tuyến tính:</b> Nhẩm nghiệm <code>x = −1</code> cho <code>3 − 7 + 5 − 1 = 0</code>, tách nhân tử liên tiếp:</li></ul><div class="math-block">G(x) = 3 + 7x + 5x² + x³ = (1 + x)(3 + 4x + x²) = <b>(3 + x)¹ · (1 + x)²</b> ⟹ <b>1 nguyên tử Cl và 2 nguyên tử Br</b></div><p><b>Kiểm chứng hóa học:</b> Tổng các hệ số của tích là <code>3 + 7 + 5 + 1 = 16 = 4¹ × 2²</code>, khớp xác suất độc lập của 1 nguyên tử Clo (<code>3/4 : 1/4</code>) tổ hợp với 2 nguyên tử Brom (<code>1/4 : 2/4 : 1/4</code>).</p>'
        },
        3: {
          howToThinkHtml: 'Sau khi bấm công thức tính <code>DBE = c + 1 − (h + x − n) ÷ 2</code> từ công thức phân tử của một dược chất đa dị nguyên tử, nếu đề đã mô tả các nhóm chức có mặt (nhân thơm, chức amit, ancol, amin...), hãy luôn thực hiện hai phép kiểm toán độc lập trong 5 giây: cộng trực tiếp <code>∑(số vòng + số liên kết π)</code> trên cấu tạo và kiểm tra tính chẵn/lẻ khối lượng theo <b>Quy tắc Nitơ</b>!',
          theoryApplyHtml: 'Công thức <code>DBE = c + 1 − (h + x − n) ÷ 2</code> áp dụng cho phân tử cộng hóa trị trung hòa với hóa trị tiêu chuẩn (<code>C = 4, N = 3, O = 2, H = Cl = 1</code>), trong đó <code>DBE</code> bắt buộc là <b>số nguyên không âm</b> — điều kiện này tương đương với việc <code>(h + x − n)</code> luôn chẵn và dẫn trực tiếp tới <b>Quy tắc Nitơ (Nitrogen Rule)</b>: hợp chất chứa <code>C, H, O, S, Halogen</code> có số nguyên tử Nitơ chẵn (như <code>n = 2</code> ở đây) bắt buộc có khối lượng phân tử danh định <code>M</code> là số chẵn (<code>M = 256 u</code> với <code>³⁵Cl</code>), còn có số Nitơ lẻ thì <code>M</code> bắt buộc là số lẻ!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Tính độ bất bão hòa <code>DBE</code> của phân tử cafein <code>C₈H₁₀N₄O₂</code> và cho biết khối lượng phân tử danh định của cafein là chẵn hay lẻ (Đáp số: <code>DBE = 8 + 1 − (10 − 4)/2 = 6</code>; có 4 nguyên tử N chẵn nên <code>M = 194</code> là số chẵn!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Áp dụng công thức tổng quát độ bất bão hòa DBE cho cafein C₈H₁₀N₄O₂:</b> Với <code>c = 8, h = 10, n = 4, x = 0</code> (2 nguyên tử oxy hóa trị II không làm thay đổi DBE), ta tính được tổng số vòng và liên kết π.</li><li><b>Kiểm tra tính chẵn lẻ khối lượng theo Quy tắc Nitơ (Nitrogen Rule):</b> Phân tử chứa <code>n = 4</code> nguyên tử Nitơ (là một <b>số chẵn</b>) nên khối lượng phân tử danh định bắt buộc là <b>số chẵn</b>.</li></ul><div class="math-block">DBE = 8 + 1 − <span class="m-frac"><span class="num">10 − 4</span><span class="den">2</span></span> = 9 − 3 = <b>6</b> &nbsp;;&nbsp; M(C₈H₁₀N₄O₂) = 8(12) + 10(1) + 4(14) + 2(16) = <b>194 u (số chẵn)</b></div><p><b>Kiểm chứng hóa học:</b> Đối chiếu trực tiếp trên khung cấu trúc xanthine hai vòng của phân tử cafein: gồm <b>2 vòng</b> đóng kín + <b>2 nhóm cacbonyl <code>C=O</code></b> (2π) + <b>2 nối đôi nội vòng</b> (<code>C=C</code> và <code>C=N</code>, 2π), cộng lại đúng <code>2 + 2 + 2 = 6</code> đơn vị DBE!</p>'
        },
        4: {
          howToThinkHtml: 'Hai quy luật cốt lõi của định luật Hooke hồng ngoại: (1) Liên kết càng bội thì lò xo càng cứng (<code>k<sub>ba</sub> &gt; k<sub>đôi</sub> &gt; k<sub>đơn</sub></code> ⇒ <code>ν̃(C≡C ~2150) &gt; ν̃(C=C ~1650) &gt; ν̃(C–C ~1100 cm⁻¹)</code>); (2) Nguyên tử càng nhẹ thì khối lượng rút gọn <code>μ</code> càng nhỏ nên số sóng càng cao (<code>C–H ~3000 &gt; C–D ~2216 &gt; C–Cl ~750 cm⁻¹</code>)!',
          theoryApplyHtml: 'Hệ thức dịch chuyển đồng vị hồng ngoại <code>ν̃₂ ÷ ν̃₁ = √(μ₁ ÷ μ₂)</code> dựa trên hai điều kiện vật lý nền tảng: (1) <b>xấp xỉ đoạn nhiệt Born–Oppenheimer</b> bảo đảm thế năng điện tử và hằng số lực lò xo <code>k</code> không đổi khi thay <code>¹H</code> bằng <code>²D</code> (cùng điện tích hạt nhân <code>Z = 1</code>); và (2) <b>xấp xỉ dao động cục bộ hai vật</b> (tần số kéo–nén <code>C–H / C–D</code> rất cao và <code>H/D</code> nhẹ hơn cụm <code>–CCl₃</code> hàng chục lần nên dao động cô lập trên cặp <code>¹²C–¹H/²D</code>). Lập tỉ số không thứ nguyên <code>√(μ₁/μ₂) = √(7/13)</code> giúp khử sạch mọi hệ số đổi đơn vị <code>u → kg</code> và tốc độ ánh sáng <code>c</code>!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Liên kết <code>¹²C≡¹⁴N</code> trong hợp chất nitril hấp thụ tại <code>2250 cm⁻¹</code>. Nếu đánh dấu đồng vị kép thành <code>¹³C≡¹⁵N</code> (lấy <code>m = 13.0, 15.0 u</code>), đỉnh hấp thụ IR dịch xuống bao nhiêu <code>cm⁻¹</code>? (Đáp số: <code>μ₁ = 84/13, μ₂ = 195/28 ⇒ ν̃₂ = 2250 × √[(84/13)/(195/28)] = 2167 cm⁻¹</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Tính khối lượng rút gọn μ của hai liên kết đồng vị:</b> Với <code>¹²C≡¹⁴N</code> có <code>μ₁ = (12.0 × 14.0) ÷ (12.0 + 14.0) = 168 ÷ 26 = 84/13 u ≈ 6.4615 u</code>; khi đánh dấu đồng vị kép thành <code>¹³C≡¹⁵N</code> có <code>μ₂ = (13.0 × 15.0) ÷ (13.0 + 15.0) = 195 ÷ 28 u ≈ 6.9643 u</code>.</li><li><b>Áp dụng định luật Hooke với hằng số lực liên kết ba k không đổi:</b></li></ul><div class="math-block">ν̃₂ = ν̃₁ × √(<span class="m-frac"><span class="num">μ₁</span><span class="den">μ₂</span></span>) = 2250 × √(<span class="m-frac"><span class="num">84/13</span><span class="den">195/28</span></span>) = 2250 × √(<span class="m-frac"><span class="num">784</span><span class="den">845</span></span>) = 2250 × 0.96323 ≈ <b>2167 cm⁻¹</b></div><p><b>Kiểm chứng hóa học:</b> Đỉnh nitril dịch chuyển đỏ giảm <code>Δν̃ = −83 cm⁻¹</code> (tức ~<code>3.7%</code>, nhỏ hơn nhiều mức giảm ~<code>26.6%</code> của <code>C–H → C–D</code> vì tỉ lệ tăng khối lượng tương đối từ <code>12, 14</code> lên <code>13, 15</code> nhỏ hơn hẳn so với nhân đôi khối lượng từ <code>¹H</code> lên <code>²D</code>!).</p>'
        }
      }
    },
    408: {
      theoryConditionsHtml: 'Quy tắc tách vạch đơn giản bậc nhất (<i>First-Order Splitting</i>: tam giác Pascal <code>n + 1</code> hoặc cây nhị phân <code>∏(n<sub>k</sub> + 1)</code> với các vạch đối xứng) chỉ nghiệm đúng nghiêm ngặt khi hiệu tần số cộng hưởng giữa các hạt nhân ghép cặp lớn hơn nhiều so với hằng số ghép của chúng (<b><code>Δν₀ ÷ J ≥ 10</code></b>). Khi <code>Δν₀ ÷ J</code> nhỏ (cỡ <code>1–4</code>, như hệ hai proton thơm <i>para</i> thế gần giống nhau tạo hệ <code>AB</code> có 4 vạch dạng "mái nhà" nghiêng về phía nhau!), cường độ các vạch trong tăng vọt còn các vạch ngoài yếu hẳn đi (<i>second-order roofing effect</i>). Ngoài ra, các proton tương đương hóa học và từ học (như 6H của benzen hay 12H của <code>TMS</code>) dù ghép với nhau về mặt lượng tử nhưng <b>không bao giờ tự gây tách vạch lẫn nhau</b> trên phổ quan sát!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Kỹ thuật <b>NMR hai chiều (2D-NMR: COSY, HSQC, HMBC, NOESY)</b> trên các phổ kế nam châm siêu dẫn <code>800–1200 MHz</code> làm lạnh bằng heli lỏng cho phép dựng trực tiếp bản đồ liên kết cộng hóa trị và khoảng cách không gian xuyên qua chân không (hiệu ứng Overhauser hạt nhân <code>NOE ∝ 1/r⁶</code> cho các proton cách nhau <code>&lt; 5 Å</code>), giải mã cấu trúc cuộn xoắn 3D của protein và phức hợp thuốc–thụ thể ngay trong dung dịch sinh lý!',
      problems: {
        1: {
          howToThinkHtml: 'Ba bước bất khả chiến bại cho mọi bài toán <code>qNMR</code>: (1) Khoanh tròn đúng nhóm chức tạo ra đỉnh phổ đang xét để đếm chính xác <code>N</code> (đừng lấy tổng H của cả công thức phân tử!); (2) Tính ngay chỉ số "diện tích trên 1H" <code>i = I ÷ N</code> cho từng đỉnh; (3) Tỉ số <code>i<sub>A</sub> : i<sub>B</sub></code> chính là tỉ số mol <code>n<sub>A</sub> : n<sub>B</sub></code>!',
          theoryApplyHtml: 'Để chọn chất chuẩn nội <code>qNMR</code> lý tưởng (như đimetyl sunfon, axit maleic hoặc 1,3,5-trimetoxibenzen), đỉnh của chuẩn nội phải là vạch đơn <i>singlet</i> nằm ở vùng trống không chồng lấn với bất kỳ đỉnh nào của mẫu phân tích, đồng thời thời gian chờ hồi phục giữa các xung kích thích phải đủ dài (<code>d₁ ≥ 5 T₁</code>) để diện tích tích phân tỉ lệ tuyến tính tuyệt đối với nồng độ mol proton.',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nếu mẫu metyl pivalat đem cân ở Bài 1 có khối lượng cân thực tế trên cân phân tích là <code>90.0 mg</code> (do lẫn một ít muối vô cơ ẩm không có tín hiệu ở <code>1.20 ppm</code> và không ảnh hưởng chuẩn nội), hãy tính độ tinh khiết phần trăm khối lượng của mẫu metyl pivalat đó! (Đáp số: Khối lượng metyl pivalat nguyên chất xác định từ <code>qNMR</code> là <code>87.0 mg ⇒ Độ tinh khiết = (87.0 ÷ 90.0) × 100% = 96.67%</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Bản chất định lượng tuyệt đối chỉ đếm hoạt chất thực của qNMR:</b> Tín hiệu singlet <code>9H</code> ở <code>δ = 1.20 ppm</code> chỉ xuất phát từ các phân tử metyl pivalat nguyên vẹn trong ống phổ (tạp chất muối vô cơ ẩm không góp tín hiệu vào đỉnh này), nên khối lượng <code>m<sub>thực</sub> = 87.0 mg</code> tìm được ở Bài 1 chính là khối lượng metyl pivalat tinh khiết 100%.</li><li><b>Tính độ tinh khiết phần trăm khối lượng của mẫu cân 90.0 mg:</b></li></ul><div class="math-block">%P<sub>mẫu</sub> = <span class="m-frac"><span class="num">m<sub>thực (qNMR)</sub></span><span class="den">m<sub>cân</sub></span></span> × 100% = <span class="m-frac"><span class="num">87.0 mg</span><span class="den">90.0 mg</span></span> × 100% = <b>96.67%</b> &nbsp;(chứa 3.0 mg = 3.33% tạp chất trơ)</div><p><b>Kiểm chứng hóa học:</b> Đây chính là lý do Dược điển Mỹ (USP) và Châu Âu (Ph. Eur.) dùng <code>qNMR</code> để chứng nhận độ tinh khiết tuyệt đối của các chất chuẩn dược phẩm mới mà không cần phải có sẵn lọ chuẩn đối chiếu của chính hoạt chất đó!</p>'
        },
        2: {
          howToThinkHtml: 'Khắc cốt ghi tâm quy đổi 1 giây: trên máy phổ <b><code>F</code> (MHz)</b>, <b><code>1 ppm = F (Hz)</code></b>! (Máy <code>300 MHz → 1 ppm = 300 Hz</code>; máy <code>400 MHz → 1 ppm = 400 Hz</code>; máy <code>500 MHz → 1 ppm = 500 Hz</code>!). Và cụm <code>m</code> vạch cách đều có tổng độ rộng từ vạch đầu tới vạch cuối bằng <b><code>(m − 1) × J</code></b>!',
          theoryApplyHtml: 'Khi đổi máy đo từ <code>400 MHz</code> lên <code>600 MHz</code>: tâm <code>δ₀ = 4.120 ppm</code> <b>KHÔNG ĐỔI</b>, hằng số ghép <code>J = 7.2 Hz</code> <b>KHÔNG ĐỔI</b>, nhưng tần số tâm tính bằng Hz tăng <code>1.5</code> lần và độ rộng biểu kiến <code>Δδ (ppm)</code> của cụm quartet co hẹp <code>1.5</code> lần (chỉ còn <code>21.6 ÷ 600 = 0.036 ppm</code>)!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Cũng trong phân tử etyl axetat trên máy <code>400 MHz</code>, tín hiệu của nhóm <code>–CH₃</code> đầu mạch etyl (cộng hưởng tại tâm <code>δ = 1.260 ppm</code>) bị tách thành cụm bội gì và hai vạch ngoài cùng của nó cách nhau bao nhiêu <code>ppm</code>? (Đáp số: Ghép tương hỗ với <code>2H</code> của <code>–OCH₂–</code> với cùng hằng số ghép <code>³J = 7.2 Hz</code> tạo cụm 3 vạch <b><i>triplet</i> (<code>1 : 2 : 1</code>)</b> có <code>3 − 1 = 2</code> khoảng ⇒ <code>Δδ₁₃ = (2 × 7.2) ÷ 400 = 0.036 ppm</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Quy tắc bội tách vạch (n + 1) và tính tương hỗ của hằng số ghép J:</b> Nhóm <code>–CH₃</code> của gốc etyl đứng cạnh nhóm <code>–O–CH₂–</code> mang <code>n = 2</code> proton tương đương nên bị tách thành cụm <code>2 + 1 = 3</code> vạch đối xứng (<b><i>triplet</i></b>, tỉ lệ cường độ <code>1 : 2 : 1</code>) với đúng cùng hằng số ghép tương hỗ <code>³J = 7.2 Hz</code>.</li><li><b>Quy đổi bề rộng giữa vạch 1 và vạch 3 sang thang ppm trên máy f₀ = 400 MHz:</b> Cụm 3 vạch chứa <code>3 − 1 = 2</code> khoảng ghép <code>J</code>, ứng với <code>Δν₁₃ = 2 × 7.2 = 14.4 Hz</code>.</li></ul><div class="math-block">Cụm <b><i>triplet</i> (1 : 2 : 1)</b> &nbsp;;&nbsp; Δδ₁₃ = <span class="m-frac"><span class="num">2 × 7.2 Hz</span><span class="den">400 Hz/ppm</span></span> = <span class="m-frac"><span class="num">14.4</span><span class="den">400</span></span> = <b>0.036 ppm</b></div><p><b>Kiểm chứng hóa học:</b> Cặp chữ ký <i>quartet</i> <code>2H (~4.12 ppm, Δδ = 0.054 ppm)</code> đi đôi với <i>triplet</i> <code>3H (~1.26 ppm, Δδ = 0.036 ppm)</code> có cùng <code>³J = 7.2 Hz</code> là dấu vân tay kinh điển nhận diện tức thì nhóm etoxi <code>–OCH₂CH₃</code> trên phổ ¹H-NMR.</p>'
        },
        3: {
          howToThinkHtml: 'Khi dùng tích phân <code>¹H-NMR</code> xác định tỉ lệ 2 chất đồng phân cân bằng (Keto/Enol, <i>cis/trans</i>, anome <i>α/β</i> đường glucozơ, hay hỗn hợp sản phẩm <i>endo/exo</i> ở Chuyên đề 407!), luôn lập bảng 3 cột: <code>[Dạng đồng phân | Số H của đỉnh chọn (N) | Mức mol chuẩn hóa i = I / N]</code> trước khi cộng mẫu số!',
          theoryApplyHtml: 'Liên kết giữa phổ <code>¹H-NMR</code> và phổ <code>¹³C-NMR</code> của axetylaxeton trong <code>CDCl₃</code>: dạng Keto đối xứng <code>C<sub>2v</sub></code> cho <code>3</code> vạch <code>¹³C</code> (<code>C=O ~202 ppm</code>, <code>CH₂ ~58 ppm</code>, <code>CH₃ ~31 ppm</code>); dạng Enol có proton nhảy nhanh đối xứng hóa hai đầu trên thang thời gian NMR nên cũng chỉ cho <code>3</code> vạch <code>¹³C</code> (<code>C=O/C–OH trung bình ~191 ppm</code>, <code>=CH– ~100 ppm</code>, <code>CH₃ ~24 ppm</code>)!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Nhỏ vài giọt nước nặng <code>D₂O</code> lắc đều vào ống <code>CDCl₃</code> chứa axetylaxeton rồi đo lại phổ <code>¹H-NMR</code> sau vài giờ, những tín hiệu nào sẽ biến mất do phản ứng trao đổi đồng vị hiđro – đơteri (<code>H/D exchange</code>)? (Đáp số: Các proton có tính axit linh động trao đổi hết thành <code>²D</code> không hiện trên phổ <code>¹H-NMR</code>, gồm đỉnh <code>–OH (15.4 ppm)</code>, đỉnh <code>–CH₂– (3.60 ppm → –CD₂–)</code> và thông qua cân bằng tautome kéo theo cả đỉnh <code>=CH– (5.50 ppm → =CD–)</code> cũng tắt dần, chỉ còn lại các nhóm <code>–CH₃</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Cơ chế trao đổi đồng vị H/D (D₂O shake) với proton linh động và proton α-cacbonyl:</b> Hạt nhân đơteri <code>²D</code> (spin <code>I = 1</code>) cộng hưởng ở tần số khác hẳn <code>¹H</code> nên "tàng hình" trên cửa sổ phổ <code>¹H-NMR</code>. Khi lắc với <code>D₂O</code> dư, trước hết proton liên kết hiđro <code>–OH</code> của dạng Enol (<code>~15.4 ppm</code>) trao đổi tức thời thành <code>–OD</code>.</li><li><b>Lan truyền sang –CH₂– và =CH– qua cân bằng tautome hóa Keto ⇌ Enol:</b> Sự chuyển hóa thuận nghịch liên tục giữa Enol (<code>–OD</code>) và Keto kéo cả 2 proton axit ở mắt xích giữa trao đổi sạch thành <code>–CD₂–</code> và <code>=CD–</code>!</li></ul><div class="math-block">Biến mất hoàn toàn 3 đỉnh: <b>–OH (~15.4 ppm), –CH₂– (3.60 ppm) và =CH– (5.50 ppm)</b> &nbsp;(chỉ còn lại các đỉnh <b>–CH₃</b>!)</div><p><b>Kiểm chứng hóa học:</b> Bẫy hay gặp nhất ở đề IChO là thí sinh chỉ đoán tắt đỉnh <code>–OH</code> mà quên rằng chính cân bằng tautome <code>CH₃COCH₂COCH₃ + D₂O ⇌ CH₃C(OD)=CDCOCH₃</code> cũng rút sạch toàn bộ proton vinylic <code>5.50 ppm</code> và metylen <code>3.60 ppm</code> sau vài giờ!</p>'
        },
        4: {
          howToThinkHtml: 'Quy tắc vàng để <b>đọc ngược 2 hằng số ghép <code>J₁, J₂</code></b> từ bất kỳ cụm 4 vạch <code>dd (1 : 1 : 1 : 1)</code> nào cho sẵn 4 tọa độ <code>ν₁ &lt; ν₂ &lt; ν₃ &lt; ν₄</code>:<br/>• Hằng số ghép nhỏ <b><code>J₂ = ν₂ − ν₁</code></b> (bằng luôn <code>ν₄ − ν₃</code> — phép kiểm tra đối xứng!).<br/>• Hằng số ghép lớn <b><code>J₁ = ν₃ − ν₁</code></b> (bằng luôn <code>ν₄ − ν₂</code> — lấy vạch 1 tới vạch 3, <i>bỏ nhảy qua vạch 2</i>!).<br/>Tuyệt đối không bao giờ lấy khoảng giữa <code>ν₃ − ν₂</code> làm hằng số ghép <code>J</code>!',
          theoryApplyHtml: 'Trong hệ vinyl <code>C₆H₅–CH<sub>X</sub>=CH<sub>A</sub>H<sub>B</sub></code> của stiren, ngoài <code>³J<sub>trans</sub> = 17.6 Hz</code> và <code>³J<sub>cis</sub> = 10.8 Hz</code>, hai proton gắn cùng một cacbon đầu mạch <code>H<sub>A</sub></code> và <code>H<sub>B</sub></code> còn ghép geminal bậc hai rất nhỏ với nhau (<code>²J<sub>AB</sub> ≈ 1.1 Hz</code>), nên trên phổ phân giải cao cả <code>H<sub>A</sub></code> lẫn <code>H<sub>B</sub></code> cũng đều là các cụm <code>dd</code> sắc nét!',
          extensionHtml: '<b>Bài toán mở rộng:</b> Cho một proton <code>H<sub>M</sub></code> ghép không tương đương với hai proton lân cận có <code>J₁ = 12.0 Hz</code> và <code>J₂ = 12.0 Hz</code> (hai hằng số ghép tình cờ bằng nhau!). Hỏi tín hiệu của <code>H<sub>M</sub></code> hiện lên gồm mấy vạch, tỉ lệ cường độ bao nhiêu và khoảng cách giữa hai vạch biên là bao nhiêu Hz? (Đáp số: <code>Δν₂₃ = 12.0 − 12.0 = 0 Hz</code> nên Vạch 2 và Vạch 3 chập khít tại tâm, hiện thành cụm <b><code>3</code> vạch (<i>triplet</i> biểu kiến, <code>1 : 2 : 1</code>)</b> có hai vạch biên cách nhau <code>12.0 + 12.0 = 24.0 Hz</code>!).',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Sự suy biến chập vạch của cây tách nhị phân khi J₁ = J₂ = 12.0 Hz:</b> Tách lần 1 bởi proton thứ nhất tạo 2 vạch tại <code>−6.0 Hz</code> và <code>+6.0 Hz</code> (tỉ lệ <code>1 : 1</code>); tách lần 2 bởi proton thứ hai dịch mỗi vạch đi <code>±6.0 Hz</code> tạo 4 nhánh tại <code>−12.0 Hz</code>, <code>0.0 Hz</code>, <code>0.0 Hz</code> và <code>+12.0 Hz</code>.</li><li><b>Cộng chồng chập hai nhánh giữa trùng khít tại tâm (Δν₂₃ = |J₁ − J₂| = 0 Hz):</b></li></ul><div class="math-block">Hiện thành cụm <b>3 vạch (<i>triplet</i> biểu kiến — <i>apparent triplet</i>, tỉ lệ 1 : 2 : 1)</b> &nbsp;;&nbsp; Δν<sub>biên</sub> = J₁ + J₂ = 12.0 + 12.0 = <b>24.0 Hz</b></div><p><b>Kiểm chứng hóa học:</b> Dù 2 proton lân cận không tương đương hóa học, sự bằng nhau ngẫu nhiên <code>J₁ = J₂</code> làm phổ <code>dd</code> suy biến hình thức thành <i>triplet</i> <code>1 : 2 : 1</code> (rất hay gặp ở proton <i>axial</i> trên vòng xiclohexan hoặc đường glucopiranozơ ghép <i>diaxial</i> với hai proton <i>axial</i> hai bên cùng có <code>³J<sub>aa</sub> ≈ 10–12 Hz</code>!).</p>'
        }
      }
    }
  };
})();
