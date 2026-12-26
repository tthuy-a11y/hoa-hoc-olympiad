/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO v6.0 — BẢN VÁ CHUẨN HÓA TOÀN DIỆN 168 BÀI TOÁN CỐT LÕI
   Sequential 168-Problem Remediation Patch (data_chem_v60_audit_patch.js):
     1. Bổ sung Cách giải thứ 3 độc lập bản chất (trên 1,100 ký tự, đủ 4 Bước + Chốt Bước)
        cho toàn bộ 22 chuyên đề Exam-1 từng chỉ có 2 cách giải:
        • Cấp 1 (8): 101, 102, 103, 104, 105, 106, 107, 108
        • Cấp 2 (8): 201, 202, 203, 204, 205, 206, 207, 208
        • Cấp 3 (2): 307, 308
        • Cấp 4 (4): 405, 406, 407, 408
     2. Bổ sung đầy đủ answerTolerance chuẩn xác cho 19 bài toán còn thiếu
        để đạt độ phủ 100% answerTolerance trên toàn bộ 168 bài hiện hành.
     3. Chuẩn hóa biến thể dấu trừ Unicode ('−') và dấu thập phân chấm/phẩy.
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

  const WAY3_SOLUTIONS = {
    101: {
      tab: 'Cách 3: Phần dư neutron gia tăng',
      title: 'Phương pháp quy chiếu lõi nền ³⁵Cl và đếm độ dôi khối lượng neutron phụ trội (ΔA = +2)',
      bodyHtml:
        '<p><b>Bước 1 (Thiết lập mốc hạt nhân nền tối thiểu A₁ = 35 cho toàn bộ mẫu clo):</b></p>' +
        '<ul>' +
        '<li>Quan sát cấu tạo hạt nhân của hai đồng vị: <code>³⁵Cl</code> gồm <code>17p + 18n</code> (<code>A₁ = 35</code>) và <code>³⁷Cl</code> gồm <code>17p + 20n</code> (<code>A₂ = 37</code>). Ta có thể coi mỗi nguyên tử <code>³⁷Cl</code> chính là một lõi nền <code>³⁵Cl</code> gắn thêm đúng <code>Δn = 20 − 18 = 2</code> hạt neutron phụ trội (tương ứng độ tăng khối lượng mol <code>ΔA = 37.0 − 35.0 = +2.0 g/mol</code>).</li>' +
        '<li>Xét chuẩn <code>1.00 mol</code> nguyên tử clo tự nhiên (nặng <code>35.5 g</code>): nếu giả sử <code>100%</code> mẫu đều ở trạng thái nền <code>³⁵Cl</code> thì khối lượng cơ sở của <code>1.00 mol</code> chỉ bằng <code>M<sub>nền</sub> = 35.0 g</code>.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Tách khối lượng mol clo tự nhiên thành phần nền bất biến <code>35.0 g/mol</code> cộng với phần dôi do các cặp neutron phụ trội của <code>³⁷Cl</code> đóng góp.</p>' +
        '<p><b>Bước 2 (Thiết lập hệ thức phần dôi khối lượng trực tiếp không cần giải phương trình ẩn x):</b> Độ chênh khối lượng thực tế của <code>1.00 mol</code> clo tự nhiên so với mốc nền <code>³⁵Cl</code> nguyên chất là <code>ΔM = M̄ − A₁</code>. Vì chỉ có đồng vị nặng <code>³⁷Cl</code> mới đóng góp thêm <code>ΔA = A₂ − A₁ = 2.0 g/mol</code> cho mỗi mol nguyên tử của nó, phân số mol <code>x₂</code> của <code>³⁷Cl</code> được xác định trực tiếp bằng một phép chia duy nhất:</p>' +
        '<div class="math-block">x(³⁷Cl) = ' + H.frac('ΔM', 'ΔA') + ' = ' + H.frac('M̄ − A₁', 'A₂ − A₁') + ' &nbsp;&nbsp;⟹&nbsp;&nbsp; %(³⁵Cl) = [1 − x(³⁷Cl)] × 100%</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Thiết lập công thức bất biến độ dôi neutron <code>x(³⁷Cl) = (M̄ − 35) ÷ (37 − 35)</code>.</p>' +
        '<p><b>Bước 3 (Thay số tính nhẩm phân số mol hai đồng vị theo từng bước):</b> Tính độ dôi khối lượng thực tế rồi chia cho bước nhảy số khối <code>ΔA = 2.0</code>:</p>' +
        '<div class="math-block">ΔM = 35.5 − 35.0 = 0.50 g/mol &nbsp;&nbsp;⟹&nbsp;&nbsp; x(³⁷Cl) = ' + H.frac('0.50', '2.0') + ' = 0.25 &nbsp;(tức 25%)</div>' +
        '<p>Lấy phần bù với tổng <code>100%</code> số nguyên tử toàn mẫu, ta thu được ngay phần trăm số nguyên tử của đồng vị nhẹ <code>³⁵Cl</code>:</p>' +
        '<div class="math-block">%(³⁵Cl) = 100% − 25% = 75%</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Không cần lập hay chuyển vế phương trình đại số, xác định ngay <code>%(³⁵Cl) = 75%</code>.</p>' +
        '<p><b>Bước 4 (Kiểm chứng qua số hạt neutron trung bình trên một nguyên tử &amp; Mở rộng):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm toán hạt nhân trung bình:</b> Số hạt neutron trung bình trong 1 nguyên tử clo tự nhiên là <code>n̄ = 18 + 0.25 × 2 = 18.5</code> hạt; cộng với số proton bất biến <code>Z = 17</code> cho đúng <code>M̄ = 17 + 18.5 = 35.5</code> (khớp tuyệt đối).</li>' +
        '<li><b>Giá trị mở rộng:</b> Tư duy lấy đồng vị nhẹ nhất làm mốc nền <code>A₁</code> là kỹ thuật tính nhẩm cực mạnh trong phổ khối lượng Olympiad cho cả nguyên tố 3 đồng vị như <code>²⁴Mg, ²⁵Mg, ²⁶Mg</code> (<code>M̄ = 24 + x₂ + 2x₃</code>).</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Cả ba góc nhìn (đại số, đòn bẩy và phần dư neutron) đều hội tụ tuyệt đối tại đáp số <code>75%</code>.</p>'
    },

    102: {
      tab: 'Cách 3: Hệ số hụt khối chuẩn LOI',
      title: 'Phương pháp đối chiếu chỉ số hụt khối khi nung (LOI = 44%) không cần tính qua số mol',
      bodyHtml:
        '<p><b>Bước 1 (Xác định chỉ số phần trăm hụt khối cực đại α₀ của CaCO₃ tinh khiết):</b></p>' +
        '<ul>' +
        '<li>Trong địa hóa học và công nghiệp xi măng, độ tinh khiết của đá vôi được đánh giá trực tiếp qua <b>chỉ số hụt khối khi nung</b> (<i>Loss on Ignition — LOI</i>, ký hiệu <code>α</code>), định nghĩa bằng tỉ số phần trăm giữa độ giảm khối lượng rắn và khối lượng mẫu ban đầu.</li>' +
        '<li>Xét mẫu chuẩn <code>CaCO₃</code> tinh khiết <code>100%</code> (<code>M = 100.0 g/mol</code>): khi phân hủy hoàn toàn theo sơ đồ <code>CaCO₃ ' + H.rxn('t°') + ' CaO + CO₂↑</code>, cứ <code>100.0 g</code> đá vôi chuẩn luôn mất đi đúng <code>44.0 g</code> khí <code>CO₂</code>, tức hệ số hụt khối chuẩn là hằng số bất biến <code>α₀ = (44.0 ÷ 100.0) × 100% = 44.0%</code>.</li>' +
        '<li>Ngược lại, phần tạp chất trơ bền nhiệt không bị phân hủy có hệ số hụt khối bằng <code>α<sub>tạp</sub> = 0.0%</code>.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Xác lập hai mốc chuẩn cố định: <code>CaCO₃</code> nguyên chất hụt <code>α₀ = 44.0%</code> và tạp chất trơ hụt <code>0.0%</code>.</p>' +
        '<p><b>Bước 2 (Tính chỉ số hụt khối thực nghiệm α_mẫu của mẫu đá vôi tự nhiên):</b> Khôi phục tổng khối lượng mẫu đá vôi trước khi đưa vào lò từ khối lượng bã rắn còn lại (<code>26.8 g</code>) và độ hụt khối lượng đã cân được (<code>13.2 g</code>), sau đó lập tỉ số hụt khối thực tế của cả mẫu quặng:</p>' +
        '<div class="math-block">m<sub>đầu</sub> = m<sub>rắn sau</sub> + Δm<sub>giảm</sub> &nbsp;&nbsp;;&nbsp;&nbsp; α<sub>mẫu</sub> = ' + H.frac('Δm<sub>giảm</sub>', 'm<sub>đầu</sub>') + ' × 100%</div>' +
        '<p>Vì chỉ có thành phần <code>CaCO₃</code> gây ra sự hụt khối lượng (còn tạp chất đóng góp <code>0%</code>), chỉ số <code>α<sub>mẫu</sub></code> tỉ lệ thuận tuyến tính với hàm lượng phần trăm khối lượng <code>%m(CaCO₃)</code> trong quặng:</p>' +
        '<div class="math-block">%m(CaCO₃) = ' + H.frac('α<sub>mẫu</sub> − 0%', 'α₀ − 0%') + ' × 100% = ' + H.frac('α<sub>mẫu</sub>', '44.0%') + ' × 100%</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Độ tinh khiết của đá vôi bằng đúng tỉ số <code>(α<sub>mẫu</sub> ÷ 44.0%) × 100%</code> mà không cần quy đổi ra số mol.</p>' +
        '<p><b>Bước 3 (Thay số thực nghiệm và rút gọn phân số tối giản):</b> Tính tổng khối lượng mẫu ban đầu và chỉ số hụt khối thực nghiệm <code>α<sub>mẫu</sub></code>:</p>' +
        '<div class="math-block">m<sub>đầu</sub> = 26.8 g + 13.2 g = 40.0 g &nbsp;&nbsp;⟹&nbsp;&nbsp; α<sub>mẫu</sub> = ' + H.frac('13.2 g', '40.0 g') + ' × 100% = 33.0%</div>' +
        '<p>Đối chiếu trực tiếp <code>α<sub>mẫu</sub> = 33.0%</code> với mốc chuẩn <code>α₀ = 44.0%</code> (cùng chia hết cho thừa số chung <code>11.0%</code>):</p>' +
        '<div class="math-block">%m(CaCO₃) = ' + H.frac('33.0%', '44.0%') + ' × 100% = ' + H.frac('3', '4') + ' × 100% = 75%</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Thu ngay độ tinh khiết <code>%m(CaCO₃) = 75%</code> chỉ qua tỉ số phần trăm hụt khối <code>33% ÷ 44%</code>.</p>' +
        '<p><b>Bước 4 (Kiểm chứng chéo bằng quy tắc đường chéo pha rắn &amp; Ý nghĩa công nghiệp):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm tra đường chéo hụt khối:</b> Trộn cấu tử A (<code>CaCO₃</code>, hụt <code>44%</code>) với cấu tử B (tạp trơ, hụt <code>0%</code>) để đạt mức hụt trung bình <code>33%</code> cho tỉ lệ khối lượng <code>m(CaCO₃) : m(tạp) = (33 − 0) : (44 − 33) = 33 : 11 = 3 : 1</code>, tức <code>CaCO₃</code> chiếm <code>3 ÷ (3 + 1) = 75%</code> (khớp 100%).</li>' +
        '<li><b>Ứng dụng thực tế:</b> Phòng kiểm nghiệm nhà máy vôi – xi măng luôn dùng công thức <code>%CaCO₃ = LOI ÷ 0.44</code> để đọc thẳng hàm lượng cacbonat từ cân phân tích nhiệt ẩm.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Khẳng định đáp số <code>75%</code> bằng chuẩn kiểm nghiệm trọng lượng công nghiệp.</p>'
    },

    103: {
      tab: 'Cách 3: Phương pháp Giả thiết tạm',
      title: 'Chuẩn hóa toàn bộ 600 g về nền dung dịch loãng 10% rồi hoán đổi đồng khối lượng bù muối thiếu',
      bodyHtml:
        '<p><b>Bước 1 (Giả thiết tạm toàn bộ 600 g dung dịch đều lấy từ bình loãng A 10%):</b></p>' +
        '<ul>' +
        '<li>Thay vì lập hệ hai ẩn hay vẽ sơ đồ chéo, ta áp dụng tư duy <b>Giả thiết tạm – Hoán đổi bất biến tổng khối lượng</b>: giả sử ban đầu học sinh rót đầy đủ <code>600 g</code> dung dịch chỉ từ bình <code>A</code> (<code>NaCl 10%</code>).</li>' +
        '<li>Khi đó tổng khối lượng dung dịch đã đạt đúng <code>600 g</code>, nhưng lượng chất tan <code>NaCl</code> có mặt ở trạng thái nền này chỉ bằng: <code>m<sub>nền</sub>(NaCl) = 600 g × 10% = 60.0 g</code>.</li>' +
        '<li>Trong khi đó, <code>600 g</code> dung dịch đích nồng độ <code>15%</code> yêu cầu lượng muối thực tế là: <code>m<sub>đích</sub>(NaCl) = 600 g × 15% = 90.0 g</code>.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> So với mục tiêu, phương án giả thiết tạm 100% bình <code>A</code> đang thiếu hụt đúng <code>Δm(NaCl) = 90.0 − 60.0 = 30.0 g</code> muối ăn.</p>' +
        '<p><b>Bước 2 (Phân tích bước nhảy chất tan trên mỗi 1 gam hoán đổi A ↔ B):</b> Để giữ nguyên tổng khối lượng dung dịch bất biến ở <code>600 g</code> mà vẫn tăng được lượng muối, ta thực hiện thao tác: cứ múc bớt ra <code>1.00 g</code> dung dịch <code>A</code> (<code>10%</code>, mang đi <code>0.10 g</code> muối) và rót bù vào đúng <code>1.00 g</code> dung dịch <code>B</code> (<code>25%</code>, mang vào <code>0.25 g</code> muối). Lượng muối tăng ròng sau mỗi <code>1.00 g</code> dung dịch hoán đổi là:</p>' +
        '<div class="math-block">Δc = 0.25 g − 0.10 g = 0.15 g NaCl / 1 g dung dịch thay thế</div>' +
        '<p>Do đó, tổng khối lượng dung dịch bình <code>B</code> cần đưa vào thay thế để bù đắp trọn vẹn lượng muối thiếu hụt <code>Δm(NaCl)</code> được tính trực tiếp bởi:</p>' +
        '<div class="math-block">m<sub>B</sub> = ' + H.frac('Δm(NaCl)', 'Δc') + ' = ' + H.frac('m<sub>đích</sub> × (C<sub>đích</sub> − C<sub>A</sub>)', 'C<sub>B</sub> − C<sub>A</sub>') + ' &nbsp;&nbsp;;&nbsp;&nbsp; m<sub>A</sub> = m<sub>đích</sub> − m<sub>B</sub></div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Thiết lập công thức hoán đổi trực tiếp <code>m<sub>B</sub> = 30.0 ÷ 0.15</code> không cần giải hệ phương trình.</p>' +
        '<p><b>Bước 3 (Tính khối lượng dung dịch B thay vào và suy ra lượng dung dịch A giữ lại):</b> Thay các số liệu đã tìm được ở Bước 1 và Bước 2 vào phép chia:</p>' +
        '<div class="math-block">m<sub>B</sub> = ' + H.frac('30.0 g NaCl', '0.15 g NaCl/g dd') + ' = 200 g &nbsp;&nbsp;⟹&nbsp;&nbsp; m<sub>A</sub> = 600 g − 200 g = 400 g</div>' +
        '<p>(Hoặc nếu giả thiết tạm từ đầu cả <code>600 g</code> là bình <code>B</code> <code>25%</code> có <code>150 g</code> muối — thừa <code>60 g</code> muối so với <code>90 g</code> — thì ta tính thẳng một bước ra ngay <code>m<sub>A</sub> = 60.0 ÷ 0.15 = 400 g</code>!).</p>' +
        '<p>✅ <b>Chốt Bước 3:</b> Khối lượng dung dịch <code>A</code> (<code>NaCl 10%</code>) cần lấy chính xác bằng <code>400 g</code>.</p>' +
        '<p><b>Bước 4 (Kiểm chứng đối ngẫu hai đầu biên &amp; Giá trị thực hành phòng thí nghiệm):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm tra tính đối xứng:</b> Dù xuất phát từ biên dưới (<code>600 g</code> bình A thiếu <code>30 g</code> muối ⟹ thêm <code>200 g</code> B) hay xuất phát từ biên trên (<code>600 g</code> bình B thừa <code>60 g</code> muối ⟹ thay <code>400 g</code> A), cả hai chiều đều khớp tuyệt đối <code>m<sub>A</sub> = 400 g</code> và <code>m<sub>B</sub> = 200 g</code>.</li>' +
        '<li><b>Ưu thế tư duy:</b> Phương pháp hoán đổi đồng khối lượng cực kỳ trực quan cho học sinh lớp 6–7 mới chuyển từ Toán nâng cao sang Hóa học, đồng thời dùng để hiệu chỉnh nồng độ bể muối thực tế khi pha lố nồng độ!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Hoàn tất kiểm định đáp số <code>400 g</code> bằng tư duy bất biến hoán đổi.</p>'
    },

    104: {
      tab: 'Cách 3: Năng suất nhiệt riêng q_m',
      title: 'Quy chuẩn năng suất tỏa nhiệt trên 1 gam vôi sống (kJ/g) và hằng số độ nhạy nhiệt K_T (°C/g)',
      bodyHtml:
        '<p><b>Bước 1 (Chuyển đổi biến thiên enthalpy mol sang năng suất tỏa nhiệt riêng theo gam q_m):</b></p>' +
        '<ul>' +
        '<li>Trong kỹ thuật nhiệt hóa học ứng dụng (như thiết kế gói tự làm nóng khẩu phần ăn dã chiến dùng vôi sống <code>CaO</code>), các kỹ sư quy đổi nhiệt phản ứng từ đơn vị <code>kJ/mol</code> sang <b>năng suất tỏa nhiệt riêng theo khối lượng</b> <code>q<sub>m</sub></code> (nhiệt lượng tỏa ra khi tôi hoàn toàn <code>1.00 g</code> <code>CaO</code>).</li>' +
        '<li>Biết <code>1.00 mol</code> <code>CaO</code> có khối lượng <code>M(CaO) = 40 + 16 = 56 g</code> khi phản ứng hết với nước dư giải phóng <code>|ΔH| = 65 kJ</code>, năng suất tỏa nhiệt riêng của vôi sống là:</li>' +
        '</ul>' +
        '<div class="math-block">q<sub>m</sub> = ' + H.frac('|ΔH|', 'M(CaO)') + ' = ' + H.frac('65 kJ/mol', '56 g/mol') + ' = ' + H.frac('65', '56') + ' kJ/g &nbsp;(≈ 1.1607 kJ/g)</div>' +
        '<p>✅ <b>Chốt Bước 1:</b> Giữ nguyên dạng phân số chính xác <code>q<sub>m</sub> = 65 ÷ 56 kJ/g</code> để triệt tiêu trọn vẹn sai số làm tròn trung gian.</p>' +
        '<p><b>Bước 2 (Xác lập hằng số độ nhạy tăng nhiệt K_T của bình nhiệt lượng kế đối với CaO):</b> Với chiếc nhiệt lượng kế cốc xốp có tổng nhiệt dung cố định <code>C = 0.50 kJ/°C</code>, mỗi gam vôi sống <code>CaO</code> tan hoàn toàn sẽ làm toàn hệ nóng thêm một độ tăng nhiệt đặc trưng <code>K<sub>T</sub></code> (đơn vị: <code>°C/g</code>):</p>' +
        '<div class="math-block">K<sub>T</sub> = ' + H.frac('q<sub>m</sub>', 'C') + ' = ' + H.frac('65 ÷ 56 kJ/g', '0.50 kJ/°C') + ' = ' + H.frac('65', '56 × 0.50') + ' = ' + H.frac('65', '28') + ' °C/g</div>' +
        '<p>Ý nghĩa vật lí của hằng số thiết bị <code>K<sub>T</sub> = 65 ÷ 28 °C/g</code>: cứ cho <code>28 g</code> <code>CaO</code> vào cốc xốp này thì nhiệt độ tăng <code>65 °C</code> (hoặc <code>1 g</code> tăng <code>65/28 °C</code>).</p>' +
        '<p>✅ <b>Chốt Bước 2:</b> Ghép hai hằng số vật chất và thiết bị thành hệ số truyền thẳng duy nhất <code>ΔT = K<sub>T</sub> × m(CaO)</code>.</p>' +
        '<p><b>Bước 3 (Nhân khối lượng mẫu thực nghiệm m = 5.6 g để tính thẳng ΔT):</b> Thay <code>m(CaO) = 5.6 g</code> vào phương trình tuyến tính <code>ΔT = K<sub>T</sub> × m</code> và rút gọn tỉ số đẹp <code>5.6 ÷ 28 = 0.20 = 1/5</code>:</p>' +
        '<div class="math-block">ΔT = K<sub>T</sub> × m(CaO) = ' + H.frac('65', '28') + ' °C/g × 5.6 g = 65 × ' + H.frac('5.6', '28') + ' °C = 65 × ' + H.frac('1', '5') + ' °C = 13 °C</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Độ tăng nhiệt độ của hệ trong nhiệt lượng kế bằng chính xác <code>ΔT = 13 °C</code>.</p>' +
        '<p><b>Bước 4 (Kiểm tra tỉ lệ thuận thực nghiệm &amp; Ý nghĩa trong bài toán đo lặp nhiều mẫu):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm chứng điểm chuẩn:</b> Ở quy mô gấp 5 lần (<code>28.0 g CaO = 0.50 mol</code>), nhiệt tỏa ra là <code>32.5 kJ</code> làm cốc <code>0.50 kJ/°C</code> nóng thêm <code>65 °C</code>; vậy ở quy mô <code>1/5</code> (<code>5.6 g CaO</code>), độ tăng nhiệt bắt buộc bằng <code>65 ÷ 5 = 13 °C</code> (khớp tuyệt đối).</li>' +
        '<li><b>Khi nào nên dùng Cách 3:</b> Trong bài thi thực hành cần lập bảng độ tăng nhiệt cho một chuỗi mẫu vôi sống có khối lượng khác nhau (<code>1.4 g ; 2.8 g ; 5.6 g ; 8.4 g</code>) trên cùng một bình cốc xốp, việc tính sẵn hằng số độ nhạy <code>K<sub>T</sub></code> giúp nhân ra toàn bộ dãy kết quả ngay lập tức!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Khẳng định đáp số <code>ΔT = 13 °C</code> qua phương pháp hằng số độ nhạy nhiệt thiết bị.</p>'
    },

    105: {
      tab: 'Cách 3: Thừa số trọng lượng Liebig',
      title: 'Phương pháp thừa số hàm lượng khối lượng bất biến f_C = 3/11 và f_H = 1/9 không qua số mol',
      bodyHtml:
        '<p><b>Bước 1 (Thiết lập hai thừa số trọng lượng phân tích bất biến của C trong CO₂ và H trong H₂O):</b></p>' +
        '<ul>' +
        '<li>Trong Hóa Phân tích Trọng lượng cổ điển (phương pháp đốt Liebig – Pregl), thay vì chia cho khối lượng mol để tìm số mol rồi lại nhân ngược với nguyên tử khối, các nhà phân tích dùng trực tiếp <b>thừa số trọng lượng</b> (<i>Gravimetric Factor</i> <code>f</code>) — tỉ phần khối lượng không đổi của nguyên tố cần tìm nằm trong hợp chất cân được.</li>' +
        '<li>Trong mọi phân tử <code>CO₂</code> (<code>M = 12 + 2 × 16 = 44</code>): nguyên tố cacbon luôn chiếm tỉ phần khối lượng cố định <code>f<sub>C</sub> = 12 ÷ 44 = 3 ÷ 11</code>.</li>' +
        '<li>Trong mọi phân tử <code>H₂O</code> (<code>M = 2 × 1 + 16 = 18</code>): nguyên tố hiđro luôn chiếm tỉ phần khối lượng cố định <code>f<sub>H</sub> = 2 ÷ 18 = 1 ÷ 9</code>.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Khóa hai phân số tối giản vĩnh cửu của phân tích nguyên tố hữu cơ: <code>f<sub>C</sub> = 3/11</code> và <code>f<sub>H</sub> = 1/9</code>.</p>' +
        '<p><b>Bước 2 (Viết công thức thu hồi trực tiếp khối lượng mẫu hiđrocacbon từ độ tăng hai bình):</b> Vì hiđrocacbon <code>X</code> chỉ chứa hai nguyên tố <code>C</code> và <code>H</code>, đồng thời bình (1) <code>H₂SO₄</code> đặc giữ trọn <code>Δm₁ = m(H₂O)</code> còn bình (2) <code>KOH</code> đặc giữ trọn <code>Δm₂ = m(CO₂)</code>, khối lượng mẫu <code>m</code> bằng tổ hợp tuyến tính trực tiếp của hai số cân thực nghiệm:</p>' +
        '<div class="math-block">m = m(C) + m(H) = f<sub>C</sub> × Δm₂ + f<sub>H</sub> × Δm₁ = ' + H.frac('3', '11') + ' × m(CO₂) + ' + H.frac('1', '9') + ' × m(H₂O)</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Thu được công thức tính thẳng một bước từ khối lượng sang khối lượng mà không dùng tới biến trung gian số mol.</p>' +
        '<p><b>Bước 3 (Thay số cân hai bình hấp thụ và tính nhẩm chính xác m):</b> Thay <code>m(CO₂) = 13.2 g</code> (chia hết cho <code>11</code> cho thương <code>1.20 g</code>) và <code>m(H₂O) = 7.2 g</code> (chia hết cho <code>9</code> cho thương <code>0.80 g</code>) vào biểu thức Bước 2:</p>' +
        '<div class="math-block">m(C) = ' + H.frac('3', '11') + ' × 13.2 g = 3 × 1.20 g = 3.60 g &nbsp;&nbsp;;&nbsp;&nbsp; m(H) = ' + H.frac('1', '9') + ' × 7.2 g = 0.80 g</div>' +
        '<div class="math-block">m = 3.60 g + 0.80 g = 4.40 g = 4.4 g</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Chỉ qua hai phép chia nhẩm nguyên thu ngay được khối lượng hiđrocacbon <code>m = 4.4 g</code>.</p>' +
        '<p><b>Bước 4 (Kiểm tra tỉ lệ khối lượng C : H &amp; Mở rộng kiểm định sự có mặt của Oxi):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm tra công thức thực nghiệm:</b> Tỉ số khối lượng <code>m(C) : m(H) = 3.60 : 0.80 = 9 : 2</code>, đổi sang tỉ lệ nguyên tử <code>(9 ÷ 12) : (2 ÷ 1) = 0.75 : 2 = 3 : 8</code> (chính là khí propan <code>C₃H₈</code> tinh khiết).</li>' +
        '<li><b>Ứng dụng mở rộng:</b> Khi đốt một chất hữu cơ <code>Z</code> chưa rõ có chứa oxi hay không với khối lượng mẫu <code>m₀</code> đã biết, công thức <code>m(O trong Z) = m₀ − (3/11)·m(CO₂) − (1/9)·m(H₂O)</code> là phép thử nhanh nhất trên máy tính bỏ túi để kết luận ngay <code>Z</code> có chứa nguyên tố oxi hay không!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Xác nhận tuyệt đối đáp số <code>m = 4.4 g</code> bằng phương pháp thừa số trọng lượng Liebig.</p>'
    },

    106: {
      tab: 'Cách 3: Hàm chuẩn hóa Affine [0, 1]',
      title: 'Thiết lập hàm bậc nhất R_f(y) = a·y + b ánh xạ thước đo thô sang thang chuẩn sắc ký [0 ; 1]',
      bodyHtml:
        '<p><b>Bước 1 (Mô hình hóa phép đổi thang đo từ thước kẻ milimet sang trục chuẩn hóa R_f):</b></p>' +
        '<ul>' +
        '<li>Trên cùng một bản sắc ký giấy chiết lá rau bina thường xuất hiện đồng thời 4–5 vết sắc tố (<i>caroten, pheophytin, diệp lục a, diệp lục b, xanthophyll</i>). Thay vì lặp lại phép trừ gốc cho từng vết, ta xây dựng <b>hàm chuẩn hóa bậc nhất (phép biến đổi Affine)</b> <code>R<sub>f</sub>(y) = a × y + b</code> chuyển trực tiếp mọi tọa độ đọc trên thước <code>y</code> (đo từ mép dưới giấy) sang hệ số lưu giữ chuẩn <code>R<sub>f</sub> ∈ [0 ; 1]</code>.</li>' +
        '<li>Hai mốc biên vật lí cố định trên tờ giấy là: tại vạch xuất phát bút chì <code>y₀ = 1.5 cm</code> thì cấu tử chưa di chuyển nên <code>R<sub>f</sub>(1.5) = 0</code>; tại vạch tiền tuyến dung môi <code>y<sub>dm</sub> = 9.5 cm</code> thì cấu tử đi cùng đầu sóng dung môi nên <code>R<sub>f</sub>(9.5) = 1</code>.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Xác lập hai điều kiện biên tuyến tính <code>1.5a + b = 0</code> và <code>9.5a + b = 1</code>.</p>' +
        '<p><b>Bước 2 (Giải tìm hệ số giãn thang a và hằng số dịch gốc b của bản sắc ký):</b> Trừ vế theo vế phương trình biên trên cho phương trình biên dưới để khử <code>b</code>, sau đó thế ngược tìm <code>b</code>:</p>' +
        '<div class="math-block">(9.5 − 1.5) × a = 1 − 0 ⟹ 8.0 × a = 1 ⟹ a = ' + H.frac('1', '8.0') + ' = 0.125 cm⁻¹</div>' +
        '<div class="math-block">b = −1.5 cm × 0.125 cm⁻¹ = −0.1875 &nbsp;&nbsp;⟹&nbsp;&nbsp; R<sub>f</sub>(y) = 0.125 × y − 0.1875</div>' +
        '<p>Trong đó hệ số góc <code>a = 0.125 cm⁻¹</code> cho biết: trên bản sắc ký này, cứ mỗi <code>1.0 cm</code> dịch chuyển cao thêm tương ứng với bước tăng đúng <code>0.125</code> đơn vị <code>R<sub>f</sub></code>.</p>' +
        '<p>✅ <b>Chốt Bước 2:</b> Thu được phương trình đường hiệu chuẩn thước đọc <code>R<sub>f</sub>(y) = 0.125y − 0.1875</code>.</p>' +
        '<p><b>Bước 3 (Thay trực tiếp cao độ vết diệp lục a y = 5.1 cm vào hàm chuẩn hóa):</b> Đưa số đọc thô <code>y = 5.1 cm</code> vào phương trình hiệu chuẩn ở Bước 2 (lưu ý thứ nguyên <code>cm⁻¹ × cm</code> tự khử thành đại lượng vô hướng):</p>' +
        '<div class="math-block">R<sub>f</sub>(5.1) = 0.125 × 5.1 − 0.1875 = 0.6375 − 0.1875 = 0.4500 = 0.45</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Hàm chuẩn hóa trả về chính xác hệ số lưu giữ của diệp lục a là <code>R<sub>f</sub> = 0.45</code>.</p>' +
        '<p><b>Bước 4 (Kiểm chứng đối ngẫu từ mốc đỉnh tiền tuyến 1 − R_f &amp; Ý nghĩa tự động hóa):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm chứng từ biên trên:</b> Khoảng cách từ tiền tuyến dung môi lùi xuống tâm vết là <code>9.5 − 5.1 = 4.4 cm</code>; nhân với độ nhạy thang <code>a = 0.125 cm⁻¹</code> cho phần bù <code>1 − R<sub>f</sub> = 4.4 × 0.125 = 0.55</code>, suy ra <code>R<sub>f</sub> = 1 − 0.55 = 0.45</code> (trùng khớp tuyệt đối).</li>' +
        '<li><b>Ứng dụng thực tế:</b> Phép ánh xạ Affine <code>R<sub>f</sub>(y) = a·y + b</code> chính là thuật toán xử lý ảnh số trên phần mềm máy quét bản mỏng <i>TLC Densitometer Scanner</i> để gán tự động giá trị <code>R<sub>f</sub></code> cho hàng chục pixel đỉnh sắc ký cùng lúc!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Khẳng định đáp số <code>R<sub>f</sub> = 0.45</code> với độ chính xác tuyệt đối trên cả ba phương pháp.</p>'
    },

    107: {
      tab: 'Cách 3: Quy đổi Oxit & Bảo toàn Điện tích',
      title: 'Tách lõi oxit bazơ {MgO, Na₂O} kết hợp Định luật Bảo toàn Điện tích dung dịch muối cuối',
      bodyHtml:
        '<p><b>Bước 1 (Tách bỏ các phân tử trung hòa H₂O, CO₂ không tiêu thụ axit qua phép quy đổi lõi oxit):</b></p>' +
        '<ul>' +
        '<li>Quan sát bản chất cấu tạo của hai hoạt chất kháng axit: <code>Mg(OH)₂</code> thực chất là dạng hiđrat hóa <code>MgO·H₂O</code>, còn <code>2NaHCO₃</code> tương đương với tổ hợp <code>Na₂O·2CO₂·H₂O</code>. Khi tác dụng với axit mạnh <code>HCl</code>, các phần tử trung hòa <code>H₂O</code> và <code>CO₂</code> chỉ tách ra khỏi mạng tinh thể mà không tiêu tốn bất kỳ một proton <code>H⁺</code> nào!</li>' +
        '<li>Tính số milimol của từng hoạt chất từ cặp đơn vị đồng bộ <code>mg</code> và <code>mg/mmol</code>:</li>' +
        '</ul>' +
        '<div class="math-block">n(Mg(OH)₂) = ' + H.frac('290 mg', '58.0 mg/mmol') + ' = 5.00 mmol &nbsp;&nbsp;;&nbsp;&nbsp; n(NaHCO₃) = ' + H.frac('420 mg', '84.0 mg/mmol') + ' = 5.00 mmol</div>' +
        '<p>✅ <b>Chốt Bước 1:</b> Quy đổi viên thuốc về hỗn hợp cation kim loại <code>5.00 mmol Mg²⁺</code> và <code>5.00 mmol Na⁺</code> đi kèm phần lõi oxi bazơ tương ứng (<code>5.00 mmol MgO</code> và <code>2.50 mmol Na₂O</code>).</p>' +
        '<p><b>Bước 2 (Thiết lập bất biến Bảo toàn Điện tích trên trạng thái dung dịch muối clorua cuối):</b> Không cần viết hay cân bằng từng phương trình phân tử riêng rẽ, hãy nhìn thẳng vào dung dịch thu được khi phản ứng trung hòa đạt cực đại: toàn bộ khí <code>CO₂↑</code> đã thoát hết, nước trung hòa điện, nên các ion muối tồn tại trong dung dịch chỉ gồm hai cation <code>Mg²⁺</code>, <code>Na⁺</code> và một loại anion duy nhất là <code>Cl⁻</code> (cung cấp <code>100%</code> bởi <code>HCl</code>). Theo Định luật Bảo toàn Điện tích:</p>' +
        '<div class="math-block">1 × n(Cl⁻) = 2 × n(Mg²⁺) + 1 × n(Na⁺) &nbsp;&nbsp;và&nbsp;&nbsp; n<sub>tổng</sub>(HCl) = n(Cl⁻)</div>' +
        '<p>(Đối ngẫu hoàn toàn theo lõi oxit bazơ: tổng số nguyên tử oxi bazơ là <code>n(O<sub>bazơ</sub>) = n(MgO) + n(Na₂O)</code>, mà mỗi <code>O²⁻</code> nhận đúng <code>2H⁺</code> tạo <code>H₂O</code> nên <code>n(HCl) = 2 × n(O<sub>bazơ</sub>)</code>).</p>' +
        '<p>✅ <b>Chốt Bước 2:</b> Thiết lập đẳng thức bảo toàn điện tích xuyên trạng thái <code>n(HCl) = 2n(Mg²⁺) + n(Na⁺)</code>.</p>' +
        '<p><b>Bước 3 (Thay số milimol cation để tìm tổng lượng HCl bị trung hòa):</b> Thay <code>n(Mg²⁺) = 5.00 mmol</code> và <code>n(Na⁺) = 5.00 mmol</code> vào phương trình Bước 2:</p>' +
        '<div class="math-block">n<sub>tổng</sub>(HCl) = 2 × 5.00 mmol + 1 × 5.00 mmol = 10.0 mmol + 5.00 mmol = 15.0 mmol = 15 mmol</div>' +
        '<p>Đối chiếu qua lõi oxit bazơ: <code>n(O<sub>bazơ</sub>) = 5.00 + 2.50 = 7.50 mmol ⟹ n(HCl) = 2 × 7.50 = 15.0 mmol</code>.</p>' +
        '<p>✅ <b>Chốt Bước 3:</b> Lượng axit <code>HCl</code> tối đa bị trung hòa bởi <code>1</code> viên thuốc bằng chính xác <code>15 mmol</code>.</p>' +
        '<p><b>Bước 4 (Kiểm toán khối lượng muối clorua khan sau phản ứng &amp; Giá trị phương pháp):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm tra muối tạo thành:</b> Dung dịch cuối chứa <code>5.00 mmol MgCl₂</code> (chứa <code>10.0 mmol Cl⁻</code>) và <code>5.00 mmol NaCl</code> (chứa <code>5.00 mmol Cl⁻</code>), tổng cộng <code>15.0 mmol Cl⁻</code> khớp tuyệt đối với <code>15.0 mmol HCl</code>.</li>' +
        '<li><b>Sức mạnh thực chiến:</b> Khi gặp viên thuốc hay quặng phức tạp gồm cả <code>MgCO₃, Mg(OH)₂, CaCO₃, Al(OH)₃, NaHCO₃</code> trộn lẫn, Bảo toàn Điện tích dung dịch muối cuối cho phép cộng thẳng <code>∑(hóa trị × số mol kim loại)</code> trong 1 dòng mà không cần viết tới 5 phương trình!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Khẳng định đáp số <code>15 mmol</code> bằng phương pháp bất biến điện tích trạng thái cuối.</p>'
    },

    108: {
      tab: 'Cách 3: Phân số mol khí ẩm Dalton',
      title: 'Tính tổng số mol hỗn hợp khí ẩm trong ống rồi nhân phân số mol áp suất x(O₂) = P(O₂)/P_tổng',
      bodyHtml:
        '<p><b>Bước 1 (Biểu diễn tổng số mol của toàn bộ hỗn hợp khí ẩm bên trong ống Eudiometer):</b></p>' +
        '<ul>' +
        '<li>Thay vì tách riêng khí khô ngay từ đầu, ta xét toàn bộ khối khí ẩm (gồm cả phân tử <code>O₂</code> lẫn phân tử hơi nước bão hòa <code>H₂O</code>) đang cùng chiếm thể tích <code>V = 615 mL = 0.615 L</code> ở nhiệt độ tuyệt đối <code>T = 300 K</code> dưới áp suất tổng cộng cân bằng với khí quyển <code>P<sub>tổng</sub> = 786.7 mmHg</code>.</li>' +
        '<li>Đổi áp suất tổng sang đơn vị <code>atm</code> dưới dạng phân số giữ nguyên độ chính xác: <code>P<sub>tổng</sub> = (786.7 ÷ 760.0) atm</code>. Theo phương trình khí lý tưởng áp dụng cho toàn hỗn hợp khí ẩm:</li>' +
        '</ul>' +
        '<div class="math-block">n<sub>ẩm</sub> = ' + H.frac('P<sub>tổng</sub> × V', 'R × T') + ' = ' + H.frac('(786.7 ÷ 760.0) atm × 0.615 L', '0.0820 L·atm/(mol·K) × 300 K') + '</div>' +
        '<p>✅ <b>Chốt Bước 1:</b> Xác lập biểu thức tổng số mol mọi phân tử pha khí có mặt trong ống đo <code>n<sub>ẩm</sub> = n(O₂) + n(H₂O)</code>.</p>' +
        '<p><b>Bước 2 (Thiết lập phân số mol khí oxi khô x(O₂) trực tiếp trên thang mmHg):</b> Theo hệ quả của Định luật Áp suất riêng phần Dalton cho các khí lý tưởng cùng chiếm chung bình chứa <code>(V, T)</code>, <b>phân số mol</b> <code>x(O₂)</code> của oxi khô trong hỗn hợp khí ẩm bằng đúng tỉ số giữa áp suất riêng phần của nó và áp suất tổng cộng (đơn vị <code>mmHg</code> ở tử và mẫu tự giản ước trực tiếp):</p>' +
        '<div class="math-block">x(O₂) = ' + H.frac('n(O₂)', 'n<sub>ẩm</sub>') + ' = ' + H.frac('P<sub>tổng</sub> − P(H₂O)', 'P<sub>tổng</sub>') + ' = ' + H.frac('786.7 − 26.7', '786.7') + ' = ' + H.frac('760.0', '786.7') + ' &nbsp;(≈ 96.606%)</div>' +
        '<p>Con số <code>x(O₂) ≈ 96.61%</code> cho thấy hơi nước bão hòa ở <code>27 °C</code> chiếm khoảng <code>3.39%</code> tổng số phân tử khí trong ống đo!</p>' +
        '<p>✅ <b>Chốt Bước 2:</b> Xác định được phân số mol chính xác của oxi khô là <code>x(O₂) = 760.0 ÷ 786.7</code>.</p>' +
        '<p><b>Bước 3 (Nhân x(O₂) với n_ẩm để khử giải tích thừa số 786.7 và đổi ra milimol):</b> Kết hợp biểu thức <code>n<sub>ẩm</sub></code> ở Bước 1 với <code>x(O₂)</code> ở Bước 2, hai cặp số <code>786.7</code> và <code>760.0</code> tự gạch chéo triệt tiêu hoàn hảo không để lại bất kỳ sai số làm tròn nào:</p>' +
        '<div class="math-block">n(O₂) = x(O₂) × n<sub>ẩm</sub> = ' + H.frac('760.0', '786.7') + ' × ' + H.frac('786.7', '760.0') + ' × ' + H.frac('0.615', '24.6') + ' mol = ' + H.frac('0.615', '24.6') + ' mol = 0.0250 mol</div>' +
        '<div class="math-block">n(O₂) = 0.0250 mol × 1000 mmol/mol = 25.0 mmol = 25 mmol</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Lượng khí <code>O₂</code> khô thực tế thu được trong ống đo bằng chính xác <code>25 mmol</code>.</p>' +
        '<p><b>Bước 4 (Đánh giá sai số tương đối nếu bỏ quên hơi nước &amp; Ý nghĩa thực nghiệm):</b></p>' +
        '<ul>' +
        '<li><b>Phân tích sai số thực hành:</b> Nếu học sinh quên trừ áp suất hơi nước mà lấy thẳng <code>n<sub>ẩm</sub> ≈ 25.88 mmol</code> làm lượng <code>O₂</code>, phép đo sẽ mắc sai số hệ thống dương <code>+26.7 ÷ 760.0 = +3.51%</code> (vượt xa ngưỡng sai số cho phép <code>0.5%</code> của thí nghiệm định lượng Olympiad!).</li>' +
        '<li><b>Giá trị mở rộng:</b> Công thức phân số mol <code>x<sub>i</sub> = P<sub>i</sub> ÷ P<sub>tổng</sub></code> cũng cho biết ngay hàm lượng ẩm của dòng khí khi dẫn qua ống làm khô ở bước tiếp theo.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Ba phương pháp độc lập cùng xác nhận kết quả chính xác tuyệt đối <code>25 mmol</code>.</p>'
    },

    201: {
      tab: 'Cách 3: Đương lượng kép Oxit – Hiđrua',
      title: 'Giải bằng Định luật Đương lượng Richter – Dalton liên hợp Oxit – Hiđrua và chu bước bảng tuần hoàn',
      bodyHtml:
        '<p><b>Bước 1 (Xác định trực tiếp khối lượng đương lượng của R đối với Hiđro từ tỉ lệ 16 : 1):</b></p>' +
        '<ul>' +
        '<li>Theo Định luật Đương lượng Hóa học Richter – Dalton, trong mọi hợp chất hai nguyên tố, tỉ số khối lượng của hai nguyên tố bằng đúng tỉ số khối lượng đương lượng <code>E</code> của chúng (với <code>E = M ÷ hóa trị</code>).</li>' +
        '<li>Lấy nguyên tố Hiđro làm chuẩn đơn vị hóa trị (<code>M(H) = 1.0 g/mol</code>, hóa trị <code>1</code> không đổi nên <code>E(H) = 1.0 g/đương lượng</code>). Từ dữ kiện hợp chất khí với hiđro có <code>m(R) : m(H) = 16 : 1</code>, ta tìm được ngay <b>khối lượng đương lượng của <code>R</code> trong hiđrua</b> mà chưa cần biết công thức phân tử của nó:</li>' +
        '</ul>' +
        '<div class="math-block">' + H.frac('E<sub>H</sub>(R)', 'E(H)') + ' = ' + H.frac('m(R)', 'm(H)') + ' = ' + H.frac('16', '1') + ' &nbsp;⟹&nbsp; E<sub>H</sub>(R) = 16.0 g/đl &nbsp;⟹&nbsp; M(R) = b × 16.0</div>' +
        '<p>✅ <b>Chốt Bước 1:</b> Nguyên tử khối của <code>R</code> gắn chặt với hóa trị hiđro <code>b</code> qua hệ thức đương lượng <code>M(R) = 16b</code>.</p>' +
        '<p><b>Bước 2 (Thiết lập hệ thức đối ngẫu đương lượng với Oxit cao nhất RO₃):</b> Trong oxit cao nhất <code>RO₃</code>, một nguyên tử <code>R</code> kết hợp với <code>3</code> nguyên tử oxi (nặng <code>3 × 16.0 = 48.0 g</code>). Vì khối lượng đương lượng chuẩn của oxi là <code>E(O) = 16.0 ÷ 2 = 8.0 g/đl</code>, một mol nguyên tử <code>R</code> đã kết hợp với đúng <code>a = 48.0 ÷ 8.0 = 6</code> đương lượng gam oxi! Áp dụng bất biến tổng hóa trị cực đại Mendeleev (<code>a + b = 8</code>) dưới dạng đương lượng:</p>' +
        '<div class="math-block">' + H.frac('M(R)', 'E<sub>O</sub>(R)') + ' + ' + H.frac('M(R)', 'E<sub>H</sub>(R)') + ' = 8 &nbsp;&nbsp;⟺&nbsp;&nbsp; 6 + ' + H.frac('M(R)', '16.0') + ' = 8</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Khép kín phương trình đương lượng kép <code>6 + M(R) ÷ 16.0 = 8</code>.</p>' +
        '<p><b>Bước 3 (Giải nguyên tử khối M(R) và cộng bước nhảy chu kỳ tìm Z):</b> Từ phương trình Bước 2, tính trực tiếp khối lượng mol nguyên tử <code>M(R)</code>:</p>' +
        '<div class="math-block">' + H.frac('M(R)', '16.0') + ' = 8 − 6 = 2 &nbsp;&nbsp;⟹&nbsp;&nbsp; M(R) = 2 × 16.0 = 32.0 g/mol &nbsp;(Lưu huỳnh, S)</div>' +
        '<p>Sử dụng quy luật độ dài các chu kỳ s–p trong bảng tuần hoàn (<code>2, 8, 8, 18...</code>): nguyên tố đầu nhóm <code>VIA</code> ở chu kỳ 2 là Oxi có <code>Z(O) = 8</code>; Lưu huỳnh nằm ngay dưới Oxi ở chu kỳ 3 nên điện tích hạt nhân tăng thêm đúng một chu kỳ tám nguyên tố:</p>' +
        '<div class="math-block">Z(S) = Z(O) + 8 = 8 + 8 = 16</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Xác định chính xác số hiệu nguyên tử của nguyên tố <code>R</code> là <code>Z = 16</code>.</p>' +
        '<p><b>Bước 4 (Kiểm chứng tỉ số hai khối lượng đương lượng của Lưu huỳnh &amp; Kết luận):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm tra chéo đương lượng:</b> Với Lưu huỳnh (<code>M = 32</code>), đương lượng trong <code>SO₃</code> là <code>E<sub>O</sub> = 32 ÷ 6 = 16/3 g/đl</code> và đương lượng trong <code>H₂S</code> là <code>E<sub>H</sub> = 32 ÷ 2 = 16 g/đl</code>; tỉ số <code>E<sub>H</sub> ÷ E<sub>O</sub> = 16 ÷ (16/3) = 3 = a ÷ b = 6 ÷ 2</code> (tự nhất quán 100%).</li>' +
        '<li><b>Giá trị Olympiad:</b> Công thức đương lượng kép <code>M ÷ E<sub>O</sub> + M ÷ E<sub>H</sub> = 8</code> giải gọn mọi bài toán chỉ cho phần trăm khối lượng của cả hai hợp chất mà không cho sẵn công thức <code>RO₃</code>!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Hội tụ hoàn hảo với Cách 1 và Cách 2 tại đáp số <code>Z = 16</code>.</p>'
    },

    202: {
      tab: 'Cách 3: Bảo toàn Electron & Bất biến đại số',
      title: 'Đặt ẩn số mol từng oxit kết hợp Bảo toàn Electron để chứng minh cụm bất biến (x + 3y) và khử ẩn MgO',
      bodyHtml:
        '<p><b>Bước 1 (Tham số hóa hỗn hợp 3 oxit X và phân tích số oxi hóa của từng kim loại):</b></p>' +
        '<ul>' +
        '<li>Nhiều học sinh lo lắng vì đề bài có tới <code>3</code> oxit (<code>MgO, CuO, Fe₂O₃</code>) nhưng chỉ cho <code>2</code> con số khối lượng (<code>24.0 g</code> và <code>19.2 g</code>). Hãy đặt ẩn tường minh để thấy phép khử đại số kỳ diệu: gọi <code>z, x, y</code> (<code>mol</code>) lần lượt là số mol của <code>MgO</code> (<code>M = 40</code>), <code>CuO</code> (<code>M = 80</code>) và <code>Fe₂O₃</code> (<code>M = 160</code>) trong <code>24.0 g</code> hỗn hợp <code>X</code>.</li>' +
        '<li>Vì <code>CO</code> chỉ khử được oxit kim loại sau <code>Al</code>, sau phản ứng hoàn toàn chất rắn <code>Y</code> (<code>19.2 g</code>) gồm nguyên vẹn <code>z</code> mol <code>MgO</code> (<code>M = 40</code>, số oxi hóa <code>Mg⁺²</code> không đổi), <code>x</code> mol <code>Cu</code> (<code>M = 64</code>) và <code>2y</code> mol <code>Fe</code> (<code>M = 56</code>).</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Biểu diễn tường minh khối lượng hai trạng thái rắn: <code>m(X) = 40z + 80x + 160y = 24.0</code> và <code>m(Y) = 40z + 64x + 56(2y) = 19.2</code>.</p>' +
        '<p><b>Bước 2 (Áp dụng Định luật Bảo toàn Electron tìm mối liên hệ giữa n(CO₂) và x, y):</b> Xét các quá trình nhường – nhận electron trong ống sứ nung nóng:</p>' +
        '<ul>' +
        '<li>Quá trình nhận electron của các ion kim loại bị khử: <code>Cu⁺² + 2e ⟶ Cu⁰</code> (nhận <code>2x</code> mol <code>e</code>) và <code>2Fe⁺³ + 6e ⟶ 2Fe⁰</code> (nhận <code>6y</code> mol <code>e</code>) ⟹ tổng số mol electron nhận là <code>n<sub>e(nhận)</sub> = 2x + 6y = 2(x + 3y)</code>.</li>' +
        '<li>Quá trình nhường electron của chất khử <code>CO</code>: mỗi phân tử <code>C⁺²O</code> bị oxi hóa lên <code>C⁺⁴O₂</code> nhường đúng <code>2</code> electron (<code>C⁺² ⟶ C⁺⁴ + 2e</code>) ⟹ tổng số mol electron nhường là <code>n<sub>e(nhường)</sub> = 2 × n(CO₂)</code> (phần <code>CO</code> dư không đổi số oxi hóa).</li>' +
        '</ul>' +
        '<div class="math-block">n<sub>e(nhường)</sub> = n<sub>e(nhận)</sub> &nbsp;⟹&nbsp; 2 × n(CO₂) = 2(x + 3y) &nbsp;⟹&nbsp; n(CO₂) = x + 3y</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Bảo toàn Electron khóa chặt số mol <code>CO₂</code> sinh ra theo cụm tổ hợp tuyến tính <code>n(CO₂) = x + 3y</code>.</p>' +
        '<p><b>Bước 3 (Trừ hai phương trình khối lượng rắn để khử sạch ẩn z và tách thẳng cụm x + 3y):</b> Lấy biểu thức <code>m(X)</code> trừ <code>m(Y)</code> vế theo vế, hạng tử <code>40z</code> của oxit bền <code>MgO</code> tự triệt tiêu hoàn toàn:</p>' +
        '<div class="math-block">m(X) − m(Y) = (40z + 80x + 160y) − (40z + 64x + 112y) = 16x + 48y = 16(x + 3y)</div>' +
        '<div class="math-block">16(x + 3y) = 24.0 − 19.2 = 4.8 g &nbsp;⟹&nbsp; x + 3y = ' + H.frac('4.8', '16') + ' = 0.30 mol</div>' +
        '<p>Do đó <code>n(CO₂) = x + 3y = 0.30 mol</code> (ứng với <code>n<sub>e</sub> = 0.60 mol</code> electron trao đổi). Khi dẫn khí vào bình <code>Ca(OH)₂</code> dư, bảo toàn nguyên tố Cacbon cho <code>n(CaCO₃↓) = n(CO₂) = 0.30 mol</code>, suy ra khối lượng kết tủa:</p>' +
        '<div class="math-block">m = 0.30 mol × 100 g/mol = 30.0 g = 30 g</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Cụm bất biến <code>(x + 3y) = 0.30 mol</code> giải ra trực tiếp <code>m(CaCO₃↓) = 30 g</code> mà không cần tìm riêng từng ẩn <code>x, y, z</code>.</p>' +
        '<p><b>Bước 4 (Ý nghĩa sâu sắc của hệ số 2 electron trên 1 nguyên tử Oxi &amp; Kết luận):</b></p>' +
        '<ul>' +
        '<li><b>Cầu nối bản chất:</b> Tổng số mol electron trao đổi là <code>n<sub>e</sub> = 2(x + 3y) = 0.60 mol</code>, luôn gấp đôi số mol nguyên tử Oxi bị tách (<code>0.30 mol</code>) vì mỗi nguyên tử <code>O⁻²</code> nhường chỗ khi kim loại nhận <code>2e</code>!</li>' +
        '<li><b>Khả năng mở rộng:</b> Hệ thức <code>n<sub>e</sub> = 2 × n(O<sub>khử</sub>)</code> cho phép nối trực tiếp bài toán nhiệt luyện bằng <code>CO</code> sang bài toán hòa tan chất rắn <code>Y</code> vào <code>HNO₃</code> hoặc <code>H₂SO₄</code> đặc nóng sinh khí <code>NO, SO₂</code>!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Khẳng định đáp số <code>30 g</code> qua lăng kính Bảo toàn Electron và bất biến tổ hợp tuyến tính.</p>'
    },

    203: {
      tab: 'Cách 3: Tách pha & Bảo toàn Điện tích',
      title: 'Phân tách pha rắn – dung dịch nước lọc và áp dụng Định luật Bảo toàn Điện tích cho nước lọc',
      bodyHtml:
        '<p><b>Bước 1 (Phân tách toàn bộ hệ sau phản ứng thành Pha Rắn Kết Tủa và Pha Dung Dịch Lọc):</b></p>' +
        '<ul>' +
        '<li>Thay vì theo dõi quá trình kết tủa tăng lên rồi tan ra theo thời gian hay nhớ công thức đồ thị, ta chỉ chụp ảnh <b>trạng thái cuối cùng</b> ngay sau khi lọc tách <code>15.0 g</code> kết tủa <code>CaCO₃</code> (<code>M = 100 g/mol</code>):</li>' +
        '<li><b>Pha rắn trên giấy lọc:</b> Chỉ chứa <code>n(CaCO₃↓) = 15.0 ÷ 100 = 0.15 mol</code> (gồm <code>0.15 mol Ca²⁺</code> và <code>0.15 mol</code> nguyên tử Cacbon).</li>' +
        '<li><b>Pha dung dịch nước lọc trong suốt:</b> Vì điểm dừng nằm trên nhánh hòa tan bớt kết tủa, toàn bộ ion kiềm <code>OH⁻</code> đã phản ứng hết sạch, đồng thời ion <code>CO₃²⁻</code> không thể cùng tồn tại với <code>Ca²⁺</code> vượt tích số tan nên nước lọc chỉ chứa duy nhất <b>một loại cation là <code>Ca²⁺</code></b> và <b>một loại anion là <code>HCO₃⁻</code></b>!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Xác định thành phần ion tối giản của dung dịch nước lọc chỉ gồm cặp <code>{Ca²⁺ ; HCO₃⁻}</code>.</p>' +
        '<p><b>Bước 2 (Tìm cation Ca²⁺ trong nước lọc và dùng Bảo toàn Điện tích khóa chặt anion HCO₃⁻):</b> Áp dụng Bảo toàn Nguyên tố Canxi giữa dung dịch đầu (<code>0.25 mol Ca(OH)₂</code>) và hai pha cuối:</p>' +
        '<div class="math-block">n(Ca²⁺<sub>dd</sub>) = n(Ca(OH)₂) − n(CaCO₃↓) = 0.25 − 0.15 = 0.10 mol</div>' +
        '<p>Áp dụng <b>Định luật Bảo toàn Điện tích</b> cho dung dịch nước lọc trung hòa điện (mỗi <code>Ca²⁺</code> mang điện tích <code>+2</code>, mỗi <code>HCO₃⁻</code> mang điện tích <code>−1</code>):</p>' +
        '<div class="math-block">2 × n(Ca²⁺<sub>dd</sub>) = 1 × n(HCO₃⁻) &nbsp;&nbsp;⟹&nbsp;&nbsp; n(HCO₃⁻) = 2 × 0.10 = 0.20 mol</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Nước lọc chứa chính xác <code>0.20 mol</code> ion hiđrocacbonat <code>HCO₃⁻</code>.</p>' +
        '<p><b>Bước 3 (Cộng Bảo toàn Nguyên tố Cacbon trên cả hai pha rắn và lỏng):</b> Toàn bộ nguyên tử Cacbon từ dòng khí <code>CO₂</code> sục vào đều nằm gọn trong kết tủa <code>CaCO₃↓</code> (pha rắn) và ion <code>HCO₃⁻</code> (pha dung dịch lọc):</p>' +
        '<div class="math-block">n(CO₂) = n(C<sub>pha rắn</sub>) + n(C<sub>pha lỏng</sub>) = n(CaCO₃↓) + n(HCO₃⁻) = 0.15 + 0.20 = 0.35 mol</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Tổng lượng khí <code>CO₂</code> đã sục vào bình bằng chính xác <code>0.35 mol</code>.</p>' +
        '<p><b>Bước 4 (Tại sao phương pháp Tách pha + Bảo toàn Điện tích là vũ khí tối thượng ở đề thi hỗn hợp kiềm?):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm chứng chéo tổng OH⁻:</b> Để chuyển <code>0.35 mol CO₂</code> thành <code>0.15 mol CO₃²⁻</code> (cần <code>2 OH⁻/CO₂</code>) và <code>0.20 mol HCO₃⁻</code> (cần <code>1 OH⁻/CO₂</code>), lượng <code>OH⁻</code> tiêu thụ là <code>2(0.15) + 1(0.20) = 0.50 mol = 2 × 0.25 mol Ca(OH)₂</code> (khớp 100%).</li>' +
        '<li><b>Ưu thế vượt trội:</b> Khi đề thi Chuyên Hóa nâng cấp lên sục <code>CO₂</code> vào <b>hỗn hợp 3 kiềm <code>NaOH + KOH + Ca(OH)₂</code></b> (lúc này đồ thị biến thành hình thang cân, công thức tam giác bị hỏng nếu áp nhầm!), phương pháp xét nước lọc <code>{Na⁺, K⁺, Ca²⁺<sub>dư</sub> ; HCO₃⁻}</code> rồi Bảo toàn Điện tích vẫn giải đúng tuyệt đối chỉ trong 2 dòng!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Khẳng định nghiệm <code>0.35 mol</code> bằng phương pháp bất biến điện tích hai pha tổng quát nhất.</p>'
    },

    204: {
      tab: 'Cách 3: Phân luồng song song & Đường chéo',
      title: 'Phân hoạch Al³⁺ thành hai luồng phản ứng song song (hệ số 3 và 4) kết hợp trung bình trọng số k̄',
      bodyHtml:
        '<p><b>Bước 1 (Thiết lập mô hình hai luồng phản ứng song song độc lập trực tiếp từ Al³⁺):</b></p>' +
        '<ul>' +
        '<li>Ở Cách 1 ta hình dung toàn bộ <code>0.20 mol Al³⁺</code> đi lên đỉnh kết tủa rồi một phần mới tan ngược trở lại. Tuy nhiên vì lượng kiềm tiêu thụ chỉ phụ thuộc vào trạng thái đầu và cuối, ta có thể phân hoạch trực tiếp <code>0.20 mol Al³⁺</code> ban đầu thành <b>hai luồng chuyển hóa song song độc lập</b> đi thẳng tới hai sản phẩm chứa nhôm cuối cùng:</li>' +
        '<li><b>Luồng 1 (tạo kết tủa nằm lại):</b> <code>Al³⁺ + 3OH⁻ ' + H.rxn('') + ' Al(OH)₃↓</code> (tiêu tốn đúng <code>k₁ = 3</code> mol <code>OH⁻</code> cho mỗi mol <code>Al³⁺</code>), với số mol bằng đúng lượng kết tủa thu được: <code>n₁ = 11.7 g ÷ 78 g/mol = 0.15 mol</code>.</li>' +
        '<li><b>Luồng 2 (tạo thẳng muối aluminat tan):</b> <code>Al³⁺ + 4OH⁻ ' + H.rxn('') + ' AlO₂⁻ + 2H₂O</code> (tiêu tốn đúng <code>k₂ = 4</code> mol <code>OH⁻</code> cho mỗi mol <code>Al³⁺</code>), với số mol bằng phần nhôm còn lại theo bảo toàn nguyên tố Al: <code>n₂ = 0.20 − 0.15 = 0.05 mol</code>.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Tách <code>0.20 mol Al³⁺</code> thành hai nhánh song song: <code>n₁ = 0.15 mol</code> (hệ số <code>3</code>) và <code>n₂ = 0.05 mol</code> (hệ số <code>4</code>).</p>' +
        '<p><b>Bước 2 (Viết phương trình tổ hợp tuyến tính kiềm tiêu thụ và tỉ số mol trung bình k̄):</b> Tổng số mol <code>NaOH</code> đã nhỏ vào cốc bằng tổng lượng <code>OH⁻</code> cấp cho hai luồng song song:</p>' +
        '<div class="math-block">n(NaOH) = n(OH⁻) = 3 × n₁ + 4 × n₂</div>' +
        '<p>Tương đương dưới góc nhìn <b>trung bình cộng có trọng số / quy tắc đường chéo tỉ số tỉ lượng</b> <code>k̄ = n(OH⁻) ÷ n(Al³⁺)</code> nằm giữa hai mốc <code>k₁ = 3</code> (chiếm tỉ phần <code>x₁ = n₁ ÷ n<sub>Al</sub></code>) và <code>k₂ = 4</code> (chiếm tỉ phần <code>x₂ = n₂ ÷ n<sub>Al</sub></code>):</p>' +
        '<div class="math-block">k̄ = 3 × ' + H.frac('n₁', 'n(Al³⁺)') + ' + 4 × ' + H.frac('n₂', 'n(Al³⁺)') + ' &nbsp;&nbsp;⟹&nbsp;&nbsp; n(NaOH) = k̄ × n(Al³⁺)</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Thiết lập công thức cộng trực tiếp hai luồng <code>n(NaOH) = 3n₁ + 4n₂</code> hoàn toàn không có phép trừ dễ nhầm dấu.</p>' +
        '<p><b>Bước 3 (Thay số tính trực tiếp lượng NaOH theo cả tổng song song và hệ số k̄):</b> Thay <code>n₁ = 0.15 mol</code> và <code>n₂ = 0.05 mol</code> vào biểu thức Bước 2:</p>' +
        '<div class="math-block">n(NaOH) = 3 × 0.15 mol + 4 × 0.05 mol = 0.45 mol + 0.20 mol = 0.65 mol</div>' +
        '<p>Kiểm tra qua hệ số tỉ lượng trung bình <code>k̄</code> (trong đó <code>75%</code> nhôm dừng ở bậc <code>3</code> và <code>25%</code> nhôm lên bậc <code>4</code>): <code>k̄ = 3 × 0.75 + 4 × 0.25 = 3.25 ⟹ n(NaOH) = 3.25 × 0.20 = 0.65 mol</code>.</p>' +
        '<p>✅ <b>Chốt Bước 3:</b> Lượng dung dịch kiềm đã dùng đạt chính xác <code>n(NaOH) = 0.65 mol</code>.</p>' +
        '<p><b>Bước 4 (So sánh ưu nhược điểm 3 phương pháp &amp; Mở rộng cho phức hiđroxo kẽm Zn²⁺):</b></p>' +
        '<ul>' +
        '<li><b>Chống nhầm lẫn tuyệt đối:</b> Nhiều thí sinh hay nhớ lộn công thức nhánh phải là <code>4a − n<sub>↓</sub></code> sang <code>4a − 3n<sub>↓</sub></code>; tư duy phân luồng song song <code>3 × (mol tủa) + 4 × (mol tan)</code> bám sát bản chất hóa trị <code>3</code> và phối trí <code>4</code> của <code>[Al(OH)₄]⁻</code> nên không bao giờ viết sai hệ số!</li>' +
        '<li><b>Áp dụng tương tự cho Zn²⁺:</b> Khi nhỏ <code>NaOH</code> vào <code>ZnCl₂</code> ở nhánh hòa tan tủa tạo <code>ZnO₂²⁻</code>, chỉ cần thay cặp hệ số <code>(3 ; 4)</code> bằng cặp hệ số <code>(2 ; 4)</code>: <code>n(OH⁻) = 2n₁ + 4n₂</code>!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Ba cách giải độc lập cùng khẳng định kết quả chính xác <code>0.65 mol</code>.</p>'
    },

    205: {
      tab: 'Cách 3: Tăng giảm khối lượng R\' ↔ Na',
      title: 'Phương pháp Tăng – Giảm Khối Lượng mol khi thay thế gốc ancol −R\' bằng nguyên tử −Na (ΔM = 23 − M_R\')',
      bodyHtml:
        '<p><b>Bước 1 (Tách lượng kiềm dư không phản ứng và so sánh khung phân tử Este → Muối):</b></p>' +
        '<ul>' +
        '<li>Số mol este đơn chức <code>E</code> (<code>C₄H₈O₂</code>, <code>M = 88 g/mol</code>) tham gia phản ứng là <code>n(E) = 13.2 ÷ 88 = 0.15 mol</code>. Vì ban đầu dùng <code>0.20 mol NaOH</code> (lấy dư), phần kiềm không tham gia phản ứng nằm lại nguyên vẹn trong bã rắn là <code>n(NaOH)<sub>dư</sub> = 0.20 − 0.15 = 0.05 mol</code>, nặng <code>0.05 × 40 = 2.0 g</code>.</li>' +
        '<li>Do đó khối lượng muối thuần khiết <code>RCOONa</code> sinh ra từ <code>13.2 g</code> este <code>RCOOR\'</code> bằng: <code>m(RCOONa) = 14.3 − 2.0 = 12.3 g</code>.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Quá trình chuyển hóa <code>0.15 mol</code> khung acyl từ <code>RCOOR\'</code> (<code>13.2 g</code>) sang <code>RCOONa</code> (<code>12.3 g</code>) làm khối lượng giảm đi một lượng ròng <code>Δm = 12.3 − 13.2 = −0.90 g</code>.</p>' +
        '<p><b>Bước 2 (Thiết lập phương trình Tăng – Giảm Khối Lượng mol khử hoàn toàn gốc axit RCOO−):</b> Đặt cạnh nhau công thức <code>RCOO–R\'</code> và <code>RCOO–Na</code>: toàn bộ phần gốc axit <code>RCOO–</code> giữ nguyên không đổi! Sự chênh lệch khối lượng mol giữa muối và este chỉ do ta tháo gốc hiđrocacbon <code>–R\'</code> (khối lượng mol <code>M<sub>R\'</sub></code>) ra và gắn nguyên tử <code>–Na</code> (<code>M<sub>Na</sub> = 23.0 g/mol</code>) vào thế chỗ:</p>' +
        '<div class="math-block">ΔM = M(RCOONa) − M(RCOOR\') = 23.0 − M<sub>R\'</sub> = ' + H.frac('Δm', 'n(E)') + '</div>' +
        '<p>Điểm sáng giá của phương trình này là nó <b>đi thẳng tới gốc <code>R\'</code> của ancol</b> mà hoàn toàn không cần biết gốc axit <code>R</code> nặng bao nhiêu hay este có bao nhiêu nguyên tử cacbon!</p>' +
        '<p>✅ <b>Chốt Bước 2:</b> Thiết lập công thức độ lệch thế nhóm chức <code>23.0 − M<sub>R\'</sub> = Δm ÷ n(E)</code>.</p>' +
        '<p><b>Bước 3 (Giải trực tiếp khối lượng gốc R\' và cộng nhóm −OH tìm phân tử khối ancol):</b> Thay <code>Δm = −0.90 g</code> và <code>n(E) = 0.15 mol</code> vào biểu thức Bước 2 (dấu âm xác nhận gốc <code>R\'</code> nặng hơn nguyên tử <code>Na = 23</code>, lý giải vì sao muối nhẹ hơn este!):</p>' +
        '<div class="math-block">23.0 − M<sub>R\'</sub> = ' + H.frac('−0.90 g', '0.15 mol') + ' = −6.0 g/mol &nbsp;&nbsp;⟹&nbsp;&nbsp; M<sub>R\'</sub> = 23.0 + 6.0 = 29.0 g/mol &nbsp;(gốc −C₂H₅)</div>' +
        '<p>Gắn nhóm hiđroxyl <code>–OH</code> (<code>M<sub>OH</sub> = 16.0 + 1.0 = 17.0 g/mol</code>) vào gốc <code>R\'</code> để thu được phân tử khối của ancol đơn chức <code>R\'OH</code>:</p>' +
        '<div class="math-block">M(R\'OH) = M<sub>R\'</sub> + 17.0 = 29.0 + 17.0 = 46.0 g/mol = 46 g/mol</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Tìm được ngay ancol là <code>C₂H₅OH</code> có phân tử khối <code>46 g/mol</code>.</p>' +
        '<p><b>Bước 4 (Quy tắc dấu Δm nhận diện nhanh gốc ancol trong 2 giây ở kỳ thi HSG):</b></p>' +
        '<ul>' +
        '<li><b>Bộ ba dấu hiệu vàng khi xà phòng hóa bằng NaOH (Na = 23):</b> Nếu <code>m<sub>muối</sub> &gt; m<sub>este</sub></code> thì <code>M<sub>R\'</sub> &lt; 23</code> ⟹ bắt buộc <code>R\'</code> là metyl <code>–CH₃ (15)</code>, ancol là <code>CH₃OH (32)</code>! Nếu <code>m<sub>muối</sub> &lt; m<sub>este</sub></code> như bài này (<code>12.3 &lt; 13.2</code>) thì <code>M<sub>R\'</sub> &gt; 23</code> (từ etyl <code>–C₂H₅ = 29</code> trở lên). Nếu dùng <code>KOH (K = 39)</code> thì mốc đảo dấu chuyển sang <code>39</code> (propyl <code>43 &gt; 39 &gt; 29</code> etyl)!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Khẳng định đáp số <code>46 g/mol</code> bằng phương pháp Tăng – Giảm Khối Lượng gốc thế cực nhanh và sâu sắc.</p>'
    },

    206: {
      tab: 'Cách 3: Bổ đề bắt tay & Vai trò kép Brønsted–Ksp',
      title: 'Đếm số cặp hiện tượng toàn hệ bằng bổ đề bắt tay và giao hai miền phản ứng Axit–Bazơ Brønsted với Tích số tan',
      bodyHtml:
        '<p><b>Bước 1 (Áp dụng Bổ đề Bắt tay phân loại riêng số cặp sinh khí và số cặp tạo kết tủa trong toàn hệ):</b></p>' +
        '<ul>' +
        '<li>Trong phép thử nhỏ chéo đối xứng giữa <code>4</code> ống nghiệm <code>(I), (II), (III), (IV)</code>, cứ mỗi <code>1</code> cặp dung dịch phản ứng sủi bọt khí sẽ được ghi nhận đúng <code>2</code> lần (một lần ở bảng tổng kết của ống này, một lần ở bảng tổng kết của ống kia); tương tự cho hiện tượng kết tủa trắng.</li>' +
        '<li>Cộng tổng số lượt hiện tượng trên cả <code>4</code> ống để tìm số cặp phản ứng thực sự có mặt trong hệ:</li>' +
        '</ul>' +
        '<div class="math-block">N<sub>↑</sub> = ' + H.frac('1 + 1 + 0 + 0', '2') + ' = 1 cặp sinh khí duy nhất &nbsp;&nbsp;;&nbsp;&nbsp; N<sub>↓</sub> = ' + H.frac('1 + 0 + 1 + 0', '2') + ' = 1 cặp kết tủa duy nhất</div>' +
        '<p>✅ <b>Chốt Bước 1:</b> Trong toàn bộ <code>6</code> cặp ghép đôi có thể có giữa 4 lọ, cả hệ chỉ tồn tại đúng <code>1</code> phản ứng tạo khí (giữa ống <code>I</code> và <code>II</code>) và đúng <code>1</code> phản ứng tạo kết tủa (giữa ống <code>I</code> và <code>III</code>).</p>' +
        '<p><b>Bước 2 (Xác định chất đóng vai trò giao điểm kép của hai cơ chế phản ứng độc lập):</b> Vì ống <code>(I)</code> là thành viên chung duy nhất xuất hiện ở cả cặp sinh khí <code>(I + II)</code> lẫn cặp kết tủa <code>(I + III)</code>, chất tan trong ống <code>(I)</code> bắt buộc phải mang <b>lưỡng tính chức năng</b> đối với tập <code>{Na₂CO₃, HCl, BaCl₂, NaCl}</code>:</p>' +
        '<ul>' +
        '<li><b>Chức năng 1 (Cơ chế chuyển proton Brønsted sinh khí):</b> Phải là axit mạnh cho <code>H⁺</code> hoặc bazơ liên hợp của axit kém bền phân hủy thành khí (<code>H₂CO₃ ⟶ CO₂↑ + H₂O</code>). Điều này loại ngay <code>BaCl₂</code> và <code>NaCl</code> (môi trường trung tính, không chứa gốc axit bay hơi), chỉ giữ lại <code>{Na₂CO₃, HCl}</code>.</li>' +
        '<li><b>Chức năng 2 (Cơ chế vượt tích số tan K_sp tạo kết tủa):</b> Phải chứa ion tạo được muối có tích số tan rất nhỏ với một chất còn lại trong hệ. Xét ứng viên <code>HCl</code>: mọi muối clorua của các cation có mặt (<code>NaCl, BaCl₂</code>) đều tan mạnh nên <code>HCl</code> không thể tạo kết tủa! Trái lại, <code>Na₂CO₃</code> cung cấp <code>CO₃²⁻</code> vượt ngưỡng tích số tan với <code>Ba²⁺</code> (<code>K<sub>sp</sub>(BaCO₃) ≈ 2.6 × 10⁻⁹</code>).</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 2:</b> Giao của hai điều kiện hóa lý chỉ định duy nhất ống <code>(I)</code> là <code>Na₂CO₃</code> (kéo theo ống <code>II</code> là <code>HCl</code>, ống <code>III</code> là <code>BaCl₂</code> và ống <code>IV</code> là <code>NaCl</code>).</p>' +
        '<p><b>Bước 3 (Tính khối lượng mol phân tử chất tan trong ống nghiệm I):</b> Từ công thức phân tử natri cacbonat khan <code>Na₂CO₃</code> và nguyên tử khối <code>Na = 23, C = 12, O = 16</code>:</p>' +
        '<div class="math-block">M(Na₂CO₃) = 2 × 23 + 12 + 3 × 16 = 46 + 12 + 48 = 106 g/mol</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Phân tử khối chất tan trong ống nghiệm <code>(I)</code> bằng chính xác <code>106 g/mol</code>.</p>' +
        '<p><b>Bước 4 (Kiểm định chống bẫy thứ tự nhỏ giọt trong thực nghiệm hóa phân tích):</b></p>' +
        '<ul>' +
        '<li><b>Lưu ý tinh tế ở phòng thí nghiệm Olympiad:</b> Khi nhỏ từ từ <code>HCl</code> vào <code>Na₂CO₃</code> loãng ở những giọt đầu tiên sẽ tạo <code>HCO₃⁻</code> chưa sủi bọt ngay, nhưng khi lắc với lượng thuốc thử đủ dư hoặc nhỏ <code>Na₂CO₃</code> vào <code>HCl</code> thì khí <code>CO₂↑</code> luôn thoát ra mãnh liệt, đảm bảo tính đối xứng của chữ ký <code>(1↑, 1↓)</code>.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Khẳng định đáp số <code>106 g/mol</code> qua phương pháp giao tập cơ chế Brønsted – Tích số tan.</p>'
    },

    207: {
      tab: 'Cách 3: Luật lũy thừa Độ truyền qua T',
      title: 'Giải từ bản chất vật lý chùm photon suy giảm lũy thừa Bouguer (T = I/I₀ = 10⁻ᴬ và Tₓ = T₀^k)',
      bodyHtml:
        '<p><b>Bước 1 (Chuyển từ thang logarit máy tính về đại lượng vật lý gốc Độ truyền qua T = I / I₀):</b></p>' +
        '<ul>' +
        '<li>Cảm biến quang điện (<i>photodiode detector</i>) bên trong máy UV–Vis không đo trực tiếp độ hấp thụ <code>A</code>, mà đo cường độ dòng photon truyền qua cuvette để tính <b>độ truyền qua</b> (<i>Transmittance</i>) <code>T = I ÷ I₀ = 10⁻ᴬ</code> (tỉ phần ánh sáng đơn sắc <code>525 nm</code> sống sót sau khi đi qua <code>1.00 cm</code> dung dịch <code>KMnO₄</code>).</li>' +
        '<li>Với dung dịch chuẩn <code>c₀ = 200 μM</code> (<code>A₀ = 0.480</code>) và dung dịch mẫu <code>cₓ</code> (<code>Aₓ = 0.360</code>), độ truyền qua tương ứng là:</li>' +
        '</ul>' +
        '<div class="math-block">T₀ = 10<sup>−0.480</sup> ≈ 0.33113 &nbsp;(33.11% sáng đi qua) &nbsp;&nbsp;;&nbsp;&nbsp; Tₓ = 10<sup>−0.360</sup> ≈ 0.43652 &nbsp;(43.65% sáng đi qua)</div>' +
        '<p>✅ <b>Chốt Bước 1:</b> Mẫu thử cho ánh sáng lục truyền qua nhiều hơn mẫu chuẩn (<code>43.65% &gt; 33.11%</code>), xác nhận trực quan mẫu thử loãng hơn mẫu chuẩn (<code>cₓ &lt; 200 μM</code>).</p>' +
        '<p><b>Bước 2 (Thiết lập Định luật Lũy thừa Lớp hấp thụ tương đương Bouguer – Beer):</b> Theo cơ chế xác suất bắt giữ photon, khi nồng độ chất hấp thụ thay đổi gấp <code>k = cₓ ÷ c₀</code> lần trong cùng cuvette dày <code>l</code>, xác suất truyền qua của chùm sáng tương đương hệt như đi nối tiếp qua <code>k</code> cuvette chuẩn (nhân xác suất độc lập, tức nâng lên lũy thừa bậc <code>k</code>, hoàn toàn không phải tỉ lệ thuận với <code>T</code>!):</p>' +
        '<div class="math-block">Tₓ = (T₀)<sup>k</sup>, &nbsp;&nbsp;&nbsp; với &nbsp; k = ' + H.frac('cₓ', 'c₀') + ' &nbsp;&nbsp;⟹&nbsp;&nbsp; k = ' + H.frac('ln(Tₓ)', 'ln(T₀)') + '</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Tỉ số nồng độ <code>k = cₓ ÷ c₀</code> chính là số mũ lũy thừa nối hai độ truyền qua <code>Tₓ = (T₀)<sup>k</sup></code>.</p>' +
        '<p><b>Bước 3 (Khử cơ số mũ để tìm tỉ số chính xác k = 3/4 và nồng độ mẫu cₓ):</b> Nhận thấy trên lũy thừa cơ số 10, <code>(Tₓ)⁴ = (10<sup>−0.360</sup>)⁴ = 10<sup>−1.440</sup> = (10<sup>−0.480</sup>)³ = (T₀)³</code>, hay lấy logarit tự nhiên trực tiếp:</p>' +
        '<div class="math-block">k = ' + H.frac('cₓ', 'c₀') + ' = ' + H.frac('−0.360 × ln 10', '−0.480 × ln 10') + ' = ' + H.frac('360', '480') + ' = ' + H.frac('3', '4') + ' = 0.750</div>' +
        '<div class="math-block">cₓ = k × c₀ = 0.750 × 200 μM = 150 μM</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Nồng độ dung dịch <code>KMnO₄</code> trong mẫu phân tích bằng chính xác <code>150 μM</code>.</p>' +
        '<p><b>Bước 4 (Cảnh báo bẫy ngộ nhận tuyến tính %T trong đề thi thực hành Olympiad):</b></p>' +
        '<ul>' +
        '<li><b>Chặn đứng sai lầm kinh điển:</b> Nhiều thí sinh khi đọc máy quang phổ hiện thang <code>%T</code> (<code>T₀ = 33.11%</code>, <code>Tₓ = 43.65%</code>) đã lầm tưởng lấy tỉ lệ tuyến tính theo <code>%T</code> hoặc theo <code>(100% − %T)</code> (<code>56.35 ÷ 66.89 × 200 ≈ 168.5 μM</code> — sai hoàn toàn!). Cách 3 chỉ rõ <code>T</code> tuân theo luật <b>nhân lũy thừa</b> <code>Tₓ = T₀<sup>3/4</sup></code>, chính là lý do hóa phân tích phải định nghĩa hàm <code>A = −log₁₀ T</code> để tuyến tính hóa đường chuẩn!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Khẳng định đáp số <code>150 μM</code> và nắm vững cầu nối vật lý giữa thang <code>%T</code> với thang <code>A</code>.</p>'
    },

    208: {
      tab: 'Cách 3: Chuẩn nội độ hụt khí TGA',
      title: 'Phương pháp tỉ thức độ sụt khối lượng pha khí (Δm₁ : Δm₂ : Δm₃) độc lập hoàn toàn với cặn rắn cuối',
      bodyHtml:
        '<p><b>Bước 1 (Trích xuất ba độ sụt khối lượng pha khí thuần túy giữa các thềm cân TGA):</b></p>' +
        '<ul>' +
        '<li>Ở Cách 2 ta dựa vào khối lượng cặn cuối <code>5.60 g CaO</code>. Nhưng trong phân tích nhiệt khoáng vật thực tế (chuẩn IChO / Chemická olympiáda), nếu mẫu tinh thể có lẫn một ít tạp chất trơ không bay hơi thì khối lượng cặn cuối sẽ bị sai lệch, trong khi <b>độ sụt khối lượng ở từng nấc bay hơi</b> vẫn chính xác tuyệt đối!</li>' +
        '<li>Tính riêng khối lượng khí thoát ra ở từng nấc nhiệt độ từ giản đồ cân TGA:</li>' +
        '</ul>' +
        '<div class="math-block">Δm₁ = 14.60 − 12.80 = 1.80 g (H₂O↑) &nbsp;;&nbsp; Δm₂ = 12.80 − 10.00 = 2.80 g (CO↑) &nbsp;;&nbsp; Δm₃ = 10.00 − 5.60 = 4.40 g (CO₂↑)</div>' +
        '<p>✅ <b>Chốt Bước 1:</b> Bóc tách ba đại lượng bay hơi độc lập <code>Δm₁ = 1.80 g</code>, <code>Δm₂ = 2.80 g</code> và <code>Δm₃ = 4.40 g</code>.</p>' +
        '<p><b>Bước 2 (Kiểm định chữ ký gốc oxalat C₂O₄²⁻ và dùng pha khí làm thước chuẩn nội tính M):</b> Khi <code>1 mol</code> gốc oxalat <code>C₂O₄²⁻</code> phân hủy qua Nấc 2 và Nấc 3, nó bắt buộc giải phóng đúng <code>1 mol CO</code> (<code>M = 28.0 g/mol</code>) rồi đúng <code>1 mol CO₂</code> (<code>M = 44.0 g/mol</code>), tổng hai khí cacbon oxit có khối lượng mol cố định là <code>28.0 + 44.0 = 72.0 g/mol</code>. Kiểm tra tỉ số thực nghiệm:</p>' +
        '<div class="math-block">' + H.frac('Δm₂', 'Δm₃') + ' = ' + H.frac('2.80 g', '4.40 g') + ' = ' + H.frac('28.0', '44.0') + ' = ' + H.frac('7', '11') + ' &nbsp;&nbsp;(khớp chuẩn xác tỉ lệ mol 1 CO : 1 CO₂!)</div>' +
        '<p>Với mẫu tinh khiết ban đầu nặng <code>m₀ = 14.60 g</code>, tỉ số giữa khối lượng mol tinh thể <code>M</code> và tổng khối lượng mol hai khí <code>CO + CO₂</code> (<code>72.0 g/mol</code>) bằng đúng tỉ số giữa <code>m₀</code> và <code>(Δm₂ + Δm₃)</code>:</p>' +
        '<div class="math-block">' + H.frac('M(CaC₂O₄·xH₂O)', 'M(CO) + M(CO₂)') + ' = ' + H.frac('m₀', 'Δm₂ + Δm₃') + ' &nbsp;&nbsp;⟹&nbsp;&nbsp; M(CaC₂O₄·xH₂O) = 72.0 × ' + H.frac('m₀', 'Δm₂ + Δm₃') + '</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Thiết lập công thức chuẩn nội pha khí không hề đụng tới nguyên tử khối của Canxi hay bã rắn <code>5.60 g</code>.</p>' +
        '<p><b>Bước 3 (Thay số tìm thẳng khối lượng mol tinh thể M và chỉ số hydrat hóa x):</b> Thay <code>m₀ = 14.60 g</code> và tổng khối lượng hai khí <code>Δm₂ + Δm₃ = 2.80 + 4.40 = 7.20 g</code> vào biểu thức Bước 2:</p>' +
        '<div class="math-block">M(CaC₂O₄·xH₂O) = 72.0 g/mol × ' + H.frac('14.60 g', '7.20 g') + ' = 10.0 × 14.60 = 146.0 g/mol = 146 g/mol</div>' +
        '<p>Đồng thời đối chiếu tỉ lệ Nấc 1 với Nấc 2: <code>18.0x ÷ 28.0 = 1.80 ÷ 2.80 ⟹ 18.0x = 18.0 ⟹ x = 1</code> (<code>CaC₂O₄·H₂O</code>).</p>' +
        '<p>✅ <b>Chốt Bước 3:</b> Khối lượng mol phân tử của tinh thể ban đầu bằng <code>146 g/mol</code>.</p>' +
        '<p><b>Bước 4 (Giá trị thực chiến trong các đề thi Olympiad Phân tích Nhiệt TGA nâng cao):</b></p>' +
        '<ul>' +
        '<li><b>Khả năng tự kiểm toán tạp chất:</b> Từ <code>Δm₂ = 2.80 g CO</code> ta biết có đúng <code>0.100 mol</code> muối oxalat, nên khối lượng <code>CaC₂O₄·H₂O</code> nguyên chất bằng <code>0.100 × 146.0 = 14.60 g = m₀</code> — chứng minh ngược lại rằng mẫu đem cân tinh khiết <code>100.0%</code> không hề lẫn cặn trơ!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Khẳng định đáp số <code>146 g/mol</code> bằng phương pháp chuẩn nội pha khí TGA chuẩn quốc tế.</p>'
    },

    307: {
      tab: 'Cách 3: Hệ số độ dốc tỉ khối lượng S_w',
      title: 'Phương pháp độ dốc nghiệm lạnh theo tỉ số khối lượng phối trộn w = m_ct / m_dm và đối chiếu thế hóa học',
      bodyHtml:
        '<p><b>Bước 1 (Định nghĩa tỉ số phối liệu khối lượng không thứ nguyên w = m_ct / m_dm):</b></p>' +
        '<ul>' +
        '<li>Trong công nghệ pha chế dung dịch tải nhiệt ô tô và hàng không (tiêu chuẩn <i>ASTM D3306</i>), kỹ thuật viên làm việc trực tiếp với <b>tỉ số phối liệu khối lượng</b> <code>w = m(C₂H₆O₂) ÷ m(H₂O)</code> (số gam etylen glicol pha trên mỗi gam nước nguyên chất, không phụ thuộc đơn vị cân là <code>g</code>, <code>kg</code> hay <code>tấn</code>).</li>' +
        '<li>Biểu diễn nồng độ molan <code>b</code> (<code>mol/kg</code>) qua tỉ số không thứ nguyên <code>w</code> với <code>M(C₂H₆O₂) = 62.0 g/mol</code> và <code>1 kg = 1000 g</code>:</li>' +
        '</ul>' +
        '<div class="math-block">b = ' + H.frac('1000 g/kg', 'M(C₂H₆O₂)') + ' × ' + H.frac('m(C₂H₆O₂)', 'm(H₂O)') + ' = ' + H.frac('1000', '62.0') + ' × w &nbsp;(mol/kg)</div>' +
        '<p>✅ <b>Chốt Bước 1:</b> Chuyển biến nồng độ molan sang biến tỉ số khối lượng không thứ nguyên <code>w = m<sub>ct</sub> ÷ m<sub>dm</sub></code>.</p>' +
        '<p><b>Bước 2 (Tính hằng số độ dốc chống đông đặc trưng S_w của hệ Etylen Glicol – Nước):</b> Thế biểu thức <code>b</code> vào phương trình nghiệm lạnh <code>ΔT<sub>f</sub> = i · K<sub>f</sub> · b</code> (với <code>i = 1</code>, <code>K<sub>f</sub> = 1.86 °C·kg/mol</code>). Chú ý con số <code>1860</code> chia hết tròn trĩnh cho <code>62.0</code> tạo nên một hằng số vật liệu cực đẹp:</p>' +
        '<div class="math-block">ΔT<sub>f</sub> = S<sub>w</sub> × w, &nbsp;&nbsp;&nbsp; trong đó &nbsp; S<sub>w</sub> = ' + H.frac('1000 × K<sub>f</sub>', 'M') + ' = ' + H.frac('1000 × 1.86', '62.0') + ' = ' + H.frac('1860', '62.0') + ' = 30.0 °C</div>' +
        '<p>Ý nghĩa vật lý trực quan: Hằng số <code>S<sub>w</sub> = 30.0 °C</code> cho biết khi pha etylen glicol với nước theo tỉ lệ khối lượng <code>1 : 1</code> (<code>w = 1.00</code>) trong miền tuyến tính loãng, điểm đóng băng hạ đúng <code>30.0 °C</code> (tức mỗi <code>1%</code> tỉ số khối lượng hạ <code>0.30 °C</code>)!</p>' +
        '<p>✅ <b>Chốt Bước 2:</b> Xác lập phương trình phối liệu siêu gọn <code>ΔT<sub>f</sub> = 30.0 °C × w</code>.</p>' +
        '<p><b>Bước 3 (Tìm tỉ số khối lượng w ứng với ΔT_f = 9.30 °C và nhân quy mô 500 g nước):</b> Để dung dịch bắt đầu đóng băng tại <code>−9.30 °C</code> (độ hạ <code>ΔT<sub>f</sub> = 9.30 °C</code>), tỉ số phối liệu cần thiết và khối lượng etylen glicol pha vào <code>500 g</code> nước lần lượt là:</p>' +
        '<div class="math-block">w = ' + H.frac('ΔT<sub>f</sub>', 'S<sub>w</sub>') + ' = ' + H.frac('9.30 °C', '30.0 °C') + ' = 0.310 &nbsp;(tức 31.0 g glicol trên 100 g nước)</div>' +
        '<div class="math-block">m(C₂H₆O₂) = w × m(H₂O) = 0.310 × 500 g = 155.0 g = 155 g</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Lượng chất chống đông etylen glicol cần hòa tan bằng chính xác <code>155 g</code>.</p>' +
        '<p><b>Bước 4 (Kiểm định giới hạn nhiệt động lực học thế hóa học ln x_dm ở nồng độ cao):</b></p>' +
        '<ul>' +
        '<li><b>Đối chiếu phân số mol Raoult:</b> Với <code>2.50 mol</code> glicol trong <code>500 ÷ 18.015 = 27.75 mol</code> nước, phân số mol nước là <code>x(H₂O) = 27.75 ÷ 30.25 = 0.9174</code> (<code>−ln x ≈ 0.0862</code> so với xấp xỉ tuyến tính <code>2.50 ÷ 27.75 = 0.0901</code>). Trong chuẩn đề thi Hóa lý đại cương / Olympiad khi cho hằng số nghiệm lạnh <code>K<sub>f</sub> = 1.86 °C·kg/mol</code>, phương trình chuẩn molan luôn cho nghiệm đóng chính xác <code>155 g</code>; còn thực tế công nghiệp ở tỉ lệ <code>w &gt; 1</code> (hạ tới <code>−45 °C</code>) các hạng tử bậc hai của <code>−ln x(H₂O)</code> và entanpi trộn âm giúp hiệu năng chống đông thực tế còn tốt hơn nữa!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Khẳng định đáp số <code>155 g</code> và làm chủ hằng số phối liệu <code>S<sub>w</sub> = 30.0 °C</code>.</p>'
    },

    308: {
      tab: 'Cách 3: Phân rã kênh đối xứng σ + π',
      title: 'Tách trực giao ba kênh đối xứng (σ, π_x, π_y) của nhóm điểm D_∞h và đối chiếu đẳng điện tử F₂⁺',
      bodyHtml:
        '<p><b>Bước 1 (Phân tách 13 electron hóa trị của O₂⁻ vào ba không gian con đối xứng trực giao):</b></p>' +
        '<ul>' +
        '<li>Trong hóa học lượng tử phân tử hai nguyên tử đồng hạt nhân (nhóm điểm đối xứng <code>D<sub>∞h</sub></code>, trục liên nhân là trục <code>Oz</code>), các orbital nguyên tử hóa trị chỉ tổ hợp tuyến tính trong cùng loại đối xứng quay quanh trục <code>Oz</code>, tạo thành <b>3 kênh trực giao hoàn toàn độc lập</b>: kênh đối xứng trụ <code>σ</code> (từ <code>2s</code> và <code>2p<sub>z</sub></code>), kênh phẳng <code>π<sub>x</sub></code> (từ <code>2p<sub>x</sub></code>) và kênh phẳng <code>π<sub>y</sub></code> (từ <code>2p<sub>y</sub></code>).</li>' +
        '<li>Tổng bậc liên kết bằng tổng đóng góp riêng của từng kênh: <code>BO = BO(σ) + BO(π<sub>x</sub>) + BO(π<sub>y</sub>)</code>. Với <code>13</code> electron hóa trị của <code>O₂⁻</code>: kênh <code>σ</code> nắm giữ <code>6</code> electron (<code>(σ<sub>2s</sub>)²(σ*<sub>2s</sub>)²(σ<sub>2p<sub>z</sub></sub>)²</code>), còn hai kênh <code>π<sub>x</sub>, π<sub>y</sub></code> chia nhau <code>7</code> electron còn lại.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Quy bài toán đếm gộp 13 electron về 3 bài toán con độc lập trên 3 mặt phẳng đối xứng: <code>6e (kênh σ) + 4e (kênh π<sub>x</sub>) + 3e (kênh π<sub>y</sub>)</code>.</p>' +
        '<p><b>Bước 2 (Tính bậc liên kết riêng phần trên từng kênh đối xứng và nhận diện liên kết 2c–3e):</b> Theo nguyên lý triệt tiêu cặp vỏ kín (mọi cặp liên kết + phản liên kết cùng lấp đầy <code>2 + 2 = 4e</code> luôn cho bậc liên kết bằng <code>0</code>):</p>' +
        '<ul>' +
        '<li><b>Trên kênh <code>σ</code> (<code>6e</code>):</b> Cặp dưới <code>(σ<sub>2s</sub>)²(σ*<sub>2s</sub>)²</code> bão hòa tự khử bằng <code>0</code>; cặp trên có <code>(σ<sub>2p<sub>z</sub></sub>)²</code> liên kết và <code>(σ*<sub>2p<sub>z</sub></sub>)⁰</code> trống rỗng ⟹ tạo đúng một liên kết đơn khung <code>BO(σ) = (2 − 0) ÷ 2 = 1.0</code>.</li>' +
        '<li><b>Trên kênh <code>π<sub>x</sub></code> (<code>4e</code>):</b> Cả mức liên kết <code>(π<sub>2p<sub>x</sub></sub>)²</code> lẫn phản liên kết <code>(π*<sub>2p<sub>x</sub></sub>)²</code> đều bão hòa <code>2e</code> ⟹ tự triệt tiêu hoàn toàn <code>BO(π<sub>x</sub>) = (2 − 2) ÷ 2 = 0.0</code> (rút về thành 2 cặp electron tự do định xứ trên 2 nguyên tử O!).</li>' +
        '<li><b>Trên kênh <code>π<sub>y</sub></code> (<code>3e</code>):</b> Mức <code>(π<sub>2p<sub>y</sub></sub>)²</code> đầy nhưng <code>(π*<sub>2p<sub>y</sub></sub>)¹</code> chỉ mới có 1 electron độc thân ⟹ tạo nên một <b>liên kết π hai-tâm ba-electron (<code>2c–3e</code>)</b> có bậc bán nguyên <code>BO(π<sub>y</sub>) = (2 − 1) ÷ 2 = 0.5</code>!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 2:</b> Bóc tách rõ cấu trúc điện tử của <code>O₂⁻</code> gồm: <code>1</code> liên kết đơn <code>σ</code> + <code>0</code> liên kết <code>π<sub>x</sub></code> + <code>1</code> nửa-liên-kết <code>π<sub>y</sub> (3e)</code>.</p>' +
        '<p><b>Bước 3 (Cộng ba thành phần trực giao để thu tổng bậc liên kết BO):</b> Tổng hợp đóng góp từ cả ba kênh đối xứng:</p>' +
        '<div class="math-block">BO(O₂⁻) = BO(σ) + BO(π<sub>x</sub>) + BO(π<sub>y</sub>) = 1.0 + 0.0 + 0.5 = 1.5</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Bậc liên kết của anion superoxit <code>O₂⁻</code> bằng chính xác <code>1.5</code>.</p>' +
        '<p><b>Bước 4 (Kiểm chứng qua Nguyên lý Đẳng điện tử Hóa trị với cation F₂⁺ và gốc tự do OF•):</b></p>' +
        '<ul>' +
        '<li><b>Đối chiếu họ đẳng điện tử 13e hóa trị:</b> Anion <code>O₂⁻</code> (<code>6 + 6 + 1 = 13e</code>) đẳng điện tử hóa trị hoàn toàn với cation điflo <code>F₂⁺</code> (<code>7 + 7 − 1 = 13e</code>) và gốc tự do <code>OF•</code> (<code>6 + 7 = 13e</code>). Thực nghiệm quang phổ quang electron xác nhận khi ion hóa <code>F₂</code> (<code>BO = 1.0, d = 141 pm</code>) thành <code>F₂⁺</code>, bậc liên kết tăng lên đúng <code>1.5</code> và độ dài liên kết co ngắn xuống <code>132 pm</code> — trùng khít với độ dài liên kết <code>134 pm</code> của <code>O₂⁻</code>!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Khẳng định đáp số <code>1.5</code> với bức tranh vật lý lượng tử rõ nét đến từng orbital thành phần.</p>'
    },

    405: {
      tab: 'Cách 3: Đồ thị có hướng & Đường Hamilton',
      title: 'Thuật toán Tin sinh học dựng đồ thị có hướng thứ tự peptit G(V, E) và tìm đường đi Hamilton duy nhất',
      bodyHtml:
        '<p><b>Bước 1 (Mô hình hóa bài toán giải trình tự peptit thành Đồ thị có hướng không chu trình DAG):</b></p>' +
        '<ul>' +
        '<li>Trong Hóa sinh hiện đại và Tin sinh học phân tử (thuật toán lắp ráp trình tự <i>De Bruijn / Overlap Graph</i> dùng trong đề thi IChO), một hexapeptit mạch hở chứa <code>6</code> gốc amino axit phân biệt tương ứng với một đồ thị có hướng gồm tập <code>6</code> đỉnh <code>V = {1:Gly, 2:Ala, 3:Val, 4:Lys, 5:Glu, 6:Phe}</code>.</li>' +
        '<li>Mỗi liên kết peptit kế cận xác định chiều <code>H₂N–u–v–COOH</code> được biểu diễn bởi một cung có hướng trực tiếp <code>u ⟶ v</code>. Vì mạch không phân nhánh và không đóng vòng, trình tự của <code>X</code> chính là <b>đường đi Hamilton duy nhất</b> xuất phát từ đỉnh nguồn (bậc vào <code>deg⁻ = 0</code>) đi qua đủ <code>6</code> đỉnh tới đỉnh đích (bậc ra <code>deg⁺ = 0</code>).</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Chuyển 4 thí nghiệm hóa sinh thành bài toán xác lập đúng <code>5</code> cung có hướng nối liền <code>6</code> đỉnh của tập <code>V</code>.</p>' +
        '<p><b>Bước 2 (Trích xuất 5 cung có hướng trực tiếp từ ràng buộc bậc vào/ra của từng thí nghiệm):</b></p>' +
        '<ul>' +
        '<li><b>Đỉnh nguồn từ Edman (TN 1):</b> <code>Val(3)</code> là gốc đầu N duy nhất nên không có bất kỳ cung nào đi vào nó: <code>deg⁻(3) = 0</code>.</li>' +
        '<li><b>Cung số 1 từ Chymotrypsin (TN 3):</b> Mảnh đipeptit <code>C₁</code> (gồm đúng 2 đỉnh nối nhau) chứa đỉnh nguồn <code>Val(3)</code> nên <code>Val(3)</code> phải đứng đầu <code>C₁</code>; mặt khác vết cắt nằm ngay sau gốc thơm duy nhất <code>Phe(6)</code> nên <code>Phe(6)</code> kết thúc <code>C₁</code> ⟹ xác lập cung trực tiếp <code>3(Val) ⟶ 6(Phe)</code>.</li>' +
        '<li><b>Cung số 2 từ Trypsin (TN 2):</b> Vết cắt ngay sau <code>Lys(4)</code> chia đồ thị thành hai đoạn 3 đỉnh <code>T₁</code> và <code>T₂</code>. Đoạn chứa đỉnh nguồn <code>3 ⟶ 6</code> là <code>T₁</code> (3 đỉnh) và phải kết thúc tại điểm cắt <code>Lys(4)</code> ⟹ đỉnh thứ ba của <code>T₁</code> bắt buộc nối từ <code>6</code> sang <code>4</code>: xác lập cung <code>6(Phe) ⟶ 4(Lys)</code>!</li>' +
        '<li><b>Hai cung số 4, 5 và cung cầu nối số 3 từ thủy phân T₂ (TN 4):</b> Hai đipeptit <code>Ala–Glu</code> và <code>Glu–Gly</code> cho thẳng hai cung <code>2(Ala) ⟶ 5(Glu)</code> và <code>5(Glu) ⟶ 1(Gly)</code> trên tập 3 đỉnh còn lại <code>T₂ = {1, 2, 5}</code>. Trong đồ thị con <code>T₂</code>, chỉ có đỉnh <code>2(Ala)</code> chưa có cung đi vào, nên đuôi của <code>T₁</code> là <code>4(Lys)</code> bắt buộc nối trực tiếp vào đầu của <code>T₂</code> là <code>2(Ala)</code>: xác lập cung cầu nối <code>4(Lys) ⟶ 2(Ala)</code>!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 2:</b> Thu đủ 5 cung nối tiếp khép kín bậc đồ thị: <code>{3 ⟶ 6 ; 6 ⟶ 4 ; 4 ⟶ 2 ; 2 ⟶ 5 ; 5 ⟶ 1}</code>.</p>' +
        '<p><b>Bước 3 (Xuất đường đi Hamilton duy nhất từ nguồn đến đích thành mã 6 chữ số):</b> Duyệt đồ thị từ đỉnh nguồn duy nhất <code>deg⁻(3) = 0</code> theo mũi tên tới đỉnh thu duy nhất <code>deg⁺(1) = 0</code>:</p>' +
        '<div class="math-block">3 (Val) ⟶ 6 (Phe) ⟶ 4 (Lys) ⟶ 2 (Ala) ⟶ 5 (Glu) ⟶ 1 (Gly) &nbsp;&nbsp;⟹&nbsp;&nbsp; Mã trình tự: 364251</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Đường đi Hamilton duy nhất cho trình tự <code>Val–Phe–Lys–Ala–Glu–Gly</code> ứng với mã số <code>364251</code>.</p>' +
        '<p><b>Bước 4 (Kiểm định điều kiện tồn tại &amp; tính duy nhất của đường đi Hamilton):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm tra bậc đỉnh:</b> Đỉnh <code>3</code> có <code>(deg⁻, deg⁺) = (0, 1)</code>; các đỉnh nội mạch <code>6, 4, 2, 5</code> đều có <code>(deg⁻, deg⁺) = (1, 1)</code>; đỉnh cuối <code>1</code> có <code>(deg⁻, deg⁺) = (1, 0)</code> và đồ thị liên thông không chứa chu trình — điều kiện cần và đủ toán học khẳng định nghiệm <code>364251</code> là duy nhất tuyệt đối!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Khẳng định mã trình tự <code>364251</code> bằng phương pháp đồ thị có hướng chuẩn Tin sinh học.</p>'
    },

    406: {
      tab: 'Cách 3: Tổng cặp Acylium & Hằng số m/z 58',
      title: 'Khóa thẳng DBE từ tỉ lệ H:C = 2:1, Định lý tổng cặp mảnh Acylium (M + 28) và hằng số đồng đẳng McLafferty',
      bodyHtml:
        '<p><b>Bước 1 (Khóa tức thì DBE = 1 trực tiếp từ tỉ số mol H : C mà chưa cần dùng khối lượng phân tử):</b></p>' +
        '<ul>' +
        '<li>Lập tỉ số nguyên tử trực tiếp giữa Hiđro và Cacbon từ dữ kiện phân tích nguyên tố mà không cần tính qua <code>%O</code>:</li>' +
        '</ul>' +
        '<div class="math-block">n(C) : n(H) = ' + H.frac('69.77', '12.0') + ' : ' + H.frac('11.63', '1.0') + ' = 5.8142 : 11.630 = 1 : 2.000</div>' +
        '<ul>' +
        '<li>Vì số nguyên tử hiđro luôn gấp đôi số nguyên tử cacbon, mọi hợp chất <code>C, H, O</code> thỏa mãn tỉ lệ này đều có công thức dạng <code>C<sub>n</sub>H<sub>2n</sub>O<sub>z</sub></code>. Áp dụng công thức độ bất bão hòa tổng quát, chỉ số <code>n</code> và <code>z</code> tự triệt tiêu hoàn toàn: <code>DBE = (2n + 2 − 2n) ÷ 2 = 1</code>!</li>' +
        '<li>Kết hợp hợp chất đơn chức (<code>z = 1</code>) và <code>M = 14n + 16 = 86 ⟹ 14n = 70 ⟹ n = 5</code> (<code>C₅H₁₀O</code>), dải IR <code>1718 cm⁻¹</code> không có vạch anđehit xác lập ngay <code>X</code> là xeton no mạch thẳng <code>R₁–CO–R₂</code>.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Tỉ lệ vàng <code>H : C = 2 : 1</code> cho ngay <code>DBE = 1</code> và khung xeton mạch thẳng <code>C₅H₁₀O</code>.</p>' +
        '<p><b>Bước 2 (Áp dụng Định lý Tổng Khối Lượng Hai Ion Acylium Bổ Sung tìm cấu trúc xeton):</b> Trong mọi xeton bất kỳ <code>R₁–CO–R₂</code> có khối lượng phân tử <code>M = M(R₁) + M(R₂) + 28</code>, hai hướng cắt liên kết <code>α</code> hai bên nhóm cacbonyl sinh ra cặp cation acylium bổ sung <code>A₁ = [R₁–C≡O]⁺</code> và <code>A₂ = [R₂–C≡O]⁺</code>. Cộng số khối của hai cation acylium này ta có bất biến tuyệt đẹp (vì nhóm <code>CO = 28</code> được tính hai lần):</p>' +
        '<div class="math-block">m(A₁) + m(A₂) = [M(R₁) + 28] + [M(R₂) + 28] = M + 28 = 86 + 28 = 114</div>' +
        '<p>Vì vạch cơ sở <code>100%</code> nằm tại <code>m(A₁) = 43</code> (<code>[CH₃CO]⁺</code>, tức <code>R₁ = CH₃–</code>), mảnh acylium đối ngẫu bắt buộc có khối lượng <code>m(A₂) = 114 − 43 = 71</code> (<code>[C₃H₇CO]⁺</code>, với mạch không phân nhánh nên <code>R₂ = CH₃CH₂CH₂–</code>). Ráp hai gốc quanh nhóm <code>–CO–</code> thu được duy nhất <code>CH₃–CO–CH₂CH₂CH₃</code> (<i>pentan-2-on</i> ⟹ <code>k = 2</code>)!</p>' +
        '<p>✅ <b>Chốt Bước 2:</b> Định lý tổng acylium <code>43 + 71 = 86 + 28</code> chỉ định tức khắc <i>pentan-2-on</i> (<code>k = 2</code>).</p>' +
        '<p><b>Bước 3 (Áp dụng Bất biến Đồng đẳng McLafferty của dãy Metyl Xeton và tính tổng S):</b> Theo quy luật phổ khối đồng đẳng, <b>mọi</b> <i>alkan-2-on</i> mạch thẳng từ <code>C₅</code> trở lên (<code>CH₃–CO–CH₂–CH₂–R\'</code>, với <code>R\' = H, CH₃, C₂H₅...</code>) khi chuyển vị McLafferty đều chuyển <code>γ-H</code> sang oxy rồi cắt liên kết <code>C3–C4</code> tách bỏ anken <code>CH₂=CH–R\'</code>, để lại cùng một mảnh ion enol axeton duy nhất <code>[CH₂=C(OH)CH₃]⁺•</code> có <code>m/z</code> bất biến:</p>' +
        '<div class="math-block">m<sub>Mc</sub> = M([C₃H₆O]⁺•) = 3 × 12 + 6 × 1 + 16 = 58 &nbsp;&nbsp;⟹&nbsp;&nbsp; S = DBE + m<sub>Mc</sub> + k = 1 + 58 + 2 = 61</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Tổng ba thông số cấu trúc – phổ học bằng chính xác <code>S = 61</code>.</p>' +
        '<p><b>Bước 4 (Bảng hằng số McLafferty bỏ túi giúp đọc phổ MS trong 3 giây ở kỳ thi IChO):</b></p>' +
        '<ul>' +
        '<li><b>Bộ tứ con số chẵn vàng của McLafferty mạch thẳng không nhánh ở Cα:</b> Anđehit mạch thẳng cho vạch chuẩn <code>m/z = 44</code> (<code>[CH₂=CHOH]⁺•</code>); Metyl xeton cho vạch chuẩn <code>m/z = 58</code> (<code>[CH₂=C(OH)CH₃]⁺•</code>); Axit cacboxylic cho <code>m/z = 60</code> (<code>[CH₂=C(OH)₂]⁺•</code>); và Metyl este cho <code>m/z = 74</code> (<code>[CH₂=C(OH)OCH₃]⁺•</code>). Nhớ bộ <code>44 – 58 – 60 – 74</code> giúp nhận diện nhóm chức và vị trí nhánh ở <code>C2</code> ngay từ cái nhìn đầu tiên!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Hội tụ tuyệt đối tại <code>S = 61</code> qua định lý cặp mảnh bổ sung và bất biến đồng đẳng phổ khối.</p>'
    },

    407: {
      tab: 'Cách 3: Đối xứng Hyperbolic de = tanh',
      title: 'Quy chiếu mức năng lượng trung tâm Ḡ‡ và tính qua độ dư chọn lọc đia de = tanh[ΔΔG‡ ÷ (2RT)]',
      bodyHtml:
        '<p><b>Bước 1 (Chọn mốc quy chiếu đối xứng tại trung điểm năng lượng của hai trạng thái chuyển tiếp):</b></p>' +
        '<ul>' +
        '<li>Trong Cơ học Thống kê Hóa học và Lý thuyết Xúc tác Bất đối xứng hiện đại, thay vì chọn một nhánh làm gốc lệch, ta đặt gốc năng lượng tại <b>mức trung bình cộng</b> của hai đỉnh rào hoạt hóa: <code>Ḡ<sup>‡</sup> = ½[ΔG<sup>‡</sup>(exo) + ΔG<sup>‡</sup>(endo)]</code>.</li>' +
        '<li>Khi đó với <code>ΔΔG<sup>‡</sup> = 5480 J/mol</code> và <code>R · T = 8.314 × 300 = 2494.2 J/mol</code>, hai trạng thái chuyển tiếp tách đối xứng hoàn hảo về hai phía quanh <code>Ḡ<sup>‡</sup></code> một nửa-khe năng lượng <code>ε = ΔΔG<sup>‡</sup> ÷ 2 = 2740 J/mol</code>: nhánh <i>endo</i> hạ xuống <code>Ḡ<sup>‡</sup> − ε</code>, còn nhánh <i>exo</i> nâng lên <code>Ḡ<sup>‡</sup> + ε</code>.</li>' +
        '<li>Tham số nửa-khe không thứ nguyên là: <code>x = ε ÷ (R · T) = 2740 ÷ 2494.2 = 1.0985487</code>.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Đối xứng hóa hai rào hoạt hóa về cặp mức <code>±ε = ±2740 J/mol</code> ứng với tham số nhiệt <code>x = 1.0985487</code>.</p>' +
        '<p><b>Bước 2 (Thiết lập công thức Hyperbolic cho Độ dư Chọn lọc Lập thể đia de):</b> Trọng số thống kê Boltzmann đối xứng của nhánh <i>endo</i> tỉ lệ với <code>e<sup>+x</sup></code> và của nhánh <i>exo</i> tỉ lệ với <code>e<sup>−x</sup></code>. Định nghĩa <b>độ dư đia</b> (<i>diastereomeric excess</i>, <code>de</code>) là hiệu phân số mol giữa đồng phân chính và đồng phân phụ, ta thu được hàm tang hyperbolic chuẩn mực:</p>' +
        '<div class="math-block">de = ' + H.frac('%endo − %exo', '100%') + ' = ' + H.frac('e<sup>+x</sup> − e<sup>−x</sup>', 'e<sup>+x</sup> + e<sup>−x</sup>') + ' = tanh(x) = tanh(' + H.frac('ΔΔG<sup>‡</sup>', '2 · R · T') + ')</div>' +
        '<p>Sau khi có <code>de</code>, kết hợp với tổng <code>%endo + %exo = 100%</code> cho phép tách thẳng phần trăm từng đồng phân bằng trung bình cộng:</p>' +
        '<div class="math-block">%endo = ' + H.frac('1 + de', '2') + ' × 100% &nbsp;&nbsp;;&nbsp;&nbsp; %exo = ' + H.frac('1 − de', '2') + ' × 100%</div>' +
        '<p>✅ <b>Chốt Bước 2:</b> Thiết lập cầu nối thống kê đối xứng <code>de = tanh[ΔΔG<sup>‡</sup> ÷ (2RT)]</code> và <code>%endo = 50% × (1 + de)</code>.</p>' +
        '<p><b>Bước 3 (Tính giá trị hàm hyperbolic tại x = 1.0985487 và suy ra %endo):</b> Tính hai thừa số mũ đối nghịch nhau (<code>e<sup>−x</sup> = 1 ÷ e<sup>+x</sup></code>):</p>' +
        '<div class="math-block">e<sup>+1.0985487</sup> = 2.999809 &nbsp;;&nbsp; e<sup>−1.0985487</sup> = 0.333355 &nbsp;⟹&nbsp; de = ' + H.frac('2.999809 − 0.333355', '2.999809 + 0.333355') + ' = ' + H.frac('2.666454', '3.333164') + ' = 0.799977</div>' +
        '<p>Độ dư lập thể động học đạt <code>de ≈ 80.0%</code>; thay vào công thức khôi phục phần trăm đồng phân <i>endo</i>:</p>' +
        '<div class="math-block">%endo = ' + H.frac('1 + 0.799977', '2') + ' × 100% = 89.9989% ≈ 90.0%</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Sản phẩm <i>endo</i> chiếm chính xác <code>90.0%</code> tổng số mol hỗn hợp sản phẩm ở <code>300 K</code>.</p>' +
        '<p><b>Bước 4 (Ý nghĩa thống nhất với bài toán Độ dư Đối quang ee trong Xúc tác Bất đối xứng IChO):</b></p>' +
        '<ul>' +
        '<li><b>Công thức vạn năng cho Hóa lập thể động học:</b> Phương trình <code>ee (hoặc de) = tanh[ΔΔG<sup>‡</sup> ÷ (2RT)]</code> giải thích ngay tính bão hòa phi tuyến của chọn lọc lập thể (khi <code>x → 0</code> thì <code>de ≈ x</code> tăng tuyến tính; khi <code>x &gt; 2</code> thì <code>tanh x → 1</code> tiến tiệm cận tới <code>100%</code>) và cho phép tính ngược <code>ΔΔG<sup>‡</sup> = 2RT · artanh(ee)</code> chỉ trong một phím bấm máy tính khoa học!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Ba phương pháp (Eyring tỉ số, Logistic thập phân và Hyperbolic <code>tanh</code>) hội tụ tuyệt đối tại <code>90.0%</code>.</p>'
    },

    408: {
      tab: 'Cách 3: Đương lượng khối 1-Proton E_H',
      title: 'Phương pháp Khối lượng Đương lượng Cộng hưởng Từ trên 1 mol Proton (E_H = M ÷ N) không qua số mol phân tử',
      bodyHtml:
        '<p><b>Bước 1 (Định nghĩa Khối lượng Đương lượng Cộng hưởng Từ E_H ứng với 1 mmol hạt nhân ¹H):</b></p>' +
        '<ul>' +
        '<li>Cuộn dây thu tín hiệu cảm ứng từ tự do (<i>FID receiver coil</i>) trong máy phổ <code>¹H-NMR</code> thực chất là một "cỗ máy đếm hạt nhân proton" thuần túy: nó ghi nhận diện tích tích phân tỉ lệ trực tiếp với số lượng proton thuộc vạch đó mà không cần biết mỗi phân tử mang bao nhiêu nhóm thế.</li>' +
        '<li>Vì vậy, ta định nghĩa <b>khối lượng đương lượng cộng hưởng proton</b> <code>E<sub>H</sub> = M ÷ N</code> (đơn vị: <code>mg/mmol-¹H</code>) là số miligam hợp chất tương ứng với đúng <code>1.00 mmol</code> proton cộng hưởng tại vạch phổ đang xét:</li>' +
        '<li>Với chuẩn nội đimetyl sunfon <code>(CH₃)₂SO₂</code> (<code>M<sub>std</sub> = 94.0</code>, vạch <code>3.00 ppm</code> có <code>N<sub>std</sub> = 6</code>): <code>E<sub>H</sub>(std) = 94.0 ÷ 6 = 47.0 ÷ 3 mg/mmol-¹H</code>.</li>' +
        '<li>Với este metyl pivalat <code>(CH₃)₃CCOOCH₃</code> (<code>M<sub>X</sub> = 116.0</code>, vạch <code>1.20 ppm</code> có <code>N<sub>X</sub> = 9</code>): <code>E<sub>H</sub>(X) = 116.0 ÷ 9 mg/mmol-¹H</code>.</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 1:</b> Quy hai hợp chất về hai hằng số đương lượng khối trên từng proton: <code>E<sub>H</sub>(std) = 47.0/3</code> và <code>E<sub>H</sub>(X) = 116.0/9</code>.</p>' +
        '<p><b>Bước 2 (Thiết lập tỉ lệ thức khối lượng trực tiếp theo diện tích tích phân và E_H):</b> Vì khối lượng mỗi chất bằng số milimol proton tại đỉnh đó nhân với đương lượng khối <code>E<sub>H</sub></code> (<code>m = n<sub>H</sub> × E<sub>H</sub></code>), còn tỉ số milimol proton <code>n<sub>H</sub>(X) ÷ n<sub>H</sub>(std)</code> chính là tỉ số diện tích tích phân trực tiếp <code>I<sub>X</sub> ÷ I<sub>std</sub></code>, ta có định luật tương đương trọng lượng qNMR:</p>' +
        '<div class="math-block">' + H.frac('m', 'm<sub>std</sub>') + ' = ' + H.frac('n<sub>H</sub>(X) × E<sub>H</sub>(X)', 'n<sub>H</sub>(std) × E<sub>H</sub>(std)') + ' = ' + H.frac('I<sub>X</sub>', 'I<sub>std</sub>') + ' × ' + H.frac('E<sub>H</sub>(X)', 'E<sub>H</sub>(std)') + '</div>' +
        '<p>Ưu điểm tuyệt đối của biểu thức này là mọi chỉ số <code>M</code> và <code>N</code> của từng chất đi liền một cặp <code>(M ÷ N)</code> của riêng chất đó, triệt tiêu hoàn toàn lỗi nhân chéo nhầm <code>N<sub>X</sub></code> với <code>N<sub>std</sub></code>!</p>' +
        '<p>✅ <b>Chốt Bước 2:</b> Thiết lập công thức tỉ lượng trực tiếp <code>m = m<sub>std</sub> × (I<sub>X</sub> ÷ I<sub>std</sub>) × [E<sub>H</sub>(X) ÷ E<sub>H</sub>(std)]</code>.</p>' +
        '<p><b>Bước 3 (Thay phân số tối giản để khử đồng thời thừa số 47.0 và thừa số 9):</b> Viết tỉ số tích phân <code>2.25 ÷ 1.00 = 9 ÷ 4</code> rồi thay các phân số chính xác vào công thức Bước 2:</p>' +
        '<div class="math-block">m = 47.0 mg × ' + H.frac('9', '4') + ' × ' + H.frac('116.0 ÷ 9', '47.0 ÷ 3') + ' = 47.0 × ' + H.frac('9', '4') + ' × ' + H.frac('116.0', '9') + ' × ' + H.frac('3', '47.0') + ' mg</div>' +
        '<p>Giản ước trực tiếp <code>47.0</code> với <code>47.0</code> và <code>9</code> với <code>9</code>, phép tính rút gọn về số nguyên siêu đẹp:</p>' +
        '<div class="math-block">m = ' + H.frac('116.0', '4') + ' × 3 = 29.0 × 3 = 87.0 mg = 87 mg</div>' +
        '<p>✅ <b>Chốt Bước 3:</b> Khối lượng metyl pivalat trong mẫu hỗn hợp bằng chính xác <code>87 mg</code>.</p>' +
        '<p><b>Bước 4 (Kiểm chứng chéo tổng milimol proton &amp; Ứng dụng sổ tay chuẩn nội phòng thí nghiệm):</b></p>' +
        '<ul>' +
        '<li><b>Kiểm tra ngược qua E_H:</b> Số milimol proton chuẩn nội là <code>47.0 ÷ (47.0/3) = 3.00 mmol-¹H</code>; số milimol proton đỉnh <code>1.20 ppm</code> là <code>87.0 ÷ (116.0/9) = 6.75 mmol-¹H</code>; tỉ số <code>6.75 ÷ 3.00 = 2.25 : 1.00</code> (khớp 100%).</li>' +
        '<li><b>Thực hành chuẩn Dược điển:</b> Trong các phòng kiểm nghiệm qNMR chuyên nghiệp, trên nhãn lọ chuẩn nội luôn ghi sẵn hằng số <code>E<sub>H</sub>(std)</code> (ví dụ đimetyl sunfon <code>15.667 mg/mmol-¹H</code>, axit maleic vạch vinyl <code>58.04 mg/mmol-¹H</code>) để kiểm nghiệm viên tính thẳng hàm lượng dược chất chỉ bằng một phép nhân!</li>' +
        '</ul>' +
        '<p>✅ <b>Chốt Bước 4:</b> Cả ba phương pháp định lượng qNMR đều hội tụ chính xác tại đáp số <code>87 mg</code>.</p>'
    }
  };

  /* Bảng 19 cấu hình answerTolerance chuẩn xác bổ sung cho 168 bài cốt lõi */
  const TOLERANCE_PATCHES = {
    '101-2': { value: 27, relTol: 0, absTol: 0 },
    '105-2': { value: 12, relTol: 0, absTol: 0 },
    '105-4': { value: 14, relTol: 0, absTol: 0 },
    '201-1': { value: 16, relTol: 0, absTol: 0 },
    '201-2': { value: 7, relTol: 0, absTol: 0 },
    '201-4': { value: 72, relTol: 0, absTol: 0 },
    '205-3': { value: 6, relTol: 0, absTol: 0 },
    '206-1': { value: 106, relTol: 0.002, absTol: 0.1 },
    '206-2': { value: 7, relTol: 0, absTol: 0 },
    '206-3': { value: 98, relTol: 0.002, absTol: 0.1 },
    '206-4': { value: 12, relTol: 0, absTol: 0 },
    '301-2': { value: 321, relTol: 0, absTol: 0 },
    '305-1': { value: 8, relTol: 0, absTol: 0 },
    '305-3': { value: 4, relTol: 0, absTol: 0 },
    '401-4': { value: 38880, relTol: 0.002, absTol: 10 },
    '405-1': { value: 364251, relTol: 0, absTol: 0 },
    '406-1': { value: 61, relTol: 0, absTol: 0 },
    '406-2': { value: 341, relTol: 0, absTol: 0 },
    '406-3': { value: 5, relTol: 0, absTol: 0 }
  };

  /* Bổ sung biến thể dấu trừ Unicode ('−') và dạng thập phân chấm/phẩy cho các đại lượng vật lí */
  const ACCEPTED_VARIANTS_PATCH = {
    '206-1': ['106.0', '106,0'],
    '206-3': ['98.0', '98,0'],
    '304-2': ['−110.5', '−110,5'],
    '308-4': ['−392', '-392.0', '−392.0', '-392,0', '−392,0'],
    '401-4': ['38880.0', '38880,0']
  };

  function appendUniqueAccepted(arr, extraList) {
    if (!Array.isArray(arr) || !Array.isArray(extraList)) return;
    for (let i = 0; i < extraList.length; i++) {
      const candidate = extraList[i];
      if (arr.indexOf(candidate) === -1) {
        arr.push(candidate);
      }
    }
  }

  function isSimpleDecimalToken(str) {
    const dotIdx = str.indexOf('.');
    if (dotIdx < 1 || dotIdx === str.length - 1) return false;
    if (!(str.indexOf('.', dotIdx + 1) === -1)) return false;
    if (!(str.indexOf('/') === -1 && str.indexOf(' ') === -1)) return false;
    return true;
  }

  function ensureCommaAndMinusTwins(subObj) {
    if (!subObj || !Array.isArray(subObj.acceptedAnswers)) return;
    const snapshot = subObj.acceptedAnswers.slice();
    const extras = [];
    for (let i = 0; i < snapshot.length; i++) {
      const s = String(snapshot[i]);
      if (isSimpleDecimalToken(s)) {
        extras.push(s.replace('.', ','));
      }
      if (s.indexOf('-') === 0) {
        const uMinus = '−' + s.slice(1);
        extras.push(uMinus);
        if (isSimpleDecimalToken(uMinus)) {
          extras.push(uMinus.replace('.', ','));
        }
      }
    }
    appendUniqueAccepted(subObj.acceptedAnswers, extras);
  }

  const levelBuckets = [
    window.COMPILED_LEVEL_1,
    window.COMPILED_LEVEL_2,
    window.COMPILED_LEVEL_3,
    window.COMPILED_LEVEL_4
  ];

  for (let b = 0; b < levelBuckets.length; b++) {
    const arr = levelBuckets[b];
    if (!Array.isArray(arr)) continue;

    for (let i = 0; i < arr.length; i++) {
      const p = arr[i];
      if (!p || !(typeof p === 'object')) continue;

      /* 1. Gắn Cách giải thứ 3 cho 22 chuyên đề Exam-1 mới có 2 cách */
      const way3 = WAY3_SOLUTIONS[p.id];
      if (way3 && Array.isArray(p.solutions) && p.solutions.length < 3) {
        p.solutions.push({
          tab: way3.tab,
          title: way3.title,
          bodyHtml: way3.bodyHtml
        });
      }

      /* 2. Bổ sung answerTolerance & biến thể dấu trừ Unicode / dấu phẩy thập phân */
      const slots = [
        [String(p.id) + '-1', p],
        [String(p.id) + '-2', p.exam2],
        [String(p.id) + '-3', p.exam3],
        [String(p.id) + '-4', p.exam4]
      ];

      for (let s = 0; s < slots.length; s++) {
        const code = slots[s][0];
        const sub = slots[s][1];
        if (!sub || !(typeof sub === 'object')) continue;

        if (!sub.answerTolerance && TOLERANCE_PATCHES[code]) {
          sub.answerTolerance = {
            value: TOLERANCE_PATCHES[code].value,
            relTol: TOLERANCE_PATCHES[code].relTol,
            absTol: TOLERANCE_PATCHES[code].absTol
          };
        }

        if (ACCEPTED_VARIANTS_PATCH[code]) {
          if (!Array.isArray(sub.acceptedAnswers)) sub.acceptedAnswers = [];
          appendUniqueAccepted(sub.acceptedAnswers, ACCEPTED_VARIANTS_PATCH[code]);
        }

        ensureCommaAndMinusTwins(sub);
      }
    }
  }
})();
