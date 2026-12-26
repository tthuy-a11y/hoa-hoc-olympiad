/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO v5.0 — TEENAGER EXPANSION LEVEL 2 PART A (LỚP 8–9 CHUYÊN & IJSO)
   3 Chuyên Đề Trọng Tâm (209, 210, 211) × 4 Bài Phân Bậc = 12 Bài Toán Chuyên Sâu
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
       CHUYÊN ĐỀ 209: DÃY HOẠT ĐỘNG KIM LOẠI, TĂNG GIẢM THANH KIM LOẠI (Δm) & HỖN HỢP ĐẨY MUỐI
       ====================================================================== */
    {
      id: 209,
      grade: 2,
      domain: 'inorg',
      curriculumRank: 2.5,
      traditions: ['vn', 'ru_eu', 'asia'],
      topic: 'Chuyên đề 09: Dãy Hoạt Động Kim Loại, Tăng Giảm Thanh Kim Loại (Δm) & Hỗn Hợp Đẩy Muối',
      shortTitle: 'Dãy Hoạt Động Kim Loại, Tăng Giảm Thanh Kim Loại (Δm) & Hỗn Hợp Đẩy Muối',
      title: 'Phương Pháp Tăng Giảm Khối Lượng Thanh Sắt Nhúng Trong Dung Dịch CuSO₄',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa ĐHSP, Chuyên KHTN & Vseros Nga (Lớp 8–9)',
      stars: 3,
      vizId: 'chem_209_metal_plate',
      vizTitle: 'Phòng Thí Nghiệm Nhúng Thanh Kim Loại (Δm) & Thứ Tự Ưu Tiên Đẩy Muối',
      vizGuideHtml: 'Kéo thanh trượt tiến độ trao đổi electron để quan sát nguyên tử kim loại mạnh tan vào dung dịch, lớp kim loại yếu kết tinh bám lên bề mặt thanh và độ biến thiên khối lượng Δm.',
      answerUnit: 'M',
      answerTolerance: { value: 0.25, relTol: 0.005, absTol: 0.005 },
      answerPlaceholder: 'Nhập nồng độ mol CuSO₄ còn lại sau thí nghiệm (M)...',
      acceptedAnswers: ['0.25', '0,25'],
      statementHtml: `
        <p>Nhúng một thanh sắt sạch nặng <code>50.00 g</code> (<code>Fe = 56.0</code>) vào <code>200 mL</code> dung dịch <code>CuSO₄ 1.00 M</code> (<code>Cu = 64.0</code>). Sau một thời gian lấy thanh kim loại ra, rửa nhẹ, làm khô và cân lại thấy nặng <code>51.20 g</code>. Giả thiết toàn bộ lượng đồng <code>Cu</code> sinh ra đều bám hết lên bề mặt thanh sắt và thể tích dung dịch coi như giữ nguyên <code>200 mL</code>.</p>
        <p>Tính nồng độ mol <code>C<sub>M</sub></code> của <code>CuSO₄</code> còn lại trong dung dịch sau thí nghiệm (đơn vị <code>M</code>).</p>
      `,
      hints: [
        'Đừng lấy toàn bộ <code>50.00 g</code> sắt chia cho <code>56.0</code> để làm chất phản ứng hết! Thanh sắt chỉ mới tan một phần rất nhỏ <code>x</code> mol rồi được rút ra khỏi cốc.',
        'Xét phương trình <code>Fe(r) + CuSO₄(dd) ⟶ FeSO₄(dd) + Cu↓(bám vào thanh)</code>: cứ <code>1 mol Fe (56.0 g)</code> tan ra khỏi thanh thì có <code>1 mol Cu (64.0 g)</code> bám vào thế chỗ, làm thanh nặng thêm <code>64.0 − 56.0 = 8.0 g</code>.',
        'Từ độ tăng thực tế <code>Δm = 51.20 − 50.00 = 1.20 g</code>, tìm số mol <code>CuSO₄</code> đã phản ứng <code>x = 1.20 ÷ 8.0</code>, rồi trừ khỏi số mol <code>CuSO₄</code> ban đầu (<code>0.200 mol</code>) trước khi chia cho thể tích <code>0.200 L</code>!'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Khi nhúng thanh sắt vào dung dịch <code>CuSO₄</code> màu xanh lam, tại bề mặt tiếp xúc rắn – lỏng diễn ra sự hoán đổi nguyên tử theo tỉ lệ <code>1 : 1</code>: mỗi nguyên tử <code>Fe</code> (<code>M = 56.0 g/mol</code>) nhường <code>2</code> electron để bước vào dung dịch dưới dạng ion <code>Fe²⁺</code>, đồng thời đúng một ion <code>Cu²⁺</code> nhận <code>2</code> electron đó để kết tinh thành nguyên tử <code>Cu</code> màu đỏ gạch (<code>M = 64.0 g/mol</code>) phủ chặt lên thân thanh sắt. Như vậy, thanh kim loại vừa mất khối lượng (do sắt tan) vừa tăng khối lượng (do đồng bám), và cán cân ròng luôn nghiêng về phía tăng <code>+8.0 g</code> cho mỗi mol phản ứng! Sai lầm phổ biến nhất của học sinh mới luyện thi Chuyên Hóa là coi <code>50.00 g</code> sắt tan hết hoặc lấy nhầm <code>1.20 g</code> chia cho <code>64.0</code>!</p>
        <ol>
          <li><b>Mở khóa 1 (Đổi đơn vị chuẩn &amp; Tính tổng lượng CuSO₄ ban đầu):</b> Quy đổi <code>V = 200 mL = 0.200 L</code>, suy ra tổng số mol đồng(II) sunfat ban đầu trong cốc là <code>n₀(CuSO₄) = 0.200 × 1.00 = 0.200 mol</code>.</li>
          <li><b>Mở khóa 2 (Áp dụng phương pháp tăng giảm khối lượng Δm tìm lượng đã phản ứng):</b> Gọi <code>x</code> (<code>mol</code>) là số mol <code>Fe</code> đã tan ra; lập hiệu số <code>Δm = (64.0 − 56.0)x = 8.0x = 51.20 − 50.00 = 1.20 g</code>, giải ra ngay <code>x = 0.150 mol</code>.</li>
          <li><b>Mở khóa 3 (Trừ lượng phản ứng tìm nồng độ CuSO₄ còn dư):</b> Kiểm tra đề hỏi <code>CuSO₄</code> <b>còn lại</b> (chứ không phải <code>FeSO₄</code> tạo thành!), lấy <code>n<sub>dư</sub> = 0.200 − 0.150 = 0.050 mol</code> chia cho <code>0.200 L</code> chốt <code>C<sub>M</sub> = 0.25 M</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Phương pháp Tăng giảm khối lượng (Δm) ★',
          title: 'Lập độ chênh khối lượng mol ΔM = +8.0 g/mol trên thanh sắt để tìm trực tiếp số mol CuSO₄ phản ứng',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện thực nghiệm, Đổi đơn vị chuẩn Lít &amp; Kiểm tra lượng chất ban đầu):</b></p>
            <ul>
              <li>Khối lượng thanh sắt ban đầu: <code>m<sub>đầu</sub> = 50.00 g</code> (với <code>M<sub>Fe</sub> = 56.0 g/mol</code>, tương ứng <code>n₀(Fe) = 50.00 ÷ 56.0 ≈ 0.8929 mol</code> — vai trò giá đỡ kim loại rất dư).</li>
              <li>Thể tích dung dịch giữ không đổi: <code>V = 200 mL = 0.200 L</code>; nồng độ ban đầu <code>C₀(CuSO₄) = 1.00 M</code> (<code>M<sub>Cu</sub> = 64.0 g/mol</code>).</li>
              <li>Số mol <code>CuSO₄</code> có sẵn trong dung dịch trước khi nhúng thanh sắt: <code>n₀(CuSO₄) = C₀ × V = 1.00 × 0.200 = 0.200 mol</code>.</li>
              <li>Khối lượng thanh kim loại cân được sau thí nghiệm (gồm phần sắt chưa tan và lớp đồng đỏ bám ngoài): <code>m<sub>sau</sub> = 51.20 g</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Dung dịch ban đầu chứa <code>0.200 mol CuSO₄</code> trong <code>0.200 L</code>; sau thời gian nhúng, thanh kim loại tăng khối lượng từ <code>50.00 g</code> lên <code>51.20 g</code>.</p>

            <p><b>Bước 2 (Viết phương trình đẩy muối &amp; Lập biểu thức Tăng giảm khối lượng Δm):</b></p>
            <p>Trong dãy hoạt động hóa học của kim loại, sắt đứng trước đồng nên khử ion <code>Cu²⁺</code> thành kim loại <code>Cu</code> bám trực tiếp lên thanh sắt theo phương trình hóa học:</p>
            <div class="math-block">Fe(r) + CuSO₄(dd) ` + H.rxn('') + ` FeSO₄(dd) + Cu↓(bám vào thanh)</div>
            <p>Gọi <code>x</code> (<code>mol</code>, với <code>0 &lt; x ≤ 0.200</code>) là số mol <code>Fe</code> đã tan vào dung dịch. Theo tỉ lệ hợp thức <code>1 : 1 : 1</code>, có đúng <code>x mol CuSO₄</code> đã phản ứng và <code>x mol Cu</code> sinh ra bám hết lên thanh. Độ tăng khối lượng thực tế <code>Δm</code> của thanh kim loại là hiệu giữa khối lượng đồng bám vào và khối lượng sắt tan ra:</p>
            <div class="math-block">Δm = m<sub>sau</sub> − m<sub>đầu</sub> = m<sub>Cu bám</sub> − m<sub>Fe tan</sub> = 64.0x − 56.0x = 8.0x</div>
            <ul>
              <li>Đại lượng <code>ΔM = 64.0 − 56.0 = +8.0 g/mol</code> là độ tăng khối lượng chuẩn của thanh kim loại ứng với mỗi <code>1.00 mol</code> phản ứng trao đổi.</li>
            </ul>
            <p>✅ <b>Chốt Bước 2:</b> Thiết lập được phương trình tăng giảm khối lượng thanh sắt <code>8.0x = m<sub>sau</sub> − m<sub>đầu</sub></code>.</p>

            <p><b>Bước 3 (Giải tìm số mol phản ứng x &amp; Tính nồng độ mol CuSO₄ còn lại):</b></p>
            <p>Thay số liệu cân thực nghiệm <code>m<sub>sau</sub> = 51.20 g</code> và <code>m<sub>đầu</sub> = 50.00 g</code> vào phương trình để tìm <code>x</code>:</p>
            <div class="math-block">8.0x = 51.20 − 50.00 = 1.20 g &nbsp;⟹&nbsp; x = ` + H.frac('1.20', '8.0') + ` = 0.150 mol</div>
            <p>Số mol <code>CuSO₄</code> còn lại chưa phản ứng trong dung dịch và nồng độ mol <code>C<sub>M</sub></code> tương ứng trong <code>V = 0.200 L</code> là:</p>
            <div class="math-block">n<sub>dư</sub>(CuSO₄) = n₀(CuSO₄) − x = 0.200 − 0.150 = 0.050 mol &nbsp;⟹&nbsp; C<sub>M</sub>(CuSO₄ dư) = ` + H.frac('0.050 mol', '0.200 L') + ` = 0.25 M</div>
            <p>✅ <b>Chốt Bước 3:</b> Đã có <code>0.150 mol CuSO₄</code> phản ứng, còn lại <code>0.050 mol CuSO₄</code> ứng với nồng độ <code>0.25 M</code>.</p>

            <p><b>Bước 4 (Kiểm chứng bảo toàn thành phần thanh kim loại &amp; Kết luận):</b></p>
            <ul>
              <li><b>Kiểm tra khối lượng chi tiết trên thanh sau phản ứng:</b> Lượng sắt còn lại chưa tan là <code>50.00 − 0.150 × 56.0 = 50.00 − 8.40 = 41.60 g</code>; cộng với lớp đồng đỏ bám ngoài <code>0.150 × 64.0 = 9.60 g</code> cho tổng <code>41.60 + 9.60 = 51.20 g</code> (khớp tuyệt đối <code>100%</code> với số đọc trên cân!).</li>
              <li><b>Kiểm tra bảo toàn gốc sunfat trong dung dịch:</b> <code>C<sub>M</sub>(FeSO₄) + C<sub>M</sub>(CuSO₄ dư) = (0.150 ÷ 0.200) + 0.25 = 0.75 + 0.25 = 1.00 M = C₀</code>.</li>
            </ul>
            <p>Vậy nồng độ mol của <code>CuSO₄</code> còn lại trong dung dịch sau thí nghiệm là <code>0.25 M</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Bảo toàn khối lượng hệ hai pha Rắn – Lỏng',
          title: 'Xét sự trao đổi khối lượng đối xứng giữa pha thanh kim loại và pha dung dịch điện ly',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập hệ kín hai pha Thanh kim loại – Dung dịch muối):</b></p>
            <p>Xem toàn bộ cốc thí nghiệm là một hệ kín không có chất khí thoát ra và không có kết tủa rơi xuống đáy cốc ngoài thanh kim loại. Tổng khối lượng của <b>Pha Rắn</b> (thanh kim loại) và <b>Pha Lỏng</b> (dung dịch chứa các ion <code>Cu²⁺, Fe²⁺, SO₄²⁻</code>) luôn được bảo toàn tuyệt đối ở mọi thời điểm:</p>
            <div class="math-block">m<sub>thanh đầu</sub> + m<sub>dd đầu</sub> = m<sub>thanh sau</sub> + m<sub>dd sau</sub> &nbsp;⟹&nbsp; Δm<sub>dd</sub> = −Δm<sub>thanh</sub> = −(51.20 − 50.00) = −1.20 g</div>
            <p>✅ <b>Chốt Bước 1:</b> Thanh kim loại nặng thêm <code>+1.20 g</code> đồng nghĩa với việc pha dung dịch đã nhẹ đi đúng <code>1.20 g</code>.</p>

            <p><b>Bước 2 (Biểu diễn độ hụt khối lượng dung dịch theo số mol ion trao đổi):</b></p>
            <p>Trong pha dung dịch, nước và ion <code>SO₄²⁻</code> (<code>0.200 mol</code>) hoàn toàn đứng yên đóng vai trò ion khán giả. Sự giảm khối lượng của dung dịch chỉ do dung dịch mất đi <code>x</code> mol ion <code>Cu²⁺</code> (<code>64.0x</code> gam) và nhận về <code>x</code> mol ion <code>Fe²⁺</code> (<code>56.0x</code> gam) theo phương trình ion rút gọn:</p>
            <div class="math-block">Fe(r) + Cu²⁺(dd) ` + H.rxn('') + ` Fe²⁺(dd) + Cu(r) &nbsp;⟹&nbsp; m<sub>dd giảm</sub> = 64.0x − 56.0x = 8.0x</div>
            <p>✅ <b>Chốt Bước 2:</b> Độ giảm khối lượng dung dịch <code>m<sub>dd giảm</sub> = 8.0x</code> phản ánh trực tiếp lượng ion <code>Cu²⁺</code> bị rút khỏi pha lỏng.</p>

            <p><b>Bước 3 (Tính số mol ion Cu²⁺ còn lại trong pha lỏng &amp; Suy ra nồng độ mol):</b></p>
            <p>Đối chiếu với độ hụt khối lượng dung dịch <code>1.20 g</code> vừa xác định ở Bước 1, ta giải tìm số mol ion <code>Cu²⁺</code> đã rời khỏi dung dịch:</p>
            <div class="math-block">8.0x = 1.20 &nbsp;⟹&nbsp; x = 0.150 mol &nbsp;⟹&nbsp; n(Cu²⁺ còn lại) = 0.200 − 0.150 = 0.050 mol</div>
            <p>Chia số mol ion <code>Cu²⁺</code> còn lại (tương ứng <code>1 : 1</code> với số mol muối <code>CuSO₄</code> dư) cho thể tích dung dịch <code>V = 0.200 L</code>:</p>
            <div class="math-block">C<sub>M</sub>(CuSO₄ còn lại) = ` + H.frac('0.050 mol', '0.200 L') + ` = 0.25 M</div>
            <p>✅ <b>Chốt Bước 3:</b> Nồng độ ion <code>Cu²⁺</code> (hay <code>CuSO₄</code>) còn lại trong dung dịch bằng <code>0.25 M</code>.</p>

            <p><b>Bước 4 (Đánh giá ưu thế sư phạm của góc nhìn pha dung dịch &amp; Kết luận):</b></p>
            <p>Góc nhìn <code>Δm<sub>dd</sub> = −Δm<sub>thanh</sub></code> ở Cách 2 cực kỳ lợi hại trong các bài toán Chuyên Hóa nâng cao hỏi trực tiếp <b>nồng độ phần trăm <code>C%</code> của dung dịch sau phản ứng</b> (khi đó nhiều thí sinh nhớ cộng trừ số mol chất tan nhưng lại quên trừ <code>1.20 g</code> ở mẫu số <code>m<sub>dd sau</sub> = m<sub>dd đầu</sub> − 1.20</code>!). Ở bài này, kết quả thống nhất hoàn toàn là <code>C<sub>M</sub> = 0.25 M</code>.</p>
          `
        },
        {
          tab: 'Cách 3: Đặt ẩn trực tiếp vào lượng CuSO₄ dư & Bảo toàn nguyên tố Cu',
          title: 'Đặt y là nồng độ mol CuSO₄ còn lại để giải một bước duy nhất, miễn nhiễm 100% bẫy trả lời nhầm FeSO₄',
          bodyHtml: `
            <p><b>Bước 1 (Đặt ẩn trực tiếp tại đại lượng đề hỏi &amp; Bảo toàn nguyên tố Đồng):</b></p>
            <p>Để triệt tiêu hoàn toàn nguy cơ giải ra lượng phản ứng rồi quên trừ (dẫn tới trả lời nhầm nồng độ <code>FeSO₄ = 0.75 M</code>), ta gọi thẳng <code>C</code> (<code>M</code>, với <code>0 ≤ C &lt; 1.00</code>) là nồng độ mol của <code>CuSO₄</code> còn lại trong <code>V = 0.200 L</code> dung dịch sau thí nghiệm. Theo <b>Định luật Bảo toàn Nguyên tố Đồng</b>, toàn bộ đồng ban đầu (<code>1.00 × 0.200 = 0.200 mol</code>) chỉ phân bố ở hai nơi: nằm lại trong dung dịch (<code>0.200C</code> mol) và kết tủa bám lên thanh sắt:</p>
            <div class="math-block">n<sub>Cu bám</sub> = n₀(CuSO₄) − n<sub>dư</sub>(CuSO₄) = 0.200 × (1.00 − C) &nbsp;(mol)</div>
            <p>✅ <b>Chốt Bước 1:</b> Biểu diễn trực tiếp lượng đồng bám lên thanh sắt theo ẩn nồng độ đích <code>C</code> là <code>0.200(1.00 − C)</code> mol.</p>

            <p><b>Bước 2 (Bảo toàn electron xác lập lượng sắt tan &amp; Viết hàm khối lượng thanh sau nhúng):</b></p>
            <p>Vì sắt chỉ thể hiện mức oxi hóa <code>+2</code> khi tác dụng với dung dịch muối đồng (<code>Fe → Fe²⁺ + 2e</code> và <code>Cu²⁺ + 2e → Cu</code>), định luật bảo toàn electron cho <code>n<sub>Fe tan</sub> = n<sub>Cu bám</sub> = 0.200(1.00 − C)</code> mol. Biểu thức khối lượng tổng cộng của thanh kim loại lúc rút ra khỏi cốc (<code>m<sub>sau</sub> = 51.20 g</code>) là:</p>
            <div class="math-block">m<sub>sau</sub> = m<sub>đầu</sub> − 56.0 × n<sub>Fe tan</sub> + 64.0 × n<sub>Cu bám</sub> = 50.00 + (64.0 − 56.0) × 0.200 × (1.00 − C)</div>
            <p>✅ <b>Chốt Bước 2:</b> Phương trình một ẩn theo thẳng nồng độ cần tìm <code>C</code> là <code>50.00 + 1.60 × (1.00 − C) = 51.20</code>.</p>

            <p><b>Bước 3 (Biến đổi đại số tuần tự giải trực tiếp nồng độ C):</b></p>
            <p>Rút gọn các hệ số số học (chú ý <code>1.60 g</code> chính là độ tăng khối lượng cực đại nếu toàn bộ <code>0.200 mol CuSO₄</code> phản ứng hết!) để giải tìm <code>C</code>:</p>
            <div class="math-block">1.60 × (1.00 − C) = 51.20 − 50.00 = 1.20 &nbsp;⟺&nbsp; 1.00 − C = ` + H.frac('1.20', '1.60') + ` = 0.75 &nbsp;⟹&nbsp; C = 1.00 − 0.75 = 0.25 M</div>
            <p>✅ <b>Chốt Bước 3:</b> Tỉ lệ chuyển hóa của <code>CuSO₄</code> đạt <code>75.0%</code>, phần còn lại chưa phản ứng có nồng độ đúng bằng <code>C = 0.25 M</code>.</p>

            <p><b>Bước 4 (Kiểm tra biên vật lý bằng độ tăng cực đại Δm<sub>max</sub> &amp; Kết luận):</b></p>
            <p>Phương pháp chuẩn hóa theo độ tăng cực đại <code>Δm<sub>max</sub> = 1.60 g</code> cho phép ta nhẩm kiểm chứng trong 2 giây: thanh sắt mới tăng <code>1.20 g</code> trên tổng tiềm năng tối đa <code>1.60 g</code> (tức đã tiêu thụ <code>3/4</code> lượng muối đồng), vậy chắc chắn trong cốc còn lại đúng <code>1/4</code> nồng độ ban đầu: <code>(1/4) × 1.00 M = 0.25 M</code>!</p>
          `
        }
      ],
      finalAnswerHtml: 'Nồng độ mol của <code>CuSO₄</code> còn lại trong dung dịch sau thí nghiệm là <code>C<sub>M</sub> = 0.25 M</code>.',
      answerCalcHtml: '<code>n₀(CuSO₄) = 0.200 × 1.00 = 0.200 mol; Δm = (64.0 − 56.0)x = 8.0x = 51.20 − 50.00 = 1.20 g ⟹ x = 0.150 mol ⟹ C<sub>M</sub>(CuSO₄ dư) = (0.200 − 0.150) ÷ 0.200 = 0.25 M</code>.',
      answerVerifyHtml: 'Kiểm chứng khối lượng thanh sau nhúng: <code>m<sub>thanh sau</sub> = 50.00 − 0.150 × 56.0 + 0.150 × 64.0 = 50.00 − 8.40 + 9.60 = 51.20 g</code>; kiểm chứng nồng độ tổng sunfat <code>C(FeSO₄) + C(CuSO₄ dư) = 0.75 + 0.25 = 1.00 M</code> (khớp 100%).',
      trapHtml: '<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm Tăng giảm thanh kim loại thường gặp</div><ul><li><b>Bẫy 1 (Trả lời nhầm lượng đã phản ứng 0.75 M thay vì lượng còn lại 0.25 M):</b> Giải đúng <code>x = 0.150 mol</code> rồi chia ngay <code>0.150 ÷ 0.200 = 0.75 M</code> (đó là nồng độ của muối mới <code>FeSO₄</code>, trong khi đề hỏi nồng độ <code>CuSO₄</code> <b>còn lại</b>!).</li><li><b>Bẫy 2 (Ngộ nhận độ tăng 1.20 g là toàn bộ khối lượng Cu sinh ra):</b> Quên mất sắt đã tan đi một phần nên lấy thẳng <code>n(Cu) = 1.20 ÷ 64.0 = 0.01875 mol</code> dẫn tới đáp số sai <code>0.906 M</code>! Luôn phải chia cho hiệu khối lượng mol <code>ΔM = 64.0 − 56.0 = 8.0 g/mol</code>.</li><li><b>Bẫy 3 (Tưởng toàn bộ thanh sắt 50.00 g tham gia phản ứng hết):</b> Thanh kim loại được rút ra sau một thời gian ngắn khi mới phản ứng một phần; con số <code>50.00 g</code> chỉ đóng vai trò mốc cân ban đầu để lấy hiệu <code>51.20 − 50.00 = 1.20 g</code>!</li></ul>',
      mindsetHtml: '<p><b>Mở rộng &amp; Tổng quát hóa:</b> Khi nhúng thanh kim loại <code>M</code> (hóa trị <code>n</code>) vào dung dịch muối của kim loại yếu hơn <code>X<sup>m+</sup></code> (<code>mM + nX<sup>m+</sup> ⟶ mM<sup>n+</sup> + nX↓</code>), độ biến thiên khối lượng thanh luôn là <code>Δm = (n·M<sub>X</sub> − m·M<sub>M</sub>) × (n<sub>M pư</sub> ÷ m)</code>: thanh sẽ <b>tăng khối lượng</b> nếu <code>n·M<sub>X</sub> &gt; m·M<sub>M</sub></code> (như <code>Fe → CuSO₄</code>, <code>Cu → AgNO₃</code>), nhưng sẽ <b>giảm khối lượng</b> nếu <code>n·M<sub>X</sub> &lt; m·M<sub>M</sub></code> (như <code>Zn → CuSO₄</code> vì <code>64 &lt; 65</code>, hay <code>Zn → FeSO₄</code> vì <code>56 &lt; 65</code>)!</p>',
      exam2: {
        title: 'Biện Luận Kim Loại Hóa Trị II Qua Hai Thí Nghiệm Một Thanh Giảm – Một Thanh Tăng',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa Hà Nội – Amsterdam & HSG Hóa 9 Cấp Tỉnh / SJChO',
        twistSummary: 'Cùng một kim loại R hóa trị II làm thanh nhẹ đi khi đẩy Cu²⁺ (do M_R > 64) nhưng lại làm thanh nặng lên mạnh khi đẩy Ag⁺ (do M_R < 216).',
        answerUnit: 'g/mol',
        answerTolerance: { value: 65, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập nguyên tử khối của kim loại R (g/mol)...',
        acceptedAnswers: ['65', '65.0', '65,0'],
        statementHtml: `
          <p>Nhúng thanh kim loại <code>R</code> (có hóa trị <code>II</code> không đổi, đứng trước <code>Cu</code> trong dãy hoạt động hóa học) vào dung dịch <code>Cu(NO₃)₂</code>; khi có đúng <code>0.050 mol Cu(NO₃)₂</code> phản ứng thì khối lượng thanh kim loại <b>giảm</b> <code>0.050 g</code>. Ngược lại, nhúng một thanh <code>R</code> giống hệt vào dung dịch <code>AgNO₃</code>; khi có đúng <code>0.100 mol AgNO₃</code> phản ứng thì khối lượng thanh kim loại <b>tăng</b> <code>7.55 g</code> (cho <code>Cu = 64.0, Ag = 108.0</code>; toàn bộ kim loại sinh ra bám hết vào thanh).</p>
          <p>Tính nguyên tử khối của kim loại <code>R</code> (theo đơn vị <code>g/mol</code>).</p>
        `,
        hints: [
          'Ở thí nghiệm 1: <code>R + Cu(NO₃)₂ ⟶ R(NO₃)₂ + Cu↓</code> (tỉ lệ <code>1 : 1</code>). Thanh kim loại bị <b>giảm</b> khối lượng nghĩa là phần <code>R</code> tan ra nặng hơn phần <code>Cu</code> bám vào (<code>M<sub>R</sub> &gt; 64.0</code>): <code>m<sub>giảm</sub> = (M<sub>R</sub> − 64.0) × 0.050 = 0.050 g</code>!',
          'Ở thí nghiệm 2: <code>R + 2AgNO₃ ⟶ R(NO₃)₂ + 2Ag↓</code> (chú ý hệ số cân bằng <code>1 : 2</code>!). Khi <code>0.100 mol AgNO₃</code> phản ứng thì chỉ có <code>0.050 mol R</code> tan ra nhưng có tới <code>0.100 mol Ag</code> bám vào!',
          'Kiểm tra xem cả hai phương trình độc lập ở hai thí nghiệm có cùng cho ra một giá trị nguyên tử khối <code>M<sub>R</sub></code> duy nhất hay không!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Tại sao cùng một thanh kim loại <code>R</code> hóa trị <code>II</code> mà nhúng vào cốc muối đồng lại nhẹ đi, còn nhúng vào cốc muối bạc lại nặng lên? Bí mật nằm ở <b>bảo toàn điện tích trao đổi (<code>2</code> electron cho mỗi nguyên tử <code>R</code>)</b>: để trung hòa điện tích của một nguyên tử <code>R</code> tan ra (nặng <code>M<sub>R</sub></code> gam), ở cốc thứ nhất chỉ có <b><code>1</code> nguyên tử <code>Cu</code></b> (nặng <code>64.0 g/mol</code>) bám vào nên <code>M<sub>R</sub> &gt; 64.0</code> làm thanh hụt khối lượng; trái lại ở cốc thứ hai phải có tới <b><code>2</code> nguyên tử <code>Ag</code></b> (nặng <code>2 × 108.0 = 216.0 g/mol</code>) cùng bám vào để nhận đủ <code>2</code> electron, nên <code>216.0 &gt; M<sub>R</sub></code> làm thanh tăng vọt khối lượng! Việc đề bài cho đồng thời cả hai thí nghiệm tạo nên hệ phương trình tự kiểm chứng tuyệt đẹp và gài bẫy hệ số <code>2</code> của bạc!</p>
          <ol>
            <li><b>Mở khóa 1 (Khoanh vùng bất đẳng thức từ dấu biến thiên khối lượng):</b> Thanh giảm trong <code>Cu(NO₃)₂</code> và tăng trong <code>AgNO₃</code> khóa chặt miền nghiệm <code>64.0 &lt; M<sub>R</sub> &lt; 216.0</code>.</li>
            <li><b>Mở khóa 2 (Giải trực tiếp M<sub>R</sub> từ độ giảm ở cốc Cu(NO₃)₂):</b> Với <code>n(R) = n(Cu(NO₃)₂) = 0.050 mol</code>, phương trình <code>(M<sub>R</sub> − 64.0) × 0.050 = 0.050</code> mở ra ngay <code>M<sub>R</sub> = 65.0 g/mol</code> (Kẽm, <code>Zn</code>).</li>
            <li><b>Mở khóa 3 (Đối chứng độc lập bằng cốc AgNO₃ có hệ số 1 : 2):</b> Với <code>0.100 mol AgNO₃</code> thì <code>n(R) = 0.050 mol</code> và <code>n(Ag) = 0.100 mol</code>, kiểm tra <code>0.100 × 108.0 − 0.050 × 65.0 = 10.80 − 3.25 = 7.55 g</code> khớp 100%!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt dữ kiện hai thí nghiệm &amp; Thiết lập miền điều kiện nguyên tử khối M<sub>R</sub>):</b></p>
          <ul>
            <li>Gọi <code>M<sub>R</sub></code> (<code>g/mol</code>, <code>M<sub>R</sub> &gt; 0</code>) là nguyên tử khối của kim loại <code>R</code> có hóa trị <code>II</code> không đổi, đứng trước <code>Cu</code> và <code>Ag</code> trong dãy hoạt động.</li>
            <li><b>Thí nghiệm 1 (với <code>Cu(NO₃)₂</code>, <code>M<sub>Cu</sub> = 64.0 g/mol</code>):</b> số mol muối phản ứng <code>n₁ = 0.050 mol</code>, thanh kim loại <b>giảm</b> khối lượng <code>Δm<sub>giảm,1</sub> = 0.050 g</code> (tức <code>Δm₁ = −0.050 g</code>).</li>
            <li><b>Thí nghiệm 2 (với <code>AgNO₃</code>, <code>M<sub>Ag</sub> = 108.0 g/mol</code>):</b> số mol muối phản ứng <code>n₂ = 0.100 mol</code>, thanh kim loại <b>tăng</b> khối lượng <code>Δm<sub>tăng,2</sub> = 7.55 g</code> (tức <code>Δm₂ = +7.55 g</code>).</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Ẩn cần tìm là <code>M<sub>R</sub></code> (<code>g/mol</code>) thỏa mãn đồng thời độ hụt <code>0.050 g</code> ở cốc đồng và độ tăng <code>7.55 g</code> ở cốc bạc.</p>

          <p><b>Bước 2 (Viết hai phương trình phản ứng cân bằng điện tích &amp; Lập hệ thức Δm có dấu):</b></p>
          <p>Do <code>R</code> mang hóa trị <code>II</code> trong khi <code>Cu</code> mang hóa trị <code>II</code> và <code>Ag</code> mang hóa trị <code>I</code>, hai phương trình hóa học có tỉ lệ mol khác hẳn nhau:</p>
          <div class="math-block">(1) &nbsp; R(r) + Cu(NO₃)₂(dd) ` + H.rxn('') + ` R(NO₃)₂(dd) + Cu↓ &nbsp;&nbsp;;&nbsp;&nbsp; (2) &nbsp; R(r) + 2AgNO₃(dd) ` + H.rxn('') + ` R(NO₃)₂(dd) + 2Ag↓</div>
          <p>Tính theo số mol muối đã phản ứng ở từng thí nghiệm:</p>
          <ul>
            <li>Ở phản ứng <code>(1)</code>: <code>n<sub>R tan,1</sub> = n<sub>Cu bám</sub> = 0.050 mol</code>. Vì thanh <b>giảm</b> khối lượng nên lượng <code>R</code> tan lớn hơn lượng <code>Cu</code> bám: <code>Δm<sub>giảm,1</sub> = (M<sub>R</sub> − 64.0) × 0.050</code>.</li>
            <li>Ở phản ứng <code>(2)</code>: <code>n<sub>Ag bám</sub> = n(AgNO₃) = 0.100 mol</code>, còn <code>n<sub>R tan,2</sub> = 0.100 ÷ 2 = 0.050 mol</code>. Vì thanh <b>tăng</b> khối lượng nên lượng <code>Ag</code> bám lớn hơn lượng <code>R</code> tan: <code>Δm<sub>tăng,2</sub> = 108.0 × 0.100 − M<sub>R</sub> × 0.050 = (216.0 − M<sub>R</sub>) × 0.050</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Hai phương trình định lượng là <code>0.050 × (M<sub>R</sub> − 64.0) = 0.050</code> và <code>0.050 × (216.0 − M<sub>R</sub>) = 7.55</code>.</p>

          <p><b>Bước 3 (Giải tuần tự từng phương trình &amp; Đối chiếu nghiệm chung duy nhất):</b></p>
          <p>Giải phương trình ở Thí nghiệm 1:</p>
          <div class="math-block">M<sub>R</sub> − 64.0 = ` + H.frac('0.050', '0.050') + ` = 1.0 &nbsp;⟹&nbsp; M<sub>R</sub> = 64.0 + 1.0 = 65.0 g/mol</div>
          <p>Giải độc lập phương trình ở Thí nghiệm 2 để kiểm chứng tính tương thích tuyệt đối:</p>
          <div class="math-block">216.0 − M<sub>R</sub> = ` + H.frac('7.55', '0.050') + ` = 151.0 &nbsp;⟹&nbsp; M<sub>R</sub> = 216.0 − 151.0 = 65.0 g/mol</div>
          <p>Cả hai thí nghiệm đều hội tụ chính xác về cùng một nghiệm duy nhất <code>M<sub>R</sub> = 65.0 g/mol</code>, ứng với kim loại <b>Kẽm (<code>Zn</code>)</b>.</p>
          <p>✅ <b>Chốt Bước 3:</b> Kim loại <code>R</code> là Kẽm (<code>Zn</code>) có nguyên tử khối <code>M<sub>R</sub> = 65 g/mol</code>.</p>

          <p><b>Bước 4 (Kiểm tra vị trí dãy điện hóa, Hóa trị bền &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra tính chất hóa học:</b> Kẽm (<code>Zn = 65 g/mol</code>) có hóa trị <code>II</code> không đổi trong hợp chất và đứng trước cả <code>Cu</code> lẫn <code>Ag</code> trong dãy hoạt động (<code>Zn &gt; Fe &gt; Ni &gt; Sn &gt; Pb &gt; H &gt; Cu &gt; Ag</code>), đẩy được cả hai muối hoàn toàn hợp lý.</li>
            <li><b>Kiểm tra số học trực tiếp:</b> Tan <code>0.050 × 65.0 = 3.25 g Zn</code>, bám <code>0.050 × 64.0 = 3.20 g Cu</code> (giảm <code>0.050 g</code>) hoặc bám <code>0.100 × 108.0 = 10.80 g Ag</code> (tăng <code>10.80 − 3.25 = 7.55 g</code>).</li>
          </ul>
          <p>Vậy nguyên tử khối của kim loại <code>R</code> là <code>65 g/mol</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phát hiện bất biến số mol electron trao đổi giữa hai cốc thí nghiệm):</b></p>
          <p>Ta tính tổng số mol electron trao đổi ở hai thí nghiệm: cốc 1 nhận <code>n<sub>e,1</sub> = 2 × n(Cu²⁺) = 2 × 0.050 = 0.100 mol e</code>; cốc 2 nhận <code>n<sub>e,2</sub> = 1 × n(Ag⁺) = 1 × 0.100 = 0.100 mol e</code>! Vì <code>n<sub>e,1</sub> = n<sub>e,2</sub> = 0.100 mol</code> nên lượng kim loại <code>R</code> bị hòa tan ở cả hai cốc <b>bằng hệt nhau</b> (cùng bằng <code>m<sub>R tan</sub></code> gam ứng với <code>0.050 mol R</code>)!</p>

          <p><b>Bước 2 (Khử trực tiếp m<sub>R tan</sub> và tính nguyên tử khối từ khối lượng kim loại bám):</b></p>
          <p>Tại cốc 1: <code>m<sub>R tan</sub> = m<sub>Cu bám</sub> + 0.050 = 0.050 × 64.0 + 0.050 = 3.20 + 0.050 = 3.25 g</code> (hoặc tại cốc 2: <code>m<sub>R tan</sub> = m<sub>Ag bám</sub> − 7.55 = 0.100 × 108.0 − 7.55 = 10.80 − 7.55 = 3.25 g</code>). Chia cho <code>n<sub>R</sub> = n<sub>e</sub> ÷ 2 = 0.050 mol</code>:</p>
          <div class="math-block">M<sub>R</sub> = ` + H.frac('m<sub>R tan</sub>', 'n<sub>e</sub> ÷ 2') + ` = ` + H.frac('3.25 g', '0.050 mol') + ` = 65.0 g/mol &nbsp;(Kẽm, Zn)</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Tư duy quy về <b>cùng số mol electron trao đổi <code>n<sub>e</sub></code></b> ở Cách 2 cực kỳ mạnh khi giải các bài toán tổng quát mà đề <i>giấu cả số mol muối phản ứng</i> (ví dụ: nhúng 2 thanh <code>R</code> vào 2 cốc có cùng đương lượng muối thấy một thanh giảm <code>0.050 g</code>, một thanh tăng <code>7.55 g</code> ⇒ lấy hiệu <code>Δm₂ − Δm₁ = 7.55 − (−0.050) = 7.60 g = (216 − 64) × n<sub>R</sub> = 152 n<sub>R</sub></code> tìm ngay ra <code>n<sub>R</sub> = 7.60 ÷ 152 = 0.050 mol</code> rồi suy ra <code>M<sub>R</sub> = 65 g/mol</code> dù đề không hề cho số mol!).</p>
        `,
        finalAnswerHtml: 'Kim loại <code>R</code> là kẽm (<code>Zn</code>) có nguyên tử khối <code>M<sub>R</sub> = 65 g/mol</code>.',
        answerCalcHtml: '<code>TN1: 0.050 × (M<sub>R</sub> − 64.0) = 0.050 ⟹ M<sub>R</sub> = 65.0 g/mol; đối chứng TN2: 0.100 × 108.0 − 0.050 × 65.0 = 10.80 − 3.25 = 7.55 g (khớp 100%, R là Zn)</code>.',
        answerVerifyHtml: 'Kiểm chứng bảo toàn electron tại cả hai cốc (<code>n<sub>e</sub> = 0.100 mol ⟹ n<sub>Zn</sub> = 0.050 mol, m<sub>Zn tan</sub> = 3.25 g</code>): cốc đồng bám <code>3.20 g Cu</code> (giảm <code>0.050 g</code>), cốc bạc bám <code>10.80 g Ag</code> (tăng <code>7.55 g</code>).',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy dấu đại số &amp; hệ số hóa trị trong bài toán hai thanh kim loại</div><ul><li><b>Bẫy 1 (Ngược dấu "thanh giảm" thành "thanh tăng" ở Thí nghiệm 1):</b> Viết nhầm <code>64.0 − M<sub>R</sub> = +1.0</code> dẫn tới nghiệm sai <code>M<sub>R</sub> = 63.0 g/mol</code> (không có kim loại hóa trị II đứng trước Cu nào có <code>M = 63</code>, lại mâu thuẫn hoàn toàn với dữ kiện Thí nghiệm 2!).</li><li><b>Bẫy 2 (Quên hệ số 2 trước Ag trong phản ứng R + 2AgNO₃):</b> Lấy sai <code>(108.0 − M<sub>R</sub>) × 0.100 = 7.55</code> suy ra đáp số sai <code>M<sub>R</sub> = 32.5 g/mol</code>! Nhớ rằng <code>R</code> hóa trị <code>II</code> còn <code>Ag</code> chỉ hóa trị <code>I</code> nên <code>1 mol R</code> đẩy được tới <code>2 mol Ag</code> (<code>216.0 g</code>).</li><li><b>Bẫy 3 (Quên kiểm tra điều kiện R đứng trước Cu và hóa trị II bền):</b> Nếu bài toán tương tự giải ra <code>M = 207 (Pb)</code> vẫn hợp lệ (chì đứng trước đồng), nhưng nếu ra <code>M = 201 (Hg)</code> thì phải loại vì thủy ngân đứng sau đồng không đẩy được <code>Cu(NO₃)₂</code>!</li></ul>'
      },
      exam3: {
        title: 'Quy Tắc Thứ Tự Ưu Tiên Oxi Hóa – Khử Khi Cho Hỗn Hợp Mg + Fe Vào AgNO₃ + Cu(NO₃)₂',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa KHTN, Chuyên Lam Sơn & IJSO Quốc Tế',
        twistSummary: 'Khử mạnh nhất (Mg) ưu tiên khử oxi hóa mạnh nhất (Ag⁺) trước; chất rắn cuối cùng gom các kim loại yếu nhất bị đẩy ra (Ag, Cu) và phần Fe còn dư.',
        answerUnit: 'g',
        answerTolerance: { value: 12.4, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập khối lượng chất rắn X thu được (g)...',
        acceptedAnswers: ['12.4', '12.40', '12,4', '12,40'],
        statementHtml: `
          <p>Cho hỗn hợp bột gồm <code>1.20 g Mg</code> (<code>Mg = 24.0</code>, tức <code>0.050 mol</code>) và <code>2.80 g Fe</code> (<code>Fe = 56.0</code>, tức <code>0.050 mol</code>) vào <code>100 mL</code> dung dịch chứa đồng thời <code>AgNO₃ 0.80 M</code> (<code>0.080 mol</code>) và <code>Cu(NO₃)₂ 0.50 M</code> (<code>0.050 mol</code>). Khuấy kỹ cho các phản ứng xảy ra hoàn toàn, sau đó lọc rửa sạch và sấy khô phần không tan thu được chất rắn <code>X</code> (cho <code>Ag = 108.0, Cu = 64.0</code>).</p>
          <p>Tính khối lượng chất rắn <code>X</code> thu được (theo đơn vị <code>g</code>).</p>
        `,
        hints: [
          'Đừng viết 4 phương trình phản ứng rối rắm! Hãy dùng <b>Quy tắc ưu tiên dãy điện hóa + Bảo toàn electron</b>: chất khử mạnh đi vào dung dịch trước (<code>Mg → Mg²⁺</code> rồi mới đến <code>Fe → Fe²⁺</code>), chất oxi hóa mạnh kết tủa ra rắn <code>X</code> trước (<code>Ag⁺ → Ag</code> rồi mới đến <code>Cu²⁺ → Cu</code>).',
          'So sánh tổng số mol electron cần để đẩy sạch cả <code>Ag⁺</code> và <code>Cu²⁺</code> (<code>0.080 × 1 + 0.050 × 2 = 0.180 mol e</code>) với tổng electron tối đa mà <code>Mg</code> và <code>Fe (→ Fe²⁺)</code> có thể nhường (<code>0.050 × 2 + 0.050 × 2 = 0.200 mol e</code>)!',
          'Vì <code>0.200 &gt; 0.180</code> nên cả <code>Ag⁺</code> lẫn <code>Cu²⁺</code> đều kết tủa hết 100%, <code>Mg</code> tan hết còn <code>Fe</code> dư đúng <code>(0.200 − 0.180) ÷ 2 = 0.010 mol</code> nằm lại trong rắn <code>X</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Khi thả hai kim loại (<code>Mg, Fe</code>) vào dung dịch chứa hai muối (<code>AgNO₃, Cu(NO₃)₂</code>), nếu học sinh cố viết từng phương trình phân tử nối tiếp nhau (<code>Mg + 2AgNO₃</code>, rồi <code>Mg dư + Cu(NO₃)₂</code>, rồi <code>Fe + Cu(NO₃)₂ dư</code>...) sẽ mất rất nhiều thời gian và dễ tính nhầm lượng dư chuyển tiếp! Bản chất nhiệt động học của hệ cực kỳ trật tự: ở trạng thái kết thúc hoàn toàn, <b>các kim loại hoạt động mạnh nhất luôn ưu tiên nằm trong dung dịch dưới dạng cation</b> (<code>Mg²⁺</code> trước, rồi đến <code>Fe²⁺</code>), còn <b>các kim loại yếu nhất luôn ưu tiên nằm trong bã rắn <code>X</code></b> (<code>Ag</code> trước, rồi đến <code>Cu</code>, rồi đến phần <code>Fe</code> chưa kịp tan)! Hơn nữa, chừng nào vẫn còn kim loại <code>Fe</code> dư trong rắn <code>X</code> thì tuyệt đối không thể tồn tại muối <code>Fe³⁺</code> trong dung dịch (vì <code>Fe + 2Fe³⁺ ⟶ 3Fe²⁺</code>)!</p>
          <ol>
            <li><b>Mở khóa 1 (Kiểm toán quỹ electron nhận của toàn bộ muối trong dung dịch):</b> Đẩy hết <code>0.080 mol Ag⁺</code> cần <code>0.080 mol e</code> và đẩy hết <code>0.050 mol Cu²⁺</code> cần <code>0.100 mol e</code>, tổng cầu electron là <code>∑n<sub>e nhận max</sub> = 0.180 mol</code>.</li>
            <li><b>Mở khóa 2 (Phân bổ quỹ electron nhường theo thứ tự ưu tiên Mg trước – Fe sau):</b> Toàn bộ <code>0.050 mol Mg</code> tan hết cấp <code>0.100 mol e</code>; phần thiếu <code>0.180 − 0.100 = 0.080 mol e</code> do <code>Fe</code> nhường lên <code>Fe²⁺</code> (<code>0.040 mol Fe</code> tan), để lại <code>0.050 − 0.040 = 0.010 mol Fe</code> dư.</li>
            <li><b>Mở khóa 3 (Cộng thành phần bã rắn X):</b> Rắn <code>X</code> gồm <code>0.080 mol Ag</code>, <code>0.050 mol Cu</code> và <code>0.010 mol Fe</code> dư, nặng <code>8.64 + 3.20 + 0.56 = 12.40 g</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt số mol từng cấu tử &amp; Xếp thứ tự ưu tiên trên dãy điện hóa):</b></p>
          <ul>
            <li><b>Hỗn hợp kim loại ban đầu (chất khử):</b> <code>n(Mg) = 1.20 ÷ 24.0 = 0.050 mol</code>; <code>n(Fe) = 2.80 ÷ 56.0 = 0.050 mol</code>. Thứ tự tính khử giảm dần: <code>Mg &gt; Fe</code> (<code>Mg</code> phản ứng hết trước rồi mới đến <code>Fe</code> nhường <code>2e</code> lên <code>Fe²⁺</code>).</li>
            <li><b>Hỗn hợp ion muối trong <code>0.100 L</code> dung dịch (chất oxi hóa):</b> <code>n(Ag⁺) = 0.100 × 0.80 = 0.080 mol</code>; <code>n(Cu²⁺) = 0.100 × 0.50 = 0.050 mol</code>. Thứ tự tính oxi hóa giảm dần: <code>Ag⁺ &gt; Cu²⁺</code> (<code>Ag⁺</code> bị khử hết trước rồi mới đến <code>Cu²⁺</code>).</li>
            <li>Nguyên tử khối chuẩn: <code>Mg = 24.0, Fe = 56.0, Cu = 64.0, Ag = 108.0 g/mol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Chất khử ưu tiên theo trật tự <code>Mg (0.050 mol) → Fe (0.050 mol)</code>; chất oxi hóa ưu tiên theo trật tự <code>Ag⁺ (0.080 mol) → Cu²⁺ (0.050 mol)</code>.</p>

          <p><b>Bước 2 (So sánh tổng quỹ electron nhường – nhận để định vị điểm dừng phản ứng):</b></p>
          <p>Ta tính tổng số mol electron tối đa mà các ion kim loại trong dung dịch cần nhận để kết tủa sạch hoàn toàn thành kim loại tự do:</p>
          <div class="math-block">Ag⁺ + 1e ` + H.rxn('') + ` Ag↓ &nbsp;;&nbsp; Cu²⁺ + 2e ` + H.rxn('') + ` Cu↓ &nbsp;⟹&nbsp; ∑n<sub>e(muối cần)</sub> = 1 × 0.080 + 2 × 0.050 = 0.180 mol</div>
          <p>So sánh giá trị <code>0.180 mol</code> này với lượng electron do <code>Mg</code> cung cấp và lượng electron tối đa khi <code>Fe</code> lên nấc <code>Fe²⁺</code>:</p>
          <div class="math-block">n<sub>e(Mg max)</sub> = 2 × 0.050 = 0.100 mol &lt; 0.180 mol &lt; n<sub>e(Mg + Fe→Fe²⁺)</sub> = 0.100 + 2 × 0.050 = 0.200 mol</div>
          <ul>
            <li>Bất đẳng thức kẹp <code>0.100 &lt; 0.180 &lt; 0.200</code> khẳng định chắc chắn: (1) cả <code>Ag⁺</code> và <code>Cu²⁺</code> đều bị khử hết <code>100%</code>; (2) <code>Mg</code> tan hết <code>100%</code>; (3) <code>Fe</code> chỉ tan một phần thành <code>Fe²⁺</code> (vẫn còn <code>Fe</code> dư nên không thể sinh <code>Fe³⁺</code>!).</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Chất rắn <code>X</code> chắc chắn gồm toàn bộ <code>Ag</code>, toàn bộ <code>Cu</code> và một phần <code>Fe</code> còn dư.</p>

          <p><b>Bước 3 (Bảo toàn electron tính lượng Fe dư &amp; Cộng khối lượng chất rắn X):</b></p>
          <p>Gọi <code>x</code> (<code>mol</code>) là số mol <code>Fe</code> đã tham gia phản ứng tạo <code>Fe²⁺</code>. Áp dụng Định luật Bảo toàn Electron cho toàn bộ quá trình:</p>
          <div class="math-block">2 × n(Mg) + 2x = 1 × n(Ag⁺) + 2 × n(Cu²⁺) &nbsp;⟺&nbsp; 0.100 + 2x = 0.180 &nbsp;⟹&nbsp; x = 0.040 mol</div>
          <p>Suy ra số mol <code>Fe</code> còn dư nằm lại trong chất rắn <code>X</code> là <code>n(Fe dư) = 0.050 − 0.040 = 0.010 mol</code>. Cộng khối lượng của cả ba kim loại trong chất rắn <code>X</code>:</p>
          <div class="math-block">m<sub>X</sub> = m(Ag) + m(Cu) + m(Fe dư) = 0.080 × 108.0 + 0.050 × 64.0 + 0.010 × 56.0 = 8.64 + 3.20 + 0.56 = 12.40 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Chất rắn <code>X</code> thu được có tổng khối lượng bằng <code>12.40 g</code> (hay <code>12.4 g</code>).</p>

          <p><b>Bước 4 (Thử lại theo từng phương trình nối tiếp tuần tự &amp; Kết luận):</b></p>
          <ul>
            <li><b>Chặng 1:</b> <code>Mg + 2Ag⁺ ⟶ Mg²⁺ + 2Ag↓</code>: <code>0.080 mol Ag⁺</code> hết, tiêu tốn <code>0.040 mol Mg</code>, sinh <code>0.080 mol Ag</code> (còn <code>0.010 mol Mg</code>).</li>
            <li><b>Chặng 2:</b> <code>Mg + Cu²⁺ ⟶ Mg²⁺ + Cu↓</code>: <code>0.010 mol Mg</code> còn lại hết, khử <code>0.010 mol Cu²⁺</code> (còn <code>0.040 mol Cu²⁺</code>).</li>
            <li><b>Chặng 3:</b> <code>Fe + Cu²⁺ ⟶ Fe²⁺ + Cu↓</code>: <code>0.040 mol Cu²⁺</code> còn lại hết, hòa tan <code>0.040 mol Fe</code> (còn dư <code>0.010 mol Fe</code>). Tổng rắn <code>X</code> gồm <code>0.080 mol Ag + 0.050 mol Cu + 0.010 mol Fe = 12.40 g</code> (khớp 100%!).</li>
          </ul>
          <p>Vậy khối lượng chất rắn <code>X</code> thu được là <code>12.4 g</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Điền điện tích vào pha dung dịch từ ion âm khán giả NO₃⁻):</b></p>
          <p>Toàn bộ ion nitrat <code>NO₃⁻</code> không tham gia oxi hóa – khử và nằm nguyên trong dung dịch sau phản ứng với tổng số mol điện tích âm là <code>n(NO₃⁻) = 0.080 × 1 + 0.050 × 2 = 0.180 mol</code>. Theo thứ tự ưu tiên đi vào dung dịch của kim loại mạnh nhất trước: <code>0.050 mol Mg²⁺</code> chiếm trước <code>2 × 0.050 = 0.100 mol</code> điện tích dương; phần điện tích dương còn trống <code>0.180 − 0.100 = 0.080 mol</code> được lấp đầy vừa khít bởi <code>0.080 ÷ 2 = 0.040 mol Fe²⁺</code>!</p>

          <p><b>Bước 2 (Bảo toàn tổng khối lượng phần kim loại giữa Pha Rắn và Pha Dung Dịch):</b></p>
          <p>Tổng khối lượng tất cả các nguyên tố kim loại trong hệ (<code>Mg, Fe, Ag, Cu</code>) trước và sau phản ứng là một hằng số bất biến <code>∑m<sub>KL</sub> = 1.20 + 2.80 + 0.080 × 108.0 + 0.050 × 64.0 = 15.84 g</code>. Chỉ cần lấy tổng này trừ đi phần kim loại đang tan trong dung dịch (<code>0.050 mol Mg²⁺</code> và <code>0.040 mol Fe²⁺</code>):</p>
          <div class="math-block">m<sub>X</sub> = ∑m<sub>KL tổng</sub> − m<sub>KL(trong dd)</sub> = 15.84 − (0.050 × 24.0 + 0.040 × 56.0) = 15.84 − 3.44 = 12.40 g</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Kỹ thuật <b>"Lấp đầy bể điện tích âm <code>NO₃⁻</code> rồi Bảo toàn tổng khối lượng kim loại"</b> ở Cách 2 là tuyệt kỹ số 1 của đội tuyển HSG Quốc gia và IJSO khi bài toán trộn tới 3 kim loại (<code>Al, Mg, Fe</code>) vào 3 muối (<code>AgNO₃, Cu(NO₃)₂, Pb(NO₃)₂</code>) — thay vì tìm lượng dư ở bã rắn, ta tính phần tan trong dung dịch chỉ trên đúng 2 dòng tính!</p>
        `,
        finalAnswerHtml: 'Khối lượng chất rắn <code>X</code> thu được là <code>12.4 g</code> (gồm <code>8.64 g Ag</code>, <code>3.20 g Cu</code> và <code>0.56 g Fe</code> dư).',
        answerCalcHtml: '<code>∑n<sub>e nhận</sub> = 0.080 × 1 + 0.050 × 2 = 0.180 mol = 2 × 0.050 (Mg) + 2 × n(Fe pư) ⟹ n(Fe pư) = 0.040 mol, n(Fe dư) = 0.010 mol ⟹ m<sub>X</sub> = 0.080 × 108 + 0.050 × 64 + 0.010 × 56 = 12.40 g</code>.',
        answerVerifyHtml: 'Kiểm chứng bảo toàn tổng khối lượng kim loại: <code>m<sub>KL đầu</sub> (1.20 + 2.80 + 8.64 + 3.20 = 15.84 g) = m<sub>rắn X</sub> (12.40 g) + m<sub>cation dd</sub> (0.050 × 24 + 0.040 × 56 = 3.44 g)</code> (khớp tuyệt đối 100%).',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Các bẫy kinh điển của bài toán Hỗn hợp Kim loại đẩy Hỗn hợp Muối</div><ul><li><b>Bẫy 1 (Quên cộng lượng Fe còn dư 0.56 g vào chất rắn X):</b> Thí sinh nhẩm thấy cả <code>Ag⁺</code> và <code>Cu²⁺</code> đều bị đẩy hết nên chỉ cộng <code>m(Ag) + m(Cu) = 8.64 + 3.20</code> và điền đáp số sai <code>11.84 g</code> mà quên rằng <code>0.010 mol Fe</code> chưa tan vẫn nằm nguyên trong bã rắn <code>X</code>!</li><li><b>Bẫy 2 (Cho Fe phản ứng trước Mg hoặc cho sắt lên Fe³⁺ khi Fe vẫn còn dư):</b> Nếu viết sai <code>Fe → Fe³⁺ + 3e</code> sẽ tính nhầm số mol <code>Fe</code> tan là <code>0.080 ÷ 3 = 0.0267 mol</code> dẫn tới đáp số sai <code>13.15 g</code>! Nhớ quy tắc bất di bất dịch: có <code>Fe</code> kim loại dư thì dung dịch chỉ có <code>Fe²⁺</code>!</li><li><b>Bẫy 3 (Quên nhân hệ số 2 cho điện tích của Cu²⁺):</b> Tính nhầm <code>∑n<sub>e nhận</sub> = 0.080 + 0.050 = 0.130 mol</code> (quên <code>Cu²⁺</code> nhận <code>2e</code>), dẫn đến tính thừa lượng <code>Fe</code> dư!</li></ul>'
      },
      exam4: {
        title: 'Bẫy Oxi Hóa Nấc Hai Fe²⁺ + Ag⁺ ⟶ Fe³⁺ + Ag↓ Khi AgNO₃ Vượt Tỉ Lệ 2 : 1',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa ĐHSP, Chuyên Phan Bội Châu & Olympic Mendeleev Junior',
        twistSummary: 'Khi tỉ số n(AgNO₃) / n(Fe) = 2.6 nằm giữa 2 và 3, AgNO₃ dư sau nấc 1 tiếp tục oxi hóa một phần Fe(NO₃)₂ lên Fe(NO₃)₃ và kết tủa thêm Ag↓!',
        answerUnit: 'g',
        answerTolerance: { value: 14.04, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập khối lượng kết tủa bạc Ag thu được (g)...',
        acceptedAnswers: ['14.04', '14,04'],
        statementHtml: `
          <p>Cho <code>2.80 g</code> bột sắt (<code>Fe = 56.0</code>, tức <code>0.050 mol</code>) vào bình chứa dung dịch có <code>0.130 mol AgNO₃</code> (<code>Ag = 108.0</code>). Khuấy đều đến khi phản ứng kết thúc hoàn toàn thu được dung dịch chứa hai muối và kết tủa bạc kim loại.</p>
          <p>Tính khối lượng kết tủa bạc <code>Ag</code> thu được (theo đơn vị <code>g</code>).</p>
        `,
        hints: [
          'Cảnh giác cao độ! Sau phản ứng đầu tiên <code>Fe + 2AgNO₃ ⟶ Fe(NO₃)₂ + 2Ag↓</code>, <code>0.050 mol Fe</code> tiêu thụ <code>0.100 mol AgNO₃</code>, nghĩa là vẫn còn dư <code>0.030 mol AgNO₃</code> trong bình!',
          'Khác với <code>Cu²⁺</code>, ion <code>Ag⁺</code> có tính oxi hóa đủ mạnh (<code>E°(Ag⁺/Ag) = +0.80 V &gt; E°(Fe³⁺/Fe²⁺) = +0.77 V</code>) để tiếp tục oxi hóa muối sắt(II) ở nấc thứ hai: <code>Fe(NO₃)₂ + AgNO₃ ⟶ Fe(NO₃)₃ + Ag↓</code>!',
          'Hãy cộng lượng bạc sinh ra ở cả hai nấc (hoặc kiểm tra tỉ số <code>n(Ag⁺) ÷ n(Fe) = 2.60 &lt; 3</code> để thấy toàn bộ <code>0.130 mol Ag⁺</code> đều chuyển hết thành kết tủa <code>Ag</code>!).'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Đây là "cái bẫy huyền thoại" của cặp điện hóa <b>Sắt – Bạc</b> làm rụng điểm hàng loạt thí sinh thi vào 10 Chuyên Hóa! Trong dãy điện hóa chuẩn, cặp <code>Ag⁺/Ag (+0.80 V)</code> nằm ngay bên phải (cao hơn) cả hai cặp của sắt là <code>Fe²⁺/Fe (−0.44 V)</code> <b>VÀ</b> <code>Fe³⁺/Fe²⁺ (+0.77 V)</code>! Vì vậy, phản ứng giữa bột <code>Fe</code> và <code>AgNO₃</code> không dừng lại ở tỉ lệ <code>1 : 2</code> nếu <code>AgNO₃</code> còn dư: ngay khi mảnh sắt kim loại cuối cùng vừa tan hết thành <code>Fe²⁺</code> (tại mốc <code>n(Ag⁺) = 2n(Fe) = 0.100 mol</code>), lượng <code>Ag⁺</code> dư (<code>0.030 mol</code>) lập tức tấn công tiếp ion <code>Fe²⁺</code> theo phản ứng <code>Fe²⁺ + Ag⁺ ⟶ Fe³⁺ + Ag↓</code> cho đến khi <code>Ag⁺</code> cạn sạch (chừng nào tổng <code>n(Ag⁺) ≤ 3n(Fe) = 0.150 mol</code>)! Chi tiết đề bài gợi mở <i>"thu được dung dịch chứa hai muối"</i> chính là hai muối <code>Fe(NO₃)₂</code> còn lại và <code>Fe(NO₃)₃</code> mới sinh, chứ hoàn toàn không còn <code>AgNO₃</code> dư!</p>
          <ol>
            <li><b>Mở khóa 1 (Lập tỉ số định vùng T = n(AgNO₃) ÷ n(Fe)):</b> Tính <code>T = 0.130 ÷ 0.050 = 2.60</code>; vì <code>2 &lt; T &lt; 3</code> nên xảy ra trọn vẹn nấc 1 và một phần nấc 2, toàn bộ <code>Ag⁺</code> hết sạch.</li>
            <li><b>Mở khóa 2 (Theo dõi chi tiết hai nấc tạo kết tủa bạc):</b> Nấc 1 tạo <code>0.100 mol Ag</code> và <code>0.050 mol Fe(NO₃)₂</code>; nấc 2 tiêu thụ hết <code>0.030 mol AgNO₃</code> dư, tạo thêm <code>0.030 mol Ag</code> và biến <code>0.030 mol Fe(NO₃)₂</code> thành <code>Fe(NO₃)₃</code>.</li>
            <li><b>Mở khóa 3 (Tính tổng khối lượng kết tủa Ag):</b> Tổng số mol bạc kết tủa là <code>0.100 + 0.030 = 0.130 mol</code>, nhân với <code>108.0 g/mol</code> chốt <code>14.04 g</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt số mol ban đầu &amp; Xét tỉ số T = n(AgNO₃) / n(Fe)):</b></p>
          <ul>
            <li>Số mol bột sắt ban đầu: <code>n(Fe) = 2.80 ÷ 56.0 = 0.050 mol</code> (<code>M<sub>Fe</sub> = 56.0 g/mol</code>).</li>
            <li>Số mol bạc nitrat ban đầu: <code>n(AgNO₃) = 0.130 mol</code> (<code>M<sub>Ag</sub> = 108.0 g/mol</code>).</li>
            <li>Lập tỉ số mol giữa chất oxi hóa và chất khử: <code>T = n(AgNO₃) ÷ n(Fe) = 0.130 ÷ 0.050 = 2.60</code>. Vì <code>2.00 &lt; T = 2.60 &lt; 3.00</code>, phản ứng diễn ra nối tiếp qua <b>2 giai đoạn</b> tạo hỗn hợp hai muối sắt <code>Fe(NO₃)₂</code> và <code>Fe(NO₃)₃</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Với <code>0.050 mol Fe</code> và <code>0.130 mol AgNO₃</code>, tỉ số <code>T = 2.60 ∈ (2 ; 3)</code> kích hoạt phản ứng oxi hóa nấc hai của <code>Fe²⁺</code>.</p>

          <p><b>Bước 2 (Phân tích định lượng tuần tự hai nấc phản ứng hóa học):</b></p>
          <p><b>Giai đoạn 1 (Bột sắt khử <code>Ag⁺</code> về <code>Ag</code> và lên mức sắt(II)):</b></p>
          <div class="math-block">(1) &nbsp; Fe(r) + 2AgNO₃(dd) ` + H.rxn('') + ` Fe(NO₃)₂(dd) + 2Ag↓</div>
          <ul>
            <li>Vì <code>0.050 &lt; 0.130 ÷ 2</code>, toàn bộ <code>0.050 mol Fe</code> tan hết ở phương trình <code>(1)</code>, tiêu thụ <code>2 × 0.050 = 0.100 mol AgNO₃</code>, sinh ra <code>0.050 mol Fe(NO₃)₂</code> và <code>n₁(Ag) = 0.100 mol</code>.</li>
            <li>Lượng <code>AgNO₃</code> còn dư sau giai đoạn 1 là: <code>n<sub>dư,1</sub>(AgNO₃) = 0.130 − 0.100 = 0.030 mol</code>.</li>
          </ul>
          <p><b>Giai đoạn 2 (<code>AgNO₃</code> dư tiếp tục oxi hóa muối <code>Fe(NO₃)₂</code> lên muối <code>Fe(NO₃)₃</code>):</b></p>
          <div class="math-block">(2) &nbsp; Fe(NO₃)₂(dd) + AgNO₃(dd) ` + H.rxn('') + ` Fe(NO₃)₃(dd) + Ag↓</div>
          <ul>
            <li>So sánh số mol ở phương trình <code>(2)</code>: <code>n(AgNO₃ dư) = 0.030 mol &lt; n(Fe(NO₃)₂) = 0.050 mol</code> nên <code>AgNO₃</code> phản ứng hết hoàn toàn, sinh thêm <code>n₂(Ag) = 0.030 mol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 2:</b> Toàn bộ <code>AgNO₃</code> hết sạch qua hai nấc, dung dịch cuối chứa hai muối là <code>0.020 mol Fe(NO₃)₂</code> và <code>0.030 mol Fe(NO₃)₃</code>.</p>

          <p><b>Bước 3 (Cộng tổng số mol kết tủa bạc &amp; Tính khối lượng m(Ag)):</b></p>
          <p>Tổng số mol kết tủa bạc thu được từ cả hai giai đoạn và khối lượng tương ứng là:</p>
          <div class="math-block">n(Ag) = n₁(Ag) + n₂(Ag) = 0.100 + 0.030 = 0.130 mol &nbsp;⟹&nbsp; m(Ag) = 0.130 × 108.0 = 14.04 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Khối lượng kết tủa bạc kim loại thu được bằng <code>14.04 g</code>.</p>

          <p><b>Bước 4 (Kiểm chứng Bảo toàn electron và Bảo toàn nguyên tố Nitơ &amp; Kết luận):</b></p>
          <ul>
            <li><b>Bảo toàn electron toàn cục:</b> <code>0.020 mol Fe²⁺</code> và <code>0.030 mol Fe³⁺</code> đã nhường tổng cộng <code>2 × 0.020 + 3 × 0.030 = 0.040 + 0.090 = 0.130 mol e</code>, bằng đúng số mol electron mà <code>0.130 mol Ag⁺</code> nhận để tạo <code>0.130 mol Ag↓</code>!</li>
            <li><b>Kiểm tra sự không tồn tại kết tủa khác:</b> Dung dịch cuối chỉ chứa <code>Fe(NO₃)₂</code> và <code>Fe(NO₃)₃</code> đều tan tốt (không có ion <code>Cl⁻</code> nên không có <code>AgCl</code>), kết tủa duy nhất <code>100%</code> là kim loại <code>Ag</code> nặng <code>14.04 g</code>.</li>
          </ul>
          <p>Vậy khối lượng kết tủa bạc <code>Ag</code> thu được là <code>14.04 g</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Thiết lập Quy tắc Trục Ba Miền T = n(Ag⁺) / n(Fe) không cần viết từng nấc):</b></p>
          <p>Một nguyên tử <code>Fe</code> có thể nhường tối đa <code>3</code> electron cho ion <code>Ag⁺</code> (khi lên hết <code>Fe³⁺</code>). Do đó tổng số mol electron tối đa mà <code>0.050 mol Fe</code> có khả năng cung cấp là <code>n<sub>e(Fe max)</sub> = 3 × 0.050 = 0.150 mol</code>, trong khi toàn bộ lượng <code>Ag⁺</code> trong bình chỉ cần tối đa <code>n<sub>e(Ag⁺ max)</sub> = 1 × 0.130 = 0.130 mol</code>!</p>

          <p><b>Bước 2 (Bảo toàn nguyên tố Bạc trực tiếp từ điều kiện n(Ag⁺) ≤ 3n(Fe)):</b></p>
          <p>Vì <code>0.130 mol &lt; 0.150 mol</code>, quỹ electron của sắt dư sức khử sạch <code>100%</code> ion <code>Ag⁺</code> trong dung dịch thành kim loại <code>Ag↓</code>! Áp dụng ngay <b>Bảo toàn nguyên tố Bạc</b> trên một dòng duy nhất:</p>
          <div class="math-block">n(Ag⁺) = 0.130 ≤ 3n(Fe) = 0.150 &nbsp;⟹&nbsp; n(Ag↓) = n(AgNO₃) = 0.130 mol &nbsp;⟹&nbsp; m(Ag) = 0.130 × 108.0 = 14.04 g</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Công thức gọn tổng quát <code>n(Ag↓) = min[n(Ag⁺) ; 3n(Fe)]</code> ở Cách 2 cho phép chốt kết quả bài toán kết tủa bạc trong 3 giây ở mọi miền tỉ lệ <code>T</code>! Riêng khi đề bài hỏi thêm khối lượng từng muối sắt trong dung dịch sau phản ứng thì ta đặt hệ bảo toàn Fe (<code>a + b = 0.050</code>) và bảo toàn e (<code>2a + 3b = 0.130</code>) ra ngay <code>a = 0.020 mol Fe(NO₃)₂, b = 0.030 mol Fe(NO₃)₃</code> tương đương hoàn toàn Cách 1.</p>
        `,
        finalAnswerHtml: 'Khối lượng kết tủa bạc <code>Ag</code> thu được là <code>14.04 g</code> (ứng với <code>0.130 mol Ag</code>).',
        answerCalcHtml: '<code>n(Fe) = 0.050 mol, n(AgNO₃) = 0.130 mol; vì n(Ag⁺) = 0.130 &lt; 3n(Fe) = 0.150 nên Ag⁺ kết tủa hết qua 2 nấc (0.100 + 0.030 = 0.130 mol) ⟹ m(Ag) = 0.130 × 108.0 = 14.04 g</code>.',
        answerVerifyHtml: 'Kiểm chứng thành phần dung dịch hai muối: <code>0.020 mol Fe(NO₃)₂ + 0.030 mol Fe(NO₃)₃</code> có <code>∑n(Fe) = 0.050 mol</code> và <code>∑n(NO₃⁻) = 2(0.020) + 3(0.030) = 0.130 mol = n(Ag↓)</code> (khớp tuyệt đối 100%).',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy "tử thần" của cặp phản ứng Fe + AgNO₃ trong đề Chuyên Hóa</div><ul><li><b>Bẫy 1 (Quên nấc hai Fe²⁺ + Ag⁺ ⟶ Fe³⁺ + Ag↓ — bẫy kinh điển nhất!):</b> Học sinh chỉ viết mỗi phương trình <code>Fe + 2AgNO₃ ⟶ Fe(NO₃)₂ + 2Ag↓</code>, thấy <code>0.050 mol Fe</code> tạo <code>0.100 mol Ag</code> rồi dừng lại và điền đáp số sai <code>10.80 g</code> (ngỡ rằng "hai muối" trong dung dịch là <code>Fe(NO₃)₂</code> và <code>AgNO₃</code> dư — hoàn toàn sai vì hai muối này không thể chung sống hòa bình trong cùng một dung dịch!).</li><li><b>Bẫy 2 (Áp dụng nhầm công thức n(Ag) = 3n(Fe) khi AgNO₃ chưa đủ dư):</b> Nhớ mang máng sắt lên <code>Fe³⁺</code> nên lấy luôn <code>3 × 0.050 × 108.0</code> ra đáp số sai <code>16.20 g</code> mà quên kiểm tra lượng <code>AgNO₃</code> chỉ có <code>0.130 mol &lt; 0.150 mol</code>!</li><li><b>Bẫy 3 (Tưởng Cu(NO₃)₂ dư cũng oxi hóa được Fe²⁺ lên Fe³⁺ như AgNO₃):</b> Chỉ có <code>Ag⁺ (+0.80 V &gt; +0.77 V)</code> mới đưa được <code>Fe²⁺</code> lên <code>Fe³⁺</code>, còn <code>Cu²⁺ (+0.34 V &lt; +0.77 V)</code> dù lấy dư gấp 100 lần cũng chỉ đưa <code>Fe</code> lên dừng ở <code>Fe²⁺</code> mà thôi!</li></ul>'
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 210: PHA CHẾ OLEUM (H₂SO₄·nSO₃), KIM LOẠI – OXIT VỚI H₂SO₄ ĐẶC & BẢO TOÀN AXIT
       ====================================================================== */
    {
      id: 210,
      grade: 2,
      domain: 'analyt',
      curriculumRank: 5.5,
      traditions: ['vn', 'ru_eu', 'eu_cont'],
      topic: 'Chuyên đề 10: Pha Chế Oleum (H₂SO₄·nSO₃), Kim Loại – Oxit Với H₂SO₄ Đặc & Bảo Toàn Axit',
      shortTitle: 'Pha Chế Oleum (H₂SO₄·nSO₃), Kim Loại – Oxit Với H₂SO₄ Đặc & Bảo Toàn Axit',
      title: 'Xác Định Công Thức Oleum H₂SO₄·nSO₃ Qua Phép Chuẩn Độ Trung Hòa Kiềm',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa KHTN, Chuyên Lê Hồng Phong & Vseros Nga (Lớp 9)',
      stars: 4,
      vizId: 'chem_210_oleum_acid',
      vizTitle: 'Bình Pha Chế Oleum (H₂SO₄·nSO₃), Chuẩn Độ Kiềm & Hòa Tan Oxit Trong H₂SO₄ Đặc',
      vizGuideHtml: 'Kéo thanh trượt chỉ số n của oleum hoặc tiến độ hòa tan kim loại – oxit để quan sát phản ứng hợp nước sinh (n + 1)H₂SO₄, điểm tương đương chuẩn độ NaOH và phân bố lưu huỳnh.',
      answerUnit: '',
      answerTolerance: { value: 3, relTol: 0.001, absTol: 0.01 },
      answerPlaceholder: 'Nhập giá trị chỉ số n trong công thức H₂SO₄·nSO₃...',
      acceptedAnswers: ['3'],
      statementHtml: `
        <p>Hòa tan hoàn toàn <code>8.45 g</code> một mẫu oleum có công thức <code>H₂SO₄·nSO₃</code> (<code>H = 1, S = 32, O = 16</code>) vào nước cất được dung dịch axit <code>X</code>. Để trung hòa vừa đủ toàn bộ dung dịch <code>X</code> cần dùng đúng <code>200 mL</code> dung dịch <code>NaOH 1.00 M</code>.</p>
        <p>Xác định giá trị chỉ số <code>n</code> trong công thức oleum <code>H₂SO₄·nSO₃</code>.</p>
      `,
      hints: [
        'Khi cho oleum vào nước, toàn bộ <code>n</code> phân tử <code>SO₃</code> đều kết hợp mãnh liệt với nước tạo thêm <code>n</code> phân tử <code>H₂SO₄</code>: <code>H₂SO₄·nSO₃ + nH₂O ⟶ (n + 1)H₂SO₄</code>!',
        'Từ lượng kiềm trung hòa vừa đủ <code>n(NaOH) = 0.200 × 1.00 = 0.200 mol</code> và tỉ lệ <code>H₂SO₄ + 2NaOH ⟶ Na₂SO₄ + 2H₂O</code>, hãy tính tổng số mol <code>H₂SO₄</code> có trong dung dịch <code>X</code>!',
        'Lập phương trình liên hệ khối lượng oleum: <code>n<sub>oleum</sub> × (98 + 80n) = [0.100 ÷ (n + 1)] × (98 + 80n) = 8.45 g</code> (hoặc quy đổi mẫu oleum thành <code>x mol H₂SO₄</code> và <code>y mol SO₃</code>) để giải tìm <code>n</code>!'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Trong công nghiệp sản xuất axit sunfuric theo phương pháp tiếp xúc, người ta không hấp thụ khí <code>SO₃</code> trực tiếp vào nước (vì tỏa nhiệt quá lớn tạo sương mù axit không ngưng tụ được) mà hấp thụ <code>SO₃</code> vào <code>H₂SO₄ 98%</code> tạo ra chất lỏng sánh bốc khói gọi là <b>oleum</b> <code>H₂SO₄·nSO₃</code>. Về mặt cấu trúc định lượng, <code>1 mol</code> phân tử oleum <code>H₂SO₄·nSO₃</code> (có khối lượng mol <code>M = 98 + 80n g/mol</code>) chứa tổng cộng <b><code>(n + 1)</code> nguyên tử lưu huỳnh ở mức oxi hóa <code>+6</code></b>! Do đó khi pha loãng vào nước cất, nó sinh ra đúng <code>(n + 1) mol H₂SO₄</code> và cần tới <code>2(n + 1) mol NaOH</code> để trung hòa hoàn toàn! Sai lầm chí mạng nhất của học sinh là quên số <code>+1</code> của phân tử <code>H₂SO₄</code> nền sẵn có trong công thức oleum!</p>
        <ol>
          <li><b>Mở khóa 1 (Tính tổng số mol H₂SO₄ sau khi pha oleum vào nước):</b> Từ <code>n(NaOH) = 0.200 L × 1.00 M = 0.200 mol</code> và phản ứng hai nấc hoàn toàn <code>H₂SO₄ + 2NaOH ⟶ Na₂SO₄ + 2H₂O</code>, suy ra dung dịch <code>X</code> chứa <code>n(H₂SO₄)<sub>X</sub> = 0.100 mol</code>.</li>
          <li><b>Mở khóa 2 (Thiết lập tỉ lệ (n + 1) từ phương trình thủy phân oleum):</b> Vì <code>1 mol H₂SO₄·nSO₃</code> tạo <code>(n + 1) mol H₂SO₄</code> nên số mol oleum đem hòa tan là <code>n<sub>oleum</sub> = 0.100 ÷ (n + 1)</code> mol.</li>
          <li><b>Mở khóa 3 (Giải phương trình khối lượng mol trung bình mỗi mắt xích S):</b> Từ <code>(98 + 80n) ÷ (n + 1) = 8.45 ÷ 0.100 = 84.5</code> giải ra ngay <code>n = 3</code> (<code>H₂SO₄·3SO₃</code>).</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Phương trình hợp nước Oleum & Chuẩn độ kiềm ★',
          title: 'Biểu diễn số mol oleum qua hệ số (n + 1) H₂SO₄ sinh ra trong dung dịch X',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt dữ kiện chuẩn độ, Đổi đơn vị chuẩn Lít &amp; Tính phân tử khối chữ của oleum):</b></p>
            <ul>
              <li>Khối lượng mẫu oleum <code>H₂SO₄·nSO₃</code> đem hòa tan: <code>m<sub>oleum</sub> = 8.45 g</code>.</li>
              <li>Khối lượng mol các hợp phần chuẩn (<code>H = 1, S = 32, O = 16</code>): <code>M(H₂SO₄) = 2 × 1 + 32 + 4 × 16 = 98.0 g/mol</code>; <code>M(SO₃) = 32 + 3 × 16 = 80.0 g/mol</code> ⇒ <code>M<sub>oleum</sub> = (98.0 + 80.0n) g/mol</code>.</li>
              <li>Thể tích và nồng độ dung dịch kiềm trung hòa vừa đủ dung dịch <code>X</code>: <code>V<sub>NaOH</sub> = 200 mL = 0.200 L</code>, <code>C<sub>M</sub>(NaOH) = 1.00 M</code> ⇒ <code>n(NaOH) = 0.200 × 1.00 = 0.200 mol</code>.</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Mẫu oleum nặng <code>8.45 g</code> có phân tử khối <code>(98 + 80n) g/mol</code>; lượng kiềm trung hòa vừa đủ là <code>0.200 mol NaOH</code>.</p>

            <p><b>Bước 2 (Viết chuỗi phương trình hợp nước – trung hòa &amp; Lập biểu thức theo n):</b></p>
            <p>Khi hòa tan oleum vào nước cất tạo dung dịch <code>X</code> rồi chuẩn độ vừa đủ bằng dung dịch <code>NaOH</code>, xảy ra hai phản ứng hoàn toàn nối tiếp:</p>
            <div class="math-block">(1) &nbsp; H₂SO₄·nSO₃ + nH₂O ` + H.rxn('') + ` (n + 1)H₂SO₄ &nbsp;&nbsp;;&nbsp;&nbsp; (2) &nbsp; H₂SO₄ + 2NaOH ` + H.rxn('') + ` Na₂SO₄ + 2H₂O</div>
            <p>Từ phương trình trung hòa <code>(2)</code>, tổng số mol axit sunfuric có trong dung dịch <code>X</code> là:</p>
            <div class="math-block">n(H₂SO₄)<sub>X</sub> = ` + H.frac('1', '2') + ` × n(NaOH) = ` + H.frac('0.200', '2') + ` = 0.100 mol</div>
            <p>Thay ngược lên phương trình hợp nước <code>(1)</code>, số mol oleum ban đầu bằng <code>n<sub>oleum</sub> = 0.100 ÷ (n + 1)</code> mol, dẫn tới phương trình khối lượng:</p>
            <div class="math-block">m<sub>oleum</sub> = n<sub>oleum</sub> × M<sub>oleum</sub> = ` + H.frac('0.100', 'n + 1') + ` × (98.0 + 80.0n) = 8.45</div>
            <p>✅ <b>Chốt Bước 2:</b> Thiết lập được phương trình đại số một ẩn <code>0.100 × (98 + 80n) = 8.45 × (n + 1)</code>.</p>

            <p><b>Bước 3 (Biến đổi đại số tuần tự không nhảy bước tìm chỉ số n):</b></p>
            <p>Chia hai vế cho <code>0.100</code> và nhân chéo mẫu số <code>(n + 1)</code> để khai triển bậc nhất theo <code>n</code>:</p>
            <div class="math-block">98.0 + 80.0n = 84.5 × (n + 1) = 84.5n + 84.5</div>
            <p>Chuyển các hạng tử chứa <code>n</code> về một vế và hằng số tự do về vế còn lại:</p>
            <div class="math-block">(84.5 − 80.0)n = 98.0 − 84.5 &nbsp;⟺&nbsp; 4.5n = 13.5 &nbsp;⟹&nbsp; n = ` + H.frac('13.5', '4.5') + ` = 3</div>
            <p>✅ <b>Chốt Bước 3:</b> Chỉ số của lưu huỳnh trioxit trong oleum bằng <code>n = 3</code> (công thức phân tử là <code>H₂SO₄·3SO₃</code>).</p>

            <p><b>Bước 4 (Thử lại từ công thức H₂SO₄·3SO₃ xuôi về thể tích NaOH &amp; Kết luận):</b></p>
            <ul>
              <li><b>Kiểm tra số mol oleum:</b> Với <code>n = 3</code>, <code>M(H₂SO₄·3SO₃) = 98.0 + 3 × 80.0 = 338.0 g/mol</code> ⇒ <code>n<sub>oleum</sub> = 8.45 ÷ 338.0 = 0.0250 mol</code>.</li>
              <li><b>Kiểm tra lượng kiềm chuẩn độ:</b> <code>0.0250 mol H₂SO₄·3SO₃</code> hợp nước sinh ra <code>4 × 0.0250 = 0.100 mol H₂SO₄</code>, tiêu thụ đúng <code>2 × 0.100 = 0.200 mol NaOH</code> (tương ứng <code>200 mL NaOH 1.00 M</code>, khớp tuyệt đối <code>100%</code>!).</li>
            </ul>
            <p>Vậy giá trị chỉ số <code>n</code> trong công thức oleum là <code>3</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Quy đổi tuyến tính thành {H₂SO₄ ; SO₃} & Bảo toàn S',
          title: 'Tách mẫu oleum thành hai cấu tử độc lập x mol H₂SO₄ và y mol SO₃ giải hệ 2×2 siêu tốc',
          bodyHtml: `
            <p><b>Bước 1 (Mô hình hóa quy đổi mẫu oleum thành hai hợp phần H₂SO₄ và SO₃):</b></p>
            <p>Thay vì làm việc với phân thức chứa ẩn <code>(n + 1)</code> ở mẫu số, ta quy đổi trực tiếp <code>8.45 g</code> mẫu oleum <code>H₂SO₄·nSO₃</code> thành hỗn hợp tương đương gồm <code>x</code> (<code>mol</code>) <code>H₂SO₄</code> nền (<code>M = 98.0 g/mol</code>) và <code>y</code> (<code>mol</code>) <code>SO₃</code> tự do (<code>M = 80.0 g/mol</code>). Khi đó chỉ số cần tìm đơn giản là tỉ số <code>n = y ÷ x</code>, và phương trình bảo toàn khối lượng mẫu ban đầu là:</p>
            <div class="math-block">(1) &nbsp; 98.0x + 80.0y = 8.45</div>
            <p>✅ <b>Chốt Bước 1:</b> Mẫu oleum được biểu diễn tuyến tính bởi cặp ẩn số mol <code>(x, y)</code> thỏa mãn <code>98.0x + 80.0y = 8.45</code>.</p>

            <p><b>Bước 2 (Áp dụng Bảo toàn Nguyên tố Lưu huỳnh và Natri tại điểm trung hòa):</b></p>
            <p>Khi dung dịch <code>X</code> được trung hòa vừa đủ bởi <code>n(NaOH) = 0.200 × 1.00 = 0.200 mol</code>, sản phẩm muối duy nhất thu được trong dung dịch là natri sunfat trung hòa <code>Na₂SO₄</code>. Áp dụng <b>Bảo toàn nguyên tố Natri</b> và <b>Bảo toàn nguyên tố Lưu huỳnh</b> xuyên suốt từ mẫu oleum đến muối <code>Na₂SO₄</code>:</p>
            <div class="math-block">n(Na₂SO₄) = ` + H.frac('1', '2') + ` × n(NaOH) = 0.100 mol &nbsp;⟹&nbsp; (2) &nbsp; x + y = ∑n(S) = n(Na₂SO₄) = 0.100</div>
            <p>✅ <b>Chốt Bước 2:</b> Tổng số mol hai hợp phần <code>x + y</code> bằng đúng tổng số mol nguyên tử lưu huỳnh <code>0.100 mol</code>.</p>

            <p><b>Bước 3 (Giải hệ phương trình bậc nhất hai ẩn &amp; Tính tỉ số n = y / x):</b></p>
            <p>Từ phương trình <code>(2)</code> rút <code>80.0x + 80.0y = 8.00</code> rồi lấy phương trình <code>(1)</code> trừ vế theo vế:</p>
            <div class="math-block">(98.0 − 80.0)x = 8.45 − 8.00 &nbsp;⟺&nbsp; 18.0x = 0.45 &nbsp;⟹&nbsp; x = ` + H.frac('0.45', '18.0') + ` = 0.025 mol</div>
            <p>Thay <code>x = 0.025 mol</code> vào <code>x + y = 0.100</code> được <code>y = 0.100 − 0.025 = 0.075 mol</code>. Tỉ số mol giữa <code>SO₃</code> và <code>H₂SO₄</code> trong oleum là:</p>
            <div class="math-block">n = ` + H.frac('y', 'x') + ` = ` + H.frac('0.075 mol', '0.025 mol') + ` = 3</div>
            <p>✅ <b>Chốt Bước 3:</b> Mẫu chứa <code>0.025 mol H₂SO₄</code> liên kết với <code>0.075 mol SO₃</code>, cho chỉ số <code>n = 3</code>.</p>

            <p><b>Bước 4 (Đánh giá sức mạnh của phương pháp Quy đổi &amp; Kết luận):</b></p>
            <p>Phương pháp quy đổi <code>{H₂SO₄ : x ; SO₃ : y}</code> không chỉ loại bỏ hoàn toàn phép biến đổi phân thức mà còn giải quyết gọn ghẽ cả các bài toán <b>oleum thương phẩm trong thực tế công nghiệp</b> nơi <code>n</code> là số thập phân không nguyên (ví dụ <code>H₂SO₄·1.5SO₃</code> hay hỗn hợp hai oleum khác nhau!). Với dữ kiện bài này, chỉ số nguyên xác định được là <code>n = 3</code>.</p>
          `
        },
        {
          tab: 'Cách 3: Bảo toàn khối lượng tìm lượng H₂O cộng hợp vào SO₃',
          title: 'Dùng độ chênh khối lượng giữa H₂SO₄ thu được (9.80 g) và mẫu oleum (8.45 g) để đo trực tiếp số mol SO₃',
          bodyHtml: `
            <p><b>Bước 1 (Tính tổng khối lượng H₂SO₄ nguyên chất có mặt trong dung dịch X):</b></p>
            <p>Từ kết quả chuẩn độ trung hòa bằng <code>0.200 mol NaOH</code> (<code>H₂SO₄ + 2NaOH ⟶ Na₂SO₄ + 2H₂O</code>), dung dịch <code>X</code> chứa chính xác <code>n(H₂SO₄)<sub>X</sub> = 0.100 mol</code>. Quy ra khối lượng axit sunfuric nguyên chất tương ứng (<code>M = 98.0 g/mol</code>):</p>
            <div class="math-block">m(H₂SO₄)<sub>trong X</sub> = 0.100 mol × 98.0 g/mol = 9.80 g</div>
            <p>✅ <b>Chốt Bước 1:</b> Từ <code>8.45 g</code> oleum ban đầu, sau khi hòa vào nước đã sinh ra tới <code>9.80 g H₂SO₄</code> nguyên chất (tương đương độ mạnh axit ảo <code>115.98%</code>!).</p>

            <p><b>Bước 2 (Bảo toàn khối lượng xác định lượng nước đã hóa hợp với gốc SO₃):</b></p>
            <p>Vì sao <code>8.45 g</code> oleum lại biến thành <code>9.80 g H₂SO₄</code>? Phần khối lượng tăng thêm <code>Δm = 9.80 − 8.45 = 1.35 g</code> chính là <b>khối lượng nước cất (<code>H₂O</code>, <code>M = 18.0 g/mol</code>) đã tham gia phản ứng hóa hợp</b> với phần <code>SO₃</code> tự do có trong mẫu oleum (<code>SO₃ + H₂O ⟶ H₂SO₄</code>, tỉ lệ <code>1 : 1</code>)!</p>
            <div class="math-block">m(H₂O<sub>phản ứng</sub>) = m(H₂SO₄)<sub>trong X</sub> − m<sub>oleum</sub> = 9.80 − 8.45 = 1.35 g</div>
            <p>✅ <b>Chốt Bước 2:</b> Đã có đúng <code>1.35 g H₂O</code> kết hợp định lượng <code>1 : 1</code> với toàn bộ lượng <code>SO₃</code> tự do trong mẫu oleum.</p>

            <p><b>Bước 3 (Tính trực tiếp số mol SO₃, số mol H₂SO₄ nền &amp; Lập tỉ số n):</b></p>
            <p>Từ khối lượng nước hóa hợp <code>1.35 g</code>, ta tìm ngay số mol <code>SO₃</code> tự do trong mẫu oleum mà không cần giải bất kỳ phương trình nào:</p>
            <div class="math-block">n(SO₃) = n(H₂O<sub>phản ứng</sub>) = ` + H.frac('1.35 g', '18.0 g/mol') + ` = 0.075 mol</div>
            <p>Trong tổng số <code>0.100 mol H₂SO₄</code> của dung dịch <code>X</code>, có <code>0.075 mol</code> do <code>SO₃</code> mới tạo thành, vậy phần <code>H₂SO₄</code> có sẵn từ đầu trong mẫu oleum là <code>n(H₂SO₄<sub>gốc</sub>) = 0.100 − 0.075 = 0.025 mol</code>, suy ra ngay:</p>
            <div class="math-block">n = ` + H.frac('n(SO₃)', 'n(H₂SO₄<sub>gốc</sub>)') + ` = ` + H.frac('0.075', '0.025') + ` = 3</div>
            <p>✅ <b>Chốt Bước 3:</b> Tỉ lệ <code>n(SO₃) : n(H₂SO₄<sub>gốc</sub>) = 0.075 : 0.025 = 3 : 1</code> khẳng định <code>n = 3</code>.</p>

            <p><b>Bước 4 (Kiểm chứng chéo khối lượng mẫu gốc &amp; Kết luận):</b></p>
            <p>Cộng khối lượng hai thành phần vừa tìm được: <code>0.025 × 98.0 + 0.075 × 80.0 = 2.45 + 6.00 = 8.45 g</code> (trùng khít <code>100%</code> đề bài!). Tư duy dùng <code>Δm = m(H₂SO₄ tổng) − m(oleum) = 18 × n(SO₃)</code> là mẹo nhẩm độc quyền giúp giải bài toán chuẩn độ oleum trong vòng chưa đầy 15 giây!</p>
          `
        }
      ],
      finalAnswerHtml: 'Chỉ số <code>n</code> trong công thức oleum <code>H₂SO₄·nSO₃</code> bằng <code>3</code> (công thức oleum là <code>H₂SO₄·3SO₃</code>).',
      answerCalcHtml: '<code>n(NaOH) = 0.200 × 1.00 = 0.200 mol ⟹ n(H₂SO₄)<sub>X</sub> = 0.100 mol; m(H₂O cộng vào SO₃) = 0.100 × 98.0 − 8.45 = 1.35 g ⟹ n(SO₃) = 1.35 ÷ 18.0 = 0.075 mol, n(H₂SO₄ gốc) = 0.025 mol ⟹ n = 0.075 ÷ 0.025 = 3</code>.',
      answerVerifyHtml: 'Kiểm chứng xuôi với <code>H₂SO₄·3SO₃ (M = 338.0 g/mol)</code>: <code>8.45 ÷ 338.0 = 0.0250 mol</code> oleum sinh ra <code>0.0250 × 4 = 0.100 mol H₂SO₄</code>, trung hòa vừa khít <code>0.200 mol NaOH (200 mL × 1.00 M)</code>.',
      trapHtml: '<div class="trap-title">⚠️ Sai lầm &amp; Bẫy kinh điển khi giải bài toán Chuẩn độ Oleum</div><ul><li><b>Bẫy 1 (Viết thiếu hệ số +1 trong phương trình hợp nước H₂SO₄·nSO₃ ⟶ n H₂SO₄):</b> Quên mất bản thân gốc <code>H₂SO₄</code> nền trong công thức oleum cũng là <code>1</code> phân tử axit nên viết sai thành sinh ra <code>n H₂SO₄</code> thay vì <code>(n + 1) H₂SO₄</code>, dẫn tới phương trình sai <code>(98 + 80n) ÷ n = 84.5</code> (ra nghiệm âm vô lý <code>n = −98 ÷ 4.5</code>!).</li><li><b>Bẫy 2 (Quên hệ số 2 của axit hai nấc H₂SO₄ khi tác dụng với NaOH):</b> Gán nhầm <code>n(H₂SO₄) = n(NaOH) = 0.200 mol</code> thay vì chia đôi (<code>0.100 mol</code>), làm kết quả giải ra bị sai lệch hoàn toàn!</li><li><b>Bẫy 3 (Tính sai phân tử khối SO₃ = 64 thay vì 80):</b> Nhầm lẫn giữa <code>M(SO₂) = 64 g/mol</code> và <code>M(SO₃) = 80 g/mol</code> khi lập biểu thức <code>98 + 80n</code>!</li></ul>',
      mindsetHtml: '<p><b>Mở rộng &amp; Tổng quát hóa:</b> Mọi bài toán về oleum <code>H₂SO₄·nSO₃</code> đều xoay quanh ba bất biến vàng: (1) <b>Bảo toàn Lưu huỳnh:</b> <code>n(H₂SO₄ sau pha) = (n + 1) × n<sub>oleum</sub></code>; (2) <b>Độ tăng khối lượng hợp nước:</b> <code>m(H₂SO₄ sau pha) − m<sub>oleum</sub> = 18n × n<sub>oleum</sub></code>; và (3) <b>Nồng độ axit ảo trên 100%:</b> <code>C* = [98(n + 1) ÷ (98 + 80n)] × 100%</code> (luôn nằm trong khoảng <code>100% &lt; C* &lt; 122.5%</code> vì giới hạn tối đa của <code>SO₃</code> tinh khiết <code>n → ∞</code> là <code>98 ÷ 80 = 122.5%</code>!).</p>',
      exam2: {
        title: 'Quy Tắc Đường Chéo Nồng Độ Ảo Trên 100% Khi Pha Oleum Vào H₂SO₄ Loãng',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa ĐHSP, Chuyên KHTN & Olimpiada Chemiczna Jr (Châu Âu)',
        twistSummary: 'Quy đổi oleum H₂SO₄·2SO₃ (M = 258 g/mol) thành dung dịch H₂SO₄ có nồng độ ảo C* = (294 / 258) × 100% ≈ 113.95% để giải phương trình pha trộn chuẩn xác.',
        answerUnit: 'g',
        answerTolerance: { value: 129, relTol: 0.005, absTol: 0.2 },
        answerPlaceholder: 'Nhập khối lượng oleum H₂SO₄·2SO₃ cần dùng (g)...',
        acceptedAnswers: ['129', '129.0', '129,0'],
        statementHtml: `
          <p>Trong phòng thí nghiệm có sẵn một lọ đựng <code>250 g</code> dung dịch <code>H₂SO₄ 17.0%</code> và một bình oleum <code>H₂SO₄·2SO₃</code> tinh khiết (cho <code>H = 1, S = 32, O = 16</code>, phân tử khối <code>M = 258.0 g/mol</code>).</p>
          <p>Tính khối lượng oleum <code>H₂SO₄·2SO₃</code> cần hòa tan chính xác vào <code>250 g</code> dung dịch <code>H₂SO₄ 17.0%</code> để thu được dung dịch <code>H₂SO₄</code> có nồng độ đúng bằng <code>50.0%</code> (theo đơn vị <code>g</code>).</p>
        `,
        hints: [
          'Cẩn thận! Khi cho <code>m</code> gam oleum <code>H₂SO₄·2SO₃</code> (<code>M = 258.0 g/mol</code>) vào dung dịch axit loãng, <code>SO₃</code> tác dụng với nước có sẵn trong dung dịch tạo thêm <code>H₂SO₄</code>, nên khối lượng chất tan <code>H₂SO₄</code> tăng lên <b>nhiều hơn <code>m</code> gam</b>!',
          'Cứ <code>1 mol</code> (<code>258.0 g</code>) oleum <code>H₂SO₄·2SO₃</code> hợp nước sinh ra đúng <code>3 mol H₂SO₄</code> (<code>3 × 98.0 = 294.0 g H₂SO₄</code>)! Vậy <code>m</code> gam oleum đóng góp <code>(294.0 ÷ 258.0) × m</code> gam chất tan <code>H₂SO₄</code>!',
          'Trong khi đó tổng khối lượng dung dịch sau khi trộn (không có khí thoát ra) đơn giản là <code>m<sub>dd sau</sub> = 250 + m</code>. Lập tỉ số <code>m<sub>ct sau</sub> ÷ m<sub>dd sau</sub> = 0.500</code> để giải tìm <code>m</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Nếu đem pha trộn hai dung dịch <code>H₂SO₄</code> bình thường (ví dụ <code>17%</code> với <code>98%</code>), khối lượng chất tan chỉ cộng đơn thuần mà không có phản ứng hóa học. Nhưng khi pha <b>oleum <code>H₂SO₄·2SO₃</code></b> vào dung dịch <code>H₂SO₄ 17.0%</code> (chứa tới <code>83.0%</code> là nước!), mỗi phân tử oleum lập tức "ăn" bớt <code>2</code> phân tử <code>H₂O</code> của dung dịch loãng để biến thành <code>3</code> phân tử <code>H₂SO₄</code>! Nghĩa là cứ thêm <code>258.0 g</code> oleum vào cốc thì tổng khối lượng cả cốc chỉ tăng đúng <code>258.0 g</code> (theo Định luật Bảo toàn Khối lượng), nhưng khối lượng chất tan <code>H₂SO₄</code> trong cốc lại tăng vọt thêm tới <code>3 × 98.0 = 294.0 g</code> (vì <code>36.0 g</code> nước dung môi đã chuyển hộ khẩu sang thành chất tan <code>H₂SO₄</code>)! Hiểu thấu sự dịch chuyển <i>"dung môi biến thành chất tan"</i> này, bạn sẽ không bao giờ mắc lỗi gán nồng độ oleum bằng <code>100%</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Tính lượng H₂SO₄ sẵn có trong 250 g dung dịch đầu):</b> <code>m₁(H₂SO₄) = 250 × 17.0% = 42.5 g</code> (phần nước là <code>207.5 g</code>, rất dư để thủy phân hết oleum).</li>
            <li><b>Mở khóa 2 (Tính lượng H₂SO₄ sinh ra từ m gam oleum H₂SO₄·2SO₃):</b> Số mol oleum là <code>m ÷ 258.0</code>, sinh ra <code>3 × (m ÷ 258.0)</code> mol <code>H₂SO₄</code>, nặng <code>(294.0 ÷ 258.0)m = (49/43)m</code> gam.</li>
            <li><b>Mở khóa 3 (Lập phương trình nồng độ 50.0% trên tổng khối lượng 250 + m):</b> Giải <code>[42.5 + (49/43)m] ÷ (250 + m) = 0.500</code> ra nghiệm nguyên tuyệt đẹp <code>m = 129 g</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tóm tắt thành phần dung dịch đầu, Phân tử khối oleum &amp; Đặt ẩn khối lượng m):</b></p>
          <ul>
            <li>Dung dịch axit loãng ban đầu: khối lượng <code>m<sub>dd,1</sub> = 250 g</code>, nồng độ <code>C₁ = 17.0%</code> ⇒ Khối lượng <code>H₂SO₄</code> có sẵn là <code>m₁(H₂SO₄) = 250 × 0.170 = 42.5 g</code> (khối lượng nước sẵn có là <code>250 − 42.5 = 207.5 g</code>).</li>
            <li>Oleum đem pha: <code>H₂SO₄·2SO₃</code> có khối lượng mol <code>M<sub>oleum</sub> = 98.0 + 2 × 80.0 = 258.0 g/mol</code>.</li>
            <li>Gọi <code>m</code> (<code>g</code>, <code>m &gt; 0</code>) là khối lượng oleum <code>H₂SO₄·2SO₃</code> cần hòa tan vào <code>250 g</code> dung dịch trên để thu được dung dịch <code>H₂SO₄ 50.0%</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Dung dịch đầu có <code>42.5 g H₂SO₄</code> trong <code>250 g</code> dung dịch; cần thêm <code>m</code> gam oleum (<code>M = 258.0 g/mol</code>), tức <code>n<sub>oleum</sub> = m ÷ 258.0</code> mol.</p>

          <p><b>Bước 2 (Viết phương trình hợp nước của oleum &amp; Thiết lập biểu thức nồng độ 50.0%):</b></p>
          <p>Khi hòa tan oleum vào dung dịch axit loãng, gốc <code>SO₃</code> tác dụng hoàn toàn với nước có trong dung dịch:</p>
          <div class="math-block">H₂SO₄·2SO₃ + 2H₂O ` + H.rxn('') + ` 3H₂SO₄</div>
          <p>Theo phương trình, <code>m ÷ 258.0</code> mol oleum sinh ra <code>3 × (m ÷ 258.0)</code> mol <code>H₂SO₄</code>, có khối lượng là:</p>
          <div class="math-block">m₂(H₂SO₄<sub>từ oleum</sub>) = 3 × ` + H.frac('m', '258.0') + ` × 98.0 = ` + H.frac('294.0', '258.0') + `m = ` + H.frac('49', '43') + `m &nbsp;(g)</div>
          <p>Theo Định luật Bảo toàn Khối lượng (không có chất khí hay kết tủa tách ra), khối lượng dung dịch thu được là <code>m<sub>dd sau</sub> = 250 + m</code> (<code>g</code>). Thiết lập phương trình nồng độ phần trăm <code>C<sub>sau</sub> = 50.0% = 0.500</code>:</p>
          <div class="math-block">` + H.frac('m₁(H₂SO₄) + m₂(H₂SO₄)', 'm<sub>dd sau</sub>') + ` = ` + H.frac('42.5 + (49 ÷ 43)m', '250 + m') + ` = 0.500</div>
          <p>✅ <b>Chốt Bước 2:</b> Phương trình cân bằng nồng độ sau pha chế là <code>42.5 + (49/43)m = 0.500 × (250 + m)</code>.</p>

          <p><b>Bước 3 (Biến đổi đại số tuần tự với phân số tối giản tìm chính xác m):</b></p>
          <p>Khai triển vế phải và gom ẩn <code>m</code> về vế trái (giữ phân số chính xác tuyệt đối không làm tròn sớm):</p>
          <div class="math-block">` + H.frac('49', '43') + `m − ` + H.frac('1', '2') + `m = 125.0 − 42.5 = 82.5 &nbsp;⟺&nbsp; ` + H.frac('98 − 43', '86') + `m = 82.5 &nbsp;⟺&nbsp; ` + H.frac('55', '86') + `m = 82.5</div>
          <p>Giải tìm <code>m</code> từ hệ số phân số <code>55 / 86</code>:</p>
          <div class="math-block">m = ` + H.frac('82.5 × 86', '55') + ` = 1.5 × 86 = 129.0 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Khối lượng oleum <code>H₂SO₄·2SO₃</code> cần hòa tan chính xác bằng <code>129 g</code>.</p>

          <p><b>Bước 4 (Kiểm tra điều kiện dư nước dung môi &amp; Thử lại nồng độ cuối):</b></p>
          <ul>
            <li><b>Kiểm tra lượng nước tham gia thủy phân:</b> <code>n<sub>oleum</sub> = 129.0 ÷ 258.0 = 0.500 mol</code> chỉ cần dùng <code>2 × 0.500 × 18.0 = 18.0 g H₂O</code>, nhỏ hơn rất nhiều so với <code>207.5 g H₂O</code> có sẵn trong dung dịch đầu (còn lại <code>189.5 g H₂O</code> làm dung môi!).</li>
            <li><b>Kiểm tra C% cuối cùng:</b> Tổng <code>m(H₂SO₄) = 42.5 + (3 × 0.500 × 98.0) = 42.5 + 147.0 = 189.5 g</code> trên tổng <code>m<sub>dd</sub> = 250 + 129 = 379.0 g</code> ⇒ <code>C% = (189.5 ÷ 379.0) × 100% = 50.00%</code> (trùng khớp <code>100%</code>!).</li>
          </ul>
          <p>Vậy cần hòa tan chính xác <code>129 g</code> oleum <code>H₂SO₄·2SO₃</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Xác định "Nồng độ H₂SO₄ ảo trên 100%" của oleum H₂SO₄·2SO₃):</b></p>
          <p>Vì cứ <code>258.0 g</code> oleum <code>H₂SO₄·2SO₃</code> khi hợp nước tương đương với <code>3 × 98.0 = 294.0 g H₂SO₄</code> nguyên chất, ta coi oleum này như một "dung dịch <code>H₂SO₄</code> siêu đặc" có nồng độ phần trăm ảo <code>C*</code> vượt trên <code>100%</code>:</p>
          <div class="math-block">C* = ` + H.frac('294.0', '258.0') + ` × 100% = ` + H.frac('4900', '43') + `% &nbsp;(≈ 113.9535%)</div>

          <p><b>Bước 2 (Áp dụng Quy tắc Đường chéo chuẩn xác giữa C₁ = 17.0% và C* = 4900/43 %):</b></p>
          <p>Trộn <code>250 g</code> dung dịch <code>C₁ = 17.0%</code> với <code>m</code> gam chất có <code>C* = (4900/43)%</code> để đạt nồng độ đích <code>C = 50.0%</code>, tỉ lệ khối lượng hai nguồn tỉ lệ nghịch với hiệu nồng độ trên hai nhánh đường chéo:</p>
          <div class="math-block">` + H.frac('m', '250') + ` = ` + H.frac('50.0 − 17.0', '(4900 ÷ 43) − 50.0') + ` = ` + H.frac('33', '2750 ÷ 43') + ` = ` + H.frac('33 × 43', '2750') + ` = ` + H.frac('3 × 43', '250') + ` = ` + H.frac('129', '250') + ` &nbsp;⟹&nbsp; m = 129 g</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Quy tắc <b>Đường chéo Nồng độ ảo <code>C* &gt; 100%</code></b> ở Cách 2 (áp dụng được cho mọi anhidrit axit – bazơ như <code>SO₃</code> có <code>C* = 122.5%</code>, <code>Na₂O</code> pha vào <code>NaOH</code> có <code>C* = 80/62 × 100% = 129.03%</code>!) là công cụ tính nhanh đặc sản của các lớp Chuyên Hóa và đội tuyển Olympic Đông Âu, miễn là luôn giữ phân số <code>4900/43</code> chính xác đến phép tính cuối cùng!</p>
        `,
        finalAnswerHtml: 'Khối lượng oleum <code>H₂SO₄·2SO₃</code> cần hòa tan là <code>129 g</code>.',
        answerCalcHtml: '<code>m₁(H₂SO₄) = 250 × 0.17 = 42.5 g; C*(H₂SO₄·2SO₃) = 294 ÷ 258 = 49/43 ⟹ [42.5 + (49/43)m] ÷ (250 + m) = 0.500 ⟺ (55/86)m = 82.5 ⟹ m = 129 g</code>.',
        answerVerifyHtml: 'Thử lại với <code>129 g = 0.500 mol H₂SO₄·2SO₃</code>: sinh ra <code>1.500 mol = 147.0 g H₂SO₄</code>; tổng <code>m(H₂SO₄) = 42.5 + 147.0 = 189.5 g</code> trong <code>m<sub>dd</sub> = 250 + 129 = 379.0 g</code> cho <code>C% = 189.5 ÷ 379.0 = 50.0%</code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy tính toán kinh điển khi pha chế Oleum vào dung dịch H₂SO₄</div><ul><li><b>Bẫy 1 (Áp dụng đường chéo với nồng độ oleum bằng 100% — sai lầm số 1!):</b> Thấy oleum "nguyên chất" liền đặt <code>C₂ = 100%</code> vào sơ đồ đường chéo: <code>m ÷ 250 = (50 − 17) ÷ (100 − 50) = 33 ÷ 50</code> dẫn tới đáp số sai <code>m = 165 g</code>! Chỉ có <code>H₂SO₄</code> khan mới là <code>100%</code>, còn oleum hợp nước sinh thêm <code>H₂SO₄</code> nên nồng độ ảo đạt tới <code>113.95%</code>!</li><li><b>Bẫy 2 (Cộng thừa khối lượng nước phản ứng 36n vào mẫu số m<sub>dd sau</sub>):</b> Lập sai mẫu số thành <code>250 + m + 36n<sub>oleum</sub></code>! Nước phản ứng với <code>SO₃</code> được trích ngay từ trong <code>250 g</code> dung dịch đầu chứ không phải rót từ bên ngoài vào, nên tổng khối lượng cốc chỉ là <code>250 + m</code>!</li><li><b>Bẫy 3 (Làm tròn sớm C* ≈ 114% ngay giữa chừng):</b> Nếu làm tròn thô <code>4900/43 ≈ 114.0%</code> sẽ ra <code>250 × 33 ÷ 64 = 128.9 g</code> bị lệch mất chữ số chính xác so với nghiệm nguyên <code>129 g</code>!</li></ul>'
      },
      exam3: {
        title: 'Quy Đổi Nguyên Tử & Bảo Toàn Gốc Sunfat Khi Hòa Tan Hỗn Hợp Kim Loại – Oxit',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa KHTN, Chuyên Sư Phạm & HSG Hóa 9 Cấp Tỉnh',
        twistSummary: 'Không cần biết số mol riêng của Fe, FeO hay CuO: tổng số mol gốc SO₄²⁻ đi vào muối sunfat trung hòa luôn bằng đúng n(O_oxit) + n(SO₂)!',
        answerUnit: 'g',
        answerTolerance: { value: 38.4, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập khối lượng muối sunfat khan thu được (g)...',
        acceptedAnswers: ['38.4', '38.40', '38,4', '38,40'],
        statementHtml: `
          <p>Hòa tan hoàn toàn <code>13.12 g</code> hỗn hợp rắn gồm <code>Fe, FeO</code> và <code>CuO</code> (trong đó nguyên tố oxi chiếm <code>1.60 g</code>, tức <code>0.10 mol O</code>) bằng dung dịch <code>H₂SO₄</code> đặc, nóng (lấy dư), thu được <code>0.18 mol</code> khí <code>SO₂</code> (sản phẩm khử duy nhất) và dung dịch chỉ chứa các muối sunfat trung hòa cùng axit dư.</p>
          <p>Tính tổng khối lượng các muối sunfat khan tạo thành sau phản ứng (theo đơn vị <code>g</code>, biết <code>S = 32, O = 16</code>).</p>
        `,
        hints: [
          'Đề có tới 3 chất rắn (<code>Fe, FeO, CuO</code>) và thậm chí không cho nguyên tử khối của <code>Fe, Cu</code>! Điều đó báo hiệu bạn phải dùng <b>Phương pháp Quy đổi nguyên tử <code>{Kim loại ; O}</code></b>: khối lượng phần kim loại là <code>m<sub>KL</sub> = 13.12 − 1.60 = 11.52 g</code>!',
          'Dùng <b>Bảo toàn electron</b>: tổng mol electron mà các kim loại nhường (cũng chính là tổng điện tích dương của cation kim loại trong muối!) bằng tổng mol electron mà nguyên tử <code>O</code> (<code>2n<sub>O</sub></code>) và <code>S⁺⁶ → S⁺⁴</code> (<code>2n<sub>SO₂</sub></code>) nhận vào!',
          'Vì mỗi ion <code>SO₄²⁻</code> (<code>M = 96.0 g/mol</code>) mang điện tích <code>2−</code> nên trong muối sunfat trung hòa: <code>n(SO₄²⁻<sub>muối</sub>) = ½ × ∑n<sub>e(KL nhường)</sub> = n(O) + n(SO₂)</code>! Nhân với <code>96.0</code> rồi cộng vào <code>m<sub>KL</sub></code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Nếu một học sinh cố đặt 3 ẩn <code>a, b, c</code> cho số mol <code>Fe, FeO, CuO</code> sẽ lập tức hoang mang vì đề chỉ cho 3 con số tổng quát (<code>13.12 g</code> hỗn hợp, <code>1.60 g</code> oxi, <code>0.18 mol SO₂</code>) và cố tình không nhắc tới nguyên tử khối của <code>Fe</code> hay <code>Cu</code>! Bí quyết nằm ở cấu trúc phân tử của mọi muối sunfat trung hòa: <code>m<sub>muối sunfat</sub> = m<sub>cation kim loại</sub> + m<sub>SO₄²⁻ tạo muối</sub></code>! Trong đó <code>m<sub>cation kim loại</sub></code> đã biết ngay từ đầu (<code>13.12 − 1.60 = 11.52 g</code>), còn toàn bộ phần điện tích âm của gốc <code>SO₄²⁻</code> trong muối phải cân bằng khít với tổng số electron mà các nguyên tử kim loại đã nhường đi cho hai đối tượng nhận electron là nguyên tử <code>O</code> của oxit (<code>O + 2e ⟶ O²⁻</code>) và lưu huỳnh tạo khí (<code>S⁺⁶ + 2e ⟶ S⁺⁴</code>)! Hai số <code>2</code> triệt tiêu cho điện tích <code>2−</code> của <code>SO₄²⁻</code> sinh ra đẳng thức kim cương của Hóa vô cơ Chuyên Hóa: <b><code>n(SO₄²⁻<sub>muối</sub>) = n(O<sub>oxit</sub>) + n(SO₂)</code></b>!</p>
          <ol>
            <li><b>Mở khóa 1 (Tách khối lượng kim loại nguyên chất khỏi khối lượng oxi):</b> Lấy <code>m<sub>KL</sub> = 13.12 − 1.60 = 11.52 g</code> và số mol nguyên tử oxi <code>n(O) = 1.60 ÷ 16.0 = 0.10 mol</code>.</li>
            <li><b>Mở khóa 2 (Chứng minh công thức gốc sunfat tạo muối qua Bảo toàn e &amp; Điện tích):</b> Tổng điện tích cation bằng <code>∑n<sub>e(KL)</sub> = 2n(O) + 2n(SO₂) = 2 × (0.10 + 0.18) = 0.56 mol</code>, suy ra <code>n(SO₄²⁻<sub>muối</sub>) = 0.56 ÷ 2 = 0.28 mol</code>.</li>
            <li><b>Mở khóa 3 (Ghép khối lượng muối sunfat khan):</b> Cộng <code>m<sub>muối</sub> = 11.52 + 96.0 × 0.28 = 11.52 + 26.88 = 38.40 g</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Quy đổi hỗn hợp đầu thành hai phần {Kim loại ; Nguyên tử O} &amp; Tính số liệu gốc):</b></p>
          <ul>
            <li>Tổng khối lượng hỗn hợp rắn <code>(Fe, FeO, CuO)</code>: <code>m<sub>hh</sub> = 13.12 g</code>; khối lượng nguyên tố oxi trong hỗn hợp: <code>m<sub>O</sub> = 1.60 g</code> (với <code>M<sub>O</sub> = 16.0 g/mol</code>, <code>M<sub>S</sub> = 32.0 g/mol</code> ⇒ <code>M(SO₄²⁻) = 32.0 + 4 × 16.0 = 96.0 g/mol</code>).</li>
            <li>Số mol nguyên tử oxi trong hỗn hợp rắn: <code>n(O) = 1.60 ÷ 16.0 = 0.10 mol</code>.</li>
            <li>Theo Định luật Bảo toàn Khối lượng nguyên tố, tổng khối lượng của các kim loại (<code>Fe</code> và <code>Cu</code>) có trong hỗn hợp là: <code>m<sub>KL</sub> = m<sub>hh</sub> − m<sub>O</sub> = 13.12 − 1.60 = 11.52 g</code>.</li>
            <li>Số mol sản phẩm khử duy nhất thoát ra: <code>n(SO₂) = 0.18 mol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Quy đổi <code>13.12 g</code> hỗn hợp thành <code>11.52 g</code> kim loại <code>(Fe, Cu)</code> và <code>0.10 mol</code> nguyên tử <code>O</code>; khí thoát ra là <code>0.18 mol SO₂</code>.</p>

          <p><b>Bước 2 (Bảo toàn Electron &amp; Bảo toàn Điện tích thiết lập số mol gốc SO₄²⁻ tạo muối):</b></p>
          <p>Khi hòa tan hoàn toàn hỗn hợp quy đổi <code>{Fe, Cu, O}</code> trong <code>H₂SO₄</code> đặc nóng dư, toàn bộ <code>Fe</code> lên <code>Fe³⁺</code> và <code>Cu</code> lên <code>Cu²⁺</code>. Xét quá trình trao đổi electron trên toàn hệ từ trạng thái nguyên tử đơn chất:</p>
          <div class="math-block">KL ` + H.rxn('') + ` KL<sup>k+</sup> + k e &nbsp;&nbsp;;&nbsp;&nbsp; O + 2e ` + H.rxn('') + ` O²⁻ &nbsp;&nbsp;;&nbsp;&nbsp; S⁺⁶ + 2e ` + H.rxn('') + ` S⁺⁴ (SO₂)</div>
          <p>Áp dụng <b>Định luật Bảo toàn Electron</b>, tổng số mol electron mà các nguyên tử kim loại nhường (cũng chính bằng tổng số mol điện tích dương <code>∑q₊n<sub>KL</sub></code> của các cation <code>Fe³⁺, Cu²⁺</code> trong muối sunfat) là:</p>
          <div class="math-block">∑q₊n<sub>KL</sub> = ∑n<sub>e(KL nhường)</sub> = 2 × n(O) + 2 × n(SO₂)</div>
          <p>Trong hỗn hợp muối sunfat trung hòa (<code>Fe₂(SO₄)₃</code> và <code>CuSO₄</code>), tổng điện tích âm của gốc <code>SO₄²⁻</code> (<code>2 × n(SO₄²⁻<sub>muối</sub>)</code>) bằng đúng tổng điện tích dương của cation kim loại:</p>
          <div class="math-block">2 × n(SO₄²⁻<sub>muối</sub>) = 2 × n(O) + 2 × n(SO₂) &nbsp;⟹&nbsp; n(SO₄²⁻<sub>muối</sub>) = n(O) + n(SO₂)</div>
          <p>✅ <b>Chốt Bước 2:</b> Chứng minh chặt chẽ được hệ thức bảo toàn gốc sunfat <code>n(SO₄²⁻<sub>muối</sub>) = n(O) + n(SO₂)</code>.</p>

          <p><b>Bước 3 (Thay số tính số mol SO₄²⁻ tạo muối &amp; Tổng khối lượng muối sunfat khan):</b></p>
          <p>Thay <code>n(O) = 0.10 mol</code> và <code>n(SO₂) = 0.18 mol</code> vào công thức vừa chứng minh:</p>
          <div class="math-block">n(SO₄²⁻<sub>muối</sub>) = 0.10 + 0.18 = 0.28 mol</div>
          <p>Cộng khối lượng phần cation kim loại và khối lượng phần anion sunfat để thu được tổng khối lượng muối sunfat khan:</p>
          <div class="math-block">m<sub>muối khan</sub> = m<sub>KL</sub> + 96.0 × n(SO₄²⁻<sub>muối</sub>) = 11.52 + 96.0 × 0.28 = 11.52 + 26.88 = 38.40 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Tổng khối lượng các muối sunfat khan tạo thành sau phản ứng bằng <code>38.40 g</code> (hay <code>38.4 g</code>).</p>

          <p><b>Bước 4 (Kiểm chứng cụ thể bằng một nghiệm thành phần thực tế &amp; Kết luận):</b></p>
          <ul>
            <li><b>Đối chứng nghiệm thành phần (với <code>Fe = 56.0, Cu = 64.0</code>):</b> Giải hệ <code>b + c = 0.10</code> (mol O), <code>3a + b = 0.36</code> (mol e cho <code>SO₂</code>) và <code>56(a + b) + 64c = 11.52</code> cho nghiệm dương đẹp <code>0.10 mol Fe</code>, <code>0.06 mol FeO</code> và <code>0.04 mol CuO</code>!</li>
            <li><b>Cộng trực tiếp từng muối:</b> Toàn bộ <code>0.16 mol Fe</code> tạo <code>0.08 mol Fe₂(SO₄)₃</code> (<code>0.08 × 400 = 32.00 g</code>) và <code>0.04 mol Cu</code> tạo <code>0.04 mol CuSO₄</code> (<code>0.04 × 160 = 6.40 g</code>) ⇒ tổng <code>32.00 + 6.40 = 38.40 g</code> (khớp <code>100%</code>!).</li>
          </ul>
          <p>Vậy tổng khối lượng muối sunfat khan tạo thành là <code>38.4 g</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Phân chia nhiệm vụ của H⁺ trong bán phản ứng ion – electron):</b></p>
          <p>Xét phần axit <code>H₂SO₄</code> thực sự tham gia phản ứng (gọi là <code>n(H₂SO₄<sub>pư</sub>)</code>, sinh ra <code>2 × n(H₂SO₄<sub>pư</sub>)</code> mol ion <code>H⁺</code>). Toàn bộ ion <code>H⁺</code> phản ứng được chia làm hai nhiệm vụ độc lập để tạo nước: (1) trung hòa oxi trong oxit <code>O<sub>oxit</sub> + 2H⁺ ⟶ H₂O</code> (cần <code>2n<sub>O</sub></code> mol <code>H⁺</code>); và (2) tham gia bán phản ứng khử lưu huỳnh <code>SO₄²⁻ + 4H⁺ + 2e ⟶ SO₂↑ + 2H₂O</code> (cần <code>4n<sub>SO₂</sub></code> mol <code>H⁺</code>)!</p>

          <p><b>Bước 2 (Bảo toàn Lưu huỳnh và Bảo toàn Khối lượng tính thẳng m<sub>muối</sub>):</b></p>
          <p>Từ <code>2 × n(H₂SO₄<sub>pư</sub>) = 2n(O) + 4n(SO₂)</code> suy ra <code>n(H₂SO₄<sub>pư</sub>) = n(O) + 2n(SO₂) = 0.10 + 2(0.18) = 0.46 mol</code> (và <code>n(H₂O) = n(H₂SO₄<sub>pư</sub>) = 0.46 mol</code>). Áp dụng <b>Bảo toàn Khối lượng</b> <code>m<sub>hh</sub> + m(H₂SO₄<sub>pư</sub>) = m<sub>muối</sub> + m(SO₂) + m(H₂O)</code>:</p>
          <div class="math-block">m<sub>muối</sub> = 13.12 + 0.46 × 98.0 − 0.18 × 64.0 − 0.46 × 18.0 = 13.12 + 45.08 − 11.52 − 8.28 = 38.40 g</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Công thức phân bổ proton <code>n(H⁺<sub>pư</sub>) = 2n(O<sub>oxit</sub>) + 4n(SO₂)</code> ở Cách 2 không chỉ kiểm chứng chéo hoàn hảo kết quả <code>38.40 g</code> của Cách 1 mà còn là chìa khóa vạn năng khi đề bài hỏi <b>tổng số mol axit <code>H₂SO₄</code> đã tham gia phản ứng</b> (<code>0.46 mol</code>) hoặc mở rộng sang nhiều sản phẩm khử đồng thời (<code>4n<sub>SO₂</sub> + 8n<sub>S</sub> + 10n<sub>H₂S</sub></code>)!</p>
        `,
        finalAnswerHtml: 'Tổng khối lượng các muối sunfat khan tạo thành là <code>38.4 g</code> (<code>38.40 g</code>).',
        answerCalcHtml: '<code>m<sub>KL</sub> = 13.12 − 1.60 = 11.52 g; n(O) = 1.60 ÷ 16.0 = 0.10 mol; n(SO₄²⁻<sub>muối</sub>) = n(O) + n(SO₂) = 0.10 + 0.18 = 0.28 mol ⟹ m<sub>muối</sub> = 11.52 + 96.0 × 0.28 = 38.40 g</code>.',
        answerVerifyHtml: 'Kiểm chứng Bảo toàn Khối lượng với <code>n(H₂SO₄ pư) = n(H₂O) = 0.10 + 2(0.18) = 0.46 mol</code>: <code>13.12 + 0.46 × 98 = 58.20 g = 38.40 g (muối) + 0.18 × 64 (SO₂) + 0.46 × 18 (H₂O)</code> (khớp tuyệt đối 100%).',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy mất điểm kinh điển khi hòa tan Hỗn hợp Kim loại – Oxit trong H₂SO₄ đặc</div><ul><li><b>Bẫy 1 (Quên cộng lượng gốc SO₄²⁻ đi kèm phần Oxi của oxit):</b> Nhiều học sinh thuộc vẹt công thức của riêng kim loại nguyên chất <code>m<sub>muối</sub> = m<sub>KL</sub> + 96 × n(SO₂)</code> nên tính thiếu phần muối do oxit tạo ra: <code>11.52 + 96 × 0.18 = 28.80 g</code>, hoặc lấy cả khối lượng hỗn hợp cộng vào: <code>13.12 + 96 × 0.18 = 30.40 g</code> (đều sai vì <code>1 mol O</code> nặng <code>16 g</code> bị thay thế bởi <code>1 mol SO₄²⁻</code> nặng <code>96 g</code>!).</li><li><b>Bẫy 2 (Quên trừ khối lượng Oxi 1.60 g khỏi 13.12 g trước khi cộng m(SO₄²⁻)):</b> Đã tính đúng <code>n(SO₄²⁻) = 0.28 mol</code> nhưng lại cộng trực tiếp vào <code>13.12 g</code> thay vì <code>m<sub>KL</sub> = 11.52 g</code>, ra đáp số thừa oxi <code>40.00 g</code>!</li><li><b>Bẫy 3 (Cho FeO không nhường electron hoặc chỉ lên FeSO₄ trong H₂SO₄ đặc nóng dư):</b> Với <code>H₂SO₄</code> đặc nóng <b>lấy dư</b>, mọi hợp chất sắt (<code>Fe, FeO, Fe₃O₄</code>) đều bị oxi hóa kịch trần lên muối sắt(III) <code>Fe₂(SO₄)₃</code>!</li></ul>'
      },
      exam4: {
        title: 'Bẫy Axit H₂SO₄ Đặc Loãng Dần Khi Tác Dụng Với Kẽm Sinh Hỗn Hợp Khí SO₂ Và H₂',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa ĐHSP, Chuyên Lam Sơn & Olympic Hóa Học Quốc Gia THCS',
        twistSummary: 'Khi H₂SO₄ đặc phản ứng vừa hết với Zn làm nồng độ loãng dần thoát cả SO₂ lẫn H₂: tổng mol khí bằng đúng n(Zn), còn tổng mol axit bằng n(ZnSO₄) + n(SO₂)!',
        answerUnit: 'mol',
        answerTolerance: { value: 0.4, relTol: 0.005, absTol: 0.005 },
        answerPlaceholder: 'Nhập tổng số mol H₂SO₄ đã tham gia phản ứng (mol)...',
        acceptedAnswers: ['0.4', '0.40', '0,4', '0,40'],
        statementHtml: `
          <p>Đun nóng <code>16.25 g</code> bột kẽm (<code>Zn = 65.0</code>, tức <code>0.25 mol</code>) với một lượng vừa đủ dung dịch <code>H₂SO₄</code> đặc. Giai đoạn đầu phản ứng thoát ra khí <code>SO₂</code> (<code>M = 64.0 g/mol</code>); khi nồng độ axit trong bình loãng dần thì phản ứng chuyển sang thoát khí <code>H₂</code> (<code>M = 2.0 g/mol</code>). Kết thúc phản ứng, cả kẽm và axit đều vừa hết, thu được muối <code>ZnSO₄</code> duy nhất và hỗn hợp hai khí <code>X</code> (<code>SO₂, H₂</code>) có tỉ khối đối với <code>H₂</code> bằng <code>19.6</code> (<code>M̄<sub>X</sub> = 39.2 g/mol</code>).</p>
          <p>Tính tổng số mol <code>H₂SO₄</code> đã tham gia phản ứng (theo đơn vị <code>mol</code>).</p>
        `,
        hints: [
          'Nhận xét cực hay về Bảo toàn electron: <code>Zn ⟶ Zn²⁺ + 2e</code>, trong khi cả hai quá trình tạo khí <code>S⁺⁶ + 2e ⟶ SO₂</code> và <code>2H⁺ + 2e ⟶ H₂</code> đều nhận đúng <code>2</code> electron cho mỗi phân tử khí! Vậy <code>n(SO₂) + n(H₂) = n(Zn) = 0.25 mol</code>!',
          'Kết hợp tổng số mol khí <code>a + b = 0.25</code> với khối lượng mol trung bình <code>M̄<sub>X</sub> = 19.6 × 2.0 = 39.2 g/mol</code> (tức <code>64.0a + 2.0b = 39.2 × 0.25 = 9.80 g</code>) để giải tìm số mol <code>a = n(SO₂)</code> và <code>b = n(H₂)</code>.',
          'Áp dụng <b>Định luật Bảo toàn Nguyên tố Lưu huỳnh</b> (vì cả <code>Zn</code> lẫn <code>H₂SO₄</code> đều vừa hết!): toàn bộ nguyên tử <code>S</code> trong <code>H₂SO₄</code> ban đầu chỉ đi vào muối <code>ZnSO₄</code> (<code>0.25 mol</code>) và khí <code>SO₂</code> (<code>a</code> mol)!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Đây là hiện tượng thực nghiệm rất thật trong phòng thí nghiệm mà sách giáo khoa cơ bản ít nhắc tới: nếu lấy một lượng hạn chế <code>H₂SO₄</code> đặc đun với kẽm, ban đầu axit đang đặc nên tâm oxi hóa là lưu huỳnh <code>S⁺⁶</code> sinh khí mùi hắc <code>SO₂</code> (tiêu tốn <code>2</code> phân tử <code>H₂SO₄</code> cho <code>1</code> nguyên tử <code>Zn</code> kèm sinh ra <code>2</code> phân tử nước làm loãng dung dịch!). Đến cuối phản ứng, nồng độ axit tụt xuống ngưỡng axit loãng nên ion <code>SO₄²⁻</code> mất khả năng oxi hóa, nhường quyền oxi hóa cho ion <code>H⁺</code> sinh khí <code>H₂</code> (chỉ tiêu tốn <code>1</code> phân tử <code>H₂SO₄</code> cho <code>1</code> nguyên tử <code>Zn</code>)! Vì hệ số tiêu thụ axit ở hai giai đoạn khác nhau (<code>2 : 1</code> so với <code>1 : 1</code>), ta không thể nhân đôi số mol <code>Zn</code> một cách mù quáng mà phải tách chính xác số mol <code>SO₂</code> rồi dùng <b>Bảo toàn Lưu huỳnh <code>n(H₂SO₄) = n(ZnSO₄) + n(SO₂)</code></b>!</p>
          <ol>
            <li><b>Mở khóa 1 (Bảo toàn electron chốt tổng số mol hỗn hợp khí X):</b> Do <code>Zn</code> nhường <code>2e</code> còn <code>SO₂</code> và <code>H₂</code> đều nhận <code>2e</code> trên mỗi phân tử, ta có ngay <code>a + b = n(Zn) = 16.25 ÷ 65.0 = 0.25 mol</code>.</li>
            <li><b>Mở khóa 2 (Giải tỉ khối khí tìm riêng số mol SO₂):</b> Từ <code>M̄<sub>X</sub> = 19.6 × 2.0 = 39.2 g/mol</code>, giải hệ <code>a + b = 0.25</code> và <code>64a + 2b = 9.80</code> được <code>a = n(SO₂) = 0.15 mol</code> và <code>b = n(H₂) = 0.10 mol</code>.</li>
            <li><b>Mở khóa 3 (Bảo toàn nguyên tố Lưu huỳnh chốt tổng mol axit):</b> Vì <code>n(ZnSO₄) = n(Zn) = 0.25 mol</code> nên <code>n(H₂SO₄) = n(ZnSO₄) + n(SO₂) = 0.25 + 0.15 = 0.40 mol</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính số mol kẽm, Khối lượng mol trung bình khí X &amp; Đặt ẩn số mol hai khí):</b></p>
          <ul>
            <li>Số mol bột kẽm tham gia phản ứng hết: <code>n(Zn) = 16.25 ÷ 65.0 = 0.25 mol</code>.</li>
            <li>Gọi <code>a = n(SO₂)</code> và <code>b = n(H₂)</code> (<code>mol</code>, với <code>a, b &gt; 0</code>) lần lượt là số mol của hai khí trong hỗn hợp khí <code>X</code> (<code>M<sub>SO₂</sub> = 64.0 g/mol</code>, <code>M<sub>H₂</sub> = 2.0 g/mol</code>).</li>
            <li>Khối lượng mol trung bình của hỗn hợp khí <code>X</code>: <code>M̄<sub>X</sub> = d<sub>X/H₂</sub> × 2.0 = 19.6 × 2.0 = 39.2 g/mol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Toàn bộ <code>0.25 mol Zn</code> và lượng axit <code>H₂SO₄</code> đều phản ứng vừa hết, tạo muối <code>ZnSO₄</code> duy nhất cùng hỗn hợp khí <code>X (a mol SO₂ ; b mol H₂)</code> có <code>M̄<sub>X</sub> = 39.2 g/mol</code>.</p>

          <p><b>Bước 2 (Áp dụng Bảo toàn Electron &amp; Phương trình tỉ khối lập hệ giải a, b):</b></p>
          <p>Xét các bán phản ứng trao đổi electron diễn ra trong suốt hai giai đoạn đặc và loãng dần:</p>
          <div class="math-block">Zn ` + H.rxn('') + ` Zn²⁺ + 2e &nbsp;&nbsp;;&nbsp;&nbsp; S⁺⁶ + 2e ` + H.rxn('') + ` S⁺⁴ (SO₂) &nbsp;&nbsp;;&nbsp;&nbsp; 2H⁺ + 2e ` + H.rxn('') + ` H₂</div>
          <p>Theo Định luật Bảo toàn Electron: <code>2a + 2b = 2 × n(Zn) = 2 × 0.25 ⟹ a + b = 0.25 mol</code>. Kết hợp với phương trình khối lượng của hỗn hợp khí <code>X</code> (<code>m<sub>X</sub> = M̄<sub>X</sub> × n<sub>X</sub> = 39.2 × 0.25 = 9.80 g</code>), ta có hệ hai phương trình bậc nhất:</p>
          <div class="math-block">(1) &nbsp; a + b = 0.25 &nbsp;&nbsp;&nbsp;&nbsp;và&nbsp;&nbsp;&nbsp;&nbsp; (2) &nbsp; 64.0a + 2.0b = 9.80</div>
          <p>✅ <b>Chốt Bước 2:</b> Hệ phương trình xác định thành phần khí <code>X</code> là <code>a + b = 0.25</code> và <code>64.0a + 2.0b = 9.80</code>.</p>

          <p><b>Bước 3 (Giải hệ tìm số mol từng khí &amp; Bảo toàn Lưu huỳnh tính tổng số mol H₂SO₄):</b></p>
          <p>Nhân phương trình <code>(1)</code> với <code>2.0</code> rồi lấy phương trình <code>(2)</code> trừ vế theo vế:</p>
          <div class="math-block">(64.0 − 2.0)a = 9.80 − 2.0 × 0.25 = 9.30 &nbsp;⟺&nbsp; 62.0a = 9.30 &nbsp;⟹&nbsp; a = ` + H.frac('9.30', '62.0') + ` = 0.15 mol</div>
          <p>Suy ra số mol khí hiđro là <code>b = 0.25 − 0.15 = 0.10 mol</code>. Theo <b>Bảo toàn nguyên tố Kẽm</b>, số mol muối tạo thành là <code>n(ZnSO₄) = n(Zn) = 0.25 mol</code>. Áp dụng <b>Định luật Bảo toàn Nguyên tố Lưu huỳnh</b> cho toàn bộ lượng axit đã phản ứng hết:</p>
          <div class="math-block">n(H₂SO₄<sub>phản ứng</sub>) = n(ZnSO₄) + n(SO₂) = 0.25 + 0.15 = 0.40 mol</div>
          <p>✅ <b>Chốt Bước 3:</b> Đã thoát ra <code>0.15 mol SO₂</code> và <code>0.10 mol H₂</code>; tổng số mol <code>H₂SO₄</code> đã tham gia phản ứng bằng <code>0.40 mol</code>.</p>

          <p><b>Bước 4 (Thử lại theo hai phương trình phân tử riêng biệt &amp; Kết luận):</b></p>
          <ul>
            <li><b>Giai đoạn axit đặc:</b> <code>Zn + 2H₂SO₄(đặc) ⟶ ZnSO₄ + SO₂↑ + 2H₂O</code>: tạo <code>0.15 mol SO₂</code> cần <code>0.15 mol Zn</code> và <code>2 × 0.15 = 0.30 mol H₂SO₄</code>.</li>
            <li><b>Giai đoạn axit loãng dần:</b> <code>Zn + H₂SO₄(loãng) ⟶ ZnSO₄ + H₂↑</code>: tạo <code>0.10 mol H₂</code> cần <code>0.10 mol Zn</code> còn lại và <code>1 × 0.10 = 0.10 mol H₂SO₄</code>.</li>
            <li><b>Kiểm tra tổng hợp:</b> Tổng <code>n(Zn) = 0.15 + 0.10 = 0.25 mol</code>, tổng <code>n(H₂SO₄) = 0.30 + 0.10 = 0.40 mol</code>, tỉ khối khí <code>[(0.15 × 64 + 0.10 × 2) ÷ 0.25] ÷ 2 = 19.6</code> (khớp tuyệt đối <code>100%</code>!).</li>
          </ul>
          <p>Vậy tổng số mol <code>H₂SO₄</code> đã tham gia phản ứng là <code>0.40 mol</code> (hay <code>0.4 mol</code>).</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Dùng Quy tắc Đường chéo tìm ngay tỉ lệ mol n(SO₂) : n(H₂) từ M̄<sub>X</sub> = 39.2):</b></p>
          <p>Áp dụng trực tiếp sơ đồ đường chéo cho hai khí <code>SO₂ (M₁ = 64.0)</code> và <code>H₂ (M₂ = 2.0)</code> có khối lượng mol trung bình <code>M̄<sub>X</sub> = 19.6 × 2.0 = 39.2 g/mol</code>:</p>
          <div class="math-block">` + H.frac('n(SO₂)', 'n(H₂)') + ` = ` + H.frac('39.2 − 2.0', '64.0 − 39.2') + ` = ` + H.frac('37.2', '24.8') + ` = ` + H.frac('3', '2') + `</div>

          <p><b>Bước 2 (Chia tỉ lệ 3 : 2 trên tổng mol khí 0.25 mol &amp; Áp dụng công thức H⁺ tạo khí):</b></p>
          <p>Chia tổng <code>n<sub>X</sub> = n(Zn) = 0.25 mol</code> theo tỉ lệ <code>3 : 2</code> nhẩm ngay <code>n(SO₂) = 0.15 mol</code> và <code>n(H₂) = 0.10 mol</code>! Dùng công thức phân bổ ion <code>H⁺</code> (tạo <code>1 SO₂</code> tốn <code>4 H⁺ = 2 H₂SO₄</code>; tạo <code>1 H₂</code> tốn <code>2 H⁺ = 1 H₂SO₄</code>):</p>
          <div class="math-block">n(H₂SO₄) = 2 × n(SO₂) + 1 × n(H₂) = 2 × 0.15 + 1 × 0.10 = 0.40 mol</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Tổ hợp <b>Đường chéo tỉ khối + Công thức bán phản ứng proton <code>n(H₂SO₄) = 2n(SO₂) + n(H₂)</code></b> ở Cách 2 cho kết quả <code>0.40 mol</code> hoàn toàn độc lập với khối lượng muối và cực kỳ hữu hiệu khi bài toán cho <b>hỗn hợp nhiều kim loại</b> (<code>Mg, Al, Zn</code>) cùng tác dụng với <code>H₂SO₄</code> đặc loãng dần mà đề chỉ cho thông tin của hỗn hợp khí thoát ra!</p>
        `,
        finalAnswerHtml: 'Tổng số mol <code>H₂SO₄</code> đã tham gia phản ứng là <code>0.4 mol</code> (<code>0.40 mol</code>).',
        answerCalcHtml: '<code>n(Zn) = 0.25 mol = n(SO₂) + n(H₂); M̄<sub>X</sub> = 39.2 ⟹ n(SO₂) : n(H₂) = (39.2 − 2) : (64 − 39.2) = 3 : 2 ⟹ n(SO₂) = 0.15 mol, n(H₂) = 0.10 mol ⟹ n(H₂SO₄) = n(ZnSO₄) + n(SO₂) = 0.25 + 0.15 = 0.40 mol</code>.',
        answerVerifyHtml: 'Kiểm chứng miền biên vật lý của số mol axit: nếu chỉ sinh <code>H₂</code> thì tốn <code>0.25 mol H₂SO₄</code>, nếu chỉ sinh <code>SO₂</code> thì tốn <code>0.50 mol H₂SO₄</code>; nghiệm thực tế <code>0.40 mol ∈ (0.25 ; 0.50)</code> và bảo toàn Hiđro <code>0.40 mol H₂SO₄ = 0.30 mol H₂O + 0.10 mol H₂</code> khớp 100%.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy tư duy thường gặp khi H₂SO₄ đặc loãng dần sinh cả SO₂ và H₂</div><ul><li><b>Bẫy 1 (Áp dụng máy móc tỉ lệ 1 : 2 của riêng H₂SO₄ đặc cho toàn bộ Zn):</b> Thấy chữ "<code>H₂SO₄</code> đặc" ở dòng đầu liền lấy ngay <code>n(H₂SO₄) = 2 × n(Zn) = 2 × 0.25 = 0.50 mol</code> mà bỏ qua giai đoạn sau axit loãng chỉ tốn tỉ lệ <code>1 : 1</code>!</li><li><b>Bẫy 2 (Quên cộng lượng lưu huỳnh đã bay đi dưới dạng khí SO₂):</b> Thấy muối duy nhất là <code>ZnSO₄ (0.25 mol)</code> liền kết luận vội <code>n(H₂SO₄) = n(ZnSO₄) = 0.25 mol</code> (quên mất <code>0.15 mol S</code> đã thoát ra khỏi dung dịch thành khí <code>SO₂</code>!).</li><li><b>Bẫy 3 (Quên nhân 2 khi đổi từ tỉ khối d<sub>X/H₂</sub> = 19.6 sang M̄<sub>X</sub>):</b> Đặt nhầm <code>M̄<sub>X</sub> = 19.6 g/mol</code> thay vì <code>19.6 × 2.0 = 39.2 g/mol</code> làm giải sai tỉ lệ mol hai khí!</li></ul>'
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 211: HIĐROCACBON KHÔNG NO (ANKEN–ANKIN), CRĂCKINH, BẢO TOÀN LIÊN KẾT π & KẾT TỦA Ag₂C₂
       ====================================================================== */
    {
      id: 211,
      grade: 2,
      domain: 'org',
      curriculumRank: 7,
      traditions: ['vn', 'ru_eu', 'asia'],
      topic: 'Chuyên đề 11: Hiđrocacbon Không No (Anken–Ankin), Crăckinh, Bảo Toàn Liên Kết π & Kết Tủa Ag₂C₂',
      shortTitle: 'Hiđrocacbon Không No (Anken–Ankin), Crăckinh, Bảo Toàn Liên Kết π & Kết Tủa Ag₂C₂',
      title: 'Dây Chuyền Phân Tích Hỗn Hợp Khí CH₄ – C₂H₄ – C₂H₂ Qua AgNO₃/NH₃ Và Nước Brom',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa KHTN, Chuyên Hà Nội – Amsterdam & IJSO Quốc Tế',
      stars: 3,
      vizId: 'chem_211_unsat_hc',
      vizTitle: 'Dây Chuyền Lọc Tách Ankan–Anken–Ankin, Bảo Toàn Liên Kết π & Lò Crăckinh',
      vizGuideHtml: 'Kéo thanh trượt tiến độ dẫn khí hoặc hiệu suất phản ứng để quan sát sự tạo kết tủa vàng C₂Ag₂, hấp thụ anken vào nước brom và định luật bảo toàn liên kết π.',
      answerUnit: '%',
      answerTolerance: { value: 40, relTol: 0.005, absTol: 0.1 },
      answerPlaceholder: 'Nhập phần trăm thể tích của khí CH₄ trong hỗn hợp X (%)...',
      acceptedAnswers: ['40', '40.0', '40,0'],
      statementHtml: `
        <p>Dẫn từ từ <code>0.250 mol</code> hỗn hợp khí <code>X</code> gồm metan (<code>CH₄</code>), etilen (<code>C₂H₄</code>) và axetilen (<code>C₂H₂</code>) đi qua <b>bình (1)</b> đựng lượng dư dung dịch <code>AgNO₃/NH₃</code> thì thu được <code>12.0 g</code> kết tủa màu vàng nhạt <code>C₂Ag₂</code> (<code>Ag = 108, C = 12</code>, phân tử khối <code>M = 240.0 g/mol</code>). Toàn bộ phần khí đi ra khỏi bình (1) được dẫn tiếp qua <b>bình (2)</b> đựng dung dịch <code>Br₂</code> dư thì thấy khối lượng bình (2) tăng thêm <code>2.80 g</code> (<code>M<sub>C₂H₄</sub> = 28.0 g/mol</code>, giả thiết hơi nước bay theo không đáng kể).</p>
        <p>Tính phần trăm thể tích của khí metan <code>CH₄</code> trong hỗn hợp <code>X</code> ban đầu (theo đơn vị <code>%</code>).</p>
      `,
      hints: [
        'Tại <b>bình (1)</b> chứa <code>AgNO₃/NH₃</code> dư: trong ba khí <code>CH₄, C₂H₄, C₂H₂</code>, chỉ duy nhất <code>C₂H₂</code> (có nối ba đầu mạch <code>H−C≡C−H</code>) phản ứng thế ion bạc tạo kết tủa <code>Ag−C≡C−Ag↓</code> (<code>M = 240.0 g/mol</code>) theo tỉ lệ <code>1 : 1</code>!',
        'Vì <code>C₂H₂</code> đã bị giữ lại hoàn toàn ở bình (1), hỗn hợp khí đi vào <b>bình (2)</b> chỉ còn <code>CH₄</code> và <code>C₂H₄</code>; tại đây chỉ riêng <code>C₂H₄</code> bị nước brom giữ lại nên <code>m(C₂H₄) = Δm<sub>bình 2</sub> = 2.80 g</code>!',
        'Lấy tổng số mol <code>0.250 mol</code> trừ đi số mol <code>C₂H₂</code> và <code>C₂H₄</code> để tìm số mol <code>CH₄</code>; ở cùng điều kiện nhiệt độ và áp suất, phần trăm thể tích khí bằng đúng phần trăm số mol!'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Sơ đồ hai bình rửa khí nối tiếp <b><code>AgNO₃/NH₃</code> (trước) → dung dịch <code>Br₂</code> (sau)</b> là quy trình phân tích định lượng cổ điển nhất của Hóa hữu cơ THCS Chuyên để bóc tách từng lớp hiđrocacbon theo bậc bất bão hòa! Tại sao bắt buộc phải đặt bình <code>AgNO₃/NH₃</code> ở chốt số (1)? Bởi vì thuốc thử Tollens amoniac có tính chọn lọc tuyệt đối: nó chỉ bắt giữ riêng <code>C₂H₂</code> nhờ hai nguyên tử hiđro linh động gắn vào cacbon lai hóa <code>sp</code> (<code>CH≡CH ⟶ C₂Ag₂↓</code>), để cho <code>C₂H₄</code> và <code>CH₄</code> đi qua nguyên vẹn. Sang chốt số (2), nước brom mới bắt giữ nốt <code>C₂H₄</code> nhờ phản ứng cộng mở vòng bromoni vào liên kết đôi (<code>CH₂=CH₂ + Br₂ ⟶ BrCH₂−CH₂Br</code> lỏng nằm lại trong bình), còn ankan no <code>CH₄</code> trơ hoàn toàn thoát ra ngoài! Nếu lỡ đảo ngược bình <code>Br₂</code> lên trước, cả <code>C₂H₄</code> lẫn <code>C₂H₂</code> sẽ cùng lao vào cộng brom làm ta mất trắng dấu vết riêng của từng chất!</p>
        <ol>
          <li><b>Mở khóa 1 (Định lượng C₂H₂ từ kết tủa ở bình 1):</b> Bảo toàn gốc axetilua cho <code>n(C₂H₂) = n(C₂Ag₂) = 12.0 ÷ 240.0 = 0.050 mol</code>.</li>
          <li><b>Mở khóa 2 (Định lượng C₂H₄ từ độ tăng khối lượng bình 2):</b> Toàn bộ <code>2.80 g</code> tăng thêm ở bình brom chính là khối lượng <code>C₂H₄</code> bị giữ lại, suy ra <code>n(C₂H₄) = 2.80 ÷ 28.0 = 0.100 mol</code>.</li>
          <li><b>Mở khóa 3 (Tính số mol CH₄ thoát ra &amp; Đổi sang %V theo định luật Avogadro):</b> <code>n(CH₄) = 0.250 − 0.050 − 0.100 = 0.100 mol</code>, chiếm <code>(0.100 ÷ 0.250) × 100% = 40.0%</code> về thể tích.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Bóc tách chọn lọc tuần tự theo nhóm chức ★',
          title: 'Giải số mol C₂H₂ ở bình AgNO₃/NH₃, số mol C₂H₄ ở bình Br₂ rồi suy ra phần trăm thể tích CH₄',
          bodyHtml: `
            <p><b>Bước 1 (Tóm tắt sơ đồ dẫn khí qua 2 bình &amp; Kiểm tra khối lượng mol chuẩn):</b></p>
            <ul>
              <li>Tổng số mol hỗn hợp khí ban đầu: <code>n<sub>X</sub> = n(CH₄) + n(C₂H₄) + n(C₂H₂) = 0.250 mol</code>.</li>
              <li><b>Tại bình (1) chứa <code>AgNO₃/NH₃</code> dư:</b> thu được kết tủa bạc axetilua <code>C₂Ag₂</code> có <code>M(C₂Ag₂) = 2 × 12.0 + 2 × 108.0 = 240.0 g/mol</code>, khối lượng <code>m<sub>↓</sub> = 12.0 g</code>.</li>
              <li><b>Tại bình (2) chứa dung dịch <code>Br₂</code> dư:</b> độ tăng khối lượng bình là <code>Δm<sub>bình 2</sub> = 2.80 g</code> (với <code>M(C₂H₄) = 28.0 g/mol</code>).</li>
            </ul>
            <p>✅ <b>Chốt Bước 1:</b> Hỗn hợp <code>X (0.250 mol)</code> đi qua hai bình hấp thụ chọn lọc nối tiếp: bình (1) tạo <code>12.0 g C₂Ag₂↓</code> và bình (2) tăng khối lượng <code>2.80 g</code>.</p>

            <p><b>Bước 2 (Viết phương trình phản ứng chọn lọc tại từng bình &amp; Lập công thức số mol):</b></p>
            <p>Khi dẫn hỗn hợp <code>X</code> vào bình (1), chỉ có axetilen <code>C₂H₂</code> phản ứng thế nguyên tử H linh động bằng ion <code>Ag⁺</code> và bị giữ lại hoàn toàn:</p>
            <div class="math-block">CH≡CH + 2AgNO₃ + 2NH₃ ` + H.rxn('') + ` Ag−C≡C−Ag↓ + 2NH₄NO₃ &nbsp;⟹&nbsp; n(C₂H₂) = n(C₂Ag₂)</div>
            <p>Hỗn hợp khí thoát ra khỏi bình (1) gồm <code>CH₄</code> và <code>C₂H₄</code> đi tiếp vào bình (2). Tại đây chỉ có etilen <code>C₂H₄</code> cộng hợp với dung dịch brom tạo dẫn xuất đibrom lỏng không bay hơi nằm lại trong bình, còn <code>CH₄</code> thoát ra ngoài:</p>
            <div class="math-block">CH₂=CH₂ + Br₂(dd) ` + H.rxn('') + ` BrCH₂−CH₂Br(l) &nbsp;⟹&nbsp; m(C₂H₄) = Δm<sub>bình 2</sub> = 2.80 g</div>
            <p>✅ <b>Chốt Bước 2:</b> Xác lập được hai hệ thức độc lập <code>n(C₂H₂) = m<sub>↓</sub> ÷ 240.0</code> và <code>n(C₂H₄) = Δm<sub>bình 2</sub> ÷ 28.0</code>.</p>

            <p><b>Bước 3 (Tính toán số mol từng khí &amp; Phần trăm thể tích của CH₄):</b></p>
            <p>Thay số liệu thực nghiệm tính số mol của <code>C₂H₂</code> và <code>C₂H₄</code>:</p>
            <div class="math-block">n(C₂H₂) = ` + H.frac('12.0', '240.0') + ` = 0.050 mol &nbsp;&nbsp;;&nbsp;&nbsp; n(C₂H₄) = ` + H.frac('2.80', '28.0') + ` = 0.100 mol</div>
            <p>Số mol khí metan <code>CH₄</code> trong hỗn hợp ban đầu là <code>n(CH₄) = 0.250 − 0.050 − 0.100 = 0.100 mol</code>. Theo Định luật Avogadro (đo ở cùng điều kiện nhiệt độ và áp suất, tỉ lệ thể tích bằng đúng tỉ lệ số mol):</p>
            <div class="math-block">%V(CH₄) = %n(CH₄) = ` + H.frac('0.100 mol', '0.250 mol') + ` × 100% = 40.0%</div>
            <p>✅ <b>Chốt Bước 3:</b> Phần trăm thể tích của khí metan <code>CH₄</code> trong hỗn hợp <code>X</code> bằng <code>40%</code> (<code>40.0%</code>).</p>

            <p><b>Bước 4 (Kiểm tra tổng phần trăm thể tích toàn hỗn hợp &amp; Kết luận):</b></p>
            <ul>
              <li><b>Cơ cấu thành phần toàn bộ hỗn hợp X:</b> <code>%V(C₂H₂) = (0.050 ÷ 0.250) × 100% = 20.0%</code>; <code>%V(C₂H₄) = (0.100 ÷ 0.250) × 100% = 40.0%</code>; và <code>%V(CH₄) = 40.0%</code>.</li>
              <li><b>Tổng kiểm toán:</b> <code>20.0% + 40.0% + 40.0% = 100.0%</code> (các nghiệm số mol đều dương đẹp, khớp hoàn toàn thực nghiệm).</li>
            </ul>
            <p>Vậy phần trăm thể tích của khí metan <code>CH₄</code> trong hỗn hợp <code>X</code> ban đầu là <code>40%</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Cân bằng dòng chảy số mol pha khí qua từng nút lọc',
          title: 'Truy vết lưu lượng mol dòng khí suy giảm qua từng chốt chặn: n_vào (0.250) → n_ra1 (0.200) → n_ra2 (0.100)',
          bodyHtml: `
            <p><b>Bước 1 (Thiết lập mô hình cân bằng vật chất dòng khí nối tiếp trong kỹ thuật hóa học):</b></p>
            <p>Trong bài toán dây chuyền nhiều bình hấp thụ mắc nối tiếp, ta xem mỗi bình rửa khí là một <b>nút tách pha</b> làm giảm lưu lượng mol của dòng khí đi một lượng đúng bằng số mol cấu tử bị chuyển sang pha rắn hoặc pha lỏng: <code>n<sub>khí ra</sub> = n<sub>khí vào</sub> − n<sub>bị giữ lại</sub></code>. Dòng khí ban đầu đi vào nút (1) có tổng số mol <code>n₀ = 0.250 mol</code>.</p>
            <p>✅ <b>Chốt Bước 1:</b> Áp dụng phương trình cân bằng nút <code>n<sub>ra,k</sub> = n<sub>vào,k</sub> − Δn<sub>giữ lại,k</sub></code> xuyên suốt hai bình.</p>

            <p><b>Bước 2 (Tính lưu lượng dòng khí thoát ra khỏi Nút 1 — Bình AgNO₃/NH₃ dư):</b></p>
            <p>Tại Nút 1, toàn bộ cấu tử <code>C₂H₂</code> chuyển từ pha khí sang pha kết tủa rắn <code>C₂Ag₂</code> (<code>M = 240.0 g/mol</code>) mà không giải phóng bất kỳ khí mới nào (<code>NH₄NO₃</code> tan hoàn toàn trong nước):</p>
            <div class="math-block">Δn₁ = n(C₂Ag₂) = ` + H.frac('12.0', '240.0') + ` = 0.050 mol &nbsp;⟹&nbsp; n<sub>ra,1</sub> = n₀ − Δn₁ = 0.250 − 0.050 = 0.200 mol</div>
            <p>✅ <b>Chốt Bước 2:</b> Dòng khí rời bình (1) đi vào bình (2) có tổng số mol giảm xuống còn <code>0.200 mol</code> (chỉ gồm <code>C₂H₄</code> và <code>CH₄</code>).</p>

            <p><b>Bước 3 (Tính lưu lượng dòng khí thoát ra khỏi Nút 2 — Bình Br₂ dư &amp; Suy ra %V(CH₄)):</b></p>
            <p>Tại Nút 2, toàn bộ cấu tử không no còn lại là <code>C₂H₄</code> (<code>M = 28.0 g/mol</code>) bị pha lỏng giữ lại làm bình tăng <code>2.80 g</code>, không có khí phụ sinh ra:</p>
            <div class="math-block">Δn₂ = ` + H.frac('2.80', '28.0') + ` = 0.100 mol &nbsp;⟹&nbsp; n<sub>ra,2</sub> = n<sub>ra,1</sub> − Δn₂ = 0.200 − 0.100 = 0.100 mol</div>
            <p>Khí duy nhất thoát ra khỏi đầu cuối bình (2) chính là khí metan tinh khiết <code>CH₄</code> (<code>n(CH₄) = n<sub>ra,2</sub> = 0.100 mol</code>), suy ra ngay phần trăm thể tích:</p>
            <div class="math-block">%V(CH₄) = ` + H.frac('n<sub>ra,2</sub>', 'n₀') + ` × 100% = ` + H.frac('0.100', '0.250') + ` × 100% = 40.0%</div>
            <p>✅ <b>Chốt Bước 3:</b> Dòng khí metan tinh khiết thu được ở đầu ra cuối cùng là <code>0.100 mol</code>, chiếm đúng <code>40%</code> thể tích hỗn hợp đầu.</p>

            <p><b>Bước 4 (Ý nghĩa thực nghiệm trong bài toán Tinh chế khí &amp; Kết luận):</b></p>
            <p>Mô hình dòng chảy ở Cách 2 cho thấy dây chuyền hai bình trên không chỉ dùng để <i>phân tích</i> mà còn chính là <b>sơ đồ tinh chế thu hồi khí metan <code>CH₄</code> tinh khiết có lẫn tạp chất <code>C₂H₄, C₂H₂</code></b> (sau khi qua bình brom chỉ cần làm khô nhẹ là thu được đúng <code>40%</code> thể tích <code>CH₄</code> sạch 100%)!</p>
          `
        },
        {
          tab: 'Cách 3: Phương pháp Phân số mol trực tiếp (f₁ + f₂ + f₃ = 1)',
          title: 'Chuẩn hóa thẳng từng dữ kiện thực nghiệm về tỉ phần thể tích trên tổng 0.250 mol hỗn hợp',
          bodyHtml: `
            <p><b>Bước 1 (Định nghĩa véc-tơ phân số thể tích chuẩn hóa trên hỗn hợp X):</b></p>
            <p>Với hỗn hợp khí lý tưởng ở cùng điều kiện nhiệt độ và áp suất, gọi <code>f₁, f₂, f₃</code> lần lượt là phân số thể tích (cũng chính là phân số mol <code>f<sub>i</sub> = n<sub>i</sub> ÷ n<sub>X</sub></code>) của <code>CH₄</code>, <code>C₂H₄</code> và <code>C₂H₂</code> trong <code>n<sub>X</sub> = 0.250 mol</code> hỗn hợp. Theo tiên đề bảo toàn toàn phần:</p>
            <div class="math-block">f₁ + f₂ + f₃ = 1 &nbsp;&nbsp;⟺&nbsp;&nbsp; %V(CH₄) = 100% × (1 − f₂ − f₃)</div>
            <p>✅ <b>Chốt Bước 1:</b> Đưa bài toán về phép tính phần bù trực tiếp <code>f₁ = 1 − f₂ − f₃</code>.</p>

            <p><b>Bước 2 (Xác định trực tiếp phân số thể tích f₃ của C₂H₂ và f₂ của C₂H₄):</b></p>
            <p>Mỗi mol <code>C₂H₂</code> (tức <code>0.250 × f₃</code> mol trong mẫu) sinh ra <code>240.0 g</code> kết tủa <code>C₂Ag₂</code> ở bình (1), và mỗi mol <code>C₂H₄</code> (tức <code>0.250 × f₂</code> mol trong mẫu) làm bình (2) nặng thêm <code>28.0 g</code>:</p>
            <div class="math-block">0.250 × 240.0 × f₃ = 12.0 &nbsp;⟺&nbsp; 60.0 f₃ = 12.0 &nbsp;&nbsp;;&nbsp;&nbsp; 0.250 × 28.0 × f₂ = 2.80 &nbsp;⟺&nbsp; 7.0 f₂ = 2.80</div>
            <p>✅ <b>Chốt Bước 2:</b> Hai phương trình hệ số cực gọn là <code>60.0 f₃ = 12.0</code> và <code>7.0 f₂ = 2.80</code>.</p>

            <p><b>Bước 3 (Giải nhanh f₃, f₂ và trừ phần bù ra thẳng %V(CH₄)):</b></p>
            <p>Tính hai phân số thể tích của hai hiđrocacbon không no:</p>
            <div class="math-block">f₃ = ` + H.frac('12.0', '60.0') + ` = 0.20 &nbsp;(20.0%) &nbsp;&nbsp;;&nbsp;&nbsp; f₂ = ` + H.frac('2.80', '7.0') + ` = 0.40 &nbsp;(40.0%)</div>
            <p>Thay vào công thức phần bù ở Bước 1 tìm ngay phần trăm thể tích của khí metan <code>CH₄</code>:</p>
            <div class="math-block">f₁ = 1.00 − 0.40 − 0.20 = 0.40 &nbsp;⟹&nbsp; %V(CH₄) = 0.40 × 100% = 40.0%</div>
            <p>✅ <b>Chốt Bước 3:</b> Tỉ lệ thể tích ba khí trong <code>X</code> là <code>CH₄ : C₂H₄ : C₂H₂ = 40% : 40% : 20% = 2 : 2 : 1</code>.</p>

            <p><b>Bước 4 (Kiểm chứng khối lượng mol trung bình của hỗn hợp X &amp; Kết luận):</b></p>
            <p>Từ tỉ lệ phân số mol <code>0.40 : 0.40 : 0.20</code>, ta thậm chí đọc được ngay khối lượng mol trung bình của hỗn hợp đầu là <code>M̄<sub>X</sub> = 0.40 × 16 + 0.40 × 28 + 0.20 × 26 = 6.4 + 11.2 + 5.2 = 22.8 g/mol</code>. Kết quả phần trăm thể tích của <code>CH₄</code> hoàn toàn chắc chắn là <code>40%</code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Phần trăm thể tích của khí metan <code>CH₄</code> trong hỗn hợp <code>X</code> ban đầu là <code>40%</code>.',
      answerCalcHtml: '<code>n(C₂H₂) = n(C₂Ag₂) = 12.0 ÷ 240.0 = 0.050 mol; n(C₂H₄) = Δm<sub>bình 2</sub> ÷ 28.0 = 2.80 ÷ 28.0 = 0.100 mol ⟹ n(CH₄) = 0.250 − 0.050 − 0.100 = 0.100 mol ⟹ %V(CH₄) = (0.100 ÷ 0.250) × 100% = 40%</code>.',
      answerVerifyHtml: 'Kiểm chứng tổng số mol và tỉ lệ thể tích: <code>0.050 mol C₂H₂ (20%) + 0.100 mol C₂H₄ (40%) + 0.100 mol CH₄ (40%) = 0.250 mol (100%)</code>.',
      trapHtml: '<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm Phân tích Hiđrocacbon không no thường gặp</div><ul><li><b>Bẫy 1 (Tính sai phân tử khối kết tủa bạc axetilua C₂Ag₂):</b> Nhiều học sinh quên rằng cả <b>2</b> nguyên tử H trong <code>CH≡CH</code> đều bị thế bởi <code>Ag</code> nên viết sai công thức kết tủa thành <code>C₂HAg (M = 133)</code> thay vì <code>C₂Ag₂ (M = 240)</code>, hoặc cộng nhầm <code>M(C₂Ag₂) = 242</code> (quên trừ 2 nguyên tử H đã tách ra!) dẫn tới số mol sai hoàn toàn!</li><li><b>Bẫy 2 (Tưởng C₂H₂ cũng đi sang bình 2 cộng vào nước brom):</b> Quên mất dung dịch <code>AgNO₃/NH₃</code> ở bình (1) lấy dư đã giữ sạch <code>100%</code> lượng <code>C₂H₂</code>, nên lại cộng thêm khối lượng <code>C₂H₂</code> vào <code>Δm<sub>bình 2</sub> = 2.80 g</code>!</li><li><b>Bẫy 3 (Chia Δm<sub>bình 2</sub> = 2.80 g cho M(Br₂) = 160 thay vì M(C₂H₄) = 28):</b> Độ tăng khối lượng của bình nước brom bằng khối lượng khí <b>từ bên ngoài sục vào bị giữ lại</b> (tức <code>m(C₂H₄)</code>), chứ brom đã nằm sẵn trong bình từ trước khi cân!</li></ul>',
      mindsetHtml: '<p><b>Mở rộng &amp; Tổng quát hóa:</b> Trong thực nghiệm nhận biết và tách hỗn hợp 3 khí <code>Ankan – Anken – Ankin đầu mạch</code>, thứ tự bất di bất dịch luôn là: <b>(1) <code>AgNO₃/NH₃</code> dư</b> (bắt và định lượng ankin đầu mạch qua kết tủa vàng <code>R−C≡C−Ag↓</code>; nếu muốn tái tạo lại ankin tinh khiết chỉ cần cho kết tủa tác dụng với dung dịch <code>HCl</code>!) ⟶ <b>(2) Dung dịch <code>Br₂</code> dư</b> (bắt và định lượng anken qua <code>Δm<sub>bình tăng</sub></code>) ⟶ <b>(3) Khí thoát ra</b> là ankan tinh khiết!</p>',
      exam2: {
        title: 'Định Luật Bảo Toàn Liên Kết π & Bảo Toàn Khối Lượng Khí Qua Xúc Tác Ni, t°',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa ĐHSP, Chuyên KHTN & Vseros Nga (Lớp 9)',
        twistSummary: 'Hỗn hợp Y sau nung Ni chứa tới 7 chất chưa biết hiệu suất từng chất, nhưng độ giảm số mol khí n_X − n_Y chính là n(H₂ pư), còn n(H₂ pư) + n(Br₂ pư) luôn bằng tổng mol liên kết π ban đầu!',
        answerUnit: 'mol',
        answerTolerance: { value: 0.25, relTol: 0.005, absTol: 0.005 },
        answerPlaceholder: 'Nhập số mol Br₂ tối đa đã phản ứng (mol)...',
        acceptedAnswers: ['0.25', '0,25'],
        statementHtml: `
          <p>Nung nóng hỗn hợp khí <code>X</code> gồm <code>0.15 mol</code> axetilen <code>C₂H₂</code> (<code>M = 26.0 g/mol</code>), <code>0.20 mol</code> propen <code>C₃H₆</code> (<code>M = 42.0 g/mol</code>) và <code>0.45 mol H₂</code> (<code>M = 2.0 g/mol</code>) trong bình kín có bột <code>Ni</code> làm xúc tác một thời gian, thu được hỗn hợp khí <code>Y</code> có tỉ khối đối với <code>H₂</code> bằng <code>12.0</code> (<code>M̄<sub>Y</sub> = 24.0 g/mol</code>). Dẫn toàn bộ hỗn hợp <code>Y</code> sục chậm qua bình đựng dung dịch <code>Br₂</code> dư để các phản ứng cộng xảy ra hoàn toàn.</p>
          <p>Tính số mol <code>Br₂</code> tối đa đã phản ứng trong bình (theo đơn vị <code>mol</code>).</p>
        `,
        hints: [
          'Đừng cố tính xem có bao nhiêu <code>C₂H₄, C₂H₆, C₃H₈</code> trong hỗn hợp <code>Y</code> vì phản ứng dừng "một thời gian" có vô số tổ hợp trung gian nhưng tất cả đều cho cùng một đáp số <code>n(Br₂)</code>!',
          'Dùng <b>Bảo toàn Khối lượng cho pha khí</b>: <code>m<sub>Y</sub> = m<sub>X</sub> = 0.15 × 26 + 0.20 × 42 + 0.45 × 2 = 13.20 g</code>. Chia cho <code>M̄<sub>Y</sub> = 24.0 g/mol</code> tìm được tổng số mol <code>n<sub>Y</sub></code>, và nhớ quy luật vàng: <code>n(H₂ phản ứng) = n<sub>X</sub> − n<sub>Y</sub></code>!',
          'Áp dụng <b>Định luật Bảo toàn Liên kết <code>π</code></b>: tổng mol liên kết <code>π</code> ban đầu là <code>2 × n(C₂H₂) + 1 × n(C₃H₆) = 0.50 mol</code>; phần liên kết <code>π</code> chưa bị <code>H₂</code> phá vỡ sẽ bị <code>Br₂</code> phá vỡ nốt: <code>n(H₂ pư) + n(Br₂ pư) = ∑n<sub>π(X)</sub></code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Đây là tuyệt phẩm tư duy bất biến bậc nhất của Hóa hữu cơ lớp 9 Chuyên! Khi nung <code>C₂H₂, C₃H₆</code> và <code>H₂</code> với bột <code>Ni</code> chỉ "một thời gian", hỗn hợp <code>Y</code> có thể chứa tới <b>6–7 chất khí hỗn độn</b> (<code>C₂H₂</code> dư, <code>C₂H₄</code> trung gian, <code>C₂H₆</code>, <code>C₃H₆</code> dư, <code>C₃H₈</code> và <code>H₂</code> dư) mà không hề biết hiệu suất riêng của từng phản ứng! Thế nhưng có <b>hai định luật bất biến</b> khóa chặt toàn bộ hệ: (1) Mỗi phân tử <code>H₂</code> khi cộng vào bất kỳ liên kết đôi hay ba nào cũng "biến mất" vào bộ khung hiđrocacbon làm tổng số phân tử khí tự do giảm đi đúng <code>1</code> đơn vị, nên <code>n(H₂ phản ứng) = n<sub>X</sub> − n<sub>Y</sub></code>; (2) Mỗi liên kết <code>π</code> trong <code>X</code> (<code>C₂H₂</code> có <code>2π</code>, propen <code>C₃H₆</code> có <code>1π</code>) cuối cùng đều được bão hòa trọn vẹn hoặc bởi <code>1</code> phân tử <code>H₂</code> (trong lò <code>Ni</code>) hoặc bởi <code>1</code> phân tử <code>Br₂</code> (trong bình nước brom), nghĩa là <b><code>n(H₂ pư) + n(Br₂ pư) = ∑n<sub>π ban đầu</sub></code></b>!</p>
          <ol>
            <li><b>Mở khóa 1 (Bảo toàn khối lượng tìm tổng số mol khí Y sau nung):</b> Tính <code>n<sub>X</sub> = 0.15 + 0.20 + 0.45 = 0.80 mol</code> và <code>m<sub>Y</sub> = m<sub>X</sub> = 3.90 + 8.40 + 0.90 = 13.20 g</code>; chia cho <code>M̄<sub>Y</sub> = 12.0 × 2.0 = 24.0 g/mol</code> được <code>n<sub>Y</sub> = 0.55 mol</code>.</li>
            <li><b>Mở khóa 2 (Suy ra số mol H₂ đã cộng vào liên kết π):</b> Độ hụt số mol khí cho ngay <code>n(H₂ pư) = n<sub>X</sub> − n<sub>Y</sub> = 0.80 − 0.55 = 0.25 mol</code>.</li>
            <li><b>Mở khóa 3 (Bảo toàn liên kết π tìm số mol Br₂):</b> Tổng liên kết <code>π</code> đầu là <code>2(0.15) + 1(0.20) = 0.50 mol</code>, trừ đi <code>0.25 mol</code> đã cộng <code>H₂</code> còn đúng <code>n(Br₂ pư) = 0.25 mol</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính tổng số mol n<sub>X</sub>, tổng khối lượng m<sub>X</sub> &amp; Tổng số mol liên kết π ban đầu):</b></p>
          <ul>
            <li>Tổng số mol hỗn hợp khí ban đầu: <code>n<sub>X</sub> = n(C₂H₂) + n(C₃H₆) + n(H₂) = 0.15 + 0.20 + 0.45 = 0.80 mol</code>.</li>
            <li>Tổng khối lượng hỗn hợp khí <code>X</code>: <code>m<sub>X</sub> = 0.15 × 26.0 + 0.20 × 42.0 + 0.45 × 2.0 = 3.90 + 8.40 + 0.90 = 13.20 g</code>.</li>
            <li>Tổng số mol liên kết <code>π</code> có trong các hiđrocacbon không no ban đầu (axetilen <code>CH≡CH</code> có <code>k₁ = 2</code> liên kết <code>π</code>; propen <code>CH₂=CH−CH₃</code> có <code>k₂ = 1</code> liên kết <code>π</code>):</li>
          </ul>
          <div class="math-block">∑n<sub>π(X)</sub> = 2 × n(C₂H₂) + 1 × n(C₃H₆) = 2 × 0.15 + 1 × 0.20 = 0.30 + 0.20 = 0.50 mol</div>
          <p>✅ <b>Chốt Bước 1:</b> Hỗn hợp đầu <code>X</code> có <code>n<sub>X</sub> = 0.80 mol</code>, nặng <code>m<sub>X</sub> = 13.20 g</code> và chứa tổng cộng <code>∑n<sub>π(X)</sub> = 0.50 mol</code> liên kết <code>π</code>.</p>

          <p><b>Bước 2 (Bảo toàn Khối lượng tìm n<sub>Y</sub> &amp; Xác định lượng H₂ đã cộng hợp):</b></p>
          <p>Khi nung nóng trong bình kín với xúc tác rắn <code>Ni</code>, không có chất khí nào thất thoát ra ngoài nên theo Định luật Bảo toàn Khối lượng: <code>m<sub>Y</sub> = m<sub>X</sub> = 13.20 g</code>. Từ tỉ khối <code>d<sub>Y/H₂</sub> = 12.0</code>, khối lượng mol trung bình của <code>Y</code> là <code>M̄<sub>Y</sub> = 12.0 × 2.0 = 24.0 g/mol</code>, suy ra tổng số mol khí trong <code>Y</code>:</p>
          <div class="math-block">n<sub>Y</sub> = ` + H.frac('m<sub>Y</sub>', 'M̄<sub>Y</sub>') + ` = ` + H.frac('13.20 g', '24.0 g/mol') + ` = 0.55 mol</div>
          <p>Trong mọi phản ứng hiđro hóa (<code>C<sub>n</sub>H<sub>m</sub> + aH₂ ⟶ C<sub>n</sub>H<sub>m+2a</sub></code>), cứ <code>a</code> mol khí <code>H₂</code> tham gia phản ứng cộng thì tổng số mol khí của hệ giảm đi đúng <code>a</code> mol. Do đó:</p>
          <div class="math-block">n(H₂<sub>phản ứng</sub>) = n<sub>X</sub> − n<sub>Y</sub> = 0.80 − 0.55 = 0.25 mol</div>
          <p>✅ <b>Chốt Bước 2:</b> Sau khi nung, tổng mol khí giảm xuống <code>0.55 mol</code>, chứng tỏ đã có đúng <code>0.25 mol H₂</code> cộng vào các liên kết <code>π</code> (hợp lệ vì <code>0.25 &lt; 0.45 mol H₂</code> đầu).</p>

          <p><b>Bước 3 (Áp dụng Định luật Bảo toàn Liên kết π tính số mol Br₂ phản ứng):</b></p>
          <p>Mỗi phân tử <code>H₂</code> phản ứng làm đứt <code>1</code> liên kết <code>π</code>; toàn bộ số liên kết <code>π</code> còn sót lại trong hỗn hợp <code>Y</code> khi sục chậm qua dung dịch <code>Br₂</code> dư đều phản ứng cộng hoàn toàn theo tỉ lệ <code>1 mol π : 1 mol Br₂</code>:</p>
          <div class="math-block">∑n<sub>π(X)</sub> = n(H₂<sub>phản ứng</sub>) + n(Br₂<sub>phản ứng</sub>) &nbsp;⟹&nbsp; n(Br₂<sub>phản ứng</sub>) = 0.50 − 0.25 = 0.25 mol</div>
          <p>✅ <b>Chốt Bước 3:</b> Số mol <code>Br₂</code> tối đa đã tham gia phản ứng trong bình bằng <code>0.25 mol</code>.</p>

          <p><b>Bước 4 (Kiểm tra tính tự nhất quán bằng một kịch bản thành phần cụ thể &amp; Kết luận):</b></p>
          <ul>
            <li><b>Thử với kịch bản riêng:</b> Giả sử <code>0.20 mol C₃H₆</code> cộng hết <code>0.20 mol H₂</code> thành <code>0.20 mol C₃H₈</code>, còn <code>0.05 mol H₂</code> tiếp theo biến <code>0.05 mol C₂H₂</code> thành <code>0.05 mol C₂H₄</code> (còn <code>0.10 mol C₂H₂</code> nguyên vẹn và <code>0.20 mol H₂</code> dư).</li>
            <li><b>Kiểm tra Y:</b> Tổng số mol <code>Y = 0.20 + 0.05 + 0.10 + 0.20 = 0.55 mol</code>, tổng khối lượng <code>0.20(44) + 0.05(28) + 0.10(26) + 0.20(2) = 8.8 + 1.4 + 2.6 + 0.4 = 13.20 g</code> (<code>M̄<sub>Y</sub> = 24.0</code>!), và khi qua <code>Br₂</code> dư tiêu thụ <code>1 × 0.05 (C₂H₄) + 2 × 0.10 (C₂H₂) = 0.25 mol Br₂</code> (khớp tuyệt đối <code>100%</code>!).</li>
          </ul>
          <p>Vậy số mol <code>Br₂</code> tối đa đã phản ứng trong bình là <code>0.25 mol</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Đặc biệt hóa đường đi — Bất biến trạng thái đầu – cuối):</b></p>
          <p>Vì lượng <code>Br₂</code> tiêu thụ chỉ phụ thuộc vào độ giảm số mol khí <code>Δn = n<sub>X</sub> − n<sub>Y</sub></code> chứ không phụ thuộc <code>H₂</code> đã cộng vào chất nào trước, sau khi tính nhanh <code>n<sub>Y</sub> = 13.20 ÷ 24.0 = 0.55 mol ⟹ Δn = 0.80 − 0.55 = 0.25 mol H₂</code> phản ứng, ta có quyền chọn kịch bản đơn giản nhất: cho toàn bộ <code>0.25 mol H₂</code> bão hòa thẳng <code>0.125 mol C₂H₂</code> thành <code>0.125 mol</code> etan <code>C₂H₆</code> no!</p>

          <p><b>Bước 2 (Đếm trực tiếp lượng chất không no còn nguyên trong Y sục vào bình Brom):</b></p>
          <p>Theo kịch bản tương đương đó, các chất không no đi vào bình brom chỉ gồm <code>0.15 − 0.125 = 0.025 mol C₂H₂</code> còn lại và <code>0.20 mol C₃H₆</code> chưa đụng tới (còn <code>C₂H₆</code> và <code>H₂</code> dư không tác dụng dung dịch <code>Br₂</code>):</p>
          <div class="math-block">n(Br₂) = 2 × n<sub>dư</sub>(C₂H₂) + 1 × n(C₃H₆) = 2 × 0.025 + 1 × 0.20 = 0.05 + 0.20 = 0.25 mol</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Phương pháp <b>đặc biệt hóa đường đi</b> ở Cách 2 chứng minh trực quan vì sao Định luật Bảo toàn Liên kết <code>π</code> ở Cách 1 luôn đúng bất chấp cơ chế động học phức tạp trên bề mặt xúc tác <code>Ni</code>, đồng thời giúp học sinh tự kiểm tra chéo bài làm trong phòng thi Chuyên Hóa để đạt độ tin cậy 100%!</p>
        `,
        finalAnswerHtml: 'Số mol <code>Br₂</code> tối đa đã phản ứng trong bình là <code>0.25 mol</code>.',
        answerCalcHtml: '<code>n<sub>X</sub> = 0.80 mol, m<sub>Y</sub> = m<sub>X</sub> = 13.20 g ⟹ n<sub>Y</sub> = 13.20 ÷ 24.0 = 0.55 mol ⟹ n(H₂ pư) = 0.80 − 0.55 = 0.25 mol; ∑n<sub>π(X)</sub> = 2(0.15) + 1(0.20) = 0.50 mol ⟹ n(Br₂) = 0.50 − 0.25 = 0.25 mol</code>.',
        answerVerifyHtml: 'Kiểm chứng giới hạn biên: <code>n(H₂ pư) = 0.25 mol &lt; n₀(H₂) = 0.45 mol</code> và <code>0.25 mol &lt; ∑n<sub>π</sub> = 0.50 mol</code>; cộng tổng số mol tác nhân cộng vào <code>π</code>: <code>0.25 mol H₂ + 0.25 mol Br₂ = 0.50 mol = ∑n<sub>π(X)</sub></code>.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy làm mất điểm bài toán Bảo toàn Liên kết π kinh điển</div><ul><li><b>Bẫy 1 (Đếm thiếu hệ số k = 2 liên kết π của axetilen C₂H₂):</b> Quên mất nối ba <code>−C≡C−</code> gồm <code>1</code> liên kết <code>σ</code> và tới <b><code>2</code> liên kết <code>π</code></b>, nên tính sai <code>∑n<sub>π</sub> = 0.15 + 0.20 = 0.35 mol</code> dẫn tới đáp số sai <code>0.35 − 0.25 = 0.10 mol Br₂</code>!</li><li><b>Bẫy 2 (Tưởng phản ứng xảy ra hoàn toàn đến khi hết H₂ hoặc hết liên kết π):</b> Đề ghi rõ nung <i>"một thời gian"</i> nên trong <code>Y</code> vừa còn dư <code>H₂</code> (<code>0.20 mol</code>) vừa còn dư hiđrocacbon không no! Nếu tự ý cho <code>0.45 mol H₂</code> phản ứng hết sẽ ra sai <code>n(Br₂) = 0.05 mol</code> và mâu thuẫn hoàn toàn với dữ kiện tỉ khối <code>d = 12.0</code>!</li><li><b>Bẫy 3 (Tưởng khí H₂ dư trong Y cũng phản ứng với dung dịch nước Brom):</b> Ở điều kiện thường trong dung dịch nước, <code>H₂</code> hoàn toàn trơ với <code>Br₂(dd)</code> (<code>H₂</code> chỉ phản ứng với hơi <code>Br₂</code> khan khi đun nóng cao hoặc chiếu tia tử ngoại mạnh!).</li></ul>'
      },
      exam3: {
        title: 'Crăckinh Nhiệt Butan C₄H₁₀ Thành Hỗn Hợp 7 Khí & Bất Biến Độ Tăng Số Mol',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa KHTN, Chuyên Hà Nội – Amsterdam & Olympic Hóa Học Nga',
        twistSummary: 'Dù butan bị bẻ gãy theo cả 3 hướng tạo 7 chất khí khác nhau, cứ 1 mol C₄H₁₀ phản ứng luôn sinh ra đúng 2 mol khí, nên n(C₄H₁₀ pư) = n_Y − n₀!',
        answerUnit: '%',
        answerTolerance: { value: 45, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập hiệu suất của phản ứng crăckinh butan (%)...',
        acceptedAnswers: ['45', '45.0', '45,0'],
        statementHtml: `
          <p>Thực hiện crăckinh nhiệt một lượng khí butan <code>C₄H₁₀</code> (<code>M = 58.0 g/mol</code>) trong bình kín không có không khí một thời gian, thu được hỗn hợp khí <code>Y</code> gồm 7 chất: <code>CH₄, C₃H₆, C₂H₆, C₂H₄, C₄H₈, H₂</code> và <code>C₄H₁₀</code> dư. Đo tỉ khối hơi của hỗn hợp khí <code>Y</code> đối với khí heli (<code>He</code>, <code>M = 4.0 g/mol</code>) thu được giá trị <code>d<sub>Y/He</sub> = 10.0</code> (<code>M̄<sub>Y</sub> = 40.0 g/mol</code>).</p>
          <p>Tính hiệu suất của phản ứng crăckinh butan (theo đơn vị <code>%</code>).</p>
        `,
        hints: [
          'Đề không cho số mol <code>C₄H₁₀</code> ban đầu vì hiệu suất là đại lượng tỉ đối không phụ thuộc quy mô mẻ phản ứng — hãy chọn chuẩn <code>n₀(C₄H₁₀) = 1.00 mol</code> (nặng <code>58.0 g</code>)!',
          'Viết cả 3 hướng nhiệt phân tạo 6 sản phẩm trong đề: <code>C₄H₁₀ ⟶ CH₄ + C₃H₆</code>, <code>C₄H₁₀ ⟶ C₂H₆ + C₂H₄</code> và <code>C₄H₁₀ ⟶ C₄H₈ + H₂</code>. Nhận xét: ở <b>cả 3 phương trình</b>, cứ <code>1 mol</code> chất đầu phản ứng đều sinh ra <code>2 mol</code> sản phẩm khí, nên độ tăng số mol khí là <code>n<sub>Y</sub> − n₀ = n(C₄H₁₀ phản ứng)</code>!',
          'Dùng Bảo toàn Khối lượng <code>n<sub>Y</sub> × M̄<sub>Y</sub> = n₀ × 58.0</code> (chú ý <code>M̄<sub>Y</sub> = 10.0 × 4.0 = 40.0 g/mol</code>, tỉ khối đối với <b>Heli</b> chứ không phải <code>H₂</code>!) để tìm <code>n<sub>Y</sub></code> rồi suy ra hiệu suất!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Nhìn danh sách 7 chất khí trong hỗn hợp <code>Y</code> (<code>CH₄, C₃H₆, C₂H₆, C₂H₄, C₄H₈, H₂, C₄H₁₀</code> dư) mà đề chỉ cho đúng một con số duy nhất <code>d<sub>Y/He</sub> = 10.0</code>, học sinh chưa nắm phương pháp bất biến sẽ tưởng đề thiếu dữ kiện! Thực chất, khi một phân tử ankan <code>C₄H₁₀</code> bị bẻ gãy một liên kết đơn (<code>C−C</code> hoặc <code>C−H</code>) để tạo một cặp <code>(Ankan nhỏ / H₂ + Monoanken)</code>, về mặt tô-pô học phân tử <b>cứ <code>1</code> hạt mẹ tách đôi thành <code>2</code> hạt con</b> nên tổng số phân tử trong bình tăng thêm đúng bằng số phân tử mẹ đã bị tách (<code>n<sub>Y</sub> = n₀ + n<sub>pư</sub></code>)! Mặt khác, bình kín giữ nguyên khối lượng tổng cộng (<code>m<sub>Y</sub> = m₀</code>), nghĩa là khi số mol khí tăng lên gấp <code>(1 + h)</code> lần thì khối lượng mol trung bình phải giảm đi đúng <code>(1 + h)</code> lần: <code>M₀ ÷ M̄<sub>Y</sub> = n<sub>Y</sub> ÷ n₀ = 1 + h</code>! Chỉ một dòng chia <code>58.0 ÷ 40.0 = 1.45</code> là lộ diện ngay hiệu suất <code>h = 0.45 = 45%</code>!</p>
          <ol>
            <li><b>Mở khóa 1 (Chuẩn hóa lượng chất đầu &amp; Tính M̄<sub>Y</sub> theo Heli):</b> Chọn <code>n₀(C₄H₁₀) = 1.00 mol</code> (<code>m₀ = 58.0 g</code>) và tính đúng <code>M̄<sub>Y</sub> = 10.0 × M(He) = 10.0 × 4.0 = 40.0 g/mol</code>.</li>
            <li><b>Mở khóa 2 (Bảo toàn khối lượng tìm tổng số mol hỗn hợp Y):</b> Từ <code>m<sub>Y</sub> = m₀ = 58.0 g</code> suy ra <code>n<sub>Y</sub> = 58.0 ÷ 40.0 = 1.45 mol</code>.</li>
            <li><b>Mở khóa 3 (Áp dụng bất biến tách đôi Δn = n<sub>pư</sub> tính hiệu suất H%):</b> <code>n(C₄H₁₀ pư) = n<sub>Y</sub> − n₀ = 1.45 − 1.00 = 0.45 mol</code>, chốt <code>H = (0.45 ÷ 1.00) × 100% = 45%</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Chọn lượng chất chuẩn 1.00 mol butan &amp; Quy đổi tỉ khối đối với Heli):</b></p>
          <ul>
            <li>Vì hiệu suất phản ứng chỉ phụ thuộc vào tỉ lệ chuyển hóa mà không phụ thuộc quy mô lượng chất ban đầu, ta chọn xét chuẩn <code>n₀(C₄H₁₀) = 1.00 mol</code> ⇒ Khối lượng khí ban đầu là <code>m₀ = 1.00 × 58.0 = 58.0 g</code>.</li>
            <li>Tỉ khối của hỗn hợp khí <code>Y</code> đối với khí heli (<code>M<sub>He</sub> = 4.0 g/mol</code>) là <code>d<sub>Y/He</sub> = 10.0</code> ⇒ Khối lượng mol trung bình của <code>Y</code> là <code>M̄<sub>Y</sub> = 10.0 × 4.0 = 40.0 g/mol</code>.</li>
          </ul>
          <p>✅ <b>Chốt Bước 1:</b> Chuẩn hóa bài toán với <code>n₀ = 1.00 mol C₄H₁₀ (m₀ = 58.0 g)</code> chuyển hóa thành hỗn hợp khí <code>Y</code> có <code>M̄<sub>Y</sub> = 40.0 g/mol</code>.</p>

          <p><b>Bước 2 (Viết hệ 3 phản ứng nhiệt phân song song &amp; Chứng minh bất biến độ tăng số mol):</b></p>
          <p>Trong lò crăckinh nhiệt (kèm đêhiđro hóa bậc nhất), butan biến đổi đồng thời theo 3 hướng tạo đúng 6 sản phẩm như đề nêu (cùng với <code>C₄H₁₀</code> còn dư):</p>
          <div class="math-block">(1) C₄H₁₀ ` + H.rxn('t°, xt') + ` CH₄ + C₃H₆ &nbsp;;&nbsp; (2) C₄H₁₀ ` + H.rxn('t°, xt') + ` C₂H₆ + C₂H₄ &nbsp;;&nbsp; (3) C₄H₁₀ ` + H.rxn('t°, xt') + ` C₄H₈ + H₂</div>
          <p>Gọi <code>x₁, x₂, x₃</code> (<code>mol</code>) lần lượt là số mol <code>C₄H₁₀</code> phản ứng ở <code>(1), (2), (3)</code>; tổng số mol butan đã phản ứng là <code>n<sub>pư</sub> = x₁ + x₂ + x₃</code>, và số mol butan còn dư là <code>1.00 − n<sub>pư</sub></code>. Cộng tổng số mol của cả 7 chất khí trong hỗn hợp <code>Y</code>:</p>
          <div class="math-block">n<sub>Y</sub> = (x₁ + x₁) + (x₂ + x₂) + (x₃ + x₃) + (1.00 − n<sub>pư</sub>) = 2n<sub>pư</sub> + 1.00 − n<sub>pư</sub> = 1.00 + n<sub>pư</sub></div>
          <p>✅ <b>Chốt Bước 2:</b> Độ tăng số mol khí luôn bằng chính số mol butan đã tham gia crăckinh: <code>n<sub>pư</sub> = n<sub>Y</sub> − n₀ = n<sub>Y</sub> − 1.00</code>.</p>

          <p><b>Bước 3 (Bảo toàn Khối lượng tìm n<sub>Y</sub> &amp; Tính hiệu suất crăckinh H%):</b></p>
          <p>Theo Định luật Bảo toàn Khối lượng trong bình kín (<code>m<sub>Y</sub> = m₀ = 58.0 g</code>), tổng số mol hỗn hợp khí <code>Y</code> là:</p>
          <div class="math-block">n<sub>Y</sub> = ` + H.frac('m<sub>Y</sub>', 'M̄<sub>Y</sub>') + ` = ` + H.frac('58.0 g', '40.0 g/mol') + ` = 1.45 mol</div>
          <p>Thay <code>n<sub>Y</sub> = 1.45 mol</code> vào hệ thức độ tăng số mol để tìm <code>n<sub>pư</sub></code> và hiệu suất phản ứng <code>H%</code>:</p>
          <div class="math-block">n<sub>pư</sub> = 1.45 − 1.00 = 0.45 mol &nbsp;⟹&nbsp; H = ` + H.frac('n<sub>pư</sub>', 'n₀') + ` × 100% = ` + H.frac('0.45', '1.00') + ` × 100% = 45.0%</div>
          <p>✅ <b>Chốt Bước 3:</b> Hiệu suất của phản ứng crăckinh nhiệt butan bằng <code>45%</code> (<code>45.0%</code>).</p>

          <p><b>Bước 4 (Thử lại bằng một phân bố 3 nhánh bất kỳ &amp; Kết luận):</b></p>
          <ul>
            <li><b>Kiểm tra tính độc lập hướng tách:</b> Chọn thử <code>x₁ = 0.20 mol, x₂ = 0.15 mol, x₃ = 0.10 mol</code> (tổng <code>0.45 mol</code>, còn dư <code>0.55 mol C₄H₁₀</code>): tổng khối lượng 7 khí là <code>0.20(16+42) + 0.15(30+28) + 0.10(56+2) + 0.55(58) = 58.0 g</code>, tổng số mol là <code>2(0.45) + 0.55 = 1.45 mol</code> ⇒ <code>M̄<sub>Y</sub> = 58.0 ÷ 1.45 = 40.0 g/mol = 10.0 × M(He)</code> (khớp tuyệt đối <code>100%</code> với mọi bộ <code>x₁ + x₂ + x₃ = 0.45</code>!).</li>
          </ul>
          <p>Vậy hiệu suất của phản ứng crăckinh butan là <code>45%</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Thiết lập Định lý Tỉ số Phân tử khối cho mọi phản ứng tách đôi A ⟶ B + C):</b></p>
          <p>Với lượng butan ban đầu bất kỳ <code>n₀</code> và hiệu suất dạng thập phân <code>h = n<sub>pư</sub> ÷ n₀</code> (<code>0 ≤ h ≤ 1</code>), ta luôn có <code>n<sub>Y</sub> = n₀ + n<sub>pư</sub> = n₀ × (1 + h)</code>. Mặt khác, bảo toàn khối lượng <code>n₀ × M₀ = n<sub>Y</sub> × M̄<sub>Y</sub></code> cho tỉ số nghịch đảo giữa khối lượng mol và số mol:</p>
          <div class="math-block">` + H.frac('M₀', 'M̄<sub>Y</sub>') + ` = ` + H.frac('n<sub>Y</sub>', 'n₀') + ` = 1 + h &nbsp;⟹&nbsp; h = ` + H.frac('M₀', 'M̄<sub>Y</sub>') + ` − 1 = ` + H.frac('M₀ − M̄<sub>Y</sub>', 'M̄<sub>Y</sub>') + `</div>

          <p><b>Bước 2 (Thay M₀ = 58.0 g/mol và M̄<sub>Y</sub> = 40.0 g/mol chốt đáp số trong 3 giây):</b></p>
          <div class="math-block">H = ` + H.frac('58.0 − 40.0', '40.0') + ` × 100% = ` + H.frac('18.0', '40.0') + ` × 100% = 0.45 × 100% = 45%</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Công thức bất biến <code>H% = [(M<sub>ankan</sub> − M̄<sub>sau</sub>) ÷ M̄<sub>sau</sub>] × 100%</code> ở Cách 2 chứng minh ngay trên mặt chữ rằng đáp số hoàn toàn độc lập với <code>n₀</code> (không cần giả sử <code>1 mol</code>!) và chú ý mẫu số bắt buộc phải là <b><code>M̄<sub>sau</sub></code> (<code>40.0</code>)</b> chứ tuyệt đối không phải <code>M<sub>ankan</sub></code> (<code>58.0</code>)!</p>
        `,
        finalAnswerHtml: 'Hiệu suất của phản ứng crăckinh butan là <code>45%</code>.',
        answerCalcHtml: '<code>M̄<sub>Y</sub> = 10.0 × 4.0 = 40.0 g/mol; chọn n₀(C₄H₁₀) = 1.00 mol (m = 58.0 g) ⟹ n<sub>Y</sub> = 58.0 ÷ 40.0 = 1.45 mol ⟹ n<sub>pư</sub> = n<sub>Y</sub> − n₀ = 0.45 mol ⟹ H = 45%</code>.',
        answerVerifyHtml: 'Kiểm chứng hai mút biên vật lý của công thức <code>M̄<sub>Y</sub> = 58.0 ÷ (1 + h)</code>: khi chưa phản ứng (<code>h = 0</code>) thì <code>M̄ = 58.0</code>; khi crăckinh hoàn toàn (<code>h = 1</code>) thì <code>M̄ = 29.0</code>; tại <code>h = 0.45</code> cho <code>58.0 ÷ 1.45 = 40.0 g/mol</code> khớp 100%.',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy tính toán kinh điển của bài toán Crăckinh Ankan</div><ul><li><b>Bẫy 1 (Đặt nhầm mẫu số M₀ = 58 thay vì M̄<sub>Y</sub> = 40 trong công thức nhanh — bẫy chết người nhất!):</b> Học sinh nhớ mang máng hiệu phân tử khối nên bấm <code>(58.0 − 40.0) ÷ 58.0 × 100%</code> ra đáp số sai <code>31.03%</code>! Nhớ rằng <code>M₀ ÷ M̄<sub>Y</sub> = 1 + h</code> nên mẫu số bắt buộc là <code>M̄<sub>Y</sub> = 40.0</code>!</li><li><b>Bẫy 2 (Nhân tỉ khối theo quán tính với 2 thay vì với M(He) = 4.0):</b> Đọc lướt chữ <code>d = 10.0</code> tưởng tỉ khối đối với <code>H₂</code> nên lấy <code>M̄<sub>Y</sub> = 20.0 g/mol</code> (phi vật lý vì ngay cả khi crăckinh <code>100%</code> thì <code>M̄<sub>min</sub></code> của butan cũng chỉ giảm xuống tới <code>58 ÷ 2 = 29.0 g/mol</code>!).</li><li><b>Bẫy 3 (Bỏ sót hướng tách hiđro C₄H₁₀ ⟶ C₄H₈ + H₂):</b> Lo sợ sự xuất hiện của <code>H₂</code> và <code>C₄H₈</code> làm hỏng công thức crăckinh — thực tế hướng tách <code>1</code> phân tử <code>H₂</code> cũng biến <code>1 mol</code> thành <code>2 mol</code> nên bất biến <code>Δn = n<sub>pư</sub></code> vẫn đúng tuyệt đối!</li></ul>'
      },
      exam4: {
        title: 'Đime Hóa Axetilen Thành Vinylaxetilen & Bẫy Hệ Số Thế Bạc Của Nối Ba Đầu Mạch',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa ĐHSP, Chuyên KHTN & HSG Hóa 9 Cấp Thành Phố',
        twistSummary: 'C₂H₂ còn dư thế 2 nguyên tử Ag tạo C₂Ag₂ (M = 240), nhưng sản phẩm đime hóa CH≡C−CH=CH₂ chỉ còn đúng 1 nguyên tử H gắn với cacbon nối ba nên chỉ thế 1 nguyên tử Ag tạo C₄H₃Ag (M = 159)!',
        answerUnit: 'g',
        answerTolerance: { value: 47.85, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập tổng khối lượng kết tủa vàng m thu được (g)...',
        acceptedAnswers: ['47.85', '47,85'],
        statementHtml: `
          <p>Đun <code>0.40 mol</code> khí axetilen <code>C₂H₂</code> đi qua dung dịch xúc tác <code>CuCl / NH₄Cl</code> để thực hiện phản ứng đime hóa <code>2C₂H₂ ⟶ CH≡C−CH=CH₂</code> (vinylaxetilen) với hiệu suất <code>H = 75.0%</code> (giả thiết không xảy ra phản ứng phụ nào khác). Dẫn toàn bộ hỗn hợp khí thu được sau phản ứng vào lượng dư dung dịch <code>AgNO₃/NH₃</code> thì thu được <code>m</code> gam kết tủa màu vàng (cho <code>Ag = 108, C = 12, H = 1</code>).</p>
          <p>Tính tổng khối lượng kết tủa <code>m</code> thu được (theo đơn vị <code>g</code>).</p>
        `,
        hints: [
          'Chú ý hệ số <code>2</code> trong phương trình đime hóa <code>2C₂H₂ ⟶ C₄H₄</code>! Với <code>0.40 mol C₂H₂</code> và hiệu suất <code>75.0%</code>, có <code>0.30 mol C₂H₂</code> phản ứng tạo ra <code>0.30 ÷ 2 = 0.15 mol</code> vinylaxetilen, đồng thời còn <b>dư <code>0.10 mol C₂H₂</code></b>!',
          'Quan sát thật kỹ công thức cấu tạo của vinylaxetilen <code>H−C≡C−CH=CH₂</code>: chỉ nguyên tử <code>H</code> gắn trực tiếp vào cacbon nối ba (lai hóa <code>sp</code>) mới bị thế bởi <code>Ag⁺</code>! Các nguyên tử <code>H</code> ở nhóm <code>−CH=CH₂</code> hoàn toàn không bị thế!',
          'Cộng khối lượng của hai kết tủa cùng xuất hiện: <code>0.10 mol C₂Ag₂</code> (<code>M = 240.0 g/mol</code>, thế 2 bạc) và <code>0.15 mol C₄H₃Ag</code> (<code>M = 159.0 g/mol</code>, thế 1 bạc)!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa bản chất từ gốc:</b> Phản ứng đime hóa axetilen của Nieuwland (<code>2CH≡CH ⟶ CH≡C−CH=CH₂</code>, bước mở đầu lịch sử để tổng hợp cao su clopren) chứa đựng hai cái bẫy cấu trúc hữu cơ liên hoàn cực kỳ sắc sảo! Thứ nhất, sau phản ứng với hiệu suất <code>75.0%</code>, hỗn hợp khí không chỉ có sản phẩm vinylaxetilen mà còn có <code>C₂H₂</code> chưa phản ứng, và <b>cả hai chất đều tạo kết tủa màu vàng với <code>AgNO₃/NH₃</code></b>! Thứ hai — và là nơi 80% thí sinh sập bẫy — vì sao nguyên tử <code>H</code> trong <code>AgNO₃/NH₃</code> lại bị thế? Đó là do cacbon nối ba có lai hóa <code>sp</code> (độ âm điện lớn <code>≈ 3.29</code>) hút mạnh cặp electron liên kết <code>C−H</code> làm nguyên tử <code>H(sp)</code> mang tính axit yếu! Trong phân tử <code>H−C≡C−H</code> có <b><code>2</code> nguyên tử <code>H(sp)</code></b> nên thế <code>2 Ag</code> (<code>Ag−C≡C−Ag↓</code>, <code>M = 240</code>); nhưng khi hai phân tử ghép lại thành <code>H−C≡C−CH=CH₂</code>, một đầu nối ba đã biến thành nối đôi <code>−CH=CH₂</code> (lai hóa <code>sp²</code> không đủ lực phân cực để thế bạc!), nên cả phân tử vinylaxetilen chỉ còn <b>đúng <code>1</code> nguyên tử <code>H(sp)</code> duy nhất</b> ở đầu trái và chỉ thế <code>1 Ag</code> tạo <code>Ag−C≡C−CH=CH₂↓</code> (<code>C₄H₃Ag, M = 159</code>)!</p>
          <ol>
            <li><b>Mở khóa 1 (Tính thành phần hỗn hợp khí sau đime hóa hiệu suất 75.0%):</b> Lượng <code>C₂H₂</code> phản ứng là <code>0.40 × 0.75 = 0.30 mol</code>, sinh ra <code>0.30 ÷ 2 = 0.15 mol CH≡C−CH=CH₂</code> và còn dư <code>0.40 − 0.30 = 0.10 mol C₂H₂</code>.</li>
            <li><b>Mở khóa 2 (Xác định đúng công thức và phân tử khối của hai kết tủa bạc):</b> <code>C₂H₂</code> tạo <code>C₂Ag₂</code> (<code>M = 24 + 216 = 240.0 g/mol</code>); còn <code>C₄H₄</code> tạo <code>C₄H₃Ag</code> (<code>M = 48 + 3 + 108 = 159.0 g/mol</code>).</li>
            <li><b>Mở khóa 3 (Cộng tổng khối lượng kết tủa m):</b> <code>m = 0.10 × 240.0 + 0.15 × 159.0 = 24.00 + 23.85 = 47.85 g</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính số mol C₂H₂ phản ứng, C₂H₂ còn dư &amp; Vinylaxetilen sinh ra):</b></p>
          <ul>
            <li>Số mol axetilen ban đầu: <code>n₀(C₂H₂) = 0.40 mol</code>; hiệu suất phản ứng đime hóa: <code>H = 75.0%</code>.</li>
            <li>Số mol <code>C₂H₂</code> đã tham gia đime hóa: <code>n<sub>pư</sub>(C₂H₂) = 0.40 × 0.750 = 0.30 mol</code>; số mol <code>C₂H₂</code> còn dư là <code>n<sub>dư</sub>(C₂H₂) = 0.40 − 0.30 = 0.10 mol</code>.</li>
            <li>Xét phương trình đime hóa trên xúc tác <code>CuCl / NH₄Cl</code>:</li>
          </ul>
          <div class="math-block">2 CH≡CH ` + H.rxn('CuCl, NH₄Cl, t°') + ` CH≡C−CH=CH₂ &nbsp;⟹&nbsp; n(C₄H₄) = ` + H.frac('1', '2') + ` × n<sub>pư</sub>(C₂H₂) = ` + H.frac('0.30', '2') + ` = 0.15 mol</div>
          <p>✅ <b>Chốt Bước 1:</b> Hỗn hợp khí sau phản ứng gồm <code>0.10 mol C₂H₂</code> còn dư và <code>0.15 mol</code> vinylaxetilen <code>CH≡C−CH=CH₂</code>.</p>

          <p><b>Bước 2 (Phân tích số nguyên tử H linh động ở cacbon sp &amp; Viết hai phương trình thế Ag⁺):</b></p>
          <p>Khi dẫn hỗn hợp khí vào lượng dư dung dịch <code>AgNO₃/NH₃</code>, cả hai chất đều có liên kết ba đầu mạch <code>H−C≡C−</code> nên cùng tạo kết tủa hoàn toàn, nhưng với <b>hệ số thế bạc khác nhau</b>:</p>
          <ul>
            <li>Axetilen <code>H−C≡C−H</code> có <b>2 nguyên tử H</b> gắn với cacbon nối ba <code>sp</code> nên thế <code>2 Ag</code>:</li>
          </ul>
          <div class="math-block">(1) &nbsp; H−C≡C−H + 2AgNO₃ + 2NH₃ ` + H.rxn('') + ` Ag−C≡C−Ag↓ (C₂Ag₂) + 2NH₄NO₃</div>
          <ul>
            <li>Vinylaxetilen <code>H−C≡C−CH=CH₂</code> chỉ có <b>1 nguyên tử H</b> gắn với cacbon nối ba <code>sp</code> (3 nguyên tử H ở gốc vinyl <code>−CH=CH₂</code> gắn với cacbon <code>sp²</code> không bị thế!) nên chỉ thế <code>1 Ag</code>:</li>
          </ul>
          <div class="math-block">(2) &nbsp; H−C≡C−CH=CH₂ + AgNO₃ + NH₃ ` + H.rxn('') + ` Ag−C≡C−CH=CH₂↓ (C₄H₃Ag) + NH₄NO₃</div>
          <p>✅ <b>Chốt Bước 2:</b> Kết tủa thu được gồm <code>n(C₂Ag₂) = 0.10 mol</code> (<code>M₁ = 24 + 216 = 240.0 g/mol</code>) và <code>n(C₄H₃Ag) = 0.15 mol</code> (<code>M₂ = 48 + 3 + 108 = 159.0 g/mol</code>).</p>

          <p><b>Bước 3 (Tính khối lượng từng kết tủa &amp; Cộng tổng khối lượng m):</b></p>
          <p>Tính riêng khối lượng của từng muối axetilua bạc kết tủa rồi cộng lại:</p>
          <div class="math-block">m(C₂Ag₂) = 0.10 × 240.0 = 24.00 g &nbsp;&nbsp;;&nbsp;&nbsp; m(C₄H₃Ag) = 0.15 × 159.0 = 23.85 g</div>
          <div class="math-block">m = m(C₂Ag₂) + m(C₄H₃Ag) = 24.00 + 23.85 = 47.85 g</div>
          <p>✅ <b>Chốt Bước 3:</b> Tổng khối lượng kết tủa màu vàng thu được bằng <code>47.85 g</code>.</p>

          <p><b>Bước 4 (Kiểm chứng Bảo toàn nguyên tố Cacbon trong toàn bộ kết tủa &amp; Kết luận):</b></p>
          <ul>
            <li><b>Bảo toàn nguyên tố Cacbon:</b> Vì không có khí nào thoát ra khỏi bình <code>AgNO₃/NH₃</code>, tổng số mol nguyên tử <code>C</code> trong kết tủa phải bằng tổng số mol <code>C</code> trong <code>0.40 mol C₂H₂</code> đầu: <code>2 × 0.10 + 4 × 0.15 = 0.20 + 0.60 = 0.80 mol C = 2 × 0.40</code> (khớp <code>100%</code>!).</li>
            <li><b>Kiểm tra chi tiết nguyên tố trong 47.85 g kết tủa:</b> <code>0.80 mol C (9.60 g) + 0.45 mol H (0.45 g) + 0.35 mol Ag (37.80 g) = 47.85 g</code>.</li>
          </ul>
          <p>Vậy tổng khối lượng kết tủa <code>m</code> thu được là <code>47.85 g</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Bước 1 (Phương pháp Tăng giảm khối lượng khi thế 1 H bằng 1 Ag: ΔM = +107.0 g/mol):</b></p>
          <p>Vì cả <code>C₂H₂</code> dư lẫn <code>CH≡C−CH=CH₂</code> đều bị chuyển hóa <code>100%</code> vào pha kết tủa mà không có khí nào thoát ra, theo Bảo toàn Khối lượng, tổng khối lượng hỗn hợp hiđrocacbon trước khi thế bạc bằng đúng khối lượng <code>0.40 mol C₂H₂</code> ban đầu: <code>m<sub>HC</sub> = 0.40 × 26.0 = 10.40 g</code>! Mỗi nguyên tử <code>H</code> linh động (<code>1.0 g/mol</code>) bước ra được thay thế bởi <code>1</code> nguyên tử <code>Ag</code> (<code>108.0 g/mol</code>), làm khối lượng tăng thêm đúng <code>ΔM = 108.0 − 1.0 = +107.0 g/mol</code>!</p>

          <p><b>Bước 2 (Đếm tổng số mol nguyên tử Ag đi vào kết tủa &amp; Cộng một dòng):</b></p>
          <p>Tổng số mol <code>Ag</code> đi vào kết tủa là <code>n(Ag) = 2 × n<sub>dư</sub>(C₂H₂) + 1 × n(C₄H₄) = 2 × 0.10 + 1 × 0.15 = 0.35 mol</code> (hoặc nhận xét: ban đầu có <code>2 × 0.40 = 0.80 mol H(sp)</code>, cứ tạo <code>1</code> phân tử <code>C₄H₄</code> thì mất <code>3</code> nguyên tử <code>H(sp)</code> nên còn <code>0.80 − 3 × 0.15 = 0.35 mol</code>!). Suy ra ngay:</p>
          <div class="math-block">m = m₀(C₂H₂) + 107.0 × n(Ag) = 10.40 + 107.0 × 0.35 = 10.40 + 37.45 = 47.85 g</div>

          <p><b>Bước 3 (Đối chiếu với Cách 1 &amp; Khi nào nên dùng Cách 2):</b></p>
          <p>Tuyệt kỹ <b>Tăng giảm khối lượng thế bạc <code>m<sub>↓</sub> = m<sub>ankin</sub> + 107 × n<sub>Ag</sub></code></b> ở Cách 2 giúp loại bỏ hoàn toàn nguy cơ cộng sai phân tử khối các gốc hữu cơ phức tạp (như <code>C₄H₃Ag</code>, điaxetilen <code>HC≡C−C≡CH</code> hay hỗn hợp trime hóa lẫn đime hóa!) — chỉ cần biết tổng khối lượng khí ban đầu và tổng số nguyên tử <code>H(sp)</code> đầu mạch là bấm ra đáp số chính xác tuyệt đối!</p>
        `,
        finalAnswerHtml: 'Tổng khối lượng kết tủa vàng <code>m</code> thu được là <code>47.85 g</code> (gồm <code>24.00 g C₂Ag₂</code> và <code>23.85 g C₄H₃Ag</code>).',
        answerCalcHtml: '<code>n<sub>pư</sub>(C₂H₂) = 0.40 × 0.75 = 0.30 mol ⟹ n(C₄H₄) = 0.15 mol &amp; n<sub>dư</sub>(C₂H₂) = 0.10 mol ⟹ m = 0.10 × 240.0 (C₂Ag₂) + 0.15 × 159.0 (C₄H₃Ag) = 24.00 + 23.85 = 47.85 g</code>.',
        answerVerifyHtml: 'Kiểm chứng bằng phương pháp tăng giảm khối lượng thế bạc (<code>1 H → 1 Ag: +107 g/mol</code>): <code>m = 0.40 × 26.0 + 107.0 × (2 × 0.10 + 1 × 0.15) = 10.40 + 107.0 × 0.35 = 47.85 g</code> (khớp 100%).',
        altMethodAndTrapHtml: '<div class="trap-title">⚠️ Ba bẫy cấu tạo hữu cơ làm rụng điểm bài toán Đime hóa Axetilen</div><ul><li><b>Bẫy 1 (Cho vinylaxetilen thế 2 nguyên tử Ag giống C₂H₂ — lỗi sai phổ biến số 1!):</b> Viết nhầm kết tủa thành <code>C₄H₂Ag₂ (M = 266)</code> rồi tính <code>0.10 × 240 + 0.15 × 266 = 63.90 g</code>! Khắc cốt ghi tâm: trong <code>H−C≡C−CH=CH₂</code> chỉ có <b>1</b> nguyên tử H gắn vào cacbon nối ba đầu mạch nên chỉ thế <b>1 Ag</b> (<code>C₄H₃Ag, M = 159</code>)!</li><li><b>Bẫy 2 (Quên chia 2 khi tính số mol vinylaxetilen hoặc quên cộng kết tủa C₂Ag₂ của C₂H₂ dư):</b> Quên hệ số <code>2C₂H₂ ⟶ 1C₄H₄</code> sẽ tính nhầm <code>n(C₄H₄) = 0.30 mol</code> (ra sai <code>71.70 g</code>); hoặc quên <code>0.10 mol C₂H₂</code> dư cũng tạo kết tủa nên chỉ lấy <code>23.85 g</code>!</li><li><b>Bẫy 3 (Quên trừ đi 1 g của nguyên tử H bị thế khi tính M(C₄H₃Ag)):</b> Lấy cả <code>M(C₄H₄) + 108 = 52 + 108 = 160 g/mol</code> thay vì <code>52 − 1 + 108 = 159 g/mol</code>, làm đáp số bị lệch thành <code>48.00 g</code>!</li></ul>'
      }
    }
  ]);

  /* ========================================================================
     BÁCH KHOA CÔNG THỨC & ĐỊNH LUẬT HÓA HỌC CẤP ĐỘ 2 — MỞ RỘNG PART A (209, 210, 211)
     ======================================================================== */
  window.ENCYCLOPEDIA_LEVEL_2 = Object.assign(window.ENCYCLOPEDIA_LEVEL_2 || {}, {
    209: {
      name: 'Dãy Điện Hóa Kim Loại Beketov, Phương Pháp Tăng Giảm Thanh Kim Loại (Δm) & Quy Tắc Thứ Tự Ưu Tiên',
      formulaHtml: `
        <div class="math-block">mM + nX<sup>m+</sup> ` + H.rxn('') + ` mM<sup>n+</sup> + nX↓ &nbsp;;&nbsp; Δm<sub>thanh</sub> = (n·M<sub>X</sub> − m·M<sub>M</sub>)·` + H.frac('n<sub>M pư</sub>', 'm') + ` &nbsp;;&nbsp; Fe²⁺ + Ag⁺ ` + H.rxn('') + ` Fe³⁺ + Ag↓</div>
      `,
      symbolsHtml: `
        <code>Δm<sub>thanh</sub> = m<sub>sau</sub> − m<sub>đầu</sub></code> (<code>g</code>): độ biến thiên đại số khối lượng thanh kim loại (<code>Δm &gt; 0</code> khi thanh tăng, <code>Δm &lt; 0</code> khi thanh giảm, đồng thời <code>Δm<sub>dung dịch</sub> = −Δm<sub>thanh</sub></code>); <code>T = n(Ag⁺) ÷ n(Fe)</code>: tỉ số định miền muối sắt (<code>T ≤ 2</code>: chỉ <code>Fe²⁺</code>; <code>2 &lt; T &lt; 3</code>: <code>Fe²⁺ + Fe³⁺</code>; <code>T ≥ 3</code>: chỉ <code>Fe³⁺</code>).
      `,
      operationHtml: `
        Từ Mg trở đi trong dãy hoạt động Beketov, kim loại đứng trước khử được cation kim loại đứng sau ra khỏi dung dịch muối. Khi có nhiều chất khử và nhiều chất oxi hóa cùng hiện diện, phản ứng tuân theo <b>quy tắc khoảng cách thế điện cực lớn nhất xảy ra trước</b> (khử mạnh nhất gặp oxi hóa mạnh nhất trước), khiến ở trạng thái cân bằng cuối cùng các kim loại mạnh nhất luôn nằm trong pha dung dịch còn các kim loại yếu nhất tập trung ở pha rắn. Đặc biệt, cặp <code>Ag⁺/Ag (+0.80 V)</code> cao hơn <code>Fe³⁺/Fe²⁺ (+0.77 V)</code> nên <code>Ag⁺</code> dư tiếp tục oxi hóa <code>Fe²⁺</code> lên <code>Fe³⁺</code>.
      `,
      applicationsHtml: `
        Xi mạ nhúng không dùng điện (cementation) thu hồi đồng và bạc quý từ nước thải mỏ quặng bằng phoi sắt phế liệu, tinh luyện thủy luyện kẽm (dùng bột Zn khử sạch tạp chất <code>Cu²⁺, Cd²⁺</code> trước khi điện phân) và thiết kế điện cực hy sinh chống ăn mòn vỏ tàu biển.
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Nhúng thanh <code>Fe</code> vào <code>CuSO₄</code>: mỗi mol phản ứng làm thanh tăng <code>64 − 56 = +8.0 g</code>; nhớ lấy <code>n₀ − x</code> khi tính nồng độ <code>CuSO₄</code> còn lại!',
        2: '<b>Bài 2:</b> Kim loại <code>R</code> hóa trị II làm thanh giảm trong <code>Cu²⁺</code> và tăng trong <code>Ag⁺</code> thỏa mãn <code>64 &lt; M<sub>R</sub> &lt; 216</code> (chú ý hệ số <code>1 R : 2 Ag</code>!).',
        3: '<b>Bài 3:</b> Hỗn hợp <code>(Mg, Fe)</code> vào <code>(Ag⁺, Cu²⁺)</code>: chừng nào còn <code>Fe</code> dư trong rắn <code>X</code> thì dung dịch chỉ có <code>Mg²⁺</code> và <code>Fe²⁺</code> (không có <code>Fe³⁺</code>).',
        4: '<b>Bài 4:</b> Cho <code>Fe</code> vào <code>AgNO₃</code>: tổng số mol kết tủa bạc luôn tuân theo hàm chặn <code>n(Ag↓) = min[n(AgNO₃) ; 3n(Fe)]</code>.'
      }
    },

    210: {
      name: 'Hóa Học Oleum (H₂SO₄·nSO₃), Nồng Độ Axit Ảo Trên 100% & Bảo Toàn Gốc Sunfat Trong H₂SO₄ Đặc',
      formulaHtml: `
        <div class="math-block">H₂SO₄·nSO₃ + nH₂O ` + H.rxn('') + ` (n + 1)H₂SO₄ &nbsp;;&nbsp; C* = ` + H.frac('98(n + 1)', '98 + 80n') + `×100% &nbsp;;&nbsp; n(SO₄²⁻<sub>muối</sub>) = n(O<sub>oxit</sub>) + n(SO₂)</div>
      `,
      symbolsHtml: `
        <code>n</code>: số phân tử <code>SO₃</code> tự do liên kết với <code>1</code> phân tử <code>H₂SO₄</code> trong oleum (<code>M<sub>oleum</sub> = 98 + 80n g/mol</code>); <code>C*</code> (<code>100% &lt; C* &lt; 122.5%</code>): nồng độ phần trăm <code>H₂SO₄</code> ảo tương đương của oleum khi áp dụng sơ đồ đường chéo; <code>n(H₂SO₄<sub>pư</sub>) = n(O<sub>oxit</sub>) + 2n(SO₂) + n(H₂)</code>.
      `,
      operationHtml: `
        Trong phân tử oleum (hỗn hợp các axit đisunfuric <code>H₂S₂O₇</code>, polysunfuric <code>H₂S<sub>n+1</sub>O<sub>3n+4</sub></code>), toàn bộ <code>(n + 1)</code> nguyên tử lưu huỳnh đều mang mức oxi hóa <code>+6</code> và thủy phân tức thời tỏa nhiệt mạnh khi gặp nước tạo <code>(n + 1)</code> phân tử <code>H₂SO₄</code>. Khi dùng <code>H₂SO₄</code> đặc nóng hòa tan hỗn hợp kim loại – oxit, axit đóng hai vai trò: môi trường tạo muối sunfat và chất oxi hóa (<code>SO₄²⁻ + 4H⁺ + 2e ⟶ SO₂ + 2H₂O</code>); nếu axit loãng dần khi gặp kim loại hoạt động như <code>Zn</code>, tâm nhận electron chuyển từ <code>S⁺⁶</code> sang <code>H⁺</code> sinh thêm khí <code>H₂</code>.
      `,
      applicationsHtml: `
        Tháp hấp thụ công nghiệp sản xuất axit sunfuric tiếp xúc (hấp thụ <code>SO₃</code> vào <code>H₂SO₄ 98%</code> tránh mù axit), chế tạo hỗn hợp sunfo hóa – nitro hóa sản xuất thuốc nhuộm, dược phẩm, chất tẩy rửa tổng hợp LAS và tái chế bùn oxit kim loại bằng thủy luyện sunfat.
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Chuẩn độ oleum bằng <code>NaOH</code>: <code>n(H₂SO₄ sau pha) = ½ n(NaOH) = (n + 1)n<sub>oleum</sub></code> và <code>m(H₂O cộng vào SO₃) = 98n(H₂SO₄) − m<sub>oleum</sub></code>.',
        2: '<b>Bài 2:</b> Pha <code>m</code> gam <code>H₂SO₄·2SO₃ (M = 258)</code> vào dung dịch loãng: khối lượng dung dịch tăng <code>m</code> gam nhưng khối lượng chất tan <code>H₂SO₄</code> tăng <code>(294 ÷ 258)m</code> gam!',
        3: '<b>Bài 3:</b> Hòa tan hỗn hợp <code>(KL, Oxit)</code> trong <code>H₂SO₄</code> đặc dư sinh <code>SO₂</code>: <code>m<sub>muối khan</sub> = (m<sub>hh</sub> − m<sub>O</sub>) + 96 × [n(O) + n(SO₂)]</code>.',
        4: '<b>Bài 4:</b> Khi <code>Zn</code> phản ứng vừa hết với <code>H₂SO₄</code> đặc loãng dần sinh <code>(SO₂, H₂)</code>: <code>n(SO₂) + n(H₂) = n(Zn)</code> và <code>n(H₂SO₄) = n(Zn) + n(SO₂)</code>.'
      }
    },

    211: {
      name: 'Phản Ứng Thế Bạc Ankin Đầu Mạch (sp), Định Luật Bảo Toàn Liên Kết π & Bất Biến Crăckinh Ankan',
      formulaHtml: `
        <div class="math-block">∑n<sub>π(đầu)</sub> = n(H₂<sub>pư</sub>) + n(Br₂<sub>pư</sub>) &nbsp;;&nbsp; Δn<sub>hiđro hóa</sub> = n<sub>X</sub> − n<sub>Y</sub> = n(H₂<sub>pư</sub>) &nbsp;;&nbsp; H<sub>crăckinh</sub> = ` + H.frac('M₀ − M̄<sub>Y</sub>', 'M̄<sub>Y</sub>') + `×100%</div>
      `,
      symbolsHtml: `
        <code>k</code>: số liên kết <code>π</code> trong một phân tử hiđrocacbon mạch hở (<code>k = 0</code> ankan, <code>k = 1</code> anken, <code>k = 2</code> ankin/ankadien, <code>k = 3</code> vinylaxetilen); số nguyên tử <code>Ag</code> thế vào phân tử bằng đúng số nguyên tử <code>H</code> gắn trực tiếp lên cacbon nối ba lai hóa <code>sp</code> (<code>C₂H₂</code> thế <code>2 Ag</code>, mọi <code>R−C≡CH</code> với <code>R ≠ H</code> chỉ thế <code>1 Ag</code>).
      `,
      operationHtml: `
        Cacbon lai hóa <code>sp</code> có <code>50%</code> đặc tính orbital <code>s</code> gần hạt nhân nên có độ âm điện lớn, phân cực mạnh liên kết <code>HC≡C−H</code> giúp ion phức <code>[Ag(NH₃)₂]⁺</code> thế chọn lọc nguyên tử <code>H(sp)</code> tạo kết tủa axetilua vàng mà không chạm vào liên kết <code>C(sp²)−H</code> hay <code>C(sp³)−H</code>. Trong bình kín xúc tác <code>Ni</code>, mỗi phân tử <code>H₂</code> cộng vào liên kết <code>π</code> làm giảm <code>1</code> phân tử khí; ngược lại trong lò crăckinh ankan tạo ankan nhỏ hơn và monoanken, mỗi phân tử mẹ đứt gãy làm tăng đúng <code>1</code> phân tử khí (<code>n<sub>Y</sub> = n₀ + n<sub>pư</sub></code>).
      `,
      applicationsHtml: `
        Nhà máy crăckinh hơi nước sản xuất monome etilen – propilen cho công nghiệp nhựa PE/PP, tổng hợp vinylaxetilen chế tạo cao su tổng hợp chịu dầu Neoprene (clopren), hiđro hóa dầu thực vật và phân tích sắc ký – hấp thụ khí mỏ dầu.
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Tách hỗn hợp <code>CH₄ – C₂H₄ – C₂H₂</code> bắt buộc dẫn qua <code>AgNO₃/NH₃</code> dư trước (bắt <code>C₂H₂ → C₂Ag₂, M = 240</code>) rồi mới qua <code>Br₂</code> dư (<code>Δm<sub>bình</sub> = m<sub>C₂H₄</sub></code>).',
        2: '<b>Bài 2:</b> Nung hỗn hợp không no + <code>H₂</code> với <code>Ni</code> rồi sục qua <code>Br₂</code> dư: tìm <code>n<sub>Y</sub> = m<sub>X</sub> ÷ M̄<sub>Y</sub></code>, lấy <code>n(H₂ pư) = n<sub>X</sub> − n<sub>Y</sub></code> và <code>n(Br₂) = ∑n<sub>π</sub> − n(H₂ pư)</code>.',
        3: '<b>Bài 3:</b> Crăckinh nhiệt ankan <code>M₀</code> thành hỗn hợp khí có khối lượng mol trung bình <code>M̄<sub>Y</sub></code>: hiệu suất là <code>(M₀ − M̄<sub>Y</sub>) ÷ M̄<sub>Y</sub></code> (mẫu số là <code>M̄<sub>Y</sub></code>!).',
        4: '<b>Bài 4:</b> Sau đime hóa <code>2C₂H₂ ⟶ CH≡C−CH=CH₂</code>: <code>C₂H₂</code> dư tạo <code>C₂Ag₂ (M = 240)</code> còn vinylaxetilen chỉ thế <b>1 Ag</b> tạo <code>C₄H₃Ag (M = 159)</code>!'
      }
    }
  });

  /* ========================================================================
     SƯ PHẠM SÂU 6 TRỤC & MỞ RỘNG NGHIÊN CỨU CẤP ĐỘ 2 — PART A (209, 210, 211)
     ======================================================================== */
  window.DEEP_PEDAGOGY_LEVEL_2 = Object.assign(window.DEEP_PEDAGOGY_LEVEL_2 || {}, {
    209: {
      theoryConditionsHtml: 'Quy tắc kim loại mạnh đẩy kim loại yếu ra khỏi dung dịch muối chỉ áp dụng trực tiếp cho các kim loại <b>không tan mãnh liệt trong nước ở nhiệt độ thường</b> (tức từ <code>Mg</code> trở về sau trong dãy Beketov)! Nếu thả <code>K, Na, Ba, Ca</code> vào dung dịch <code>CuSO₄</code>, chúng sẽ khử nước trước tạo <code>OH⁻ + H₂↑</code> rồi mới kết tủa <code>Cu(OH)₂↓</code> chứ tuyệt đối không tạo kim loại <code>Cu</code> bám thanh!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Quy trình xi mạ tự phát theo cơ chế trao đổi điện hóa (<i>Galvanic Displacement / Electroless Deposition</i>) ngày nay được dùng để chế tạo các hạt nano lõi – vỏ rỗng (như hạt nano <code>Ag–Au</code> hoặc <code>Fe–Cu</code> lưỡng kim) ứng dụng làm xúc tác khử nitrat nước ngầm và cảm biến quang học Raman tăng cường bề mặt (SERS)!',
      problems: {
        1: {
          howToThinkHtml: 'Thấy bài toán "nhúng thanh kim loại nặng <code>m₁</code> vào dung dịch muối, sau một thời gian cân lại nặng <code>m₂</code>" là lập tức bỏ qua giá trị tuyệt đối <code>m₁</code> khi tính chất hết, chỉ trích lấy hiệu số <code>Δm = m₂ − m₁</code> chia cho hiệu khối lượng mol trao đổi <code>ΔM = +8.0 g/mol</code>, và đọc kỹ chữ cuối câu hỏi là muối <b>mới sinh</b> hay muối <b>còn dư</b>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa phương pháp Tăng giảm khối lượng:</b> Sắt đứng trước đồng và không tác dụng với nước ở nhiệt độ thường, đồng thời giả thiết 100% <code>Cu</code> bám chặt lên thanh và thể tích <code>V = 0.200 L</code> không đổi cho phép áp dụng chính xác <code>Δm = (64.0 − 56.0)x = 8.0x = 51.20 − 50.00 = 1.20 g ⟹ x = 0.150 mol</code>; kiểm tra điều kiện biên <code>x = 0.150 &lt; n₀(CuSO₄) = 0.200 mol</code> và <code>x &lt; n₀(Fe) ≈ 0.893 mol</code> hoàn toàn thỏa mãn, suy ra lượng dư <code>0.050 mol</code> ứng với <code>C<sub>M</sub> = 0.050 ÷ 0.200 = 0.25 M</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Nếu tiếp tục ngâm thanh kim loại ở Bài 1 trong cốc đủ lâu cho đến khi dung dịch mất hoàn toàn màu xanh của ion <code>Cu²⁺</code> (phản ứng đạt <code>100%</code>), khối lượng cực đại của thanh kim loại khi lấy ra sấy khô là bao nhiêu gam? Nếu cạo riêng toàn bộ lớp đồng đỏ bám trên thanh lúc đó hòa tan hết vào dung dịch <code>HNO₃</code> đặc, nóng dư thì thu được bao nhiêu mol khí màu nâu đỏ <code>NO₂</code>?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Khối lượng cực đại của thanh kim loại khi CuSO₄ hết 100%:</b> Vì thanh sắt rất dư (<code>50.00 ÷ 56.0 ≈ 0.893 mol &gt; 0.200 mol</code>), toàn bộ <code>n₀(CuSO₄) = 0.200 mol</code> phản ứng hết làm thanh tăng cực đại <code>Δm<sub>max</sub> = 0.200 × (64.0 − 56.0) = 1.60 g</code>, đạt khối lượng <code>m<sub>max</sub> = 50.00 + 1.60 = 51.60 g</code>.</li><li><b>Hòa tan riêng lớp đồng bám (0.200 mol Cu) trong HNO₃ đặc nóng dư:</b> Theo phản ứng <code>Cu + 4HNO₃(đặc) ⟶ Cu(NO₃)₂ + 2NO₂↑ + 2H₂O</code> (bảo toàn electron: <code>2n<sub>Cu</sub> = 1n<sub>NO₂</sub></code>), số mol khí <code>NO₂</code> thoát ra là <code>2 × 0.200 = 0.400 mol</code>.</li></ul><div class="math-block">m<sub>thanh, max</sub> = 50.00 + 0.200 × 8.0 = <b>51.60 g</b> &nbsp;&nbsp;;&nbsp;&nbsp; n(NO₂) = 2 × n(Cu<sub>bám</sub>) = 2 × 0.200 = <b>0.400 mol</b></div><p><b>Kiểm chứng hóa học:</b> Thành phần thanh tại trạng thái bão hòa gồm <code>50.00 − 0.200 × 56.0 = 38.80 g Fe</code> lõi và <code>0.200 × 64.0 = 12.80 g Cu</code> vỏ, cộng lại đúng bằng <code>51.60 g</code> (cao hơn mốc <code>51.20 g</code> ở Bài 1 đúng <code>0.40 g</code> của <code>0.050 mol CuSO₄</code> còn dư).</p>'
        },
        2: {
          howToThinkHtml: 'Khi cùng một kim loại <code>R</code> hóa trị <code>II</code> nhúng vào muối đồng làm thanh <b>giảm</b> khối lượng nhưng nhúng vào muối bạc lại làm thanh <b>tăng</b> khối lượng, hãy nhìn ngay vào khối lượng kim loại kết tủa tương ứng với cùng <code>2 mol</code> electron trao đổi: <code>1 mol Cu (64 g) &lt; 1 mol R (M<sub>R</sub>) &lt; 2 mol Ag (216 g)</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn đương lượng điện hóa:</b> Kim loại <code>R</code> hóa trị <code>II</code> đứng trước <code>Cu</code> phản ứng theo tỉ lệ <code>1 : 1</code> với <code>Cu(NO₃)₂</code> (<code>0.050 × (M<sub>R</sub> − 64.0) = 0.050 ⟹ M<sub>R</sub> = 65.0 g/mol</code>) và theo tỉ lệ <code>1 : 2</code> với <code>AgNO₃</code> (<code>0.100 × 108.0 − 0.050 × M<sub>R</sub> = 7.55 ⟹ M<sub>R</sub> = 65.0 g/mol</code>); sự hội tụ nghiệm từ hai phương trình độc lập xác nhận duy nhất <code>R</code> là Kẽm (<code>Zn</code>, đứng trước <code>Cu</code>, hóa trị <code>II</code> bền). <b>Kiểm tra biên:</b> Nghiệm <code>65.0</code> nằm lọt trong miền <code>(64.0 ; 216.0)</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Nhúng một thanh kẽm <code>Zn</code> (<code>M = 65.0 g/mol</code>) dư vào cốc dung dịch chứa đồng thời <code>x</code> mol <code>Cu(NO₃)₂</code> và <code>y</code> mol <code>AgNO₃</code>. Sau khi cả hai muối đều phản ứng hết 100% và toàn bộ kim loại sinh ra bám hết lên thanh kẽm, người ta lấy thanh ra sấy khô cân lại thấy <b>khối lượng thanh không đổi so với ban đầu (<code>Δm = 0.00 g</code>)</b>! Hãy tìm tỉ số mol <code>x : y</code> giữa hai muối trong dung dịch đầu!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Biểu diễn độ biến thiên khối lượng ròng của thanh kẽm qua hai phản ứng:</b> Phản ứng <code>Zn + 2AgNO₃ ⟶ Zn(NO₃)₂ + 2Ag↓</code> tiêu thụ <code>0.5y</code> mol <code>Zn</code> và bám <code>y</code> mol <code>Ag</code>, làm thanh <b>tăng</b> <code>Δm₁ = (108.0 − 0.5 × 65.0)y = +75.5y</code> (<code>g</code>). Phản ứng <code>Zn + Cu(NO₃)₂ ⟶ Zn(NO₃)₂ + Cu↓</code> tiêu thụ <code>x</code> mol <code>Zn</code> và bám <code>x</code> mol <code>Cu</code>, làm thanh <b>giảm</b> <code>Δm₂ = −(65.0 − 64.0)x = −1.0x</code> (<code>g</code>).</li><li><b>Thiết lập điều kiện cân bằng khối lượng Δm<sub>tổng</sub> = 0:</b> Để độ tăng do bạc bù khít độ giảm do đồng, ta cho <code>Δm₁ + Δm₂ = 0</code>:</li></ul><div class="math-block">75.5y − 1.0x = 0 &nbsp;⟺&nbsp; x = 75.5y &nbsp;⟹&nbsp; ' + H.frac('n(Cu(NO₃)₂)', 'n(AgNO₃)') + ' = ' + H.frac('x', 'y') + ' = <b>75.5</b> &nbsp;(hay tỉ lệ nguyên tối giản <b>151 : 2</b>)</div><p><b>Kiểm chứng hóa học:</b> Thử với <code>x = 151 mol Cu(NO₃)₂</code> và <code>y = 2 mol AgNO₃</code>: tổng lượng <code>Zn</code> tan là <code>(151 + 1) × 65.0 = 9880 g</code>, tổng kim loại bám là <code>151 × 64.0 + 2 × 108.0 = 9664 + 216 = 9880 g</code> ⇒ <code>Δm = 0.00 g</code> tuyệt đối chính xác!</p>'
        },
        3: {
          howToThinkHtml: 'Khi thả hỗn hợp nhiều kim loại vào hỗn hợp nhiều muối, đừng viết phương trình phân tử rời rạc mà hãy lập ngay <b>ngân sách electron tổng thể</b>: xếp kim loại nhường e từ mạnh đến yếu (<code>Mg → Fe</code>), xếp ion nhận e từ mạnh đến yếu (<code>Ag⁺ → Cu²⁺</code>), rồi đối chiếu tổng cung – tổng cầu electron để gạch ranh giới pha rắn và pha dung dịch!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa quy tắc thứ tự ưu tiên điện hóa:</b> Tổng cầu electron để kết tủa hết <code>0.080 mol Ag⁺</code> và <code>0.050 mol Cu²⁺</code> là <code>0.180 mol e</code>, nằm lớn hơn nguồn <code>Mg (0.100 mol e)</code> nhưng nhỏ hơn tổng nguồn <code>Mg + Fe→Fe²⁺ (0.200 mol e)</code>; sự có mặt của <code>Fe</code> kim loại dư (<code>0.010 mol</code>) khóa chặt sắt trong dung dịch ở mức <code>Fe²⁺ (0.040 mol)</code> không cho lên <code>Fe³⁺</code>, tạo chất rắn <code>X</code> gồm <code>0.080 mol Ag + 0.050 mol Cu + 0.010 mol Fe = 12.40 g</code>. <b>Kiểm tra biên điện tích:</b> Dung dịch chứa <code>0.050 mol Mg²⁺ + 0.040 mol Fe²⁺</code> cân bằng khít với <code>0.180 mol NO₃⁻</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Tách lấy toàn bộ phần dung dịch nước lọc thu được sau phản ứng ở Bài 3, cho tác dụng với lượng dư dung dịch <code>NaOH</code> loãng, lọc lấy toàn bộ kết tủa đem nung ngoài không khí đến khối lượng không đổi thì thu được bao nhiêu gam chất rắn khan (cho <code>Mg = 24.0, Fe = 56.0, O = 16.0</code>)?',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Xác định thành phần cation trong dung dịch nước lọc ở Bài 3:</b> Nước lọc chứa toàn bộ <code>0.050 mol Mg(NO₃)₂</code> và <code>0.040 mol Fe(NO₃)₂</code> (không còn <code>Ag⁺, Cu²⁺</code>). Khi thêm <code>NaOH</code> dư, cả hai cation không lưỡng tính kết tủa hoàn toàn thành <code>0.050 mol Mg(OH)₂↓</code> và <code>0.040 mol Fe(OH)₂↓</code>.</li><li><b>Bẫy oxi hóa khi nung ngoài không khí đến khối lượng không đổi:</b> <code>Mg(OH)₂</code> nhiệt phân thành <code>0.050 mol MgO (M = 40.0)</code>; riêng <code>Fe(OH)₂</code> bị oxi không khí oxi hóa hoàn toàn lên sắt(III) oxit <code>Fe₂O₃ (M = 160.0)</code> theo bảo toàn nguyên tố Fe: <code>n(Fe₂O₃) = 0.040 ÷ 2 = 0.020 mol</code>!</li></ul><div class="math-block">m<sub>oxit rắn</sub> = m(MgO) + m(Fe₂O₃) = 0.050 × 40.0 + 0.020 × 160.0 = 2.00 + 3.20 = <b>5.20 g</b></div><p><b>Kiểm chứng hóa học:</b> Nếu thí sinh quên chữ <i>"nung ngoài không khí"</i> mà viết nhầm thành <code>0.040 mol FeO (2.88 g)</code> sẽ tính ra đáp số sai <code>4.88 g</code> (thiếu mất <code>0.010 mol O₂ = 0.32 g</code> từ không khí cộng vào <code>FeO</code> tạo <code>Fe₂O₃</code>!).</p>'
        },
        4: {
          howToThinkHtml: 'Gặp cặp chất <b><code>Fe + AgNO₃</code></b> là phải bật ngay đèn cảnh báo đỏ kiểm tra tỉ số <code>T = n(AgNO₃) ÷ n(Fe)</code> trên trục 3 mốc <code>(0 — 2 — 3)</code>! Khác hẳn với <code>Cu²⁺</code> dừng ở <code>2</code>, ion <code>Ag⁺</code> còn dư sau mốc <code>2</code> sẽ oxi hóa tiếp <code>Fe²⁺ ⟶ Fe³⁺ + Ag↓</code> cho đến tận mốc <code>3</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa phản ứng hai nấc Fe – Ag⁺:</b> Vì thế khử chuẩn <code>E°(Ag⁺/Ag) = +0.80 V &gt; E°(Fe³⁺/Fe²⁺) = +0.77 V</code> và tại Bài 4 tỉ số <code>T = 0.130 ÷ 0.050 = 2.60 ∈ (2 ; 3)</code>, toàn bộ <code>0.050 mol Fe</code> tan hết ở nấc 1 tạo <code>0.100 mol Ag</code> rồi <code>0.030 mol AgNO₃</code> dư phản ứng hết ở nấc 2 với <code>Fe(NO₃)₂</code> tạo thêm <code>0.030 mol Ag</code>, cho tổng <code>0.130 mol Ag = 14.04 g</code> và dung dịch đúng hai muối <code>Fe(NO₃)₂ (0.020 mol) + Fe(NO₃)₃ (0.030 mol)</code>. <b>Kiểm tra biên:</b> Tổng <code>n(Ag↓) = 0.130 &lt; 3n(Fe) = 0.150 mol</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Vẫn dùng <code>2.80 g</code> bột sắt (<code>0.050 mol Fe</code>) như ở Bài 4, nhưng nếu nhúng vào dung dịch chứa <code>0.180 mol AgNO₃</code> (hoặc nâng cao hơn: dung dịch chứa đồng thời <code>0.100 mol AgNO₃</code> và <code>0.080 mol FeCl₃</code> — cẩn thận có ion <code>Cl⁻</code>!), hãy tính khối lượng kết tủa ở trường hợp <code>0.180 mol AgNO₃</code> và nêu rõ hai muối nào nằm trong dung dịch sau phản ứng!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Xét tỉ số T khi tăng AgNO₃ lên 0.180 mol:</b> Với <code>n(Fe) = 0.050 mol</code> và <code>n(AgNO₃) = 0.180 mol</code>, tỉ số <code>T = 0.180 ÷ 0.050 = 3.60 &gt; 3</code> vượt qua cả mốc oxi hóa cực đại của sắt!</li><li><b>Xác định chất hết – chất dư và khối lượng kết tủa:</b> Toàn bộ <code>0.050 mol Fe</code> bị oxi hóa kịch trần lên <code>Fe(NO₃)₃</code> theo phương trình tổng gộp <code>Fe + 3AgNO₃ ⟶ Fe(NO₃)₃ + 3Ag↓</code>, chỉ tiêu thụ tối đa <code>3 × 0.050 = 0.150 mol AgNO₃</code> và để dư <code>0.180 − 0.150 = 0.030 mol AgNO₃</code> trong dung dịch.</li></ul><div class="math-block">n(Ag↓) = min[0.180 ; 3 × 0.050] = 0.150 mol &nbsp;⟹&nbsp; m(Ag↓) = 0.150 × 108.0 = <b>16.20 g</b></div><p><b>Kiểm chứng hóa học:</b> Lúc này dung dịch sau phản ứng cũng chứa <b>hai muối</b> nhưng không còn là hai muối sắt như Bài 4 nữa, mà là <code>0.050 mol Fe(NO₃)₃</code> và <code>0.030 mol AgNO₃</code> còn dư! (Và nếu trong dung dịch có mặt ion <code>Cl⁻</code> thì ngoài <code>Ag↓</code> còn phải cộng thêm kết tủa trắng <code>AgCl↓</code>!).</p>'
        }
      }
    },

    210: {
      theoryConditionsHtml: 'Khi pha chế oleum <code>H₂SO₄·nSO₃</code> vào dung dịch axit loãng hoặc nước, điều kiện để thu được dung dịch axit <code>H₂SO₄</code> thông thường (<code>C% ≤ 100%</code>) là số mol nước có sẵn trong dung dịch loãng phải lớn hơn hoặc bằng <code>n × n<sub>oleum</sub></code>; nếu thiếu nước thì hỗn hợp sau trộn lại trở thành một <b>oleum mới có chỉ số <code>n′ &lt; n</code></b>! Khi hòa tan sắt/oxit sắt trong <code>H₂SO₄</code> đặc, nhớ rằng <code>H₂SO₄</code> đặc, <b>nguội</b> thụ động hóa <code>Al, Fe, Cr</code> nên bắt buộc phải đun nóng!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Trong quy trình công nghiệp <i> Tiếp xúc kép — Hấp thụ kép (DCDA: Double Contact Double Absorption)</i> hiện đại, việc kiểm soát chính xác tỉ lệ pha trộn giữa tháp oleum <code>20–65% SO₃</code> tự do và tháp axit <code>98.5%</code> giúp nâng hiệu suất thu hồi lưu huỳnh lên tới <code>99.95%</code>, gần như triệt tiêu hoàn toàn khí thải mưa axit <code>SO₂</code> ra bầu khí quyển!',
      problems: {
        1: {
          howToThinkHtml: 'Đứng trước công thức oleum <code>H₂SO₄·nSO₃</code>, hãy nhìn thẳng vào số nguyên tử Lưu huỳnh trong một phân tử: có <code>1</code> nguyên tử S ở gốc <code>H₂SO₄</code> cộng với <code>n</code> nguyên tử S ở gốc <code>SO₃</code> = tổng cộng <code>(n + 1)</code> nguyên tử S! Vậy khi hòa vào nước rồi trung hòa bằng <code>NaOH</code>, cứ <code>1 mol</code> oleum sẽ tạo <code>(n + 1) mol Na₂SO₄</code> và tiêu tốn <code>2(n + 1) mol NaOH</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn lưu huỳnh qua chuẩn độ oleum:</b> Phản ứng hợp nước và trung hòa bằng <code>0.200 mol NaOH</code> diễn ra hoàn toàn tạo muối trung hòa <code>Na₂SO₄ (0.100 mol)</code>, nghĩa là tổng số mol <code>H₂SO₄</code> trong dung dịch <code>X</code> là <code>0.100 mol</code> (nặng <code>9.80 g</code>); hiệu khối lượng <code>9.80 − 8.45 = 1.35 g</code> chính là lượng <code>H₂O</code> cộng vào <code>SO₃</code> cho <code>n(SO₃) = 1.35 ÷ 18.0 = 0.075 mol</code> và <code>n(H₂SO₄ gốc) = 0.025 mol</code>, chốt <code>n = 3</code>. <b>Kiểm tra biên:</b> Khối lượng mol mỗi nguyên tử S trong oleum là <code>8.45 ÷ 0.100 = 84.5 g/mol ∈ (80.0 ; 98.0)</code> hoàn toàn hợp lệ.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Trong công nghiệp hóa chất quốc tế, nhãn thương mại của một bình oleum được ghi theo hai thông số: (a) <b>Hàm lượng <code>%SO₃</code> tự do</b> (phần trăm khối lượng của <code>nSO₃</code> trong phân tử <code>H₂SO₄·nSO₃</code>); và (b) <b>Độ mạnh <code>%H₂SO₄</code> tương đương</b> (khối lượng <code>H₂SO₄</code> thu được sau khi hợp nước từ <code>100 g</code> oleum). Hãy tính chính xác cả hai thông số này cho loại oleum <code>H₂SO₄·3SO₃</code> vừa tìm được ở Bài 1!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Tính hàm lượng %SO₃ tự do trong H₂SO₄·3SO₃ (M = 338.0 g/mol):</b> Trong <code>1 mol</code> (<code>338.0 g</code>) oleum này có chứa <code>3 mol SO₃</code> tự do nặng <code>3 × 80.0 = 240.0 g</code> (còn lại <code>98.0 g</code> là <code>H₂SO₄</code> nền).</li><li><b>Tính độ mạnh %H₂SO₄ tương đương (C* &gt; 100%):</b> Khi hợp nước hoàn toàn, <code>338.0 g</code> oleum sinh ra <code>4 mol H₂SO₄</code> nặng <code>4 × 98.0 = 392.0 g</code> (tỉ số này cũng bằng đúng <code>9.80 g ÷ 8.45 g</code> ở Bài 1!).</li></ul><div class="math-block">%m(SO₃<sub>tự do</sub>) = ' + H.frac('240.0', '338.0') + ' × 100% ≈ <b>71.01%</b> &nbsp;&nbsp;;&nbsp;&nbsp; C*(H₂SO₄<sub>tương đương</sub>) = ' + H.frac('392.0', '338.0') + ' × 100% ≈ <b>115.98%</b></div><p><b>Kiểm chứng hóa học:</b> Giữa hai thông số công nghiệp luôn tồn tại hằng đẳng thức tuyến tính <code>C* = 100% + (18 ÷ 80) × %SO₃<sub>tự do</sub> = 100% + 0.225 × 71.006% = 115.98%</code> (khớp tuyệt đối 100%!).</p>'
        },
        2: {
          howToThinkHtml: 'Khi pha <code>m</code> gam oleum vào dung dịch <code>H₂SO₄</code> loãng, hãy tách bạch hai con số ở tử số và mẫu số của biểu thức <code>C%</code>: ở <b>mẫu số</b>, khối lượng cả cốc chỉ tăng đúng <code>+m</code> gam (vì nước lấy ngay từ trong cốc!); nhưng ở <b>tử số</b>, khối lượng chất tan <code>H₂SO₄</code> lại tăng tới <code>+C* × m</code> gam (với <code>C* = 294 ÷ 258 &gt; 1</code>)!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa quy tắc đường chéo nồng độ ảo:</b> Dung dịch đầu <code>250 g H₂SO₄ 17.0%</code> chứa <code>42.5 g H₂SO₄</code> và <code>207.5 g H₂O</code> (dư nước để chuyển hóa hết <code>SO₃</code>); quy đổi <code>H₂SO₄·2SO₃ (M = 258.0)</code> thành nồng độ axit ảo <code>C* = (3 × 98.0 ÷ 258.0) × 100% = (4900/43)%</code> rồi giải <code>[42.5 + (49/43)m] ÷ (250 + m) = 0.500</code> cho nghiệm nguyên <code>m = 129 g</code>. <b>Kiểm tra biên dung môi:</b> Lượng nước đã hóa hợp là <code>18.0 g &lt; 207.5 g</code> có sẵn.',
          extensionHtml: '<b>Bài toán mở rộng ngược chiều công nghiệp từ Bài 2:</b> Thay vì đem oleum pha loãng thành axit <code>50%</code>, trong tháp hấp thụ nhà máy axit sunfuric người ta bơm khí <code>SO₃</code> tinh khiết hấp thụ vào đúng <code>100.0 kg</code> dung dịch <code>H₂SO₄ 98.0%</code> để toàn bộ chất lỏng trong tháp chuyển hóa hoàn toàn thành oleum <code>H₂SO₄·2SO₃</code>! Hãy tính khối lượng khí <code>SO₃</code> (<code>kg</code>, làm tròn 2 chữ số thập phân) cần bơm vào tháp!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Giai đoạn 1 — Khử sạch 2.0% nước trong 100.0 kg dung dịch H₂SO₄ 98.0%:</b> Dung dịch đầu chứa <code>98.0 kg H₂SO₄</code> (<code>1.000 kmol</code>) và <code>2.0 kg H₂O</code> (<code>2.0 ÷ 18.0 = 1/9 kmol</code>). Phản ứng <code>SO₃ + H₂O ⟶ H₂SO₄</code> tiêu tốn <code>1/9 kmol SO₃</code> và tạo thêm <code>1/9 kmol H₂SO₄</code>, nâng tổng lượng <code>H₂SO₄</code> khan 100% lên <code>1 + 1/9 = 10/9 kmol</code>.</li><li><b>Giai đoạn 2 — Bão hòa H₂SO₄ khan thành H₂SO₄·2SO₃:</b> Cần cộng thêm <code>2 × (10/9) = 20/9 kmol SO₃</code>. Tổng cộng cả hai giai đoạn cần <code>1/9 + 20/9 = 21/9 = 7/3 kmol SO₃</code>!</li></ul><div class="math-block">m(SO₃<sub>cần bơm</sub>) = ' + H.frac('7', '3') + ' kmol × 80.0 kg/kmol = ' + H.frac('560.0', '3') + ' kg ≈ <b>186.67 kg</b></div><p><b>Kiểm chứng hóa học:</b> Tổng khối lượng oleum thu được là <code>100.0 + 560/3 = 860/3 kg</code>, tương ứng đúng <code>(860/3) ÷ 258.0 = 10/9 kmol H₂SO₄·2SO₃</code> (bảo toàn cả khối lượng lẫn lưu huỳnh và hiđro 100%!).</p>'
        },
        3: {
          howToThinkHtml: 'Khi hỗn hợp gồm nhiều kim loại và nhiều oxit có mức oxi hóa chồng chéo (<code>Fe, FeO, CuO, Fe₃O₄...</code>) tan hoàn toàn trong <code>H₂SO₄</code> đặc nóng dư sinh <code>SO₂</code>, hãy "đập nhỏ" ngay toàn bộ hỗn hợp thành <b><code>{Kim loại nguyên chất + Nguyên tử O}</code></b> và ghép công thức bất biến <code>m<sub>muối</sub> = m<sub>KL</sub> + 96 × [n(O) + n(SO₂)]</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa quy đổi nguyên tử &amp; bảo toàn gốc sunfat:</b> Axit <code>H₂SO₄</code> đặc nóng lấy dư đảm bảo hòa tan hoàn toàn pha rắn tạo muối sunfat trung hòa duy nhất và sản phẩm khử duy nhất <code>SO₂ (0.18 mol)</code>; tách <code>m<sub>KL</sub> = 13.12 − 1.60 = 11.52 g</code> và <code>n(O) = 1.60 ÷ 16.0 = 0.10 mol</code>, bảo toàn electron kết hợp bảo toàn điện tích trong muối cho <code>n(SO₄²⁻<sub>muối</sub>) = n(O) + n(SO₂) = 0.28 mol</code>, suy ra <code>m<sub>muối</sub> = 11.52 + 96.0 × 0.28 = 38.40 g</code>. <b>Kiểm tra biên:</b> Khối lượng muối lớn hơn khối lượng kim loại đúng bằng <code>26.88 g</code> gốc sunfat.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Từ dữ kiện của Bài 3 (<code>13.12 g</code> hỗn hợp gồm <code>Fe, FeO, CuO</code> chứa <code>1.60 g O</code>, tác dụng <code>H₂SO₄</code> đặc nóng dư thu được <code>0.18 mol SO₂</code>), hãy tính: (a) Tổng số mol <code>H₂SO₄</code> đã thực sự tham gia phản ứng; và (b) Số mol cụ thể của từng chất <code>Fe, FeO, CuO</code> trong <code>13.12 g</code> hỗn hợp ban đầu (cho <code>Fe = 56.0, Cu = 64.0</code>)!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>(a) Tổng số mol H₂SO₄ đã phản ứng:</b> Theo Bảo toàn nguyên tố Lưu huỳnh, lượng axit phản ứng phân bố vào gốc sunfat tạo muối (<code>0.28 mol</code>) và khí thoát ra <code>SO₂ (0.18 mol)</code> ⇒ <code>n(H₂SO₄<sub>pư</sub>) = 0.28 + 0.18 = 0.46 mol</code>.</li><li><b>(b) Giải hệ 3 ẩn a = n(Fe), b = n(FeO), c = n(CuO):</b> Lập hệ (1) số mol O: <code>b + c = 0.10</code>; (2) bảo toàn e cho hỗn hợp gốc lên <code>Fe³⁺, Cu²⁺</code>: <code>3a + 1b + 0c = 2 × 0.18 = 0.36</code>; (3) khối lượng kim loại: <code>56(a + b) + 64c = 11.52</code>. Thay <code>c = 0.10 − b</code> vào (3) được <code>56a − 8b = 5.12 ⟺ 7a − b = 0.64</code>, cộng với (2) cho <code>10a = 1.00</code>!</li></ul><div class="math-block">n(H₂SO₄<sub>pư</sub>) = <b>0.46 mol</b> &nbsp;&nbsp;;&nbsp;&nbsp; a = n(Fe) = <b>0.10 mol</b> , &nbsp; b = n(FeO) = <b>0.06 mol</b> , &nbsp; c = n(CuO) = <b>0.04 mol</b></div><p><b>Kiểm chứng hóa học:</b> Thử lại tổng khối lượng <code>0.10 × 56 + 0.06 × 72 + 0.04 × 80 = 5.60 + 4.32 + 3.20 = 13.12 g</code> trùng khít 100% với đề gốc!</p>'
        },
        4: {
          howToThinkHtml: 'Khi đề bài mô tả "đun kim loại với lượng hạn chế <code>H₂SO₄</code> đặc sinh ra hỗn hợp hai khí <code>SO₂</code> và <code>H₂</code>", đó là dấu hiệu của <b>sự chuyển dịch tâm oxi hóa từ <code>S⁺⁶</code> sang <code>H⁺</code> khi axit loãng dần</b> — tuyệt đối không nhân đôi số mol kim loại để tìm axit, mà phải dùng Bảo toàn Lưu huỳnh <code>n(H₂SO₄) = n(SO₄²⁻<sub>muối</sub>) + n(SO₂)</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn electron – lưu huỳnh hai giai đoạn:</b> Kẽm có hóa trị <code>II</code> không đổi và cả hai chất đều phản ứng vừa hết nên dung dịch chỉ chứa <code>0.25 mol ZnSO₄</code>; bảo toàn electron (<code>Zn → Zn²⁺ + 2e</code>, cả <code>SO₂</code> lẫn <code>H₂</code> đều nhận <code>2e</code>) khóa chặt tổng mol khí <code>a + b = 0.25 mol</code>, ghép với <code>M̄<sub>X</sub> = 39.2 g/mol</code> giải ra <code>n(SO₂) = 0.15 mol, n(H₂) = 0.10 mol</code>, từ đó bảo toàn lưu huỳnh cho <code>n(H₂SO₄) = 0.25 + 0.15 = 0.40 mol</code>. <b>Kiểm tra biên:</b> <code>0.40 mol</code> nằm giữa cận dưới axit loãng (<code>0.25</code>) và cận trên axit đặc (<code>0.50</code>).',
          extensionHtml: '<b>Bài toán mở rộng bẫy hóa trị Sắt từ Bài 4:</b> Nếu thay <code>0.25 mol Zn</code> ở Bài 4 bằng <code>14.00 g</code> bột sắt (<code>Fe = 56.0</code>, tức <code>0.25 mol Fe</code>) đun nóng hoàn toàn với dung dịch chứa đúng <code>0.40 mol H₂SO₄</code> đặc (giả thiết toàn bộ axit phản ứng hết và chỉ sinh sản phẩm khử duy nhất là <code>SO₂</code>, không sinh <code>H₂</code>), hãy biện luận muối thu được và tính khối lượng muối khan trong dung dịch!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Xét tỉ số định miền n(H₂SO₄) / n(Fe) (tương tự trục sắt):</b> Hòa tan hết <code>Fe</code> lên <code>Fe₂(SO₄)₃</code> cần tỉ lệ <code>6 : 2 = 3.0</code> (tức <code>0.75 mol H₂SO₄</code>); hòa tan hết <code>Fe</code> về <code>FeSO₄</code> (do <code>Fe + Fe₂(SO₄)₃ ⟶ 3FeSO₄</code>) cần tỉ lệ <code>2 : 1 = 2.0</code> (tức <code>0.50 mol H₂SO₄</code>).</li><li><b>Phát hiện Fe còn dư và axit hết ở nấc FeSO₄:</b> Vì đề chỉ có <code>0.40 mol H₂SO₄ &lt; 0.50 mol</code>, nên <b><code>H₂SO₄</code> hết sạch còn kim loại <code>Fe</code> dư</b>! Toàn bộ phản ứng quy về duy nhất phương trình <code>Fe + 2H₂SO₄ ⟶ FeSO₄ + SO₂↑ + 2H₂O</code>: <code>0.40 mol H₂SO₄</code> chỉ hòa tan được <code>0.20 mol Fe</code> tạo <code>0.20 mol FeSO₄</code> (còn dư <code>0.05 mol Fe</code> rắn không tan!).</li></ul><div class="math-block">n(FeSO₄) = ' + H.frac('1', '2') + ' × n(H₂SO₄) = 0.20 mol &nbsp;⟹&nbsp; m(FeSO₄<sub>khan</sub>) = 0.20 × 152.0 = <b>30.40 g</b></div><p><b>Kiểm chứng hóa học:</b> Bảo toàn lưu huỳnh: <code>0.40 mol H₂SO₄ = 0.20 mol FeSO₄ + 0.20 mol SO₂</code>; bảo toàn e: <code>0.20 mol Fe → Fe²⁺</code> nhường <code>0.40 mol e</code> khớp <code>0.20 mol SO₂</code> nhận <code>0.40 mol e</code>!</p>'
        }
      }
    },

    211: {
      theoryConditionsHtml: 'Ba điều kiện ranh giới sống còn của Hóa hữu cơ hiđrocacbon không no: (1) Chỉ liên kết ba <b>đầu mạch</b> (<code>H−C≡C−R</code>) mới tạo kết tủa với <code>AgNO₃/NH₃</code>, còn ankin có nối ba giữa mạch như but-2-in (<code>CH₃−C≡C−CH₃</code>) hoàn toàn không phản ứng! (2) Định luật bảo toàn liên kết <code>π</code> chỉ áp dụng cho các liên kết <code>π</code> kém bền mạch hở/nhánh (vòng thơm benzen không cộng <code>Br₂</code> dung dịch!); (3) Trong dung dịch nước ở nhiệt độ thường, khí <code>H₂</code> dư không phản ứng với <code>Br₂(dd)</code>.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Phản ứng gắn chọn lọc nhóm ankin đầu mạch <code>−C≡CH</code> mà bạn học trong chuyên đề này chính là nền tảng của <b>Hóa học Click (CuAAC — Giải Nobel Hóa học 2022 cho Sharpless, Meldal &amp; Bertozzi)</b>, cho phép các nhà hóa sinh "khâu" phân tử thuốc phát huỳnh quang vào tế bào sống với độ chính xác nguyên tử!',
      problems: {
        1: {
          howToThinkHtml: 'Gặp dây chuyền phân tích hỗn hợp khí <code>Ankan – Anken – Ankin đầu mạch</code>, hãy kiểm tra ngay thứ tự hai chốt lọc: bình (1) <code>AgNO₃/NH₃</code> dư bắt riêng ankin thành kết tủa rắn (<code>1 mol C₂H₂ → 1 mol C₂Ag₂ = 240 g</code>), bình (2) <code>Br₂</code> dư bắt riêng anken làm khối lượng bình tăng (<code>Δm<sub>bình 2</sub> = m<sub>anken</sub></code>), phần còn lại là ankan!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa tách chọn lọc theo bậc lai hóa cacbon:</b> Vì <code>AgNO₃/NH₃</code> và <code>Br₂</code> đều lấy dư ở cùng điều kiện khí lý tưởng (<code>%V = %n</code>), bình (1) tách định lượng 100% <code>n(C₂H₂) = 12.0 ÷ 240.0 = 0.050 mol</code>, để dòng khí còn lại đi sang bình (2) tách định lượng 100% <code>n(C₂H₄) = 2.80 ÷ 28.0 = 0.100 mol</code>; phần metan trơ là <code>0.250 − 0.050 − 0.100 = 0.100 mol</code>, chiếm <code>40.0%</code>. <b>Kiểm tra biên phân tử khối kết tủa:</b> <code>M(C₂Ag₂) = 24 + 216 = 240.0 g/mol</code> (đã trừ 2 nguyên tử H bị thế!).',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Đem đốt cháy hoàn toàn <code>0.250 mol</code> hỗn hợp khí <code>X</code> đã xác định thành phần ở Bài 1 (<code>0.100 mol CH₄</code>, <code>0.100 mol C₂H₄</code> và <code>0.050 mol C₂H₂</code>) trong khí oxi dư, rồi dẫn toàn bộ sản phẩm cháy (<code>CO₂</code> và hơi <code>H₂O</code>) hấp thụ hết vào bình đựng dung dịch <code>Ca(OH)₂</code> dư. Hãy tính khối lượng kết tủa thu được và cho biết khối lượng phần <b>dung dịch</b> trong bình tăng hay giảm bao nhiêu gam!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Bảo toàn nguyên tố C và H khi đốt cháy hoàn toàn hỗn hợp X:</b> Tổng số mol <code>CO₂</code> là <code>n(CO₂) = 1(0.100) + 2(0.100) + 2(0.050) = 0.400 mol</code>; tổng số mol nước là <code>n(H₂O) = 2(0.100) + 2(0.100) + 1(0.050) = 0.450 mol</code>.</li><li><b>Khối lượng kết tủa và độ biến thiên khối lượng dung dịch Ca(OH)₂ dư:</b> Do kiềm dư nên <code>m(CaCO₃↓) = 0.400 × 100.0 = 40.00 g</code>. Tổng khối lượng sản phẩm cháy đi vào bình là <code>m<sub>vào</sub> = 0.400 × 44.0 + 0.450 × 18.0 = 17.60 + 8.10 = 25.70 g &lt; 40.00 g</code> kết tủa tách khỏi pha lỏng!</li></ul><div class="math-block">m(CaCO₃↓) = <b>40.0 g</b> &nbsp;&nbsp;;&nbsp;&nbsp; Δm<sub>dd</sub> = m<sub>vào</sub> − m<sub>↓</sub> = 25.70 − 40.00 = <b>−14.30 g (dung dịch giảm 14.30 g)</b></div><p><b>Kiểm chứng hóa học:</b> Phân biệt thật rõ hai câu hỏi kinh điển: khối lượng <i>cả bình</i> vôi trong <b>tăng <code>25.70 g</code></b>, nhưng khối lượng <i>phần dung dịch</i> (trừ cặn <code>CaCO₃</code> dưới đáy) lại <b>giảm <code>14.30 g</code></b>!</p>'
        },
        2: {
          howToThinkHtml: 'Khi nung hỗn hợp hiđrocacbon không no với <code>H₂ (Ni, t°)</code> "một thời gian" tạo hỗn hợp <code>Y</code> rồi dẫn <code>Y</code> qua <code>Br₂</code> dư: tuyệt đối đừng đặt ẩn hiệu suất từng phản ứng! Hãy kích hoạt ngay bộ đôi bất biến: <b>Bảo toàn Khối lượng</b> tìm <code>n<sub>Y</sub></code> ⟶ lấy hiệu <code>n<sub>X</sub> − n<sub>Y</sub> = n(H₂ pư)</code> ⟶ dùng <b>Bảo toàn Liên kết <code>π</code></b> lấy <code>∑n<sub>π</sub> − n(H₂ pư) = n(Br₂ pư)</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bảo toàn khối lượng pha khí &amp; liên kết π:</b> Bình kín với xúc tác rắn <code>Ni</code> giữ nguyên tổng khối lượng khí <code>m<sub>Y</sub> = m<sub>X</sub> = 13.20 g</code>, kết hợp <code>M̄<sub>Y</sub> = 24.0 g/mol</code> cho <code>n<sub>Y</sub> = 0.55 mol</code> và độ giảm số mol <code>n(H₂ pư) = 0.80 − 0.55 = 0.25 mol</code>; vì cả <code>C₂H₂ (2π)</code> và propen <code>C₃H₆ (1π)</code> đều mạch hở cộng hoàn toàn vào <code>Br₂</code> dư trong khi <code>H₂</code> dư trơ với <code>Br₂(dd)</code>, bảo toàn <code>0.50 mol π</code> chốt <code>n(Br₂) = 0.50 − 0.25 = 0.25 mol</code>. <b>Kiểm tra biên:</b> <code>n(H₂ pư) = 0.25 &lt; n₀(H₂) = 0.45 mol</code>.',
          extensionHtml: '<b>Bài toán mở rộng bất biến đốt cháy từ Bài 2:</b> Nếu không dẫn hỗn hợp khí <code>Y</code> (gồm cả 6–7 chất sau khi nung qua xúc tác <code>Ni</code> ở Bài 2) vào nước brom mà đem đốt cháy hoàn toàn toàn bộ <code>Y</code> trong oxi, hãy tính số mol khí <code>O₂</code> tối thiểu cần dùng và giải thích vì sao ta không hề cần dùng tới dữ kiện tỉ khối <code>d<sub>Y/H₂</sub> = 12.0</code> cho phép tính đốt cháy này!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Định lý bất biến thành phần nguyên tố qua lò xúc tác Ni:</b> Phản ứng cộng <code>H₂</code> trong bình kín chỉ sắp xếp lại liên kết giữa các nguyên tử <code>C</code> và <code>H</code>, nên tổng số mol nguyên tử <code>C</code> và <code>H</code> trong hỗn hợp <code>Y</code> bằng hệt trong hỗn hợp <code>X</code> ban đầu (hoàn toàn không phụ thuộc phản ứng nung đạt hiệu suất bao nhiêu hay tỉ khối của <code>Y</code> bằng mấy!).</li><li><b>Tính lượng O₂ đốt cháy tương đương hỗn hợp gốc X (0.15 mol C₂H₂, 0.20 mol C₃H₆, 0.45 mol H₂):</b> Tổng <code>n(CO₂) = ∑n(C) = 2(0.15) + 3(0.20) = 0.90 mol</code>; tổng <code>n(H₂O) = ½∑n(H) = 1(0.15) + 3(0.20) + 1(0.45) = 1.20 mol</code>.</li></ul><div class="math-block">n(O₂<sub>đốt Y</sub>) = n(O₂<sub>đốt X</sub>) = n(CO₂) + ' + H.frac('1', '2') + 'n(H₂O) = 0.90 + 0.5 × 1.20 = <b>1.50 mol O₂</b></div><p><b>Kiểm chứng hóa học:</b> Cộng trực tiếp từng chất trong <code>X</code>: <code>0.15 × 2.5 + 0.20 × 4.5 + 0.45 × 0.5 = 0.375 + 0.900 + 0.225 = 1.500 mol O₂</code> (trùng khít 100%!).</p>'
        },
        3: {
          howToThinkHtml: 'Thấy crăckinh nhiệt một ankan <code>C<sub>n</sub>H<sub>2n+2</sub></code> thành hỗn hợp ankan nhỏ hơn, monoanken và <code>H₂</code> là nhớ ngay quy luật tô-pô tách đôi <code>1 phân tử mẹ ⟶ 2 phân tử con</code>: độ tăng số mol khí luôn bằng số mol ankan đã crăckinh (<code>n<sub>Y</sub> − n₀ = n<sub>pư</sub></code>), kéo theo tỉ số khối lượng mol <code>M₀ ÷ M̄<sub>Y</sub> = 1 + h</code>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa bất biến tách đôi bậc 1 trong crăckinh:</b> Cả 3 hướng nhiệt phân của butan (<code>CH₄ + C₃H₆</code>; <code>C₂H₆ + C₂H₄</code>; <code>C₄H₈ + H₂</code>) đều biến <code>1 mol</code> khí thành <code>2 mol</code> khí và sinh đúng <code>1 mol</code> monoanken cho mỗi mol butan phản ứng; với <code>M̄<sub>Y</sub> = 10.0 × M(He) = 40.0 g/mol</code> và bảo toàn khối lượng trên <code>1.00 mol C₄H₁₀ (58.0 g)</code>, ta tìm được <code>n<sub>Y</sub> = 58.0 ÷ 40.0 = 1.45 mol</code>, suy ra <code>n<sub>pư</sub> = 0.45 mol</code> hay hiệu suất <code>45.0%</code>. <b>Kiểm tra biên:</b> <code>29.0 ≤ M̄<sub>Y</sub> = 40.0 ≤ 58.0 g/mol</code>.',
          extensionHtml: '<b>Bài toán mở rộng trích mẫu từ Bài 3:</b> Trích lấy một mẫu gồm đúng <code>0.290 mol</code> hỗn hợp khí <code>Y</code> (có <code>d<sub>Y/He</sub> = 10.0</code>, thu được từ lò crăckinh butan ở Bài 3) rồi sục chậm qua bình đựng dung dịch nước brom dư ở điều kiện thường (không chiếu sáng). Hãy tính số mol <code>Br₂</code> đã tham gia phản ứng!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Xác lập tỉ lệ mol Anken trong hỗn hợp chuẩn 1.45 mol Y của Bài 3:</b> Ở cả 3 hướng phản ứng (tạo <code>C₃H₆</code>, <code>C₂H₄</code> hoặc <code>C₄H₈</code>), cứ <code>1 mol C₄H₁₀</code> bị crăckinh đều sinh ra đúng <code>1 mol</code> monoanken (<code>1π</code>). Vậy khi xét chuẩn <code>1.00 mol C₄H₁₀</code> (hiệu suất <code>45%</code>), trong <code>1.45 mol</code> hỗn hợp <code>Y</code> luôn có đúng <code>0.45 mol</code> anken!</li><li><b>Quy đổi theo tỉ lệ mẫu trích 0.290 mol Y:</b> Tỉ số quy mô giữa mẫu trích và mẻ chuẩn là <code>k = 0.290 ÷ 1.45 = 0.20</code> (tức đúng bằng <code>1/5</code> mẻ chuẩn!). Vì ankan và <code>H₂</code> không tác dụng nước brom, số mol <code>Br₂</code> bằng đúng số mol anken trong mẫu trích:</li></ul><div class="math-block">n(Br₂<sub>phản ứng</sub>) = n(anken<sub>trong 0.290 mol Y</sub>) = 0.290 × ' + H.frac('0.45', '1.45') + ' = 0.20 × 0.45 = <b>0.090 mol Br₂</b></div><p><b>Kiểm chứng hóa học:</b> Mẫu trích <code>0.290 mol Y</code> nặng <code>0.290 × 40.0 = 11.60 g</code>, được tạo thành từ <code>11.60 ÷ 58.0 = 0.200 mol C₄H₁₀</code> ban đầu; độ tăng số mol <code>0.290 − 0.200 = 0.090 mol</code> chính bằng số mol anken = số mol <code>Br₂</code>!</p>'
        },
        4: {
          howToThinkHtml: 'Trước mọi phản ứng thế ion bạc của hiđrocacbon có nối ba trong <code>AgNO₃/NH₃</code>, tuyệt đối không nhắm mắt nhân <code>2 Ag</code>! Hãy vẽ rõ công thức cấu tạo để <b>đếm chính xác số nguyên tử H gắn trực tiếp vào cacbon nối ba (<code>≡C−H</code>)</b>: chỉ riêng <code>H−C≡C−H</code> mới thế <code>2 Ag</code>, còn mọi phân tử dạng <code>R−C≡C−H</code> (như vinylaxetilen <code>CH₂=CH−C≡C−H</code>) chỉ thế <b><code>1 Ag</code></b>!',
          theoryApplyHtml: '<b>Điều kiện &amp; Chuyên biệt hóa hiệu ứng lai hóa sp trong đime hóa Nieuwland:</b> Đime hóa <code>0.40 mol C₂H₂</code> với <code>H = 75.0%</code> tiêu thụ <code>0.30 mol C₂H₂</code> tạo <code>0.15 mol CH≡C−CH=CH₂</code> và để dư <code>0.10 mol C₂H₂</code>; khi gặp <code>AgNO₃/NH₃</code> dư, chỉ nguyên tử <code>H(sp)</code> có độ phân cực đủ lớn để bị thay thế bởi <code>Ag⁺</code> (tăng khối lượng <code>+107.0 g/mol Ag</code>), sinh đồng thời <code>0.10 mol C₂Ag₂ (M = 240.0)</code> và <code>0.15 mol C₄H₃Ag (M = 159.0)</code> cho tổng khối lượng <code>24.00 + 23.85 = 47.85 g</code>. <b>Kiểm tra biên cacbon:</b> Tổng cacbon trong hai kết tủa là <code>0.10 × 2 + 0.15 × 4 = 0.80 mol = 2 × 0.40</code>.',
          extensionHtml: '<b>Bài toán mở rộng bảo toàn liên kết π từ Bài 4:</b> Nếu lấy toàn bộ hỗn hợp khí sau phản ứng đime hóa ở Bài 4 (gồm <code>0.10 mol C₂H₂</code> dư và <code>0.15 mol</code> vinylaxetilen <code>CH≡C−CH=CH₂</code>) dẫn từ từ vào lượng dư dung dịch <code>Br₂</code> (phản ứng cộng xảy ra hoàn toàn trên cả nối đôi lẫn nối ba), thì có tối đa bao nhiêu mol <code>Br₂</code> tham gia phản ứng? Hãy giải thích con số này bằng sự tiêu hao liên kết <code>π</code> trong phản ứng đime hóa!',
          extensionAnswerHtml: '<p><b>Hướng dẫn giải &amp; Đáp số chuẩn:</b></p><ul><li><b>Đếm số liên kết π trực tiếp trên hỗn hợp sản phẩm:</b> Phân tử axetilen <code>CH≡CH</code> có <code>k₁ = 2</code> liên kết <code>π</code> nên cộng tối đa <code>2 Br₂</code>; phân tử vinylaxetilen <code>CH≡C−CH=CH₂</code> sở hữu <code>1</code> nối ba (<code>2π</code>) và <code>1</code> nối đôi (<code>1π</code>) = tổng cộng <b><code>k₂ = 3</code> liên kết <code>π</code></b> nên cộng tối đa <code>3 Br₂</code>!</li><li><b>Giải thích sâu bằng Bảo toàn liên kết π:</b> Ban đầu <code>0.40 mol C₂H₂</code> chứa <code>2 × 0.40 = 0.80 mol π</code>. Cứ mỗi lần <code>2</code> phân tử <code>C₂H₂ (4π)</code> kết hợp thành <code>1</code> phân tử <code>C₄H₄ (3π)</code>, có đúng <code>1</code> liên kết <code>π</code> chuyển thành liên kết đơn <code>σ(C−C)</code> nối hai mảnh, tức mất đi <code>n(C₄H₄) = 0.15 mol π</code>!</li></ul><div class="math-block">n(Br₂<sub>tối đa</sub>) = 2 × 0.10 + 3 × 0.15 = 0.80 − 0.15 = <b>0.65 mol Br₂</b></div><p><b>Kiểm chứng hóa học:</b> Cả hai cách tính (cộng trực tiếp <code>0.20 + 0.45 = 0.65 mol</code> và trừ hao hụt liên kết <code>π</code> khi trùng hợp/đime hóa <code>0.80 − 0.15 = 0.65 mol</code>) đều khớp tuyệt đối 100%!</p>'
        }
      }
    }
  });
})();
