/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO v5.0 — TEENAGER EXPANSION LEVEL 2 PART B (LỚP 8–9 CHUYÊN & IJSO)
   3 Chuyên Đề Mở Rộng (212, 213, 214) × 4 Bài Phân Bậc = 12 Bài Toán Chuyên Sâu
     • 212: Độ Rượu (Tác Dụng Na), Lên Men Tinh Bột–Glucozơ, Tráng Bạc & Cân Bằng Este Hóa
     • 213: Dây Chuyền Điều Chế – Rửa Khí – Làm Khô Khí & Tách Tinh Khiết Hỗn Hợp Vô Cơ
     • 214: Thang Ba Nấc Tỉ Số T (H₃PO₄ + Kiềm), Phản Ứng Muối Axit & Nhiệt Phân Muối Nitrat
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

  window.COMPILED_LEVEL_2 = (window.COMPILED_LEVEL_2 || []).concat([
    /* ======================================================================
       CHUYÊN ĐỀ 212: ĐỘ RƯỢU (TÁC DỤNG Na), LÊN MEN TINH BỘT–GLUCOZƠ, TRÁNG BẠC & CÂN BẰNG ESTE HÓA
       ====================================================================== */
    {
      id: 212,
      grade: 2,
      domain: 'org',
      curriculumRank: 7.5,
      traditions: ['vn', 'asia', 'eu_cont'],
      topic: 'Chuyên đề 12: Độ Rượu (Tác Dụng Na), Lên Men Tinh Bột–Glucozơ, Tráng Bạc & Cân Bằng Este Hóa',
      shortTitle: 'Độ Rượu (Tác Dụng Na), Lên Men Tinh Bột–Glucozơ, Tráng Bạc & Cân Bằng Este Hóa',
      title: 'Bẫy Nước Đi Kèm Khi Cho Dung Dịch Rượu Etylic 46° Tác Dụng Với Natri Dư',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa ĐHSP, Chuyên KHTN & HSG Hóa 9 Cấp Tỉnh',
      stars: 3,
      vizId: 'chem_212_etoh_gluco',
      vizTitle: 'Phòng Thí Nghiệm Độ Rượu – Tác Dụng Natri, Lên Men Sinh Học & Cân Bằng Este Hóa',
      vizGuideHtml: 'Điều chỉnh thanh trượt tiến trình để tách riêng phần thể tích rượu etylic nguyên chất và phần nước đi kèm trong cốc rượu 46°, theo dõi lượng khí H₂ thoát ra từ cả hai phản ứng với kim loại Na.',
      answerUnit: 'mol',
      answerTolerance: { value: 0.95, relTol: 0.005, absTol: 0.005 },
      answerPlaceholder: 'Nhập tổng số mol khí H₂ thoát ra (mol)...',
      acceptedAnswers: ['0.95', '0,95'],
      statementHtml: `
        <p>Cho <code>50.0 mL</code> dung dịch rượu etylic <code>46°</code> (biết khối lượng riêng của <code>C₂H₅OH</code> nguyên chất là <code>D<sub>r</sub> = 0.80 g/mL</code>, của nước là <code>D<sub>n</sub> = 1.00 g/mL</code>, bỏ qua độ co thể tích khi pha trộn; cho <code>C₂H₅OH = 46.0 g/mol, H₂O = 18.0 g/mol</code>) tác dụng hoàn toàn với lượng dư kim loại <code>Na</code>.</p>
        <p>Tính tổng số mol khí <code>H₂</code> thoát ra sau khi phản ứng kết thúc (theo đơn vị <code>mol</code>).</p>
      `,
      hints: [
        'Theo định nghĩa độ rượu <code>Đ<sub>r</sub> = (V<sub>rượu</sub> ÷ V<sub>dd</sub>) × 100°</code>, trong <code>50.0 mL</code> dung dịch rượu <code>46°</code> không chỉ có rượu etylic nguyên chất mà còn có cả <b>nước</b>!',
        'Tính riêng thể tích <code>V<sub>r</sub></code> của <code>C₂H₅OH</code> và <code>V<sub>n</sub> = 50.0 − V<sub>r</sub></code> của <code>H₂O</code>, nhân với khối lượng riêng từng chất (<code>0.80 g/mL</code> và <code>1.00 g/mL</code>) để đổi ra khối lượng rồi tìm số mol <code>n(C₂H₅OH)</code> và <code>n(H₂O)</code>.',
        'Kim loại <code>Na</code> dư phản ứng với <b>cả hai chất</b> <code>H₂O</code> và <code>C₂H₅OH</code> (mỗi phân tử đều giải phóng <code>0.5</code> phân tử <code>H₂</code>): cộng lượng <code>H₂</code> từ cả hai phương trình lại!'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Sai lầm kinh điển nhất của học sinh lớp 9 khi gặp bài toán cho "dung dịch rượu etylic <code>46°</code> tác dụng với kim loại <code>Na</code>" là chỉ tính lượng rượu <code>C₂H₅OH</code> phản ứng với <code>Na</code> mà <b>bỏ quên mất phần nước</b> chiếm tới hơn một nửa thể tích cốc rượu! Về mặt cấu tạo phân tử, nước là <code>H−OH</code> còn rượu etylic là <code>C₂H₅−OH</code>: cả hai phân tử đều sở hữu một nguyên tử hiđro linh động gắn với oxi phân cực mạnh trong nhóm hiđroxyl (<code>−OH</code>). Khi thả mẩu <code>Na</code> dư vào, nước thậm chí còn phản ứng mãnh liệt với <code>Na</code> trước và nhanh hơn cả rượu etylic! Bên cạnh đó, độ rượu <code>46°</code> là <b>phần trăm theo thể tích</b> chứ không phải nồng độ phần trăm theo khối lượng <code>C%</code>, nên bắt buộc phải đi qua cầu nối khối lượng riêng <code>m = D × V</code> riêng cho từng cấu tử trước khi tính số mol!</p>
        <ol>
          <li><b>Mở khóa 1 (Phân tách thể tích hai cấu tử từ định nghĩa độ rượu 46°):</b> Từ <code>V<sub>dd</sub> = 50.0 mL</code> và <code>Đ<sub>r</sub> = 46°</code>, tách được <code>V(C₂H₅OH) = 23.0 mL</code> và phần nước đi kèm <code>V(H₂O) = 50.0 − 23.0 = 27.0 mL</code>.</li>
          <li><b>Mở khóa 2 (Quy đổi thể tích sang khối lượng và số mol từng chất):</b> Nhân đúng khối lượng riêng từng chất (<code>D<sub>r</sub> = 0.80 g/mL</code> cho rượu và <code>D<sub>n</sub> = 1.00 g/mL</code> cho nước) thu được <code>n(C₂H₅OH) = 18.4 ÷ 46.0 = 0.40 mol</code> và <code>n(H₂O) = 27.0 ÷ 18.0 = 1.50 mol</code>.</li>
          <li><b>Mở khóa 3 (Cộng gộp khí H₂ từ cả hai nguồn hiđro linh động):</b> Với <code>Na</code> lấy dư, mỗi mol <code>H₂O</code> cũng như mỗi mol <code>C₂H₅OH</code> đều nhường <code>1 mol H</code> linh động tạo <code>0.5 mol H₂</code>, chốt tổng <code>n(H₂) = 0.75 + 0.20 = 0.95 mol</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Tách thể tích rượu – nước & Hai phản ứng độc lập ★',
          title: 'Giải mã độ rượu ra số mol từng cấu tử rồi tính khí H₂ theo hai phương trình hợp thức',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện, Khai thác định nghĩa độ rượu &amp; Tách thể tích từng chất):</b></p>
            <ul>
              <li>Tổng thể tích dung dịch rượu đem thí nghiệm: <code>V<sub>dd</sub> = 50.0 mL</code>; độ rượu: <code>Đ<sub>r</sub> = 46°</code> (nghĩa là cứ <code>100 mL</code> dung dịch rượu thì chứa <code>46 mL C₂H₅OH</code> nguyên chất).</li>
              <li>Áp dụng công thức độ rượu để tính thể tích rượu etylic nguyên chất và thể tích nước có trong <code>50.0 mL</code> dung dịch (bỏ qua độ co thể tích khi pha trộn):</li>
            </ul>
            <div class="math-block">V(C₂H₅OH) = V<sub>dd</sub> × ` + H.frac('Đ<sub>r</sub>', '100°') + ` = 50.0 × ` + H.frac('46', '100') + ` = 23.0 mL &nbsp;;&nbsp; V(H₂O) = 50.0 − 23.0 = 27.0 mL</div>
            <p>✅ <b>Chốt Bước 1:</b> Mẫu <code>50.0 mL</code> rượu <code>46°</code> gồm đúng <code>23.0 mL C₂H₅OH</code> nguyên chất và <code>27.0 mL H₂O</code>.</p>

            <p><b>Bước 2 (Quy đổi thể tích sang khối lượng qua D &amp; Tính số mol từng chất phản ứng):</b></p>
            <p>Sử dụng khối lượng riêng chuẩn của từng chất lỏng nguyên chất (<code>D<sub>r</sub> = 0.80 g/mL</code>, <code>D<sub>n</sub> = 1.00 g/mL</code>) cùng khối lượng mol (<code>M(C₂H₅OH) = 46.0 g/mol</code>, <code>M(H₂O) = 18.0 g/mol</code>):</p>
            <div class="math-block">m(C₂H₅OH) = 23.0 × 0.80 = 18.4 g &nbsp;⟹&nbsp; n(C₂H₅OH) = ` + H.frac('18.4', '46.0') + ` = 0.40 mol</div>
            <div class="math-block">m(H₂O) = 27.0 × 1.00 = 27.0 g &nbsp;⟹&nbsp; n(H₂O) = ` + H.frac('27.0', '18.0') + ` = 1.50 mol</div>
            <p>✅ <b>Chốt Bước 2:</b> Trước khi thả <code>Na</code>, hệ chứa <code>0.40 mol C₂H₅OH</code> và tới <code>1.50 mol H₂O</code> (số mol nước gấp <code>3.75</code> lần số mol rượu!).</p>

            <p><b>Bước 3 (Viết hai phương trình hóa học với Na dư &amp; Cộng tổng số mol khí H₂):</b></p>
            <p>Vì kim loại <code>Na</code> được dùng dư, cả nước lẫn rượu etylic đều phản ứng hết <code>100%</code> tạo natri hiđroxit, natri etylat và giải phóng khí hiđro:</p>
            <div class="math-block">(1) &nbsp; 2H₂O + 2Na ` + H.rxn('') + ` 2NaOH + H₂↑ &nbsp;&nbsp;&nbsp;&nbsp;(1.50 mol H₂O ⟶ 0.75 mol H₂)</div>
            <div class="math-block">(2) &nbsp; 2C₂H₅OH + 2Na ` + H.rxn('') + ` 2C₂H₅ONa + H₂↑ &nbsp;&nbsp;(0.40 mol C₂H₅OH ⟶ 0.20 mol H₂)</div>
            <p>Cộng lượng khí <code>H₂</code> sinh ra từ cả hai phương trình <code>(1)</code> và <code>(2)</code>:</p>
            <div class="math-block">n(H₂) = n₁(H₂) + n₂(H₂) = ` + H.frac('1.50', '2') + ` + ` + H.frac('0.40', '2') + ` = 0.75 + 0.20 = 0.95 mol</div>
            <p>✅ <b>Chốt Bước 3:</b> Tổng lượng khí hiđro thoát ra từ cả nước và rượu etylic là <code>n(H₂) = 0.95 mol</code>.</p>

            <p><b>Bước 4 (Thử lại bảo toàn nguyên tử H linh động, Kiểm tra thứ nguyên &amp; Kết luận):</b></p>
            <ul>
              <li>Trong phân tử <code>C₂H₅OH</code>, <code>5</code> nguyên tử <code>H</code> gắn với cacbon ở gốc etyl <code>C₂H₅−</code> hoàn toàn không bị <code>Na</code> đẩy ra; chỉ có <code>1</code> nguyên tử <code>H</code> gắn với oxi trong nhóm <code>−OH</code> (<code>0.40 mol</code>) và <code>1</code> trong <code>2</code> nguyên tử <code>H</code> của mỗi phân tử <code>H−OH</code> (<code>1.50 mol</code>) chuyển thành <code>H₂</code>: <code>2 × n(H₂) = 2 × 0.95 = 1.90 mol = 0.40 + 1.50</code> (khớp tuyệt đối!).</li>
            </ul>
            <p>✅ <b>Chốt Bước 4:</b> Tổng số mol khí <code>H₂</code> thoát ra sau khi phản ứng kết thúc là <code>0.95 mol</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Quy đổi chung họ R−OH & Bảo toàn nhóm −OH',
          title: 'Gộp nước (H−OH) và ancol (C₂H₅−OH) thành mô hình phân tử đơn chức R−OH duy nhất',
          bodyHtml: `
            <p><b>Bước 1 (Nhận diện bản chất đồng đẳng cấu tạo nhóm hiđroxyl linh động R−OH):</b></p>
            <p>Xét dưới lăng kính cấu tạo phân tử Chuyên Hóa: nước có công thức cấu tạo <code>H−OH</code> còn ancol etylic có công thức cấu tạo <code>C₂H₅−OH</code>. Cả hai hợp chất đều có thể biểu diễn chung dưới một công thức tổng quát duy nhất là <b><code>R−OH</code></b> (trong đó gốc <code>R</code> là nguyên tử <code>−H</code> hoặc gốc hiđrocacbon <code>−C₂H₅</code>), mỗi phân tử chứa đúng <code>1</code> nhóm <code>−OH</code> linh động.</p>
            <p>✅ <b>Chốt Bước 1:</b> Mọi cấu tử trong cốc rượu <code>46°</code> đều thuộc họ đơn chức <code>R−OH</code> có đúng <code>1</code> nguyên tử <code>H</code> phản ứng được với <code>Na</code>.</p>

            <p><b>Bước 2 (Tính nhanh số mol hai cấu tử &amp; Gộp tổng số mol nhóm −OH toàn hệ):</b></p>
            <p>Từ <code>50.0 mL</code> dung dịch rượu <code>46°</code>, xác định trực tiếp số mol từng thành phần mang nhóm <code>−OH</code>:</p>
            <div class="math-block">n(C₂H₅OH) = ` + H.frac('50.0 × 0.46 × 0.80', '46.0') + ` = 0.40 mol &nbsp;;&nbsp; n(H₂O) = ` + H.frac('50.0 × (1 − 0.46) × 1.00', '18.0') + ` = 1.50 mol</div>
            <div class="math-block">∑n(R−OH) = ∑n(−OH) = n(C₂H₅OH) + n(H₂O) = 0.40 + 1.50 = 1.90 mol</div>
            <p>✅ <b>Chốt Bước 2:</b> Toàn bộ dung dịch tương đương với <code>1.90 mol</code> phân tử <code>R−OH</code> phản ứng hoàn toàn với <code>Na</code> dư.</p>

            <p><b>Bước 3 (Viết một phương trình tổng quát duy nhất &amp; Chốt số mol H₂):</b></p>
            <p>Khi cho lượng dư kim loại <code>Na</code> tác dụng với hỗn hợp <code>R−OH</code>, toàn bộ nhóm <code>−OH</code> chuyển hóa định lượng theo phương trình gộp:</p>
            <div class="math-block">2R−OH + 2Na ` + H.rxn('') + ` 2R−ONa + H₂↑ &nbsp;⟹&nbsp; n(H₂) = ` + H.frac('1', '2') + ` × ∑n(−OH) = ` + H.frac('1.90', '2') + ` = 0.95 mol</div>
            <p>✅ <b>Chốt Bước 3:</b> Bảo toàn hiđro linh động trên sơ đồ gộp cho ngay <code>n(H₂) = 0.95 mol</code> chỉ qua một dòng biểu thức.</p>

            <p><b>Bước 4 (Đánh giá ưu thế sư phạm của phương pháp quy đổi nhóm chức −OH):</b></p>
            <p>Phương pháp bảo toàn nhóm <code>−OH</code> tỏ ra vô địch khi đề thi mở rộng sang dung dịch nước của <b>hỗn hợp nhiều ancol đơn chức và đa chức</b> (ví dụ hỗn hợp rượu etylic, metanol, etylen glicol <code>C₂H₄(OH)₂</code> có <code>2</code> nhóm <code>−OH</code>, glixerol <code>C₃H₅(OH)₃</code> có <code>3</code> nhóm <code>−OH</code> và nước): bất kể có bao nhiêu chất, ta luôn có công thức vạn năng <code>n(H₂) = 0.5 × ∑[k<sub>i</sub> · n<sub>i</sub>]</code> không cần viết rời từng phương trình!</p>
            <p>✅ <b>Chốt Bước 4:</b> Công thức bất biến <code>n(H₂) = 0.5 × ∑n(−OH) = 0.95 mol</code> khớp tuyệt đối với Cách 1.</p>
          `
        },
        {
          tab: 'Cách 3: Bảo toàn khối lượng & Tăng giảm khối lượng muối – ancolat',
          title: 'Kiểm soát toàn bộ cân bằng khối lượng dung dịch + Na phản ứng = chất rắn kiềm/ancolat + khí H₂',
          bodyHtml: `
            <p><b>Bước 1 (Xác định tổng khối lượng dung dịch rượu 46° ban đầu):</b></p>
            <p>Tính khối lượng từng cấu tử lỏng trong <code>50.0 mL</code> rượu <code>46°</code> (gồm <code>23.0 mL</code> rượu và <code>27.0 mL</code> nước) để lập tổng khối lượng dung dịch trước phản ứng:</p>
            <div class="math-block">m(C₂H₅OH) = 23.0 × 0.80 = 18.4 g (0.40 mol) &nbsp;;&nbsp; m(H₂O) = 27.0 × 1.00 = 27.0 g (1.50 mol)</div>
            <div class="math-block">m<sub>dd rượu</sub> = m(C₂H₅OH) + m(H₂O) = 18.4 + 27.0 = 45.4 g</div>
            <p>✅ <b>Chốt Bước 1:</b> Khối lượng thực tế của <code>50.0 mL</code> dung dịch rượu <code>46°</code> là <code>m<sub>dd</sub> = 45.4 g</code> (khối lượng riêng trung bình <code>0.908 g/mL</code>).</p>

            <p><b>Bước 2 (Tính lượng Na thực phản ứng &amp; Khối lượng sản phẩm rắn NaOH + C₂H₅ONa):</b></p>
            <p>Mỗi mol <code>C₂H₅OH</code> (<code>46.0 g/mol</code>) tác dụng vừa đủ với <code>1 mol Na</code> (<code>23.0 g/mol</code>) tạo <code>1 mol</code> natri etylat <code>C₂H₅ONa</code> (<code>M = 68.0 g/mol</code>); tương tự mỗi mol <code>H₂O</code> (<code>18.0 g/mol</code>) tác dụng vừa đủ với <code>1 mol Na</code> tạo <code>1 mol NaOH</code> (<code>M = 40.0 g/mol</code>):</p>
            <div class="math-block">n(Na<sub>pư</sub>) = 0.40 + 1.50 = 1.90 mol &nbsp;⟹&nbsp; m(Na<sub>pư</sub>) = 1.90 × 23.0 = 43.7 g</div>
            <div class="math-block">m<sub>sản phẩm kiềm + ancolat</sub> = 0.40 × 68.0 + 1.50 × 40.0 = 27.2 + 60.0 = 87.2 g</div>
            <p>✅ <b>Chốt Bước 2:</b> Đã có <code>43.7 g Na</code> đi vào phản ứng, chuyển hóa toàn bộ dung dịch thành <code>87.2 g</code> hỗn hợp <code>(C₂H₅ONa + NaOH)</code>.</p>

            <p><b>Bước 3 (Áp dụng Định luật Bảo toàn Khối lượng giải khối lượng và số mol khí H₂):</b></p>
            <p>Lập phương trình bảo toàn khối lượng cho phần vật chất thực sự tham gia chuyển hóa hóa học (không tính mẩu <code>Na</code> rắn còn dư chưa tan):</p>
            <div class="math-block">m<sub>dd rượu</sub> + m(Na<sub>pư</sub>) = m<sub>(C₂H₅ONa + NaOH)</sub> + m(H₂) &nbsp;⟹&nbsp; m(H₂) = 45.4 + 43.7 − 87.2 = 1.90 g</div>
            <div class="math-block">n(H₂) = ` + H.frac('m(H₂)', 'M(H₂)') + ` = ` + H.frac('1.90', '2.0') + ` = 0.95 mol</div>
            <p>✅ <b>Chốt Bước 3:</b> Khối lượng khí hiđro bay đi là <code>1.90 g</code>, ứng với đúng <code>n(H₂) = 0.95 mol</code>.</p>

            <p><b>Bước 4 (Ý nghĩa thực chiến cho bài toán tìm độ tăng khối lượng bình &amp; Khối lượng chất rắn cô cạn):</b></p>
            <p>Cách 3 cung cấp đồng thời hai con số vàng thường xuyên bị hỏi kèm trong đề thi vào 10 Chuyên KHTN: <b>độ tăng khối lượng bình</b> sau khi thả <code>43.7 g Na</code> vừa đủ là <code>Δm<sub>bình</sub> = m(Na) − m(H₂) = 43.7 − 1.90 = 41.8 g = 22.0 × n(Na)</code>, và <b>khối lượng chất rắn khan</b> thu được khi cô cạn là <code>87.2 g</code>!</p>
            <p>✅ <b>Chốt Bước 4:</b> Cả ba con đường độc lập đều hội tụ chính xác tuyệt đối tại đáp số <code>0.95 mol H₂</code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Tổng số mol khí <code>H₂</code> thoát ra từ cả nước và rượu etylic khi tác dụng với <code>Na</code> dư là <code>0.95 mol</code>.',
      answerCalcHtml: '<code>V<sub>EtOH</sub> = 50.0 × 0.46 = 23.0 mL ⟹ n<sub>EtOH</sub> = (23.0 × 0.80) ÷ 46.0 = 0.40 mol; V<sub>H₂O</sub> = 27.0 mL ⟹ n<sub>H₂O</sub> = 27.0 ÷ 18.0 = 1.50 mol ⟹ n(H₂) = 0.5 × (0.40 + 1.50) = 0.95 mol</code>.',
      answerVerifyHtml: 'Kiểm chứng từng nguồn khí: rượu etylic đóng góp <code>0.40 ÷ 2 = 0.20 mol H₂</code> còn phần nước đi kèm đóng góp tới <code>1.50 ÷ 2 = 0.75 mol H₂</code>; cộng lại <code>0.20 + 0.75 = 0.95 mol</code> (khối lượng <code>1.90 g H₂</code>, bảo toàn khối lượng <code>45.4 + 43.7 − 87.2 = 1.90 g</code> khớp 100%).',
      trapHtml: '<div class="trap-title">⚠️ Sai lầm &amp; Bẫy kinh điển bài toán Độ Rượu tác dụng Natri</div><ul><li><b>Bẫy 1 (Quên hẳn phản ứng của 27.0 mL nước với Na — lỗi mất điểm số 1!):</b> Thí sinh chỉ tính <code>n(C₂H₅OH) = 0.40 mol</code> rồi vội vàng kết luận <code>n(H₂) = 0.20 mol</code> (sai lệch gần 5 lần vì quên rằng <code>1.50 mol H₂O</code> trong cốc rượu <code>46°</code> cũng tác dụng mãnh liệt với <code>Na</code> dư sinh thêm <code>0.75 mol H₂</code>!).</li><li><b>Bẫy 2 (Ngộ nhận độ rượu 46° là nồng độ phần trăm khối lượng C% = 46%):</b> Lấy nhầm <code>50.0 g × 46% = 23.0 g</code> rượu (quên nhân khối lượng riêng <code>D<sub>r</sub> = 0.80 g/mL</code>!), dẫn tới <code>n(C₂H₅OH) = 0.50 mol</code> và đáp số sai <code>1.00 mol H₂</code>!</li><li><b>Bẫy 3 (Quên hệ số 1/2 khi chuyển từ số mol −OH sang số mol phân tử H₂):</b> Tính đúng tổng số mol hai chất <code>0.40 + 1.50 = 1.90 mol</code> nhưng quên chia đôi (<code>2R−OH ⟶ 1H₂</code>), điền nhầm đáp số gấp đôi <code>1.90 mol</code>!</li></ul>',
      mindsetHtml: '<p><b>Mở rộng &amp; Tổng quát hóa:</b> Vì sao trong phòng thí nghiệm hữu cơ không bao giờ dùng kim loại <code>Na</code> để làm khô cồn <code>96°</code> ngay từ đầu, mà phải chưng cất với vôi sống <code>CaO</code> lên <code>99.5°</code> trước rồi mới dùng một mẩu nhỏ <code>Na</code> để đuổi vết nước cuối cùng? Chính Bài 1 đã chứng minh bằng con số: nước có phân tử khối nhỏ (<code>18</code> so với <code>46</code>) và khối lượng riêng lớn hơn rượu nên chỉ một tỉ lệ thể tích nước nhỏ cũng ngốn một lượng <code>Na</code> khổng lồ và tỏa nhiệt cực kỳ nguy hiểm!</p>',
      exam2: {
        title: 'Chuỗi Thủy Phân – Lên Men Tinh Bột Sắn Sản Xuất Cồn Sát Khuẩn 69°',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa Lam Sơn, Phan Bội Châu & Olympic Hóa Học Trẻ Châu Á',
        twistSummary: 'Kết nối mắt xích polime tinh bột (M = 162) qua hai hiệu suất nối tiếp H₁ × H₂ rồi quy đổi khối lượng rượu sang thể tích cồn 69° qua khối lượng riêng D = 0.80 g/mL.',
        answerUnit: 'L',
        answerTolerance: { value: 8.0, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập thể tích cồn 69° thu được (L)...',
        acceptedAnswers: ['8', '8.0', '8,0', '8.00'],
        statementHtml: `
          <p>Từ <code>16.2 kg</code> sắn lát khô chứa <code>80.0%</code> tinh bột <code>(C₆H₁₀O₅)<sub>n</sub></code> (khối lượng mol một mắt xích <code>M = 162.0 g/mol</code>), người ta thực hiện thủy phân thành glucozơ với hiệu suất <code>H₁ = 75.0%</code>, rồi lên men glucozơ thành rượu etylic (<code>C₂H₅OH</code>, <code>M = 46.0 g/mol</code>, khối lượng riêng <code>D = 0.80 g/mL</code>) với hiệu suất <code>H₂ = 80.0%</code>. Toàn bộ rượu etylic nguyên chất thu được đem pha với nước cất thành cồn y tế sát khuẩn <code>69°</code>.</p>
          <p>Tính thể tích cồn <code>69°</code> thu được (theo đơn vị <code>L</code>).</p>
        `,
        hints: [
          'Đừng băn khoăn về hệ số trùng hợp <code>n</code> trong <code>(C₆H₁₀O₅)<sub>n</sub></code>: hãy tính trực tiếp số mol <b>mắt xích</b> <code>C₆H₁₀O₅</code> (<code>M = 162.0 g/mol</code>) có trong phần tinh bột nguyên chất (<code>80.0%</code> của <code>16.2 kg</code>)!',
          'Mỗi <code>1 mol</code> mắt xích <code>C₆H₁₀O₅</code> thủy phân cho <code>1 mol</code> glucozơ, rồi lên men sinh ra <b><code>2 mol C₂H₅OH</code></b> (nhân đồng thời hai hiệu suất nối tiếp <code>H₁ × H₂ = 0.75 × 0.80 = 0.60</code>).',
          'Đổi khối lượng <code>C₂H₅OH</code> ra thể tích rượu nguyên chất bằng <code>V<sub>r</sub> = m<sub>r</sub> ÷ D</code> (nhớ <code>0.80 g/mL = 0.80 kg/L</code>!), sau đó chia cho <code>(69 ÷ 100)</code> để tìm thể tích cồn <code>69°</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Đây là bài toán dây chuyền công nghệ sinh học – hóa hữu cơ kinh điển bậc nhất trong đề thi vào 10 Chuyên Hóa trên toàn quốc, ghép liền mạch 4 mắt xích thực tế: <i>Độ tinh khiết nguyên liệu nông sản (80%) → Thủy phân cắt mạch polime tinh bột (H₁ = 75%) → Lên men kỵ khí bằng nấm men (H₂ = 80%) → Pha chế độ cồn thương phẩm qua khối lượng riêng (D = 0.80 kg/L, 69°)</i>. Bí quyết chống rối hệ số <code>n</code> của polime là áp dụng <b>Phương pháp Bảo toàn Mắt xích Cacbon 6C</b>: cứ <code>1</code> mắt xích <code>−C₆H₁₀O₅−</code> (<code>162 g/mol</code>) chứa <code>6</code> nguyên tử cacbon sẽ sinh ra <code>1</code> phân tử glucozơ <code>C₆H₁₂O₆</code>, rồi cắt đôi thành <code>2</code> phân tử rượu etylic <code>C₂H₅OH</code> (<code>4C</code>) và <code>2</code> phân tử <code>CO₂↑</code> (<code>2C</code>)!</p>
          <ol>
            <li><b>Mở khóa 1 (Lọc tạp chất sắn khô &amp; Quy về số mol mắt xích 162):</b> Khối lượng tinh bột nguyên chất là <code>16.2 × 0.80 = 12.96 kg = 12 960 g</code>, ứng với đúng <code>12 960 ÷ 162.0 = 80.0 mol</code> mắt xích <code>C₆H₁₀O₅</code>.</li>
            <li><b>Mở khóa 2 (Nhân hiệu suất kép toàn dây chuyền &amp; Hệ số 2 rượu):</b> Hiệu suất gộp 2 chặng là <code>H = 0.75 × 0.80 = 0.60</code>; số mol rượu thực tế là <code>2 × 80.0 × 0.60 = 96.0 mol</code>, nặng <code>96.0 × 46.0 = 4416 g = 4.416 kg</code>.</li>
            <li><b>Mở khóa 3 (Chuyển khối lượng sang thể tích rượu nguyên chất rồi pha cồn 69°):</b> Với <code>D = 0.80 kg/L</code>, thể tích rượu nguyên chất là <code>4.416 ÷ 0.80 = 5.52 L</code>; pha thành cồn <code>69°</code> thu được <code>V<sub>cồn</sub> = 5.52 × 100 ÷ 69 = 8.00 L</code> tròn trịa!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện dây chuyền, Đồng bộ đơn vị kg – L &amp; Tính lượng mắt xích tinh bột):</b></p>
          <ul>
            <li>Khối lượng sắn lát khô nguyên liệu: <code>m<sub>sắn</sub> = 16.2 kg</code> chứa <code>80.0%</code> tinh bột <code>(C₆H₁₀O₅)<sub>n</sub></code> ⇒ Khối lượng tinh bột nguyên chất: <code>m<sub>tb</sub> = 16.2 × 0.80 = 12.96 kg = 12 960 g</code>.</li>
            <li>Tính theo đơn vị mắt xích cơ sở <code>C₆H₁₀O₅</code> (<code>M = 162.0 g/mol</code>, khử hoàn toàn ẩn số trùng hợp <code>n</code>):</li>
          </ul>
          <div class="math-block">n<sub>mắt xích</sub>(C₆H₁₀O₅) = ` + H.frac('12 960 g', '162.0 g/mol') + ` = 80.0 mol</div>
          <p>✅ <b>Chốt Bước 1:</b> Nguyên liệu đầu vào cung cấp chính xác <code>80.0 mol</code> mắt xích tinh bột <code>C₆H₁₀O₅</code> nguyên chất.</p>

          <p><b>Bước 2 (Thiết lập sơ đồ phản ứng nối tiếp &amp; Tính lượng rượu etylic thực tế theo H₁ × H₂):</b></p>
          <p>Viết hai phương trình chuyển hóa sinh học tính trên mỗi mắt xích <code>C₆H₁₀O₅</code>:</p>
          <div class="math-block">C₆H₁₀O₅ + H₂O ` + H.rxn('H⁺ / enzim, H₁ = 75%') + ` C₆H₁₂O₆ ` + H.rxn('men rượu, 30–32 °C, H₂ = 80%') + ` 2C₂H₅OH + 2CO₂↑</div>
          <p>Theo sơ đồ hợp thức <code>1 C₆H₁₀O₅ ⟶ 2 C₂H₅OH</code> kết hợp tích hai hiệu suất nối tiếp <code>H<sub>chuỗi</sub> = H₁ × H₂ = 0.75 × 0.80 = 0.60</code> (<code>60.0%</code>), ta tính số mol và khối lượng rượu etylic nguyên chất thu được:</p>
          <div class="math-block">n(C₂H₅OH) = 2 × 80.0 × 0.75 × 0.80 = 96.0 mol &nbsp;⟹&nbsp; m(C₂H₅OH) = 96.0 × 46.0 = 4416 g = 4.416 kg</div>
          <p>✅ <b>Chốt Bước 2:</b> Kết thúc quá trình lên men và chưng cất tách rượu, thu được <code>96.0 mol</code> (<code>4.416 kg</code>) <code>C₂H₅OH</code> nguyên chất.</p>

          <p><b>Bước 3 (Quy đổi sang thể tích rượu nguyên chất qua D &amp; Tính thể tích cồn sát khuẩn 69°):</b></p>
          <p>Lưu ý đồng bộ thứ nguyên chuẩn quốc tế: <code>D = 0.80 g/mL = 0.80 kg/L</code>. Thể tích <code>C₂H₅OH</code> nguyên chất thu được là:</p>
          <div class="math-block">V(C₂H₅OH) = ` + H.frac('m(C₂H₅OH)', 'D') + ` = ` + H.frac('4.416 kg', '0.80 kg/L') + ` = 5.52 L</div>
          <p>Khi pha loãng toàn bộ <code>5.52 L</code> rượu nguyên chất với nước cất thành cồn y tế <code>69°</code> (theo định nghĩa <code>Đ<sub>r</sub> = [V(C₂H₅OH) ÷ V<sub>cồn</sub>] × 100° = 69°</code>), thể tích cồn thu được là:</p>
          <div class="math-block">V<sub>cồn 69°</sub> = V(C₂H₅OH) × ` + H.frac('100°', '69°') + ` = 5.52 × ` + H.frac('100', '69') + ` = ` + H.frac('552', '69') + ` = 8.00 L</div>
          <p>✅ <b>Chốt Bước 3:</b> Pha chế hoàn chỉnh thu được đúng <code>8.00 L</code> (<code>8 L</code>) cồn sát khuẩn y tế <code>69°</code>.</p>

          <p><b>Bước 4 (Kiểm chứng ngược từ sản phẩm cồn 69° về khối lượng sắn lát khô &amp; Kết luận):</b></p>
          <ul>
            <li>Trong <code>8.00 L</code> cồn <code>69°</code> chứa <code>8.00 × 0.69 = 5.52 L</code> rượu nguyên chất, nặng <code>5.52 × 0.80 = 4.416 kg</code> (<code>96.0 mol EtOH</code>).</li>
            <li>Truy ngược qua hai hiệu suất và độ tinh khiết sắn: <code>n(mắt xích cần) = (96.0 ÷ 2) ÷ (0.75 × 0.80) = 48.0 ÷ 0.60 = 80.0 mol</code> ⇒ <code>m<sub>sắn</sub> = (80.0 × 0.162 kg) ÷ 0.80 = 12.96 ÷ 0.80 = 16.2 kg</code> (khớp tuyệt đối <code>100%</code>!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Thể tích cồn <code>69°</code> thu được là <code>8 L</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Tỉ số Khối lượng Hợp thức Công nghiệp — giữ nguyên đơn vị kg &amp; L):</b></p>
          <p>Trong kỹ thuật hóa công nghiệp, khi tính toán ở quy mô <code>kg</code> hoặc <code>tấn</code>, ta không cần đổi ra gam hay mol trung gian mà lập thẳng tỉ số khối lượng trên sơ đồ <code>C₆H₁₀O₅ (162) ⟶ 2C₂H₅OH (2 × 46 = 92)</code>: cứ <code>162 kg</code> tinh bột lý thuyết cho ra đúng <code>92 kg</code> rượu etylic nguyên chất!</p>

          <p><b>Bước 2 (Ghép một biểu thức dây chuyền liên hoàn duy nhất từ m<sub>sắn</sub> ra V<sub>cồn</sub>):</b></p>
          <p>Gộp tất cả các hệ số chuyển đổi thành một chuỗi phân số tự triệt tiêu ước chung <code>16.2 ÷ 162 = 0.10</code> và <code>92 ÷ 69 = 4 ÷ 3</code>:</p>
          <div class="math-block">V<sub>cồn</sub> = ` + H.frac('16.2 × 0.80 × 92 × 0.75 × 0.80', '162 × 0.80 × 0.69') + ` = 0.10 × 0.80 × ` + H.frac('92', '0.69') + ` × 0.75 = 0.060 × ` + H.frac('400', '3') + ` = 8.0 L</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Nhìn vào phép rút gọn kỳ diệu ở Cách 2 (<code>0.80</code> ở tử số và <code>D = 0.80</code> ở mẫu số triệt tiêu nhau ngay lập tức, <code>92 ÷ 69 = 4/3</code> nhân <code>0.75 = 3/4</code> bằng đúng <code>1</code>!), ta hiểu vì sao các thầy ra đề Chuyên Hóa luôn chọn cặp số <code>(16.2 kg ; 69° ; 46° ; 92°)</code>: dùng biểu thức gộp giúp tính nhẩm chính xác tuyệt đối không cần máy tính bỏ túi!</p>
        `,
        finalAnswerHtml: 'Thể tích cồn sát khuẩn y tế <code>69°</code> sản xuất được là <code>8 L</code> (<code>8.0 L</code>).',
        answerCalcHtml: '<code>m<sub>tb</sub> = 16.2 × 0.80 = 12.96 kg ⟹ n<sub>mắt xích</sub> = 12960 ÷ 162 = 80.0 mol ⟹ n<sub>EtOH</sub> = 2 × 80.0 × 0.75 × 0.80 = 96.0 mol (4.416 kg) ⟹ V<sub>EtOH</sub> = 4.416 ÷ 0.80 = 5.52 L ⟹ V<sub>cồn 69°</sub> = 5.52 ÷ 0.69 = 8.0 L</code>.',
        answerVerifyHtml: 'Kiểm chứng tỉ số gộp: <code>(16.2 ÷ 162) × 0.80 × 92 × 0.75 × 0.80 ÷ (0.80 × 0.69) = 0.10 × 0.80 × (400/3) × (3/4) = 8.0 L</code> khớp 100%.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy dây chuyền lên men làm rớt điểm nhiều nhất trong đề Chuyên Hóa</div><ul><li><b>Bẫy 1 (Quên hệ số 2 trước C₂H₅OH trong phản ứng lên men glucozơ):</b> Viết nhầm <code>1 glucozơ ⟶ 1 rượu</code> dẫn tới thể tích cồn chỉ còn một nửa là <code>4.0 L</code>! Luôn kiểm tra bảo toàn Cacbon: <code>C₆H₁₂O₆ (6C) ⟶ 2C₂H₅OH (4C) + 2CO₂ (2C)</code>.</li><li><b>Bẫy 2 (Chia cho hiệu suất thay vì nhân hiệu suất ở bài toán thuận):</b> Đề cho nguyên liệu đầu vào (<code>16.2 kg</code> sắn) hỏi sản phẩm cuối (<code>V<sub>cồn</sub></code>) là <b>bài toán thuận</b> nên sản phẩm thực tế phải nhỏ hơn lý thuyết (<b>nhân</b> <code>0.75 × 0.80</code>); nếu chia nhầm cho <code>0.60</code> sẽ ra đáp số phi lý <code>22.2 L</code>! (Chỉ khi bài toán ngược cho sản phẩm hỏi nguyên liệu mới chia hiệu suất!).</li><li><b>Bẫy 3 (Nhân nhầm D = 0.80 thay vì chia D khi đổi khối lượng sang thể tích):</b> Từ <code>m<sub>r</sub> = 4.416 kg</code> lại lấy <code>4.416 × 0.80</code> thay vì <code>4.416 ÷ 0.80</code>, hoặc dừng lại ở <code>5.52 L</code> rượu nguyên chất mà quên bước pha loãng thành cồn <code>69°</code>!</li></ul>'
      },
      exam3: {
        title: 'Thủy Phân Đường Saccarozơ Không Hoàn Toàn & Hệ Số Bốn Bạc (4Ag) Tráng Gương',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên KHTN, Chuyên Sư Phạm & IJSO — Hóa Sinh Cacbohiđrat',
        twistSummary: 'Trong môi trường kiềm NH₃, fructozơ chuyển hóa thuận nghịch thành glucozơ nên mỗi phân tử saccarozơ bị thủy phân sinh ra tổng cộng 4Ag↓, còn saccarozơ dư không tráng bạc!',
        answerUnit: 'g',
        answerTolerance: { value: 32.4, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập khối lượng bạc Ag kết tủa thu được (g)...',
        acceptedAnswers: ['32.4', '32,4', '32.40'],
        statementHtml: `
          <p>Đun nóng <code>34.2 g</code> đường saccarozơ (<code>C₁₂H₂₂O₁₁</code>, <code>M = 342.0 g/mol</code>) trong dung dịch axit vô cơ loãng với hiệu suất phản ứng thủy phân đạt <code>H = 75.0%</code>. Sau khi làm nguội, trung hòa hết axit bằng kiềm rồi đun nóng nhẹ toàn bộ dung dịch thu được với lượng dư dung dịch <code>AgNO₃/NH₃</code> (thuốc thử Tollens; trong môi trường amoniac, cả glucozơ lẫn fructozơ đều tham gia tráng bạc hoàn toàn tạo <code>2 mol Ag</code> trên mỗi mol monosaccarit, còn saccarozơ dư không tráng bạc; cho <code>Ag = 108.0</code>).</p>
          <p>Tính khối lượng bạc <code>Ag</code> kết tủa thu được (theo đơn vị <code>g</code>).</p>
        `,
        hints: [
          'Tính số mol saccarozơ ban đầu <code>n₀ = 34.2 ÷ 342.0 = 0.100 mol</code>; vì hiệu suất <code>H = 75.0%</code> nên chỉ có <code>0.075 mol</code> saccarozơ bị thủy phân, còn <code>0.025 mol</code> saccarozơ dư!',
          'Viết phương trình thủy phân: <code>1 mol</code> saccarozơ phản ứng tạo ra đồng thời <code>1 mol</code> glucozơ <b>VÀ</b> <code>1 mol</code> fructozơ (tức <code>0.075 mol</code> glucozơ + <code>0.075 mol</code> fructozơ).',
          'Trong môi trường <code>NH₃</code>, fructozơ đồng phân hóa thành glucozơ nên <b>cả hai</b> đều tráng bạc cho <code>2Ag</code> mỗi chất (tổng cộng <code>4Ag</code> trên mỗi phân tử saccarozơ đã thủy phân), còn saccarozơ dư cho <code>0 Ag</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Vì sao phân tử fructozơ là một xetozơ (chứa nhóm xeton <code>−CO−</code> ở <code>C₂</code> chứ không có sẵn nhóm anđehit <code>−CHO</code> ở <code>C₁</code> như glucozơ) mà khi gặp thuốc thử Tollens <code>[Ag(NH₃)₂]OH</code> lại tráng gương sáng bóng tạo <code>2 mol Ag</code> chẳng kém gì glucozơ? Bí mật cơ chế hữu cơ nằm ở <b>môi trường bazơ nhẹ của dung dịch <code>NH₃</code></b>: dưới tác dụng xúc tác bazơ (cơ chế chuyển vị Lobry de Bruyn – Alberda van Ekenstein), fructozơ nhanh chóng đồng phân hóa thuận nghịch qua trung gian <i>1,2-enđiol</i> thành glucozơ (<code>Fructozơ ⇌ Enđiol ⇌ Glucozơ</code>); glucozơ vừa sinh ra bị <code>[Ag(NH₃)₂]⁺</code> oxi hóa kéo cân bằng dịch chuyển hoàn toàn sang phải! Ngược lại, phân tử đường mía <b>saccarozơ</b> được ghép từ gốc <code>α-glucozơ</code> (tại <code>C₁</code>) với gốc <code>β-fructozơ</code> (tại <code>C₂</code>) khóa chết cả hai tâm hemiaxetal/hemixetal nên không thể mở vòng và hoàn toàn <b>không tráng bạc</b>!</p>
          <ol>
            <li><b>Mở khóa 1 (Phân định lượng saccarozơ đã thủy phân và lượng còn dư):</b> Từ <code>n₀ = 0.100 mol</code> và <code>H = 75.0%</code>, có <code>n<sub>pư</sub> = 0.075 mol</code> bị cắt mạch và <code>n<sub>dư</sub> = 0.025 mol</code> trơ hoàn toàn với thuốc thử Tollens.</li>
            <li><b>Mở khóa 2 (Kiểm đếm hai monosaccarit đồng mol sau thủy phân):</b> <code>0.075 mol</code> saccarozơ thủy phân sinh ra <code>0.075 mol</code> glucozơ + <code>0.075 mol</code> fructozơ (tổng cộng <code>0.150 mol</code> monosaccarit).</li>
            <li><b>Mở khóa 3 (Nhân hệ số tráng gương 2Ag cho cả hai monosaccarit):</b> Tổng số mol bạc kết tủa là <code>n(Ag) = 2 × 0.075 + 2 × 0.075 = 0.300 mol</code>, tương ứng khối lượng <code>m(Ag) = 0.300 × 108.0 = 32.4 g</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện, Tính số mol saccarozơ ban đầu &amp; Phân tích thành phần sau thủy phân):</b></p>
          <ul>
            <li>Số mol đường saccarozơ ban đầu đem đun với axit loãng: <code>n₀(C₁₂H₂₂O₁₁) = 34.2 ÷ 342.0 = 0.100 mol</code>.</li>
            <li>Với hiệu suất thủy phân <code>H = 75.0%</code>, lượng saccarozơ thực tế tham gia phản ứng thủy phân và lượng còn dư là:</li>
          </ul>
          <div class="math-block">n<sub>pư</sub>(saccarozơ) = 0.100 × ` + H.frac('75.0', '100') + ` = 0.075 mol &nbsp;;&nbsp; n<sub>dư</sub>(saccarozơ) = 0.100 − 0.075 = 0.025 mol</div>
          <p>✅ <b>Chốt Bước 1:</b> Dung dịch sau thủy phân có <code>0.075 mol</code> saccarozơ đã chuyển hóa và <code>0.025 mol</code> saccarozơ còn nguyên vẹn.</p>

          <p><b>Bước 2 (Viết phương trình thủy phân &amp; Giải thích lý do phải trung hòa axit trước khi tráng bạc):</b></p>
          <p>Dưới xúc tác axit vô cơ loãng đun nóng, mỗi phân tử saccarozơ cộng <code>1</code> phân tử nước cắt đứt liên kết <code>α-1,2-glicozit</code> tạo hai monosaccarit đồng phân:</p>
          <div class="math-block">C₁₂H₂₂O₁₁ + H₂O ` + H.rxn('H⁺, t°') + ` C₆H₁₂O₆ (glucozơ) + C₆H₁₂O₆ (fructozơ)</div>
          <ul>
            <li>Theo phương trình: <code>n(glucozơ) = n(fructozơ) = n<sub>pư</sub>(saccarozơ) = 0.075 mol</code>.</li>
            <li><b>Lưu ý kỹ thuật thực nghiệm sống còn:</b> Bắt buộc phải trung hòa hết axit dư trước khi thêm <code>AgNO₃/NH₃</code>, vì nếu còn axit <code>H⁺</code> thì <code>H⁺</code> sẽ phá hủy phức amoniac bạc <code>[Ag(NH₃)₂]⁺</code> (hoặc nếu dùng <code>HCl</code> làm xúc tác sẽ tạo ngay tủa trắng <code>AgCl↓</code> làm hỏng thí nghiệm tráng gương!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Hỗn hợp đem tráng bạc chứa <code>0.075 mol</code> glucozơ, <code>0.075 mol</code> fructozơ và <code>0.025 mol</code> saccarozơ dư.</p>

          <p><b>Bước 3 (Tính tổng số mol và khối lượng bạc kết tủa theo cơ chế đồng phân hóa kiềm):</b></p>
          <p>Trong môi trường kiềm của dung dịch <code>NH₃</code>, saccarozơ dư không phản ứng (<code>0 mol Ag</code>), trong khi fructozơ chuyển hóa thuận nghịch thành glucozơ nên cả hai monosaccarit đều tráng bạc định lượng theo tỉ lệ <code>1 : 2</code>:</p>
          <div class="math-block">HOCH₂[CHOH]₄CHO + 2[Ag(NH₃)₂]OH ` + H.rxn('t° nhẹ') + ` HOCH₂[CHOH]₄COONH₄ + 2Ag↓ + 3NH₃ + H₂O</div>
          <div class="math-block">n(Ag) = 2 × n(glucozơ) + 2 × n(fructozơ) = 2 × 0.075 + 2 × 0.075 = 0.300 mol</div>
          <div class="math-block">m(Ag) = n(Ag) × M(Ag) = 0.300 × 108.0 = 32.4 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Khối lượng kết tủa bạc kim loại bám trên thành ống nghiệm là <code>m(Ag) = 32.4 g</code>.</p>

          <p><b>Bước 4 (Kiểm tra giới hạn biên hiệu suất H = 0% và H = 100% &amp; Kết luận):</b></p>
          <ul>
            <li>Nếu chưa thủy phân (<code>H = 0%</code>): toàn bộ <code>0.100 mol</code> là saccarozơ không có tính khử ⇒ <code>m(Ag) = 0 g</code>.</li>
            <li>Nếu thủy phân hoàn toàn (<code>H = 100%</code>): thu được <code>0.400 mol Ag</code> nặng <code>43.2 g</code>; tại <code>H = 75.0%</code> khối lượng bạc đạt đúng <code>75.0% × 43.2 g = 32.4 g</code> (tuyến tính chuẩn xác 100%!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Khối lượng bạc <code>Ag</code> kết tủa thu được là <code>32.4 g</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Quy tắc "Hệ số 4 Bạc" gộp trực tiếp trên mỗi phân tử Saccarozơ bị thủy phân):</b></p>
          <p>Vì saccarozơ dư hoàn toàn không đóng góp một nguyên tử bạc nào, còn mỗi phân tử saccarozơ đã bị thủy phân luôn sinh ra đúng <code>2</code> phân tử monosaccarit tráng gương (<code>1</code> glucozơ + <code>1</code> fructozơ), ta lập ngay sơ đồ bảo toàn đương lượng khử 1 dòng:</p>
          <div class="math-block">1 C₁₂H₂₂O₁₁ (đã thủy phân) ` + H.rxn('+H₂O') + ` (1 Glucozơ + 1 Fructozơ) ` + H.rxn('+AgNO₃/NH₃ dư') + ` 4 Ag↓</div>

          <p><b>Bước 2 (Thay số 1 dòng tính thẳng khối lượng kết tủa Ag):</b></p>
          <div class="math-block">m(Ag) = 4 × n₀(saccarozơ) × H × M(Ag) = 4 × 0.100 × 0.75 × 108.0 = 32.4 g</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Cảnh báo phân biệt Saccarozơ vs Mantozơ):</b></p>
          <p>Công thức <code>n(Ag) = 4 · n<sub>pư</sub></code> ở Cách 2 giải bài toán thủy phân saccarozơ trong 5 giây! Tuy nhiên, hãy khắc cốt ghi tâm sự khác biệt với đồng phân <b>mantozơ</b>: nếu đề cho thủy phân <b>mantozơ</b> không hoàn toàn thì phần mantozơ còn dư VẪN mở vòng tráng bạc tạo <code>2Ag</code>, nên với mantozơ công thức phải là <code>n(Ag) = 4 · n<sub>pư</sub> + 2 · n<sub>dư</sub> = 2 · (n₀ + n<sub>pư</sub>)</code>!</p>
        `,
        finalAnswerHtml: 'Khối lượng bạc kim loại <code>Ag</code> kết tủa thu được sau phản ứng tráng gương là <code>32.4 g</code>.',
        answerCalcHtml: '<code>n₀(C₁₂H₂₂O₁₁) = 34.2 ÷ 342.0 = 0.100 mol ⟹ n<sub>pư</sub> = 0.100 × 0.75 = 0.075 mol ⟹ n(glucozơ) = n(fructozơ) = 0.075 mol ⟹ n(Ag) = 2(0.075) + 2(0.075) = 0.300 mol ⟹ m(Ag) = 0.300 × 108.0 = 32.4 g</code>.',
        answerVerifyHtml: 'Kiểm chứng sơ đồ 4 bạc: <code>m(Ag) = 4 × 108.0 × 0.075 = 432.0 × 0.075 = 32.4 g</code>; saccarozơ dư (<code>0.025 mol</code>) không còn nhóm hemiaxetal tự do nên không tráng bạc.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy "sát thủ" của bài toán Thủy phân Đisaccarit – Tráng bạc</div><ul><li><b>Bẫy 1 (Ngộ nhận Fructozơ không có nhóm −CHO nên không tráng bạc!):</b> Nhiều thí sinh nhìn công thức cấu tạo mạch hở của fructozơ chỉ thấy nhóm xeton <code>C=O</code> nên loại bỏ fructozơ, chỉ tính <code>n(Ag) = 2 × n(glucozơ) = 0.150 mol</code> dẫn tới đáp số sai một nửa <code>16.2 g</code>! Nhớ rằng trong môi trường <code>NH₃</code>, fructozơ chuyển hóa thành glucozơ nên tráng bạc y hệt glucozơ (nhưng fructozơ lại <b>không</b> làm mất màu nước brom <code>Br₂</code> vì nước brom có môi trường axit không cho phép đồng phân hóa!).</li><li><b>Bẫy 2 (Tưởng nhầm 0.025 mol Saccarozơ dư cũng tráng bạc 2Ag như Mantozơ):</b> Cộng nhầm thêm <code>2 × 0.025 = 0.050 mol Ag</code> của đường dư dẫn tới đáp số sai <code>37.8 g</code>!</li><li><b>Bẫy 3 (Quên bước thực nghiệm trung hòa axit trước khi cho AgNO₃/NH₃ trong câu hỏi lý thuyết):</b> Nếu không trung hòa axit xúc tác (ví dụ <code>H₂SO₄</code> loãng) bằng <code>NaOH</code> hoặc <code>NaHCO₃</code> trước, môi trường axit sẽ ngăn cản hoàn toàn phản ứng tráng gương!</li></ul>'
      },
      exam4: {
        title: 'Hằng Số Cân Bằng Kc = 4.00 Của Phản Ứng Este Hóa Thuận Nghịch',
        exam: 'IJSO Quốc Tế, Olympic Hóa Học Nga (Vseros L9) & Tuyển Sinh Vào 10 Chuyên KHTN / PTNK',
        twistSummary: 'Phản ứng este hóa có Δn = 0 nên thể tích V tự triệt tiêu khỏi biểu thức Kc = 4.00; giải phương trình bậc hai chọn nghiệm vật lý và tính hiệu suất theo chất thiếu CH₃COOH!',
        answerUnit: '%',
        answerTolerance: { value: 80.0, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập hiệu suất phản ứng este hóa tại cân bằng (%)...',
        acceptedAnswers: ['80', '80.0', '80,0'],
        statementHtml: `
          <p>Đun hồi lưu hỗn hợp lỏng đồng thể gồm <code>1.00 mol</code> axit axetic (<code>CH₃COOH</code>) và <code>1.60 mol</code> ancol etylic (<code>C₂H₅OH</code>) có mặt một lượng rất nhỏ xúc tác <code>H₂SO₄</code> đặc ở nhiệt độ không đổi cho tới khi hệ đạt trạng thái cân bằng hóa học: <code>CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O</code> (coi lượng nước ban đầu trong hỗn hợp bằng <code>0</code>). Biết tại nhiệt độ thí nghiệm, hằng số cân bằng nồng độ của phản ứng bằng <code>K<sub>c</sub> = 4.00</code>.</p>
          <p>Tính hiệu suất phản ứng este hóa tại trạng thái cân bằng (theo đơn vị <code>%</code>).</p>
        `,
        hints: [
          'So sánh tỉ lệ số mol ban đầu với tỉ lệ phương trình <code>1 : 1</code>: vì <code>n₀(CH₃COOH) = 1.00 mol &lt; n₀(C₂H₅OH) = 1.60 mol</code>, hiệu suất phản ứng <b>bắt buộc phải tính theo chất thiếu là <code>CH₃COOH</code></b>!',
          'Đặt <code>x</code> (<code>0 &lt; x &lt; 1.00</code>) là số mol <code>CH₃COOH</code> đã phản ứng khi đạt cân bằng; lập bảng số mol tại cân bằng: <code>(1.00 − x)</code> axit, <code>(1.60 − x)</code> ancol, <code>x</code> este và <code>x</code> nước (với nước đóng vai trò sản phẩm đồng thể trong pha lỏng nên <b>phải có mặt trên tử số của <code>K<sub>c</sub></code></b>!).',
          'Thể tích hỗn hợp <code>V</code> tự giản ước ở cả tử lẫn mẫu, cho phương trình <code>x² ÷ [(1.00 − x)(1.60 − x)] = 4.00 ⟺ 15x² − 52x + 32 = 0</code>; giải lấy nghiệm <code>x &lt; 1.00</code> rồi suy ra <code>H%</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Phản ứng este hóa Fischer giữa axit axetic và ancol etylic là phản ứng đầu tiên trong lịch sử Hóa học Lý thuyết được Berthelot và Péan de Saint-Gilles (năm 1862) đo đạc định lượng để khám phá ra định luật Tác dụng Khối lượng (Guldberg – Waage)! Có hai điểm bản chất sống còn làm phân hóa thí sinh IJSO và Chuyên KHTN ở bài toán này: <b>Thứ nhất</b>, khác với các phản ứng trong dung dịch nước loãng (nơi nước là dung môi quá dư nên không đưa vào <code>K<sub>c</sub></code>), ở đây hỗn hợp ban đầu là <i>hai chất lỏng hữu cơ khan</i> (không có dung môi nước), nên <code>H₂O</code> sinh ra là một cấu tử sản phẩm có nồng độ thay đổi tỷ lệ thuận với este và <b>bắt buộc phải xuất hiện trên tử số</b> <code>K<sub>c</sub> = ([Este]·[H₂O]) ÷ ([Axit]·[Ancol])</code>! <b>Thứ hai</b>, nếu trộn tỉ lệ <code>1 : 1</code> thì hiệu suất cực đại ở <code>K<sub>c</sub> = 4.00</code> chỉ đạt <code>2 ÷ 3 ≈ 66.7%</code>; việc nhà hóa học cố ý dùng dư ancol (<code>1.60 mol</code> so với <code>1.00 mol</code> axit) chính là áp dụng <b>Nguyên lý Le Chatelier</b> để ép cân bằng dịch chuyển sang phải, nâng hiệu suất chuyển hóa của axit lên mức <code>80.0%</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Xác định chất giới hạn chuẩn để tính hiệu suất &amp; Lập bảng ICE):</b> Tỉ lệ phản ứng là <code>1 : 1</code> mà <code>1.00 &lt; 1.60</code> nên hiệu suất tính theo <code>CH₃COOH</code>: <code>H = (x ÷ 1.00) × 100%</code>, với điều kiện vật lý nghiêm ngặt <code>0 &lt; x &lt; 1.00 mol</code>.</li>
            <li><b>Mở khóa 2 (Khử thể tích V trong biểu thức hằng số cân bằng Kc):</b> Vì tổng hệ số chất đầu bằng tổng hệ số sản phẩm (<code>1 + 1 = 1 + 1 ⟹ Δn = 0</code>), thừa số <code>V²</code> triệt tiêu hoàn toàn, để lại phương trình số mol thuần túy <code>x² ÷ [(1.00 − x)(1.60 − x)] = 4.00</code>.</li>
            <li><b>Mở khóa 3 (Phân tích nhân tử phương trình bậc hai &amp; Loại nghiệm ngoại lai):</b> Đưa về <code>15x² − 52x + 32 = (5x − 4)(3x − 8) = 0</code>, loại nghiệm <code>x = 8/3 &gt; 1.00</code> và chốt nghiệm duy nhất <code>x = 4/5 = 0.80 mol ⟹ H = 80%</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện ban đầu, Xác định chất giới hạn &amp; Lập bảng cân bằng ICE):</b></p>
          <ul>
            <li>Số mol ban đầu trong hệ lỏng đồng thể (thể tích <code>V</code> Lít): <code>n₀(CH₃COOH) = 1.00 mol</code>, <code>n₀(C₂H₅OH) = 1.60 mol</code>, <code>n₀(CH₃COOC₂H₅) = 0 mol</code>, <code>n₀(H₂O) = 0 mol</code>.</li>
            <li>Vì phản ứng xảy ra theo tỉ lệ mol <code>1 : 1</code> mà <code>1.00 &lt; 1.60</code>, hiệu suất phản ứng tại cân bằng được tính theo chất có số mol nhỏ hơn là <code>CH₃COOH</code>.</li>
            <li>Gọi <code>x</code> (<code>mol</code>, điều kiện vật lý bắt buộc <code>0 &lt; x &lt; 1.00</code>) là số mol <code>CH₃COOH</code> đã chuyển hóa thành este khi đạt cân bằng:</li>
          </ul>
          <div class="math-block">CH₃COOH + C₂H₅OH ` + H.eqRxn('H₂SO₄ đặc, t°') + ` CH₃COOC₂H₅ + H₂O</div>
          <ul>
            <li>Tại trạng thái cân bằng: <code>n(CH₃COOH) = 1.00 − x</code>; <code>n(C₂H₅OH) = 1.60 − x</code>; <code>n(CH₃COOC₂H₅) = x</code>; <code>n(H₂O) = x</code> (<code>mol</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Bốn số mol cân bằng là <code>(1.00 − x)</code>, <code>(1.60 − x)</code>, <code>x</code>, <code>x</code> với miền xác định <code>0 &lt; x &lt; 1.00</code>.</p>

          <p><b>Bước 2 (Thiết lập biểu thức hằng số cân bằng nồng độ Kc &amp; Giản ước thể tích V):</b></p>
          <p>Thay nồng độ mol tại cân bằng <code>[i] = n<sub>i</sub> ÷ V</code> của cả 4 cấu tử trong pha lỏng hữu cơ vào định luật tác dụng khối lượng với <code>K<sub>c</sub> = 4.00</code>:</p>
          <div class="math-block">K<sub>c</sub> = ` + H.frac('[CH₃COOC₂H₅] × [H₂O]', '[CH₃COOH] × [C₂H₅OH]') + ` = ` + H.frac('(x ÷ V) × (x ÷ V)', '[(1.00 − x) ÷ V] × [(1.60 − x) ÷ V]') + ` = ` + H.frac('x²', '(1.00 − x)(1.60 − x)') + ` = 4.00</div>
          <p>✅ <b>Chốt Bước 2:</b> Do tổng hệ số phân tử hai vế bằng nhau (<code>1 + 1 = 1 + 1</code>), thể tích <code>V</code> tự triệt tiêu, cho phương trình đại số <code>x² = 4.00 × (1.00 − x)(1.60 − x)</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự, Phân tích nhân tử giải x &amp; Tính hiệu suất H%):</b></p>
          <p>Khai triển vế phải và chuyển toàn bộ các hạng tử sang một vế (nhân hai vế với <code>5</code> để đưa về hệ số nguyên tối giản):</p>
          <div class="math-block">x² = 4.00 × (1.60 − 2.60x + x²) = 6.40 − 10.40x + 4.00x² &nbsp;⟺&nbsp; 3.00x² − 10.40x + 6.40 = 0</div>
          <div class="math-block">15x² − 52x + 32 = 0 &nbsp;⟺&nbsp; (5x − 4)(3x − 8) = 0</div>
          <ul>
            <li>Nghiệm thứ nhất: <code>5x₁ − 4 = 0 ⟹ x₁ = 4 ÷ 5 = 0.80 mol</code> (thỏa mãn chặt chẽ <code>0 &lt; 0.80 &lt; 1.00</code> ⟹ <b>nhận</b>).</li>
            <li>Nghiệm thứ hai: <code>3x₂ − 8 = 0 ⟹ x₂ = 8 ÷ 3 ≈ 2.667 mol</code> (vượt quá lượng axit và ancol ban đầu, làm số mol còn lại bị âm ⟹ <b>loại</b>).</li>
          </ul>
          <p>Tính hiệu suất phản ứng este hóa tại trạng thái cân bằng theo chất thiếu <code>CH₃COOH</code>:</p>
          <div class="math-block">H = ` + H.frac('n(CH₃COOH<sub>pư</sub>)', 'n₀(CH₃COOH)') + ` × 100% = ` + H.frac('0.80', '1.00') + ` × 100% = 80.0%</div>
          <p>✅ <b>Chốt Bước 3:</b> Tại trạng thái cân bằng có <code>0.80 mol</code> este tạo thành, đạt hiệu suất <code>H = 80%</code>.</p>

          <p><b>Bước 4 (Thử lại hằng số cân bằng Kc &amp; Kiểm nghiệm Nguyên lý chuyển dịch cân bằng Le Chatelier):</b></p>
          <ul>
            <li>Thay <code>x = 0.80 mol</code> vào biểu thức <code>K<sub>c</sub></code>: số mol tại cân bằng gồm <code>0.20 mol CH₃COOH</code>, <code>0.80 mol C₂H₅OH</code>, <code>0.80 mol</code> este và <code>0.80 mol H₂O</code> ⇒ <code>K<sub>c</sub> = (0.80 × 0.80) ÷ (0.20 × 0.80) = 0.80 ÷ 0.20 = 4.00</code> (trùng khớp tuyệt đối <code>100%</code>!).</li>
            <li>So với trường hợp trộn đồng mol <code>1.00 : 1.00</code> (chỉ đạt <code>H₀ = 66.67%</code>), việc thêm dư <code>0.60 mol</code> ancol đã đẩy hiệu suất tăng vọt lên <code>80.0%</code> đúng như dự đoán của Le Chatelier!</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Hiệu suất phản ứng este hóa tại trạng thái cân bằng là <code>80%</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Hoàn thành Bình phương Đúng không cần bấm công thức căn thức phức tạp):</b></p>
          <p>Từ phương trình nguyên tối giản <code>15x² − 52x + 32 = 0</code>, trong phòng thi không dùng máy tính giải phương trình bậc hai, ta nhân cả hai vế với <code>15</code> để xuất hiện ngay bình phương của <code>15x</code> (với <code>2 × 15 × 26 = 780 = 15 × 52</code>):</p>
          <div class="math-block">225x² − 780x + 480 = 0 &nbsp;⟺&nbsp; (15x − 26)² = 26² − 480 = 676 − 480 = 196 = 14²</div>

          <p><b>Bước 2 (Hạ bậc trực tiếp tìm cặp nghiệm hữu tỉ &amp; Suy ra hiệu suất):</b></p>
          <p>Vì <code>0 &lt; x &lt; 1.00</code> nên <code>15x − 26 &lt; 15 − 26 = −11 &lt; 0</code>, ta chỉ cần lấy nhánh dấu âm <code>15x − 26 = −14</code>:</p>
          <div class="math-block">15x = 26 − 14 = 12 &nbsp;⟹&nbsp; x = ` + H.frac('12', '15') + ` = 0.80 mol &nbsp;⟹&nbsp; H = ` + H.frac('0.80', '1.00') + ` × 100% = 80%</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Mẹo kiểm tra nghiệm nhanh từ cấu trúc Kc = 4.00):</b></p>
          <p>Để ý ở trạng thái cân bằng, vì <code>n(ancol còn) = 1.60 − 0.80 = 0.80 mol</code> đúng bằng <code>n(este) = 0.80 mol</code>, hai thừa số <code>0.80</code> ở tử và mẫu triệt tiêu nhau, biến <code>K<sub>c</sub></code> thành tỉ số siêu gọn <code>n(H₂O) ÷ n(axit còn) = 0.80 ÷ 0.20 = 4.00</code>! Nhận xét bất đẳng thức dấu <code>15x − 26 &lt; 0</code> ở Cách 2 giúp loại nghiệm ngoại lai ngay trước khi chia mà không bao giờ lấy nhầm nhánh dương!</p>
        `,
        finalAnswerHtml: 'Hiệu suất của phản ứng este hóa tại trạng thái cân bằng hóa học là <code>80%</code>.',
        answerCalcHtml: '<code>x² ÷ [(1.00 − x)(1.60 − x)] = 4.00 (0 &lt; x &lt; 1.00) ⟺ 15x² − 52x + 32 = 0 ⟺ (5x − 4)(3x − 8) = 0 ⟹ x = 0.80 mol (loại 8/3) ⟹ H = (0.80 ÷ 1.00) × 100% = 80%</code>.',
        answerVerifyHtml: 'Thử lại tại cân bằng với <code>x = 0.80 mol</code>: <code>n(este) = n(H₂O) = 0.80 mol</code>, <code>n(axit) = 0.20 mol</code>, <code>n(ancol) = 0.80 mol</code> ⇒ <code>K<sub>c</sub> = (0.80 × 0.80) ÷ (0.20 × 0.80) = 4.00</code> khớp chính xác 100%.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy cân bằng Este hóa hay gặp nhất trong đề thi IJSO &amp; Chuyên KHTN</div><ul><li><b>Bẫy 1 (Bỏ quên nồng độ [H₂O] khỏi biểu thức hằng số cân bằng Kc!):</b> Thí sinh quen thói cân bằng axit–bazơ trong dung dịch nước loãng nên gạch bỏ <code>[H₂O]</code> và viết sai <code>K<sub>c</sub> = x ÷ [(1 − x)(1.6 − x)]</code> (bị sai cả thứ nguyên vì hỗn hợp este hóa là pha lỏng hữu cơ đậm đặc, nước là sản phẩm phản ứng trực tiếp chứ không phải dung môi dư!).</li><li><b>Bẫy 2 (Tính hiệu suất chia nhầm cho số mol chất dư C₂H₅OH = 1.60 mol):</b> Giải đúng <code>x = 0.80 mol</code> nhưng ở dòng cuối lại lấy <code>(0.80 ÷ 1.60) × 100%</code> dẫn tới đáp số sai <code>50%</code>! Với phản ứng tỉ lệ <code>1 : 1</code>, hiệu suất luôn phải tính trên chất thiếu (<code>1.00 mol CH₃COOH</code>).</li><li><b>Bẫy 3 (Áp dụng máy móc công thức H = 66.7% của hỗn hợp đồng mol 1 : 1):</b> Học vẹt "với <code>K<sub>c</sub> = 4</code> thì hiệu suất este hóa luôn là <code>2/3 ≈ 66.7%</code>" mà không để ý công thức <code>√K ÷ (√K + 1)</code> chỉ đúng khi <code>n₀(axit) = n₀(ancol)</code>!</li></ul>'
      }
    },
    /* ======================================================================
       CHUYÊN ĐỀ 213: DÂY CHUYỀN ĐIỀU CHẾ – RỬA KHÍ – LÀM KHÔ KHÍ & TÁCH TINH KHIẾT HỖN HỢP VÔ CƠ
       ====================================================================== */
    {
      id: 213,
      grade: 2,
      domain: 'lab',
      curriculumRank: 9,
      traditions: ['vn', 'eu_cont', 'uk_eu'],
      topic: 'Chuyên đề 13: Dây Chuyền Điều Chế – Rửa Khí – Làm Khô Khí & Tách Tinh Khiết Hỗn Hợp Vô Cơ',
      shortTitle: 'Dây Chuyền Điều Chế – Rửa Khí – Làm Khô Khí & Tách Tinh Khiết Hỗn Hợp Vô Cơ',
      title: 'Dây Chuyền Điều Chế Khí Clo Khô Tinh Khiết Qua Bình NaCl Bão Hòa & H₂SO₄ Đặc',
      exam: 'Đề Thi Thực Nghiệm IJSO / EOES & Tuyển Sinh Vào 10 Chuyên Hóa KHTN, Hà Nội – Amsterdam',
      stars: 3,
      vizId: 'chem_213_gas_purify',
      vizTitle: 'Hệ Thống Bình Cầu – Bình Rửa Khí Drechsel – Tháp Hấp Thụ & Sơ Đồ Tinh Chế Vô Cơ',
      vizGuideHtml: 'Bấm qua 5 trạm thực nghiệm trên dây chuyền điều chế khí Cl₂ để quan sát từng tạp chất HCl(k) và hơi H₂O bị giữ lại chọn lọc ở Bình 1 (NaCl bão hòa) và Bình 2 (H₂SO₄ đặc) trước khi Cl₂ khô đi vào Bình 3 (NaOH).',
      answerUnit: 'mol',
      answerTolerance: { value: 0.4, relTol: 0.005, absTol: 0.005 },
      answerPlaceholder: 'Nhập số mol NaOH đã phản ứng ở bình (3) (mol)...',
      acceptedAnswers: ['0.4', '0.40', '0,4', '0,40'],
      statementHtml: `
        <p>Trong phòng thí nghiệm, người ta đun nóng nhẹ <code>21.75 g MnO₂</code> (<code>Mn = 55, O = 16 ⟹ M = 87.0 g/mol</code>) với lượng dư dung dịch <code>HCl</code> đặc theo phản ứng <code>MnO₂ + 4HCl ⟶ MnCl₂ + Cl₂↑ + 2H₂O</code> (hiệu suất phản ứng đạt <code>80.0%</code>). Luồng khí thoát ra khỏi bình cầu phản ứng có lẫn thêm <code>0.040 mol</code> khí <code>HCl</code> bay hơi và <code>0.080 mol</code> hơi nước được dẫn tuần tự qua <b>bình (1) chứa dung dịch <code>NaCl</code> bão hòa</b> (giữ sạch <code>HCl</code>), rồi qua <b>bình (2) chứa <code>H₂SO₄</code> đặc</b> (giữ sạch hơi nước). Toàn bộ khí <code>Cl₂</code> khô tinh khiết thoát ra khỏi bình (2) được sục hết vào <b>bình (3) đựng dung dịch <code>NaOH</code> loãng, nguội lấy dư</b> (<code>Cl₂ + 2NaOH ⟶ NaCl + NaClO + H₂O</code>).</p>
        <p>Tính số mol <code>NaOH</code> đã tham gia phản ứng ở bình (3) (theo đơn vị <code>mol</code>).</p>
      `,
      hints: [
        'Tính số mol <code>MnO₂</code> ban đầu (<code>21.75 ÷ 87.0 = 0.250 mol</code>), nhân hiệu suất <code>80.0%</code> để tìm số mol khí <code>Cl₂</code> thực tế sinh ra từ bình cầu!',
        'Theo dõi vai trò từng bình rửa khí: <code>0.040 mol</code> khí <code>HCl</code> bay theo đã bị <b>giữ sạch 100% ở bình (1)</b>, và toàn bộ hơi nước bị <b>giữ sạch ở bình (2)</b> — chúng KHÔNG hề lọt sang bình (3)!',
        'Chỉ có duy nhất lượng khí <code>Cl₂</code> khô tinh khiết đi vào bình (3) tác dụng với <code>NaOH</code> loãng nguội theo tỉ lệ <code>1 Cl₂ : 2 NaOH</code>!'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Đây là bài toán thực nghiệm kinh điển xuất hiện trong hầu hết các đề thi vào 10 Chuyên Hóa và vòng thực nghiệm IJSO vì nó kiểm tra trực diện tư duy <b>kỹ thuật lắp ráp dây chuyền làm sạch khí</b>! Khi đun dung dịch <code>HCl</code> đặc với <code>MnO₂</code>, hơi axit <code>HCl</code> và hơi nước luôn bốc lên kéo theo luồng khí <code>Cl₂</code> màu vàng lục. Vì sao bình (1) phải đựng <b>dung dịch <code>NaCl</code> bão hòa</b> mà không đựng nước cất hay <code>NaOH</code>, và vì sao <b>bình (1) bắt buộc phải đặt trước bình (2) <code>H₂SO₄</code> đặc</b>? Thứ nhất, trong nước có cân bằng thuận nghịch <code>Cl₂ + H₂O ⇌ H⁺ + Cl⁻ + HClO</code>; nồng độ ion <code>Cl⁻</code> cực lớn trong dung dịch <code>NaCl</code> bão hòa đẩy cân bằng sang trái (hiệu ứng ion chung) ngăn không cho <code>Cl₂</code> tan thất thoát, trong khi khí <code>HCl</code> phân cực cực mạnh tan trọn vẹn vào nước muối! Thứ hai, khi đi qua dung dịch nước muối ở bình (1), luồng khí luôn cuốn thêm hơi ẩm, nên bình làm khô <code>H₂SO₄</code> đặc bắt buộc phải chốt ở bình (2) ngay trước cổng thu khí hoặc bình phản ứng (3)! Thí sinh không đọc kỹ sơ đồ dây chuyền rất hay cộng nhầm cả <code>0.040 mol HCl</code> bay hơi vào lượng <code>NaOH</code> tiêu tốn ở bình (3)!</p>
        <ol>
          <li><b>Mở khóa 1 (Tính lượng khí Cl₂ thực sinh từ bình cầu đun nóng):</b> Từ <code>n₀(MnO₂) = 21.75 ÷ 87.0 = 0.250 mol</code> và hiệu suất <code>H = 80.0%</code>, lượng khí <code>Cl₂</code> sinh ra là <code>0.250 × 0.80 = 0.200 mol</code>.</li>
          <li><b>Mở khóa 2 (Truy vết lọc tạp chất qua Bình 1 và Bình 2):</b> Bình (1) loại bỏ hoàn toàn <code>0.040 mol HCl</code>; bình (2) loại bỏ hoàn toàn <code>0.080 mol H₂O</code> (cùng hơi ẩm cuốn từ bình 1), để lọt sang bình (3) đúng <code>0.200 mol Cl₂</code> tinh khiết.</li>
          <li><b>Mở khóa 3 (Tính lượng kiềm hấp thụ tại Bình 3 tạo nước Javen):</b> Theo phương trình <code>Cl₂ + 2NaOH ⟶ NaCl + NaClO + H₂O</code>, số mol <code>NaOH</code> phản ứng ở bình (3) là <code>2 × 0.200 = 0.40 mol</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Truy vết dòng vật chất qua 3 bình & Hợp thức phương trình ★',
          title: 'Lập sơ đồ thành phần pha khí qua từng chốt rửa khí – làm khô rồi tính lượng NaOH ở bình 3',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện bình cầu phát sinh khí &amp; Tính số mol Cl₂ tạo thành):</b></p>
            <ul>
              <li>Số mol <code>MnO₂</code> ban đầu nạp vào bình cầu: <code>n₀(MnO₂) = 21.75 ÷ 87.0 = 0.250 mol</code>; dung dịch <code>HCl</code> đặc dùng dư nên hiệu suất tính theo <code>MnO₂</code> (<code>H = 80.0%</code>).</li>
              <li>Viết phương trình điều chế khí clo trong phòng thí nghiệm và tính lượng <code>Cl₂</code> thực tế sinh ra:</li>
            </ul>
            <div class="math-block">MnO₂ + 4HCl<sub>(đặc)</sub> ` + H.rxn('t°') + ` MnCl₂ + Cl₂↑ + 2H₂O</div>
            <div class="math-block">n(Cl₂) = n<sub>pư</sub>(MnO₂) = 0.250 × ` + H.frac('80.0', '100') + ` = 0.200 mol</div>
            <p>✅ <b>Chốt Bước 1:</b> Hỗn hợp khí thô vừa rời bình cầu gồm <code>0.200 mol Cl₂</code>, <code>0.040 mol HCl(k)</code> và <code>0.080 mol H₂O(h)</code>.</p>

            <p><b>Bước 2 (Phân tích quá trình tách chọn lọc tạp chất qua Bình 1 và Bình 2):</b></p>
            <ul>
              <li><b>Qua bình (1) đựng dung dịch <code>NaCl</code> bão hòa:</b> Toàn bộ <code>0.040 mol</code> khí hiđro clorua <code>HCl</code> tan hết vào pha nước của bình (1), trong khi <code>0.200 mol Cl₂</code> không bị giữ lại nhờ nồng độ <code>Cl⁻</code> bão hòa ức chế sự thủy phân của clo. Khí rời bình (1) gồm <code>0.200 mol Cl₂</code> và hơi nước ẩm.</li>
              <li><b>Qua bình (2) đựng <code>H₂SO₄</code> đặc:</b> Axit sunfuric đặc có tính háo nước mãnh liệt và không phản ứng với <code>Cl₂</code> (cùng mang tính oxi hóa, không khử được nhau), giữ sạch <code>100%</code> hơi nước. Khí rời bình (2) chỉ còn duy nhất <b><code>0.200 mol Cl₂</code> khô tinh khiết</b>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Toàn bộ tạp chất <code>HCl</code> và <code>H₂O</code> đã bị chặn đứng ở bình (1) và (2); đi vào bình (3) chỉ có đúng <code>0.200 mol Cl₂</code>.</p>

            <p><b>Bước 3 (Viết phương trình hấp thụ Cl₂ vào NaOH loãng nguội ở Bình 3 &amp; Tính số mol NaOH):</b></p>
            <p>Tại bình (3), khí <code>Cl₂</code> tự oxi hóa – khử trong dung dịch <code>NaOH</code> loãng nguội dư tạo dung dịch nước Javen (<code>NaCl + NaClO</code>):</p>
            <div class="math-block">Cl₂ + 2NaOH ` + H.rxn('nhiệt độ thường') + ` NaCl + NaClO + H₂O</div>
            <div class="math-block">n(NaOH<sub>pư ở bình 3</sub>) = 2 × n(Cl₂) = 2 × 0.200 = 0.40 mol</div>
            <p>✅ <b>Chốt Bước 3:</b> Số mol <code>NaOH</code> đã tham gia phản ứng ở bình (3) là <code>0.40 mol</code>.</p>

            <p><b>Bước 4 (Kiểm chứng đối chiếu trường hợp không có bình rửa khí &amp; Kết luận):</b></p>
            <ul>
              <li>Đối chứng thực nghiệm: Nếu sơ đồ <b>bỏ quên bình (1) <code>NaCl</code> bão hòa</b>, <code>0.040 mol HCl</code> sẽ đi xuyên qua cả bình <code>H₂SO₄</code> đặc (vì <code>HCl</code> không tác dụng với <code>H₂SO₄</code> đặc!) và sang bình (3) làm tốn thêm <code>0.040 mol NaOH</code> (tổng thành <code>0.44 mol</code>). Nhờ có bình (1) đặt đúng vị trí, lượng <code>NaOH</code> tiêu thụ ở bình (3) chuẩn xác là <code>0.40 mol</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 4:</b> Số mol <code>NaOH</code> đã tham gia phản ứng ở bình (3) là <code>0.40 mol</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Bảo toàn electron xuyên chuỗi từ MnO₂ sang nước Javen',
          title: 'Kết nối trực tiếp số mol electron trao đổi của Mn⁺⁴ với hai muối NaCl và NaClO ở bình 3',
          bodyHtml: `
            <p><b>Bước 1 (Xác định tổng số mol electron mà MnO₂ đã nhận ở bình cầu):</b></p>
            <p>Trong bình cầu đun nóng, <code>MnO₂</code> thực tế phản ứng là <code>n<sub>pư</sub>(MnO₂) = (21.75 ÷ 87.0) × 0.80 = 0.200 mol</code>. Mỗi nguyên tử <code>Mn⁺⁴</code> nhận <code>2</code> electron để hạ xuống <code>Mn⁺²</code> (<code>MnCl₂</code>), đồng thời oxi hóa đúng bấy nhiêu đương lượng <code>Cl⁻¹</code> thành khí <code>Cl₂⁰</code>:</p>
            <div class="math-block">Mn⁺⁴ + 2e ` + H.rxn('') + ` Mn⁺² &nbsp;⟹&nbsp; n<sub>e trao đổi</sub> = 2 × n<sub>pư</sub>(MnO₂) = 2 × 0.200 = 0.400 mol</div>
            <p>✅ <b>Chốt Bước 1:</b> Luồng khí <code>Cl₂</code> mang theo chính xác khả năng trao đổi <code>0.400 mol</code> electron từ bình cầu đi qua hệ làm sạch.</p>

            <p><b>Bước 2 (Bảo toàn dòng khí Cl₂ qua hai chốt chặn vật lý – hóa học Bình 1 &amp; Bình 2):</b></p>
            <p>Vì cả dung dịch <code>NaCl</code> bão hòa ở bình (1) lẫn <code>H₂SO₄</code> đặc ở bình (2) đều không xảy ra phản ứng oxi hóa – khử với <code>Cl₂</code>, toàn bộ lượng chất oxi hóa <code>Cl₂</code> thoát ra khỏi bình (2) đi vào bình (3) bảo toàn nguyên vẹn khả năng trao đổi electron của quá trình điều chế.</p>
            <p>✅ <b>Chốt Bước 2:</b> Không có sự hao hụt đương lượng oxi hóa của <code>Cl₂</code> trên đường dẫn từ bình cầu sang bình (3).</p>

            <p><b>Bước 3 (Áp dụng Bảo toàn Electron &amp; Bảo toàn Nguyên tố Na tại Bình 3):</b></p>
            <p>Tại bình (3), <code>Cl₂⁰</code> tự oxi hóa – khử: một nửa số nguyên tử clo nhận <code>1e</code> xuống <code>Cl⁻¹</code> (<code>NaCl</code>) và một nửa nhường <code>1e</code> lên <code>Cl⁺¹</code> (<code>NaClO</code>), trong đó tổng số nguyên tử clo chuyển từ <code>Cl⁻¹</code> ở bình cầu sang <code>Cl₂⁰</code> là <code>0.400 mol</code> nguyên tử <code>Cl</code>:</p>
            <div class="math-block">n(NaCl) = n(NaClO) = ` + H.frac('0.400', '2') + ` = 0.200 mol &nbsp;⟹&nbsp; n(NaOH<sub>pư</sub>) = n(NaCl) + n(NaClO) = 0.200 + 0.200 = 0.40 mol</div>
            <p>✅ <b>Chốt Bước 3:</b> Bảo toàn nguyên tố Natri trên hai muối sinh ra ở bình (3) cho ngay <code>n(NaOH<sub>pư</sub>) = 0.40 mol</code>.</p>

            <p><b>Bước 4 (Khám phá tính bất biến nhiệt độ của Bình 3):</b></p>
            <p>Sơ đồ bảo toàn ở Cách 2 tiết lộ một định lý tuyệt đẹp: dù bình (3) để nguội tạo <code>NaCl + NaClO</code> hay đun nóng ở <code>100 °C</code> tạo <code>5NaCl + NaClO₃</code>, mỗi nguyên tử <code>Cl</code> đi vào bình (3) vẫn luôn gắn với đúng <code>1</code> nguyên tử <code>Na⁺</code> (tỉ lệ <code>Na : Cl = 1 : 1</code> trong mọi muối <code>NaClO<sub>x</sub></code>!), nên <code>n(NaOH<sub>pư</sub>)</code> luôn bất biến bằng đúng <code>n<sub>e</sub>(MnO₂) = 0.40 mol</code>!</p>
            <p>✅ <b>Chốt Bước 4:</b> Sơ đồ bảo toàn electron xuyên chuỗi khẳng định chắc chắn đáp số <code>0.40 mol</code>.</p>
          `
        },
        {
          tab: 'Cách 3: Cân bằng khối lượng từng bình & Bảo toàn nguyên tố Clo',
          title: 'Kiểm toán khối lượng tăng ở từng bình thực nghiệm và quy đổi thẳng n(Cl nguyên tử) = n(NaOH)',
          bodyHtml: `
            <p><b>Bước 1 (Kiểm toán lượng chất tan đi vào và bị giữ lại ở từng bình trên dây chuyền):</b></p>
            <p>Với <code>n<sub>pư</sub>(MnO₂) = 0.200 mol</code>, ta lập bảng cân bằng vật chất chi tiết cho toàn bộ dây chuyền 3 bình nối tiếp (kỹ năng bắt buộc trong bài thi thực nghiệm EOES/IJSO):</p>
            <ul>
              <li>Hỗn hợp khí rời bình cầu: <code>0.200 mol Cl₂</code> (<code>14.20 g</code>), <code>0.040 mol HCl</code> (<code>1.46 g</code>) và <code>0.080 mol H₂O</code> (<code>1.44 g</code>).</li>
              <li>Tại bình (1) <code>NaCl</code> bão hòa: giữ lại trọn vẹn <code>0.040 mol HCl</code> (<code>1.46 g</code>).</li>
              <li>Tại bình (2) <code>H₂SO₄</code> đặc: giữ lại toàn bộ hơi nước đi qua, chỉ cho khí <code>Cl₂</code> khô thoát ra.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Khối lượng bình (3) tăng thêm sau thí nghiệm bằng đúng khối lượng khí <code>Cl₂</code> khô sục vào: <code>Δm₃ = 0.200 × 71.0 = 14.20 g</code>.</p>

            <p><b>Bước 2 (Quy đổi khối lượng khí Cl₂ sục vào Bình 3 sang số mol nguyên tử Clo):</b></p>
            <p>Vì mọi tạp chất chứa clo khác (<code>HCl</code>) đã bị tách sạch ở bình (1), toàn bộ nguyên tố Clo bước vào bình (3) chỉ đến từ <code>14.20 g</code> khí <code>Cl₂</code> khô:</p>
            <div class="math-block">n<sub>Cl nguyên tử (vào bình 3)</sub> = ` + H.frac('Δm₃', '35.5') + ` = ` + H.frac('14.20', '35.5') + ` = 0.400 mol</div>
            <p>✅ <b>Chốt Bước 2:</b> Bình (3) tiếp nhận chính xác <code>0.400 mol</code> nguyên tử <code>Cl</code> từ pha khí.</p>

            <p><b>Bước 3 (Áp dụng tương quan tỉ lệ 1 Na : 1 Cl trong các muối sản phẩm):</b></p>
            <p>Trong dung dịch kiềm dư ở bình (3), <code>100%</code> nguyên tử Clo chuyển hóa thành hai muối natri là <code>NaCl</code> và <code>NaClO</code>. Do cả hai công thức muối đều có tỉ lệ số nguyên tử <code>Na : Cl = 1 : 1</code>, ta lập tức có:</p>
            <div class="math-block">n(NaOH<sub>pư</sub>) = n<sub>Na (trong muối)</sub> = n<sub>Cl nguyên tử (vào bình 3)</sub> = 0.400 mol</div>
            <p>✅ <b>Chốt Bước 3:</b> Số mol <code>NaOH</code> đã tham gia phản ứng tại bình (3) bằng đúng <code>0.40 mol</code>.</p>

            <p><b>Bước 4 (Tổng kết quy tắc vàng kiểm tra trật tự lắp bình rửa khí):</b></p>
            <p>Từ bảng cân bằng khối lượng trên, ta rút ra quy tắc bất di bất dịch của thực nghiệm Hóa học: <b>"Rửa tạp chất khí bằng dung dịch nước TRƯỚC — Làm khô hơi nước bằng chất hút ẩm SAU — Hấp thụ/Thu khí CUỐI CÙNG"</b> (và ống dẫn khí vào bình rửa luôn phải cắm sâu ngập dưới mặt chất lỏng, ống dẫn khí ra chỉ vừa qua nút cao su!).</p>
            <p>✅ <b>Chốt Bước 4:</b> Cả ba phương pháp độc lập đều xác nhận kết quả <code>0.40 mol NaOH</code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Số mol <code>NaOH</code> đã tham gia phản ứng ở bình (3) là <code>0.40 mol</code> (<code>0.4 mol</code>).',
      answerCalcHtml: '<code>n₀(MnO₂) = 21.75 ÷ 87.0 = 0.250 mol ⟹ n(Cl₂) = 0.250 × 0.80 = 0.200 mol (0.040 mol HCl bị giữ ở bình 1, H₂O bị giữ ở bình 2) ⟹ Bình 3: n(NaOH) = 2 × n(Cl₂) = 0.40 mol</code>.',
      answerVerifyHtml: 'Kiểm chứng bảo toàn nguyên tố tại bình (3): <code>0.200 mol Cl₂</code> chứa <code>0.400 mol</code> nguyên tử <code>Cl</code> tạo <code>0.200 mol NaCl + 0.200 mol NaClO</code>, tiêu thụ đúng <code>0.400 mol NaOH</code>.',
      trapHtml: '<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm Dây chuyền Điều chế Khí Clo thường gặp</div><ul><li><b>Bẫy 1 (Cộng nhầm 0.040 mol HCl bay hơi vào phản ứng ở bình 3 — cái bẫy lớn nhất đề!):</b> Quên mất bình (1) <code>NaCl</code> bão hòa đã giữ sạch <code>0.040 mol HCl</code>, thí sinh cộng thêm <code>HCl + NaOH ⟶ NaCl + H₂O</code> dẫn tới đáp số sai <code>0.40 + 0.04 = 0.44 mol</code>!</li><li><b>Bẫy 2 (Quên nhân hiệu suất 80.0% ở bình cầu hoặc nhân nhầm tỉ lệ 1 : 1 giữa Cl₂ và NaOH):</b> Quên nhân <code>80.0%</code> sẽ tính ra <code>0.250 × 2 = 0.50 mol</code>; còn quên hệ số <code>2</code> trong <code>Cl₂ + 2NaOH</code> sẽ ra đáp số sai <code>0.20 mol</code>!</li><li><b>Bẫy 3 (Lắp ngược thứ tự Bình H₂SO₄ đặc trước Bình NaCl bão hòa trong câu hỏi sơ đồ):</b> Nếu đặt bình <code>H₂SO₄</code> đặc trước rồi mới sục qua dung dịch <code>NaCl</code> bão hòa thì khí <code>Cl₂</code> đi ra lại bị <b>ướt trở lại</b> do cuốn theo hơi nước từ dung dịch muối!</li></ul>',
      mindsetHtml: '<p><b>Mở rộng &amp; Tổng quát hóa:</b> Trong phòng thí nghiệm, khí <code>Cl₂</code> nặng gấp <code>71 ÷ 29 ≈ 2.45</code> lần không khí và độc hại cho đường hô hấp, nên khi thu <code>Cl₂</code> khô vào bình tam giác phải thu bằng phương pháp <b>đẩy không khí để ngửa bình</b> và trên miệng bình luôn đậy miếng bông tẩm dung dịch <code>NaOH</code> để khóa chặt mọi lượng <code>Cl₂</code> dư thừa không phát tán ra phòng học!</p>',
      exam2: {
        title: 'Bẫy Cặp Chất Làm Khô Kỵ Nhau Khi Dẫn Khí Amoniac NH₃ Ẩm Qua H₂SO₄ Đặc vs CaO',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa ĐHSP, Chuyên Ngoại Ngữ / KHTN & UK Chemistry Olympiad Jr',
        twistSummary: 'Khí NH₃ có tính bazơ nên đi qua vôi sống CaO (chỉ giữ H₂O) an toàn, nhưng dẫn nhầm vào H₂SO₄ đặc sẽ bị hấp thụ sạch cả NH₃ lẫn H₂O!',
        answerUnit: 'g',
        answerTolerance: { value: 5.1, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập hiệu số độ tăng khối lượng ΔmB − ΔmA (g)...',
        acceptedAnswers: ['5.1', '5.10', '5,1', '5,10'],
        statementHtml: `
          <p>Có hai mẫu khí amoniac ẩm giống hệt nhau, mỗi mẫu gồm <code>0.30 mol NH₃</code> (<code>M = 17.0 g/mol</code>) và <code>0.10 mol</code> hơi <code>H₂O</code> (<code>M = 18.0 g/mol</code>). Mẫu thứ nhất được dẫn chậm qua ống <code>A</code> nhồi vôi sống <code>CaO</code> dư thấy khối lượng ống <code>A</code> tăng thêm <code>Δm<sub>A</sub></code> gam và thu được khí <code>NH₃</code> khô thoát ra. Mẫu thứ hai bị một học sinh dẫn nhầm qua bình <code>B</code> đựng dung dịch <code>H₂SO₄</code> đặc dư thấy hoàn toàn không có khí thoát ra và khối lượng bình <code>B</code> tăng thêm <code>Δm<sub>B</sub></code> gam.</p>
          <p>Tính hiệu số khối lượng tăng <code>Δm<sub>B</sub> − Δm<sub>A</sub></code> giữa hai bình (theo đơn vị <code>g</code>).</p>
        `,
        hints: [
          'Nguyên tắc sống còn khi làm khô khí: <b>Chất làm khô tuyệt đối không được phản ứng hóa học với khí cần làm khô</b>!',
          'Ở ống <code>A</code> (<code>CaO</code> là oxit bazơ): <code>CaO</code> chỉ tác dụng với hơi nước (<code>CaO + H₂O ⟶ Ca(OH)₂</code>) mà không tác dụng với khí bazơ <code>NH₃</code> ⇒ <code>Δm<sub>A</sub></code> chỉ bằng khối lượng của <code>0.10 mol H₂O</code>!',
          'Ở bình <code>B</code> (<code>H₂SO₄</code> đặc vừa háo nước vừa là axit mạnh): giữ lại cả <code>0.10 mol H₂O</code> lẫn <code>0.30 mol NH₃</code> (tạo muối amoni) ⇒ Tính <code>Δm<sub>B</sub></code> rồi lấy <code>Δm<sub>B</sub> − Δm<sub>A</sub></code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Trong thực hành Hóa vô cơ, các chất làm khô thông dụng được chia thành 3 nhóm tính chất axit – bazơ rõ rệt: <b>Nhóm axit</b> (<code>H₂SO₄</code> đặc, <code>P₂O₅</code>) chuyên làm khô khí axit/trung tính (<code>Cl₂, HCl, SO₂, CO₂, O₂, N₂, H₂</code>, trừ <code>H₂S, HI, HBr</code> bị <code>H₂SO₄</code> đặc oxi hóa!); <b>Nhóm kiềm</b> (<code>CaO</code> vôi sống, <code>KOH / NaOH</code> rắn) chuyên làm khô khí bazơ <code>NH₃</code> và khí trung tính, nhưng kỵ tuyệt đối các khí axit (<code>CO₂, SO₂, HCl, Cl₂, H₂S</code>); và <b>Nhóm muối trung tính</b> (<code>CaCl₂</code> khan, <code>CuSO₄</code> khan, <code>MgSO₄</code> khan — lưu ý riêng <code>CaCl₂</code> khan cũng không làm khô được <code>NH₃</code> vì tạo phức rắn <code>CaCl₂·8NH₃</code>!). Khi dẫn <code>NH₃</code> ẩm qua <code>CaO</code> thì chỉ hơi nước bị giữ lại, còn dẫn qua <code>H₂SO₄</code> đặc thì axit nuốt chửng cả nước lẫn khí amoniac!</p>
          <ol>
            <li><b>Mở khóa 1 (Phân tích tương tác hóa học tại Ống A chứa CaO dư):</b> Chỉ có <code>0.10 mol H₂O</code> bị giữ lại theo phản ứng tôi vôi <code>CaO + H₂O ⟶ Ca(OH)₂</code>, nên <code>Δm<sub>A</sub> = 0.10 × 18.0 = 1.80 g</code> (<code>0.30 mol NH₃</code> thoát ra nguyên vẹn).</li>
            <li><b>Mở khóa 2 (Phân tích tương tác hóa học tại Bình B chứa H₂SO₄ đặc dư):</b> Hơi nước bị hút ẩm và toàn bộ <code>0.30 mol NH₃</code> bị trung hòa thành <code>NH₄HSO₄</code> nằm lại trong bình, nên <code>Δm<sub>B</sub> = 1.80 + 0.30 × 17.0 = 6.90 g</code>.</li>
            <li><b>Mở khóa 3 (Tính hiệu độ tăng khối lượng hai bình):</b> Lấy <code>Δm<sub>B</sub> − Δm<sub>A</sub> = 6.90 − 1.80 = 5.10 g</code> (chính là khối lượng <code>NH₃</code> bị mất oan do chọn sai chất làm khô!).</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt thành phần mẫu khí amoniac ẩm &amp; Tính khối lượng từng cấu tử):</b></p>
          <ul>
            <li>Mỗi mẫu khí amoniac ẩm ban đầu chứa: <code>n(NH₃) = 0.30 mol</code> (khối lượng <code>m(NH₃) = 0.30 × 17.0 = 5.10 g</code>) và <code>n(H₂O) = 0.10 mol</code> (khối lượng <code>m(H₂O) = 0.10 × 18.0 = 1.80 g</code>).</li>
            <li>Tổng khối lượng của cả mẫu khí ẩm là: <code>m<sub>mẫu</sub> = 5.10 + 1.80 = 6.90 g</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Mỗi mẫu khí đưa vào thí nghiệm mang theo <code>5.10 g NH₃</code> và <code>1.80 g</code> hơi nước.</p>

          <p><b>Bước 2 (Xác định độ tăng khối lượng Δm<sub>A</sub> khi dẫn qua ống A nhồi CaO dư):</b></p>
          <p>Vôi sống <code>CaO</code> là oxit bazơ nên hoàn toàn không phản ứng với khí có tính bazơ <code>NH₃</code>, mà chỉ kết hợp định lượng với hơi nước:</p>
          <div class="math-block">CaO<sub>(r)</sub> + H₂O<sub>(h)</sub> ` + H.rxn('') + ` Ca(OH)₂<sub>(r)</sub></div>
          <ul>
            <li>Toàn bộ <code>0.30 mol NH₃</code> khô thoát ra khỏi ống <code>A</code>; độ tăng khối lượng của ống <code>A</code> bằng đúng khối lượng hơi nước bị giữ lại:</li>
          </ul>
          <div class="math-block">Δm<sub>A</sub> = m(H₂O) = 0.10 × 18.0 = 1.80 g</div>
          <p>✅ <b>Chốt Bước 2:</b> Ống <code>A</code> làm khô thành công khí <code>NH₃</code> và tăng khối lượng <code>Δm<sub>A</sub> = 1.80 g</code>.</p>

          <p><b>Bước 3 (Xác định độ tăng khối lượng Δm<sub>B</sub> khi dẫn nhầm qua bình B đựng H₂SO₄ đặc dư &amp; Tính hiệu số):</b></p>
          <p>Tại bình <code>B</code>, ngoài việc hấp thụ hoàn toàn <code>0.10 mol</code> hơi nước, dung dịch <code>H₂SO₄</code> đặc dư còn phản ứng axit – bazơ hoàn toàn với toàn bộ <code>0.30 mol</code> khí <code>NH₃</code> tạo muối amoni hiđrosunfat tan trong axit:</p>
          <div class="math-block">NH₃<sub>(k)</sub> + H₂SO₄<sub>(đặc, dư)</sub> ` + H.rxn('') + ` NH₄HSO₄</div>
          <ul>
            <li>Do không có bất kỳ khí nào thoát ra khỏi bình <code>B</code>, toàn bộ khối lượng mẫu khí ẩm bị giữ lại trong bình <code>B</code>:</li>
          </ul>
          <div class="math-block">Δm<sub>B</sub> = m(H₂O) + m(NH₃) = 1.80 + 5.10 = 6.90 g &nbsp;⟹&nbsp; Δm<sub>B</sub> − Δm<sub>A</sub> = 6.90 − 1.80 = 5.10 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Hiệu số khối lượng tăng giữa hai bình là <code>Δm<sub>B</sub> − Δm<sub>A</sub> = 5.10 g</code>.</p>

          <p><b>Bước 4 (Kiểm chứng bảo toàn khối lượng dòng vào – dòng ra &amp; Kết luận):</b></p>
          <ul>
            <li>Kiểm tra theo dòng khí thoát ra: <code>Δm<sub>bình</sub> = m<sub>khí vào</sub> − m<sub>khí ra</sub></code>. Ống <code>A</code> có <code>m<sub>ra,A</sub> = 5.10 g NH₃</code> nên <code>Δm<sub>A</sub> = 6.90 − 5.10 = 1.80 g</code>; bình <code>B</code> có <code>m<sub>ra,B</sub> = 0 g</code> nên <code>Δm<sub>B</sub> = 6.90 − 0 = 6.90 g</code> ⇒ <code>Δm<sub>B</sub> − Δm<sub>A</sub> = 5.10 g</code> (khớp tuyệt đối!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Hiệu số khối lượng tăng <code>Δm<sub>B</sub> − Δm<sub>A</sub></code> giữa hai bình là <code>5.1 g</code> (<code>5.10 g</code>).</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Khử phần chung H₂O ngay từ đầu không cần tính m(H₂O)):</b></p>
          <p>Cả hai chất <code>CaO</code> dư và <code>H₂SO₄</code> đặc dư đều là chất hút ẩm mạnh nên đều giữ lại <code>100%</code> lượng hơi nước <code>m(H₂O)</code> như nhau. Sự khác biệt duy nhất giữa hai bình nằm ở số phận của <code>0.30 mol</code> khí <code>NH₃</code>: đi xuyên qua ống <code>A</code> nhưng bị giữ chặt tại bình <code>B</code>!</p>

          <p><b>Bước 2 (Trừ đại số 1 dòng chốt thẳng đáp số):</b></p>
          <div class="math-block">Δm<sub>B</sub> − Δm<sub>A</sub> = [m(H₂O) + m(NH₃)] − m(H₂O) = m(NH₃) = 0.30 × 17.0 = 5.10 g</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Ứng dụng cho bài toán phân tích khí thực nghiệm):</b></p>
          <p>Nhận xét ở Cách 2 chính là nguyên lý của <b>phép phân tích trọng lượng hai ống hấp thụ nối tiếp</b> trong đề thi Olympic: nếu dẫn một hỗn hợp khí gồm <code>(NH₃ + H₂O)</code> đi qua ống 1 nhồi <code>KOH/CaO</code> trước (tăng <code>1.80 g = m<sub>H₂O</sub></code>) rồi mới dẫn khí khô thoát ra vào ống 2 đựng <code>H₂SO₄</code> đặc (tăng <code>5.10 g = m<sub>NH₃</sub></code>), ta xác định đồng thời được chính xác hàm lượng của cả hơi ẩm lẫn amoniac trong một lần chạy mẫu!</p>
        `,
        finalAnswerHtml: 'Hiệu số độ tăng khối lượng giữa bình <code>B</code> và ống <code>A</code> là <code>Δm<sub>B</sub> − Δm<sub>A</sub> = 5.1 g</code> (<code>5.10 g</code>).',
        answerCalcHtml: '<code>Ống A (CaO dư chỉ giữ H₂O): Δm<sub>A</sub> = 0.10 × 18.0 = 1.80 g; Bình B (H₂SO₄ đặc giữ cả H₂O + NH₃): Δm<sub>B</sub> = 1.80 + 0.30 × 17.0 = 6.90 g ⟹ Δm<sub>B</sub> − Δm<sub>A</sub> = 5.10 g</code>.',
        answerVerifyHtml: 'Kiểm chứng hiệu trực tiếp: phần hơi nước <code>1.80 g</code> bị giữ giống nhau ở cả hai bình tự triệt tiêu, còn lại đúng khối lượng amoniac bị hấp thụ nhầm ở bình B là <code>0.30 × 17.0 = 5.10 g</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy chọn chất làm khô khí phổ biến nhất trong đề thi Chuyên Hóa</div><ul><li><b>Bẫy 1 (Tưởng H₂SO₄ đặc làm khô được mọi chất khí):</b> Quên mất <code>NH₃</code> là khí có tính bazơ nên phản ứng hoàn toàn với <code>H₂SO₄</code> đặc, dẫn tới ngộ nhận <code>Δm<sub>B</sub> = Δm<sub>A</sub> = 1.80 g</code> và trả lời sai hiệu số bằng <code>0</code>!</li><li><b>Bẫy 2 (Cộng nhầm khối lượng sản phẩm Ca(OH)₂ hoặc (NH₄)₂SO₄ vào độ tăng khối lượng bình):</b> Tính <code>m(Ca(OH)₂) = 0.10 × 74 = 7.40 g</code> rồi tưởng ống <code>A</code> tăng <code>7.40 g</code>! Nhớ rằng <code>5.60 g CaO</code> đã nằm sẵn trên đĩa cân từ trước, bình chỉ nặng thêm đúng phần vật chất từ bên ngoài đi vào bị giữ lại!</li><li><b>Bẫy 3 (Dùng CaCl₂ khan để làm khô khí NH₃ trong bài tập tự luận):</b> Nhiều học sinh tránh được <code>H₂SO₄</code> đặc và <code>P₂O₅</code> nhưng lại chọn nhầm <code>CaCl₂</code> khan để làm khô <code>NH₃</code> — vẫn sai vì <code>CaCl₂ + 8NH₃ ⟶ CaCl₂·8NH₃</code> (phức cộng rắn)! Làm khô <code>NH₃</code> bắt buộc dùng <code>CaO</code> hoặc <code>KOH / NaOH</code> rắn!</li></ul>'
      },
      exam3: {
        title: 'Sơ Đồ Tách Riêng Ba Oxit Trong Quặng Bôxit Đỏ (Fe₂O₃ – Al₂O₃ – SiO₂)',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa Quốc Học Huế, Lê Hồng Phong TP.HCM & Olympic Hóa Nga L8–9',
        twistSummary: 'Khai thác tính trơ axit của SiO₂, tính lưỡng tính chọn lọc của Al₂O₃ trong NaOH dư và kết tủa tái tạo Al(OH)₃ không tan trong CO₂ dư.',
        answerUnit: 'g',
        answerTolerance: { value: 15.6, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập khối lượng kết tủa Al(OH)₃ khô ở bước (3) (g)...',
        acceptedAnswers: ['15.6', '15,6', '15.60'],
        statementHtml: `
          <p>Một mẫu hỗn hợp ba oxit rắn gồm <code>Fe₂O₃</code>, <code>Al₂O₃</code> (<code>M = 102.0 g/mol</code>) và <code>SiO₂</code> (<code>M = 60.0 g/mol</code>) có tổng khối lượng bằng <code>32.2 g</code>. Người ta tiến hành quy trình tách riêng từng chất như sau: <b>(1)</b> Hòa tan mẫu bằng dung dịch <code>HCl</code> dư vừa đủ, lọc tách chất rắn không tan <code>SiO₂</code> đem rửa sạch, sấy khô cân nặng <code>6.0 g</code>; <b>(2)</b> Cho toàn bộ phần nước lọc tác dụng với dung dịch <code>NaOH</code> đặc dư, lọc lấy kết tủa nâu đỏ rửa sạch và nung đến khối lượng không đổi thu được <code>16.0 g Fe₂O₃</code> tinh khiết; <b>(3)</b> Sục khí <code>CO₂</code> dư vào phần nước lọc kiềm còn lại thu được toàn bộ kết tủa keo trắng <code>Al(OH)₃</code> (<code>M = 78.0 g/mol</code>).</p>
          <p>Tính khối lượng kết tủa <code>Al(OH)₃</code> khô (trước khi đem nung tái tạo <code>Al₂O₃</code>) thu được ở bước (3) (theo đơn vị <code>g</code>).</p>
        `,
        hints: [
          'Ở bước (1), <code>SiO₂</code> không tan trong <code>HCl</code> nên khối lượng <code>SiO₂</code> trong mẫu ban đầu đúng bằng <code>6.0 g</code>; ở bước (2), toàn bộ nguyên tố Sắt trong mẫu ban đầu được bảo toàn nguyên vẹn về lại <code>16.0 g Fe₂O₃</code>!',
          'Dùng bảo toàn khối lượng mẫu hỗn hợp đầu để tìm khối lượng <code>Al₂O₃</code> ban đầu: <code>m(Al₂O₃) = 32.2 − 6.0 − 16.0 = 10.2 g</code>, rồi đổi ra số mol <code>n(Al₂O₃)</code>!',
          'Áp dụng <b>Bảo toàn Nguyên tố Nhôm</b> xuyên suốt từ <code>Al₂O₃</code> ban đầu qua <code>AlCl₃ ⟶ NaAlO₂ ⟶ Al(OH)₃↓</code>: chú ý hệ số <b><code>1 mol Al₂O₃</code> tạo <code>2 mol Al(OH)₃</code></b>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Sơ đồ 3 bước trong bài toán này chính là mô phỏng phòng thí nghiệm của <b>quy trình công nghiệp luyện nhôm từ quặng Bôxit đỏ</b> (trong tự nhiên quặng bôxit luôn chứa <code>Al₂O₃</code> lẫn tạp chất oxit sắt đỏ <code>Fe₂O₃</code> và cát thạch anh <code>SiO₂</code>)! Hãy nhìn sự đối lập tính chất axit – bazơ cực kỳ tinh tế của 3 oxit giúp nhà hóa học "gắp" từng chất ra một cách định lượng 100%: <b><code>SiO₂</code> là oxit axit bền mạng tinh thể nguyên tử</b> nên hoàn toàn trơ với axit <code>HCl</code> (tách ngay ở phễu lọc số 1!); <b><code>Fe₂O₃</code> là oxit bazơ thuần túy</b> nên tan trong <code>HCl</code> tạo <code>Fe³⁺</code> rồi kết tủa hẳn thành <code>Fe(OH)₃↓</code> không tan trong kiềm dư (tách gọn ở phễu lọc số 2, nung hoàn nguyên về đúng <code>Fe₂O₃</code>!); còn <b><code>Al₂O₃</code> là oxit lưỡng tính</b> nên tan vào <code>NaOH</code> dư tạo <code>NaAlO₂</code> đi xuống nước lọc, rồi gặp axit yếu <code>CO₂ + H₂O</code> kết tủa trọn vẹn thành <code>Al(OH)₃↓</code> mà không hề bị hòa tan trở lại dù sục <code>CO₂</code> dư đến mấy!</p>
          <ol>
            <li><b>Mở khóa 1 (Khóa khối lượng SiO₂ và Fe₂O₃ gốc qua bảo toàn nguyên tố):</b> <code>SiO₂</code> giữ nguyên <code>6.0 g</code> từ đầu; toàn bộ <code>Fe</code> từ <code>Fe₂O₃</code> ban đầu qua <code>FeCl₃ ⟶ Fe(OH)₃ ⟶ Fe₂O₃</code> tái tạo lại đúng <code>16.0 g Fe₂O₃</code>.</li>
            <li><b>Mở khóa 2 (Trừ khối lượng tìm số mol Al₂O₃ ban đầu):</b> <code>m(Al₂O₃) = 32.2 − 6.0 − 16.0 = 10.2 g</code>, ứng với <code>n(Al₂O₃) = 10.2 ÷ 102.0 = 0.10 mol</code>.</li>
            <li><b>Mở khóa 3 (Bảo toàn nguyên tố Al nhân hệ số 2 ra khối lượng Al(OH)₃):</b> Vì <code>CO₂</code> dư kết tủa <code>100%</code> lượng <code>NaAlO₂</code> mà không hòa tan tủa, <code>n(Al(OH)₃) = 2 × n(Al₂O₃) = 0.20 mol ⟹ m = 0.20 × 78.0 = 15.6 g</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Phân tích Bước 1 &amp; Bước 2 để xác định khối lượng SiO₂ và Fe₂O₃ trong hỗn hợp đầu):</b></p>
          <ul>
            <li><b>Tại bước (1) hòa tan bằng <code>HCl</code> dư:</b> Chỉ có oxit bazơ <code>Fe₂O₃</code> và oxit lưỡng tính <code>Al₂O₃</code> tan tạo muối clorua (<code>FeCl₃, AlCl₃</code>), còn oxit axit <code>SiO₂</code> không phản ứng với <code>HCl</code> nên chất rắn lọc ra chính là toàn bộ <code>SiO₂</code> ban đầu: <code>m(SiO₂) = 6.0 g</code>.</li>
            <li><b>Tại bước (2) thêm <code>NaOH</code> đặc dư rồi nung kết tủa:</b> Ion <code>Al³⁺</code> chuyển hết thành <code>NaAlO₂</code> tan trong nước lọc, chỉ riêng <code>Fe³⁺</code> tạo kết tủa nâu đỏ <code>Fe(OH)₃↓</code>. Khi nung đến khối lượng không đổi (<code>2Fe(OH)₃ ` + H.rxn('t°') + ` Fe₂O₃ + 3H₂O</code>), theo Định luật Bảo toàn Nguyên tố Sắt, lượng <code>Fe₂O₃</code> thu được bằng đúng lượng <code>Fe₂O₃</code> có trong hỗn hợp đầu: <code>m(Fe₂O₃) = 16.0 g</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Trong <code>32.2 g</code> hỗn hợp ban đầu có đúng <code>6.0 g SiO₂</code> và <code>16.0 g Fe₂O₃</code>.</p>

          <p><b>Bước 2 (Tính khối lượng và số mol Al₂O₃ trong mẫu ban đầu):</b></p>
          <p>Trừ khối lượng hai oxit đã biết khỏi tổng khối lượng mẫu ban đầu và đổi ra số mol <code>Al₂O₃</code> (<code>M = 102.0 g/mol</code>):</p>
          <div class="math-block">m(Al₂O₃) = 32.2 − 6.0 − 16.0 = 10.2 g &nbsp;⟹&nbsp; n(Al₂O₃) = ` + H.frac('10.2', '102.0') + ` = 0.10 mol</div>
          <p>✅ <b>Chốt Bước 2:</b> Hỗn hợp đầu chứa chính xác <code>0.10 mol Al₂O₃</code> (tương đương <code>0.20 mol</code> nguyên tử <code>Al</code>).</p>

          <p><b>Bước 3 (Phân tích phản ứng sục CO₂ dư ở Bước 3 &amp; Bảo toàn nguyên tố Al tính m(Al(OH)₃)):</b></p>
          <p>Phần nước lọc kiềm đi vào bước (3) chứa <code>NaOH</code> dư, <code>NaCl</code> và toàn bộ nhôm dưới dạng <code>0.20 mol NaAlO₂</code>. Khi sục khí <code>CO₂</code> dư vào, <code>CO₂</code> trung hòa hết <code>NaOH</code> dư thành <code>NaHCO₃</code> và đẩy hoàn toàn kết tủa keo trắng <code>Al(OH)₃↓</code>:</p>
          <div class="math-block">NaAlO₂ + CO₂ + 2H₂O ` + H.rxn('') + ` Al(OH)₃↓ + NaHCO₃</div>
          <ul>
            <li>Vì axit cacbonic rất yếu nên <code>Al(OH)₃</code> hoàn toàn <b>không tan trong <code>CO₂</code> dư</b>. Bảo toàn nguyên tố Nhôm xuyên suốt sơ đồ <code>Al₂O₃ ⟶ 2AlCl₃ ⟶ 2NaAlO₂ ⟶ 2Al(OH)₃↓</code>:</li>
          </ul>
          <div class="math-block">n(Al(OH)₃) = 2 × n(Al₂O₃) = 2 × 0.10 = 0.20 mol &nbsp;⟹&nbsp; m(Al(OH)₃) = 0.20 × 78.0 = 15.6 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Khối lượng kết tủa <code>Al(OH)₃</code> khô thu được ở bước (3) là <code>15.6 g</code>.</p>

          <p><b>Bước 4 (Kiểm chứng hoàn tất chu trình tách tái tạo Al₂O₃ &amp; Kết luận):</b></p>
          <ul>
            <li>Nếu đem nung tiếp <code>15.6 g Al(OH)₃</code> (<code>0.20 mol</code>) đến khối lượng không đổi theo phản ứng <code>2Al(OH)₃ ` + H.rxn('t°') + ` Al₂O₃ + 3H₂O↑</code>, ta thu lại đúng <code>0.10 × 102.0 = 10.2 g Al₂O₃</code> tinh khiết (tổng 3 oxit tái tạo <code>6.0 + 16.0 + 10.2 = 32.2 g</code> bảo toàn <code>100%</code>!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Khối lượng kết tủa <code>Al(OH)₃</code> khô thu được ở bước (3) là <code>15.6 g</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Tăng giảm Khối lượng Hợp nước ảo Al₂O₃ + 3H₂O ⟶ 2Al(OH)₃):</b></p>
          <p>Sau khi tìm nhanh <code>m(Al₂O₃) = 32.2 − 6.0 − 16.0 = 10.2 g</code>, ta nhìn thẳng vào sự biến đổi thành phần phân tử từ đầu đến bước (3): thực chất toàn bộ chuỗi phản ứng <code>(+HCl, +NaOH, +CO₂ + H₂O)</code> chỉ làm nhiệm vụ biến mỗi phân tử <code>Al₂O₃</code> (<code>M = 102.0</code>) thành <code>2</code> phân tử <code>Al(OH)₃</code> (<code>2M = 156.0</code>, tức cộng thêm đúng <code>3</code> phân tử <code>H₂O = 54.0 g/mol</code>!):</p>

          <p><b>Bước 2 (Tính thẳng bằng tỉ số khối lượng phân tử 156 / 102):</b></p>
          <div class="math-block">m(Al(OH)₃) = m(Al₂O₃) × ` + H.frac('2 × 78.0', '102.0') + ` = 10.2 × ` + H.frac('156.0', '102.0') + ` = 0.10 × 156.0 = 15.6 g</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Tỉ số quy đổi khối lượng trực tiếp <code>(2 × M<sub>đích</sub> ÷ M<sub>nguồn</sub>)</code> ở Cách 2 cực kỳ lợi hại khi khối lượng mẫu quặng bôxit lẻ (ví dụ đề công nghiệp cho <code>37.5 kg Al₂O₃</code> — nhân <code>156 ÷ 102 = 26 ÷ 17</code> ra ngay kết quả chính xác không bị sai số làm tròn số mol trung gian!).</p>
        `,
        finalAnswerHtml: 'Khối lượng kết tủa keo trắng <code>Al(OH)₃</code> khô thu được ở bước (3) là <code>15.6 g</code>.',
        answerCalcHtml: '<code>m(Al₂O₃) = 32.2 − m(SiO₂) − m(Fe₂O₃) = 32.2 − 6.0 − 16.0 = 10.2 g ⟹ n(Al₂O₃) = 10.2 ÷ 102.0 = 0.10 mol ⟹ BT Al: n(Al(OH)₃) = 2 × 0.10 = 0.20 mol ⟹ m = 0.20 × 78.0 = 15.6 g</code>.',
        answerVerifyHtml: 'Kiểm chứng mất nước khi nung: <code>15.6 g Al(OH)₃</code> (<code>0.20 mol</code>) khi nung nhả <code>0.30 mol H₂O</code> (<code>5.4 g</code>) tái tạo đúng <code>15.6 − 5.4 = 10.2 g Al₂O₃</code> ban đầu (<code>10.2 + 16.0 + 6.0 = 32.2 g</code>).',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy sơ đồ Tách tinh khiết Oxit trong đề thi vào 10 Chuyên Hóa</div><ul><li><b>Bẫy 1 (Quên hệ số 2 khi bảo toàn nguyên tố Nhôm từ Al₂O₃ sang Al(OH)₃):</b> Tính đúng <code>n(Al₂O₃) = 0.10 mol</code> nhưng viết nhầm <code>n(Al(OH)₃) = n(Al₂O₃) = 0.10 mol</code> dẫn tới đáp số sai một nửa là <code>7.8 g</code>!</li><li><b>Bẫy 2 (Trả lời nhầm khối lượng Al₂O₃ = 10.2 g thay vì khối lượng kết tủa Al(OH)₃ = 15.6 g):</b> Đọc lướt câu hỏi nên dừng lại ngay ở <code>m(Al₂O₃) = 10.2 g</code>; đề hỏi rõ khối lượng kết tủa <code>Al(OH)₃</code> khô ở bước (3) <i>trước khi đem nung</i>!</li><li><b>Bẫy 3 (Dùng HCl dư thay cho CO₂ dư ở bước 3 hoặc dùng NaOH đầu tiên hòa tan cả SiO₂!):</b> Trong câu hỏi tự luận thiết kế quy trình: nếu bước (1) cho <code>NaOH</code> đặc nóng vào trước thì <b>cả <code>Al₂O₃</code> lẫn <code>SiO₂</code></b> đều tan tạo <code>NaAlO₂ + Na₂SiO₃</code> (lẫn lộn không tách riêng được!); còn ở bước (3) nếu nhỏ <code>HCl</code> dư thay cho <code>CO₂</code> dư thì kết tủa <code>Al(OH)₃</code> sẽ bị hòa tan sạch thành <code>AlCl₃</code>!</li></ul>'
      },
      exam4: {
        title: 'Tinh Chế Nước Muối Thô NaCl & Quy Tắc Bắt Buộc Nhỏ BaCl₂ Trước Na₂CO₃',
        exam: 'IJSO Quốc Tế, Olympic Hóa Học Bắc Âu / Trung Quốc & Tuyển Sinh Vào 10 Chuyên KHTN',
        twistSummary: 'Lượng Ba²⁺ dùng dư để loại sạch SO₄²⁻ ở bước 2 sẽ bị chính Na₂CO₃ ở bước 3 thu dọn nốt thành BaCO₃↓ cùng với Mg(OH)₂↓, BaSO₄↓ và CaCO₃↓!',
        answerUnit: 'g',
        answerTolerance: { value: 12.94, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập tổng khối lượng hỗn hợp kết tủa khô lọc ra (g)...',
        acceptedAnswers: ['12.94', '12,94'],
        statementHtml: `
          <p>Một mẫu dung dịch nước muối thô chứa <code>NaCl</code> cùng ba tạp chất hòa tan: <code>0.020 mol MgCl₂</code>, <code>0.030 mol CaCl₂</code> và <code>0.025 mol Na₂SO₄</code>. Để loại bỏ hoàn toàn các ion tạp chất mà không để sót ion lạ độc hại trong muối ăn, người ta thêm lần lượt theo đúng thứ tự: <b>(1)</b> dung dịch <code>NaOH</code> dư (tách hết <code>Mg(OH)₂↓</code>); <b>(2)</b> đúng <code>0.040 mol</code> dung dịch <code>BaCl₂</code> (tách hết <code>BaSO₄↓</code>); <b>(3)</b> dung dịch <code>Na₂CO₃</code> dư nhẹ (tách hết cả <code>CaCO₃↓</code> lẫn <code>BaCO₃↓</code> từ lượng <code>Ba²⁺</code> còn dư ở bước 2), sau đó lọc thu toàn bộ hỗn hợp kết tủa đem rửa sạch và sấy khô (cho <code>Mg = 24, Ca = 40, Ba = 137, S = 32, C = 12, O = 16, H = 1</code>).</p>
          <p>Tính tổng khối lượng hỗn hợp kết tủa khô lọc ra được (theo đơn vị <code>g</code>).</p>
        `,
        hints: [
          'Kiểm đếm đủ <b>4 chất kết tủa</b> nằm trên giấy lọc: <code>Mg(OH)₂↓</code> từ bước (1), <code>BaSO₄↓</code> từ bước (2), <code>CaCO₃↓</code> và <b><code>BaCO₃↓</code></b> từ bước (3)!',
          'Ở bước (2), ta cho <code>0.040 mol BaCl₂</code> vào dung dịch chỉ có <code>0.025 mol SO₄²⁻</code> ⇒ tạo ra <code>0.025 mol BaSO₄↓</code> và còn dư đúng <code>0.040 − 0.025 = 0.015 mol Ba²⁺</code> chuyển sang bước (3) tạo <code>0.015 mol BaCO₃↓</code>!',
          'Tính chính xác phân tử khối của 4 kết tủa: <code>Mg(OH)₂ = 58</code>, <code>BaSO₄ = 233</code>, <code>CaCO₃ = 100</code>, <code>BaCO₃ = 197</code> rồi nhân số mol từng chất cộng lại!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Đây là bài toán "huyền thoại" của công nghiệp Hóa chất cơ bản (tinh chế nước muối biển sản xuất xút – clo màng trao đổi ion và muối ăn tinh khiết) được giảng dạy trang trọng trong cả chương trình HSG Trung Quốc, Nga và Chuyên Hóa Việt Nam! Muốn loại sạch 100% một ion tạp chất trong dung dịch, nhà hóa học bắt buộc phải dùng thuốc thử kết tủa với lượng <b>dư nhẹ</b>; nhưng dùng dư thuốc thử lại sinh ra chính ion thuốc thử dư làm tạp chất mới! Giải pháp thiên tài là sắp xếp <b>trật tự nối đuôi tự dọn dẹp</b>: 반드시 phải cho <code>BaCl₂</code> vào <b>TRƯỚC</b> <code>Na₂CO₃</code>! Vì <code>0.040 mol Ba²⁺</code> dư ra sau khi diệt sạch <code>0.025 mol SO₄²⁻</code> (ion <code>Ba²⁺</code> hòa tan rất độc!) sẽ bị chính <code>Na₂CO₃</code> dư ở bước kế tiếp quét sạch thành <code>BaCO₃↓</code> cùng lúc với <code>CaCO₃↓</code>! Cuối cùng, sau khi lọc bỏ toàn bộ 4 kết tủa, phần nước lọc chỉ còn <code>NaCl, NaOH</code> dư và <code>Na₂CO₃</code> dư — chỉ cần nhỏ axit <code>HCl</code> vừa đủ đến <code>pH = 7</code> là cả <code>OH⁻</code> lẫn <code>CO₃²⁻</code> biến hết thành <code>H₂O + CO₂↑</code> và <code>NaCl</code> tinh khiết tuyệt đối!</p>
          <ol>
            <li><b>Mở khóa 1 (Tách Mg²⁺ ở Bước 1 &amp; Tách SO₄²⁻ ở Bước 2 kèm tính Ba²⁺ dư):</b> Bước 1 thu <code>0.020 mol Mg(OH)₂↓ (1.16 g)</code>; Bước 2 với <code>0.025 mol SO₄²⁻ &lt; 0.040 mol Ba²⁺</code> thu <code>0.025 mol BaSO₄↓ (5.825 g)</code> và để lại <code>0.015 mol Ba²⁺</code> dư.</li>
            <li><b>Mở khóa 2 (Quét kép Ca²⁺ và Ba²⁺ dư bằng Na₂CO₃ dư ở Bước 3):</b> Thu đồng thời <code>0.030 mol CaCO₃↓ (3.00 g)</code> và <code>0.015 mol BaCO₃↓ (2.955 g)</code>.</li>
            <li><b>Mở khóa 3 (Tổng hợp khối lượng 4 kết tủa khô):</b> Cộng <code>1.16 + 5.825 + 3.00 + 2.955 = 12.940 g = 12.94 g</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Phân tích phản ứng kết tủa tại Bước 1 với NaOH dư và Bước 2 với 0.040 mol BaCl₂):</b></p>
          <ul>
            <li><b>Tại bước (1) thêm <code>NaOH</code> dư:</b> Toàn bộ <code>0.020 mol Mg²⁺</code> chuyển thành kết tủa trắng <code>Mg(OH)₂↓</code> (<code>M = 24 + 34 = 58.0 g/mol</code>):</li>
          </ul>
          <div class="math-block">Mg²⁺ + 2OH⁻ ` + H.rxn('') + ` Mg(OH)₂↓ &nbsp;⟹&nbsp; n(Mg(OH)₂) = 0.020 mol &nbsp;;&nbsp; m₁ = 0.020 × 58.0 = 1.160 g</div>
          <ul>
            <li><b>Tại bước (2) thêm <code>0.040 mol BaCl₂</code>:</b> Ion <code>Ba²⁺</code> kết hợp với toàn bộ <code>0.025 mol SO₄²⁻</code> tạo kết tủa <code>BaSO₄↓</code> (<code>M = 137 + 96 = 233.0 g/mol</code>), đồng thời còn dư <code>Ba²⁺</code> trong dung dịch:</li>
          </ul>
          <div class="math-block">Ba²⁺ + SO₄²⁻ ` + H.rxn('') + ` BaSO₄↓ &nbsp;⟹&nbsp; n(BaSO₄) = 0.025 mol (m₂ = 5.825 g) &nbsp;;&nbsp; n(Ba²⁺<sub>dư</sub>) = 0.040 − 0.025 = 0.015 mol</div>
          <p>✅ <b>Chốt Bước 1:</b> Sau hai bước đầu, đã hình thành <code>1.160 g Mg(OH)₂</code>, <code>5.825 g BaSO₄</code> và còn <code>0.015 mol Ba²⁺</code> dư cùng <code>0.030 mol Ca²⁺</code>.</p>

          <p><b>Bước 2 (Phân tích hai phản ứng kết tủa đồng thời tại Bước 3 với Na₂CO₃ dư):</b></p>
          <p>Khi thêm dung dịch <code>Na₂CO₃</code> dư nhẹ (dù trước đó ở bước 1 có một phần nhỏ <code>Ca(OH)₂</code> vẩn đục hay không thì khi gặp <code>CO₃²⁻</code> dư cũng đều chuyển hóa <code>100%</code> thành <code>CaCO₃↓</code> bền hơn hàng vạn lần), cả <code>Ca²⁺</code> lẫn <code>Ba²⁺</code> dư đều kết tủa hoàn toàn:</p>
          <div class="math-block">Ca²⁺ + CO₃²⁻ ` + H.rxn('') + ` CaCO₃↓ (M = 100.0) &nbsp;⟹&nbsp; n(CaCO₃) = 0.030 mol &nbsp;;&nbsp; m₃ = 0.030 × 100.0 = 3.000 g</div>
          <div class="math-block">Ba²⁺<sub>(dư)</sub> + CO₃²⁻ ` + H.rxn('') + ` BaCO₃↓ (M = 197.0) &nbsp;⟹&nbsp; n(BaCO₃) = 0.015 mol &nbsp;;&nbsp; m₄ = 0.015 × 197.0 = 2.955 g</div>
          <p>✅ <b>Chốt Bước 2:</b> Bước (3) đóng góp thêm <code>3.000 g CaCO₃</code> và <code>2.955 g BaCO₃</code> vào pha rắn không tan.</p>

          <p><b>Bước 3 (Cộng tổng khối lượng 4 chất kết tủa thu được trên phễu lọc):</b></p>
          <p>Lọc gộp toàn bộ kết tủa sau bước (3), rửa sạch và sấy khô ở nhiệt độ vừa phải (không làm phân hủy hiđroxit/cacbonat), tổng khối lượng chất rắn thu được là:</p>
          <div class="math-block">m<sub>tủa</sub> = m₁ + m₂ + m₃ + m₄ = 1.160 + 5.825 + 3.000 + 2.955 = 12.940 g = 12.94 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Tổng khối lượng hỗn hợp 4 kết tủa khô lọc ra được bằng <code>12.94 g</code>.</p>

          <p><b>Bước 4 (Kiểm chứng độ sạch tuyệt đối của nước lọc sau Bước 3 &amp; Kết luận):</b></p>
          <ul>
            <li>Kiểm tra bảo toàn nguyên tố Ba: <code>n(BaSO₄) + n(BaCO₃) = 0.025 + 0.015 = 0.040 mol = n(BaCl₂ thêm vào)</code> — không còn một vết <code>Ba²⁺</code> độc hại nào sót lại trong nước muối!</li>
            <li>Tổng các số hạng lẻ phần nghìn <code>0.825 + 0.955 = 1.780</code> cộng với <code>1.160 + 3.000 + 7.000</code> cho kết quả tròn đẹp đến phần trăm <code>12.94 g</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Tổng khối lượng hỗn hợp kết tủa khô lọc ra được là <code>12.94 g</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Bảo toàn Khối lượng Ion trong Pha Kết tủa — không cần tách Ba²⁺ làm hai phần):</b></p>
          <p>Nhìn tổng thể toàn bộ pha kết tủa dưới góc độ tập hợp các cation và anion bị loại bỏ: <code>100%</code> lượng <code>Mg²⁺ (0.020 mol)</code>, <code>Ca²⁺ (0.030 mol)</code> và <b>toàn bộ <code>Ba²⁺</code> thêm vào (<code>0.040 mol</code>)</b> đều đi hết vào kết tủa! Về phía anion trong kết tủa: <code>Mg²⁺</code> kéo theo <code>2 × 0.020 = 0.040 mol OH⁻</code>; toàn bộ <code>0.025 mol SO₄²⁻</code> đi vào kết tủa; phần điện tích dương hóa trị II còn lại của <code>(Ca²⁺ + Ba²⁺)</code> được trung hòa bởi <code>n(CO₃²⁻<sub>tủa</sub>) = (0.030 + 0.040) − 0.025 = 0.045 mol</code>!</p>

          <p><b>Bước 2 (Cộng thẳng khối lượng 6 ion thành phần của pha rắn):</b></p>
          <div class="math-block">m<sub>tủa</sub> = 0.020(24) + 0.030(40) + 0.040(137) + 0.040(17) + 0.025(96) + 0.045(60)</div>
          <div class="math-block">m<sub>tủa</sub> = 0.48 + 1.20 + 5.48 + 0.68 + 2.40 + 2.70 = 12.94 g</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Ưu thế chống sai số số học):</b></p>
          <p>Nhìn dãy cộng 6 số hạng ở Cách 2: mọi số hạng đều là số thập phân chẵn tới hàng phần trăm (không hề xuất hiện số lẻ phần nghìn <code>5.825</code> hay <code>2.955</code>!), giúp cộng nhẩm cực nhanh và kiểm chứng chéo kết quả <code>12.94 g</code> của Cách 1 không lệch một phần nghìn gam!</p>
        `,
        finalAnswerHtml: 'Tổng khối lượng hỗn hợp 4 kết tủa khô (<code>Mg(OH)₂, BaSO₄, CaCO₃, BaCO₃</code>) lọc ra được là <code>12.94 g</code>.',
        answerCalcHtml: '<code>m(Mg(OH)₂) = 0.020 × 58 = 1.16 g; m(BaSO₄) = 0.025 × 233 = 5.825 g; m(CaCO₃) = 0.030 × 100 = 3.00 g; m(BaCO₃ từ Ba²⁺ dư) = (0.040 − 0.025) × 197 = 2.955 g ⟹ ∑m = 12.94 g</code>.',
        answerVerifyHtml: 'Kiểm chứng bằng tổng khối lượng 6 ion kết tủa: <code>m(Mg²⁺ + Ca²⁺ + Ba²⁺) = 0.48 + 1.20 + 5.48 = 7.16 g</code> cộng <code>m(OH⁻ + SO₄²⁻ + CO₃²⁻) = 0.68 + 2.40 + 2.70 = 5.78 g</code> cho đúng <code>7.16 + 5.78 = 12.94 g</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy chết người trong bài toán Tinh chế Nước muối thô NaCl</div><ul><li><b>Bẫy 1 (Quên kết tủa thứ tư BaCO₃↓ do 0.015 mol Ba²⁺ dư tạo ra — 80% học sinh mắc bẫy!):</b> Thí sinh chỉ đếm 3 kết tủa của 3 tạp chất ban đầu (<code>Mg(OH)₂ + BaSO₄ + CaCO₃ = 1.16 + 5.825 + 3.00</code>) dẫn tới đáp số thiếu <code>9.985 g</code>! Hãy nhớ chính lượng <code>BaCl₂</code> cho dư (<code>0.040 &gt; 0.025</code>) đã tạo ra kết tủa thứ tư <code>BaCO₃↓</code> (<code>2.955 g</code>)!</li><li><b>Bẫy 2 (Lấy nhầm số mol BaSO₄ theo BaCl₂ = 0.040 mol thay vì chất thiếu SO₄²⁻ = 0.025 mol):</b> Tính sai <code>n(BaSO₄) = 0.040 mol</code> sẽ cho đáp số vượt thực tế <code>13.48 g</code>!</li><li><b>Bẫy 3 (Đảo sai thứ tự nhỏ Na₂CO₃ trước BaCl₂ hoặc nhỏ HCl trước khi lọc bỏ kết tủa!):</b> Nếu nhỏ <code>Na₂CO₃</code> trước rồi mới nhỏ <code>BaCl₂</code> dư thì <code>Ba²⁺</code> dư sẽ nằm lại làm nhiễm độc muối ăn; còn nếu chưa lọc bỏ kết tủa mà đã nhỏ <code>HCl</code> vào để trung hòa kiềm dư thì <code>HCl</code> sẽ <b>hòa tan ngược lại</b> cả <code>Mg(OH)₂↓, CaCO₃↓</code> và <code>BaCO₃↓</code> làm công cốc toàn bộ quy trình!</li></ul>'
      }
    },
    /* ======================================================================
       CHUYÊN ĐỀ 214: THANG BA NẤC TỈ SỐ T (H₃PO₄ + KIỀM), PHẢN ỨNG MUỐI AXIT & NHIỆT PHÂN MUỐI NITRAT
       ====================================================================== */
    {
      id: 214,
      grade: 2,
      domain: 'inorg',
      curriculumRank: 3.5,
      traditions: ['vn', 'ru_eu', 'asia'],
      topic: 'Chuyên đề 14: Thang Ba Nấc Tỉ Số T (H₃PO₄ + Kiềm), Phản Ứng Muối Axit & Nhiệt Phân Muối Nitrat',
      shortTitle: 'Thang Ba Nấc Tỉ Số T (H₃PO₄ + Kiềm), Phản Ứng Muối Axit & Nhiệt Phân Muối Nitrat',
      title: 'Thang Ba Mốc T = n(OH⁻)/n(H₃PO₄) Khi Trung Hòa Axit Photphoric Bằng NaOH',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa KHTN, ĐHSP, PTNK & Olympic Hóa Học Nga (Vseros L8–9)',
      stars: 3,
      vizId: 'chem_214_h3po4_nitrate',
      vizTitle: 'Thước Đo Ba Mốc T = OH⁻ / H₃PO₄, Tương Tác Muối Axit & Lò Nhiệt Phân Nitrat',
      vizGuideHtml: 'Kéo thanh trượt tỉ số T = n(OH⁻) / n(H₃PO₄) dọc theo trục số có 3 vạch mốc (T = 1, T = 2, T = 3) để quan sát sự chuyển dịch thành phần giữa ba muối NaH₂PO₄, Na₂HPO₄ và Na₃PO₄.',
      answerUnit: 'g',
      answerTolerance: { value: 27.3, relTol: 0.005, absTol: 0.05 },
      answerPlaceholder: 'Nhập tổng khối lượng hỗn hợp muối khan thu được (g)...',
      acceptedAnswers: ['27.3', '27.30', '27,3', '27,30'],
      statementHtml: `
        <p>Rót từ từ <code>250 mL</code> dung dịch <code>NaOH 1.40 M</code> (chứa <code>0.35 mol NaOH</code>) vào bình đựng <code>100 mL</code> dung dịch <code>H₃PO₄ 2.00 M</code> (chứa <code>0.20 mol H₃PO₄</code>). Sau khi phản ứng xảy ra hoàn toàn, đem cô cạn dung dịch ở nhiệt độ thấp (không làm nhiệt phân muối axit) thì thu được hỗn hợp hai muối photphat khan (cho <code>Na = 23, P = 31, O = 16, H = 1</code>).</p>
        <p>Tính tổng khối lượng hỗn hợp muối khan thu được (theo đơn vị <code>g</code>).</p>
      `,
      hints: [
        'Khác với <code>CO₂</code> (chỉ có 2 mốc <code>1</code> và <code>2</code>), axit photphoric <code>H₃PO₄</code> là axit <b>ba nấc</b> nên trục tỉ số <code>T = n(OH⁻) ÷ n(H₃PO₄)</code> có <b>3 mốc vàng</b> là <code>T = 1</code> (<code>H₂PO₄⁻</code>), <code>T = 2</code> (<code>HPO₄²⁻</code>) và <code>T = 3</code> (<code>PO₄³⁻</code>)!',
        'Tính tỉ số <code>T = 0.35 ÷ 0.20 = 1.75</code>: vì <code>1 &lt; 1.75 &lt; 2</code>, dung dịch sau phản ứng chứa đúng cặp muối liền kề ứng với mốc <code>1</code> và mốc <code>2</code> là <code>NaH₂PO₄</code> (<code>M = 120</code>) và <code>Na₂HPO₄</code> (<code>M = 142</code>)!',
        'Đặt số mol hai muối là <code>x, y</code> lập hệ bảo toàn P (<code>x + y = 0.20</code>) và bảo toàn Na (<code>x + 2y = 0.35</code>), hoặc dùng Bảo toàn Khối lượng <code>m<sub>muối</sub> = m(H₃PO₄) + m(NaOH) − m(H₂O)</code> với <code>n(H₂O) = n(NaOH) = 0.35 mol</code>!'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Axit photphoric <code>H₃PO₄</code> là axit trung bình ba nấc có ba hằng số phân ly cách xa nhau khoảng <code>5</code> bậc độ lớn mỗi nấc (<code>pK<sub>a1</sub> = 2.15</code>, <code>pK<sub>a2</sub> = 7.20</code>, <code>pK<sub>a3</sub> = 12.35</code>). Khoảng cách khổng lồ <code>10⁵</code> lần giữa các nấc đảm bảo rằng khi rót kiềm <code>NaOH</code> vào <code>H₃PO₄</code>, hai muối cách bậc (như <code>H₃PO₄</code> với <code>HPO₄²⁻</code>, hay <code>H₂PO₄⁻</code> với <code>PO₄³⁻</code>) <b>không thể cùng tồn tại đáng kể</b> vì chúng sẽ tự trung hòa lẫn nhau ngay lập tức (<code>H₂PO₄⁻ + PO₄³⁻ ⟶ 2HPO₄²⁻</code>)! Nhờ quy luật nhiệt động sắt đá này, toàn bộ bài toán <code>H₃PO₄ + OH⁻</code> được định vị chính xác tuyệt đối chỉ bằng một con số duy nhất trên <b>Thước Ba Mốc <code>T = n(OH⁻) ÷ n(H₃PO₄)</code></b>: tại <code>T = 1, 2, 3</code> lần lượt tạo đơn muối <code>NaH₂PO₄</code>, <code>Na₂HPO₄</code>, <code>Na₃PO₄</code>; còn khi <code>T</code> rơi vào khoảng giữa hai mốc nguyên liên tiếp nào thì tạo đúng hỗn hợp hai muối của hai đầu mút khoảng đó!</p>
        <ol>
          <li><b>Mở khóa 1 (Định vị vùng sản phẩm bằng tỉ số T = 1.75):</b> Từ <code>n(NaOH) = 0.35 mol</code> và <code>n(H₃PO₄) = 0.20 mol</code>, tính <code>T = 0.35 ÷ 0.20 = 1.75 ∈ (1 ; 2)</code> ⇒ Tạo hỗn hợp hai muối <code>NaH₂PO₄</code> và <code>Na₂HPO₄</code> (cả axit lẫn kiềm đều hết!).</li>
          <li><b>Mở khóa 2 (Giải nhanh số mol từng muối bằng quy tắc đường chéo / bảo toàn nguyên tố):</b> Đặt <code>x = n(NaH₂PO₄)</code>, <code>y = n(Na₂HPO₄)</code> giải hệ <code>x + y = 0.20</code> và <code>x + 2y = 0.35</code> được <code>y = 0.15 mol</code>, <code>x = 0.05 mol</code>.</li>
          <li><b>Mở khóa 3 (Tính tổng khối lượng muối khan &amp; Kiểm chứng BTKL):</b> Cộng <code>0.05 × 120.0 + 0.15 × 142.0 = 6.00 + 21.30 = 27.30 g</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Thang ba mốc T & Hệ phương trình hai muối liền kề ★',
          title: 'Xác định cặp muối từ 1 < T < 2, lập hệ bảo toàn P – Na tính tường minh từng muối',
          bodyHtml: `
            <p><b>Bước 1 (Đổi thể tích sang Lít, Tính số mol các chất tham gia &amp; Lập tỉ số T):</b></p>
            <ul>
              <li>Số mol natri hiđroxit: <code>n(NaOH) = 0.250 L × 1.40 M = 0.35 mol</code> (<code>⟹ n(OH⁻) = 0.35 mol</code>).</li>
              <li>Số mol axit photphoric: <code>n(H₃PO₄) = 0.100 L × 2.00 M = 0.20 mol</code>.</li>
              <li>Lập tỉ số mol xác định vùng muối photphat trên trục ba nấc <code>(1 ; 2 ; 3)</code>:</li>
            </ul>
            <div class="math-block">T = ` + H.frac('n(NaOH)', 'n(H₃PO₄)') + ` = ` + H.frac('0.35', '0.20') + ` = 1.75 &nbsp;&nbsp;(thỏa mãn &nbsp;1 &lt; T = 1.75 &lt; 2)</div>
            <p>✅ <b>Chốt Bước 1:</b> Vì <code>1 &lt; T &lt; 2</code>, phản ứng vừa hết cả axit lẫn kiềm, tạo đúng hai muối axit liền kề là <code>NaH₂PO₄</code> (mốc <code>1</code>) và <code>Na₂HPO₄</code> (mốc <code>2</code>).</p>

            <p><b>Bước 2 (Viết hai phương trình hợp thức song song &amp; Lập hệ bảo toàn nguyên tố):</b></p>
            <p>Gọi <code>x</code> và <code>y</code> (<code>mol</code>; <code>x, y &gt; 0</code>) lần lượt là số mol của <code>NaH₂PO₄</code> (<code>M = 120.0 g/mol</code>) và <code>Na₂HPO₄</code> (<code>M = 142.0 g/mol</code>) thu được:</p>
            <div class="math-block">(1) &nbsp; H₃PO₄ + NaOH ` + H.rxn('') + ` NaH₂PO₄ + H₂O &nbsp;&nbsp;&nbsp;&nbsp;(x mol)</div>
            <div class="math-block">(2) &nbsp; H₃PO₄ + 2NaOH ` + H.rxn('') + ` Na₂HPO₄ + 2H₂O &nbsp;&nbsp;(y mol)</div>
            <p>Theo Định luật Bảo toàn Nguyên tố Photpho và Natri, ta có hệ hai phương trình bậc nhất:</p>
            <div class="math-block">x + y = 0.20 &nbsp;(BT nguyên tố P) &nbsp;&nbsp;và&nbsp;&nbsp; x + 2y = 0.35 &nbsp;(BT nguyên tố Na)</div>
            <p>✅ <b>Chốt Bước 2:</b> Hệ phương trình xác định số mol hai muối là <code>x + y = 0.20</code> và <code>x + 2y = 0.35</code>.</p>

            <p><b>Bước 3 (Giải hệ phương trình tìm x, y &amp; Tính tổng khối lượng muối khan):</b></p>
            <p>Lấy phương trình thứ hai trừ phương trình thứ nhất vế theo vế:</p>
            <div class="math-block">y = 0.35 − 0.20 = 0.15 mol (Na₂HPO₄) &nbsp;⟹&nbsp; x = 0.20 − 0.15 = 0.05 mol (NaH₂PO₄)</div>
            <p>Tính tổng khối lượng hỗn hợp hai muối khan sau khi cô cạn ở nhiệt độ thấp:</p>
            <div class="math-block">m<sub>muối</sub> = 0.05 × 120.0 + 0.15 × 142.0 = 6.00 + 21.30 = 27.30 g</div>
            <p>✅ <b>Chốt Bước 3:</b> Hỗn hợp muối khan gồm <code>6.00 g NaH₂PO₄</code> và <code>21.30 g Na₂HPO₄</code>, tổng khối lượng là <code>27.30 g</code>.</p>

            <p><b>Bước 4 (Kiểm chứng tỉ số trung bình gia quyền &amp; Kết luận):</b></p>
            <ul>
              <li>Kiểm tra chỉ số nguyên tử <code>Na</code> trung bình trong hỗn hợp muối: <code>(1 × 0.05 + 2 × 0.15) ÷ (0.05 + 0.15) = 0.35 ÷ 0.20 = 1.75 = T</code> (khớp tuyệt đối!).</li>
            </ul>
            <p>✅ <b>Chốt Bước 4:</b> Tổng khối lượng hỗn hợp muối khan thu được là <code>27.3 g</code> (<code>27.30 g</code>).</p>
          `
        },
        {
          tab: 'Cách 2: Bảo toàn Khối lượng tổng quát khi T ≤ 3 (n_H₂O = n_OH⁻)',
          title: 'Giải siêu tốc 1 dòng không cần tìm số mol từng muối nhờ bản chất H⁺ + OH⁻ ⟶ H₂O',
          bodyHtml: `
            <p><b>Bước 1 (Kiểm tra điều kiện kiềm phản ứng hết hoàn toàn T ≤ 3):</b></p>
            <p>Tổng số mol proton <code>H⁺</code> tối đa mà <code>0.20 mol H₃PO₄</code> có thể phân ly qua cả 3 nấc để trung hòa kiềm là:</p>
            <div class="math-block">n<sub>max</sub>(H⁺<sub>của H₃PO₄</sub>) = 3 × n(H₃PO₄) = 3 × 0.20 = 0.60 mol &gt; n(OH⁻) = 0.35 mol</div>
            <p>Vì đồng thời <code>T = 0.35 ÷ 0.20 = 1.75 ≥ 1</code> (không còn <code>H₃PO₄</code> tự do dư) và <code>T ≤ 3</code> (không có <code>NaOH</code> dư), <code>100%</code> lượng <code>NaOH</code> đã chuyển hóa thành nước và toàn bộ chất rắn khan chỉ gồm các muối photphat!</p>
            <p>✅ <b>Chốt Bước 1:</b> Khi <code>1 ≤ T ≤ 3</code>, toàn bộ <code>OH⁻</code> đều biến thành <code>H₂O</code> theo tỉ lệ <code>1 : 1</code> và chất rắn cô cạn là <code>100%</code> muối.</p>

            <p><b>Bước 2 (Xác định số mol nước sinh ra từ bản chất ion thu gọn của phản ứng trung hòa):</b></p>
            <p>Dù dừng lại ở nấc muối nào (<code>H₂PO₄⁻, HPO₄²⁻</code> hay <code>PO₄³⁻</code>), bản chất của mọi nấc trung hòa đều là một nhóm <code>OH⁻</code> của kiềm kết hợp với một proton <code>H⁺</code> của axit tạo ra đúng <code>1</code> phân tử <code>H₂O</code>:</p>
            <div class="math-block">−OH<sub>(của axit)</sub> + NaOH ` + H.rxn('') + ` −ONa<sub>(trong muối)</sub> + H₂O &nbsp;⟹&nbsp; n(H₂O<sub>sinh ra</sub>) = n(NaOH) = 0.35 mol</div>
            <p>✅ <b>Chốt Bước 2:</b> Số mol nước tạo thành từ phản ứng trung hòa bằng đúng <code>0.35 mol</code>.</p>

            <p><b>Bước 3 (Áp dụng Định luật Bảo toàn Khối lượng tính thẳng m<sub>muối</sub>):</b></p>
            <p>Với <code>M(H₃PO₄) = 98.0 g/mol</code>, <code>M(NaOH) = 40.0 g/mol</code> và <code>M(H₂O) = 18.0 g/mol</code>, ta có ngay:</p>
            <div class="math-block">m<sub>muối</sub> = m(H₃PO₄) + m(NaOH) − m(H₂O) = 0.20 × 98.0 + 0.35 × 40.0 − 0.35 × 18.0</div>
            <div class="math-block">m<sub>muối</sub> = 19.60 + 14.00 − 6.30 = 27.30 g</div>
            <p>✅ <b>Chốt Bước 3:</b> Không cần lập hay giải hệ phương trình hai muối, Bảo toàn Khối lượng chốt thẳng <code>m<sub>muối</sub> = 27.30 g</code>.</p>

            <p><b>Bước 4 (Lưu ý ranh giới áp dụng của công thức Bảo toàn Khối lượng):</b></p>
            <p>Hãy đặc biệt lưu ý biên độ đúng của công thức: nếu đề chỉ hỏi "khối lượng chất rắn khan" thì công thức trên đúng cho mọi <code>1 ≤ T ≤ 3</code> (còn khi <code>T &gt; 3</code> có kiềm dư thì <code>n(H₂O) = 3 · n(H₃PO₄)</code> chứ không còn bằng <code>n(OH⁻)</code>!). Riêng khi <code>T &lt; 1</code> thì trong dung dịch còn <code>H₃PO₄</code> dư không bay hơi dễ dàng như <code>HCl</code>, cần đọc kỹ đề hỏi khối lượng muối hay tổng chất tan!</p>
            <p>✅ <b>Chốt Bước 4:</b> Tại <code>T = 1.75 ∈ (1 ; 3)</code>, kết quả <code>27.30 g</code> hoàn toàn chặt chẽ và trùng khớp với Cách 1.</p>
          `
        },
        {
          tab: 'Cách 3: Phương pháp Tăng giảm Khối lượng (ΔM = +22 g/mol)',
          title: 'Quy đổi mỗi mol NaOH phản ứng là phép thế 1 mol H (1 g) bằng 1 mol Na (23 g) tăng đúng 22 g',
          bodyHtml: `
            <p><b>Bước 1 (Phân tích diễn trình trung hòa nối tiếp từng nấc của H₃PO₄):</b></p>
            <p>Khi rót từ từ <code>0.35 mol NaOH</code> vào <code>0.20 mol H₃PO₄</code>, phản ứng thực tế diễn ra tuần tự qua hai nấc nối tiếp:</p>
            <ul>
              <li><b>Nấc 1:</b> <code>0.20 mol H₃PO₄</code> tiêu thụ trước <code>0.20 mol NaOH</code> để chuyển toàn bộ thành <code>0.20 mol NaH₂PO₄</code> (còn dư <code>0.35 − 0.20 = 0.15 mol NaOH</code>).</li>
              <li><b>Nấc 2:</b> <code>0.15 mol NaOH</code> còn lại tiếp tục trung hòa <code>0.15 mol NaH₂PO₄</code> thành <code>0.15 mol Na₂HPO₄</code> (để lại <code>0.20 − 0.15 = 0.05 mol NaH₂PO₄</code>).</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Cả <code>0.35 mol NaOH</code> đều thực hiện trọn vẹn thao tác thế nguyên tử <code>H</code> trong axit bằng nguyên tử <code>Na</code>.</p>

            <p><b>Bước 2 (Thiết lập hằng số độ tăng khối lượng ΔM = +22.0 g trên mỗi mol Na⁺ đi vào muối):</b></p>
            <p>Quan sát dãy phân tử khối của họ axit – muối photphat natri: <code>H₃PO₄ (98) → NaH₂PO₄ (120) → Na₂HPO₄ (142) → Na₃PO₄ (164)</code>. Cứ mỗi nguyên tử <code>H</code> (<code>1.0 g/mol</code>) bị thay thế bởi một nguyên tử <code>Na</code> (<code>23.0 g/mol</code>), phân tử khối tăng thêm một hằng số không đổi:</p>
            <div class="math-block">ΔM = M(Na) − M(H) = 23.0 − 1.0 = +22.0 g/mol</div>
            <p>✅ <b>Chốt Bước 2:</b> Mỗi mol <code>NaOH</code> tham gia trung hòa làm khối lượng chất rắn tăng thêm đúng <code>22.0 g</code> so với khối lượng <code>H₃PO₄</code> gốc.</p>

            <p><b>Bước 3 (Tính nhẩm 5 giây khối lượng hỗn hợp muối khan):</b></p>
            <div class="math-block">m<sub>muối</sub> = m(H₃PO₄) + 22.0 × n(NaOH<sub>pư</sub>) = 0.20 × 98.0 + 22.0 × 0.35 = 19.60 + 7.70 = 27.30 g</div>
            <p>✅ <b>Chốt Bước 3:</b> Chỉ với một phép nhân và một phép cộng, ta thu ngay <code>m<sub>muối</sub> = 27.30 g</code>.</p>

            <p><b>Bước 4 (Ứng dụng giải ngược siêu tốc trong đề thi trắc nghiệm tốc độ IJSO):</b></p>
            <p>Công thức tăng giảm khối lượng <code>m<sub>muối</sub> = m<sub>axit</sub> + 22 · n<sub>NaOH</sub></code> (hoặc <code>+ 38 · n<sub>KOH</sub></code> với kali hiđroxit vì <code>39 − 1 = 38</code>!) cực kỳ lợi hại cho <b>bài toán ngược</b>: khi đề cho biết <code>0.20 mol H₃PO₄</code> tác dụng với <code>NaOH</code> thu được <code>27.30 g</code> muối, chỉ cần lấy <code>(27.30 − 19.60) ÷ 22.0 = 0.35 mol NaOH</code> là tìm ra ngay lượng kiềm trong 3 giây!</p>
            <p>✅ <b>Chốt Bước 4:</b> Cả ba cách giải đều khớp hoàn hảo tại đáp số <code>27.3 g</code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Tổng khối lượng hỗn hợp hai muối photphat khan (<code>0.05 mol NaH₂PO₄</code> và <code>0.15 mol Na₂HPO₄</code>) thu được là <code>27.3 g</code> (<code>27.30 g</code>).',
      answerCalcHtml: '<code>T = 0.35 ÷ 0.20 = 1.75 ∈ (1 ; 2) ⟹ tạo NaH₂PO₄ (x = 0.05 mol) &amp; Na₂HPO₄ (y = 0.15 mol) ⟹ m<sub>muối</sub> = 0.05 × 120 + 0.15 × 142 = 6.00 + 21.30 = 27.30 g</code>.',
      answerVerifyHtml: 'Kiểm chứng chéo bằng Bảo toàn Khối lượng và Tăng giảm Khối lượng: <code>m<sub>muối</sub> = 0.20 × 98.0 + 0.35 × (40.0 − 18.0) = 19.60 + 7.70 = 27.30 g</code> khớp tuyệt đối 100%.',
      trapHtml: '<div class="trap-title">⚠️ Sai lầm &amp; Bẫy bài toán Thang Ba Nấc H₃PO₄ + Kiềm thường gặp</div><ul><li><b>Bẫy 1 (Áp dụng nhầm thang 2 nấc của CO₂ cho axit 3 nấc H₃PO₄):</b> Thấy <code>T = 1.75 &lt; 2</code> lại viết nhầm muối trung hòa thành... <code>Na₂PO₄</code> (sai hóa trị trầm trọng vì gốc photphat <code>PO₄³⁻</code> có hóa trị <code>III</code>, muối trung hòa phải là <code>Na₃PO₄</code> ứng với <code>T = 3</code>!).</li><li><b>Bẫy 2 (Viết phương trình tạo thẳng Na₃PO₄ khi T = 1.75 &lt; 2):</b> Lập sai phản ứng <code>H₃PO₄ + 3NaOH ⟶ Na₃PO₄ + 3H₂O</code> rồi cho rằng còn dư <code>H₃PO₄</code>! Nhớ rằng <code>Na₃PO₄</code> và <code>H₃PO₄</code> không bao giờ cùng tồn tại trong một dung dịch vì chúng phản ứng ngay với nhau tạo muối axit!</li><li><b>Bẫy 3 (Nhầm lẫn phân tử khối của ba muối photphat natri 120 – 142 – 164):</b> Rất nhiều thí sinh tính nhầm <code>M(Na₂HPO₄)</code> thành <code>141</code> (quên cộng nguyên tử <code>H = 1</code>!) dẫn tới đáp số lệch <code>27.15 g</code>. Hãy nhớ cấp số cộng công sai <code>22</code>: <code>98 → 120 → 142 → 164</code>!</li></ul>',
      mindsetHtml: '<p><b>Mở rộng &amp; Tổng quát hóa:</b> Hỗn hợp đồng tồn tại của hai muối liền kề <code>NaH₂PO₄</code> và <code>Na₂HPO₄</code> vừa giải ở Bài 1 chính là thành phần cốt lõi của <b>hệ đệm photphat sinh học (PBS — Phosphate-Buffered Saline)</b> giữ cho <code>pH</code> nội bào và máu trong cơ thể người luôn ổn định quanh vùng trung tính <code>pH ≈ 7.2 – 7.4</code>!</p>',
      exam2: {
        title: 'Bẫy Hệ Số Hai Của P₂O₅ & Kiềm Dư (T > 3) Khi Hấp Thụ Vào Hỗn Hợp NaOH + KOH',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa KHTN, Chuyên Hùng Vương, Chuyên Bắc Ninh & IJSO',
        twistSummary: 'Mỗi mol P₂O₅ sinh ra 2 mol H₃PO₄, và khi tổng kiềm NaOH + KOH vượt quá tỉ lệ T > 3 thì lượng nước tách ra từ P₂O₅ chỉ bằng 3 × n(P₂O₅) còn kiềm dư nằm lại trong chất rắn khan!',
        answerUnit: 'g',
        answerTolerance: { value: 41.6, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập khối lượng chất rắn khan m (g)...',
        acceptedAnswers: ['41.6', '41.60', '41,6', '41,60'],
        statementHtml: `
          <p>Hòa tan hoàn toàn <code>14.2 g</code> điphotpho pentaoxit <code>P₂O₅</code> (<code>M = 142.0 g/mol</code>, tức <code>0.10 mol P₂O₅</code>) vào cốc dung dịch chứa đồng thời <code>0.40 mol NaOH</code> và <code>0.30 mol KOH</code> (<code>Na = 23, K = 39, P = 31, O = 16, H = 1</code>). Sau khi các phản ứng kết thúc hoàn toàn, cô cạn dung dịch thu được <code>m</code> gam chất rắn khan.</p>
          <p>Tính khối lượng chất rắn khan <code>m</code> (theo đơn vị <code>g</code>).</p>
        `,
        hints: [
          'Cảnh giác bẫy số 1: <code>0.10 mol P₂O₅</code> khi tan vào nước tạo ra <b><code>0.20 mol H₃PO₄</code></b> (hệ số <code>2</code> nguyên tử P: <code>P₂O₅ + 3H₂O ⟶ 2H₃PO₄</code>)!',
          'Gộp chung cả hai kiềm mạnh thành tổng số mol <code>OH⁻</code>: <code>∑n(OH⁻) = 0.40 + 0.30 = 0.70 mol</code>, rồi lập tỉ số <code>T = 0.70 ÷ 0.20 = 3.50 &gt; 3</code> (tức <b>kiềm còn dư</b> và chỉ tạo muối trung hòa <code>PO₄³⁻</code>)!',
          'Dùng Bảo toàn Khối lượng Ion trong chất rắn khan (<code>0.40 mol Na⁺ + 0.30 mol K⁺ + 0.20 mol PO₄³⁻ + 0.10 mol OH⁻<sub>dư</sub></code>) hoặc BTKL từ <code>H₃PO₄</code> quy đổi (<code>n<sub>H₂O</sub> = 3 × 0.20 = 0.60 mol</code>) để không bao giờ nhầm số mol nước!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Bài toán này gài cùng lúc <b>ba cái bẫy liên hoàn</b> từng hạ gục hàng loạt thí sinh thi vào 10 Chuyên Hóa! <b>Bẫy thứ nhất</b> là đưa <code>P₂O₅</code> thay vì <code>H₃PO₄</code>: nhiều bạn lấy thẳng <code>n(OH⁻) ÷ n(P₂O₅) = 0.70 ÷ 0.10 = 7</code> mà quên rằng mỗi phân tử <code>P₂O₅</code> chứa <code>2</code> nguyên tử photpho nên tương đương <code>2</code> phân tử <code>H₃PO₄</code> (<code>0.20 mol</code>)! <b>Bẫy thứ hai</b> là trộn lẫn hai kiềm <code>NaOH + KOH</code> khiến học sinh loay hoay không biết viết muối của <code>Na</code> hay của <code>K</code> trước — trong khi bản chất dung dịch điện ly chỉ là tập hợp các ion <code>Na⁺, K⁺, OH⁻</code> tự do! <b>Bẫy thứ ba — hiểm hóc nhất — nằm ở số mol <code>H₂O</code> khi dùng Bảo toàn Khối lượng:</b> nếu bạn cộng từ <code>m(P₂O₅)</code> ban đầu (<code>P₂O₅ + 6OH⁻ ⟶ 2PO₄³⁻ + 3H₂O</code>) thì nước thoát ra chỉ là <b><code>3 × n(P₂O₅) = 0.30 mol</code></b>; còn nếu bạn đã quy đổi <code>0.10 mol P₂O₅</code> thành <code>0.20 mol H₃PO₄</code> (đã cộng sẵn <code>0.30 mol H₂O</code> vào khối lượng axit!) thì nước tách ra khi trung hòa mới là <b><code>3 × n(H₃PO₄) = 0.60 mol</code></b>! Để miễn nhiễm vĩnh viễn với sự nhầm lẫn nước này, cộng thẳng khối lượng các ion trong chất rắn khan là con đường hoàn hảo nhất!</p>
          <ol>
            <li><b>Mở khóa 1 (Quy đổi P₂O₅ sang số mol nguyên tử P / H₃PO₄ &amp; Tính tổng OH⁻):</b> <code>n(P) = n(H₃PO₄<sub>quy đổi</sub>) = 2 × 0.10 = 0.20 mol</code>; <code>∑n(OH⁻) = 0.40 + 0.30 = 0.70 mol</code>.</li>
            <li><b>Mở khóa 2 (Xét tỉ số T = 3.50 &gt; 3 để chốt thành phần ion chất rắn khan):</b> Toàn bộ <code>0.20 mol P</code> chuyển hết thành <code>0.20 mol PO₄³⁻</code> (tiêu thụ <code>3 × 0.20 = 0.60 mol OH⁻</code>), để lại <code>0.70 − 0.60 = 0.10 mol OH⁻</code> dư nằm trong chất rắn khan cùng <code>0.40 mol Na⁺</code> và <code>0.30 mol K⁺</code>.</li>
            <li><b>Mở khóa 3 (Cộng khối lượng 4 ion bền nhiệt trong chất rắn khan):</b> <code>m = 0.40(23) + 0.30(39) + 0.20(95) + 0.10(17) = 9.20 + 11.70 + 19.00 + 1.70 = 41.60 g</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Quy đổi P₂O₅ thành H₃PO₄ tương đương, Gộp tổng ion kiềm &amp; Lập tỉ số T):</b></p>
          <ul>
            <li>Khi hòa tan vào dung dịch nước, <code>0.10 mol P₂O₅</code> (<code>14.2 g</code>) kết hợp với nước tạo axit photphoric theo phương trình: <code>P₂O₅ + 3H₂O ` + H.rxn('') + ` 2H₃PO₄</code> ⇒ Số mol <code>H₃PO₄</code> hình thành là <code>n(H₃PO₄) = 2 × 0.10 = 0.20 mol</code>.</li>
            <li>Tổng số mol ion <code>OH⁻</code> do hai bazơ mạnh phân ly hoàn toàn cung cấp: <code>∑n(OH⁻) = n(NaOH) + n(KOH) = 0.40 + 0.30 = 0.70 mol</code>.</li>
            <li>Lập tỉ số trên thang ba nấc của axit photphoric:</li>
          </ul>
          <div class="math-block">T = ` + H.frac('∑n(OH⁻)', 'n(H₃PO₄)') + ` = ` + H.frac('0.70', '0.20') + ` = 3.50 &gt; 3</div>
          <p>✅ <b>Chốt Bước 1:</b> Vì <code>T = 3.50 &gt; 3</code>, kiềm còn dư sau phản ứng và toàn bộ photpho chuyển hết thành muối trung hòa chứa anion <code>PO₄³⁻</code>.</p>

          <p><b>Bước 2 (Xác định thành phần định lượng các ion trong dung dịch sau phản ứng):</b></p>
          <p>Viết phương trình ion thu gọn của quá trình trung hòa hoàn toàn cả 3 nấc axit:</p>
          <div class="math-block">H₃PO₄ + 3OH⁻ ` + H.rxn('') + ` PO₄³⁻ + 3H₂O &nbsp;&nbsp;(hoặc trực tiếp từ oxit: &nbsp;P₂O₅ + 6OH⁻ ` + H.rxn('') + ` 2PO₄³⁻ + 3H₂O)</div>
          <ul>
            <li>Số mol ion photphat sinh ra: <code>n(PO₄³⁻) = n(H₃PO₄) = 0.20 mol</code> (<code>M<sub>PO₄³⁻</sub> = 31 + 4 × 16 = 95.0 g/mol</code>).</li>
            <li>Số mol <code>OH⁻</code> đã phản ứng là <code>3 × 0.20 = 0.60 mol</code> ⇒ Số mol <code>OH⁻</code> còn dư nằm lại khi cô cạn là: <code>n(OH⁻<sub>dư</sub>) = 0.70 − 0.60 = 0.10 mol</code> (<code>M<sub>OH⁻</sub> = 17.0 g/mol</code>).</li>
            <li>Hai cation kim loại kiềm không bay hơi giữ nguyên số mol: <code>n(Na⁺) = 0.40 mol</code>, <code>n(K⁺) = 0.30 mol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Chất rắn khan gồm đúng 4 cấu tử ion: <code>0.40 mol Na⁺</code>, <code>0.30 mol K⁺</code>, <code>0.20 mol PO₄³⁻</code> và <code>0.10 mol OH⁻</code> dư.</p>

          <p><b>Bước 3 (Kiểm tra Bảo toàn Điện tích &amp; Cộng khối lượng các ion tìm m):</b></p>
          <p>Kiểm tra trung hòa điện của chất rắn khan: tổng điện tích dương <code>0.40(+1) + 0.30(+1) = +0.70 mol</code>; tổng điện tích âm <code>0.20(−3) + 0.10(−1) = −0.70 mol</code> (cân bằng tuyệt đối!). Cộng khối lượng tất cả các ion tạo nên chất rắn khan:</p>
          <div class="math-block">m = m(Na⁺) + m(K⁺) + m(PO₄³⁻) + m(OH⁻<sub>dư</sub>)</div>
          <div class="math-block">m = 0.40 × 23.0 + 0.30 × 39.0 + 0.20 × 95.0 + 0.10 × 17.0 = 9.20 + 11.70 + 19.00 + 1.70 = 41.60 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Khối lượng chất rắn khan thu được sau khi cô cạn dung dịch là <code>m = 41.60 g</code>.</p>

          <p><b>Bước 4 (Kiểm chứng chéo bằng Bảo toàn Khối lượng trực tiếp từ P₂O₅ &amp; Kết luận):</b></p>
          <ul>
            <li>Theo phương trình tổng trực tiếp <code>P₂O₅ + 6OH⁻ ⟶ 2PO₄³⁻ + 3H₂O</code>, cứ <code>0.10 mol P₂O₅</code> tác dụng với <code>0.60 mol OH⁻</code> tách ra đúng <code>0.30 mol H₂O</code> bay hơi khi cô cạn: <code>m = m(P₂O₅) + m(NaOH) + m(KOH) − m(0.30 mol H₂O) = 14.20 + 0.40 × 40.0 + 0.30 × 56.0 − 0.30 × 18.0 = 14.20 + 16.00 + 16.80 − 5.40 = 41.60 g</code> (khớp tuyệt đối <code>100%</code>!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Khối lượng chất rắn khan <code>m</code> bằng <code>41.6 g</code> (<code>41.60 g</code>).</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Bảo toàn Khối lượng từ H₃PO₄ đã quy đổi — Phân biệt rõ 0.60 mol vs 0.30 mol H₂O):</b></p>
          <p>Nếu ta quy đổi ngay từ đầu <code>0.10 mol P₂O₅</code> (<code>14.20 g</code>) cộng <code>0.30 mol H₂O</code> (<code>5.40 g</code> của dung môi) thành <code>0.20 mol H₃PO₄</code> (<code>0.20 × 98.0 = 19.60 g</code>), thì bài toán trở về hỗn hợp <code>0.20 mol H₃PO₄ + 0.40 mol NaOH + 0.30 mol KOH</code>!</p>

          <p><b>Bước 2 (Trừ đúng lượng nước sinh ra từ 0.20 mol H₃PO₄ bị trung hòa hết 3 nấc):</b></p>
          <p>Vì <code>H₃PO₄</code> thiếu (<code>0.20 × 3 = 0.60 &lt; 0.70</code>), lượng nước sinh ra từ phản ứng <code>H₃PO₄ + 3OH⁻ ⟶ PO₄³⁻ + 3H₂O</code> phải tính theo <code>H₃PO₄</code> là <code>n(H₂O) = 3 × 0.20 = 0.60 mol</code>:</p>
          <div class="math-block">m = m(H₃PO₄<sub>quy đổi</sub>) + m(NaOH) + m(KOH) − m(H₂O) = 19.60 + 16.00 + 16.80 − 0.60 × 18.0 = 52.40 − 10.80 = 41.60 g</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Bài học xương máu về hệ quy chiếu Bảo toàn Khối lượng):</b></p>
          <p>So sánh hai hệ quy chiếu: <code>14.20 − 0.30 × 18 = 8.80</code> và <code>19.60 − 0.60 × 18 = 8.80</code> đều bằng nhau tuyệt đối, nhưng nếu thí sinh trộn râu ông nọ cắm cằm bà kia — lấy <code>m(P₂O₅) = 14.20 g</code> mà lại trừ <code>0.60 × 18 = 10.80 g</code> nước (của hệ quy chiếu <code>H₃PO₄</code>!) — sẽ ra ngay đáp số sai <code>36.20 g</code>! Đó là lý do Cách 1 (cộng khối lượng 4 ion <code>Na⁺, K⁺, PO₄³⁻, OH⁻</code>) là lá chắn an toàn nhất!</p>
        `,
        finalAnswerHtml: 'Khối lượng chất rắn khan thu được sau khi cô cạn hoàn toàn dung dịch là <code>41.6 g</code> (<code>41.60 g</code>).',
        answerCalcHtml: '<code>n(H₃PO₄) = 2 × n(P₂O₅) = 0.20 mol; ∑n(OH⁻) = 0.40 + 0.30 = 0.70 mol ⟹ T = 3.50 &gt; 3 (kiềm dư 0.10 mol) ⟹ m = 0.40(23) + 0.30(39) + 0.20(95) + 0.10(17) = 41.60 g</code>.',
        answerVerifyHtml: 'Kiểm chứng BTKL trực tiếp từ <code>P₂O₅ + 6OH⁻ ⟶ 2PO₄³⁻ + 3H₂O</code>: <code>m = 14.20 + 0.40(40) + 0.30(56) − 0.30(18) = 47.00 − 5.40 = 41.60 g</code> khớp 100%.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy "chết chóc" nhất của bài toán P₂O₅ + Hỗn hợp hai kiềm</div><ul><li><b>Bẫy 1 (Nhầm hệ quy chiếu nước: lấy m(P₂O₅) = 14.2 g nhưng lại trừ 0.60 mol H₂O!):</b> Đây là lỗi sai tinh vi nhất làm mất điểm của cả học sinh đội tuyển: khi viết từ <code>P₂O₅ + 6OH⁻ ⟶ 2PO₄³⁻ + 3H₂O</code> chỉ sinh ra <code>0.30 mol H₂O</code>; nếu trừ nhầm <code>0.60 × 18 = 10.8 g</code> sẽ ra đáp số sai <code>36.2 g</code>!</li><li><b>Bẫy 2 (Quên kiềm dư nằm lại trong chất rắn khan hoặc lấy n(H₂O) theo kiềm dư = 0.70 mol):</b> Lấy nhầm <code>n(H₂O) = ∑n(OH⁻) = 0.70 mol</code> (từ hệ quy chiếu <code>H₃PO₄</code>) dẫn tới <code>52.40 − 0.70 × 18 = 39.8 g</code>; hoặc quên cộng <code>0.10 mol OH⁻</code> dư dẫn tới thiếu khối lượng kiềm!</li><li><b>Bẫy 3 (Quên hệ số 2 khi chuyển từ P₂O₅ sang H₃PO₄):</b> Tưởng <code>0.10 mol P₂O₅</code> chỉ tạo <code>0.10 mol PO₄³⁻</code> và còn dư tới <code>0.40 mol OH⁻</code>, dẫn tới đáp số sai <code>37.3 g</code>!</li></ul>'
      },
      exam3: {
        title: 'Phản Ứng Trao Đổi Ion Kép Giữa Hai Muối Axit Ba(HCO₃)₂ Và NaHSO₄',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa ĐHSP, Chuyên Phan Bội Châu & Olympic Mendeleev Jr',
        twistSummary: 'Muối NaHSO₄ đóng vai trò nguồn H⁺ mạnh nên hai kênh ion thu gọn (Ba²⁺ + SO₄²⁻ ⟶ BaSO₄↓ và H⁺ + HCO₃⁻ ⟶ CO₂↑ + H₂O) có chất giới hạn hoàn toàn độc lập nhau!',
        answerUnit: 'g',
        answerTolerance: { value: 356.25, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập khối lượng dung dịch nước lọc sau phản ứng (g)...',
        acceptedAnswers: ['356.25', '356,25'],
        statementHtml: `
          <p>Trộn <code>200.0 g</code> dung dịch chứa <code>0.15 mol Ba(HCO₃)₂</code> với <code>200.0 g</code> dung dịch chứa <code>0.20 mol NaHSO₄</code> rồi khuấy nhẹ cho đến khi bọt khí <code>CO₂</code> thoát ra hết hoàn toàn khỏi dung dịch (bỏ qua lượng hơi nước bay theo khí; cho <code>Ba = 137, S = 32, C = 12, O = 16</code>). Đem lọc bỏ toàn bộ kết tủa trắng <code>BaSO₄↓</code>.</p>
          <p>Tính khối lượng phần dung dịch nước lọc thu được sau phản ứng (theo đơn vị <code>g</code>).</p>
        `,
        hints: [
          'Đừng cố ép bài toán vào một phương trình phân tử duy nhất vì tỉ lệ <code>0.20 ÷ 0.15 = 4/3</code> nằm lơ lửng giữa <code>1 : 1</code> và <code>2 : 1</code>! Hãy phân ly hoàn toàn hai muối thành các ion tự do (nhớ <code>NaHSO₄ ⟶ Na⁺ + H⁺ + SO₄²⁻</code>)!',
          'Xét độc lập 2 kênh tách pha rời khỏi dung dịch: kênh kết tủa <code>Ba²⁺ (0.15) + SO₄²⁻ (0.20) ⟶ BaSO₄↓</code> (tính theo chất thiếu <code>Ba²⁺</code>!) và kênh tạo khí <code>H⁺ (0.20) + HCO₃⁻ (0.30) ⟶ CO₂↑ + H₂O</code> (tính theo chất thiếu <code>H⁺</code>!).',
          'Áp dụng công thức khối lượng dung dịch sau lọc: <code>m<sub>dd sau</sub> = m<sub>dd 1</sub> + m<sub>dd 2</sub> − m(BaSO₄↓) − m(CO₂↑)</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Trong chương trình Hóa vô cơ nâng cao lớp 9, muối hiđrosunfat của kim loại kiềm <code>NaHSO₄</code> là "sói đội lốt cừu": mang danh là muối nhưng trong dung dịch nước loãng nó điện ly mạnh gần như hoàn toàn ra ion <code>H⁺</code> giống hệt một axit mạnh (<code>NaHSO₄ ⟶ Na⁺ + H⁺ + SO₄²⁻</code>)! Cái bẫy chết người làm học sinh viết phương trình phân tử bị sai ngay từ bước đầu là: nếu viết <code>Ba(HCO₃)₂ + NaHSO₄ ⟶ BaSO₄↓ + NaHCO₃ + CO₂↑ + H₂O</code> rồi dừng lại ở <code>0.15 mol</code> thì bỏ sót mất <code>0.05 mol NaHSO₄</code> còn dư tiếp tục tấn công chính <code>NaHCO₃</code> vừa sinh ra để đẩy thêm <code>0.05 mol CO₂↑</code> nữa; còn nếu viết phương trình tỉ lệ <code>1 : 2</code> (<code>Ba(HCO₃)₂ + 2NaHSO₄ ⟶ BaSO₄↓ + Na₂SO₄ + 2CO₂↑ + 2H₂O</code>) rồi chia đôi <code>0.20 ÷ 2 = 0.10 mol</code> thì lại tính thiếu mất <code>0.05 mol BaSO₄↓</code>! Khi chuyển sang <b>tư duy hai kênh ion thu gọn độc lập</b>, bài toán bỗng trở nên trong suốt như pha lê: <code>Ba²⁺</code> gặp <code>SO₄²⁻</code> (tỉ lệ <code>0.15</code> vs <code>0.20</code> ⇒ ra <code>0.15 mol BaSO₄↓</code>) hoàn toàn độc lập với <code>H⁺</code> gặp <code>HCO₃⁻</code> (tỉ lệ <code>0.20</code> vs <code>0.30</code> ⇒ ra <code>0.20 mol CO₂↑</code>)!</p>
          <ol>
            <li><b>Mở khóa 1 (Kiểm kê toàn bộ số mol ion trước khi va chạm):</b> Dung dịch 1 cấp <code>0.15 mol Ba²⁺</code> và <code>0.30 mol HCO₃⁻</code>; dung dịch 2 cấp <code>0.20 mol Na⁺</code>, <code>0.20 mol H⁺</code> và <code>0.20 mol SO₄²⁻</code>.</li>
            <li><b>Mở khóa 2 (Giải độc lập chất thiếu cho từng kênh kết tủa và thoát khí):</b> <code>n(BaSO₄↓) = min(0.15, 0.20) = 0.15 mol</code> (<code>34.95 g</code>); <code>n(CO₂↑) = min(0.20, 0.30) = 0.20 mol</code> (<code>8.80 g</code>).</li>
            <li><b>Mở khóa 3 (Bảo toàn khối lượng pha lỏng trừ cả kết tủa lẫn khí bay đi):</b> <code>m<sub>dd lọc</sub> = 200.0 + 200.0 − 34.95 − 8.80 = 356.25 g</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt khối lượng dung dịch đầu &amp; Phân ly hoàn toàn các muối thành ion):</b></p>
          <ul>
            <li>Tổng khối lượng hai dung dịch đem trộn vào nhau trước khi tách pha: <code>m<sub>trước</sub> = 200.0 + 200.0 = 400.0 g</code>.</li>
            <li>Phân ly hoàn toàn hai muối điện ly mạnh trong dung dịch nước (trong đó <code>HSO₄⁻</code> phân ly hoàn toàn cho <code>H⁺</code> trong môi trường có bazơ liên hợp <code>HCO₃⁻</code>):</li>
          </ul>
          <div class="math-block">Ba(HCO₃)₂ ` + H.rxn('') + ` Ba²⁺ (0.15 mol) + 2HCO₃⁻ (0.30 mol)</div>
          <div class="math-block">NaHSO₄ ` + H.rxn('') + ` Na⁺ (0.20 mol) + H⁺ (0.20 mol) + SO₄²⁻ (0.20 mol)</div>
          <p>✅ <b>Chốt Bước 1:</b> Tổng khối lượng ban đầu là <code>400.0 g</code> với 5 loại ion tự do sẵn sàng trao đổi theo hai kênh độc lập.</p>

          <p><b>Bước 2 (Xét độc lập hai phương trình ion thu gọn tìm khối lượng kết tủa và khí):</b></p>
          <ul>
            <li><b>Kênh 1 — Tạo kết tủa sunfat:</b> So sánh <code>n(Ba²⁺) = 0.15 mol &lt; n(SO₄²⁻) = 0.20 mol</code> ⇒ <code>Ba²⁺</code> phản ứng hết, <code>SO₄²⁻</code> còn dư <code>0.05 mol</code>:</li>
          </ul>
          <div class="math-block">Ba²⁺ + SO₄²⁻ ` + H.rxn('') + ` BaSO₄↓ (M = 233.0) &nbsp;⟹&nbsp; n(BaSO₄) = 0.15 mol &nbsp;;&nbsp; m(BaSO₄) = 0.15 × 233.0 = 34.95 g</div>
          <ul>
            <li><b>Kênh 2 — Tạo khí cacbon đioxit:</b> So sánh <code>n(H⁺) = 0.20 mol &lt; n(HCO₃⁻) = 0.30 mol</code> ⇒ <code>H⁺</code> phản ứng hết, <code>HCO₃⁻</code> còn dư <code>0.10 mol</code>:</li>
          </ul>
          <div class="math-block">H⁺ + HCO₃⁻ ` + H.rxn('') + ` CO₂↑ (M = 44.0) + H₂O &nbsp;⟹&nbsp; n(CO₂) = 0.20 mol &nbsp;;&nbsp; m(CO₂) = 0.20 × 44.0 = 8.80 g</div>
          <p>✅ <b>Chốt Bước 2:</b> Các cấu tử rời khỏi pha dung dịch gồm <code>34.95 g</code> kết tủa <code>BaSO₄↓</code> (bị giữ trên phễu lọc) và <code>8.80 g</code> khí <code>CO₂↑</code> (thoát ra không khí).</p>

          <p><b>Bước 3 (Áp dụng Định luật Bảo toàn Khối lượng cho pha dung dịch sau lọc):</b></p>
          <p>Khối lượng phần dung dịch nước lọc thu được bằng tổng khối lượng các dung dịch trộn vào trừ đi tổng khối lượng kết tủa và chất khí đã tách khỏi dung dịch:</p>
          <div class="math-block">m<sub>dd nước lọc</sub> = (200.0 + 200.0) − m(BaSO₄↓) − m(CO₂↑) = 400.0 − 34.95 − 8.80 = 356.25 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Khối lượng phần dung dịch nước lọc thu được sau phản ứng là <code>356.25 g</code>.</p>

          <p><b>Bước 4 (Kiểm chứng trung hòa điện của các chất tan còn lại trong nước lọc &amp; Kết luận):</b></p>
          <ul>
            <li>Các ion còn nằm lại trong <code>356.25 g</code> nước lọc gồm: <code>0.20 mol Na⁺</code>, <code>0.05 mol SO₄²⁻</code> dư và <code>0.10 mol HCO₃⁻</code> dư (tương ứng dung dịch hỗn hợp hai muối <code>0.05 mol Na₂SO₄ + 0.10 mol NaHCO₃</code>).</li>
            <li>Kiểm tra Bảo toàn Điện tích trong nước lọc: <code>0.20 × (+1) + 0.05 × (−2) + 0.10 × (−1) = +0.20 − 0.10 − 0.10 = 0</code> (trung hòa điện hoàn hảo <code>100%</code>!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Khối lượng phần dung dịch nước lọc thu được là <code>356.25 g</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Phân bậc Hai Phương trình Phân tử Nối tiếp theo tỉ lệ 1 : 1 rồi tiếp tục khử HCO₃⁻):</b></p>
          <p>Nếu trình bày theo phương trình phân tử truyền thống khi không được viết phương trình ion ở một số hội đồng chấm THCS: vì tỉ số <code>n(NaHSO₄) ÷ n(Ba(HCO₃)₂) = 0.20 ÷ 0.15 = 1.333 ∈ (1 ; 2)</code>, ta tách quá trình thành 2 phản ứng phân tử nối tiếp:</p>
          <div class="math-block">(1) &nbsp; Ba(HCO₃)₂ + NaHSO₄ ` + H.rxn('') + ` BaSO₄↓ + NaHCO₃ + CO₂↑ + H₂O &nbsp;&nbsp;(0.15 mol tính theo Ba(HCO₃)₂ hết)</div>
          <div class="math-block">(2) &nbsp; NaHCO₃ + NaHSO₄<sub>(dư 0.05)</sub> ` + H.rxn('') + ` Na₂SO₄ + CO₂↑ + H₂O &nbsp;&nbsp;(0.05 mol tính theo NaHSO₄ dư hết)</div>

          <p><b>Bước 2 (Cộng gộp kết tủa và khí từ cả hai giai đoạn phân tử):</b></p>
          <p>Từ <code>(1)</code> và <code>(2)</code> có tổng <code>n(BaSO₄↓) = 0.15 mol</code> (<code>34.95 g</code>) và tổng <code>n(CO₂↑) = 0.15 + 0.05 = 0.20 mol</code> (<code>8.80 g</code>) ⇒ <code>m<sub>dd lọc</sub> = 400.0 − 34.95 − 8.80 = 356.25 g</code>.</p>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng từng cách):</b></p>
          <p>Cách 1 (hai kênh ion thu gọn độc lập) giúp nhìn thấu bản chất ngay trong 10 giây không bao giờ sót phản ứng phụ <code>(2)</code>; còn Cách 2 (hai phương trình phân tử nối tiếp) là mẫu trình bày tự luận chuẩn mực giúp lấy trọn điểm tuyệt đối ở các kỳ thi HSG lớp 8–9 khi chưa cho phép dùng phương trình ion thu gọn!</p>
        `,
        finalAnswerHtml: 'Khối lượng phần dung dịch nước lọc thu được sau khi khí thoát hết và lọc bỏ kết tủa là <code>356.25 g</code>.',
        answerCalcHtml: '<code>n(BaSO₄↓) = min(0.15, 0.20) = 0.15 mol (34.95 g); n(CO₂↑) = min(0.20, 0.30) = 0.20 mol (8.80 g) ⟹ m<sub>dd lọc</sub> = 200.0 + 200.0 − 34.95 − 8.80 = 356.25 g</code>.',
        answerVerifyHtml: 'Kiểm chứng hai phương trình phân tử nối tiếp: <code>0.15 mol Ba(HCO₃)₂</code> tạo <code>0.15 mol BaSO₄ + 0.15 mol CO₂ + 0.15 mol NaHCO₃</code>; <code>0.05 mol NaHSO₄</code> dư tác dụng tiếp tạo thêm <code>0.05 mol CO₂</code> ⇒ tổng tách khỏi pha lỏng <code>34.95 + 8.80 = 43.75 g</code>, còn lại <code>356.25 g</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy tính khối lượng dung dịch sau phản ứng Muối Axit</div><ul><li><b>Bẫy 1 (Ép vào một phương trình phân tử duy nhất tỉ lệ 1 : 1 hoặc 1 : 2!):</b> Nếu viết tỉ lệ <code>1 : 1</code> rồi dừng lại sẽ tính thiếu mất <code>0.05 mol CO₂</code> (ra đáp số sai <code>358.45 g</code>); ngược lại nếu viết tỉ lệ <code>1 : 2</code> rồi tính theo <code>0.20 ÷ 2 = 0.10 mol</code> sẽ tính thiếu mất <code>0.05 mol BaSO₄</code> (ra đáp số sai <code>367.90 g</code>)!</li><li><b>Bẫy 2 (Quên trừ khối lượng khí CO₂↑ bay đi hoặc trừ nhầm cả khối lượng H₂O sinh ra!):</b> Quên trừ <code>8.80 g CO₂</code> ra <code>365.05 g</code>; hoặc ngây thơ trừ thêm cả <code>0.20 × 18 = 3.60 g H₂O</code> sinh ra (nước lỏng ở lại trong dung dịch chứ có bay mất đâu!) dẫn tới đáp số sai <code>352.65 g</code>!</li><li><b>Bẫy 3 (Quên nhân hệ số 2 của gốc HCO₃⁻ trong công thức Ba(HCO₃)₂):</b> Tưởng <code>0.15 mol Ba(HCO₃)₂</code> chỉ có <code>0.15 mol HCO₃⁻</code> nên lấy <code>n(CO₂) = 0.15 mol</code> thay vì <code>0.20 mol</code>!</li></ul>'
      },
      exam4: {
        title: 'Nhiệt Phân Cu(NO₃)₂ & Hấp Thụ Tỉ Lệ Vàng (4NO₂ + O₂) Vào Nước Tính pH',
        exam: 'IJSO Quốc Tế, Olympic Hóa Học Nga – Đông Âu & Tuyển Sinh Vào 10 Chuyên KHTN / Chuyên Sư Phạm',
        twistSummary: 'Nhiệt phân không hoàn toàn Cu(NO₃)₂ giải phóng hỗn hợp khí (4NO₂ : 1O₂) với độ giảm khối lượng Δm = 108 g/mol phản ứng; hấp thụ vừa khít 100% vào nước tái tạo HNO₃ tính pH = −log₁₀[H⁺]!',
        answerUnit: '',
        answerTolerance: { value: 2.0, relTol: 0.005, absTol: 0.02 },
        answerPlaceholder: 'Nhập giá trị pH của dung dịch HNO₃ thu được...',
        acceptedAnswers: ['2', '2.0', '2,0', '2.00'],
        statementHtml: `
          <p>Nung nóng <code>18.8 g</code> muối <code>Cu(NO₃)₂</code> khan (<code>Cu = 64, N = 14, O = 16 ⟹ M = 188.0 g/mol</code>) một thời gian thu được <code>16.1 g</code> chất rắn. Toàn bộ hỗn hợp khí thoát ra (gồm <code>NO₂</code> và <code>O₂</code>) được dẫn hấp thụ hoàn toàn vào nước cất ở nhiệt độ thường để thu được đúng <code>5.00 L</code> dung dịch axit <code>HNO₃</code> loãng (biết <code>HNO₃</code> phân ly hoàn toàn và <code>pH = −log₁₀[H⁺]</code>).</p>
          <p>Tính giá trị <code>pH</code> của dung dịch <code>HNO₃</code> thu được.</p>
        `,
        hints: [
          'Cảnh giác từ khóa <i>"nung một thời gian"</i>: muối <code>Cu(NO₃)₂</code> <b>chưa nhiệt phân hết</b>! Tuyệt đối không lấy <code>0.10 mol</code> ban đầu để tính khí, mà phải dùng <b>độ giảm khối lượng chất rắn</b> <code>Δm = 18.8 − 16.1 = 2.70 g</code> (= tổng khối lượng <code>NO₂ + O₂</code> bay ra)!',
          'Theo phương trình <code>2Cu(NO₃)₂ ⟶ 2CuO + 4NO₂↑ + O₂↑</code>, cứ <code>1 mol Cu(NO₃)₂ (188 g)</code> phản ứng tạo <code>1 mol CuO (80 g)</code> thì rắn giảm <code>108.0 g</code> kèm thoát ra <code>2 mol NO₂</code> và <code>0.5 mol O₂</code>!',
          'Hỗn hợp khí có đúng "tỉ lệ vàng" <code>n(NO₂) : n(O₂) = 4 : 1</code> nên phản ứng vừa khít <code>100%</code> với nước (<code>4NO₂ + O₂ + 2H₂O ⟶ 4HNO₃</code>) cho <code>n(HNO₃) = n(NO₂)</code>; chia cho <code>5.00 L</code> tìm <code>[H⁺]</code> rồi lấy <code>pH = −log₁₀[H⁺]</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Muối nitrat được phân chia thành <b>3 miền nhiệt phân</b> dựa trên vị trí kim loại trong dãy hoạt động điện hóa: <i>(1) Trước Mg (như K, Na):</i> tạo muối nitrit <code>MNO₂ + O₂↑</code>; <i>(2) Từ Mg đến Cu (như Mg, Zn, Fe, Pb, Cu):</i> tạo oxit kim loại <code>M<sub>x</sub>O<sub>y</sub> + NO₂↑ + O₂↑</code>; <i>(3) Sau Cu (như Ag, Hg):</i> tạo kim loại tự do <code>M + NO₂↑ + O₂↑</code>. Điều kỳ diệu nhất của các muối nitrat nhóm (2) mà kim loại không đổi số oxi hóa (như <code>Cu(NO₃)₂, Zn(NO₃)₂, Mg(NO₃)₂, Pb(NO₃)₂</code>) là: vì cation kim loại không tham gia nhường nhận electron, toàn bộ electron mà <code>N⁺⁵</code> nhận để hạ xuống <code>N⁺⁴ (NO₂)</code> đều do chính <code>O⁻²</code> nhường để biến thành <code>O₂⁰</code>, dẫn tới tỉ lệ số mol hai khí sinh ra <b>luôn khóa chặt ở Tỉ lệ Vàng <code>n(NO₂) : n(O₂) = 4 : 1</code></b>! Khi dẫn hỗn hợp <code>(4NO₂ + 1O₂)</code> đó vào nước, quá trình oxi hóa – khử đảo ngược lại hoàn toàn (<code>4NO₂ + O₂ + 2H₂O ⟶ 4HNO₃</code>), hấp thụ hết <code>100%</code> không thừa một bọt khí nào! Và khối lượng khí thoát ra trên mỗi mol <code>Cu(NO₃)₂</code> bị nhiệt phân chính là phân tử khối của "anhidrit nitric <code>N₂O₅</code>" (<code>M = 108.0 g/mol</code>)!</p>
          <ol>
            <li><b>Mở khóa 1 (Dùng độ giảm khối lượng chất rắn tìm số mol Cu(NO₃)₂ thực phản ứng):</b> Độ hụt pha rắn <code>Δm = 18.8 − 16.1 = 2.70 g</code>; chia cho độ hụt mol <code>188.0 − 80.0 = 108.0 g/mol</code> tìm được <code>n<sub>pư</sub>(Cu(NO₃)₂) = 0.0250 mol</code> (chỉ mới nhiệt phân <code>25%</code>!).</li>
            <li><b>Mở khóa 2 (Khớp tỉ lệ vàng 4 : 1 hấp thụ hoàn toàn vào nước):</b> Hỗn hợp khí gồm <code>0.0500 mol NO₂</code> và <code>0.0125 mol O₂</code> chuyển hóa <code>100%</code> thành <code>n(HNO₃) = 0.0500 mol</code>.</li>
            <li><b>Mở khóa 3 (Tính nồng độ [H⁺] trong 5.00 L dung dịch và lấy logarit âm ra pH):</b> <code>[H⁺] = 0.0500 ÷ 5.00 = 0.0100 M = 10⁻² M ⟹ pH = 2</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện nung không hoàn toàn &amp; Tính khối lượng hỗn hợp khí thoát ra):</b></p>
          <ul>
            <li>Khối lượng <code>Cu(NO₃)₂</code> ban đầu: <code>m<sub>đầu</sub> = 18.8 g</code> (ứng với <code>n₀ = 18.8 ÷ 188.0 = 0.100 mol</code>); khối lượng chất rắn thu được sau một thời gian nung: <code>m<sub>sau</sub> = 16.1 g</code>.</li>
            <li>Theo Định luật Bảo toàn Khối lượng, độ giảm khối lượng pha rắn chính là tổng khối lượng hỗn hợp khí <code>(NO₂ + O₂)</code> thoát ra:</li>
          </ul>
          <div class="math-block">m<sub>khí</sub> = Δm<sub>rắn</sub> = m<sub>đầu</sub> − m<sub>sau</sub> = 18.8 − 16.1 = 2.70 g</div>
          <p>✅ <b>Chốt Bước 1:</b> Đã có đúng <code>2.70 g</code> hỗn hợp khí <code>(NO₂ + O₂)</code> thoát ra khỏi ống nung để đi vào bình nước.</p>

          <p><b>Bước 2 (Viết phương trình nhiệt phân Cu(NO₃)₂ &amp; Tính số mol từng khí theo Tăng giảm khối lượng):</b></p>
          <p>Muối nitrat của đồng (nằm trong đoạn <code>Mg..Cu</code>) nhiệt phân tạo đồng(II) oxit <code>CuO</code> (<code>M = 80.0 g/mol</code>), khí nâu đỏ <code>NO₂</code> (<code>M = 46.0</code>) và khí <code>O₂</code> (<code>M = 32.0</code>):</p>
          <div class="math-block">2Cu(NO₃)₂<sub>(r)</sub> ` + H.rxn('t°') + ` 2CuO<sub>(r)</sub> + 4NO₂↑ + O₂↑</div>
          <p>Gọi <code>a</code> (<code>mol</code>) là số mol <code>Cu(NO₃)₂</code> thực tế đã bị nhiệt phân: cứ <code>1 mol Cu(NO₃)₂ (188.0 g)</code> chuyển thành <code>1 mol CuO (80.0 g)</code> thì khối lượng rắn giảm <code>188.0 − 80.0 = 108.0 g</code> (bằng đúng <code>2 × 46.0 + 0.5 × 32.0 = 108.0 g</code> khí):</p>
          <div class="math-block">a = ` + H.frac('Δm<sub>rắn</sub>', '108.0') + ` = ` + H.frac('2.70', '108.0') + ` = 0.0250 mol &nbsp;⟹&nbsp; n(NO₂) = 2a = 0.0500 mol &nbsp;;&nbsp; n(O₂) = 0.5a = 0.0125 mol</div>
          <p>✅ <b>Chốt Bước 2:</b> Hỗn hợp khí gồm <code>0.0500 mol NO₂</code> và <code>0.0125 mol O₂</code> (đúng tỉ lệ hợp thức vàng <code>4 : 1</code>!).</p>

          <p><b>Bước 3 (Viết phương trình hấp thụ vào nước, Tính nồng độ [H⁺] và giá trị pH):</b></p>
          <p>Khi dẫn hỗn hợp khí vào nước cất, do <code>n(NO₂) : n(O₂) = 0.0500 : 0.0125 = 4 : 1</code> vừa khít tỉ lệ phương trình, cả hai khí phản ứng hết hoàn toàn tạo axit nitric:</p>
          <div class="math-block">4NO₂ + O₂ + 2H₂O ` + H.rxn('') + ` 4HNO₃ &nbsp;⟹&nbsp; n(HNO₃) = n(NO₂) = 0.0500 mol</div>
          <p>Vì <code>HNO₃</code> là axit mạnh phân ly hoàn toàn <code>HNO₃ ⟶ H⁺ + NO₃⁻</code> trong <code>V = 5.00 L</code> dung dịch loãng:</p>
          <div class="math-block">[H⁺] = C<sub>M</sub>(HNO₃) = ` + H.frac('0.0500 mol', '5.00 L') + ` = 0.0100 M = 1.00 × 10⁻² M &nbsp;⟹&nbsp; pH = −log₁₀(10⁻²) = 2.00</div>
          <p>✅ <b>Chốt Bước 3:</b> Dung dịch <code>HNO₃</code> thu được có nồng độ <code>0.0100 M</code> và giá trị <code>pH = 2</code>.</p>

          <p><b>Bước 4 (Kiểm chứng thành phần 16.1 g chất rắn còn lại trong ống nung &amp; Kết luận):</b></p>
          <ul>
            <li>Chất rắn sau nung gồm <code>0.0250 mol CuO</code> (<code>0.0250 × 80.0 = 2.00 g</code>) và <code>0.100 − 0.0250 = 0.0750 mol Cu(NO₃)₂</code> chưa phân hủy (<code>0.0750 × 188.0 = 14.10 g</code>); tổng khối lượng <code>2.00 + 14.10 = 16.10 g</code> khớp tuyệt đối đề bài!</li>
          </ul>
          <p>✅ <b>Chốt Bước 4:</b> Giá trị <code>pH</code> của dung dịch <code>HNO₃</code> thu được bằng <code>2</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Tuyệt kỹ Quy đổi Anhidrit Nitric Ảo "N₂O₅" khép kín chu trình Electron):</b></p>
          <p>Nhìn tổng thể hai giai đoạn <code>Cu(NO₃)₂ ⟶ CuO + Khí</code> và <code>Khí + H₂O ⟶ HNO₃</code>: đồng giữ nguyên số oxi hóa <code>+2</code>, còn nitơ xuất phát từ <code>+5</code> trong <code>Cu(NO₃)₂</code> cuối cùng lại quay về đúng <code>+5</code> trong <code>HNO₃</code>! Nghĩa là hỗn hợp khí <code>(2NO₂ + 0.5O₂)</code> có thành phần nguyên tố tổng gộp giống hệt một phân tử anhidrit <b><code>"N₂O₅"</code></b> (<code>M = 2 × 14 + 5 × 16 = 108.0 g/mol</code>)!</p>

          <p><b>Bước 2 (Giải 1 dòng từ Δm = 2.70 g thẳng ra số mol HNO₃ và pH):</b></p>
          <div class="math-block">Cu(NO₃)₂ ` + H.rxn('t°') + ` CuO + "N₂O₅"↑ &nbsp;;&nbsp; "N₂O₅" + H₂O ` + H.rxn('') + ` 2HNO₃</div>
          <div class="math-block">n(HNO₃) = 2 × ` + H.frac('18.8 − 16.1', '108.0') + ` = 2 × 0.0250 = 0.0500 mol &nbsp;⟹&nbsp; [H⁺] = ` + H.frac('0.0500', '5.00') + ` = 10⁻² M &nbsp;⟹&nbsp; pH = 2</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Giới hạn áp dụng quy đổi "N₂O₅"):</b></p>
          <p>Tuyệt kỹ <code>"N₂O₅" (108 g/mol)</code> áp dụng đúng cho mọi muối nitrat mà cation kim loại tạo oxit <b>không đổi số oxi hóa</b> (<code>Mg, Zn, Cu, Pb, Al, Fe³⁺</code>)! Ngược lại, nếu nhiệt phân <code>Fe(NO₃)₂</code> (<code>Fe⁺²</code> tự tăng lên <code>Fe⁺³</code> trong <code>Fe₂O₃</code> nên thiếu <code>O₂</code>, dư <code>NO₂</code>!) hoặc <code>AgNO₃</code> (<code>Ag⁺</code> giảm về <code>Ag⁰</code> nên thừa <code>O₂</code>!), phải viết bảo toàn electron đầy đủ như Cách 1!</p>
        `,
        finalAnswerHtml: 'Dung dịch <code>HNO₃</code> thu được có nồng độ <code>0.0100 M</code>, ứng với giá trị <code>pH = 2</code>.',
        answerCalcHtml: '<code>Δm<sub>rắn</sub> = 18.8 − 16.1 = 2.70 g ⟹ n<sub>pư</sub>(Cu(NO₃)₂) = 2.70 ÷ 108.0 = 0.0250 mol ⟹ 0.0500 mol NO₂ + 0.0125 mol O₂ (+H₂O) ⟶ 0.0500 mol HNO₃ ⟹ [H⁺] = 0.0500 ÷ 5.00 = 10⁻² M ⟹ pH = 2</code>.',
        answerVerifyHtml: 'Kiểm chứng quy đổi anhidrit <code>N₂O₅ (M = 108.0)</code>: <code>n(N₂O₅) = 2.70 ÷ 108.0 = 0.0250 mol ⟹ n(HNO₃) = 0.0500 mol ⟹ [H⁺] = 0.0100 M ⟹ pH = −log₁₀(0.0100) = 2.00</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy nhiệt phân Muối Nitrat – Tính pH kinh điển trong đề IJSO &amp; Chuyên Hóa</div><ul><li><b>Bẫy 1 (Tưởng 18.8 g Cu(NO₃)₂ đã nhiệt phân hoàn toàn 100%):</b> Không để ý dữ kiện <code>16.1 g</code> chất rắn sau nung, lấy thẳng <code>n(NO₂) = 2 × 0.10 = 0.20 mol</code> dẫn tới <code>[H⁺] = 0.040 M</code> và đáp số sai <code>pH = 1.40</code>! (Nếu nung hoàn toàn <code>0.10 mol Cu(NO₃)₂</code> thì rắn chỉ còn <code>8.0 g CuO</code> chứ không thể nặng <code>16.1 g</code>!).</li><li><b>Bẫy 2 (Viết sai sản phẩm nhiệt phân Cu(NO₃)₂ thành Cu + NO₂ + O₂ giống AgNO₃!):</b> Quên ranh giới dãy nhiệt phân: đồng (<code>Cu</code>) vẫn tạo oxit <code>CuO</code>, chỉ các kim loại <b>đứng sau Cu</b> (<code>Ag, Hg...</code>) mới nhiệt phân ra kim loại tự do! Nếu viết nhầm ra <code>Cu (64)</code> sẽ chia cho <code>188 − 64 = 124</code> thay vì <code>108</code>!</li><li><b>Bẫy 3 (Nhầm lẫn phản ứng hấp thụ có O₂ với phản ứng chỉ có NO₂ + H₂O không có O₂):</b> Viết nhầm <code>3NO₂ + H₂O ⟶ 2HNO₃ + NO↑</code> (hoặc <code>2NO₂ + H₂O ⟶ HNO₃ + HNO₂</code>) làm mất một phần nitơ, trong khi thực tế ống nung đã cung cấp sẵn <code>O₂</code> đúng tỉ lệ vàng <code>4NO₂ + O₂ + 2H₂O ⟶ 4HNO₃</code>!</li></ul>'
      }
    }
  ]);

  /* ========================================================================
     BÁCH KHOA CÔNG THỨC & ĐỊNH LUẬT HÓA HỌC CẤP ĐỘ 2 — MỞ RỘNG (212, 213, 214)
     ======================================================================== */
  window.ENCYCLOPEDIA_LEVEL_2 = Object.assign(window.ENCYCLOPEDIA_LEVEL_2 || {}, {
    212: {
      name: 'Độ Rượu (Tác Dụng Natri), Dây Chuyền Lên Men Sinh Học, Tráng Bạc Cacbohiđrat & Cân Bằng Este Hóa Fischer',
      formulaHtml:
        '<div class="math-block">Đ<sub>r</sub> = ' + H.frac('V<sub>EtOH</sub>', 'V<sub>dd</sub>') + ' × 100° &nbsp;;&nbsp; n(H₂) = ' + H.frac('1', '2') + '[n(EtOH) + n(H₂O)] &nbsp;;&nbsp; K<sub>c</sub> = ' + H.frac('[RCOOR′][H₂O]', '[RCOOH][R′OH]') + '</div>',
      symbolsHtml:
        '<code>Đ<sub>r</sub></code> (<code>°</code>): độ rượu (số <code>mL</code> rượu etylic nguyên chất có trong <code>100 mL</code> dung dịch rượu); <code>D<sub>r</sub> ≈ 0.80 g/mL</code>, <code>D<sub>n</sub> = 1.00 g/mL</code>: khối lượng riêng rượu nguyên chất và nước; <code>H<sub>chuỗi</sub> = H₁ × H₂</code>: hiệu suất tổng của hai giai đoạn nối tiếp; <code>K<sub>c</sub></code>: hằng số cân bằng nồng độ phản ứng este hóa thuận nghịch (<code>K<sub>c</sub> ≈ 4.00</code> với axit axetic + ancol etylic).',
      operationHtml:
        'Dung dịch rượu có độ <code>Đ<sub>r</sub> &lt; 100°</code> là hệ hai cấu tử mang nhóm <code>−OH</code> linh động (<code>C₂H₅−OH</code> và <code>H−OH</code>), nên khi gặp kim loại kiềm <code>Na</code> dư cả hai cùng giải phóng khí <code>H₂</code>. Trong hóa sinh cacbohiđrat, tinh bột thủy phân tạo glucozơ để lên men kỵ khí sinh <code>2 C₂H₅OH + 2 CO₂</code> trên mỗi mắt xích <code>C₆H₁₀O₅ (162)</code>; còn saccarozơ thủy phân tạo hỗn hợp đồng mol glucozơ + fructozơ (cả hai đều tráng gương cho <code>2Ag</code> trong môi trường kiềm <code>NH₃</code> nhờ cân bằng đồng phân hóa <i>enđiol</i>). Riêng phản ứng este hóa Fischer có <code>Δn = 0</code> trong pha lỏng hữu cơ nên nước sinh ra là một cấu tử sản phẩm nằm trực tiếp trên tử số biểu thức <code>K<sub>c</sub></code>.',
      applicationsHtml:
        'Pha chế cồn sát khuẩn y tế tối ưu <code>69°–70°</code> (độ cồn thấm qua màng tế bào vi khuẩn hiệu quả hơn cả cồn tuyệt đối <code>99.5°</code> vốn làm đông tụ lớp vỏ protein bên ngoài quá nhanh!), sản xuất nhiên liệu xăng sinh học <code>E5 / E10</code> từ sắn lát khô, tráng ruột phích – gương soi bằng glucozơ thay cho anđehit fomic độc hại và tối ưu hóa tổng hợp este hương liệu theo nguyên lý Le Chatelier.',
      examFormulas: {
        1: '<b>Bài 1:</b> Cho dung dịch rượu <code>Đ<sub>r</sub>°</code> gặp <code>Na</code> dư: tách riêng <code>V<sub>r</sub></code> (nhân <code>D<sub>r</sub> = 0.80</code>) và <code>V<sub>n</sub></code> (nhân <code>D<sub>n</sub> = 1.00</code>), rồi lấy <code>n(H₂) = 0.5 × [n(EtOH) + n(H₂O)]</code>.',
        2: '<b>Bài 2:</b> Chuỗi lên men tinh bột: cứ <code>1 mol</code> mắt xích <code>C₆H₁₀O₅ (162 g)</code> sinh <code>2 mol C₂H₅OH</code> nhân tích hiệu suất <code>H₁ × H₂</code>; đổi sang thể tích phải chia cho <code>D = 0.80 kg/L</code>.',
        3: '<b>Bài 3:</b> Thủy phân không hoàn toàn saccarozơ rồi tráng bạc trong <code>NH₃</code>: saccarozơ dư cho <code>0 Ag</code>, còn mỗi mol saccarozơ đã thủy phân tạo <code>(1 Gluco + 1 Fructo) ⟶ 4 mol Ag↓</code>.',
        4: '<b>Bài 4:</b> Cân bằng este hóa <code>CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O</code>: giữ <code>[H₂O]</code> trên tử số <code>K<sub>c</sub> = x² ÷ [(a − x)(b − x)]</code> và tính <code>H%</code> theo chất có số mol ban đầu nhỏ hơn!'
      }
    },

    213: {
      name: 'Kỹ Thuật Dây Chuyền Rửa Khí – Làm Khô Khí Thực Nghiệm & Quy Trình Tách Tinh Khiết Hỗn Hợp Vô Cơ',
      formulaHtml:
        '<div class="math-block">Khí thô ' + H.rxn('(1) Rửa tạp chất khí') + ' Khí ẩm sạch ' + H.rxn('(2) Hút ẩm tương thích') + ' Khí khô tinh khiết &nbsp;;&nbsp; OH⁻ → Ba²⁺ → CO₃²⁻ → Lọc → H⁺</div>',
      symbolsHtml:
        'Bình rửa khí Drechsel: ống dẫn khí vào <b>cắm ngập sâu</b> trong dung dịch hấp thụ, ống dẫn khí ra <b>ngắn sát nút</b>; chất làm khô axit (<code>H₂SO₄</code> đặc, <code>P₂O₅</code>), chất làm khô kiềm (<code>CaO</code>, <code>KOH</code> rắn), chất làm khô trung tính (<code>CaCl₂</code> khan — trừ <code>NH₃</code>); <code>Δm<sub>bình</sub> = m<sub>hấp thụ</sub> − m<sub>bay ra</sub></code>.',
      operationHtml:
        'Mọi dây chuyền tinh chế khí trong phòng thí nghiệm đều tuân thủ hai nguyên lý bất biến: (1) <i>Không phản ứng với khí đích</i> (chất rửa và chất làm khô chỉ bắt giữ tạp chất mà trơ hoàn toàn với khí cần thu — ví dụ dùng <code>NaCl</code> bão hòa giữ <code>HCl</code> mà đẩy cân bằng thủy phân <code>Cl₂</code> sang trái; dùng <code>CaO</code> làm khô <code>NH₃</code> thay vì <code>H₂SO₄</code> đặc); và (2) <i>Làm khô luôn đặt sau bước rửa dung dịch nước</i>. Trong tách tinh khiết chất rắn và dung dịch muối vô cơ, thuốc thử kết tủa thêm vào ở bước sau phải đồng thời quét sạch cả ion tạp chất gốc lẫn lượng dư của thuốc thử ở bước trước (quy tắc bắt buộc nhỏ <code>BaCl₂</code> trước <code>Na₂CO₃</code> khi tinh chế <code>NaCl</code>!).',
      applicationsHtml:
        'Tinh chế nước muối biển công nghiệp cấp cho bể điện phân màng trao đổi ion sản xuất Xút – Clo – Nước Javen, công nghệ Bayer tách sạch <code>Al₂O₃</code> khỏi quặng bôxit đỏ lẫn <code>Fe₂O₃</code> và <code>SiO₂</code>, và lắp đặt hệ thống bẫy khí độc – làm khô khí chuẩn trong phòng thí nghiệm Hóa phân tích quốc tế.',
      examFormulas: {
        1: '<b>Bài 1:</b> Điều chế <code>Cl₂</code> từ <code>MnO₂ + HCl</code> đặc: <code>HCl</code> bay theo bị giữ sạch ở bình <code>NaCl</code> bão hòa, hơi nước bị giữ ở bình <code>H₂SO₄</code> đặc, nên chỉ riêng <code>Cl₂</code> đi vào bình <code>NaOH</code>!',
        2: '<b>Bài 2:</b> Làm khô <code>NH₃</code> ẩm: ống <code>CaO</code> chỉ giữ <code>H₂O</code> (<code>Δm<sub>A</sub> = m<sub>H₂O</sub></code>), còn bình <code>H₂SO₄</code> đặc giữ sạch cả <code>H₂O</code> lẫn <code>NH₃</code> (<code>Δm<sub>B</sub> − Δm<sub>A</sub> = m<sub>NH₃</sub></code>).',
        3: '<b>Bài 3:</b> Tách <code>(Fe₂O₃, Al₂O₃, SiO₂)</code>: <code>SiO₂</code> không tan trong <code>HCl</code>; <code>Fe(OH)₃</code> không tan trong <code>NaOH</code> dư; <code>NaAlO₂ + CO₂ dư + 2H₂O ⟶ Al(OH)₃↓ + NaHCO₃</code> (bảo toàn <code>1 Al₂O₃ ⟶ 2 Al(OH)₃</code>).',
        4: '<b>Bài 4:</b> Tinh chế <code>NaCl</code> lẫn <code>Mg²⁺, Ca²⁺, SO₄²⁻</code> bằng <code>NaOH dư → BaCl₂ dư → Na₂CO₃ dư</code>: phễu lọc thu đủ <b>4 kết tủa</b> gồm <code>Mg(OH)₂, BaSO₄, CaCO₃</code> và cả <b><code>BaCO₃</code></b> từ <code>Ba²⁺</code> dư!'
      }
    },

    214: {
      name: 'Thang Ba Mốc Tỉ Số T (H₃PO₄ / P₂O₅ + Kiềm), Kênh Ion Độc Lập Của Muối Axit & Ba Miền Nhiệt Phân Nitrat',
      formulaHtml:
        '<div class="math-block">T = ' + H.frac('n<sub>OH⁻</sub>', 'n<sub>H₃PO₄</sub>') + ' ∈ {1 ; 2 ; 3} &nbsp;;&nbsp; 2Cu(NO₃)₂ ' + H.rxn('t°') + ' 2CuO + 4NO₂↑ + O₂↑ &nbsp;;&nbsp; 4NO₂ + O₂ + 2H₂O ' + H.rxn('') + ' 4HNO₃</div>',
      symbolsHtml:
        '<code>T = ∑n(OH⁻) ÷ n(H₃PO₄)</code> (với <code>P₂O₅</code> nhớ quy đổi <code>n(H₃PO₄) = 2 × n(P₂O₅)</code>!): <code>T ≤ 1</code> tạo <code>H₂PO₄⁻</code>; <code>1 &lt; T &lt; 2</code> tạo <code>H₂PO₄⁻ + HPO₄²⁻</code>; <code>2 &lt; T &lt; 3</code> tạo <code>HPO₄²⁻ + PO₄³⁻</code>; <code>T ≥ 3</code> chỉ tạo <code>PO₄³⁻</code> (kèm kiềm dư nếu <code>T &gt; 3</code>); <code>pH = −log₁₀[H⁺]</code>.',
      operationHtml:
        'Ba hằng số phân ly của <code>H₃PO₄</code> cách nhau từng bậc <code>~10⁵</code> lần nên quá trình trung hòa diễn ra tuần tự từng nấc không nhảy cóc; mỗi mol <code>NaOH</code> trung hòa thay <code>1 mol H (1 g)</code> bằng <code>1 mol Na (23 g)</code> làm khối lượng muối tăng thêm <code>22.0 g</code>. Với muối axit của axit mạnh như <code>NaHSO₄</code>, ion <code>HSO₄⁻</code> phóng thích <code>H⁺</code> tự do nên phản ứng với <code>Ba(HCO₃)₂</code> tách thành 2 kênh ion thu gọn có chất giới hạn độc lập (<code>Ba²⁺ + SO₄²⁻</code> và <code>H⁺ + HCO₃⁻</code>). Trong nhiệt phân muối nitrat nhóm <code>Mg..Cu</code> không đổi hóa trị kim loại, hỗn hợp khí luôn thoát ra đúng tỉ lệ vàng <code>4NO₂ : 1O₂</code> (khối lượng mol gộp tương đương <code>"N₂O₅" = 108.0 g/mol</code>) và hấp thụ vừa khít <code>100%</code> vào nước tái tạo <code>HNO₃</code>.',
      applicationsHtml:
        'Pha chế hệ đệm sinh học photphat <code>H₂PO₄⁻ / HPO₄²⁻</code> ổn định <code>pH</code> máu và dung dịch nuôi cấy tế bào, sản xuất phân lân supephotphat và phân <code>DAP</code>, điều chế oxit kim loại tinh khiết độ phân tán cao từ nhiệt phân muối nitrat kèm tháp hấp thụ hồi lưu <code>NO₂ + O₂</code> thành <code>HNO₃</code> không phát thải khí độc.',
      examFormulas: {
        1: '<b>Bài 1:</b> Khi <code>1 ≤ T ≤ 3</code> trong phản ứng <code>H₃PO₄ + NaOH</code>: giải hệ hai muối liền kề hoặc tính nhanh <code>m<sub>muối</sub> = m(H₃PO₄) + 22.0 × n(NaOH)</code>.',
        2: '<b>Bài 2:</b> Hấp thụ <code>P₂O₅</code> vào hỗn hợp nhiều kiềm dư (<code>T &gt; 3</code>): nhớ <code>n(PO₄³⁻) = 2 × n(P₂O₅)</code> và cộng khối lượng các ion <code>(Na⁺ + K⁺ + PO₄³⁻ + OH⁻<sub>dư</sub>)</code> tránh nhầm số mol nước!',
        3: '<b>Bài 3:</b> Trộn <code>Ba(HCO₃)₂</code> với <code>NaHSO₄</code>: tách riêng <code>n(BaSO₄↓) = min(n<sub>Ba²⁺</sub>, n<sub>SO₄²⁻</sub>)</code> và <code>n(CO₂↑) = min(n<sub>H⁺</sub>, n<sub>HCO₃⁻</sub>)</code> rồi trừ cả hai khỏi tổng khối lượng dung dịch!',
        4: '<b>Bài 4:</b> Nung <code>Cu(NO₃)₂</code> một thời gian: <code>n<sub>pư</sub> = Δm<sub>rắn</sub> ÷ 108.0</code>; khí <code>(4NO₂ + O₂)</code> hấp thụ hết <code>100%</code> vào nước cho <code>n(HNO₃) = 2 × n<sub>pư</sub></code> và <code>pH = −log₁₀(n<sub>HNO₃</sub> ÷ V)</code>.'
      }
    }
  });

  /* ========================================================================
     SƯ PHẠM SÂU 6 TRỤC & MỞ RỘNG NGHIÊN CỨU CẤP ĐỘ 2 — MỞ RỘNG (212, 213, 214)
     ======================================================================== */
  window.DEEP_PEDAGOGY_LEVEL_2 = Object.assign(window.DEEP_PEDAGOGY_LEVEL_2 || {}, {
    212: {
      theoryConditionsHtml:
        'Công thức cộng thể tích <code>V<sub>dd</sub> = V<sub>rượu</sub> + V<sub>nước</sub></code> chỉ áp dụng gần đúng trong bài toán phổ thông khi đề ghi rõ <i>"bỏ qua độ co thể tích khi pha trộn"</i> (trong thực tế pha <code>50 mL</code> rượu tuyệt đối với <code>50 mL</code> nước chỉ thu được khoảng <code>96.3 mL</code> dung dịch do hình thành mạng liên kết hiđro đan xen giữa rượu và nước!). Đối với cân bằng este hóa Fischer, hằng số <code>K<sub>c</sub> = 4.00</code> chỉ áp dụng cho hệ lỏng đồng thể có xúc tác axit và nhớ giữ nồng độ <code>[H₂O]</code> trên tử số!',
      applicationsBoostHtml:
        '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Trong công nghiệp chưng cất bio-ethanol hiện đại, hỗn hợp rượu – nước tạo thành <b>hỗn hợp đẳng phí (azeotrope)</b> ở <code>95.6%</code> khối lượng (khoảng <code>96°</code>, sôi ở <code>78.15 °C</code> thấp hơn cả rượu nguyên chất <code>78.37 °C</code>) nên không thể chưng cất thường lên <code>100°</code> mà phải dùng màng rây phân tử zeolit <code>3Å</code> (kích thước lỗ xốp <code>0.3 nm</code> chỉ cho phân tử <code>H₂O</code> nhỏ chui lọt giữ lại, còn phân tử <code>C₂H₅OH</code> lớn hơn đi qua thu được cồn nhiên liệu khan <code>99.9°</code>)!',
      problems: {
        1: {
          howToThinkHtml:
            'Bất cứ khi nào gặp cụm từ <i>"dung dịch rượu etylic X° tác dụng với Na"</i>, phản xạ đầu tiên của học sinh Chuyên Hóa là viết ngay hai dòng song song <code>V<sub>rượu</sub></code> và <code>V<sub>nước</sub></code>, nhân đúng khối lượng riêng riêng biệt của từng chất lỏng rồi quy về tổng nhóm <code>−OH</code> linh động!',
          theoryApplyHtml:
            '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn hiđro linh động:</b> Từ <code>50.0 mL</code> rượu <code>46°</code> (bỏ qua độ co thể tích), tách được <code>23.0 mL C₂H₅OH</code> (<code>m = 18.4 g ⟹ 0.40 mol</code>) và <code>27.0 mL H₂O</code> (<code>m = 27.0 g ⟹ 1.50 mol</code>); vì kim loại <code>Na</code> lấy dư nên cả hai hợp chất <code>R−OH</code> đều nhường toàn bộ hiđro nhóm <code>−OH</code> sinh tổng cộng <code>n(H₂) = 0.5 × (0.40 + 1.50) = 0.95 mol</code>. <b>Kiểm tra biên:</b> Phần khí do nước sinh ra (<code>0.75 mol</code>) lớn gấp <code>3.75</code> lần phần khí do rượu sinh ra (<code>0.20 mol</code>), giúp cảnh giác ngay nếu lỡ quên nước!',
          extensionHtml:
            '<b>Bài toán mở rộng từ Bài 1:</b> Vẫn dùng <code>50.0 mL</code> dung dịch rượu etylic <code>46°</code> ở Bài 1 (chứa <code>0.40 mol C₂H₅OH</code> và <code>1.50 mol H₂O</code>), nhưng lần này chỉ cho tác dụng với đúng <code>36.8 g</code> kim loại <code>Na</code> (<code>Na = 23.0</code>, tức <code>Na</code> thiếu!), sau khi phản ứng xong đem cô cạn dung dịch trong chân không đến khối lượng không đổi thì thu được bao nhiêu gam chất rắn khan? (Gợi ý: chú ý phản ứng thủy phân hoàn toàn <code>C₂H₅ONa + H₂O ⟶ C₂H₅OH↑ + NaOH</code>!).',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Số mol Na phản ứng (chất thiếu):</b> <code>n(Na) = 36.8 ÷ 23.0 = 1.60 mol &lt; ∑n(−OH) = 1.90 mol</code>, nên <code>Na</code> phản ứng hết tạo <code>0.80 mol H₂↑</code>.</li><li><b>Quy tắc ưu tiên độ mạnh axit H₂O &gt; C₂H₅OH:</b> Vì nước có tính axit mạnh hơn rượu etylic (nếu <code>C₂H₅ONa</code> gặp nước còn dư sẽ bị thủy phân ngay theo <code>C₂H₅ONa + H₂O ⟶ NaOH + C₂H₅OH</code>), toàn bộ <code>1.50 mol H₂O</code> ưu tiên chuyển hết thành <code>1.50 mol NaOH</code> (<code>M = 40.0</code>); phần <code>Na</code> còn lại <code>1.60 − 1.50 = 0.10 mol</code> tạo <code>0.10 mol C₂H₅ONa</code> (<code>M = 68.0</code>), còn <code>0.30 mol C₂H₅OH</code> dư bay hơi hết khi cô cạn!</li></ul><div class="math-block">m<sub>rắn khan</sub> = 1.50 × 40.0 + 0.10 × 68.0 = 60.0 + 6.8 = <b>66.8 g</b></div><p><b>Kiểm chứng hóa học:</b> Nếu <code>n(Na) ≤ 1.50 mol</code> thì chất rắn cô cạn chỉ có duy nhất <code>NaOH</code> chứ không có một giọt <code>C₂H₅ONa</code> nào; chỉ khi <code>n(Na) &gt; n(H₂O)</code> mới bắt đầu tồn tại muối ancolat khan!</p>'
        },
        2: {
          howToThinkHtml:
            'Với bài toán dây chuyền sản xuất nhiều công đoạn có gắn độ tinh khiết quặng/nông sản ở đầu và khối lượng riêng – độ rượu ở cuối, hãy khóa chặt sơ đồ bảo toàn mắt xích cacbon <code>1 C₆H₁₀O₅ (162) ⟶ 2 C₂H₅OH (2 × 46)</code> và kiểm tra chiều mũi tên (bài toán thuận nhân hiệu suất, bài toán ngược chia hiệu suất)!',
          theoryApplyHtml:
            '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn mắt xích polime:</b> Lọc tạp chất từ <code>16.2 kg</code> sắn khô (<code>80.0%</code> tinh bột) được <code>12.96 kg</code> tinh bột ứng với <code>80.0 mol</code> mắt xích <code>C₆H₁₀O₅</code>; nhân hệ số hợp thức <code>2</code> và tích hai hiệu suất nối tiếp <code>0.75 × 0.80 = 0.60</code> thu được <code>96.0 mol C₂H₅OH</code> (<code>4.416 kg</code>); chia khối lượng riêng <code>0.80 kg/L</code> được <code>5.52 L</code> rượu nguyên chất và chia <code>0.69</code> ra đúng <code>8.00 L</code> cồn <code>69°</code>. <b>Kiểm tra biên:</b> Thể tích cồn <code>8.00 L &gt; 5.52 L</code> rượu nguyên chất hợp lý tuyệt đối.',
          extensionHtml:
            '<b>Bài toán mở rộng từ Bài 2:</b> Nếu trích lấy đúng <code>1.00 L</code> cồn <code>69°</code> vừa sản xuất được ở Bài 2 đem pha loãng với nước rồi thực hiện lên men giấm hiếu khí (<code>C₂H₅OH + O₂ ⟶ CH₃COOH + H₂O</code>, hiệu suất lên men giấm đạt <code>H₃ = 75.0%</code>) để sản xuất dung dịch giấm ăn có nồng độ axit axetic đúng bằng <code>4.50%</code> về khối lượng, hãy tính khối lượng dung dịch giấm ăn <code>4.50%</code> thu được (theo đơn vị <code>kg</code>)!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Số mol rượu etylic trong 1.00 L (1000 mL) cồn 69°:</b> Thể tích <code>C₂H₅OH</code> nguyên chất là <code>1000 × 0.69 = 690 mL</code>, khối lượng <code>m = 690 × 0.80 = 552.0 g</code>, ứng với <code>n(C₂H₅OH) = 552.0 ÷ 46.0 = 12.0 mol</code>.</li><li><b>Lượng axit axetic sinh ra và khối lượng giấm thương phẩm 4.50%:</b> Với hiệu suất <code>H₃ = 75.0%</code>, số mol <code>CH₃COOH</code> (<code>M = 60.0 g/mol</code>) tạo thành là <code>12.0 × 0.75 = 9.00 mol</code>, nặng <code>9.00 × 60.0 = 540.0 g</code>.</li></ul><div class="math-block">m<sub>dd giấm 4.50%</sub> = ' + H.frac('540.0 g', '4.50%') + ' × 100% = 12 000 g = <b>12.0 kg</b></div><p><b>Kiểm chứng hóa học:</b> Nồng độ giấm ăn tiêu chuẩn an toàn thực phẩm luôn nằm trong khoảng <code>2% – 5% CH₃COOH</code> (quá đặc trên <code>10–12%</code> chính vi khuẩn giấm <i>Acetobacter</i> cũng bị ức chế ngừng hoạt động!).</p>'
        },
        3: {
          howToThinkHtml:
            'Khi gặp bài toán thủy phân đisaccarit không hoàn toàn rồi đem toàn bộ dung dịch đi tráng gương <code>AgNO₃/NH₃</code>, câu hỏi quyết định sống còn phải tự hỏi trước khi đặt bút là: <i>"Đisaccarit ban đầu là Saccarozơ (dư KHÔNG tráng bạc) hay Mantozơ (dư VẪN tráng bạc 2Ag)?"</i>, và đừng bao giờ quên Fructozơ trong môi trường <code>NH₃</code> cũng cho <code>2Ag</code> như Glucozơ!',
          theoryApplyHtml:
            '<b>Điều kiện &amp; Chuyên biệt hóa cân bằng đồng phân hóa kiềm Lobry de Bruyn:</b> Từ <code>0.100 mol</code> saccarozơ thủy phân với <code>H = 75.0%</code>, phần dư <code>0.025 mol</code> saccarozơ bị khóa chặt liên kết <code>α-1,2-glicozit</code> không mở vòng nên cho <code>0 Ag</code>, còn <code>0.075 mol</code> đã thủy phân sinh <code>0.075 mol</code> glucozơ + <code>0.075 mol</code> fructozơ; sau khi trung hòa axit, trong môi trường kiềm nhẹ <code>NH₃</code> fructozơ chuyển hóa thuận nghịch thành glucozơ nên tổng lượng bạc thu được là <code>4 × 0.075 = 0.300 mol</code> (<code>32.4 g Ag</code>). <b>Kiểm tra biên:</b> Khối lượng bạc nằm đúng tại điểm <code>75%</code> của giá trị cực đại <code>43.2 g</code>.',
          extensionHtml:
            '<b>Bài toán mở rộng từ Bài 3:</b> Đối chứng trực diện với Bài 3: Nếu thay <code>34.2 g</code> đường <b>saccarozơ</b> bằng <code>34.2 g</code> đường mạch nha <b>mantozơ</b> (<code>C₁₂H₂₂O₁₁</code>, <code>M = 342.0 g/mol</code>) cũng đem thủy phân trong axit loãng với hiệu suất <code>H = 75.0%</code>, trung hòa axit rồi cho toàn bộ dung dịch tác dụng với lượng dư <code>AgNO₃/NH₃</code> đun nóng nhẹ, thì khối lượng bạc <code>Ag</code> kết tủa thu được bằng bao nhiêu gam?',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Phân tích cấu tạo Mantozơ (khác biệt cốt lõi với Saccarozơ):</b> Phân tử mantozơ liên kết kiểu <code>α-1,4-glicozit</code> nên vòng glucozơ thứ hai vẫn còn nhóm <code>−OH</code> hemiaxetal tự do mở vòng tạo nhóm <code>−CHO</code> tráng bạc theo tỉ lệ <code>1 Mantozơ dư ⟶ 2 Ag↓</code>!</li><li><b>Cộng bạc từ glucozơ sinh ra và từ mantozơ còn dư:</b> Với <code>n₀ = 0.100 mol</code> và <code>H = 75.0%</code>, có <code>0.075 mol</code> mantozơ thủy phân tạo <code>2 × 0.075 = 0.150 mol</code> glucozơ (sinh <code>0.300 mol Ag</code>) và <code>0.025 mol</code> mantozơ còn dư (sinh thêm <code>2 × 0.025 = 0.050 mol Ag</code>).</li></ul><div class="math-block">n(Ag) = 0.300 + 0.050 = 0.350 mol &nbsp;⟹&nbsp; m(Ag) = 0.350 × 108.0 = <b>37.8 g</b></div><p><b>Kiểm chứng hóa học:</b> Nhờ chênh lệch <code>37.8 − 32.4 = 5.4 g Ag</code> của phần đisaccarit dư, phép đo lượng bạc kết tủa giúp phân biệt định lượng rõ ràng saccarozơ và mantozơ ở mọi hiệu suất <code>H &lt; 100%</code>!</p>'
        },
        4: {
          howToThinkHtml:
            'Trong bài toán hằng số cân bằng <code>K<sub>c</sub></code> của phản ứng este hóa đồng thể lỏng (<code>Δn = 0</code>), hãy lập ngay bảng 3 dòng <i>Ban đầu – Phản ứng – Cân bằng</i> theo số mol <code>x</code>, giữ đủ cả 4 cấu tử (kể cả <code>H₂O</code> sản phẩm!) trong biểu thức <code>K<sub>c</sub></code>, chặn điều kiện <code>0 &lt; x &lt; min(a, b)</code> để loại nghiệm ngoại lai và chia cho đúng số mol chất thiếu khi tính <code>H%</code>!',
          theoryApplyHtml:
            '<b>Điều kiện &amp; Chuyên biệt hóa định luật tác dụng khối lượng Guldberg–Waage:</b> Với <code>1.00 mol CH₃COOH</code> và <code>1.60 mol C₂H₅OH</code> khan ban đầu, thể tích <code>V</code> tự triệt tiêu khỏi <code>K<sub>c</sub> = x² ÷ [(1.00 − x)(1.60 − x)] = 4.00</code>; biến đổi thành <code>15x² − 52x + 32 = (5x − 4)(3x − 8) = 0</code> chọn nghiệm vật lý duy nhất <code>x = 0.80 mol &lt; 1.00</code>, cho hiệu suất tính theo chất thiếu <code>CH₃COOH</code> bằng <code>(0.80 ÷ 1.00) × 100% = 80.0%</code>. <b>Kiểm tra biên Le Chatelier:</b> Hiệu suất <code>80.0% &gt; 66.67%</code> (của tỉ lệ <code>1 : 1</code>) chứng minh sự dịch chuyển cân bằng thuận khi dùng dư ancol.',
          extensionHtml:
            '<b>Bài toán mở rộng từ Bài 4:</b> Vẫn thực hiện phản ứng este hóa ở cùng nhiệt độ có hằng số cân bằng <code>K<sub>c</sub> = 4.00</code> với <code>1.00 mol</code> axit axetic <code>CH₃COOH</code> ban đầu như Bài 4: nếu kỹ sư muốn đẩy hiệu suất chuyển hóa của axit axetic lên tới <b><code>90.0%</code></b> tại trạng thái cân bằng, thì cần phải nạp vào bình ban đầu chính xác bao nhiêu mol ancol etylic <code>C₂H₅OH</code> khan?',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Xác định số mol các cấu tử tại trạng thái cân bằng khi H = 90.0%:</b> Với <code>n₀(CH₃COOH) = 1.00 mol</code> và hiệu suất <code>90.0%</code>, lượng este và nước sinh ra tại cân bằng là <code>x = 0.90 mol</code>, còn lượng axit còn lại là <code>1.00 − 0.90 = 0.10 mol</code>.</li><li><b>Giải phương trình Kc tìm lượng ancol ban đầu b:</b> Gọi <code>b</code> (<code>b &gt; 0.90 mol</code>) là số mol <code>C₂H₅OH</code> cần dùng ban đầu, tại cân bằng còn <code>(b − 0.90) mol</code> ancol. Thay vào <code>K<sub>c</sub> = 4.00</code>:</li></ul><div class="math-block">K<sub>c</sub> = ' + H.frac('0.90²', '0.10 × (b − 0.90)') + ' = 4.00 &nbsp;⟹&nbsp; b − 0.90 = ' + H.frac('0.81', '0.40') + ' = 2.025 &nbsp;⟹&nbsp; b = <b>2.925 mol</b></div><p><b>Kiểm chứng hóa học:</b> Muốn tăng thêm <code>10%</code> hiệu suất cuối từ <code>80%</code> lên <code>90%</code>, lượng ancol phải tăng từ <code>1.60 mol</code> lên gần gấp đôi (<code>2.925 mol</code>) — minh họa sống động quy luật chi phí cận biên tăng dần của cân bằng thuận nghịch!</p>'
        }
      }
    },

    213: {
      theoryConditionsHtml:
        'Khi thiết kế dây chuyền điều chế và làm sạch khí, phải kiểm tra đồng thời cả <b>tương thích axit – bazơ</b> lẫn <b>tương thích oxi hóa – khử</b>: tuyệt đối không dùng <code>H₂SO₄</code> đặc để làm khô khí bazơ (<code>NH₃</code>) hay các khí có tính khử mạnh (<code>H₂S, HI, HBr</code>); không dùng <code>CaO / NaOH</code> rắn làm khô khí axit (<code>CO₂, SO₂, HCl, Cl₂, H₂S, NO₂</code>); và trong tinh chế dung dịch muối, chỉ được thêm axit trung hòa (<code>HCl</code>) <b>SAU KHI đã lọc bỏ hoàn toàn</b> các kết tủa hiđroxit và cacbonat!',
      applicationsBoostHtml:
        '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Trong nhà máy điện phân Xút – Clo công nghệ màng trao đổi ion perfluorosulfonic (Nafion) hiện đại nhất thế giới, dung dịch nước muối <code>NaCl</code> sau bước kết tủa hóa học (<code>NaOH → BaCl₂ → Na₂CO₃</code>) như ở Bài 4 còn được dẫn qua cột nhựa chelat trao đổi ion chọn lọc để hạ nồng độ <code>Ca²⁺ + Mg²⁺</code> xuống dưới ngưỡng siêu sạch <code>20 ppb</code> (<code>20</code> phần tỷ!), giúp tấm màng Nafion vận hành bền bỉ suốt nhiều năm không bị đóng cặn!',
      problems: {
        1: {
          howToThinkHtml:
            'Gặp sơ đồ thực nghiệm nhiều bình nối tiếp, đừng bao giờ vội vàng cộng gộp các chất ở đầu dây chuyền với thuốc thử ở cuối dây chuyền: hãy vẽ véc-tơ thành phần hỗn hợp khí đi qua từng cổ bình <code>(Bình cầu → Bình 1 → Bình 2 → Bình 3)</code> và gạch bỏ ngay cấu tử nào bị giữ lại tại mỗi trạm!',
          theoryApplyHtml:
            '<b>Điều kiện &amp; Chuyên biệt hóa hiệu ứng ion chung &amp; Hấp thụ chọn lọc:</b> Từ <code>0.250 mol MnO₂</code> đun với <code>HCl</code> đặc dư (<code>H = 80.0%</code>) sinh ra <code>0.200 mol Cl₂</code> cuốn theo <code>0.040 mol HCl</code> và <code>0.080 mol H₂O</code>; bình (1) <code>NaCl</code> bão hòa giữ sạch <code>0.040 mol HCl</code> mà ức chế sự hòa tan của <code>Cl₂</code>, bình (2) <code>H₂SO₄</code> đặc giữ sạch hơi ẩm, nên chỉ có đúng <code>0.200 mol Cl₂</code> khô đi vào bình (3) phản ứng với <code>2 × 0.200 = 0.40 mol NaOH</code> loãng nguội tạo nước Javen. <b>Kiểm tra biên:</b> Khẳng định <code>0.040 mol HCl</code> không sang được bình (3) tránh bẫy <code>0.44 mol</code>.',
          extensionHtml:
            '<b>Bài toán mở rộng từ Bài 1:</b> Giữ nguyên dây chuyền điều chế và làm khô cho ra <code>0.200 mol</code> khí <code>Cl₂</code> khô tinh khiết thoát ra khỏi bình (2) như ở Bài 1, nhưng nếu thay bình (3) bằng bình đựng dung dịch chứa <code>0.500 mol KOH</code> đặc đun nóng ở <code>90 °C</code> (phản ứng tạo muối kali clorat <code>3Cl₂ + 6KOH ⟶ 5KCl + KClO₃ + 3H₂O</code>) rồi cô cạn hoàn toàn dung dịch sau phản ứng thì thu được bao nhiêu gam chất rắn khan (<code>K = 39, Cl = 35.5, O = 16, H = 1</code>)?',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Định luật bất biến tỉ lệ kiềm – clo theo nhiệt độ:</b> Theo phương trình đun nóng ở <code>90 °C</code>: <code>3Cl₂ + 6KOH ⟶ 5KCl + KClO₃ + 3H₂O</code>, tỉ lệ phản ứng vẫn là <code>n(KOH<sub>pư</sub>) = 2 × n(Cl₂) = 0.400 mol &lt; 0.500 mol</code> (kiềm dư <code>0.100 mol</code>) và số mol nước sinh ra vẫn đúng bằng <code>n(H₂O) = n(Cl₂) = 0.200 mol</code>!</li><li><b>Bảo toàn Khối lượng tìm chất rắn khan (gồm KCl, KClO₃ và KOH dư):</b> Khỏi cần chia số mol phân số <code>5/3</code> và <code>1/3</code> của hai muối, áp dụng ngay BTKL:</li></ul><div class="math-block">m<sub>rắn khan</sub> = m(Cl₂) + m(KOH<sub>ban đầu</sub>) − m(H₂O<sub>sinh ra</sub>) = 0.200(71.0) + 0.500(56.0) − 0.200(18.0) = <b>38.60 g</b></div><p><b>Kiểm chứng hóa học:</b> Cộng trực tiếp từng chất rắn: <code>(1/3) mol KCl (24.833 g) + (1/15) mol KClO₃ (8.167 g) + 0.100 mol KOH dư (5.600 g) = 33.000 + 5.600 = 38.60 g</code> khớp tuyệt đối!</p>'
        },
        2: {
          howToThinkHtml:
            'Khi đề bài hỏi độ tăng khối lượng <code>Δm</code> của một ống hoặc bình làm khô khí, luôn sử dụng phương trình cân bằng dòng tổng quát <code>Δm<sub>bình</sub> = ∑m<sub>khí bị giữ lại</sub> − ∑m<sub>khí mới thoát ra</sub></code> và kiểm tra ngay xem chất khí cần làm khô có xảy ra phản ứng axit–bazơ hoặc oxi hóa–khử với chất hút ẩm không!',
          theoryApplyHtml:
            '<b>Điều kiện &amp; Chuyên biệt hóa tương thích axit – bazơ chất làm khô:</b> Mẫu khí <code>(0.30 mol NH₃ + 0.10 mol H₂O)</code> đi qua vôi sống <code>CaO</code> (oxit bazơ) chỉ bị giữ lại <code>1.80 g H₂O</code> (<code>Δm<sub>A</sub> = 1.80 g</code>, thu được <code>NH₃</code> khô); trong khi dẫn nhầm qua <code>H₂SO₄</code> đặc dư thì cả nước lẫn <code>5.10 g NH₃</code> đều bị giữ sạch (<code>Δm<sub>B</sub> = 6.90 g</code>), cho hiệu số <code>Δm<sub>B</sub> − Δm<sub>A</sub> = 5.10 g</code>. <b>Kiểm tra biên:</b> Hiệu số độc lập với lượng hơi nước vì hai bình đều giữ <code>100% H₂O</code>.',
          extensionHtml:
            '<b>Bài toán mở rộng từ Bài 2:</b> Một nghịch lý thực nghiệm cực thú vị: Nếu dẫn một mẫu khí hiđro sunfua ẩm gồm <code>0.15 mol H₂S</code> (<code>M = 34.0 g/mol</code>) và <code>0.10 mol</code> hơi <code>H₂O</code> (<code>M = 18.0 g/mol</code>) sục chậm qua bình đựng lượng dư <code>H₂SO₄</code> đặc ở nhiệt độ thường, xảy ra phản ứng oxi hóa – khử hoàn toàn <code>H₂S + H₂SO₄(đặc) ⟶ S↓ + SO₂↑ + 2H₂O</code> (toàn bộ khí <code>SO₂</code> thoát hết ra khỏi bình <code>H₂SO₄</code> đặc). Hãy tính khối lượng kết tủa lưu huỳnh vàng <code>S</code> sinh ra và hỏi khối lượng bình <code>H₂SO₄</code> đặc <b>tăng hay giảm</b> bao nhiêu gam?',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Khối lượng kết tủa lưu huỳnh vàng:</b> Theo phương trình <code>H₂S + H₂SO₄(đặc) ⟶ S↓ + SO₂↑ + 2H₂O</code>, từ <code>0.15 mol H₂S</code> sinh ra <code>0.15 mol S↓</code> (<code>m<sub>S</sub> = 0.15 × 32.0 = 4.80 g</code>) và thoát ra <code>0.15 mol SO₂↑</code> (<code>M = 64.0 g/mol</code>).</li><li><b>Biến thiên khối lượng bình H₂SO₄ đặc (hiện tượng bình hút ẩm bị giảm khối lượng!):</b> Lượng đi vào bình là <code>m<sub>vào</sub> = 0.15(34.0) + 0.10(18.0) = 5.10 + 1.80 = 6.90 g</code>, nhưng lượng khí <code>SO₂</code> bay khỏi bình lên tới <code>m<sub>ra</sub> = 0.15 × 64.0 = 9.60 g</code>!</li></ul><div class="math-block">m(S↓) = <b>4.80 g</b> &nbsp;;&nbsp; Δm<sub>bình</sub> = m<sub>vào</sub> − m<sub>ra</sub> = 6.90 − 9.60 = <b>−2.70 g (bình giảm 2.70 g!)</b></div><p><b>Kiểm chứng hóa học:</b> Chính phản ứng tạo đục vàng <code>S↓</code> kèm thoát khí hắc <code>SO₂</code> này chứng minh tuyệt đối không bao giờ được dùng <code>H₂SO₄</code> đặc để làm khô khí có tính khử <code>H₂S</code> (phải dùng <code>P₂O₅</code> hoặc <code>CaCl₂</code> khan)!</p>'
        },
        3: {
          howToThinkHtml:
            'Trong các bài toán sơ đồ phân tách hỗn hợp rắn nhiều oxit kim loại và phi kim (như <code>Fe₂O₃ – Al₂O₃ – SiO₂</code>), đừng viết dàn trải hàng chục biến số trung gian: hãy áp dụng <b>Định luật Bảo toàn Nguyên tố theo nhánh phễu lọc</b> vì mỗi nguyên tố đích đã được quy hoạch đi trọn vẹn <code>100%</code> vào một nhánh kết tủa riêng biệt!',
          theoryApplyHtml:
            '<b>Điều kiện &amp; Chuyên biệt hóa tính lưỡng tính của hợp chất Nhôm:</b> Trong <code>32.2 g</code> mẫu bôxit, <code>SiO₂</code> trơ với <code>HCl</code> tách ngay <code>6.0 g</code> ở bước (1); <code>Fe₂O₃</code> không lưỡng tính kết tủa hết thành <code>Fe(OH)₃</code> trong <code>NaOH</code> dư và nung hoàn nguyên đúng <code>16.0 g Fe₂O₃</code> ở bước (2), suy ra <code>m(Al₂O₃) = 32.2 − 6.0 − 16.0 = 10.2 g</code> (<code>0.10 mol</code>); ở bước (3) sục <code>CO₂</code> dư kết tủa hoàn toàn <code>NaAlO₂</code> thành <code>0.20 mol Al(OH)₃↓</code> nặng <code>15.6 g</code>. <b>Kiểm tra biên:</b> Nhớ hệ số <code>2</code> nguyên tử <code>Al</code> trong một phân tử <code>Al₂O₃</code>.',
          extensionHtml:
            '<b>Bài toán mở rộng từ Bài 3:</b> Trong chính thí nghiệm tách <code>32.2 g</code> hỗn hợp ở Bài 3 (gồm <code>0.10 mol SiO₂</code>, <code>0.10 mol Fe₂O₃</code> và <code>0.10 mol Al₂O₃</code>), giả sử ở bước (1) học sinh đã dùng dung dịch chứa tổng cộng <code>1.40 mol HCl</code> (đã lấy dư) để hòa tan mẫu. Hãy dùng <b>Bảo toàn Điện tích</b> tính thể tích dung dịch <code>NaOH 2.00 M</code> <b>tối thiểu</b> cần thêm vào nước lọc ở bước (2) để vừa kết tủa hết <code>Fe(OH)₃↓</code> vừa hòa tan hoàn toàn kết tủa nhôm thành <code>NaAlO₂</code>!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Kiểm tra lượng HCl ở bước (1):</b> Hòa tan <code>0.10 mol Fe₂O₃</code> và <code>0.10 mol Al₂O₃</code> cần <code>6(0.10) + 6(0.10) = 1.20 mol HCl &lt; 1.40 mol</code> (thỏa mãn <code>HCl</code> dư <code>0.20 mol</code>, nước lọc chứa <code>0.20 mol Fe³⁺</code>, <code>0.20 mol Al³⁺</code>, <code>0.20 mol H⁺</code> và <code>1.40 mol Cl⁻</code>).</li><li><b>Bảo toàn Điện tích tại ngưỡng NaOH tối thiểu ở bước (2):</b> Khi lượng <code>NaOH</code> vừa đủ tối thiểu để hòa tan hết nhôm thành <code>0.20 mol AlO₂⁻</code> (chưa có <code>OH⁻</code> tự do dư, còn <code>Fe³⁺</code> đã tách hết vào tủa <code>Fe(OH)₃↓</code>), dung dịch chỉ chứa 3 loại ion là <code>Na⁺</code>, <code>Cl⁻ (1.40 mol)</code> và <code>AlO₂⁻ (0.20 mol)</code>!</li></ul><div class="math-block">n(NaOH)<sub>min</sub> = n(Na⁺) = n(Cl⁻) + n(AlO₂⁻) = 1.40 + 0.20 = 1.60 mol &nbsp;⟹&nbsp; V = ' + H.frac('1.60', '2.00') + ' = <b>0.80 L (800 mL)</b></div><p><b>Kiểm chứng hóa học:</b> Cộng từng phản ứng: <code>0.20 (trung hòa HCl dư) + 3 × 0.20 (tạo Fe(OH)₃) + 4 × 0.20 (tạo NaAlO₂) = 0.20 + 0.60 + 0.80 = 1.60 mol NaOH</code> khớp 100%!</p>'
        },
        4: {
          howToThinkHtml:
            'Trong bài toán tinh chế dung dịch muối ăn thô <code>NaCl</code> qua chuỗi thuốc thử dư nối tiếp, hãy nhớ nằm lòng câu thần chú <b>"BaCl₂ luôn đi trước Na₂CO₃, và Phễu lọc luôn đi trước HCl"</b>, đồng thời đếm đủ cả kết tủa phụ <code>BaCO₃↓</code> sinh ra từ chính phần <code>Ba²⁺</code> dùng dư ở bước trước!',
          theoryApplyHtml:
            '<b>Điều kiện &amp; Chuyên biệt hóa chuỗi kết tủa tự dọn dẹp thuốc thử dư:</b> Với <code>0.020 mol MgCl₂</code>, <code>0.030 mol CaCl₂</code> và <code>0.025 mol Na₂SO₄</code>, thêm <code>NaOH</code> dư tách <code>0.020 mol Mg(OH)₂↓ (1.16 g)</code>; thêm <code>0.040 mol BaCl₂</code> tách hết <code>0.025 mol BaSO₄↓ (5.825 g)</code> và để dư <code>0.015 mol Ba²⁺</code>; thêm <code>Na₂CO₃</code> dư quét sạch cả <code>0.030 mol CaCO₃↓ (3.00 g)</code> lẫn <code>0.015 mol BaCO₃↓ (2.955 g)</code>, cho tổng khối lượng 4 kết tủa khô là <code>12.94 g</code>. <b>Kiểm tra biên:</b> Tổng số mol bari trong hai tủa <code>0.025 + 0.015 = 0.040 mol</code> bảo toàn <code>100%</code>.',
          extensionHtml:
            '<b>Bài toán mở rộng từ Bài 4:</b> Hoàn thiện trọn vẹn công đoạn cuối của nhà máy muối ăn Bài 4: Biết mẫu dung dịch nước muối thô ban đầu có sẵn <code>0.500 mol NaCl</code> (cùng <code>0.020 mol MgCl₂</code>, <code>0.030 mol CaCl₂</code>, <code>0.025 mol Na₂SO₄</code>); ở bước (1) kỹ sư đã thêm <code>0.060 mol NaOH</code>, bước (2) thêm <code>0.040 mol BaCl₂</code>, bước (3) thêm <code>0.065 mol Na₂CO₃</code>. Sau khi lọc bỏ <code>12.94 g</code> kết tủa, người ta nhỏ dung dịch <code>HCl</code> vừa đủ vào nước lọc đến <code>pH = 7</code> rồi cô cạn thu được bao nhiêu gam muối ăn <code>NaCl</code> tinh khiết (<code>Na = 23, Cl = 35.5</code>)?',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Định luật Bảo toàn Nguyên tố Natri xuyên suốt toàn quy trình:</b> Sau khi lọc bỏ hết <code>Mg²⁺, Ca²⁺, Ba²⁺, SO₄²⁻</code> và trung hòa vừa đủ <code>OH⁻, CO₃²⁻</code> dư bằng <code>HCl</code> (giải phóng <code>CO₂↑ + H₂O</code>), chất tan duy nhất còn lại khi cô cạn là <code>NaCl</code> tinh khiết! Vì không có một ion <code>Na⁺</code> nào đi vào kết tủa hay bay hơi, tổng số mol <code>NaCl</code> thu được bằng đúng tổng số mol nguyên tử <code>Na</code> từ mọi nguồn cộng lại:</li><li><b>Kiểm kê toàn bộ các nguồn cấp Na⁺:</b> <code>0.500 (NaCl đầu) + 2 × 0.025 (Na₂SO₄) + 0.060 (NaOH) + 2 × 0.065 (Na₂CO₃) = 0.740 mol</code>.</li></ul><div class="math-block">n(NaCl<sub>tinh khiết</sub>) = ∑n(Na⁺) = 0.740 mol &nbsp;⟹&nbsp; m(NaCl) = 0.740 × 58.5 = <b>43.29 g</b></div><p><b>Kiểm chứng hóa học qua kênh Cl⁻:</b> Cần <code>0.020 mol HCl</code> trung hòa <code>OH⁻</code> dư và <code>2 × 0.020 = 0.040 mol HCl</code> khử <code>CO₃²⁻</code> dư ⇒ <code>∑n(Cl⁻) = 0.500 + 0.040 + 0.060 + 0.080 + 0.060 = 0.740 mol</code> khớp tuyệt đối!</p>'
        }
      }
    },

    214: {
      theoryConditionsHtml:
        'Quy tắc Thang Ba Mốc <code>T = n(OH⁻) ÷ n(H₃PO₄)</code> đòi hỏi điều kiện cô cạn ở nhiệt độ vừa phải để <b>không gây nhiệt phân đề hiđrat hóa muối axit</b> (vì nếu nung mạnh trên <code>250–300 °C</code>, <code>2Na₂HPO₄</code> sẽ mất nước tạo điphotphat <code>Na₄P₂O₇ + H₂O↑</code> và <code>NaH₂PO₄</code> tạo siêu photphat <code>(NaPO₃)<sub>n</sub> + H₂O↑</code>!). Trong bài toán nhiệt phân muối nitrat, tỉ lệ hấp thụ vừa hết <code>4NO₂ : 1O₂</code> chỉ tự động thỏa mãn khi cation kim loại tạo oxit mà <b>không thay đổi số oxi hóa</b> (như <code>Cu²⁺, Zn²⁺, Mg²⁺, Pb²⁺, Fe³⁺</code>; ngoại lệ đặc biệt cần nhớ là <code>Fe(NO₃)₂ ⟶ Fe₂O₃</code> có <code>n(NO₂) : n(O₂) = 8 : 1</code> dư <code>NO₂</code>, và <code>AgNO₃ ⟶ Ag</code> có <code>n(NO₂) : n(O₂) = 2 : 1</code> dư <code>O₂</code>!).',
      applicationsBoostHtml:
        '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Cơ chế trung hòa từng nấc của họ photphat và tương tác trao đổi với cation <code>Ca²⁺</code> chính là nền tảng hóa sinh của <b>vật liệu xương và men răng nhân tạo Hydroxyapatite <code>Ca₁₀(PO₄)₆(OH)₂</code></b> trong y sinh học tái tạo, cũng như quy trình sản xuất pin xe điện <b>Lithium Iron Phosphate (<code>LiFePO₄</code> — LFP)</b> an toàn không cháy nổ đang thống lĩnh công nghiệp lưu trữ năng lượng toàn cầu!',
      problems: {
        1: {
          howToThinkHtml:
            'Gặp phản ứng giữa <code>H₃PO₄</code> (hoặc <code>P₂O₅</code>) với dung dịch kiềm, thao tác đầu tiên bắt buộc là tính ngay tỉ số <code>T = ∑n(OH⁻) ÷ ∑n(P)</code> và chấm vị trí <code>T</code> lên trục số có 3 mốc <code>1 — 2 — 3</code>; nếu đề chỉ hỏi tổng khối lượng muối khan khi <code>1 ≤ T ≤ 3</code>, kích hoạt ngay công thức 1 dòng <code>m<sub>muối</sub> = m(H₃PO₄) + 22 · n(NaOH)</code> để kiểm chứng chéo kết quả giải hệ!',
          theoryApplyHtml:
            '<b>Điều kiện &amp; Chuyên biệt hóa cân bằng trung hòa axit đa nấc:</b> Với <code>0.35 mol NaOH</code> và <code>0.20 mol H₃PO₄</code>, tỉ số <code>T = 1.75 ∈ (1 ; 2)</code> khóa chặt sản phẩm là hai muối axit liền kề <code>0.05 mol NaH₂PO₄</code> (<code>M = 120</code>) và <code>0.15 mol Na₂HPO₄</code> (<code>M = 142</code>) cô cạn ở nhiệt độ thấp không phân hủy, cho tổng khối lượng <code>6.00 + 21.30 = 27.30 g</code>. <b>Kiểm tra biên:</b> Khối lượng nằm chính xác giữa mốc <code>T = 1 (24.0 g)</code> và mốc <code>T = 2 (28.4 g)</code> theo tỉ lệ nội suy <code>75%</code> (<code>24.0 + 0.75 × 4.4 = 27.3 g</code>!).',
          extensionHtml:
            '<b>Bài toán mở rộng từ Bài 1:</b> Nếu giữ nguyên <code>0.20 mol H₃PO₄</code> như Bài 1 nhưng thay dung dịch <code>NaOH</code> bằng dung dịch chứa <code>0.175 mol Ca(OH)₂</code> (cũng cung cấp đúng <code>0.35 mol OH⁻</code>, tức vẫn giữ <code>T = 1.75</code>!), biết trong nước muối đihiđrophotphat <code>Ca(H₂PO₄)₂</code> tan tốt còn muối hiđrophotphat <code>CaHPO₄</code> (<code>M = 136.0 g/mol</code>) kết tủa trắng không tan (<code>Ca = 40, P = 31, O = 16, H = 1</code>). Hãy tính khối lượng kết tủa <code>CaHPO₄↓</code> lọc ra được!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Định luật bảo toàn phân bố gốc photphat theo tỉ số T = OH⁻ / H₃PO₄:</b> Vì bản chất phản ứng axit – bazơ chỉ phụ thuộc vào tỉ số <code>T = n(OH⁻) ÷ n(H₃PO₄) = (2 × 0.175) ÷ 0.20 = 1.75 ∈ (1 ; 2)</code>, số mol hai anion sinh ra giống hệt Bài 1: <code>n(H₂PO₄⁻) = 0.05 mol</code> và <code>n(HPO₄²⁻) = 0.15 mol</code>!</li><li><b>Ghép cation Ca²⁺ phân tách pha tan và pha kết tủa:</b> <code>0.05 mol H₂PO₄⁻</code> tạo <code>0.025 mol Ca(H₂PO₄)₂</code> tan trong nước lọc, còn toàn bộ <code>0.15 mol HPO₄²⁻</code> kết hợp với <code>0.15 mol Ca²⁺</code> tạo kết tủa trắng <code>CaHPO₄↓</code> (kiểm tra tổng <code>Ca = 0.025 + 0.150 = 0.175 mol</code> khớp <code>100%</code>!):</li></ul><div class="math-block">n(CaHPO₄↓) = n(HPO₄²⁻) = 0.15 mol &nbsp;⟹&nbsp; m(CaHPO₄↓) = 0.15 × 136.0 = <b>20.40 g</b></div><p><b>Kiểm chứng hóa học:</b> Sự khác biệt độ tan giữa <code>Ca(H₂PO₄)₂</code> (tan tốt, cây trồng hấp thụ ngay) với <code>CaHPO₄ / Ca₃(PO₄)₂</code> (ít tan/không tan) chính là nguyên lý sản xuất phân lân supephotphat từ quặng apatit!</p>'
        },
        2: {
          howToThinkHtml:
            'Khi cho anhidrit axit <code>P₂O₅</code> vào hỗn hợp nhiều kiềm (<code>NaOH + KOH</code>), hãy xóa bỏ ngay ý định viết phương trình phân tử riêng rẽ cho từng kim loại: quy đổi ngay <code>n(H₃PO₄) = 2 × n(P₂O₅)</code>, gộp tổng <code>∑n(OH⁻)</code>, và khi <code>T &gt; 3</code> hãy tính chất rắn khan bằng <b>tổng khối lượng các ion <code>(Na⁺ + K⁺ + PO₄³⁻ + OH⁻<sub>dư</sub>)</code></b> để không bao giờ sập bẫy hệ quy chiếu số mol nước!',
          theoryApplyHtml:
            '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn điện tích – khối lượng ion:</b> Hòa tan <code>0.10 mol P₂O₅</code> (<code>0.20 mol P</code>) vào hỗn hợp <code>0.40 mol NaOH + 0.30 mol KOH</code> (<code>∑n<sub>OH⁻</sub> = 0.70 mol</code>) cho <code>T = 3.50 &gt; 3</code>, biến toàn bộ photpho thành <code>0.20 mol PO₄³⁻</code> và để dư <code>0.10 mol OH⁻</code>; cộng khối lượng 4 ion bền nhiệt <code>0.40(23) + 0.30(39) + 0.20(95) + 0.10(17) = 41.60 g</code>. <b>Kiểm tra biên BTKL:</b> Từ <code>P₂O₅ + 6OH⁻ ⟶ 2PO₄³⁻ + 3H₂O</code> trừ đúng <code>0.30 mol H₂O (5.40 g)</code> khỏi <code>47.00 g</code> cho đúng <code>41.60 g</code>.',
          extensionHtml:
            '<b>Bài toán mở rộng từ Bài 2:</b> Bài toán ngược phân vùng cực hay trong đề tuyển sinh Chuyên KHTN: Hòa tan hoàn toàn <code>14.2 g P₂O₅</code> (<code>0.10 mol</code>) vào dung dịch chứa <code>x</code> mol <code>NaOH</code>, cô cạn dung dịch ở nhiệt độ thấp thu được <code>m</code> gam chất rắn khan. Hãy xác định giá trị <code>x</code> trong hai thí nghiệm độc lập: <b>(a)</b> khi <code>m₁ = 29.5 g</code>; và <b>(b)</b> khi <code>m₂ = 36.8 g</code>!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Thiết lập mốc ranh giới bão hòa T = 3 (0.20 mol Na₃PO₄ thuần khiết):</b> Với <code>0.10 mol P₂O₅ ⟶ 0.20 mol H₃PO₄ (19.6 g)</code>, tại đúng mốc <code>T = 3</code> (<code>x = 0.60 mol NaOH</code>) thu được <code>0.20 mol Na₃PO₄</code> nặng <code>m<sub>mốc 3</sub> = 0.20 × 164.0 = 32.8 g</code> (và tại <code>T = 1</code>, <code>x = 0.20 mol</code> nặng <code>24.0 g</code>).</li><li><b>Thí nghiệm (a) m₁ = 29.5 g ∈ (24.0 ; 32.8) ⟹ 1 &lt; T &lt; 3 (NaOH hết):</b> Áp dụng tăng giảm khối lượng <code>19.6 + 22.0x₁ = 29.5 ⟹ 22.0x₁ = 9.90 ⟹ x₁ = 0.45 mol</code>.</li><li><b>Thí nghiệm (b) m₂ = 36.8 g &gt; 32.8 g ⟹ T &gt; 3 (có NaOH dư):</b> Chất rắn gồm <code>32.8 g Na₃PO₄</code> cộng <code>(x₂ − 0.60) mol NaOH</code> dư: <code>32.8 + 40.0(x₂ − 0.60) = 36.8 ⟹ x₂ − 0.60 = 0.10 ⟹ x₂ = 0.70 mol</code>.</li></ul><div class="math-block">(a) m₁ = 29.5 g ⟹ <b>x₁ = 0.45 mol</b> &nbsp;&nbsp;;&nbsp;&nbsp; (b) m₂ = 36.8 g ⟹ <b>x₂ = 0.70 mol</b></div><p><b>Kiểm chứng hóa học:</b> Dùng cột mốc ranh giới <code>m(Na₃PO₄) = 32.8 g</code> giúp định vị ngay miền <code>T &lt; 3</code> hay <code>T &gt; 3</code> chỉ trong một cái liếc mắt mà không cần giải thử – sai 4 trường hợp!</p>'
        },
        3: {
          howToThinkHtml:
            'Khi trộn hai dung dịch muối điện ly mạnh có chứa đồng thời cặp tạo kết tủa (<code>Ba²⁺ / SO₄²⁻</code>) và cặp tạo khí (<code>H⁺ / HCO₃⁻</code>, với <code>HSO₄⁻</code> đóng vai trò nguồn <code>H⁺</code> mạnh), tuyệt đối không viết một phương trình phân tử cố định mà phải tách thành <b>2 phương trình ion thu gọn độc lập</b> để tìm chất thiếu riêng cho mỗi kênh!',
          theoryApplyHtml:
            '<b>Điều kiện &amp; Chuyên biệt hóa cân bằng khối lượng dung dịch mở:</b> Trộn <code>200.0 g</code> dung dịch <code>0.15 mol Ba(HCO₃)₂</code> với <code>200.0 g</code> dung dịch <code>0.20 mol NaHSO₄</code> cho <code>n(BaSO₄↓) = min(0.15, 0.20) = 0.15 mol (34.95 g)</code> và <code>n(CO₂↑) = min(0.20, 0.30) = 0.20 mol (8.80 g)</code>; trừ cả kết tủa lọc bỏ lẫn khí thoát khỏi tổng <code>400.0 g</code> thu được <code>356.25 g</code> dung dịch nước lọc. <b>Kiểm tra biên trung hòa điện:</b> Nước lọc còn <code>0.20 mol Na⁺</code> cân bằng vừa khít điện tích với <code>0.05 mol SO₄²⁻ + 0.10 mol HCO₃⁻</code>.',
          extensionHtml:
            '<b>Bài toán mở rộng từ Bài 3:</b> Lấy toàn bộ <code>356.25 g</code> phần dung dịch nước lọc vừa thu được ở Bài 3 cho tác dụng tiếp với lượng dư dung dịch <code>Ba(OH)₂</code>, lọc lấy kết tủa mới sinh ra đem rửa sạch và sấy khô. Hãy tính khối lượng kết tủa trắng thu thêm được ở đợt thứ hai này (<code>Ba = 137, S = 32, C = 12, O = 16</code>)!',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Thành phần ion đang nằm trong 356.25 g nước lọc:</b> Gồm <code>0.20 mol Na⁺</code>, phần sunfat còn dư <code>0.20 − 0.15 = 0.05 mol SO₄²⁻</code> và phần hiđrocacbonat còn dư <code>0.30 − 0.20 = 0.10 mol HCO₃⁻</code>.</li><li><b>Hai phản ứng tạo tủa khi thêm Ba(OH)₂ dư:</b> <code>0.05 mol SO₄²⁻</code> tạo thêm <code>0.05 mol BaSO₄↓</code> (<code>M = 233.0</code>); đồng thời <code>OH⁻</code> dư biến toàn bộ <code>0.10 mol HCO₃⁻</code> thành <code>0.10 mol CO₃²⁻</code> kết tủa hết với <code>Ba²⁺</code> dư thành <code>0.10 mol BaCO₃↓</code> (<code>M = 197.0</code>):</li></ul><div class="math-block">m<sub>tủa đợt 2</sub> = 0.05 × 233.0 + 0.10 × 197.0 = 11.65 + 19.70 = <b>31.35 g</b></div><p><b>Kiểm chứng hóa học:</b> Cộng gộp hai đợt: tổng <code>BaSO₄ = 0.15 + 0.05 = 0.20 mol</code> (bảo toàn <code>100% S</code>) và tổng cacbon tách ra <code>0.20 mol CO₂ + 0.10 mol BaCO₃ = 0.30 mol</code> (bảo toàn <code>100% C</code> của <code>0.15 mol Ba(HCO₃)₂</code>)!</p>'
        },
        4: {
          howToThinkHtml:
            'Trong mọi bài toán nung muối rắn (cacbonat, nitrat, pemanganat) có cụm từ <i>"nung một thời gian thu được m<sub>sau</sub> gam chất rắn"</i>, chìa khóa duy nhất không bao giờ sai là dùng <b>Độ giảm khối lượng pha rắn <code>Δm = m<sub>đầu</sub> − m<sub>sau</sub></code></b> chia cho độ giảm mol trên phương trình (<code>108.0 g/mol</code> với mỗi gốc <code>2NO₃⁻ ⟶ O²⁻ + 2NO₂↑ + 0.5O₂↑</code>) để tìm chính xác lượng muối đã phân hủy!',
          theoryApplyHtml:
            '<b>Điều kiện &amp; Chuyên biệt hóa chu trình nhiệt phân – tái hấp thụ nitrat nhóm Mg..Cu:</b> Độ hụt khối lượng <code>18.8 − 16.1 = 2.70 g</code> ứng với <code>2.70 ÷ 108.0 = 0.0250 mol Cu(NO₃)₂</code> đã phân hủy (<code>H = 25%</code>), giải phóng <code>0.0500 mol NO₂ + 0.0125 mol O₂</code> đúng tỉ lệ vàng <code>4 : 1</code> hấp thụ <code>100%</code> vào nước thành <code>0.0500 mol HNO₃</code> trong <code>5.00 L</code> (<code>[H⁺] = 0.0100 M ⟹ pH = 2.00</code>). <b>Kiểm tra biên:</b> Giá trị <code>pH = 2 &lt; 7</code> phù hợp hoàn toàn với dung dịch axit mạnh loãng.',
          extensionHtml:
            '<b>Bài toán mở rộng từ Bài 4:</b> Khám phá sự phá vỡ "tỉ lệ vàng 4 : 1" ở miền kim loại đứng sau đồng: Nếu nhiệt phân hoàn toàn <code>8.50 g AgNO₃</code> khan (<code>Ag = 108, N = 14, O = 16 ⟹ M = 170.0 g/mol</code>, phản ứng <code>2AgNO₃ ⟶ 2Ag + 2NO₂↑ + O₂↑</code>) rồi dẫn toàn bộ hỗn hợp khí thoát ra sục kỹ vào nước cất để tạo thành <code>5.00 L</code> dung dịch <code>HNO₃</code>, hỏi có khí nào không bị hấp thụ thoát ra ngoài không (tính số mol khí dư đó) và giá trị <code>pH</code> của dung dịch <code>HNO₃</code> thu được bằng bao nhiêu?',
          extensionAnswerHtml:
            '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Nhiệt phân hoàn toàn 0.0500 mol AgNO₃ (nhóm sau Cu tạo kim loại Ag):</b> Từ <code>n(AgNO₃) = 8.50 ÷ 170.0 = 0.0500 mol</code>, phương trình <code>2AgNO₃ ⟶ 2Ag + 2NO₂↑ + O₂↑</code> sinh ra <code>0.0500 mol NO₂</code> và tới <code>0.0250 mol O₂</code> (tỉ lệ <code>NO₂ : O₂ = 2 : 1</code>, giàu oxi gấp đôi tỉ lệ vàng <code>4 : 1</code> vì <code>Ag⁺ + 1e ⟶ Ag⁰</code> cũng trả lại oxi!).</li><li><b>Hấp thụ vào nước theo 4NO₂ + O₂ + 2H₂O ⟶ 4HNO₃:</b> <code>0.0500 mol NO₂</code> phản ứng hết, chỉ tiêu thụ <code>0.0500 ÷ 4 = 0.0125 mol O₂</code> tạo <code>0.0500 mol HNO₃</code> và để thừa khí <code>O₂</code> thoát ra!</li></ul><div class="math-block">n(O₂<sub>dư thoát ra</sub>) = 0.0250 − 0.0125 = <b>0.0125 mol</b> &nbsp;;&nbsp; [H⁺] = ' + H.frac('0.0500', '5.00') + ' = 10⁻² M ⟹ <b>pH = 2.00</b></div><p><b>Kiểm chứng hóa học:</b> Nhờ bảo toàn nguyên tố Nitơ, toàn bộ <code>0.0500 mol N</code> trong <code>NO₂</code> vẫn chuyển hết thành <code>HNO₃</code> (nhờ <code>O₂</code> dư!) cho <code>pH = 2.00</code>, trong khi lượng <code>O₂</code> dư <code>0.0125 mol</code> tương ứng đúng <code>0.0500 mol e ÷ 4</code> mà bạc kim loại đã nhận!</p>'
        }
      }
    }
  });
})();
