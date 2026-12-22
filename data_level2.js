/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO — CẤP ĐỘ 2 (LỚP 8–9: VÀO 10 CHUYÊN HÓA & IJSO)
   6 Chuyên Đề Trọng Tâm (201..206) × 4 Bài Phân Bậc = 24 Bài Toán Chuyên Sâu
   ========================================================================== */

(function () {
  const H = window.SCIENCE_HELPERS || {
    frac: (n, d) => `<span class="m-frac"><span class="num">${n}</span><span class="den">${d}</span></span>`,
    rxn: (cond) => `<span class="chem-arrow">${cond ? `<span class="cond">${cond}</span>` : ''}<span class="arr">⟶</span></span>`,
    eqRxn: (cond) => `<span class="chem-arrow">${cond ? `<span class="cond">${cond}</span>` : ''}<span class="arr">⇌</span></span>`,
    nuclide: (a, z, sym) => `<span class="m-nuclide"><span class="az"><span>${a}</span><span>${z}</span></span><span>${sym}</span></span>`
  };

  window.COMPILED_LEVEL_2 = [
    /* ======================================================================
       CHUYÊN ĐỀ 201: CẤU HÌNH ELECTRON & BIỆN LUẬN VỊ TRÍ BẢNG TUẦN HOÀN
       ====================================================================== */
    {
      id: 201,
      grade: 2,
      domain: 'atom',
      curriculumRank: 1,
      traditions: ['vn', 'ru_eu'],
      topic: 'Dạng 1: Cấu Hình Electron & Biện Luận Vị Trí Bảng Tuần Hoàn',
      shortTitle: 'Cấu Hình Electron & Biện Luận Vị Trí Bảng Tuần Hoàn',
      title: 'Biện Luận Phi Kim Qua Oxit Cao Nhất & Hợp Chất Khí Với Hiđro',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa ĐHSP & Chuyên KHTN',
      stars: 3,
      vizId: 'chem_201_period',
      vizTitle: 'Trình Dựng Phân Lớp Orbital Electron & Ô Vị Trí Bảng Tuần Hoàn',
      vizGuideHtml: 'Kéo thanh trượt số hiệu nguyên tử Z để quan sát thứ tự lấp đầy các phân lớp s, p, d, cấu hình electron lớp ngoài cùng và công thức oxit – hiđrua tương ứng.',
      answerUnit: '',
      answerPlaceholder: 'Nhập số hiệu nguyên tử Z của nguyên tố R...',
      acceptedAnswers: ['16'],
      statementHtml: `
        <p>Nguyên tố phi kim <code>R</code> tạo được oxit cao nhất có công thức <code>RO₃</code>. Trong hợp chất khí với hiđro của <code>R</code>, tỉ lệ khối lượng giữa nguyên tố <code>R</code> và nguyên tố hiđro là <code>m(R) : m(H) = 16 : 1</code> (tức hiđro chiếm xấp xỉ <code>5.882%</code> về khối lượng). Cho nguyên tử khối của các nguyên tố: <code>H = 1, O = 16, S = 32, Se = 79</code>.</p>
        <p>Xác định số hiệu nguyên tử <code>Z</code> của nguyên tố <code>R</code> trong bảng tuần hoàn.</p>
      `,
      hints: [
        'Từ công thức oxit cao nhất <code>RO₃</code> (oxi hóa trị II), hãy xác định hóa trị cao nhất của <code>R</code> với oxi (cũng chính là số thứ tự nhóm A của phi kim <code>R</code>).',
        'Áp dụng quy tắc bù hóa trị tám của Mendeleev cho các phi kim nhóm IVA đến VIIA: <i>Hóa trị cao nhất với oxi + Hóa trị với hiđro = 8</i> để suy ra công thức hợp chất khí với hiđro.',
        'Dùng tỉ lệ khối lượng <code>m(R) : m(H) = 16 : 1</code> tìm nguyên tử khối <code>M(R)</code>, nhận diện nguyên tố và viết cấu hình electron suy ra <code>Z</code>.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Phi kim thuộc nhóm <code>x</code>A có <code>x</code> electron lớp ngoài cùng: khi tạo oxit cao nhất nó dùng tối đa cả <code>x</code> electron để đạt hóa trị <code>x</code>, còn khi tạo hợp chất khí với hiđro nó chỉ cần nhận/góp chung thêm <code>8 − x</code> electron để đạt bát tử (octet) bền vững!</p>
        <ol>
          <li><b>Bước mở khóa 1:</b> <code>RO₃</code> ⇒ Hóa trị cao nhất với oxi bằng <code>6</code> (nhóm <code>VIA</code>) ⇒ Hóa trị với hiđro bằng <code>8 − 6 = 2</code> ⇒ Công thức <code>RH₂</code> (hay <code>H₂R</code>).</li>
          <li><b>Bước mở khóa 2:</b> Từ <code>M(R) ÷ 2 = 16 ÷ 1 ⟹ M(R) = 32</code> (Lưu huỳnh <code>S</code>, chu kỳ 3, nhóm <code>VIA</code>) ⇒ <code>Z = 16</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Quy tắc bù hóa trị 8 ★',
          title: 'Suy luận công thức hợp chất khí từ nhóm VIA và viết cấu hình electron',
          bodyHtml: `
            <p><b>Bước 1 (Xác định nhóm và công thức hợp chất khí với hiđro):</b> Oxit cao nhất có dạng <code>RO₃</code> chứng tỏ <code>R</code> có hóa trị cao nhất với oxi là <code>6</code> (thuộc nhóm <code>VIA</code>). Theo quy tắc bát tử, hóa trị của <code>R</code> với hiđro là <code>8 − 6 = 2</code>, nên hợp chất khí với hiđro có công thức <code>H₂R</code>.</p>
            <p><b>Bước 2 (Tìm nguyên tử khối của R):</b> Trong <code>H₂R</code>, tỉ lệ khối lượng <code>m(R) : m(H) = 16 : 1</code>:</p>
            <div class="math-block">${H.frac('M(R)', '2 × 1')} = ${H.frac('16', '1')} ⟹ M(R) = 32 g/mol</div>
            <p>Đối chiếu nguyên tử khối suy ra <code>R</code> là Lưu huỳnh (<code>S</code>).</p>
            <p><b>Bước 3 (Viết cấu hình electron chốt số hiệu Z):</b> Lưu huỳnh thuộc chu kỳ 3 (có 3 lớp electron), nhóm <code>VIA</code> (có 6 electron lớp ngoài cùng <code>3s²3p⁴</code>):</p>
            <div class="math-block">1s² 2s² 2p⁶ 3s² 3p⁴ ⟹ Z = 2 + 2 + 6 + 2 + 4 = 16</div>
          `
        },
        {
          tab: 'Cách 2: Quét theo cột nhóm VIA',
          title: 'Kiểm chứng trực tiếp qua chuỗi cấu hình ns²np⁴ của nhóm Chalcogen',
          bodyHtml: `
            <p><b>Bước 1 (Liệt kê phi kim nhóm VIA tạo được RO₃):</b> Oxi (<code>Z = 8</code>) không tạo <code>OO₃</code>; các nguyên tố nhóm <code>VIA</code> tạo được <code>RO₃</code> từ chu kỳ 3 trở đi có cấu hình ngoài cùng <code>ns²np⁴</code> gồm: <code>S</code> (<code>Z = 16, M = 32</code>), <code>Se</code> (<code>Z = 34, M = 79</code>), <code>Te</code> (<code>Z = 52</code>).</p>
            <p><b>Bước 2 (Đối chiếu tỉ lệ khối lượng hiđrua H₂R):</b> Thử với <code>H₂S</code>: <code>m(S) : m(H) = 32 : 2 = 16 : 1</code> khớp chính xác giả thiết (trong khi <code>H₂Se</code> có <code>79 : 2 = 39.5 : 1</code>, loại). Vậy <code>Z = 16</code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Nguyên tố <code>R</code> là lưu huỳnh (<code>S</code>) có số hiệu nguyên tử <code>Z = 16</code>.',
      answerCalcHtml: '<code>RO₃ ⟹ H₂R ⟹ M(R) = 2 × 16 = 32 (S) ⟹ 1s²2s²2p⁶3s²3p⁴ ⟹ Z = 16</code>.',
      answerVerifyHtml: 'Trong <code>H₂S</code> (<code>M = 34</code>), <code>%H = (2 ÷ 34) × 100% ≈ 5.882%</code> và oxit cao nhất là <code>SO₃</code> (khớp 100%).',
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Nhiều bạn nhìn thấy <code>RO₃</code> có chỉ số <code>3</code> liền ngộ nhận hóa trị của <code>R</code> bằng <code>3</code> (thuộc nhóm <code>IIIA</code>)! Đừng quên oxi mang hóa trị <code>II</code> nên <code>RO₃</code> đã được rút gọn từ <code>R₂O₆</code> (hóa trị <code>VI</code>, nhóm <code>VIA</code>); còn nhóm <code>IIIA</code> phải có oxit dạng <code>R₂O₃</code>!</p>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Bốn cặp đối xứng "Oxit cao nhất ↔ Hợp chất khí với H" cần thuộc nằm lòng cho kỳ thi Chuyên Hóa: Nhóm <code>IVA</code> (<code>RO₂ ↔ RH₄</code>), Nhóm <code>VA</code> (<code>R₂O₅ ↔ RH₃</code>), Nhóm <code>VIA</code> (<code>RO₃ ↔ H₂R</code>), Nhóm <code>VIIA</code> (<code>R₂O₇ ↔ HR</code>).</p>`,

      exam2: {
        title: 'Hai Nguyên Tố Đứng Kế Tiếp Cùng Chu Kỳ & Tổng Electron Phân Lớp p',
        exam: 'Đề HSG Hóa 9 Cấp Tỉnh & Chuyên Hà Nội – Amsterdam',
        twistSummary: 'Tìm cặp Z kế tiếp nhau trong cùng chu kỳ rồi đếm chọn lọc tổng số electron thuộc các phân lớp p.',
        answerUnit: 'electron',
        answerPlaceholder: 'Nhập tổng số electron phân lớp p của nguyên tử B...',
        acceptedAnswers: ['7'],
        statementHtml: `
          <p>Hai nguyên tố <code>A</code> và <code>B</code> đứng kế tiếp nhau trong cùng một chu kỳ của bảng tuần hoàn (với <code>Z<sub>B</sub> &gt; Z<sub>A</sub></code>) và có tổng số đơn vị điện tích hạt nhân bằng <code>25</code>. Biết các electron ở trạng thái cơ bản được phân bố lần lượt vào các phân lớp theo chiều tăng mức năng lượng <code>1s, 2s, 2p, 3s, 3p...</code></p>
          <p>Tính tổng số electron thuộc các phân lớp <code>p</code> trong một nguyên tử <code>B</code> ở trạng thái cơ bản.</p>
        `,
        hints: [
          'Hai nguyên tố đứng kế tiếp nhau trong cùng một chu kỳ của bảng tuần hoàn thì số hiệu nguyên tử hơn kém nhau đúng <code>1</code> đơn vị: <code>Z<sub>B</sub> − Z<sub>A</sub> = 1</code>.',
          'Giải hệ <code>Z<sub>A</sub> + Z<sub>B</sub> = 25</code> và <code>Z<sub>B</sub> − Z<sub>A</sub> = 1</code> để tìm <code>Z<sub>A</sub></code> và <code>Z<sub>B</sub></code> (nhớ kiểm tra xem cả hai có thực sự nằm cùng một chu kỳ không!).',
          'Viết đầy đủ cấu hình electron theo phân lớp của <code>B</code> rồi cộng riêng số mũ của tất cả các phân lớp chữ <code>p</code> (gồm cả <code>2p</code> và <code>3p</code>)!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Dọc theo một hàng ngang (chu kỳ), mỗi bước dịch sang phải điện tích hạt nhân tăng thêm đúng <code>+1</code>. Sau khi tìm ra <code>Z<sub>B</sub> = 13</code>, cần phân biệt thật kỹ ba khái niệm: <i>tổng electron lớp ngoài cùng</i> (<code>3</code>), <i>electron ở phân lớp ngoài cùng <code>3p</code></i> (<code>1</code>), và <i>tổng electron trên tất cả các phân lớp <code>p</code></i> (<code>2p⁶ + 3p¹ = 7</code>)!</p>
          <ol>
            <li><b>Giải hệ điện tích hạt nhân:</b> <code>Z<sub>A</sub> = 12</code> (<code>Mg</code>) và <code>Z<sub>B</sub> = 13</code> (<code>Al</code>) — cả hai cùng thuộc chu kỳ 3.</li>
            <li><b>Cộng số electron phân lớp p:</b> Từ <code>1s² 2s² 2p⁶ 3s² 3p¹</code> thu được <code>6 + 1 = 7</code> electron <code>p</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tìm số hiệu nguyên tử của A và B):</b> Vì <code>A, B</code> đứng kế tiếp nhau trong cùng một chu kỳ và <code>Z<sub>B</sub> &gt; Z<sub>A</sub></code> nên:</p>
          <div class="math-block">Z<sub>A</sub> + Z<sub>B</sub> = 25 &nbsp;&nbsp;và&nbsp;&nbsp; Z<sub>B</sub> − Z<sub>A</sub> = 1 ⟹ Z<sub>A</sub> = 12 (Mg), &nbsp; Z<sub>B</sub> = 13 (Al)</div>
          <p>(Kiểm tra: <code>Z = 12</code> và <code>Z = 13</code> đều có 3 lớp electron nên đúng là cùng thuộc chu kỳ 3).</p>
          <p><b>Bước 2 (Viết cấu hình electron phân lớp của nguyên tử B ở trạng thái cơ bản):</b></p>
          <div class="math-block">B (Z = 13): &nbsp; 1s² 2s² 2p⁶ 3s² 3p¹</div>
          <p><b>Bước 3 (Cộng tổng số electron trên các phân lớp p):</b> Nguyên tử <code>B</code> có hai phân lớp <code>p</code> là <code>2p⁶</code> và <code>3p¹</code>, nên tổng số electron thuộc các phân lớp <code>p</code> là <code>6 + 1 = 7</code> electron.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Trừ phần bù các phân lớp s):</b> Với <code>Z<sub>B</sub> = 13</code> (chưa tới <code>3d</code> nên chỉ có các phân lớp <code>s</code> và <code>p</code>), ba phân lớp <code>1s², 2s², 3s²</code> đều đã bão hòa chiếm <code>2 + 2 + 2 = 6</code> electron <code>s</code>. Vậy tổng số electron <code>p</code> bằng <code>13 − 6 = 7</code> electron!</p>
        `,
        finalAnswerHtml: 'Nguyên tử <code>B</code> (<code>Al, Z = 13</code>) có tổng cộng <code>7</code> electron thuộc các phân lớp <code>p</code>.',
        answerCalcHtml: '<code>Z<sub>B</sub> = (25 + 1) ÷ 2 = 13 (1s²2s²2p⁶3s²3p¹) ⟹ e<sub>p</sub> = 6 + 1 = 7</code>.',
        answerVerifyHtml: 'Tổng số electron các phân lớp: <code>e<sub>s</sub> (2 + 2 + 2 = 6) + e<sub>p</sub> (6 + 1 = 7) = 13 = Z<sub>B</sub></code> (khớp 100%).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Quên cộng 6 electron ở phân lớp 2p⁶ bên trong (nhập nhầm 1)</div><p>Rất nhiều thí sinh chỉ nhìn phân lớp ngoài cùng <code>3p¹</code> rồi trả lời là <code>1</code>! Đề hỏi tổng số electron thuộc <b>các phân lớp p</b> trong nguyên tử nên bắt buộc phải tính cả <code>2p⁶</code> lẫn <code>3p¹</code> (<code>6 + 1 = 7</code>). Ngoài ra với các đề nâng cao khác, luôn kiểm tra điều kiện "cùng chu kỳ": ví dụ <code>Z = 10 (Ne)</code> và <code>Z = 11 (Na)</code> hơn nhau 1 đơn vị nhưng nằm ở hai chu kỳ khác nhau!</p>`
      },

      exam3: {
        title: 'Biện Luận Cặp Ion Đẳng Electron X²⁺ và Y⁻ Có Cấu Hình Khí Hiếm Argon',
        exam: 'Đề Vào 10 Chuyên KHTN & Olympic Mendeleev Junior',
        twistSummary: 'Khôi phục số hiệu nguyên tử gốc từ cấu hình ion: cation dương đã nhường bớt e còn anion âm đã nhận thêm e.',
        answerUnit: 'g/mol',
        answerTolerance: { value: 111, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập phân tử khối của hợp chất XY₂ (g/mol)...',
        acceptedAnswers: ['111'],
        statementHtml: `
          <p>Hai nguyên tố <code>X</code> và <code>Y</code> kết hợp với nhau tạo thành hợp chất ion bền vững có công thức <code>XY₂</code>. Biết cả cation <code>X²⁺</code> lẫn anion <code>Y⁻</code> đều có cùng cấu hình electron giống hệt khí hiếm Argon (<code>Ar</code>, <code>Z = 18</code>: <code>1s² 2s² 2p⁶ 3s² 3p⁶</code>). Cho nguyên tử khối: <code>S = 32, Cl = 35.5, K = 39, Ca = 40</code>.</p>
          <p>Tính phân tử khối của hợp chất <code>XY₂</code> (theo đơn vị <code>g/mol</code>).</p>
        `,
        hints: [
          'Nguyên tử trung hòa <code>X</code> phải <b>nhường đi 2 electron</b> mới biến thành ion dương <code>X²⁺</code> có <code>18</code> electron! Vậy lúc chưa nhường, nguyên tử <code>X</code> có bao nhiêu electron (và bao nhiêu proton)?',
          'Ngược lại, nguyên tử trung hòa <code>Y</code> phải <b>nhận thêm 1 electron</b> mới biến thành ion âm <code>Y⁻</code> có <code>18</code> electron! Vậy lúc chưa nhận, nguyên tử <code>Y</code> có bao nhiêu proton?',
          'Xác định đúng hai nguyên tố <code>X, Y</code> từ bảng nguyên tử khối đã cho rồi tính <code>M(XY₂) = M(X) + 2 × M(Y)</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Các ion đẳng electron (<code>S²⁻, Cl⁻, K⁺, Ca²⁺</code>) đều có chung lớp vỏ <code>18</code> electron của <code>Ar</code>, nhưng số proton <code>Z</code> trong hạt nhân không hề thay đổi khi tạo ion! Mối liên hệ tổng quát với điện tích ion <code>q</code> là: <code>e<sub>ion</sub> = Z − q ⟹ Z = e<sub>ion</sub> + q</code>.</p>
          <ol>
            <li><b>Với cation X²⁺ (q = +2):</b> <code>Z<sub>X</sub> = 18 + 2 = 20</code> ⇒ Canxi (<code>Ca, M = 40</code>).</li>
            <li><b>Với anion Y⁻ (q = −1):</b> <code>Z<sub>Y</sub> = 18 + (−1) = 17</code> ⇒ Clo (<code>Cl, M = 35.5</code>) ⇒ <code>CaCl₂</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Khôi phục số hiệu nguyên tử Z của X và Y từ 18 electron của Ar):</b></p>
          <ul>
            <li>Quá trình tạo cation: <code>X ⟶ X²⁺ + 2e</code>. Vì <code>X²⁺</code> còn <code>18</code> electron nên <code>Z<sub>X</sub> = 18 + 2 = 20</code> ⇒ <code>X</code> là Canxi (<code>Ca</code>, chu kỳ 4, nhóm <code>IIA</code>, <code>M = 40</code>).</li>
            <li>Quá trình tạo anion: <code>Y + 1e ⟶ Y⁻</code>. Vì <code>Y⁻</code> có <code>18</code> electron nên <code>Z<sub>Y</sub> = 18 − 1 = 17</code> ⇒ <code>Y</code> là Clo (<code>Cl</code>, chu kỳ 3, nhóm <code>VIIA</code>, <code>M = 35.5</code>).</li>
          </ul>
          <p><b>Bước 2 (Tính phân tử khối hợp chất ion CaCl₂):</b></p>
          <div class="math-block">M(CaCl₂) = 40 + 2 × 35.5 = 111 g/mol</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Kiểm tra trực tiếp tổng số hạt proton của phân tử XY₂):</b> Tổng điện tích của phân tử <code>XY₂</code> bằng <code>0 = (+2) + 2 × (−1)</code>, nên tổng số electron của phân tử trung hòa <code>XY₂</code> bằng tổng số electron của <code>1</code> ion <code>X²⁺</code> và <code>2</code> ion <code>Y⁻</code>: <code>∑Z = 18 + 2 × 18 = 54</code> proton! Kiểm tra <code>CaCl₂</code>: <code>20 + 2 × 17 = 54</code> proton ⇒ <code>M = 40 + 71 = 111 g/mol</code>!</p>
        `,
        finalAnswerHtml: 'Hợp chất <code>XY₂</code> là <code>CaCl₂</code> có phân tử khối bằng <code>111 g/mol</code>.',
        answerCalcHtml: '<code>Z<sub>X</sub> = 20 (Ca = 40); Z<sub>Y</sub> = 17 (Cl = 35.5) ⟹ M(CaCl₂) = 40 + 2 × 35.5 = 111 g/mol</code>.',
        answerVerifyHtml: 'Cấu hình gốc: <code>Ca (1s²2s²2p⁶3s²3p⁶4s²)</code> nhường <code>2e</code> của <code>4s²</code> về <code>[Ar]</code>; <code>Cl ([Ne]3s²3p⁵)</code> nhận <code>1e</code> về <code>[Ar]</code> (khớp 100%).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Cộng trừ ngược dấu điện tích ion (tính nhầm Z<sub>X</sub> = 16 và Z<sub>Y</sub> = 19)</div><p>Đây là lỗi kinh điển nhất khi học cấu hình ion: thấy dấu cộng trong <code>X²⁺</code> lại đem trừ <code>18 − 2 = 16 (S)</code>, thấy dấu trừ trong <code>Y⁻</code> lại đem cộng <code>18 + 1 = 19 (K)</code>! Hãy nhớ electron mang điện <b>âm</b>: mất bớt điện âm mới thành ion dương (<code>Z &gt; 18</code>), nhận thêm điện âm mới thành ion âm (<code>Z &lt; 18</code>).</p>`
      },

      exam4: {
        title: 'Bẫy Bán Bão Hòa – Bão Hòa Gấp Rút Phân Lớp 3d Ở Chu Kỳ 4 (4s¹)',
        exam: 'IJSO Quốc Tế & Đề Vào 10 Chuyên Hóa PTNK / KHTN',
        twistSummary: 'Tổng hợp đủ cả nguyên tố nhóm IA lẫn hai kim loại chuyển tiếp có bước nhảy electron bán bão hòa (3d⁵4s¹) và bão hòa (3d¹⁰4s¹).',
        answerUnit: '',
        answerPlaceholder: 'Nhập tổng số hiệu nguyên tử ∑Z của tất cả các nguyên tố thỏa mãn...',
        acceptedAnswers: ['72'],
        statementHtml: `
          <p>Xét tất cả các nguyên tố hóa học thuộc <b>chu kỳ 4</b> của bảng tuần hoàn (<code>19 ≤ Z ≤ 36</code>) mà ở trạng thái cơ bản, nguyên tử của chúng có cấu hình electron phân lớp ngoài cùng là <code>4s¹</code> (và hoàn toàn chưa có electron nào trên phân lớp <code>4p</code>). Hãy liệt kê đầy đủ cả trường hợp điền electron bình thường lẫn các trường hợp có hiệu ứng bền bán bão hòa và bão hòa phân lớp <code>3d</code>.</p>
          <p>Tính tổng số hiệu nguyên tử (<code>∑Z</code>) của tất cả các nguyên tố thuộc chu kỳ 4 thỏa mãn điều kiện trên.</p>
        `,
        hints: [
          'Trường hợp thứ nhất dễ thấy nhất là kim loại kiềm mở đầu chu kỳ 4 chỉ mới có 1 electron ở lớp thứ tư: <code>[Ar] 4s¹</code> (<code>Z = 19</code>). Nhưng liệu trong dãy kim loại chuyển tiếp <code>3d</code> có nguyên tố nào cũng có lớp ngoài cùng là <code>4s¹</code> không?',
          'Hãy nhớ quy tắc bền vững đặc biệt của phân lớp <code>3d</code>: khi đạt cấu hình dự kiến <code>3d⁴4s²</code> hoặc <code>3d⁹4s²</code>, <code>1</code> electron từ <code>4s²</code> sẽ nhảy vào <code>3d</code> để đạt trạng thái bán bão hòa <code>3d⁵4s¹</code> hoặc bão hòa <code>3d¹⁰4s¹</code>!',
          'Viết đầy đủ số electron của cả <b>3 nguyên tố</b> đó (nhớ <code>[Ar]</code> có <code>18</code> electron) rồi cộng ba giá trị <code>Z</code> lại với nhau!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Ở chu kỳ 4, phân lớp <code>4s</code> bắt đầu lấp trước <code>3d</code> nhưng năng lượng của <code>3d</code> và <code>4s</code> rất sát nhau. Khi phân lớp <code>3d</code> chỉ thiếu 1 electron nữa là đạt đối xứng cầu bán bão hòa (<code>3d⁵</code>) hoặc bão hòa hoàn toàn (<code>3d¹⁰</code>), năng lượng trao đổi lượng tử thắng lực đẩy làm 1 electron từ <code>4s</code> chuyển sang <code>3d</code>.</p>
          <ol>
            <li><b>Quét toàn bộ chu kỳ 4 (Z = 19..36):</b> Có đúng <b>3</b> cấu hình kết thúc bằng <code>4s¹</code> (không có <code>4p</code>): <code>[Ar] 4s¹</code> (Kali), <code>[Ar] 3d⁵ 4s¹</code> (Crom) và <code>[Ar] 3d¹⁰ 4s¹</code> (Đồng).</li>
            <li><b>Cộng tổng số hiệu nguyên tử:</b> <code>19 + 24 + 29 = 72</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Phân tích điều kiện lớp thứ 4 có dạng 4s¹4p⁰):</b> Trong chu kỳ 4 (<code>[Ar] = 1s²2s²2p⁶3s²3p⁶</code> gồm <code>18</code> electron lõi), để lớp ngoài cùng là <code>4s¹</code> thì phân lớp <code>4p</code> phải trống và phân lớp <code>3d</code> chỉ có thể nhận một trong ba trạng thái bền ở trạng thái cơ bản:</p>
          <ul>
            <li><b>Trạng thái 1 (<code>3d⁰ 4s¹</code> — Nhóm IA):</b> Kali (<code>K</code>), có <code>Z₁ = 18 + 1 = 19</code>.</li>
            <li><b>Trạng thái 2 (<code>3d⁵ 4s¹</code> — Bán bão hòa 3d, Nhóm VIB):</b> Crom (<code>Cr</code>), có <code>Z₂ = 18 + 5 + 1 = 24</code>.</li>
            <li><b>Trạng thái 3 (<code>3d¹⁰ 4s¹</code> — Bão hòa 3d, Nhóm IB):</b> Đồng (<code>Cu</code>), có <code>Z₃ = 18 + 10 + 1 = 29</code>.</li>
          </ul>
          <p>(Từ <code>Z = 31</code> trở đi bắt đầu điền vào <code>4s² 4p¹..⁶</code> nên lớp ngoài cùng có từ 3 đến 8 electron, không còn dạng <code>4s¹</code>).</p>
          <p><b>Bước 2 (Tính tổng số hiệu nguyên tử ∑Z):</b></p>
          <div class="math-block">∑Z = Z(K) + Z(Cr) + Z(Cu) = 19 + 24 + 29 = 72</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Cấp số cộng theo độ lấp đầy phân lớp 3d):</b> Ba cấu hình <code>[Ar] 3d⁰4s¹</code>, <code>[Ar] 3d⁵4s¹</code>, <code>[Ar] 3d¹⁰4s¹</code> lập thành một cấp số cộng công sai <code>5</code> electron (<code>19, 24, 29</code>), nên tổng của chúng bằng <code>3 × Z<sub>giữa</sub> = 3 × 24 = 72</code>!</p>
        `,
        finalAnswerHtml: 'Có đúng 3 nguyên tố chu kỳ 4 thỏa mãn là <code>K (19)</code>, <code>Cr (24)</code> và <code>Cu (29)</code> với tổng số hiệu nguyên tử <code>∑Z = 72</code>.',
        answerCalcHtml: '<code>19 (K: [Ar]4s¹) + 24 (Cr: [Ar]3d⁵4s¹) + 29 (Cu: [Ar]3d¹⁰4s¹) = 72</code>.',
        answerVerifyHtml: 'Kiểm tra các nguyên tố lân cận: <code>V (23: [Ar]3d³4s²)</code>, <code>Mn (25: [Ar]3d⁵4s²)</code>, <code>Ni (28: [Ar]3d⁸4s²)</code>, <code>Zn (30: [Ar]3d¹⁰4s²)</code> đều có ngoài cùng là <code>4s²</code>.',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Bỏ sót Cr (24) và Cu (29) hoặc kể nhầm Ga (Z = 31)</div><p>Học sinh mới học thường chỉ nhớ mỗi kim loại kiềm <code>K (Z = 19)</code>; học sinh khá nhớ thêm <code>Cu (29)</code> hoặc <code>Cr (24)</code>; còn một số bạn khác lại đếm nhầm <code>Ga (Z = 31: [Ar]3d¹⁰4s²4p¹)</code> vì có một phân lớp kết thúc bằng mũ <code>1</code> (nhưng đó là <code>4p¹</code> với lớp ngoài cùng <code>4s²4p¹</code> có 3e, không phải <code>4s¹</code>!).</p>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 202: PHẢN ỨNG NHIỆT NHÔM & KHỬ OXIT KIM LOẠI BẰNG CO / H₂
       ====================================================================== */
    {
      id: 202,
      grade: 2,
      domain: 'inorg',
      curriculumRank: 2,
      traditions: ['vn', 'ru_eu'],
      topic: 'Dạng 2: Phản Ứng Nhiệt Nhôm & Khử Oxit Kim Loại Bằng CO / H₂',
      shortTitle: 'Phản Ứng Nhiệt Nhôm & Khử Oxit Kim Loại Bằng CO / H₂',
      title: 'Khử Chọn Lọc Hỗn Hợp Oxit Bằng Luồng Khí CO Dư & Bẫy Oxit Bền MgO',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa KHTN & Hà Nội – Ams',
      stars: 3,
      vizId: 'chem_202_thermite',
      vizTitle: 'Ống Sứ Khử Oxit Bằng Khí CO / Lò Nhiệt Nhôm & Bảo Toàn Nguyên Tố Oxi',
      vizGuideHtml: 'Kéo thanh trượt tiến độ khử oxit hoặc tỉ lệ bột nhôm Al để quan sát nguyên tử oxi dịch chuyển từ oxit sắt/đồng sang CO₂ / Al₂O₃.',
      answerUnit: 'g',
      answerTolerance: { value: 30, relTol: 0.005, absTol: 0.2 },
      answerPlaceholder: 'Nhập khối lượng kết tủa CaCO₃ thu được (g)...',
      acceptedAnswers: ['30', '30.0'],
      statementHtml: `
        <p>Thổi một luồng khí <code>CO</code> dư đi chậm qua ống sứ nung nóng đựng <code>24.0 g</code> hỗn hợp bột rắn <code>X</code> gồm <code>MgO</code>, <code>CuO</code> và <code>Fe₂O₃</code>. Sau khi các phản ứng khử xảy ra hoàn toàn, cân lại chất rắn <code>Y</code> còn lại trong ống sứ thấy nặng <code>19.2 g</code>. Toàn bộ hỗn hợp khí đi ra khỏi ống sứ được dẫn sục vào bình đựng dung dịch nước vôi trong <code>Ca(OH)₂</code> lấy dư, thu được <code>m</code> gam kết tủa trắng <code>CaCO₃</code>. Biết khí <code>CO</code> chỉ khử được oxit của các kim loại đứng sau nhôm (<code>CuO, Fe₂O₃</code>) và không khử được <code>MgO</code>. Cho nguyên tử khối: <code>C = 12, O = 16, Mg = 24, Ca = 40, Fe = 56, Cu = 64</code>.</p>
        <p>Tính khối lượng kết tủa <code>m</code> (theo đơn vị <code>g</code>) tạo thành trong bình nước vôi trong dư.</p>
      `,
      hints: [
        'Đừng lo lắng chuyện không biết tỉ lệ của <code>MgO</code>, <code>CuO</code> và <code>Fe₂O₃</code>! Hãy nhìn vào độ chênh lệch khối lượng chất rắn trong ống sứ trước và sau khi nung: <code>24.0 − 19.2 = 4.8 g</code> chính là khối lượng của nguyên tố nào bị tách ra?',
        'Cứ <code>1</code> phân tử <code>CO</code> cướp đi đúng <code>1</code> nguyên tử <code>O</code> từ oxit sẽ biến thành đúng <code>1</code> phân tử <code>CO₂</code>!',
        'Khí <code>CO</code> còn dư không phản ứng với dung dịch <code>Ca(OH)₂</code>; chỉ có <code>CO₂</code> tạo kết tủa <code>CaCO₃</code> theo tỉ lệ <code>1 : 1</code> khi nước vôi trong dư.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Trong phản ứng khử oxit kim loại bằng khí <code>CO</code>, kim loại luôn nằm lại trong ống sứ (dù bị khử về <code>Fe, Cu</code> hay không bị khử như <code>MgO</code>). Thứ duy nhất rời khỏi pha rắn chính là các nguyên tử oxi bị <code>CO</code> "gắp" đi theo sơ đồ bản chất <code>CO + O<sub>(oxit)</sub> ⟶ CO₂</code>!</p>
        <ol>
          <li><b>Bước mở khóa 1:</b> Độ giảm khối lượng chất rắn bằng khối lượng oxi bị tách: <code>m(O<sub>bị khử</sub>) = 24.0 − 19.2 = 4.8 g ⟹ n(O<sub>bị khử</sub>) = 0.30 mol</code>.</li>
          <li><b>Bước mở khóa 2:</b> Nối dây chuyền bảo toàn: <code>n(CaCO₃) = n(CO₂) = n(O<sub>bị khử</sub>) = 0.30 mol ⟹ m = 30 g</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Bảo toàn Oxi bị tách ★',
          title: 'Dùng độ giảm khối lượng chất rắn suy thẳng số mol CO₂ và CaCO₃',
          bodyHtml: `
            <p><b>Bước 1 (Xác định số mol nguyên tử O bị khử khỏi ống sứ):</b> Khi <code>CO</code> đi qua ống sứ nung nóng, chỉ <code>CuO</code> và <code>Fe₂O₃</code> mất oxi tạo <code>Cu, Fe</code>, còn <code>MgO</code> giữ nguyên. Độ giảm khối lượng rắn chính là khối lượng oxi đã chuyển vào <code>CO</code> tạo <code>CO₂</code>:</p>
            <div class="math-block">m(O<sub>bị tách</sub>) = m(X) − m(Y) = 24.0 − 19.2 = 4.8 g ⟹ n(O<sub>bị tách</sub>) = ${H.frac('4.8', '16')} = 0.30 mol</div>
            <p><b>Bước 2 (Liên hệ số mol CO₂ và kết tủa CaCO₃):</b> Theo bản chất <code>CO + O<sub>(oxit)</sub> ${H.rxn('t°')} CO₂</code> và <code>CO₂ + Ca(OH)₂<sub>(dư)</sub> ${H.rxn('')} CaCO₃↓ + H₂O</code>:</p>
            <div class="math-block">n(CaCO₃) = n(CO₂) = n(O<sub>bị tách</sub>) = 0.30 mol</div>
            <p><b>Bước 3 (Tính khối lượng kết tủa):</b> Với <code>M(CaCO₃) = 100 g/mol</code>, ta có <code>m = 0.30 × 100 = 30 g</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Bảo toàn khối lượng dòng khí',
          title: 'Kiểm chứng qua độ tăng khối lượng từ CO (M = 28) lên CO₂ (M = 44)',
          bodyHtml: `
            <p><b>Bước 1 (Góc nhìn tăng – giảm khối lượng pha khí):</b> Cứ <code>1 mol CO</code> (<code>28 g</code>) biến thành <code>1 mol CO₂</code> (<code>44 g</code>) thì dòng khí tăng thêm đúng <code>44 − 28 = 16 g</code> (bằng đúng phần khối lượng pha rắn giảm đi!).</p>
            <p><b>Bước 2 (Tính số mol phản ứng):</b> Pha rắn giảm <code>4.8 g</code> ⇒ Pha khí tăng <code>4.8 g</code> ⇒ Số mol <code>CO</code> đã chuyển hóa thành <code>CO₂</code> là <code>4.8 ÷ (44 − 28) = 0.30 mol ⟹ m(CaCO₃) = 30 g</code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Khối lượng kết tủa trắng <code>CaCO₃</code> thu được là <code>30 g</code>.',
      answerCalcHtml: '<code>n(CO₂) = n(O<sub>bị tách</sub>) = (24.0 − 19.2) ÷ 16 = 0.30 mol ⟹ m(CaCO₃) = 0.30 × 100 = 30 g</code>.',
      answerVerifyHtml: 'Ví dụ thực nghiệm thỏa mãn: <code>0.06 mol Fe₂O₃ (9.6 g) + 0.12 mol CuO (9.6 g) + 0.12 mol MgO (4.8 g) = 24.0 g</code>; sau khử còn <code>6.72 g Fe + 7.68 g Cu + 4.80 g MgO = 19.20 g</code> và sinh đúng <code>0.30 mol CO₂</code>!',
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>(1) Chia nhầm <code>4.8 ÷ 32 = 0.15 mol</code> (nhầm nguyên tử <code>O</code> với phân tử <code>O₂</code>!).<br>(2) Trong bài toán ngược (cho hỗn hợp oxit tìm khối lượng rắn sau khi khử bằng <code>CO</code> dư), học sinh cực dễ quên quy tắc dãy điện hóa: <code>CO</code> và <code>H₂</code> <b>không khử được</b> các oxit từ <code>Al₂O₃</code> trở về trước (<code>K₂O, Na₂O, BaO, CaO, MgO, Al₂O₃</code> giữ nguyên không mất oxi!).</p>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Phương trình siêu rút gọn <code>n(CO<sub>pư</sub>) = n(CO₂<sub>sinh ra</sub>) = n(O<sub>bị tách</sub>) = Δm<sub>rắn giảm</sub> ÷ 16</code> vẫn đúng 100% ngay cả khi phản ứng khử xảy ra <b>chưa hoàn toàn</b> (tạo hỗn hợp 4–5 chất rắn trung gian)!</p>`,

      exam2: {
        title: 'Phản Ứng Nhiệt Nhôm Hoàn Toàn Chia Hai Phần Tác Dụng Với NaOH & HCl',
        exam: 'Đề Vào 10 Chuyên Hóa ĐHSP & PTNK TP.HCM',
        twistSummary: 'Dùng thí nghiệm với dung dịch NaOH dư để nhận diện Al dư (suy ra Fe₂O₃ đã hết sạch) rồi tách lượng Fe từ thí nghiệm với HCl.',
        answerUnit: 'g',
        answerTolerance: { value: 24, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập khối lượng Fe₂O₃ trong hỗn hợp đầu (g)...',
        acceptedAnswers: ['24', '24.0'],
        statementHtml: `
          <p>Trộn đều bột nhôm (<code>Al</code>) với bột sắt(III) oxit (<code>Fe₂O₃</code>) rồi tiến hành phản ứng nhiệt nhôm trong bình kín không có không khí cho tới khi phản ứng xảy ra <b>hoàn toàn</b>, thu được <code>34.8 g</code> hỗn hợp rắn <code>Y</code>. Chia <code>Y</code> thành <b>hai phần bằng nhau</b> (mỗi phần nặng <code>17.4 g</code>):</p>
          <ul>
            <li><b>Phần 1:</b> Cho tác dụng với dung dịch <code>NaOH</code> đặc dư tới khi ngừng sủi bọt, thu được <code>0.075 mol</code> khí <code>H₂</code> (chỉ <code>Al</code> kim loại dư sinh khí <code>H₂</code> với kiềm; <code>Fe</code> không tan).</li>
            <li><b>Phần 2:</b> Hòa tan hoàn toàn trong dung dịch <code>HCl</code> dư, thu được <code>0.225 mol</code> khí <code>H₂</code>.</li>
          </ul>
          <p>Cho nguyên tử khối: <code>H = 1, O = 16, Al = 27, Fe = 56</code>.</p>
          <p>Tính khối lượng <code>Fe₂O₃</code> (theo đơn vị <code>g</code>) có trong hỗn hợp bột ban đầu trước khi nung.</p>
        `,
        hints: [
          'Phần 1 tác dụng với dung dịch <code>NaOH</code> sinh khí <code>H₂</code> chứng tỏ trong <code>Y</code> có <b><code>Al</code> dư</b>! Vì phản ứng nhiệt nhôm xảy ra <i>hoàn toàn</i> và <code>Al</code> còn dư nên <code>Fe₂O₃</code> bắt buộc đã phản ứng hết <code>100%</code>!',
          'Ở Phần 2 (tác dụng <code>HCl</code> dư), cả <code>Al</code> dư lẫn <code>Fe</code> sinh ra đều giải phóng khí <code>H₂</code>. Vì hai phần bằng nhau nên lượng <code>H₂</code> do riêng <code>Al</code> dư tạo ra ở Phần 2 cũng bằng đúng lượng <code>H₂</code> ở Phần 1 (<code>0.075 mol</code>)!',
          'Trừ đi <code>0.075 mol</code> để tìm số mol <code>H₂</code> do riêng <code>Fe</code> sinh ra ở Phần 2 ⇒ Tìm <code>n(Fe)</code> trong 1 phần, đừng quên <b>nhân đôi</b> lên cho cả 2 phần rồi bảo toàn nguyên tố <code>Fe</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Cặp thuốc thử <code>NaOH dư</code> và <code>HCl dư</code> trên hai phần bằng nhau là "kính hiển vi hóa học" kinh điển để bóc tách hỗn hợp sau nhiệt nhôm: <code>NaOH</code> đo riêng <code>Al</code> dư, còn hiệu số khí giữa <code>HCl</code> và <code>NaOH</code> đo riêng <code>Fe</code> kim loại mới sinh ra!</p>
          <ol>
            <li><b>Suy luận thành phần Y:</b> <code>Y</code> có <code>Al</code> dư + phản ứng hoàn toàn ⇒ <code>Y</code> chỉ gồm <code>Al<sub>dư</sub>, Fe, Al₂O₃</code> (không còn <code>Fe₂O₃</code>).</li>
            <li><b>Tách khí H₂ ở một phần:</b> <code>n(Fe<sub>1 phần</sub>) = n(H₂<sub>HCl</sub>) − n(H₂<sub>NaOH</sub>) = 0.225 − 0.075 = 0.150 mol</code> ⇒ Cả hỗn hợp có <code>0.30 mol Fe ⟹ 0.15 mol Fe₂O₃</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Biện luận thành phần rắn Y sau nhiệt nhôm):</b> Phương trình nhiệt nhôm: <code>2Al + Fe₂O₃ ${H.rxn('t°')} Al₂O₃ + 2Fe</code>. Vì Phần 1 tác dụng với dung dịch <code>NaOH</code> sinh khí <code>H₂</code> nên có <code>Al</code> dư; kết hợp giả thiết phản ứng hoàn toàn suy ra <code>Fe₂O₃</code> đã hết, <code>Y</code> gồm <code>Al</code> dư, <code>Fe</code> và <code>Al₂O₃</code>.</p>
          <p><b>Bước 2 (Tìm số mol Fe trong mỗi phần từ chênh lệch khí H₂):</b> Cả trong dung dịch <code>NaOH</code> dư lẫn dung dịch <code>HCl</code> dư, <code>1 mol Al</code> dư đều luôn nhường <code>3e</code> sinh <code>1.5 mol H₂</code>, do đó lượng <code>H₂</code> do <code>Al</code> dư tạo ra ở Phần 2 bằng đúng ở Phần 1 (<code>0.075 mol</code>). Phần khí <code>H₂</code> chênh lệch ở Phần 2 là do <code>Fe + 2HCl ⟶ FeCl₂ + H₂↑</code>:</p>
          <div class="math-block">n(Fe<sub>1 phần</sub>) = 0.225 − 0.075 = 0.150 mol ⟹ n(Fe<sub>cả Y</sub>) = 2 × 0.150 = 0.30 mol</div>
          <p><b>Bước 3 (Bảo toàn nguyên tố Fe tìm khối lượng Fe₂O₃ ban đầu):</b></p>
          <div class="math-block">n(Fe₂O₃) = ${H.frac('1', '2')} × n(Fe<sub>cả Y</sub>) = 0.15 mol ⟹ m(Fe₂O₃) = 0.15 × 160 = 24 g</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Kiểm chứng chéo qua khối lượng 34.8 g của hỗn hợp Y):</b> Trong 1 phần (<code>17.4 g</code>): từ <code>0.075 mol H₂</code> ở Phần 1 suy ra <code>n(Al<sub>dư</sub>) = (2/3) × 0.075 = 0.050 mol</code> (<code>1.35 g</code>); khối lượng <code>Fe</code> là <code>0.150 × 56 = 8.40 g</code> ⇒ Phần còn lại là <code>m(Al₂O₃) = 17.40 − 1.35 − 8.40 = 7.65 g ⟹ n(Al₂O₃) = 7.65 ÷ 102 = 0.075 mol</code>. Vậy cả 2 phần có <code>0.15 mol Al₂O₃</code>, suy ra <code>n(Fe₂O₃<sub>đầu</sub>) = n(Al₂O₃) = 0.15 mol ⟹ m = 24 g</code> (khớp 100%!).</p>
        `,
        finalAnswerHtml: 'Khối lượng <code>Fe₂O₃</code> có trong hỗn hợp bột ban đầu là <code>24 g</code> (cùng với <code>10.8 g Al</code>).',
        answerCalcHtml: '<code>n(Fe<sub>tổng</sub>) = 2 × (0.225 − 0.075) = 0.30 mol ⟹ n(Fe₂O₃) = 0.15 mol ⟹ m = 0.15 × 160 = 24 g</code>.',
        answerVerifyHtml: 'Bảo toàn khối lượng trước và sau nhiệt nhôm: <code>m(Al<sub>đầu</sub>) = 2 × (0.050 + 0.150) × 27 = 10.8 g</code>; cộng <code>24.0 g Fe₂O₃ = 34.8 g = m(Y)</code>!',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Quên nhân đôi khi đề chia Y thành hai phần bằng nhau</div><p>Sau khi tìm ra rất đẹp <code>n(Fe<sub>1 phần</sub>) = 0.150 mol ⟹ 0.075 mol Fe₂O₃</code>, ít nhất 30% thí sinh quên nhân <code>2</code> cho hai phần và kết luận nhầm <code>12 g</code>! Hãy khoanh tròn cụm từ <b>"chia thành hai phần bằng nhau"</b> ngay khi đọc đề.</p>`
      },

      exam3: {
        title: 'Tính Hiệu Suất Phản Ứng Nhiệt Nhôm Không Hoàn Toàn Giữa Al và Fe₃O₄',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa KHTN Hà Nội',
        twistSummary: 'So sánh tỉ lệ mol đầu với hệ số phương trình 8Al + 3Fe₃O₄ để xác định đúng chất giới hạn làm chuẩn tính hiệu suất H%.',
        answerUnit: '%',
        answerTolerance: { value: 40, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập hiệu suất phản ứng nhiệt nhôm (%)...',
        acceptedAnswers: ['40', '40.0'],
        statementHtml: `
          <p>Trộn đều <code>0.30 mol</code> bột nhôm (<code>Al</code>) với <code>0.12 mol</code> bột oxit sắt từ (<code>Fe₃O₄</code>) rồi nung nóng trong bình kín không có không khí một thời gian (phản ứng xảy ra theo phương trình <code>8Al + 3Fe₃O₄ ${H.rxn('t°')} 4Al₂O₃ + 9Fe</code> nhưng chưa hoàn toàn), thu được hỗn hợp rắn <code>Y</code>. Cho toàn bộ <code>Y</code> vào dung dịch <code>NaOH</code> đặc dư tới khi phản ứng kết thúc thấy thoát ra <code>0.27 mol</code> khí <code>H₂</code> (chỉ có <code>Al</code> kim loại còn dư sinh khí <code>H₂</code> với dung dịch <code>NaOH</code>). Cho nguyên tử khối: <code>H = 1, O = 16, Al = 27, Fe = 56</code>.</p>
          <p>Tính hiệu suất <code>H</code> (theo đơn vị <code>%</code>) của phản ứng nhiệt nhôm trên.</p>
        `,
        hints: [
          'Từ <code>0.27 mol</code> khí <code>H₂</code> thoát ra khi cho <code>Y</code> vào <code>NaOH</code> dư (theo tỉ lệ <code>2Al ⟶ 3H₂</code>), hãy tính số mol <code>Al</code> còn dư và suy ra số mol <code>Al</code> đã tham gia phản ứng nhiệt nhôm.',
          'Khoan vội chia hiệu suất! Khi đề cho biết trước số mol của <b>cả hai chất tham gia</b> (<code>0.30 mol Al</code> và <code>0.12 mol Fe₃O₄</code>), bạn bắt buộc phải lập tỉ số <code>n<sub>đầu</sub> ÷ hệ số</code> để xem chất nào sẽ hết trước nếu hiệu suất đạt <code>100%</code>!',
          'So sánh <code>0.30 ÷ 8</code> với <code>0.12 ÷ 3</code>: thương số nào nhỏ hơn thì hiệu suất bắt buộc phải tính theo chất đó!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Hiệu suất phản ứng luôn được định nghĩa là tỉ số giữa lượng thực tế chuyển hóa chia cho lượng chuyển hóa <b>cực đại có thể đạt tới</b> (<code>100%</code>). Nếu tính theo chất lấy dư thì ngay cả khi chất kia hết sạch, hiệu suất tính nhầm cũng không bao giờ đạt được <code>100%</code>!</p>
          <ol>
            <li><b>Xác định chất thiếu (chất chuẩn tính H%):</b> <code>0.30 ÷ 8 = 0.0375 &lt; 0.12 ÷ 3 = 0.0400</code> ⇒ <code>Al</code> là chất giới hạn!</li>
            <li><b>Tìm lượng Al đã phản ứng:</b> <code>n(Al<sub>dư</sub>) = (2/3) × 0.27 = 0.18 mol ⟹ n(Al<sub>pư</sub>) = 0.30 − 0.18 = 0.12 mol ⟹ H = 0.12 ÷ 0.30 = 40%</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Kiểm tra chất giới hạn làm chuẩn tính hiệu suất):</b> Xét phương trình:</p>
          <div class="math-block">8Al + 3Fe₃O₄ ${H.rxn('t°')} 4Al₂O₃ + 9Fe</div>
          <p>So sánh tỉ số mol ban đầu với hệ số cân bằng:</p>
          <div class="math-block">${H.frac('n(Al)<sub>đầu</sub>', '8')} = ${H.frac('0.30', '8')} = 0.0375 &nbsp;&lt;&nbsp; ${H.frac('n(Fe₃O₄)<sub>đầu</sub>', '3')} = ${H.frac('0.12', '3')} = 0.0400</div>
          <p>Vậy nếu phản ứng đạt <code>100%</code> thì <code>Al</code> hết trước (<code>Fe₃O₄</code> dư), do đó hiệu suất <code>H</code> bắt buộc tính theo <code>Al</code>.</p>
          <p><b>Bước 2 (Tính lượng Al còn dư và lượng Al đã phản ứng nhiệt nhôm):</b> Khi hòa tan <code>Y</code> vào <code>NaOH</code> dư (<code>2Al + 2NaOH + 2H₂O ⟶ 2NaAlO₂ + 3H₂↑</code>):</p>
          <div class="math-block">n(Al<sub>dư</sub>) = ${H.frac('2', '3')} × n(H₂) = ${H.frac('2', '3')} × 0.27 = 0.18 mol ⟹ n(Al<sub>pư</sub>) = 0.30 − 0.18 = 0.12 mol</div>
          <p><b>Bước 3 (Tính hiệu suất phản ứng H):</b></p>
          <div class="math-block">H = ${H.frac('n(Al<sub>pư</sub>)', 'n(Al<sub>đầu</sub>)')} × 100% = ${H.frac('0.12', '0.30')} × 100% = 40%</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tính qua số mol tiến độ phản ứng ξ):</b> Đặt tiến độ thực tế <code>ξ = n(Al<sub>pư</sub>) ÷ 8 = 0.12 ÷ 8 = 0.015 mol</code>. Tiến độ cực đại khi <code>Al</code> hết sạch là <code>ξ<sub>max</sub> = min(0.30 ÷ 8, 0.12 ÷ 3) = 0.0375 mol</code>. Hiệu suất bằng <code>ξ ÷ ξ<sub>max</sub> = 0.015 ÷ 0.0375 = 40%</code>.</p>
        `,
        finalAnswerHtml: 'Hiệu suất của phản ứng nhiệt nhôm là <code>40%</code>.',
        answerCalcHtml: '<code>n(Al<sub>dư</sub>) = 0.18 mol ⟹ n(Al<sub>pư</sub>) = 0.12 mol; (0.30 ÷ 8 &lt; 0.12 ÷ 3) ⟹ H = 0.12 ÷ 0.30 = 40%</code>.',
        answerVerifyHtml: 'Tại <code>H = 40%</code>: <code>Al</code> phản ứng <code>0.12 mol</code>, <code>Fe₃O₄</code> phản ứng <code>0.045 mol (&lt; 0.12)</code>, <code>Al</code> dư <code>0.18 mol</code> tạo đúng <code>0.27 mol H₂</code>.',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Tính nhầm hiệu suất theo Fe₃O₄ (ra 37.5%) hoặc cân bằng sai hệ số 8Al + 3Fe₃O₄</div><p>Nếu không kiểm tra tỉ số <code>0.30/8 &lt; 0.12/3</code> mà đem tính <code>n(Fe₃O₄ pư) = 0.045 mol</code> rồi chia cho <code>0.12</code> ra <code>37.5%</code> là dính trọn bẫy kinh điển của đề Chuyên KHTN! Ngoài ra hãy nhớ nhanh cân bằng <code>8Al + 3Fe₃O₄</code> bằng bảo toàn electron: <code>Al</code> nhường <code>3e</code>, <code>Fe₃O₄</code> nhận <code>8e</code> nên chéo hệ số là <code>8 : 3</code>!</p>`
      },

      exam4: {
        title: 'Khử Hỗn Hợp Oxit Bằng Khí Tổng Hợp (CO + H₂) Có Tỉ Khối Đã Biết',
        exam: 'Đề HSG Hóa 9 Cấp Tỉnh & Trường Phái Mendeleev',
        twistSummary: 'Nhận diện tính tương đương khử 1 : 1 của cả CO lẫn H₂ đối với nguyên tử oxi trong oxit, kết hợp tỉ khối để tách riêng lượng nước sinh ra.',
        answerUnit: 'g',
        answerTolerance: { value: 5.4, relTol: 0.005, absTol: 0.03 },
        answerPlaceholder: 'Nhập khối lượng H₂O thu được sau phản ứng (g)...',
        acceptedAnswers: ['5.4', '5.40', '27/5'],
        statementHtml: `
          <p>Một hỗn hợp khí khử <code>G</code> gồm <code>CO</code> và <code>H₂</code> có tỉ khối đối với khí hiđro bằng <code>6.2</code>. Người ta dẫn một lượng vừa đủ hỗn hợp khí <code>G</code> đi qua ống sứ nung nóng chứa hỗn hợp gồm <code>0.10 mol</code> <code>Fe₂O₃</code> và <code>0.20 mol</code> <code>CuO</code> cho tới khi toàn bộ các oxit bị khử hoàn toàn thành kim loại tự do (<code>Fe</code> và <code>Cu</code>), còn toàn bộ <code>G</code> chuyển hết thành <code>CO₂</code> và hơi nước <code>H₂O</code>. Cho nguyên tử khối: <code>H = 1, C = 12, O = 16, Fe = 56, Cu = 64</code>.</p>
          <p>Tính khối lượng hơi nước <code>H₂O</code> (theo đơn vị <code>g</code>) tạo thành sau khi phản ứng kết thúc.</p>
        `,
        hints: [
          'Từ tỉ khối <code>d<sub>G/H₂</sub> = 6.2</code>, tính khối lượng mol trung bình <code>M̄<sub>G</sub> = 12.4 g/mol</code> rồi dùng sơ đồ đường chéo giữa <code>CO (28)</code> và <code>H₂ (2)</code> để tìm tỉ lệ số mol <code>n(CO) : n(H₂)</code>.',
          'Tính tổng số mol nguyên tử oxi có trong <code>0.10 mol Fe₂O₃</code> và <code>0.20 mol CuO</code>.',
          'Nhận xét tuyệt đẹp: dù là <code>CO + O ⟶ CO₂</code> hay <code>H₂ + O ⟶ H₂O</code> thì cứ <code>1 mol</code> khí trong <code>G</code> đều lấy đi đúng <code>1 mol</code> nguyên tử <code>O</code>! Vậy tổng số mol hỗn hợp khí <code>G</code> bằng đúng tổng số mol nguyên tử <code>O</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Nếu viết rời 4 phương trình (<code>CO</code> khử <code>Fe₂O₃</code>, <code>CO</code> khử <code>CuO</code>, <code>H₂</code> khử <code>Fe₂O₃</code>, <code>H₂</code> khử <code>CuO</code>) bài toán sẽ rối tung! Nhưng khi nhìn theo bản chất trao đổi oxi (hoặc bảo toàn electron <code>2e</code> cho cả <code>CO</code> lẫn <code>H₂</code>), cả hỗn hợp khí <code>G</code> hành xử như một chất khử đồng nhất với <code>n(CO) + n(H₂) = ∑n(O<sub>oxit</sub>)</code>!</p>
          <ol>
            <li><b>Tổng mol khí G từ tổng mol O:</b> <code>∑n(O) = 3 × 0.10 + 1 × 0.20 = 0.50 mol = n(G)</code>.</li>
            <li><b>Tách phần mol H₂ từ tỉ khối:</b> <code>M̄<sub>G</sub> = 12.4 ⟹ n(CO) : n(H₂) = 10.4 : 15.6 = 2 : 3 ⟹ n(H₂O) = n(H₂) = 0.30 mol ⟹ 5.4 g</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tìm tỉ lệ mol CO : H₂ trong hỗn hợp G từ tỉ khối):</b> Ta có <code>M̄<sub>G</sub> = 6.2 × 2 = 12.4 g/mol</code>. Áp dụng quy tắc đường chéo cho <code>CO</code> (<code>M = 28</code>) và <code>H₂</code> (<code>M = 2</code>):</p>
          <div class="math-block">${H.frac('n(CO)', 'n(H₂)')} = ${H.frac('12.4 − 2', '28 − 12.4')} = ${H.frac('10.4', '15.6')} = ${H.frac('2', '3')}</div>
          <p><b>Bước 2 (Bảo toàn nguyên tố O tìm tổng số mol hỗn hợp khí G phản ứng vừa đủ):</b> Tổng số mol nguyên tử <code>O</code> trong hai oxit là:</p>
          <div class="math-block">∑n(O<sub>oxit</sub>) = 3 × 0.10 + 1 × 0.20 = 0.50 mol</div>
          <p>Vì cả <code>CO</code> lẫn <code>H₂</code> đều kết hợp tỉ lệ <code>1 : 1</code> với nguyên tử <code>O</code> (<code>CO + O ⟶ CO₂</code> và <code>H₂ + O ⟶ H₂O</code>) nên:</p>
          <div class="math-block">n(CO) + n(H₂) = ∑n(O<sub>oxit</sub>) = 0.50 mol</div>
          <p><b>Bước 3 (Tính số mol H₂ và khối lượng H₂O sinh ra):</b> Chia <code>0.50 mol</code> theo tỉ lệ <code>2 : 3</code> được <code>n(CO) = 0.20 mol</code> và <code>n(H₂) = 0.30 mol</code>. Bảo toàn nguyên tố H:</p>
          <div class="math-block">n(H₂O) = n(H₂) = 0.30 mol ⟹ m(H₂O) = 0.30 × 18 = 5.4 g</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Bảo toàn electron):</b> Quá trình nhận electron: <code>Fe⁺³ + 3e ⟶ Fe⁰</code> (nhận <code>0.20 × 3 = 0.60 mol e</code>) và <code>Cu⁺² + 2e ⟶ Cu⁰</code> (nhận <code>0.20 × 2 = 0.40 mol e</code>) ⇒ Tổng nhận <code>1.00 mol e</code>. Quá trình nhường electron: cả <code>C⁺² ⟶ C⁺⁴ + 2e</code> và <code>H₂⁰ ⟶ 2H⁺ + 2e</code> đều nhường <code>2e</code> trên mỗi phân tử ⇒ <code>2 × n(G) = 1.00 ⟹ n(G) = 0.50 mol</code>. Từ <code>60%</code> thể tích là <code>H₂</code> suy ra <code>n(H₂O) = 0.30 mol ⟹ m = 5.4 g</code>.</p>
        `,
        finalAnswerHtml: 'Khối lượng hơi nước <code>H₂O</code> tạo thành sau phản ứng là <code>5.4 g</code>.',
        answerCalcHtml: '<code>∑n(O) = 0.50 mol = n(G); n(CO) : n(H₂) = 2 : 3 ⟹ n(H₂O) = 0.30 mol ⟹ m = 0.30 × 18 = 5.4 g</code>.',
        answerVerifyHtml: 'Bảo toàn khối lượng toàn bộ phản ứng: <code>m<sub>oxit</sub> (16.0 + 16.0 = 32.0 g) + m<sub>G</sub> (0.50 × 12.4 = 6.2 g) = 38.2 g</code>; vế phải <code>m<sub>KL</sub> (11.2 + 12.8 = 24.0 g) + m(CO₂) (8.8 g) + m(H₂O) (5.4 g) = 38.2 g</code> (khớp 100%!).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Đảo ngược tỉ lệ đường chéo gán 0.20 mol cho H₂ thay vì 0.30 mol</div><p>Hãy luôn kiểm tra cảm quan số học: <code>M̄<sub>G</sub> = 12.4</code> nhỏ hơn trung điểm <code>(2 + 28) ÷ 2 = 15</code>, nghĩa là hỗn hợp phải giàu khí nhẹ <code>H₂</code> hơn khí nặng <code>CO</code> (<code>n(H₂) = 0.30 &gt; n(CO) = 0.20</code>)!</p>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 203: ĐỒ THỊ SỤC CO₂ VÀO KIỀM & NHỎ TỪ TỪ H⁺ VÀO CO₃²⁻ / HCO₃⁻
       ====================================================================== */
    {
      id: 203,
      grade: 2,
      domain: 'analyt',
      curriculumRank: 3,
      traditions: ['vn', 'asia'],
      topic: 'Dạng 3: Đồ Thị Sục CO₂ Vào Dung Dịch Kiềm & Nhỏ Từ Từ H⁺ Vào CO₃²⁻',
      shortTitle: 'Đồ Thị Sục CO₂ Vào Dung Dịch Kiềm & Nhỏ Từ Từ H⁺ Vào CO₃²⁻',
      title: 'Đồ Thị Tam Giác Cân Sục CO₂ Vào Nước Vôi Trong & Nhánh Hòa Tan Kết Tủa',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa KHTN & Hà Nội – Amsterdam',
      stars: 4,
      vizId: 'chem_203_co2graph',
      vizTitle: 'Đồ Thị Kết Tủa n(↓) Theo n(CO₂) & Cốc Nước Vôi Trong Đổi Trạng Thái Trực Tiếp',
      vizGuideHtml: 'Kéo thanh trượt lượng CO₂ sục vào bình kiềm để theo dõi chấm sáng chạy dọc đồ thị tam giác / hình thang và lớp kết tủa trắng xuất hiện rồi tan dần trong cốc.',
      answerUnit: 'mol',
      answerTolerance: { value: 0.35, relTol: 0.005, absTol: 0.003 },
      answerPlaceholder: 'Nhập số mol khí CO₂ đã sục vào bình (mol)...',
      acceptedAnswers: ['0.35', '7/20'],
      statementHtml: `
        <p>Sục từ từ khí <code>CO₂</code> vào bình chứa dung dịch nước vôi trong có hòa tan <code>0.25 mol</code> <code>Ca(OH)₂</code>. Ban đầu kết tủa trắng <code>CaCO₃</code> tăng dần tới cực đại, sau đó <code>CO₂</code> tiếp tục sục vào làm một phần kết tủa tan ra thành dung dịch <code>Ca(HCO₃)₂</code> trong suốt. Dừng sục khí ở thời điểm thuộc <b>nhánh hòa tan bớt kết tủa</b> (tức lượng <code>CO₂</code> đã vượt quá mốc kết tủa cực đại), lọc lấy kết tủa rửa sạch sấy khô cân được <code>15.0 g</code> <code>CaCO₃</code>. Cho nguyên tử khối: <code>C = 12, O = 16, Ca = 40</code>.</p>
        <p>Tính số mol khí <code>CO₂</code> (theo đơn vị <code>mol</code>) đã sục vào dung dịch <code>Ca(OH)₂</code> trên.</p>
      `,
      hints: [
          'Đổi <code>15.0 g CaCO₃</code> sang số mol kết tủa <code>n(↓) = 0.15 mol</code> (nhỏ hơn kết tủa cực đại <code>0.25 mol</code> nên trên đồ thị tam giác cân có 2 vị trí cho cùng mức kết tủa này!).',
          'Nhánh bên trái (kiềm dư) có <code>n(CO₂) = n(↓)</code>, còn đề bài chỉ định điểm dừng nằm ở <b>nhánh bên phải</b> (nhánh hòa tan bớt kết tủa, tạo đồng thời 2 muối <code>CaCO₃</code> và <code>Ca(HCO₃)₂</code>)!',
          'Dùng bảo toàn nguyên tố Ca để tìm <code>n(Ca(HCO₃)₂)</code> rồi bảo toàn nguyên tố C (hoặc dùng công thức đối xứng tam giác cân <code>n(CO₂) = n(OH⁻) − n(↓)</code>)!'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Khi sục <code>CO₂</code> vào dung dịch chứa <code>0.25 mol Ca(OH)₂</code> (tức <code>n(OH⁻) = 0.50 mol</code>), đồ thị <code>n(CaCO₃↓)</code> theo <code>n(CO₂)</code> là một <b>tam giác vuông cân</b> đối xứng hoàn hảo quanh đỉnh <code>n(CO₂) = 0.25 mol</code>, chạm trục hoành trở lại tại <code>n(CO₂) = n(OH⁻) = 0.50 mol</code>!</p>
        <ol>
          <li><b>Bước mở khóa 1:</b> Tại nhánh đi xuống (<code>0.25 &lt; n(CO₂) &lt; 0.50</code>), ion <code>OH⁻</code> đã hết, toàn bộ <code>OH⁻</code> ban đầu chuyển thành <code>CO₃²⁻</code> và <code>HCO₃⁻</code> thỏa mãn <code>n(CO₃²⁻) = n(OH⁻) − n(CO₂)</code>.</li>
          <li><b>Bước mở khóa 2:</b> Thay <code>n(CO₃²⁻) = n(↓) = 0.15 mol</code> và <code>n(OH⁻) = 0.50 mol</code> thu được ngay <code>n(CO₂) = 0.50 − 0.15 = 0.35 mol</code>!</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Đối xứng đồ thị & OH⁻ ★',
          title: 'Sử dụng tính đối xứng tam giác cân và công thức bảo toàn điện tích – cacbon',
          bodyHtml: `
            <p><b>Bước 1 (Tính tổng số mol OH⁻ và số mol kết tủa thu được):</b></p>
            <div class="math-block">n(OH⁻) = 2 × n(Ca(OH)₂) = 2 × 0.25 = 0.50 mol &nbsp;&nbsp;;&nbsp;&nbsp; n(CaCO₃↓) = ${H.frac('15.0', '100')} = 0.15 mol</div>
            <p><b>Bước 2 (Xác định tọa độ trên nhánh giảm của đồ thị tam giác cân):</b> Ở nhánh hòa tan một phần kết tủa, dung dịch không còn <code>OH⁻</code> dư mà chứa hai gốc muối axit – trung hòa theo hai phản ứng bản chất:</p>
            <div class="math-block">CO₂ + 2OH⁻ ${H.rxn('')} CO₃²⁻ + H₂O &nbsp;&nbsp;và&nbsp;&nbsp; CO₂ + OH⁻ ${H.rxn('')} HCO₃⁻</div>
            <p>Lấy tổng <code>n(OH⁻) = 2n(CO₃²⁻) + n(HCO₃⁻)</code> trừ tổng <code>n(CO₂) = n(CO₃²⁻) + n(HCO₃⁻)</code> ta được đẳng thức vàng:</p>
            <div class="math-block">n(CO₃²⁻) = n(OH⁻) − n(CO₂) ⟹ n(CO₂) = 0.50 − 0.15 = 0.35 mol</div>
          `
        },
        {
          tab: 'Cách 2: Bảo toàn nguyên tố Ca & C',
          title: 'Tính lượng muối tan Ca(HCO₃)₂ rồi cộng tổng nguyên tử cacbon',
          bodyHtml: `
            <p><b>Bước 1 (Bảo toàn nguyên tố Canxi):</b> Ở nhánh hòa tan kết tủa, toàn bộ <code>0.25 mol Ca</code> chia vào kết tủa <code>CaCO₃</code> (<code>0.15 mol</code>) và muối tan <code>Ca(HCO₃)₂</code>:</p>
            <div class="math-block">n(Ca(HCO₃)₂) = 0.25 − 0.15 = 0.10 mol</div>
            <p><b>Bước 2 (Bảo toàn nguyên tố Cacbon):</b> (Chú ý mỗi phân tử <code>Ca(HCO₃)₂</code> chứa <b>2</b> nguyên tử C!):</p>
            <div class="math-block">n(CO₂) = n(CaCO₃) + 2 × n(Ca(HCO₃)₂) = 0.15 + 2 × 0.10 = 0.35 mol</div>
          `
        }
      ],
      finalAnswerHtml: 'Số mol khí <code>CO₂</code> đã sục vào bình ở nhánh hòa tan kết tủa là <code>0.35 mol</code>.',
      answerCalcHtml: '<code>n(CO₂) = n(OH⁻) − n(↓) = 2 × 0.25 − (15.0 ÷ 100) = 0.50 − 0.15 = 0.35 mol</code>.',
      answerVerifyHtml: 'Kiểm tra nối tiếp: <code>0.25 mol CO₂</code> đầu tạo <code>0.25 mol CaCO₃↓</code> cực đại; <code>0.35 − 0.25 = 0.10 mol CO₂</code> dư hòa tan tiếp <code>0.10 mol CaCO₃</code> (<code>CO₂ + CaCO₃ + H₂O ⟶ Ca(HCO₃)₂</code>), còn lại đúng <code>0.25 − 0.10 = 0.15 mol = 15.0 g</code> kết tủa!',
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>(1) Bỏ sót nghiệm thứ hai (chỉ viết <code>n(CO₂) = n(↓) = 0.15 mol</code> ở nhánh kiềm dư!).<br>(2) Khi giải bằng Bảo toàn Nguyên tố C, quên nhân hệ số <b>2</b> cho chỉ số cacbon trong phân tử <code>Ca(HCO₃)₂</code> (tính nhầm <code>0.15 + 0.10 = 0.25 mol</code>)!</p>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Trong bài toán thực tế khi đề <i>không nói rõ</i> điểm dừng ở nhánh nào mà chỉ cho "thu được <code>15.0 g</code> kết tủa", ta luôn phải biện luận đầy đủ <b>2 trường hợp</b>: <code>n(CO₂)<sub>min</sub> = 0.15 mol</code> (kiềm dư) và <code>n(CO₂)<sub>max</sub> = 0.35 mol</code> (tạo 2 muối)!</p>`,

      exam2: {
        title: 'Đồ Thị Hình Thang Cân Khi Sục CO₂ Vào Hỗn Hợp Kiềm Ba(OH)₂ & NaOH',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa ĐHSP & Chuyên Lam Sơn',
        twistSummary: 'Sự có mặt của NaOH tạo ra đoạn đi ngang trên đỉnh hình thang cân trước khi kết tủa BaCO₃ bắt đầu bị hòa tan.',
        answerUnit: 'g',
        answerTolerance: { value: 15.76, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập khối lượng kết tủa BaCO₃ thu được (g)...',
        acceptedAnswers: ['15.76', '394/25'],
        statementHtml: `
          <p>Sục từ từ đến hết <code>0.42 mol</code> khí <code>CO₂</code> vào cốc đựng dung dịch hỗn hợp gồm <code>0.15 mol</code> <code>Ba(OH)₂</code> và <code>0.20 mol</code> <code>NaOH</code>. Đồ thị biểu diễn số mol kết tủa <code>BaCO₃</code> theo số mol <code>CO₂</code> có dạng một <b>hình thang cân</b> (tăng lên đỉnh cực đại, đi ngang một đoạn, rồi giảm dần về 0). Sau khi phản ứng kết thúc, lọc thu được <code>m</code> gam kết tủa trắng <code>BaCO₃</code>. Cho nguyên tử khối: <code>C = 12, O = 16, Na = 23, Ba = 137</code>.</p>
          <p>Tính khối lượng kết tủa <code>m</code> (theo đơn vị <code>g</code>) thu được sau phản ứng.</p>
        `,
        hints: [
          'Tính tổng số mol ion <code>OH⁻</code> của cả hai bazơ trong cốc: <code>n(OH⁻) = 2 × n(Ba(OH)₂) + n(NaOH)</code>, và lập tỉ số <code>T = n(OH⁻) ÷ n(CO₂)</code>!',
          'Nếu <code>1 &lt; T &lt; 2</code>, dung dịch tạo hỗn hợp hai ion <code>CO₃²⁻</code> và <code>HCO₃⁻</code> với công thức vạn năng <code>n(CO₃²⁻) = n(OH⁻) − n(CO₂)</code>!',
          'Cuối cùng nhớ <b>so sánh</b> <code>n(CO₃²⁻)</code> vừa tìm được với <code>n(Ba²⁺) = 0.15 mol</code>: số nào nhỏ hơn mới quyết định số mol kết tủa <code>BaCO₃</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Vì sao đồ thị có đoạn đỉnh phẳng hình thang từ <code>n(CO₂) = 0.15</code> đến <code>0.35</code>? Vì sau khi <code>0.15 mol BaCO₃↓</code> kết tủa xong, trong dung dịch vẫn còn <code>OH⁻</code> và <code>CO₃²⁻</code> tự do đi kèm <code>Na⁺</code>; <code>CO₂</code> sục thêm sẽ ưu tiên chuyển phần <code>Na₂CO₃</code> tan thành <code>NaHCO₃</code> trước rồi mới đụng tới kết tủa <code>BaCO₃</code>!</p>
          <ol>
            <li><b>Tính tổng OH⁻ và số mol CO₃²⁻ sinh ra:</b> <code>n(OH⁻) = 2(0.15) + 0.20 = 0.50 mol</code>. Tại <code>n(CO₂) = 0.42 ∈ (0.25, 0.50)</code>: <code>n(CO₃²⁻) = 0.50 − 0.42 = 0.08 mol</code>.</li>
            <li><b>Ghép ion tạo kết tủa BaCO₃ (M = 197):</b> <code>n(BaCO₃↓) = min(n(Ba²⁺), n(CO₃²⁻)) = min(0.15, 0.08) = 0.08 mol ⟹ m = 15.76 g</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính tổng số mol ion Ba²⁺ và OH⁻ ban đầu):</b></p>
          <div class="math-block">n(Ba²⁺) = 0.15 mol &nbsp;&nbsp;;&nbsp;&nbsp; n(OH⁻) = 2 × 0.15 + 0.20 = 0.50 mol</div>
          <p><b>Bước 2 (Xét tỉ số T = n(OH⁻) ÷ n(CO₂) tìm lượng ion CO₃²⁻):</b> Ta có <code>T = 0.50 ÷ 0.42 ≈ 1.19</code> nằm trong khoảng <code>(1, 2)</code> nên phản ứng tạo đồng thời <code>CO₃²⁻</code> và <code>HCO₃⁻</code>:</p>
          <div class="math-block">n(CO₃²⁻) = n(OH⁻) − n(CO₂) = 0.50 − 0.42 = 0.08 mol</div>
          <p>(Và <code>n(HCO₃⁻) = 0.42 − 0.08 = 0.34 mol</code>).</p>
          <p><b>Bước 3 (Ghép kết tủa Ba²⁺ + CO₃²⁻ ⟶ BaCO₃↓):</b> So sánh <code>n(CO₃²⁻) = 0.08 mol &lt; n(Ba²⁺) = 0.15 mol</code> nên <code>CO₃²⁻</code> quyết định lượng kết tủa. Với <code>M(BaCO₃) = 137 + 12 + 48 = 197 g/mol</code>:</p>
          <div class="math-block">n(BaCO₃↓) = 0.08 mol ⟹ m = 0.08 × 197 = 15.76 g</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Đọc trực tiếp từ 4 đỉnh đồ thị hình thang cân):</b> Đồ thị hình thang có 4 mốc trục hoành <code>n(CO₂)</code>:<br>
          • <code>0 → 0.15</code>: tủa tăng từ <code>0</code> lên đỉnh <code>0.15 mol</code>.<br>
          • <code>0.15 → 0.35</code> (tức <code>0.50 − 0.15</code>): đi ngang giữ đỉnh <code>0.15 mol</code>.<br>
          • <code>0.35 → 0.50</code>: tủa tan tuyến tính độ dốc <code>−1</code> từ <code>0.15</code> về <code>0</code>.<br>
          Tại <code>0.42 mol</code> (vượt qua mốc <code>0.35</code> một đoạn <code>0.07 mol</code>), lượng tủa đã bị hòa tan mất <code>0.07 mol</code>, còn lại <code>0.15 − 0.07 = 0.08 mol ⟹ 0.08 × 197 = 15.76 g</code>!</p>
        `,
        finalAnswerHtml: 'Khối lượng kết tủa <code>BaCO₃</code> thu được là <code>15.76 g</code>.',
        answerCalcHtml: '<code>n(OH⁻) = 0.50 mol ⟹ n(CO₃²⁻) = 0.50 − 0.42 = 0.08 mol &lt; 0.15 ⟹ m = 0.08 × 197 = 15.76 g</code>.',
        answerVerifyHtml: 'Kiểm tra bảo toàn điện tích dung dịch sau lọc kết tủa: cation gồm <code>0.20 mol Na⁺</code> và <code>0.07 mol Ba²⁺</code> còn lại (tổng điện dương <code>0.20 + 2 × 0.07 = 0.34 mol</code>); anion gồm <code>0.34 mol HCO₃⁻</code> (điện âm <code>0.34 mol</code>, khớp tuyệt đối!).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Quên bước so sánh min(n(Ba²⁺), n(CO₃²⁻)) hoặc tính nhầm M(BaCO₃) = 197</div><p>Nếu đề cho <code>n(CO₂) = 0.30 mol</code>, công thức vẫn cho <code>n(CO₃²⁻) = 0.50 − 0.30 = 0.20 mol</code>, nhưng vì <code>n(Ba²⁺)</code> chỉ có <code>0.15 mol</code> nên kết tủa chỉ đạt <code>0.15 mol</code> (đang ở đáy nhỏ đi ngang của hình thang)! Luôn viết bước chốt <code>n(↓) = min(n(Ba²⁺), n(CO₃²⁻))</code> để không bao giờ sập bẫy đoạn phẳng.</p>`
      },

      exam3: {
        title: 'Nhỏ Rất Từ Từ Từng Giọt HCl Vào Hỗn Hợp Muối Na₂CO₃ & NaHCO₃',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa PTNK & KHTN',
        twistSummary: 'Phản ứng nối tiếp 2 giai đoạn: H⁺ bắt buộc chuyển toàn bộ CO₃²⁻ thành HCO₃⁻ (chưa có khí) rồi phần H⁺ còn dư mới đẩy khí CO₂ thoát ra.',
        answerUnit: 'mol',
        answerTolerance: { value: 0.15, relTol: 0.005, absTol: 0.002 },
        answerPlaceholder: 'Nhập số mol khí CO₂ thoát ra (mol)...',
        acceptedAnswers: ['0.15', '3/20'],
        statementHtml: `
          <p>Nhỏ rất từ từ từng giọt dung dịch chứa <code>0.35 mol</code> axit <code>HCl</code> vào cốc đựng dung dịch hỗn hợp gồm <code>0.20 mol</code> <code>Na₂CO₃</code> và <code>0.15 mol</code> <code>NaHCO₃</code> (vừa nhỏ vừa khuấy đều liên tục). Sau khi nhỏ hết lượng axit <code>HCl</code> trên, thu được <code>n</code> mol khí <code>CO₂</code> thoát ra khỏi dung dịch (bỏ qua độ tan của <code>CO₂</code> trong nước).</p>
          <p>Tính số mol khí <code>CO₂</code> (<code>n</code>, theo đơn vị <code>mol</code>) thoát ra.</p>
        `,
        hints: [
          'Khi nhỏ rất từ từ axit <code>H⁺</code> vào vùng đang dư <code>CO₃²⁻</code>, những giọt <code>H⁺</code> đầu tiên <b>chưa thể</b> tạo ngay khí <code>CO₂</code>! Chúng bị <code>CO₃²⁻</code> bắt giữ ở nấc 1: <code>H⁺ + CO₃²⁻ ⟶ HCO₃⁻</code>.',
          'Tính lượng <code>H⁺</code> tiêu tốn hết cho nấc 1 để biến toàn bộ <code>0.20 mol CO₃²⁻</code> thành <code>HCO₃⁻</code>. Sau nấc 1, còn lại bao nhiêu mol <code>H⁺</code> và tổng cộng trong cốc có bao nhiêu mol <code>HCO₃⁻</code>?',
          'Cho phần <code>H⁺</code> còn dư phản ứng tiếp ở nấc 2: <code>H⁺ + HCO₃⁻ ⟶ CO₂↑ + H₂O</code> để tìm số mol khí <code>CO₂</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Ion <code>CO₃²⁻</code> là bazơ mạnh hơn hẳn <code>HCO₃⁻</code>. Ngay cả nếu một giọt axit cục bộ lỡ sinh ra một phân tử <code>CO₂</code>, phân tử <code>CO₂</code> đó khi bơi qua đám đông <code>CO₃²⁻</code> xung quanh sẽ bị bắt lại ngay lập tức (<code>CO₂ + CO₃²⁻ + H₂O ⟶ 2HCO₃⁻</code>)! Vì vậy trên đồ thị <code>n(CO₂↑)</code> theo <code>n(H⁺)</code> luôn có <b>đoạn trễ không thoát khí</b> dài đúng bằng <code>n(CO₃²⁻)</code>!</p>
          <ol>
            <li><b>Nấc 1 (Đoạn trễ không có khí):</b> Tiêu tốn <code>0.20 mol H⁺</code> cho <code>0.20 mol CO₃²⁻</code> ⇒ Tổng <code>n(HCO₃⁻) = 0.15 + 0.20 = 0.35 mol</code>; <code>n(H⁺<sub>còn</sub>) = 0.35 − 0.20 = 0.15 mol</code>.</li>
            <li><b>Nấc 2 (Thoát khí tỉ lệ 1 : 1):</b> <code>0.15 mol H⁺</code> còn lại tác dụng với <code>0.35 mol HCO₃⁻</code> (dư) ⇒ Sinh đúng <code>0.15 mol CO₂↑</code>!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Giai đoạn 1 — Chuyển hóa toàn bộ CO₃²⁻ thành HCO₃⁻, chưa thoát khí):</b></p>
          <div class="math-block">H⁺ + CO₃²⁻ ${H.rxn('')} HCO₃⁻</div>
          <p>Vì <code>n(H⁺)<sub>đầu</sub> = 0.35 mol &gt; n(CO₃²⁻) = 0.20 mol</code> nên nấc 1 xảy ra hoàn toàn. Sau nấc 1:</p>
          <ul>
            <li>Lượng <code>H⁺</code> còn dư chuyển sang nấc 2: <code>0.35 − 0.20 = 0.15 mol</code>.</li>
            <li>Tổng lượng <code>HCO₃⁻</code> có trong cốc: <code>0.15 (ban đầu) + 0.20 (mới sinh) = 0.35 mol</code>.</li>
          </ul>
          <p><b>Bước 2 (Giai đoạn 2 — Giải phóng khí CO₂):</b></p>
          <div class="math-block">H⁺ + HCO₃⁻ ${H.rxn('')} CO₂↑ + H₂O</div>
          <p>Do <code>n(H⁺<sub>còn</sub>) = 0.15 mol &lt; n(HCO₃⁻<sub>tổng</sub>) = 0.35 mol</code> nên <code>H⁺</code> hết, số mol khí thoát ra là <code>n(CO₂) = 0.15 mol</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Công thức đồ thị dịch pha khi H⁺ hết):</b> Kiểm tra tổng <code>H⁺</code> cần để giải phóng hết sạch cacbon là <code>2 × 0.20 + 1 × 0.15 = 0.55 mol &gt; 0.35 mol</code> (chứng tỏ <code>H⁺</code> thiếu, muối còn dư) và <code>0.35 &gt; 0.20</code> (đã qua đoạn trễ). Áp dụng thẳng công thức nhánh dốc <code>1 : 1</code>: <code>n(CO₂) = n(H⁺) − n(CO₃²⁻) = 0.35 − 0.20 = 0.15 mol</code>!</p>
        `,
        finalAnswerHtml: 'Số mol khí <code>CO₂</code> thoát ra khỏi dung dịch là <code>0.15 mol</code>.',
        answerCalcHtml: '<code>n(CO₂) = n(H⁺) − n(CO₃²⁻) = 0.35 − 0.20 = 0.15 mol</code>.',
        answerVerifyHtml: 'Dung dịch cuối cùng còn <code>0.35 − 0.15 = 0.20 mol NaHCO₃</code> và <code>0.35 mol NaCl</code>; bảo toàn Na: <code>0.20 + 0.35 = 0.55 = 2(0.20) + 0.15</code>; bảo toàn C: <code>0.20 + 0.15 (khí) = 0.35</code>!',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Viết nhầm Na₂CO₃ + 2HCl → CO₂ ngay từ đầu hoặc nhầm với thứ tự đổ ngược lại</div><p>Nếu viết <code>Na₂CO₃ + 2HCl</code> xảy ra trước (cho <code>0.175 mol CO₂</code>) hoặc cho phản ứng đồng thời (cho <code>~0.223 mol CO₂</code>) là sai bản chất thực nghiệm! Cụm từ <b>"nhỏ rất từ từ axit vào muối"</b> là dấu hiệu bắt buộc của cơ chế 2 nấc nối tiếp.</p>`
      },

      exam4: {
        title: 'Đối Chiếu Đảo Chiều Nhỏ Từ Từ: Axit Vào Muối vs Muối Vào Axit',
        exam: 'Đề Thi HSG Hóa 9 Cấp Thành Phố & Tuyển Sinh Chuyên KHTN',
        twistSummary: 'Giải mã ẩn số mol muối từ Thí nghiệm 1 (cơ chế nối tiếp) rồi tính lượng khí CO₂ ở Thí nghiệm 2 khi đảo thứ tự đổ (cơ chế đồng thời theo tỉ lệ mol cố định).',
        answerUnit: 'mol',
        answerTolerance: { value: 0.18, relTol: 0.005, absTol: 0.002 },
        answerPlaceholder: 'Nhập số mol khí CO₂ thoát ra ở Thí nghiệm 2 (mol)...',
        acceptedAnswers: ['0.18', '9/50'],
        statementHtml: `
          <p>Dung dịch <code>X</code> chứa <code>a</code> mol <code>K₂CO₃</code> và <code>0.08 mol</code> <code>KHCO₃</code>. Thực hiện hai thí nghiệm độc lập với cùng lượng dung dịch <code>X</code> như trên và cùng lượng dung dịch chứa <code>0.30 mol</code> <code>HCl</code>:</p>
          <ul>
            <li><b>Thí nghiệm 1:</b> Nhỏ rất từ từ từng giọt dung dịch chứa <code>0.30 mol</code> <code>HCl</code> vào dung dịch <code>X</code> (khuấy đều) đến hết thì thu được <code>0.14 mol</code> khí <code>CO₂</code>; thêm tiếp dung dịch <code>Ba(OH)₂</code> vào dung dịch sau phản ứng vẫn thấy xuất hiện kết tủa trắng.</li>
            <li><b>Thí nghiệm 2:</b> Đảo ngược thứ tự — nhỏ rất từ từ từng giọt dung dịch <code>X</code> vào cốc đựng sẵn dung dịch chứa <code>0.30 mol</code> <code>HCl</code> (khuấy đều) đến hết thì thu được <code>y</code> mol khí <code>CO₂</code>.</li>
          </ul>
          <p>Tính giá trị <code>y</code> (số mol khí <code>CO₂</code> thoát ra ở Thí nghiệm 2, theo đơn vị <code>mol</code>).</p>
        `,
        hints: [
          'Ở Thí nghiệm 1, chi tiết "thêm tiếp <code>Ba(OH)₂</code> vẫn có kết tủa trắng" khẳng định trong dung dịch sau TN1 vẫn còn dư <code>HCO₃⁻</code>, tức là <code>0.30 mol HCl</code> đã phản ứng hết! Áp dụng ngay <code>n(CO₂)₁ = n(H⁺) − a</code> để tìm <code>a</code>.',
          'Ở Thí nghiệm 2 (nhỏ từ từ <code>X</code> vào biển axit <code>HCl</code> đang rất dư!): mỗi giọt dung dịch <code>X</code> rơi xuống đều bị <code>H⁺</code> dư tấn công tạo khí <code>CO₂</code> <b>ngay lập tức</b> cho cả hai muối đồng thời theo đúng tỉ lệ mol <code>a : 0.08</code> của chúng trong <code>X</code>!',
          'Đặt phần dung dịch <code>X</code> đã phản ứng tới lúc vừa hết <code>0.30 mol HCl</code> là <code>k</code> (<code>0 &lt; k &lt; 1</code>): giải phương trình bảo toàn <code>H⁺</code> là <code>2(ak) + 1(0.08k) = 0.30</code> để tìm <code>k</code> rồi suy ra <code>y</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Đây là bài toán phân biệt đẳng cấp rõ nhất trong đề thi vào 10 Chuyên Hóa: cùng hai lọ hóa chất y hệt nhau, chỉ cần <b>đổi tay cầm ống nhỏ giọt</b> là lượng bọt khí <code>CO₂</code> thay đổi hẳn!</p>
          <ol>
            <li><b>Thí nghiệm 1 (H⁺ vào X — nối tiếp):</b> <code>HCl</code> hết ⇒ <code>0.14 = 0.30 − a ⟹ a = 0.16 mol K₂CO₃</code> (tỉ lệ trong <code>X</code> là <code>0.16 : 0.08 = 2 : 1</code>).</li>
            <li><b>Thí nghiệm 2 (X vào H⁺ — đồng thời):</b> Cứ <code>2 mol CO₃²⁻</code> đi kèm <code>1 mol HCO₃⁻</code> rơi vào axit sẽ tiêu tốn <code>2(2) + 1(1) = 5 mol H⁺</code> và sinh <code>2 + 1 = 3 mol CO₂</code> ⇒ Với <code>0.30 mol H⁺</code> sinh ngay <code>(3/5) × 0.30 = 0.18 mol CO₂</code>!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Giải Thí nghiệm 1 tìm số mol K₂CO₃ ban đầu a):</b> Sau TN1 dung dịch tạo kết tủa với <code>Ba(OH)₂</code> chứng tỏ còn <code>HCO₃⁻</code> dư và <code>0.30 mol HCl</code> đã hết. Theo cơ chế nối tiếp 2 nấc:</p>
          <div class="math-block">n(CO₂)₁ = n(H⁺) − n(CO₃²⁻) ⟹ 0.14 = 0.30 − a ⟹ a = 0.16 mol</div>
          <p>(Kiểm tra: tổng <code>HCO₃⁻</code> sau nấc 1 là <code>0.16 + 0.08 = 0.24 &gt; 0.14</code>, còn dư <code>0.10 mol HCO₃⁻</code>, hoàn toàn tự nhất quán).</p>
          <p><b>Bước 2 (Giải Thí nghiệm 2 — Nhỏ từ từ X vào 0.30 mol HCl theo cơ chế đồng thời):</b> Mỗi giọt <code>X</code> rơi vào môi trường dư <code>H⁺</code> đều phản ứng trọn vẹn tạo khí ngay theo đúng tỉ lệ nồng độ trong <code>X</code>. Gọi <code>k</code> (<code>0 &lt; k ≤ 1</code>) là phần dung dịch <code>X</code> đã phản ứng khi <code>0.30 mol HCl</code> vừa hết:</p>
          <ul>
            <li><code>0.16k mol CO₃²⁻ + 0.32k mol H⁺ ⟶ 0.16k mol CO₂↑ + H₂O</code></li>
            <li><code>0.08k mol HCO₃⁻ + 0.08k mol H⁺ ⟶ 0.08k mol CO₂↑ + H₂O</code></li>
          </ul>
          <div class="math-block">n(H⁺) = 0.32k + 0.08k = 0.40k = 0.30 ⟹ k = 0.75</div>
          <p><b>Bước 3 (Tính lượng khí CO₂ thoát ra ở Thí nghiệm 2):</b></p>
          <div class="math-block">y = 0.16k + 0.08k = 0.24 × 0.75 = 0.18 mol</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tỉ số proton trung bình trên 1 phân tử cacbon trong X):</b> Trong dung dịch <code>X</code> có tổng <code>0.16 + 0.08 = 0.24 mol C</code>, để chuyển hóa hết thành <code>CO₂</code> cần <code>2(0.16) + 1(0.08) = 0.40 mol H⁺</code>. Tức là trung bình cứ tiêu thụ <code>0.40 mol H⁺</code> sinh ra <code>0.24 mol CO₂</code> (hệ số hiệu dụng <code>0.24 ÷ 0.40 = 3/5</code>). Vì ở TN2 có <code>0.30 &lt; 0.40</code> (<code>H⁺</code> hết) nên <code>y = (3/5) × 0.30 = 0.18 mol</code>!</p>
        `,
        finalAnswerHtml: 'Số mol khí <code>CO₂</code> thoát ra ở Thí nghiệm 2 là <code>y = 0.18 mol</code> (lớn hơn hẳn <code>0.14 mol</code> của Thí nghiệm 1!).',
        answerCalcHtml: '<code>a = 0.30 − 0.14 = 0.16 mol; k = 0.30 ÷ (2 × 0.16 + 0.08) = 0.75 ⟹ y = (0.16 + 0.08) × 0.75 = 0.18 mol</code>.',
        answerVerifyHtml: 'Thực nghiệm nhận biết không thuốc thử: chính nhờ <code>y = 0.18 &gt; 0.14</code> nên chỉ bằng thao tác đổi chiều nhỏ từ từ và quan sát tốc độ/thể tích bọt khí, ta có thể phân biệt lọ axit <code>HCl</code> với lọ muối <code>K₂CO₃</code> mà không cần quỳ tím!',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Quên kiểm tra k ≤ 1 ở Thí nghiệm 2 hoặc bỏ qua vai trò chốt nghiệm của Ba(OH)₂ ở Thí nghiệm 1</div><p>(1) Nếu không có dữ kiện tạo kết tủa với <code>Ba(OH)₂</code> sau TN1, phương trình TN1 còn nghiệm thứ hai là <code>HCl</code> dư (<code>a + 0.08 = 0.14 ⟹ a = 0.06</code>).<br>(2) Ở TN2, nếu đề cho lượng <code>HCl ≥ 0.40 mol</code> (dư axit) thì phải khóa trần <code>k = 1</code> (tối đa chỉ thoát hết <code>0.24 mol CO₂</code>).</p>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 204: ĐỒ THỊ KẾT TỦA LƯỠNG TÍNH Al(OH)₃ & BẢO TOÀN ĐIỆN TÍCH
       ====================================================================== */
    {
      id: 204,
      grade: 2,
      domain: 'analyt',
      curriculumRank: 4,
      traditions: ['vn', 'ru_eu'],
      topic: 'Dạng 4: Đồ Thị Kết Tủa Lưỡng Tính Al(OH)₃ & Bảo Toàn Điện Tích',
      shortTitle: 'Đồ Thị Kết Tủa Lưỡng Tính Al(OH)₃ & Bảo Toàn Điện Tích',
      title: 'Đồ Thị Tam Giác Lệch 3 : 1 Khi Nhỏ Kiềm NaOH Vào Dung Dịch Muối AlCl₃',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa KHTN & Chuyên ĐHSP',
      stars: 4,
      vizId: 'chem_204_al3graph',
      vizTitle: 'Đồ Thị Kết Tủa Lưỡng Tính Al(OH)₃ Theo n(OH⁻) / n(H⁺) & Cân Bằng Điện Tích Ion',
      vizGuideHtml: 'Kéo thanh trượt số mol NaOH (hoặc HCl) nhỏ vào cốc để quan sát đồ thị tam giác lệch 3 : 1 (hoặc 1 : 3) và sự hòa tan kết tủa keo trắng Al(OH)₃.',
      answerUnit: 'mol',
      answerTolerance: { value: 0.65, relTol: 0.005, absTol: 0.005 },
      answerPlaceholder: 'Nhập số mol NaOH đã dùng ở nhánh hòa tan kết tủa (mol)...',
      acceptedAnswers: ['0.65', '13/20'],
      statementHtml: `
        <p>Nhỏ từ từ dung dịch <code>NaOH</code> vào cốc đựng dung dịch chứa <code>0.20 mol</code> <code>AlCl₃</code> khuấy đều liên tục. Khi kết tủa keo trắng <code>Al(OH)₃</code> đạt cực đại rồi bị hòa tan bớt một phần (tạo muối aluminat tan <code>NaAlO₂</code>), người ta dừng nhỏ <code>NaOH</code>, lọc lấy phần kết tủa còn lại rửa sạch và làm khô nhẹ cân được <code>11.7 g</code> <code>Al(OH)₃</code>. Cho nguyên tử khối: <code>H = 1, O = 16, Na = 23, Al = 27, Cl = 35.5</code>.</p>
        <p>Tính số mol <code>NaOH</code> (theo đơn vị <code>mol</code>) đã nhỏ vào cốc.</p>
      `,
      hints: [
        'Phân tử khối của <code>Al(OH)₃</code> là <code>27 + 3 × 17 = 78 g/mol</code> ⇒ Số mol kết tủa còn lại là <code>11.7 ÷ 78 = 0.15 mol</code>.',
        'Chú ý độ dốc hai sườn của đồ thị <code>Al(OH)₃</code> <b>không đối xứng</b>: cần <code>3 OH⁻</code> mới tạo được <code>1 Al(OH)₃↓</code>, nhưng chỉ cần thêm <code>1 OH⁻</code> là đã hòa tan mất <code>1 Al(OH)₃↓</code>!',
        'Áp dụng công thức nhánh phải (lượng kiềm lớn nhất): <code>n(OH⁻) = 4 × n(Al³⁺) − n(↓)</code>, hoặc dùng Bảo toàn Điện tích cho dung dịch lọc chứa <code>Na⁺, Cl⁻, AlO₂⁻</code>!'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Để biến toàn bộ <code>1 mol Al³⁺</code> thành ion tan <code>AlO₂⁻</code> (hay <code>[Al(OH)₄]⁻</code>) cần tổng cộng <code>4 mol OH⁻</code>. Nếu vẫn còn sót lại <code>n(↓)</code> mol kết tủa <code>Al(OH)₃</code> chưa bị hòa tan lên mức <code>4</code>, nghĩa là lượng <code>OH⁻</code> đã dùng đang thiếu đúng <code>n(↓)</code> mol nữa mới chạm mốc <code>4 × n(Al³⁺)</code>!</p>
        <ol>
          <li><b>Bước mở khóa 1:</b> <code>n(↓) = 11.7 ÷ 78 = 0.15 mol</code>.</li>
          <li><b>Bước mở khóa 2:</b> Nhánh hòa tan bớt kết tủa: <code>n(OH⁻) = 4 × 0.20 − 0.15 = 0.80 − 0.15 = 0.65 mol</code>!</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Công thức đồ thị 3 : 1 ★',
          title: 'Xác định tọa độ trên nhánh hòa tan Al(OH)₃ + OH⁻ → AlO₂⁻ + 2H₂O',
          bodyHtml: `
            <p><b>Bước 1 (Tính số mol kết tủa Al(OH)₃ còn lại):</b> Với <code>M(Al(OH)₃) = 78 g/mol</code>:</p>
            <div class="math-block">n(Al(OH)₃↓) = ${H.frac('11.7', '78')} = 0.15 mol &nbsp;&nbsp;(&lt; n<sub>max</sub> = 0.20 mol)</div>
            <p><b>Bước 2 (Phân tích hai giai đoạn nối tiếp ở nhánh kiềm hòa tan một phần kết tủa):</b></p>
            <ul>
              <li>Tạo kết tủa cực đại: <code>Al³⁺ + 3OH⁻ ⟶ Al(OH)₃↓</code> (tiêu tốn <code>3 × 0.20 = 0.60 mol OH⁻</code> tạo <code>0.20 mol ↓</code>).</li>
              <li>Hòa tan bớt <code>0.20 − 0.15 = 0.05 mol</code> kết tủa: <code>Al(OH)₃ + OH⁻ ⟶ AlO₂⁻ + 2H₂O</code> (tiêu tốn thêm <code>0.05 mol OH⁻</code>).</li>
            </ul>
            <p><b>Bước 3 (Cộng tổng số mol NaOH đã dùng):</b></p>
            <div class="math-block">n(NaOH) = 0.60 + 0.05 = 0.65 mol &nbsp;&nbsp;(khớp công thức 4n<sub>Al³⁺</sub> − n<sub>↓</sub>)</div>
          `
        },
        {
          tab: 'Cách 2: Bảo toàn điện tích dung dịch',
          title: 'Phương pháp vạn năng không cần nhớ công thức đồ thị',
          bodyHtml: `
            <p><b>Bước 1 (Liệt kê các ion tồn tại trong dung dịch sau khi lọc bỏ 0.15 mol Al(OH)₃):</b></p>
            <ul>
              <li>Bảo toàn Cl: <code>n(Cl⁻) = 3 × 0.20 = 0.60 mol</code>.</li>
              <li>Bảo toàn Al: <code>n(AlO₂⁻) = 0.20 − 0.15 = 0.05 mol</code>.</li>
              <li>Cation duy nhất trong dung dịch là <code>Na⁺</code> (vì <code>Al³⁺</code> đã hết khi có mặt <code>AlO₂⁻</code>).</li>
            </ul>
            <p><b>Bước 2 (Bảo toàn điện tích cho dung dịch trung hòa):</b></p>
            <div class="math-block">n(Na⁺) = n(Cl⁻) + n(AlO₂⁻) = 0.60 + 0.05 = 0.65 mol ⟹ n(NaOH) = 0.65 mol</div>
          `
        }
      ],
      finalAnswerHtml: 'Số mol <code>NaOH</code> đã nhỏ vào cốc là <code>0.65 mol</code>.',
      answerCalcHtml: '<code>n(↓) = 11.7 ÷ 78 = 0.15 mol ⟹ n(NaOH) = 4 × 0.20 − 0.15 = 0.65 mol</code>.',
      answerVerifyHtml: 'Tại nhánh trái (kiềm thiếu), để được <code>0.15 mol</code> kết tủa chỉ cần <code>3 × 0.15 = 0.45 mol NaOH</code>; tại đỉnh cực đại cần <code>0.60 mol</code>; tại nhánh phải cần <code>0.65 mol</code> (tự nhất quán 100%).',
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Nhiều bạn áp nhầm công thức tam giác cân của bài <code>CO₂</code> sang bài <code>Al³⁺</code> (lấy <code>2 × 0.60 − 0.15 = 1.05</code>)! Hãy nhớ đồ thị <code>Al³⁺ + OH⁻</code> là <b>tam giác lệch tỉ lệ đáy <code>3 : 1</code></b> (tăng chậm từ <code>0 → 3a</code>, tan rất nhanh từ <code>3a → 4a</code>)!</p>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Phương pháp <b>Bảo toàn Điện tích</b> cho dung dịch lọc sau phản ứng là chiếc chìa khóa vàng giải gọn mọi bài toán hỗn hợp 2–3 axit trộn với 2–3 muối nhôm/kẽm và 2–3 bazơ mà không bao giờ sợ nhớ nhầm công thức!</p>`,

      exam2: {
        title: 'Nhỏ Từ Từ NaOH Vào Hỗn Hợp Axit HCl & Muối AlCl₃ (Đồ Thị Dịch Trục)',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa Hà Nội – Ams & PTNK',
        twistSummary: 'Có thêm đoạn trễ trên trục hoành do OH⁻ phải trung hòa hết axit mạnh H⁺ trước khi bắt đầu kết tủa Al³⁺.',
        answerUnit: 'mL',
        answerTolerance: { value: 370, relTol: 0.005, absTol: 0.5 },
        answerPlaceholder: 'Nhập thể tích V lớn nhất của dung dịch NaOH 2.0 M (mL)...',
        acceptedAnswers: ['370'],
        statementHtml: `
          <p>Nhỏ từ từ dung dịch <code>NaOH</code> nồng độ <code>2.0 M</code> vào cốc đựng dung dịch hỗn hợp chứa <code>0.12 mol</code> <code>HCl</code> và <code>0.18 mol</code> <code>AlCl₃</code>. Để sau phản ứng thu được đúng <code>0.10 mol</code> kết tủa <code>Al(OH)₃</code> đồng thời thể tích dung dịch <code>NaOH</code> đã dùng đạt giá trị <b>lớn nhất</b>, người ta cần nhỏ vào cốc <code>V</code> mL dung dịch <code>NaOH</code> <code>2.0 M</code>.</p>
          <p>Tính thể tích <code>V</code> (theo đơn vị <code>mL</code>) của dung dịch <code>NaOH</code> <code>2.0 M</code> cần dùng.</p>
        `,
        hints: [
          'Khi nhỏ <code>OH⁻</code> vào hỗn hợp chứa cả <code>H⁺</code> và <code>Al³⁺</code>, phản ứng trung hòa <code>H⁺ + OH⁻ ⟶ H₂O</code> luôn được ưu tiên xảy ra hoàn toàn trước tiên (tiêu tốn <code>0.12 mol OH⁻</code>)!',
          'Để thể tích <code>NaOH</code> đạt giá trị <b>lớn nhất</b> mà vẫn còn <code>0.10 mol</code> kết tủa, điểm dừng phải nằm ở nhánh phải (nhánh hòa tan một phần kết tủa cực đại).',
          'Cộng lượng <code>OH⁻</code> trung hòa axit với <code>4 × n(Al³⁺) − n(↓)</code> (hoặc bảo toàn điện tích dung dịch lọc chứa <code>Na⁺, Cl⁻, AlO₂⁻</code>), sau đó chia cho <code>2.0 M</code> đổi ra <code>mL</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Sự có mặt của <code>0.12 mol HCl</code> chỉ đơn giản là <b>tịnh tiến toàn bộ đồ thị tam giác lệch 3 : 1 sang bên phải</b> một đoạn đúng bằng <code>0.12 mol</code> trên trục <code>n(OH⁻)</code>! Còn nếu nhìn bằng Bảo toàn Điện tích dung dịch cuối, bạn thậm chí không cần chia giai đoạn!</p>
          <ol>
            <li><b>Bảo toàn điện tích siêu tốc:</b> Tổng <code>n(Cl⁻) = 0.12 + 3(0.18) = 0.66 mol</code>; ở nhánh cực đại <code>NaOH</code>, nhôm tan tồn tại dạng <code>AlO₂⁻</code> với <code>n(AlO₂⁻) = 0.18 − 0.10 = 0.08 mol</code> ⇒ <code>n(Na⁺) = 0.66 + 0.08 = 0.74 mol</code>.</li>
            <li><b>Đổi ra thể tích mL:</b> <code>V = (0.74 ÷ 2.0) × 1000 = 370 mL</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính số mol NaOH lớn nhất theo phương pháp Bảo toàn Điện tích):</b> Khi lượng <code>NaOH</code> dùng là lớn nhất để còn <code>0.10 mol Al(OH)₃↓</code>, toàn bộ <code>H⁺</code> và <code>Al³⁺</code> tự do đã hết, phần nhôm tan chuyển thành <code>AlO₂⁻</code>:</p>
          <div class="math-block">n(AlO₂⁻) = n(Al³⁺)<sub>đầu</sub> − n(Al(OH)₃↓) = 0.18 − 0.10 = 0.08 mol</div>
          <p>Tổng số mol ion <code>Cl⁻</code> không đổi trong dung dịch là <code>n(Cl⁻) = 0.12 + 3 × 0.18 = 0.66 mol</code>. Bảo toàn điện tích cho dung dịch gồm <code>Na⁺, Cl⁻, AlO₂⁻</code>:</p>
          <div class="math-block">n(NaOH)<sub>max</sub> = n(Na⁺) = n(Cl⁻) + n(AlO₂⁻) = 0.66 + 0.08 = 0.74 mol</div>
          <p><b>Bước 2 (Tính thể tích dung dịch NaOH 2.0 M theo mL):</b></p>
          <div class="math-block">V = ${H.frac('0.74 mol', '2.0 mol/L')} = 0.37 L = 370 mL</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Cộng theo công thức đồ thị tịnh tiến):</b><br>
          <code>n(OH⁻)<sub>max</sub> = n(H⁺) + 4 × n(Al³⁺) − n(↓) = 0.12 + 4 × 0.18 − 0.10 = 0.12 + 0.72 − 0.10 = 0.74 mol ⟹ V = 370 mL</code>.<br>
          (Đối chiếu: giá trị nhỏ nhất ở nhánh trái sẽ là <code>n(OH⁻)<sub>min</sub> = 0.12 + 3 × 0.10 = 0.42 mol ⟹ 210 mL</code>).</p>
        `,
        finalAnswerHtml: 'Thể tích lớn nhất của dung dịch <code>NaOH</code> <code>2.0 M</code> cần dùng là <code>370 mL</code>.',
        answerCalcHtml: '<code>n(OH⁻)<sub>max</sub> = 0.12 + 4(0.18) − 0.10 = 0.74 mol ⟹ V = (0.74 ÷ 2.0) × 1000 = 370 mL</code>.',
        answerVerifyHtml: 'Kiểm tra từng chặng: <code>0.12 mol</code> trung hòa <code>HCl</code> + <code>0.54 mol</code> tạo <code>0.18 mol ↓</code> cực đại + <code>0.08 mol</code> hòa tan bớt <code>0.08 mol ↓</code> = <code>0.74 mol NaOH</code> (còn đúng <code>0.10 mol ↓</code>).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Quên cộng lượng NaOH trung hòa HCl (0.12 mol) hoặc tính nhầm nhánh nhỏ nhất (210 mL)</div><p>Nhiều bạn áp máy móc <code>4n(Al³⁺) − n(↓) = 0.62 mol</code> mà quên mất <code>0.12 mol HCl</code> đứng chắn ở cửa đầu tiên! Nhờ kiểm chứng bằng <b>Bảo toàn Điện tích</b> (<code>n(Cl⁻) = 0.66</code>), bạn sẽ phát hiện ngay <code>0.62 &lt; 0.66</code> là bất khả thi!</p>`
      },

      exam3: {
        title: 'Đồ Thị Tam Giác Đảo Lệch 1 : 3 Khi Nhỏ Axit HCl Vào NaOH & NaAlO₂',
        exam: 'Đề HSG Hóa 9 Cấp Tỉnh & Chuyên Lam Sơn Thanh Hóa',
        twistSummary: 'Đảo ngược hệ: cần 1 H⁺ để kết tủa 1 AlO₂⁻ thành Al(OH)₃↓, nhưng cần tới 3 H⁺ để hòa tan 1 Al(OH)₃↓ về Al³⁺!',
        answerUnit: 'mol',
        answerTolerance: { value: 0.58, relTol: 0.005, absTol: 0.004 },
        answerPlaceholder: 'Nhập số mol HCl lớn nhất thỏa mãn (mol)...',
        acceptedAnswers: ['0.58', '29/50'],
        statementHtml: `
          <p>Nhỏ từ từ dung dịch axit <code>HCl</code> vào cốc đựng dung dịch hỗn hợp gồm <code>0.10 mol</code> <code>NaOH</code> và <code>0.24 mol</code> <code>NaAlO₂</code>. Ban đầu chưa có kết tủa (do <code>H⁺</code> trung hòa <code>OH⁻</code> tự do), sau đó kết tủa keo trắng <code>Al(OH)₃</code> tăng nhanh lên cực đại rồi tan dần trong axit <code>HCl</code> dư tạo muối <code>AlCl₃</code>. Biết sau khi dừng nhỏ axit, thu được đúng <code>12.48 g</code> kết tủa <code>Al(OH)₃</code> và lượng <code>HCl</code> đã dùng là <b>lớn nhất</b>. Cho nguyên tử khối: <code>H = 1, O = 16, Na = 23, Al = 27, Cl = 35.5</code>.</p>
          <p>Tính số mol <code>HCl</code> lớn nhất (theo đơn vị <code>mol</code>) đã nhỏ vào cốc.</p>
        `,
        hints: [
          'Tính số mol kết tủa còn lại: <code>n(Al(OH)₃) = 12.48 ÷ 78 = 0.16 mol</code> (nhỏ hơn kết tủa cực đại <code>0.24 mol</code>).',
          'Cẩn thận sự đảo ngược tỉ lệ <code>1 : 3</code> so với bài muối nhôm! Ở đây: tạo tủa chỉ cần <code>1 H⁺</code> (<code>H⁺ + AlO₂⁻ + H₂O ⟶ Al(OH)₃↓</code>), nhưng hòa tan <code>1 mol</code> tủa cần tới <b><code>3 H⁺</code></b> (<code>Al(OH)₃ + 3H⁺ ⟶ Al³⁺ + 3H₂O</code>)!',
          'Áp dụng Bảo toàn Điện tích cho dung dịch cuối ở nhánh axit hòa tan tủa (chứa <code>Na⁺, Al³⁺, Cl⁻</code>) hoặc công thức <code>n(H⁺)<sub>max</sub> = n(OH⁻) + 4n(AlO₂⁻) − 3n(↓)</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Để biến toàn bộ <code>1 mol AlO₂⁻</code> vượt qua trạng thái kết tủa sang hẳn <code>1 mol Al³⁺</code> cũng cần tổng cộng <code>1 + 3 = 4 mol H⁺</code>. Nhưng mỗi mol kết tủa <code>Al(OH)₃</code> còn chưa tan đã giúp tiết kiệm được <b><code>3 mol H⁺</code></b> (chứ không phải <code>1 mol</code>!), nên hệ số trước <code>n(↓)</code> ở nhánh phải là <code>−3n(↓)</code>!</p>
          <ol>
            <li><b>Bảo toàn điện tích kiểm chứng không thể nhầm:</b> Trong dung dịch sau lọc tủa có <code>n(Na⁺) = 0.10 + 0.24 = 0.34 mol</code> và <code>n(Al³⁺) = 0.24 − 0.16 = 0.08 mol</code>.</li>
            <li><b>Cân bằng điện âm Cl⁻:</b> <code>n(HCl) = n(Cl⁻) = n(Na⁺) + 3 × n(Al³⁺) = 0.34 + 3 × 0.08 = 0.58 mol</code>!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính số mol kết tủa thu được và lượng kết tủa đã bị hòa tan):</b></p>
          <div class="math-block">n(Al(OH)₃↓) = ${H.frac('12.48', '78')} = 0.16 mol ⟹ n(Al(OH)₃<sub>bị hòa tan</sub>) = 0.24 − 0.16 = 0.08 mol</div>
          <p><b>Bước 2 (Cộng số mol H⁺ qua 3 giai đoạn nối tiếp để đạt lượng HCl lớn nhất):</b></p>
          <ul>
            <li>Trung hòa kiềm tự do: <code>H⁺ + OH⁻ ⟶ H₂O</code> (tiêu tốn <code>0.10 mol H⁺</code>).</li>
            <li>Tạo kết tủa cực đại: <code>H⁺ + AlO₂⁻ + H₂O ⟶ Al(OH)₃↓</code> (tiêu tốn <code>0.24 mol H⁺</code> tạo <code>0.24 mol ↓</code>).</li>
            <li>Hòa tan bớt <code>0.08 mol</code> kết tủa: <code>Al(OH)₃ + 3H⁺ ⟶ Al³⁺ + 3H₂O</code> (tiêu tốn <code>3 × 0.08 = 0.24 mol H⁺</code>).</li>
          </ul>
          <div class="math-block">n(HCl)<sub>max</sub> = 0.10 + 0.24 + 0.24 = 0.58 mol</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Bảo toàn điện tích dung dịch lọc):</b> Dung dịch sau khi lọc <code>0.16 mol Al(OH)₃↓</code> chứa <code>n(Na⁺) = 0.10 + 0.24 = 0.34 mol</code>, <code>n(Al³⁺) = 0.24 − 0.16 = 0.08 mol</code> và anion duy nhất <code>Cl⁻</code>. Bảo toàn điện tích: <code>n(Cl⁻) = 1 × 0.34 + 3 × 0.08 = 0.58 mol ⟹ n(HCl) = 0.58 mol</code>!</p>
        `,
        finalAnswerHtml: 'Số mol <code>HCl</code> lớn nhất thỏa mãn bài toán là <code>0.58 mol</code>.',
        answerCalcHtml: '<code>n(↓) = 0.16 mol ⟹ n(H⁺)<sub>max</sub> = 0.10 + 4(0.24) − 3(0.16) = 1.06 − 0.48 = 0.58 mol</code>.',
        answerVerifyHtml: 'Kiểm tra nhánh trái (<code>HCl</code> nhỏ nhất): <code>n(H⁺)<sub>min</sub> = 0.10 + 1 × 0.16 = 0.26 mol</code>; đỉnh cực đại tại <code>0.34 mol</code>; chạm đáy tan sạch tủa tại <code>0.10 + 4(0.24) = 1.06 mol</code>.',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Quên hệ số 3 trước n(↓) trong công thức nhánh phải của muối aluminat</div><p>Rất nhiều học sinh nhớ mang máng công thức <code>4a − n(↓)</code> của bài <code>Al³⁺ + OH⁻</code> rồi bê nguyên sang bài <code>AlO₂⁻ + H⁺</code> (tính nhầm <code>0.10 + 0.96 − 0.16 = 0.90 mol</code>)! Hãy đối xứng hóa trong đầu:<br>• <code>Al³⁺ + OH⁻</code>: nhánh trái <code>3n(↓)</code>, nhánh phải <code>4n(Al³⁺) − 1n(↓)</code>.<br>• <code>AlO₂⁻ + H⁺</code>: nhánh trái <code>1n(↓)</code>, nhánh phải <code>4n(AlO₂⁻) − 3n(↓)</code>!</p>`
      },

      exam4: {
        title: 'Kết Tủa Kép BaSO₄ Bền & Al(OH)₃ Lưỡng Tính Khi Trộn Ba(OH)₂ Với Al₂(SO₄)₃',
        exam: 'Đề Vào 10 Chuyên Hóa KHTN & Trường Phái Mendeleev Nga',
        twistSummary: 'Tách độc lập hai cặp phản ứng ion song song: Ba²⁺ + SO₄²⁻ tạo kết tủa vĩnh cửu không tan trong kiềm, còn Al³⁺ + OH⁻ tạo kết tủa lưỡng tính tan một phần.',
        answerUnit: 'g',
        answerTolerance: { value: 76.14, relTol: 0.005, absTol: 0.1 },
        answerPlaceholder: 'Nhập tổng khối lượng kết tủa thu được (g)...',
        acceptedAnswers: ['76.14'],
        statementHtml: `
          <p>Trộn dung dịch chứa <code>0.10 mol</code> <code>Al₂(SO₄)₃</code> với dung dịch chứa <code>0.36 mol</code> <code>Ba(OH)₂</code>, khuấy đều cho tới khi các phản ứng xảy ra hoàn toàn. Lọc lấy toàn bộ phần kết tủa không tan, rửa sạch và làm khô ở nhiệt độ thấp (không làm phân hủy nhiệt <code>Al(OH)₃</code>) thì thu được <code>m</code> gam chất rắn khan. Cho nguyên tử khối: <code>H = 1, O = 16, Al = 27, S = 32, Ba = 137</code>.</p>
          <p>Tính tổng khối lượng kết tủa <code>m</code> (theo đơn vị <code>g</code>) thu được.</p>
        `,
        hints: [
          'Đừng viết phương trình phân tử nối tiếp dễ nhầm chất dư! Hãy tách toàn bộ hai chất ban đầu ra 4 loại ion độc lập: <code>Al³⁺</code> (<code>0.20 mol</code>), <code>SO₄²⁻</code> (<code>0.30 mol</code>), <code>Ba²⁺</code> (<code>0.36 mol</code>) và <code>OH⁻</code> (<code>0.72 mol</code>)!',
          'Xét cặp kết tủa thứ nhất <code>Ba²⁺ + SO₄²⁻ ⟶ BaSO₄↓</code> (<code>M = 233</code>): kết tủa này <b>bền vững tuyệt đối</b>, không bao giờ tan lại trong kiềm dư! So sánh <code>0.36</code> với <code>0.30</code> để tìm <code>n(BaSO₄↓)</code>.',
          'Xét cặp kết tủa thứ hai giữa <code>0.20 mol Al³⁺</code> và <code>0.72 mol OH⁻</code>: tỉ số <code>0.72 ÷ 0.20 = 3.6 ∈ (3, 4)</code> nên kết tủa <code>Al(OH)₃</code> (<code>M = 78</code>) bị hòa tan một phần! Cộng khối lượng hai kết tủa lại.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Sức mạnh của phương pháp <i>Ion thu gọn</i> tỏa sáng rực rỡ ở bài toán kết tủa kép này: hai kênh phản ứng <code>(Ba²⁺, SO₄²⁻)</code> và <code>(Al³⁺, OH⁻)</code> diễn ra độc lập hoàn toàn với nhau và kết quả cuối cùng được khóa chặt bằng Bảo toàn Điện tích dung dịch lọc!</p>
          <ol>
            <li><b>Kênh sunfat bền:</b> <code>n(BaSO₄↓) = min(0.36, 0.30) = 0.30 mol ⟹ 69.90 g</code>.</li>
            <li><b>Kênh hiđroxit lưỡng tính:</b> <code>n(Al(OH)₃↓) = 4(0.20) − 0.72 = 0.08 mol ⟹ 6.24 g</code> ⇒ Tổng <code>m = 69.90 + 6.24 = 76.14 g</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Phân ly hoàn toàn các chất điện ly thành số mol từng ion):</b></p>
          <div class="math-block">0.10 mol Al₂(SO₄)₃ ⟶ 0.20 mol Al³⁺ + 0.30 mol SO₄²⁻</div>
          <div class="math-block">0.36 mol Ba(OH)₂ ⟶ 0.36 mol Ba²⁺ + 0.72 mol OH⁻</div>
          <p><b>Bước 2 (Tính lượng kết tủa BaSO₄ không tan trong kiềm):</b> Xét <code>Ba²⁺ + SO₄²⁻ ⟶ BaSO₄↓</code> (<code>M = 233 g/mol</code>). Vì <code>0.30 &lt; 0.36</code> nên <code>SO₄²⁻</code> hết:</p>
          <div class="math-block">n(BaSO₄↓) = 0.30 mol ⟹ m(BaSO₄) = 0.30 × 233 = 69.90 g</div>
          <p><b>Bước 3 (Tính lượng kết tủa Al(OH)₃ còn lại sau khi tan một phần):</b> Tỉ số <code>n(OH⁻) ÷ n(Al³⁺) = 0.72 ÷ 0.20 = 3.6</code> nằm giữa <code>3</code> và <code>4</code>:</p>
          <div class="math-block">n(Al(OH)₃↓) = 4 × n(Al³⁺) − n(OH⁻) = 4 × 0.20 − 0.72 = 0.08 mol ⟹ m(Al(OH)₃) = 0.08 × 78 = 6.24 g</div>
          <p><b>Bước 4 (Cộng tổng khối lượng hai kết tủa):</b> <code>m = 69.90 + 6.24 = 76.14 g</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Kiểm chứng qua dung dịch lọc Ba(AlO₂)₂ và Bảo toàn Khối lượng):</b> Sau khi tách <code>0.30 mol BaSO₄↓</code>, trong dung dịch còn lại <code>0.36 − 0.30 = 0.06 mol Ba²⁺</code>. Vì dung dịch ở nhánh phải chỉ còn một muối tan duy nhất là <code>Ba(AlO₂)₂</code> nên theo bảo toàn điện tích: <code>n(AlO₂⁻) = 2 × n(Ba²⁺<sub>còn</sub>) = 2 × 0.06 = 0.12 mol</code>! Suy ra lượng nhôm còn nằm trong kết tủa là <code>0.20 − 0.12 = 0.08 mol Al(OH)₃</code> ⇒ Tổng <code>m = 0.30 × 233 + 0.08 × 78 = 76.14 g</code>!</p>
        `,
        finalAnswerHtml: 'Tổng khối lượng kết tủa thu được là <code>76.14 g</code> (gồm <code>69.90 g BaSO₄</code> và <code>6.24 g Al(OH)₃</code>).',
        answerCalcHtml: '<code>m = 0.30 × 233 + (4 × 0.20 − 0.72) × 78 = 69.90 + 6.24 = 76.14 g</code>.',
        answerVerifyHtml: 'Đồ thị kết tủa tổng hợp của bài toán này không bao giờ giảm về <code>0</code> khi <code>Ba(OH)₂</code> dư vô hạn, mà giảm từ đỉnh cực đại (<code>69.90 + 0.20 × 78 = 85.50 g</code> tại <code>0.30 mol Ba(OH)₂</code>) xuống sàn nằm ngang cố định <code>69.90 g BaSO₄</code> từ mốc <code>0.40 mol Ba(OH)₂</code> trở đi!',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Quên kết tủa thứ hai BaSO₄ hoặc quên sự hòa tan một phần của Al(OH)₃</div><p>(1) Chỉ tính mỗi <code>Al(OH)₃</code> giống bài <code>NaOH + AlCl₃</code> mà quên mất <code>69.90 g BaSO₄</code>;<br>(2) Lấy nhầm <code>n(BaSO₄) = 0.36 mol</code> theo <code>Ba²⁺</code> thay vì chất thiếu <code>SO₄²⁻ (0.30 mol)</code>;<br>(3) Chú ý đề nói "làm khô ở nhiệt độ thấp", còn nếu đề nói <i>"nung kết tủa đến khối lượng không đổi ở nhiệt độ cao"</i> thì <code>2Al(OH)₃ ⟶ Al₂O₃ + 3H₂O</code> phải tính theo <code>Al₂O₃</code>!</p>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 205: BIỆN LUẬN ESTE – CHẤT BÉO & XÀ PHÒNG HÓA
       ====================================================================== */
    {
      id: 205,
      grade: 2,
      domain: 'org',
      curriculumRank: 5,
      traditions: ['vn', 'uk_eu'],
      topic: 'Dạng 5: Biện Luận Este – Chất Béo & Bảo Toàn Khối Lượng Xà Phòng Hóa',
      shortTitle: 'Biện Luận Este – Chất Béo & Bảo Toàn Khối Lượng Xà Phòng Hóa',
      title: 'Biện Luận Cấu Tạo Este Đơn Chức C₄H₈O₂ Qua Chất Rắn Khan Xà Phòng Hóa',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa KHTN & ĐHSP',
      stars: 3,
      vizId: 'chem_205_ester',
      vizTitle: 'Bản Đồ Cắt Liên Kết Este / Triglixerit & Cân Bằng Khối Lượng Xà Phòng Hóa',
      vizGuideHtml: 'Kéo thanh trượt chọn đồng phân este hoặc tiến độ đun nóng với dung dịch NaOH để quan sát vị trí đứt liên kết acyl – oxi và cân bằng khối lượng muối – ancol.',
      answerUnit: 'g/mol',
      answerTolerance: { value: 46, relTol: 0.005, absTol: 0.1 },
      answerPlaceholder: 'Nhập phân tử khối của ancol thu được (g/mol)...',
      acceptedAnswers: ['46'],
      statementHtml: `
        <p>Đun nóng hoàn toàn <code>13.2 g</code> một este no, đơn chức, mạch hở <code>E</code> có công thức phân tử <code>C₄H₈O₂</code> với dung dịch chứa <code>0.20 mol</code> <code>NaOH</code> (lấy dư). Sau khi phản ứng xà phòng hóa kết thúc, chưng cất tách hết ancol đơn chức bay hơi và cô cạn phần dung dịch còn lại thu được <code>14.3 g</code> chất rắn khan. Cho nguyên tử khối: <code>H = 1, C = 12, O = 16, Na = 23</code>.</p>
        <p>Tính phân tử khối của ancol đơn chức thu được từ phản ứng thủy phân este <code>E</code> (theo đơn vị <code>g/mol</code>).</p>
      `,
      hints: [
        'Phân tử khối của este <code>C₄H₈O₂</code> là <code>4 × 12 + 8 × 1 + 2 × 16 = 88 g/mol</code> ⇒ Số mol este <code>E</code> đem phản ứng là <code>13.2 ÷ 88 = 0.15 mol</code>.',
        'Chú ý chữ vàng: <b>"chất rắn khan"</b> (<code>14.3 g</code>) không chỉ có một mình muối cacboxylat <code>RCOONa</code>, mà còn chứa cả phần <code>NaOH</code> còn dư chưa phản ứng!',
        'Dùng Định luật Bảo toàn Khối lượng <code>m(E) + m(NaOH<sub>ban đầu</sub>) = m(rắn khan) + m(ancol)</code> để tìm thẳng khối lượng ancol rồi chia cho <code>0.15 mol</code>!'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Phản ứng xà phòng hóa este đơn chức mạch hở của ancol luôn xảy ra một chiều theo tỉ lệ <code>1 : 1</code>: <code>RCOOR' + NaOH ⟶ RCOONa + R'OH</code> (không sinh ra nước tự do!). Khi cô cạn, toàn bộ <code>RCOONa</code> và <code>NaOH</code> dư nằm gọn trong "chất rắn khan", còn ancol bay sang phần hơi ngưng tụ.</p>
        <ol>
          <li><b>Bước mở khóa 1:</b> <code>n(ancol) = n(E) = 13.2 ÷ 88 = 0.15 mol</code>.</li>
          <li><b>Bước mở khóa 2:</b> Bảo toàn khối lượng tổng thể: <code>m(ancol) = 13.2 + 0.20 × 40 − 14.3 = 6.9 g ⟹ M(ancol) = 6.9 ÷ 0.15 = 46 g/mol</code> (<code>C₂H₅OH</code>)!</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Bảo toàn khối lượng 1 dòng ★',
          title: 'Gộp chung muối và NaOH dư trong 14.3 g chất rắn khan để tìm thẳng ancol',
          bodyHtml: `
            <p><b>Bước 1 (Tính số mol este E và khối lượng NaOH ban đầu):</b> Với <code>M(C₄H₈O₂) = 88 g/mol</code>:</p>
            <div class="math-block">n(E) = ${H.frac('13.2', '88')} = 0.15 mol &nbsp;&nbsp;;&nbsp;&nbsp; m(NaOH<sub>đầu</sub>) = 0.20 × 40 = 8.0 g</div>
            <p>Vì <code>E</code> là este đơn chức mạch hở và <code>0.15 &lt; 0.20</code> nên este hết, <code>n(ancol) = n(E) = 0.15 mol</code>.</p>
            <p><b>Bước 2 (Bảo toàn khối lượng tìm khối lượng và phân tử khối ancol):</b></p>
            <div class="math-block">m(E) + m(NaOH<sub>đầu</sub>) = m<sub>rắn khan</sub> + m(ancol) ⟹ m(ancol) = 13.2 + 8.0 − 14.3 = 6.9 g</div>
            <div class="math-block">M(ancol) = ${H.frac('6.9', '0.15')} = 46 g/mol &nbsp;(ancol etylic C₂H₅OH)</div>
          `
        },
        {
          tab: 'Cách 2: Tách muối RCOONa tìm gốc R',
          title: 'Trừ lượng NaOH dư để giải mã công thức cấu tạo CH₃COOC₂H₅',
          bodyHtml: `
            <p><b>Bước 1 (Tách khối lượng muối RCOONa khỏi 14.3 g rắn khan):</b> Lượng <code>NaOH</code> phản ứng là <code>0.15 mol</code> ⇒ <code>n(NaOH<sub>dư</sub>) = 0.20 − 0.15 = 0.05 mol</code> (<code>2.0 g</code>). Khối lượng muối nguyên chất là <code>m(RCOONa) = 14.3 − 2.0 = 12.3 g</code>.</p>
            <p><b>Bước 2 (Xác định gốc axit R và suy ra gốc ancol R'):</b> <code>M(RCOONa) = 12.3 ÷ 0.15 = 82 g/mol ⟹ M(R) = 82 − 67 = 15</code> (<code>−CH₃</code>). Vì <code>E</code> có tổng <code>4</code> nguyên tử C (<code>CH₃−COO−R'</code>) nên <code>R'</code> là <code>−C₂H₅</code> ⇒ Ancol là <code>C₂H₅OH</code> có <code>M = 46 g/mol</code>.</p>
          `
        }
      ],
      finalAnswerHtml: 'Ancol thu được là ancol etylic (<code>C₂H₅OH</code>) có phân tử khối bằng <code>46 g/mol</code> (este <code>E</code> là etyl axetat <code>CH₃COOC₂H₅</code>).',
      answerCalcHtml: '<code>n(E) = 0.15 mol; m(ancol) = 13.2 + 8.0 − 14.3 = 6.9 g ⟹ M = 6.9 ÷ 0.15 = 46 g/mol</code>.',
      answerVerifyHtml: 'Kiểm tra chất rắn khan: <code>0.15 mol CH₃COONa (12.3 g) + 0.05 mol NaOH dư (2.0 g) = 14.3 g</code> (khớp 100%).',
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Sai lầm chết người nhất là quên lượng <code>NaOH</code> còn dư trong chất rắn khan, đem chia thẳng <code>14.3 ÷ 0.15 = 95.33</code> rồi kết luận đề sai! Hãy luôn phân biệt hai cụm từ trong đề thi: <b>"m gam muối"</b> (chỉ tính <code>RCOONa</code>) khác hoàn toàn với <b>"m gam chất rắn khan"</b> (gồm <code>RCOONa + NaOH dư</code>)!</p>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Mẹo so sánh khối lượng nhanh trong 2 giây: khi biến <code>RCOOR'</code> thành <code>RCOONa</code>, gốc <code>R'</code> bị thay bằng <code>Na (23)</code>. Vì khối lượng muối thực (<code>12.3 g</code>) <b>nhỏ hơn</b> khối lượng este (<code>13.2 g</code>), suy ra ngay gốc <code>R'</code> phải nặng hơn <code>23</code> (tức <code>M(R') &gt; 23 ⟹ C₂H₅</code> hoặc <code>C₃H₇</code>)!</p>`,

      exam2: {
        title: 'Bảo Toàn Khối Lượng Xà Phòng Hóa Chất Béo Triglixerit Tạo Glixerol',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa Hà Nội – Ams & PTNK',
        twistSummary: 'Mỗi phân tử chất béo là một trieste của glixerol nên phản ứng với kiềm theo hệ số tỉ lượng 1 Triglixerit : 3 NaOH : 1 Glixerol!',
        answerUnit: 'g',
        answerTolerance: { value: 45.9, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập khối lượng muối xà phòng khan thu được (g)...',
        acceptedAnswers: ['45.9', '45.90', '459/10'],
        statementHtml: `
          <p>Đun nóng hoàn toàn <code>44.5 g</code> một chất béo trung tính tinh khiết <code>X</code> (triglixerit, không lẫn axit béo tự do) với một lượng vừa đủ dung dịch <code>NaOH</code>. Sau khi phản ứng xà phòng hóa kết thúc hoàn toàn, thu được <code>4.60 g</code> glixerol (<code>C₃H₅(OH)₃</code>) và <code>m</code> gam muối natri của axit béo (xà phòng khan). Cho nguyên tử khối: <code>H = 1, C = 12, O = 16, Na = 23</code>.</p>
          <p>Tính khối lượng muối xà phòng khan <code>m</code> (theo đơn vị <code>g</code>) thu được.</p>
        `,
        hints: [
          'Tính phân tử khối của glixerol <code>C₃H₅(OH)₃</code>: <code>3 × 12 + 8 × 1 + 3 × 16 = 92 g/mol</code> ⇒ Tính số mol glixerol thu được.',
          'Viết phương trình tổng quát xà phòng hóa triglixerit: <code>(RCOO)₃C₃H₅ + 3NaOH ⟶ 3RCOONa + C₃H₅(OH)₃</code>. Chú ý tỉ lệ vàng: <code>n(NaOH) = 3 × n(glixerol)</code>!',
          'Áp dụng Định luật Bảo toàn Khối lượng: <code>m<sub>muối</sub> = m<sub>chất béo</sub> + m(NaOH) − m<sub>glixerol</sub></code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Dù chất béo <code>X</code> được tạo từ 1 loại axit béo hay trộn lẫn 3 gốc axit béo khác nhau (<code>R₁, R₂, R₃</code>), khung xương của nó luôn là trieste của glixerol nên tỉ lệ mol phản ứng bất biến là <code>1 : 3 : 3 : 1</code>!</p>
          <ol>
            <li><b>Từ glixerol suy ra NaOH vừa đủ:</b> <code>n(glixerol) = 4.60 ÷ 92 = 0.050 mol ⟹ n(NaOH) = 3 × 0.050 = 0.150 mol</code> (<code>6.00 g</code>).</li>
            <li><b>Bảo toàn khối lượng:</b> <code>m = 44.5 + 6.00 − 4.60 = 45.9 g</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính số mol glixerol và số mol NaOH phản ứng vừa đủ):</b> Phân tử khối <code>M(C₃H₅(OH)₃) = 92 g/mol</code>:</p>
          <div class="math-block">n(glixerol) = ${H.frac('4.60', '92')} = 0.050 mol</div>
          <p>Theo sơ đồ xà phòng hóa triglixerit <code>(RCOO)₃C₃H₅ + 3NaOH ${H.rxn('t°')} 3RCOONa + C₃H₅(OH)₃</code>:</p>
          <div class="math-block">n(NaOH) = 3 × n(glixerol) = 3 × 0.050 = 0.150 mol ⟹ m(NaOH) = 0.150 × 40 = 6.00 g</div>
          <p><b>Bước 2 (Bảo toàn khối lượng tìm khối lượng muối xà phòng khan):</b></p>
          <div class="math-block">m<sub>muối</sub> = m<sub>chất béo</sub> + m(NaOH) − m(glixerol) = 44.5 + 6.00 − 4.60 = 45.9 g</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tăng giảm khối lượng &amp; Nhận diện công thức Tristearin):</b><br>
          • <i>Theo tăng giảm khối lượng:</i> Cứ <code>1 mol</code> chất béo thay <code>1</code> gốc <code>−C₃H₅</code> (<code>M = 41</code>) bằng <code>3</code> nguyên tử <code>Na</code> (<code>3 × 23 = 69</code>) làm khối lượng muối tăng thêm <code>69 − 41 = 28 g/mol</code>! Vậy <code>m<sub>muối</sub> = 44.5 + 28 × 0.050 = 44.5 + 1.4 = 45.9 g</code>!<br>
          • <i>Nhận diện chất thật:</i> <code>M(X) = 44.5 ÷ 0.050 = 890 g/mol</code> chính là tristearin <code>(C₁₇H₃₅COO)₃C₃H₅</code> tạo <code>0.150 mol C₁₇H₃₅COONa (M = 306) = 45.9 g</code>.</p>
        `,
        finalAnswerHtml: 'Khối lượng muối xà phòng khan thu được là <code>45.9 g</code>.',
        answerCalcHtml: '<code>n(glixerol) = 0.050 mol; n(NaOH) = 0.150 mol ⟹ m = 44.5 + 0.150 × 40 − 4.60 = 45.9 g</code>.',
        answerVerifyHtml: 'Kiểm tra công thức tăng giảm khối lượng cực nhanh: <code>44.5 + 28 × 0.050 = 45.9 g</code> (khớp tuyệt đối!).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Quên nhân hệ số 3 cho NaOH hoặc nhớ sai phân tử khối glixerol (M = 92)</div><p>Nếu quên hệ số <code>3</code> của trieste (lấy <code>n(NaOH) = 0.050 mol</code> như este đơn chức) sẽ tính sai ra <code>41.9 g</code>; còn nếu đếm thiếu H trong <code>C₃H₅(OH)₃</code> (<code>C₃H₈O₃</code> có <code>M = 92</code>) thì hỏng ngay từ bước đầu tiên!</p>`
      },

      exam3: {
        title: 'Đếm Đầy Đủ Đồng Phân Đơn Chức Mạch Hở Tác Dụng Với NaOH Của C₄H₈O₂',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa ĐHSP & UK Organic Structure',
        twistSummary: 'Phân loại có hệ thống cả hai họ chức năng cùng phản ứng với NaOH là Axit cacboxylic và Este để không bỏ sót đồng phân nhánh.',
        answerUnit: 'đồng phân',
        answerPlaceholder: 'Nhập tổng số đồng phân cấu tạo thỏa mãn...',
        acceptedAnswers: ['6'],
        statementHtml: `
          <p>Xét tất cả các hợp chất hữu cơ <b>đơn chức, mạch hở</b> có cùng công thức phân tử <code>C₄H₈O₂</code> có khả năng phản ứng hóa học với dung dịch <code>NaOH</code> đun nóng.</p>
          <p>Hỏi có tất cả bao nhiêu đồng phân cấu tạo thỏa mãn điều kiện trên?</p>
        `,
        hints: [
          'Hợp chất hữu cơ đơn chức, mạch hở có <code>2</code> nguyên tử oxi và phản ứng được với dung dịch <code>NaOH</code> đun nóng gồm <b>hai loại nhóm chức</b> nào? (Đừng chỉ đếm mỗi este mà quên axit cacboxylic!).',
          'Với họ <b>Axit cacboxylic</b> <code>C₃H₇−COOH</code>: gốc ankyl <code>−C₃H₇</code> có mấy cách sắp xếp mạch cacbon (mạch thẳng propyl vs mạch nhánh isopropyl)?',
          'Với họ <b>Este</b> <code>R₁−COO−R₂</code> (lưu ý bắt buộc <code>R₂</code> chứa ít nhất 1 cacbon, còn <code>R₁</code> có thể là nguyên tử <code>H−</code> của este fomat!): hãy tăng dần số cacbon của phần axit từ <code>1C → 2C → 3C</code>.'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Độ bất bão hòa của <code>C₄H₈O₂</code> là <code>k = (2 × 4 + 2 − 8) ÷ 2 = 1</code>. Vì nhóm chức <code>−COOH</code> hoặc <code>−COO−</code> đã chứa sẵn <code>1</code> liên kết đôi <code>C=O</code>, nên toàn bộ mạch hiđrocacbon còn lại là mạch <b>no hoàn toàn</b>! Cách đếm không bao giờ trùng lặp là tách 2 họ rồi trượt vách ngăn nhóm <code>−COO−</code> từ trái sang phải.</p>
          <ol>
            <li><b>Họ Axit cacboxylic (<code>C₃H₇−COOH</code>):</b> Gốc <code>−C₃H₇</code> có <code>2</code> đồng phân ⇒ <b>2 axit</b>.</li>
            <li><b>Họ Este (<code>R₁−COO−R₂</code>, <code>R₂ ≠ H</code>):</b> Fomat <code>H−COO−C₃H₇</code> (<code>2</code>) + Axetat <code>CH₃−COO−C₂H₅</code> (<code>1</code>) + Propionat <code>C₂H₅−COO−CH₃</code> (<code>1</code>) ⇒ <b>4 este</b> ⇒ Tổng cộng <code>2 + 4 = 6</code> đồng phân!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính độ bất bão hòa và phân loại nhóm chức):</b> Với <code>C₄H₈O₂</code>, độ bất bão hòa <code>k = (8 + 2 − 8) ÷ 2 = 1</code>. Hợp chất đơn chức, mạch hở tác dụng với dung dịch <code>NaOH</code> gồm <b>axit cacboxylic no đơn chức</b> và <b>este no đơn chức</b>.</p>
          <p><b>Bước 2 (Đếm các đồng phân Axit cacboxylic R−COOH):</b> Viết dưới dạng <code>C₃H₇−COOH</code>, gốc <code>−C₃H₇</code> có 2 cấu tạo:</p>
          <ul>
            <li>(1) <code>CH₃−CH₂−CH₂−COOH</code> (axit butanoic)</li>
            <li>(2) <code>(CH₃)₂CH−COOH</code> (axit 2-metylpropanoic)</li>
          </ul>
          <p><b>Bước 3 (Đếm các đồng phân Este R₁−COO−R₂ với R₂ ≠ H):</b> Tăng dần số C bên trái nhóm <code>−COO−</code>:</p>
          <ul>
            <li>(3) <code>H−COO−CH₂−CH₂−CH₃</code> (propyl fomat)</li>
            <li>(4) <code>H−COO−CH(CH₃)₂</code> (isopropyl fomat)</li>
            <li>(5) <code>CH₃−COO−CH₂−CH₃</code> (etyl axetat)</li>
            <li>(6) <code>CH₃−CH₂−COO−CH₃</code> (metyl propionat)</li>
          </ul>
          <p>Tổng cộng có <code>2 + 4 = 6</code> đồng phân cấu tạo thỏa mãn.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Quy tắc đếm nhanh số gốc ankyl no 1, 1, 2, 4, 8):</b> Số cấu tạo của các gốc ankyl <code>CH₃−, C₂H₅−, C₃H₇−</code> lần lượt là <code>1, 1, 2</code>.<br>
          • Ghép thành <code>R₁−COO−R₂</code> (tổng 3 cacbon trong <code>R₁ + R₂</code>, cho phép <code>R₁ = H</code> ứng với 0 cacbon có <code>1</code> cách):<br>
          <code>(0C, 3C): 1 × 2 = 2</code>; <code>(1C, 2C): 1 × 1 = 1</code>; <code>(2C, 1C): 1 × 1 = 1</code>; <code>(3C, 0C tức axit): 2 × 1 = 2</code>.<br>
          Tổng số đồng phân = <code>2 + 1 + 1 + 2 = 6</code> (công thức tổng quát cho <code>C<sub>n</sub>H<sub>2n</sub>O₂</code> tác dụng <code>NaOH</code> với <code>2 ≤ n ≤ 4</code> là <code>2<sup>n−1</sup> + 2<sup>n−3</sup></code> hoặc riêng số este là <code>2<sup>n−2</sup> = 4</code>)!</p>
        `,
        finalAnswerHtml: 'Có tất cả <code>6</code> đồng phân cấu tạo đơn chức, mạch hở của <code>C₄H₈O₂</code> tác dụng được với <code>NaOH</code> (2 axit + 4 este).',
        answerCalcHtml: '<code>2</code> đồng phân axit (<code>C₃H₇COOH</code>) + <code>4</code> đồng phân este (<code>2</code> fomat + <code>1</code> axetat + <code>1</code> propionat) = <code>6</code>.',
        answerVerifyHtml: 'Kiểm tra loại trừ tạp chức: các chất như <code>HO−CH₂−CH₂−CH₂−CHO</code> (tạp chức ancol – anđehit) không phải hợp chất đơn chức và cũng không tạo muối với <code>NaOH</code> loãng.',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Quên 2 đồng phân axit cacboxylic (trả lời nhầm 4) hoặc đếm sót đồng phân nhánh isopropyl fomat</div><p>Khi đề bài nói <b>"hợp chất hữu cơ đơn chức tác dụng với NaOH"</b> (chứ không nói "este"), bạn bắt buộc phải tính cả <b>axit cacboxylic</b>! Ngược lại nếu đề nói <i>"tác dụng với NaOH nhưng không tác dụng với kim loại Na"</i> thì mới loại axit chỉ giữ lại 4 este.</p>`
      },

      exam4: {
        title: 'Đặc Sản Chuyên Hóa: Xà Phòng Hóa Este Của Phenol Tỉ Lệ 1 : 2 Với NaOH',
        exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa KHTN & HSG Tỉnh Lớp 9',
        twistSummary: 'Este của phenol tiêu tốn 2 mol NaOH trên 1 mol este để tạo ra HAI muối hữu cơ và 1 mol H₂O (bắt buộc trừ khối lượng nước khi tính chất rắn khan!).',
        answerUnit: 'g',
        answerTolerance: { value: 33.7, relTol: 0.005, absTol: 0.05 },
        answerPlaceholder: 'Nhập khối lượng chất rắn khan thu được (g)...',
        acceptedAnswers: ['33.7', '33.70', '337/10'],
        statementHtml: `
          <p>Hợp chất hữu cơ đơn chức <code>P</code> có công thức phân tử <code>C₈H₈O₂</code> (chứa vòng benzen thơm). Đun nóng hoàn toàn <code>0.15 mol</code> <code>P</code> với dung dịch chứa <code>0.40 mol</code> <code>NaOH</code> thấy có đúng <code>0.30 mol</code> <code>NaOH</code> đã tham gia phản ứng, thu được dung dịch chỉ chứa hai muối hữu cơ, nước và <code>0.10 mol</code> <code>NaOH</code> còn dư (không sinh ra ancol). Biết <code>P</code> không tham gia phản ứng tráng bạc với dung dịch <code>AgNO₃/NH₃</code>. Cô cạn hoàn toàn dung dịch sau phản ứng thu được <code>m</code> gam chất rắn khan. Cho nguyên tử khối: <code>H = 1, C = 12, O = 16, Na = 23</code>.</p>
          <p>Tính khối lượng chất rắn khan <code>m</code> (theo đơn vị <code>g</code>) thu được sau khi cô cạn.</p>
        `,
        hints: [
          'Vì sao một hợp chất <b>đơn chức</b> <code>C₈H₈O₂</code> lại phản ứng với <code>NaOH</code> theo tỉ lệ mol <code>0.30 : 0.15 = 2 : 1</code> và tạo ra <b>hai muối + nước</b>? Đó là dấu hiệu nhận diện độc quyền của <b>este của phenol</b> (<code>R−COO−C₆H₄R\'</code>)!',
          'Viết phương trình tổng quát: <code>R−COO−C₆H₄R\' + 2NaOH ⟶ RCOONa + R\'C₆H₄ONa + H₂O</code>. Chú ý có <b><code>1 mol H₂O</code></b> sinh ra cho mỗi mol este <code>P</code>!',
          'Dùng Bảo toàn Khối lượng: <code>m<sub>rắn khan</sub> = m(P) + m(NaOH<sub>ban đầu</sub>) − m(H₂O<sub>sinh ra</sub>)</code> (hoặc xác định chính xác công thức <code>CH₃COOC₆H₅</code> để cộng khối lượng hai muối và <code>NaOH</code> dư)!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Khi este của phenol bị cắt liên kết este bởi phân tử <code>NaOH</code> thứ nhất, mảnh rượu sinh ra lại có nhóm <code>−OH</code> gắn trực tiếp vào vòng benzen (tức là một <i>phenol</i> có tính axit yếu!). Phenol này phản ứng ngay lập tức với phân tử <code>NaOH</code> thứ hai tạo muối phenolat và giải phóng <b>1 phân tử <code>H₂O</code></b>!</p>
          <ol>
            <li><b>Giải mã cấu tạo duy nhất của P:</b> <code>C₈H₈O₂</code> là este của phenol và không tráng bạc (loại <code>HCOO−C₆H₄−CH₃</code>) ⇒ <code>P</code> duy nhất là phenyl axetat <code>CH₃−COO−C₆H₅</code> (<code>M = 136</code>).</li>
            <li><b>Bảo toàn khối lượng có trừ nước:</b> <code>m = 0.15 × 136 + 0.40 × 40 − 0.15 × 18 = 20.4 + 16.0 − 2.7 = 33.7 g</code>.</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Biện luận cấu tạo este của phenol P):</b> Tỉ lệ <code>n(NaOH<sub>pư</sub>) : n(P) = 0.30 : 0.15 = 2 : 1</code> đối với hợp chất đơn chức <code>C₈H₈O₂</code> không sinh ancol chứng tỏ <code>P</code> là este của phenol. Vì <code>P</code> không tráng bạc (không có gốc fomat <code>HCOO−</code>) nên <code>P</code> có cấu tạo duy nhất là <b>phenyl axetat</b> <code>CH₃COOC₆H₅</code> (<code>M = 136 g/mol</code>):</p>
          <div class="math-block">CH₃COOC₆H₅ + 2NaOH ${H.rxn('t°')} CH₃COONa + C₆H₅ONa + H₂O</div>
          <p><b>Bước 2 (Tính khối lượng chất rắn khan bằng Bảo toàn Khối lượng):</b> Số mol nước sinh ra từ phản ứng là <code>n(H₂O) = n(P) = 0.15 mol</code>. Khi cô cạn, toàn bộ hai muối và <code>NaOH</code> dư nằm trong chất rắn khan còn nước bay hơi:</p>
          <div class="math-block">m = m(P) + m(NaOH<sub>đầu</sub>) − m(H₂O) = 0.15 × 136 + 0.40 × 40 − 0.15 × 18 = 20.4 + 16.0 − 2.7 = 33.7 g</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Cộng trực tiếp từng thành phần trong chất rắn khan):</b> Chất rắn khan gồm 3 chất:<br>
          • <code>0.15 mol CH₃COONa</code> (<code>M = 82</code>): <code>0.15 × 82 = 12.3 g</code>.<br>
          • <code>0.15 mol C₆H₅ONa</code> (<code>M = 72 + 5 + 16 + 23 = 116</code>): <code>0.15 × 116 = 17.4 g</code>.<br>
          • <code>0.10 mol NaOH</code> dư (<code>M = 40</code>): <code>0.10 × 40 = 4.0 g</code>.<br>
          Cộng lại: <code>m = 12.3 + 17.4 + 4.0 = 33.7 g</code> (khớp tuyệt đối!).</p>
        `,
        finalAnswerHtml: 'Khối lượng chất rắn khan thu được sau khi cô cạn là <code>33.7 g</code>.',
        answerCalcHtml: '<code>m = 0.15 × 136 + 0.40 × 40 − 0.15 × 18 = 20.4 + 16.0 − 2.7 = 33.7 g</code>.',
        answerVerifyHtml: 'Kiểm tra hai cách độc lập: <code>12.3 (CH₃COONa) + 17.4 (C₆H₅ONa) + 4.0 (NaOH dư) = 33.7 g</code>.',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Quên trừ 0.15 mol H₂O sinh ra từ phản ứng của gốc phenol với NaOH (ra nhầm 36.4 g)</div><p>Đây là chiếc bẫy lừng danh trong mọi đề thi Chuyên Hóa và THPT Quốc gia: thấy không có ancol thoát ra nên nhiều thí sinh cộng luôn <code>m(este) + m(NaOH) = 20.4 + 16.0 = 36.4 g</code> mà quên mất phản ứng este phenol luôn đẻ ra <code>1 mol H₂O</code> bay hơi khi cô cạn!<br><i>Lưu ý phân biệt đồng phân C₈H₈O₂:</i> Benzyl fomat <code>HCOO−CH₂−C₆H₅</code> là <b>este của ancol thơm</b> nên chỉ phản ứng tỉ lệ <code>1 : 1</code> với <code>NaOH</code>, không phải este của phenol!</p>`
      }
    },

    /* ======================================================================
       CHUYÊN ĐỀ 206: MA TRẬN NHẬN BIẾT KHÔNG THUỐC THỬ NGOÀI & MUỐI NGẬM NƯỚC
       ====================================================================== */
    {
      id: 206,
      grade: 2,
      domain: 'lab',
      curriculumRank: 6,
      traditions: ['vn', 'ru_eu'],
      topic: 'Dạng 6: Ma Trận Nhận Biết Không Thuốc Thử Ngoài & Muối Ngậm Nước',
      shortTitle: 'Ma Trận Nhận Biết Không Thuốc Thử Ngoài & Muối Ngậm Nước',
      title: 'Ma Trận Phản Ứng Chéo 4 × 4 Nhận Biết Không Dùng Thuốc Thử Ngoài',
      exam: 'Đề Tuyển Sinh Vào 10 Chuyên Hóa KHTN & Trường Phái Mendeleev Nga',
      stars: 3,
      vizId: 'chem_206_ident',
      vizTitle: 'Bảng Ma Trận Ống Nghiệm Nhỏ Chéo (Khí ↑ / Kết Tủa ↓) & Lò TGA Muối Ngậm Nước',
      vizGuideHtml: 'Nhấp vào các ô giao nhau hoặc kéo thanh trượt bước thử nghiệm trên ma trận ống nghiệm để quan sát bọt khí sủi lên và màu kết tủa đặc trưng.',
      answerUnit: 'g/mol',
      answerPlaceholder: 'Nhập phân tử khối của chất tan trong ống nghiệm (I)...',
      acceptedAnswers: ['106'],
      statementHtml: `
        <p>Có 4 ống nghiệm mất nhãn đánh ký hiệu ngẫu nhiên <code>(I), (II), (III), (IV)</code> chứa riêng biệt 4 dung dịch không màu: <code>Na₂CO₃</code>, <code>HCl</code>, <code>BaCl₂</code> và <code>NaCl</code>. Không dùng thêm bất kỳ thuốc thử hay giấy chỉ thị nào từ bên ngoài, học sinh trích mẫu thử và nhỏ chéo từng cặp dung dịch vào nhau để lập <b>ma trận hiện tượng</b> <code>4 × 4</code>. Tổng kết kết quả của mỗi ống khi thử lần lượt với 3 ống còn lại:</p>
        <ul>
          <li>Ống <code>(I)</code>: có <b>1 lần sủi bọt khí không màu</b> (<code>↑</code>) và <b>1 lần xuất hiện kết tủa trắng</b> (<code>↓</code>).</li>
          <li>Ống <code>(II)</code>: chỉ có <b>1 lần sủi bọt khí không màu</b> (<code>↑</code>), không có kết tủa.</li>
          <li>Ống <code>(III)</code>: chỉ có <b>1 lần xuất hiện kết tủa trắng</b> (<code>↓</code>), không có khí.</li>
          <li>Ống <code>(IV)</code>: không có hiện tượng gì với cả 3 ống còn lại.</li>
        </ul>
        <p>Cho nguyên tử khối: <code>H = 1, C = 12, O = 16, Na = 23, Cl = 35.5, Ba = 137</code>.</p>
        <p>Tính phân tử khối của chất tan có trong ống nghiệm <code>(I)</code> (theo đơn vị <code>g/mol</code>).</p>
      `,
      hints: [
        'Hãy kẻ nhanh một bảng vuông 4 hàng × 4 cột ghi tên 4 chất <code>Na₂CO₃, HCl, BaCl₂, NaCl</code> ở lề ngoài và điền ký hiệu <code>↑</code> (khí), <code>↓</code> (kết tủa trắng), hoặc <code>—</code> (không hiện tượng) vào từng ô giao nhau!',
        'Trong 4 chất đã cho, chất nào vừa có gốc cacbonat để tạo khí <code>CO₂↑</code> với axit <code>HCl</code>, lại vừa tạo kết tủa trắng <code>BaCO₃↓</code> với muối bari <code>BaCl₂</code>?',
        'Xác định đúng công thức hóa học của chất trong ống <code>(I)</code> rồi tính phân tử khối <code>M</code> theo bảng nguyên tử khối đề cho.'
      ],
      thinkingHtml: `
        <p><b>Giải nghĩa bản chất từ gốc:</b> Nhận biết không dùng thuốc thử ngoài thực chất là bài toán <i>đồ thị bậc đỉnh</i> trong Hóa học: mỗi chất có một "chữ ký hiện tượng" (số lượng khí <code>↑</code> và số lượng kết tủa <code>↓</code>) khi giao tiếp với tập hợp các chất còn lại. Nếu các chữ ký đôi một khác nhau, cả 4 lọ được giải mã đồng thời ngay lập tức!</p>
        <ol>
          <li><b>Bước mở khóa 1:</b> Lập chữ ký hàng ngang cho 4 chất: <code>Na₂CO₃</code> có <code>(1↑, 1↓)</code>; <code>HCl</code> có <code>(1↑)</code>; <code>BaCl₂</code> có <code>(1↓)</code>; <code>NaCl</code> có <code>(0)</code>.</li>
          <li><b>Bước mở khóa 2:</b> Đối chiếu 1–1 suy ra ống <code>(I)</code> là <code>Na₂CO₃</code> ⇒ <code>M(Na₂CO₃) = 2 × 23 + 12 + 48 = 106 g/mol</code>.</li>
        </ol>
      `,
      solutions: [
        {
          tab: 'Cách 1: Ma trận phản ứng 4 × 4 ★',
          title: 'Lập bảng chữ ký hiện tượng đôi một của cả 4 dung dịch',
          bodyHtml: `
            <p><b>Bước 1 (Viết các phản ứng trao đổi ion có hiện tượng trong tập 4 chất):</b> Chỉ có đúng 2 cặp chất phản ứng sinh hiện tượng quan sát được bằng mắt thường:</p>
            <div class="math-block">Na₂CO₃ + 2HCl ${H.rxn('')} 2NaCl + CO₂↑ + H₂O &nbsp;&nbsp;(sủi bọt khí ↑)</div>
            <div class="math-block">Na₂CO₃ + BaCl₂ ${H.rxn('')} BaCO₃↓ + 2NaCl &nbsp;&nbsp;(kết tủa trắng ↓)</div>
            <p><b>Bước 2 (Tổng hợp chữ ký từng chất khi thử với 3 chất còn lại):</b></p>
            <ul>
              <li><code>Na₂CO₃</code>: tạo <code>1 ↑</code> (với <code>HCl</code>) và <code>1 ↓</code> (với <code>BaCl₂</code>) ⇒ Khớp chính xác ống <b><code>(I)</code></b>!</li>
              <li><code>HCl</code>: chỉ tạo <code>1 ↑</code> ⇒ Ống <code>(II)</code>.</li>
              <li><code>BaCl₂</code>: chỉ tạo <code>1 ↓</code> ⇒ Ống <code>(III)</code>.</li>
              <li><code>NaCl</code>: không hiện tượng ⇒ Ống <code>(IV)</code>.</li>
            </ul>
            <p><b>Bước 3 (Tính phân tử khối chất tan ống I):</b> <code>M(Na₂CO₃) = 2 × 23 + 12 + 3 × 16 = 106 g/mol</code>.</p>
          `
        },
        {
          tab: 'Cách 2: Đồ thị bậc tương tác ion',
          title: 'Nhận diện nút trung tâm duy nhất tham gia cả hai phản ứng',
          bodyHtml: `
            <p><b>Bước 1 (Phân tích tổng số hiện tượng toàn bảng):</b> Tổng chữ ký của 4 ống gồm hai dấu <code>↑</code> (thuộc 1 cặp tạo khí giữa ống <code>I</code> và ống <code>II</code>) và hai dấu <code>↓</code> (thuộc 1 cặp tạo tủa giữa ống <code>I</code> và ống <code>III</code>).</p>
            <p><b>Bước 2 (Chỉ định nút giao trung tâm):</b> Ống <code>(I)</code> là chất duy nhất nằm ở giao điểm của cả cặp tạo khí lẫn cặp tạo kết tủa. Trong 4 dung dịch, chỉ có ion <code>CO₃²⁻</code> của <code>Na₂CO₃</code> vừa phản ứng với <code>H⁺</code> vừa phản ứng với <code>Ba²⁺</code> ⇒ Ống <code>(I)</code> là <code>Na₂CO₃</code> (<code>M = 106 g/mol</code>).</p>
          `
        }
      ],
      finalAnswerHtml: 'Ống nghiệm <code>(I)</code> chứa dung dịch <code>Na₂CO₃</code> có phân tử khối chất tan bằng <code>106 g/mol</code>.',
      answerCalcHtml: '<code>Ống (I) = Na₂CO₃ ⟹ M = 2 × 23 + 12 + 3 × 16 = 46 + 12 + 48 = 106 g/mol</code>.',
      answerVerifyHtml: 'Kiểm tra tính đối xứng ma trận: số dấu <code>↑</code> trong cả bảng là số chẵn (<code>2</code>: ở <code>I</code> và <code>II</code>), số dấu <code>↓</code> cũng chẵn (<code>2</code>: ở <code>I</code> và <code>III</code>) — không mâu thuẫn!',
      trapHtml: `<div class="trap-title">⚠️ Sai lầm &amp; Bẫy thực nghiệm thường gặp</div><p>Nhiều học sinh quên mất chỉ số <code>2</code> của natri trong công thức <code>Na₂CO₃</code> (viết nhầm thành <code>NaCO₃</code> tính ra <code>83</code>) hoặc quên rằng đường chéo chính của ma trận (tự nhỏ một ống vào chính nó) không tính, dẫn tới đếm thiếu/thừa số hiện tượng.</p>`,
      mindsetHtml: `<p><b>Mở rộng &amp; Tổng quát hóa:</b> Khi hai chất khác nhau trong bảng ma trận vô tình có <b>cùng một chữ ký hàng ngang</b> (ví dụ cùng <code>1↑ + 1↓</code>), ta bước sang <i>Nhận biết bậc 2</i>: dùng chính một chất vừa nhận biết xong ở bước 1 (hoặc lọc lấy kết tủa sinh ra ở bước 1) làm "thuốc thử nội sinh" để phân biệt cặp trùng chữ ký!</p>`,

      exam2: {
        title: 'Giải Mã Chỉ Số Nước Kết Tinh Trong Tinh Thể Muối Epsom MgSO₄·nH₂O',
        exam: 'Lomonosov / Mendeleev Junior & Đề Vào 10 Chuyên Hóa ĐHSP',
        twistSummary: 'Dùng phép nung tách nước nhiệt trọng lượng (TGA) để xác định tỉ lệ mol giữa muối khan còn lại và hơi nước bay đi.',
        answerUnit: '',
        answerPlaceholder: 'Nhập giá trị số nguyên n trong MgSO₄·nH₂O...',
        acceptedAnswers: ['7'],
        statementHtml: `
          <p>Đặt <code>24.6 g</code> tinh thể muối magie sunfat ngậm nước tinh khiết có công thức <code>MgSO₄·nH₂O</code> (muối Epsom dùng trong y học) vào chén nung và sấy ở <code>250 °C</code> cho tới khi toàn bộ nước kết tinh bay hơi hết (nhưng muối sunfat chưa bị phân hủy nhiệt). Sau khi để nguội trong bình hút ẩm, cân lại thu được đúng <code>12.0 g</code> muối khan <code>MgSO₄</code>. Cho nguyên tử khối: <code>H = 1, O = 16, Mg = 24, S = 32</code>.</p>
          <p>Xác định giá trị số nguyên <code>n</code> trong công thức tinh thể <code>MgSO₄·nH₂O</code>.</p>
        `,
        hints: [
          'Độ giảm khối lượng sau khi sấy ở <code>250 °C</code> chính là khối lượng nước kết tinh đã tách ra: <code>m(H₂O) = 24.6 − 12.0 = 12.6 g</code>.',
          'Tính phân tử khối của muối khan <code>MgSO₄</code> (<code>24 + 32 + 64 = 120 g/mol</code>) để tìm số mol <code>MgSO₄</code>, đồng thời chia <code>12.6 g</code> cho <code>18</code> để tìm số mol <code>H₂O</code>.',
          'Chỉ số <code>n</code> chính là tỉ số mol <code>n(H₂O) ÷ n(MgSO₄)</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Trong tinh thể muối ngậm nước <code>MgSO₄·nH₂O</code>, các phân tử nước nằm ở những vị trí xác định trong ô mạng tinh thể (phối trí quanh ion <code>Mg²⁺</code> và liên kết hiđro với <code>SO₄²⁻</code>) nên tỉ lệ mol giữa nước kết tinh và muối khan là một <b>số nguyên xác định</b>.</p>
          <ol>
            <li><b>Tách hai thành phần khối lượng:</b> <code>m(MgSO₄) = 12.0 g ⟹ 0.10 mol</code>; <code>m(H₂O) = 24.6 − 12.0 = 12.6 g ⟹ 0.70 mol</code>.</li>
            <li><b>Lập tỉ số tỉ lượng tinh thể:</b> <code>n = 0.70 ÷ 0.10 = 7</code> (<code>MgSO₄·7H₂O</code>).</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính số mol muối khan MgSO₄ thu được sau khi sấy):</b> Với <code>M(MgSO₄) = 24 + 32 + 4 × 16 = 120 g/mol</code>:</p>
          <div class="math-block">n(MgSO₄) = ${H.frac('12.0', '120')} = 0.10 mol</div>
          <p><b>Bước 2 (Tính khối lượng và số mol H₂O kết tinh bay hơi):</b> Theo phản ứng tách nước <code>MgSO₄·nH₂O ${H.rxn('250 °C')} MgSO₄ + nH₂O↑</code>:</p>
          <div class="math-block">m(H₂O) = 24.6 − 12.0 = 12.6 g ⟹ n(H₂O) = ${H.frac('12.6', '18')} = 0.70 mol</div>
          <p><b>Bước 3 (Xác định chỉ số n):</b></p>
          <div class="math-block">n = ${H.frac('n(H₂O)', 'n(MgSO₄)')} = ${H.frac('0.70', '0.10')} = 7</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tính thẳng phân tử khối của tinh thể hidrat):</b> Vì <code>n(MgSO₄·nH₂O) = n(MgSO₄) = 0.10 mol</code> nên phân tử khối tinh thể là <code>M = 24.6 ÷ 0.10 = 246 g/mol</code>. Giải phương trình <code>120 + 18n = 246 ⟹ 18n = 126 ⟹ n = 7</code>.</p>
        `,
        finalAnswerHtml: 'Chỉ số nước kết tinh là <code>n = 7</code> (công thức muối Epsom là <code>MgSO₄·7H₂O</code>).',
        answerCalcHtml: '<code>n(MgSO₄) = 12.0 ÷ 120 = 0.10 mol; n(H₂O) = (24.6 − 12.0) ÷ 18 = 0.70 mol ⟹ n = 7</code>.',
        answerVerifyHtml: 'Phần trăm khối lượng nước kết tinh trong <code>MgSO₄·7H₂O</code> là <code>126 ÷ 246 ≈ 51.22%</code>, khớp với thực nghiệm <code>12.6 ÷ 24.6 ≈ 51.22%</code>!',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 2: Chia nhầm m(H₂O) cho tổng khối lượng hidrat 24.6 g khi lập tỉ lệ với M(MgSO₄)</div><p>Nếu lập tỉ lệ khối lượng trực tiếp thì phải ghép đúng cặp tương ứng: <code>12.0 ÷ 120 = 12.6 ÷ (18n)</code> (hoặc <code>24.6 ÷ (120 + 18n) = 12.0 ÷ 120</code>), tuyệt đối không đặt chéo <code>24.6 ÷ 120</code>!</p>`
      },

      exam3: {
        title: 'Nhận Biết Bậc 2 Năm Dung Dịch Mất Nhãn Không Dùng Thuốc Thử Ngoài',
        exam: 'Đề Thi HSG Hóa 9 & Tuyển Tập Ô Chữ Vô Cơ Trường Phái Nga',
        twistSummary: 'Khi hai lọ H₂SO₄ và Na₂CO₃ có chữ ký sơ cấp giống nhau (1↓ trắng + 1↑ không mùi), dùng chính kết tủa trắng sinh ra ở bước 1 để phá thế đối xứng!',
        answerUnit: 'g/mol',
        answerPlaceholder: 'Nhập phân tử khối của chất tan trong lọ (C)...',
        acceptedAnswers: ['98'],
        statementHtml: `
          <p>Có 5 lọ mất nhãn chứa riêng biệt 5 dung dịch không màu: <code>(NH₄)₂SO₄</code>, <code>Ba(OH)₂</code>, <code>NaOH</code>, <code>H₂SO₄</code> và <code>Na₂CO₃</code>. Học sinh tiến hành nhỏ chéo từng cặp dung dịch (có đun nhẹ) và ghi nhận:</p>
          <ul>
            <li>Lọ <code>(A)</code> tạo <b>1 lần vừa có kết tủa trắng vừa sủi khí mùi khai</b>, đồng thời tạo thêm <b>2 lần chỉ có kết tủa trắng</b>.</li>
            <li>Hai lọ <code>(B)</code> và <code>(C)</code> có bảng hiện tượng sơ cấp giống nhau: mỗi lọ đều tạo <b>1 lần kết tủa trắng</b> (khi nhỏ với lọ <code>A</code>) và <b>1 lần sủi bọt khí không mùi</b> (khi nhỏ với nhau).</li>
            <li>Để phân biệt <code>(B)</code> và <code>(C)</code> mà không dùng thuốc thử ngoài, học sinh lọc lấy phần kết tủa trắng tạo bởi cặp <code>(A) + (B)</code> rồi nhỏ tiếp dung dịch từ lọ <code>(C)</code> vào: thấy kết tủa đó sủi bọt khí tan ra đồng thời xuất hiện lớp kết tủa trắng mới bền vững!</li>
          </ul>
          <p>Cho nguyên tử khối: <code>H = 1, C = 12, N = 14, O = 16, Na = 23, S = 32, Ba = 137</code>.</p>
          <p>Tính phân tử khối của chất tan có trong lọ <code>(C)</code> (theo đơn vị <code>g/mol</code>).</p>
        `,
        hints: [
          'Trong 5 dung dịch, cặp duy nhất vừa sinh kết tủa trắng (<code>BaSO₄↓</code>) vừa sinh khí mùi khai (<code>NH₃↑</code>) là <code>Ba(OH)₂ + (NH₄)₂SO₄</code>! Lọ <code>(A)</code> còn tạo thêm 2 kết tủa trắng nữa (với <code>H₂SO₄</code> và <code>Na₂CO₃</code>) nên lọ <code>(A)</code> chắc chắn là <code>Ba(OH)₂</code>!',
          'Vậy hai lọ <code>(B), (C)</code> chính là cặp <code>{Na₂CO₃, H₂SO₄}</code>! Hai kết tủa trắng của chúng với <code>Ba(OH)₂</code> lần lượt là <code>BaCO₃↓</code> (tan được trong axit mạnh sủi khí <code>CO₂↑</code>!) và <code>BaSO₄↓</code> (không tan trong cả axit lẫn muối!).',
          'Vì kết tủa của <code>(A) + (B)</code> sủi bọt khí khi gặp dung dịch <code>(C)</code>, hãy kết luận lọ nào là <code>Na₂CO₃</code>, lọ nào là <code>H₂SO₄</code> và tính phân tử khối của lọ <code>(C)</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Đây là kỹ thuật <b>Nhận biết hai tầng (Self-Reagent Cascade)</b> đỉnh cao của trường phái Hóa phân tích Nga – Việt Nam: khi ma trận bậc 1 để lại một cặp chất "song sinh hiện tượng" (<code>H₂SO₄</code> và <code>Na₂CO₃</code>), ta lấy chính sản phẩm kết tủa bậc 1 (<code>BaCO₃</code> vs <code>BaSO₄</code>) thử chéo với hai lọ đó để phá vỡ tính đối xứng!</p>
          <ol>
            <li><b>Giải mã bậc 1:</b> <code>(A)</code> có <code>1(↓+↑khai) + 2(↓) ⟹ Ba(OH)₂</code>; cặp <code>{(B), (C)} = {Na₂CO₃, H₂SO₄}</code>.</li>
            <li><b>Phá đối xứng bậc 2:</b> Kết tủa của <code>(A) + (B)</code> tác dụng được với <code>(C)</code> sinh khí ⇒ Kết tủa đó là <code>BaCO₃</code> (nên <code>B = Na₂CO₃</code>) và dung dịch hòa tan nó là axit <code>(C) = H₂SO₄</code> (<code>M = 98 g/mol</code>)!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Lập ma trận nhận diện lọ A và cặp {B, C}):</b> Xét tương tác đôi một trong 5 chất:</p>
          <ul>
            <li><code>Ba(OH)₂</code> tạo <code>BaSO₄↓ + 2NH₃↑</code> (mùi khai) với <code>(NH₄)₂SO₄</code>; tạo <code>BaSO₄↓</code> với <code>H₂SO₄</code>; tạo <code>BaCO₃↓</code> với <code>Na₂CO₃</code> ⇒ Lọ <code>(A)</code> là <code>Ba(OH)₂</code>.</li>
            <li>Hai chất còn lại cùng tạo kết tủa trắng với <code>Ba(OH)₂</code> và tạo khí không mùi (<code>CO₂↑</code>) với nhau là cặp <code>{Na₂CO₃, H₂SO₄}</code> ⇒ Đó chính là hai lọ <code>(B), (C)</code>.</li>
          </ul>
          <p><b>Bước 2 (Phân biệt B và C bằng phản ứng trên kết tủa bậc 1):</b> Giữa hai kết tủa trắng <code>BaCO₃</code> và <code>BaSO₄</code>, chỉ có <code>BaCO₃</code> phản ứng với <code>H₂SO₄</code> giải phóng khí <code>CO₂↑</code> và chuyển thành kết tủa mới <code>BaSO₄↓</code>:</p>
          <div class="math-block">BaCO₃(r) + H₂SO₄(dd) ${H.rxn('')} BaSO₄↓ + CO₂↑ + H₂O</div>
          <p>(Ngược lại, nhỏ <code>Na₂CO₃</code> vào kết tủa <code>BaSO₄</code> hoàn toàn không có hiện tượng sủi khí). Suy ra kết tủa của <code>(A) + (B)</code> là <code>BaCO₃</code> ⇒ Lọ <code>(B)</code> là <code>Na₂CO₃</code> và lọ <code>(C)</code> là <code>H₂SO₄</code>.</p>
          <p><b>Bước 3 (Tính phân tử khối chất tan lọ C):</b> <code>M(H₂SO₄) = 2 × 1 + 32 + 4 × 16 = 98 g/mol</code>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Phá đối xứng bằng lọ D = (NH₄)₂SO₄ nếu dùng dung dịch):</b> Ngoài cách thử trên kết tủa của đề bài, học sinh cũng có thể nhận diện nốt lọ <code>(NH₄)₂SO₄</code> (tạo <code>1(↓+↑khai) + 1(↑khai)</code>) và lọ <code>NaOH</code> (chỉ tạo <code>1(↑khai)</code>); chú ý <code>(NH₄)₂SO₄</code> không phản ứng với cả <code>H₂SO₄</code> lẫn <code>Na₂CO₃</code> ở nhiệt độ thường nên cách dùng kết tủa <code>BaCO₃</code> của đề bài là con đường duy nhất và tối ưu tuyệt đối!</p>
        `,
        finalAnswerHtml: 'Lọ <code>(C)</code> chứa dung dịch <code>H₂SO₄</code> có phân tử khối chất tan bằng <code>98 g/mol</code>.',
        answerCalcHtml: '<code>(A) = Ba(OH)₂; (B) = Na₂CO₃; (C) = H₂SO₄ ⟹ M(H₂SO₄) = 2 + 32 + 64 = 98 g/mol</code>.',
        answerVerifyHtml: 'Kiểm tra trọn bộ 5 lọ: <code>(A) = Ba(OH)₂</code>, <code>(B) = Na₂CO₃</code>, <code>(C) = H₂SO₄</code>, và hai lọ còn lại dễ dàng tách nhờ mùi khai <code>NH₃</code>: <code>(NH₄)₂SO₄</code> (2 lần khí khai) vs <code>NaOH</code> (1 lần khí khai).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 3: Đảo nhầm vai trò giữa lọ (B) = Na₂CO₃ và lọ (C) = H₂SO₄ (trả lời nhầm 106)</div><p>Đọc thật chậm câu thực nghiệm cuối: lấy <b>kết tủa của <code>(A) + (B)</code></b> rồi nhỏ <b>dung dịch <code>(C)</code></b> vào thấy sủi khí! Vậy <code>(B)</code> là chất đã cung cấp gốc cacbonat vào kết tủa <code>BaCO₃</code> (<code>Na₂CO₃</code>), còn <code>(C)</code> mới là dung dịch axit nhỏ vào sau để hòa tan kết tủa đó (<code>H₂SO₄, M = 98</code>)!</p>`
      },

      exam4: {
        title: 'Giải Mã Công Thức Tinh Thể Phèn Chua KAl(SO₄)₂·xH₂O Qua Kết Tủa Lưỡng Tính',
        exam: 'Olympiad Mendeleev IMChO Intro & Đề Vào 10 Chuyên Hóa KHTN',
        twistSummary: 'Tích hợp đồ thị hòa tan kết tủa lưỡng tính Al(OH)₃ (Chuyên đề 204) để truy ngược số mol tinh thể muối kép ngậm nước (Chuyên đề 206).',
        answerUnit: '',
        answerPlaceholder: 'Nhập số phân tử nước kết tinh x trong KAl(SO₄)₂·xH₂O...',
        acceptedAnswers: ['12'],
        statementHtml: `
          <p>Hòa tan hoàn toàn <code>23.70 g</code> tinh thể một loại phèn chua tinh khiết có công thức <code>KAl(SO₄)₂·xH₂O</code> vào nước cất thu được dung dịch <code>Y</code>. Nhỏ từ từ đến hết dung dịch chứa <code>0.16 mol</code> <code>NaOH</code> vào dung dịch <code>Y</code> (biết lượng <code>NaOH</code> này đã vượt qua điểm kết tủa cực đại và hòa tan bớt một phần kết tủa), sau khi phản ứng kết thúc lọc thu được đúng <code>3.12 g</code> kết tủa keo trắng <code>Al(OH)₃</code>. Cho nguyên tử khối: <code>H = 1, O = 16, Na = 23, Al = 27, S = 32, K = 39</code>.</p>
          <p>Xác định giá trị số nguyên <code>x</code> (số phân tử nước kết tinh) trong công thức <code>KAl(SO₄)₂·xH₂O</code>.</p>
        `,
        hints: [
          'Từ <code>3.12 g Al(OH)₃</code> (<code>M = 78</code>), tính được số mol kết tủa còn lại là <code>3.12 ÷ 78 = 0.040 mol</code>.',
          'Vì điểm dừng nằm ở nhánh kiềm hòa tan một phần kết tủa nên ta có phương trình <code>n(OH⁻) = 4 × n(Al³⁺) − n(↓)</code>! Thay <code>n(OH⁻) = 0.16 mol</code> và <code>n(↓) = 0.040 mol</code> để giải ngược tìm <code>n(Al³⁺)</code>!',
          'Mỗi phân tử phèn <code>KAl(SO₄)₂·xH₂O</code> chứa đúng <code>1</code> ion <code>Al³⁺</code> nên <code>n(phèn) = n(Al³⁺)</code>. Chia <code>23.70 g</code> cho <code>n(phèn)</code> để tìm phân tử khối toàn tinh thể rồi trừ phần muối khan <code>KAl(SO₄)₂</code>!'
        ],
        thinkingHtml: `
          <p><b>Giải nghĩa từ gốc:</b> Muối sunfat kép <code>KAl(SO₄)₂·xH₂O</code> khi tan vào nước phân ly hoàn toàn thành <code>K⁺ + Al³⁺ + 2SO₄²⁻</code>, trong đó chỉ có ion <code>Al³⁺</code> phản ứng tạo kết tủa keo trắng với ion <code>OH⁻</code>! Nhờ biết lượng <code>OH⁻</code> ở nhánh phải, ta đo chính xác được lượng <code>Al³⁺</code> và lập tức mở khóa phân tử khối của tinh thể phèn!</p>
          <ol>
            <li><b>Truy ngược số mol Al³⁺ từ đồ thị lưỡng tính:</b> <code>0.16 = 4 × n(Al³⁺) − 0.040 ⟹ n(Al³⁺) = 0.050 mol = n(phèn)</code>.</li>
            <li><b>Giải mã x từ phân tử khối:</b> <code>M<sub>phèn</sub> = 23.70 ÷ 0.050 = 474 g/mol</code>; trừ <code>M(KAl(SO₄)₂) = 258</code> còn <code>216 = 18x ⟹ x = 12</code>!</li>
          </ol>
        `,
        solutionHtml: `
          <p><b>Bước 1 (Tính số mol Al³⁺ trong dung dịch Y từ nhánh hòa tan kết tủa):</b> Số mol kết tủa còn lại là <code>n(Al(OH)₃↓) = 3.12 ÷ 78 = 0.040 mol</code>. Tại nhánh hòa tan một phần kết tủa:</p>
          <div class="math-block">n(OH⁻) = 4 × n(Al³⁺) − n(Al(OH)₃↓) ⟹ 0.16 = 4 × n(Al³⁺) − 0.040 ⟹ n(Al³⁺) = 0.050 mol</div>
          <p><b>Bước 2 (Tính phân tử khối của tinh thể phèn KAl(SO₄)₂·xH₂O):</b> Bảo toàn nguyên tố nhôm, mỗi phân tử <code>KAl(SO₄)₂·xH₂O</code> chứa <code>1</code> nguyên tử <code>Al</code> nên <code>n<sub>phèn</sub> = n(Al³⁺) = 0.050 mol</code>:</p>
          <div class="math-block">M<sub>phèn</sub> = ${H.frac('23.70', '0.050')} = 474 g/mol</div>
          <p><b>Bước 3 (Trừ khối lượng mol phần muối khan tìm x):</b> Ta có <code>M(KAl(SO₄)₂) = 39 + 27 + 2 × (32 + 64) = 66 + 192 = 258 g/mol</code>:</p>
          <div class="math-block">258 + 18x = 474 ⟹ 18x = 216 ⟹ x = 12</div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Bảo toàn điện tích dung dịch lọc sau phản ứng):</b> Dung dịch sau khi lọc <code>0.040 mol Al(OH)₃↓</code> chứa các ion: <code>K⁺ (a mol)</code>, <code>Na⁺ (0.16 mol)</code>, <code>SO₄²⁻ (2a mol)</code> và <code>AlO₂⁻ (a − 0.040 mol)</code> (với <code>a = n<sub>phèn</sub></code>). Bảo toàn điện tích: <code>a + 0.16 = 2(2a) + (a − 0.040) ⟹ a + 0.16 = 5a − 0.040 ⟹ 4a = 0.20 ⟹ a = 0.050 mol</code>! Suy ra <code>M = 23.70 ÷ 0.050 = 474 ⟹ x = 12</code>!</p>
        `,
        finalAnswerHtml: 'Số phân tử nước kết tinh trong phèn chua là <code>x = 12</code> (công thức chuẩn <code>KAl(SO₄)₂·12H₂O</code>).',
        answerCalcHtml: '<code>n(Al³⁺) = (0.16 + 0.04) ÷ 4 = 0.05 mol; M = 23.70 ÷ 0.05 = 474 ⟹ x = (474 − 258) ÷ 18 = 12</code>.',
        answerVerifyHtml: 'Thực tế hóa học: phèn chua kali – nhôm tồn tại bền vững dưới dạng tinh thể bát diện trong suốt <code>KAl(SO₄)₂·12H₂O</code> (hoặc viết dạng muối đôi <code>K₂SO₄·Al₂(SO₄)₃·24H₂O</code>!).',
        altMethodAndTrapHtml: `<div class="trap-title">⚠️ Bẫy riêng của Bài 4: Đếm thiếu nhóm SO₄²⁻ thứ hai trong KAl(SO₄)₂ hoặc nhầm với công thức viết đôi 24H₂O</div><p>(1) Trong <code>KAl(SO₄)₂</code> có <b>2</b> gốc sunfat (<code>2 × 96 = 192</code>, cộng <code>39 + 27 = 258</code>); nếu cộng thiếu 1 gốc <code>SO₄</code> (ra <code>162</code>) sẽ chia ra số lẻ.<br>(2) Nếu viết công thức dạng gấp đôi <code>K₂SO₄·Al₂(SO₄)₃·yH₂O</code> thì <code>y = 24</code>, còn ứng với công thức đơn <code>KAl(SO₄)₂·xH₂O</code> đề cho thì <code>x = 12</code>!</p>`
      }
    }
  ];

  /* ========================================================================
     BÁCH KHOA CÔNG THỨC & ĐỊNH LUẬT HÓA HỌC CẤP ĐỘ 2 (201..206)
     ======================================================================== */
  window.ENCYCLOPEDIA_LEVEL_2 = {
    201: {
      name: 'Quy Tắc Cấu Hình Electron Phân Lớp (Klechkowski – Hund) & Định Luật Tuần Hoàn',
      formulaHtml: `
        <div class="math-block">1s 2s 2p 3s 3p 4s 3d 4p ··· &nbsp;&nbsp;;&nbsp;&nbsp; a(R₂O<sub>a</sub>) + b(RH<sub>b</sub>) = 8 &nbsp;&nbsp;;&nbsp;&nbsp; [Ar]3d⁵4s¹ (Cr), [Ar]3d¹⁰4s¹ (Cu)</div>
      `,
      symbolsHtml: `
        <code>n</code> (<code>1, 2, 3, 4...</code>): số thứ tự lớp electron = số thứ tự chu kỳ; phân lớp <code>s, p, d, f</code> chứa tối đa lần lượt <code>2, 6, 10, 14</code> electron; <code>a</code>: hóa trị cao nhất với oxi của phi kim nhóm <code>IV–VIIA</code>; <code>b = 8 − a</code>: hóa trị trong hợp chất khí với hiđro.
      `,
      operationHtml: `
        Các electron điền vào vỏ nguyên tử theo nguyên lý vững bền (mức năng lượng từ thấp đến cao <code>n + l</code>), nguyên lý loại trừ Pauli và quy tắc Hund. Khi đạt cấu hình bán bão hòa (<code>d⁵</code>) hoặc bão hòa (<code>d¹⁰</code>), năng lượng trao đổi lượng tử tạo độ bền vượt trội dẫn tới bước nhảy electron từ <code>4s²</code> vào <code>3d</code> ở Crom (<code>Z = 24</code>) và Đồng (<code>Z = 29</code>). Khi tạo ion, nguyên tử luôn nhường electron ở <b>lớp ngoài cùng</b> (<code>ns</code> trước <code>(n−1)d</code>) để đạt cấu hình bền.
      `,
      applicationsHtml: `
        Thiết kế chất bán dẫn pha tạp nhóm <code>IIIA – VA</code> (<code>GaAs, Si–P/B</code>), dự đoán từ tính và màu sắc của vật liệu kim loại chuyển tiếp, giải thích tính trơ của khí hiếm và hoạt tính khử mạnh của kim loại kiềm trong pin công nghệ cao.
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Với phi kim nhóm <code>IVA..VIIA</code>: tổng hóa trị trong oxit cao nhất và trong hợp chất khí với hiđro luôn bằng <code>8</code>.',
        2: '<b>Bài 2:</b> Hai nguyên tố kế tiếp cùng chu kỳ có <code>Z<sub>B</sub> − Z<sub>A</sub> = 1</code>; khi đếm electron phân lớp <code>p</code> phải cộng đủ mọi lớp bên trong.',
        3: '<b>Bài 3:</b> Liên hệ số electron của ion <code>M<sup>q</sup></code> với số hiệu nguyên tử gốc: <code>Z = e<sub>ion</sub> + q</code> (chú ý dấu đại số của <code>q</code>!).',
        4: '<b>Bài 4:</b> Ở chu kỳ 4 có đúng 3 nguyên tố mang cấu hình phân lớp ngoài cùng <code>4s¹</code> (chưa có <code>4p</code>) là <code>K (19), Cr (24), Cu (29)</code>.'
      }
    },

    202: {
      name: 'Phản Ứng Nhiệt Nhôm & Quy Luật Khử Oxit Kim Loại Đứng Sau Nhôm Bằng CO / H₂',
      formulaHtml: `
        <div class="math-block">2y Al + 3 Fe<sub>x</sub>O<sub>y</sub> ${H.rxn('t°')} y Al₂O₃ + 3x Fe &nbsp;&nbsp;;&nbsp;&nbsp; n(CO<sub>pư</sub>) + n(H₂<sub>pư</sub>) = n(O<sub>bị tách</sub>) = ${H.frac('m<sub>oxit</sub> − m<sub>rắn sau</sub>', '16')}</div>
      `,
      symbolsHtml: `
        <code>n(O<sub>bị tách</sub>)</code>: số mol nguyên tử oxi chuyển từ oxit kim loại (sau <code>Al</code>) sang chất khử <code>CO / H₂</code>; <code>H%</code>: hiệu suất phản ứng tính theo chất tham gia có tỉ số <code>(n<sub>đầu</sub> ÷ hệ số cân bằng)</code> nhỏ hơn.
      `,
      operationHtml: `
        Theo nhiệt động học ái lực với oxi (giản đồ Ellingham), nhôm có ái lực cực lớn với oxi (<code>ΔH° ≈ −1676 kJ/mol Al₂O₃</code>) nên cướp được oxi của các oxit sắt, đồng, crom ở nhiệt độ cao kèm tỏa nhiệt dữ dội làm sắt nóng chảy. Trong khi đó <code>CO</code> và <code>H₂</code> chỉ khử được các oxit của kim loại đứng <b>sau nhôm</b> trong dãy hoạt động (từ <code>ZnO, Fe<sub>x</sub>O<sub>y</sub>, CuO...</code> trở đi) và bất lực trước <code>K₂O, Na₂O, BaO, CaO, MgO, Al₂O₃</code>.
      `,
      applicationsHtml: `
        Hàn đường ray xe lửa cao tốc ngay tại công trường bằng hỗn hợp nhiệt nhôm (<code>Al + Fe₂O₃</code> nóng chảy trên <code>2500 °C</code>), luyện gang thép trong lò cao bằng khí <code>CO</code> và công nghệ luyện thép xanh không phát thải cacbon bằng khí <code>H₂</code> (DRI — Direct Reduced Iron).
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Khử hỗn hợp oxit bằng <code>CO</code> dư: <code>MgO</code> không bị khử nhưng <code>Δm<sub>rắn giảm</sub> ÷ 16</code> vẫn luôn bằng đúng <code>n(CO₂)</code> sinh ra.',
        2: '<b>Bài 2:</b> Sau nhiệt nhôm hoàn toàn, nếu tác dụng với dung dịch <code>NaOH</code> sinh khí <code>H₂</code> thì chắc chắn còn <code>Al</code> dư và oxit sắt đã hết 100%.',
        3: '<b>Bài 3:</b> Nhiệt nhôm không hoàn toàn: luôn so sánh <code>n(Al) ÷ 8</code> với <code>n(Fe₃O₄) ÷ 3</code> trước khi chọn mẫu số tính hiệu suất <code>H%</code>.',
        4: '<b>Bài 4:</b> Hỗn hợp khí <code>CO</code> và <code>H₂</code> đều trao đổi <code>2e</code> (lấy <code>1</code> nguyên tử O trên <code>1</code> phân tử khí) nên tổng số mol hai khí bằng <code>∑n(O<sub>oxit</sub>)</code>.'
      }
    },

    203: {
      name: 'Đồ Thị Hấp Thụ CO₂ Vào Dung Dịch Kiềm & Động Học Nhỏ Từ Từ Axit – Cacbonat',
      formulaHtml: `
        <div class="math-block">1 &lt; ${H.frac('n<sub>OH⁻</sub>', 'n<sub>CO₂</sub>')} &lt; 2 ⟹ n<sub>CO₃²⁻</sub> = n<sub>OH⁻</sub> − n<sub>CO₂</sub> &nbsp;;&nbsp; (H⁺ → CO₃²⁻): n<sub>CO₂</sub> = n<sub>H⁺</sub> − n<sub>CO₃²⁻</sub></div>
      `,
      symbolsHtml: `
        <code>T = n(OH⁻) ÷ n(CO₂)</code>: tỉ số lập vùng sản phẩm muối cacbonat (<code>T ≥ 2</code>: chỉ <code>CO₃²⁻</code>; <code>1 &lt; T &lt; 2</code>: cả <code>CO₃²⁻</code> và <code>HCO₃⁻</code>; <code>T ≤ 1</code>: chỉ <code>HCO₃⁻</code>); <code>n(↓) = min(n(Ca²⁺/Ba²⁺), n(CO₃²⁻))</code>.
      `,
      operationHtml: `
        Hệ axit hai nấc <code>H₂CO₃ / HCO₃⁻ / CO₃²⁻</code> có hằng số phân ly hai nấc cách xa nhau gần 4 bậc độ lớn (<code>pK<sub>a1</sub> ≈ 6.35</code>, <code>pK<sub>a2</sub> ≈ 10.33</code>), nên phản ứng axit – bazơ tuân thủ trật tự nhiệt động nghiêm ngặt: khi nhỏ từ từ <code>H⁺</code> vào <code>CO₃²⁻</code>, toàn bộ <code>CO₃²⁻</code> phải chuyển hết thành <code>HCO₃⁻</code> rồi mới thoát khí <code>CO₂</code>; nhưng khi nhỏ ngược muối vào vùng dư <code>H⁺</code>, cả <code>CO₃²⁻</code> lẫn <code>HCO₃⁻</code> đều bị proton hóa hết lên <code>CO₂</code> ngay tức khắc theo tỉ lệ nồng độ ban đầu!
      `,
      applicationsHtml: `
        Chuẩn độ hai chỉ thị Winkler (phenolphtalein &amp; metyl da cam) xác định đồng thời hàm lượng <code>CO₃²⁻</code> và <code>HCO₃⁻</code> trong nước ngầm, hấp thụ thu hồi khí nhà kính <code>CO₂</code> bằng tháp rửa kiềm và giải thích sự hình thành – xâm thực thạch nhũ hang động đá vôi (<code>CaCO₃ ⇌ Ca(HCO₃)₂</code>).
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Đồ thị sục <code>CO₂</code> vào một kiềm <code>Ca(OH)₂</code> là tam giác vuông cân: nhánh trái <code>n(CO₂) = n(↓)</code>, nhánh phải <code>n(CO₂) = n(OH⁻) − n(↓)</code>.',
        2: '<b>Bài 2:</b> Đồ thị sục <code>CO₂</code> vào hỗn hợp <code>Ba(OH)₂ + NaOH</code> là hình thang cân: luôn kiểm tra <code>n(↓) = min(n(Ba²⁺), n(OH⁻) − n(CO₂))</code>.',
        3: '<b>Bài 3:</b> Nhỏ rất từ từ <code>H⁺</code> vào hỗn hợp <code>CO₃²⁻ + HCO₃⁻</code> (khi <code>H⁺</code> thiếu và vượt đoạn trễ): <code>n(CO₂) = n(H⁺) − n(CO₃²⁻)</code>.',
        4: '<b>Bài 4:</b> Nhỏ rất từ từ hỗn hợp <code>(a CO₃²⁻ + b HCO₃⁻)</code> vào <code>H⁺</code> thiếu: hai muối phản ứng đồng thời theo tỉ lệ <code>a : b</code> với <code>(2a + b)k = n(H⁺)</code>.'
      }
    },

    204: {
      name: 'Đồ Thị Kết Tủa Hiđroxit Lưỡng Tính Al(OH)₃ & Định Luật Bảo Toàn Điện Tích',
      formulaHtml: `
        <div class="math-block">(OH⁻ → Al³⁺): n<sub>OH⁻</sub> ∈ {3n<sub>↓</sub> ; 4n<sub>Al³⁺</sub> − n<sub>↓</sub>} &nbsp;;&nbsp; (H⁺ → AlO₂⁻): n<sub>H⁺</sub> ∈ {n<sub>↓</sub> ; 4n<sub>AlO₂⁻</sub> − 3n<sub>↓</sub>} &nbsp;;&nbsp; ∑q₊n₊ = ∑|q₋|n₋</div>
      `,
      symbolsHtml: `
        <code>n<sub>↓</sub> = n(Al(OH)₃)</code> (<code>M = 78 g/mol</code>); nếu dung dịch có sẵn axit tự do <code>n(H⁺)</code> hoặc kiềm tự do <code>n(OH⁻)</code> thì cộng thêm đoạn trễ tương ứng vào vế phải; <code>∑q₊n₊ = ∑|q₋|n₋</code>: tổng mol điện tích dương bằng tổng mol điện tích âm trong mọi dung dịch.
      `,
      operationHtml: `
        Kết tủa <code>Al(OH)₃</code> (tương tự <code>Zn(OH)₂</code>, <code>Cr(OH)₃</code>) vừa tan trong axit mạnh tạo cation <code>Al³⁺</code> vừa tan trong kiềm mạnh tạo anion aluminat <code>[Al(OH)₄]⁻</code> (thường viết gọn là <code>AlO₂⁻ + 2H₂O</code>). Vì số phối trí proton giữa hai đầu mút <code>Al³⁺</code> và <code>AlO₂⁻</code> lệch nhau <code>3 : 1</code> quanh <code>Al(OH)₃</code>, đồ thị kết tủa luôn là một <b>tam giác lệch</b> (sườn <code>3 : 1</code> khi nhỏ kiềm vào muối nhôm, và đảo thành sườn <code>1 : 3</code> khi nhỏ axit vào muối aluminat).
      `,
      applicationsHtml: `
        Quy trình công nghiệp Bayer tinh chế quặng bôxit (hòa tan chọn lọc <code>Al₂O₃</code> trong <code>NaOH</code> đặc nóng để loại bỏ tạp chất <code>Fe₂O₃</code> không lưỡng tính, sau đó kết tủa lại <code>Al(OH)₃</code> sạch để điện phân sản xuất nhôm) và keo tụ làm trong nước sinh hoạt bằng phèn nhôm.
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Nhỏ <code>OH⁻</code> vào <code>Al³⁺</code>: nhánh trái (kiềm thiếu) <code>n(OH⁻) = 3n(↓)</code>; nhánh phải (hòa tan bớt tủa) <code>n(OH⁻) = 4n(Al³⁺) − n(↓)</code>.',
        2: '<b>Bài 2:</b> Nhỏ <code>OH⁻</code> vào hỗn hợp <code>H⁺ + Al³⁺</code>: cộng thêm <code>n(H⁺)</code> vào lượng <code>OH⁻</code>, hoặc dùng Bảo toàn Điện tích dung dịch lọc <code>(Na⁺, Cl⁻, AlO₂⁻)</code>.',
        3: '<b>Bài 3:</b> Nhỏ <code>H⁺</code> vào hỗn hợp <code>OH⁻ + AlO₂⁻</code>: nhánh phải có hệ số <b>3</b> trước kết tủa: <code>n(H⁺)<sub>max</sub> = n(OH⁻) + 4n(AlO₂⁻) − 3n(↓)</code>!',
        4: '<b>Bài 4:</b> Phản ứng kép <code>Ba(OH)₂ + Al₂(SO₄)₃</code>: tách thành 2 kênh ion độc lập — <code>BaSO₄↓</code> bền vĩnh viễn và <code>Al(OH)₃↓</code> tan một phần khi <code>3 &lt; OH⁻/Al³⁺ &lt; 4</code>.'
      }
    },

    205: {
      name: 'Phản Ứng Xà Phòng Hóa Este – Chất Béo & Đặc Trưng Thủy Phân Este Của Phenol',
      formulaHtml: `
        <div class="math-block">RCOOR' + NaOH ${H.rxn('t°')} RCOONa + R'OH &nbsp;;&nbsp; (RCOO)₃C₃H₅ + 3NaOH ${H.rxn('t°')} 3RCOONa + C₃H₅(OH)₃</div>
      `,
      symbolsHtml: `
        <code>RCOOR'</code>: este đơn chức của ancol (tỉ lệ <code>1 : 1</code> với <code>NaOH</code>, không sinh <code>H₂O</code>); <code>(RCOO)₃C₃H₅</code>: triglixerit chất béo (tỉ lệ <code>1 : 3</code> với <code>NaOH</code>, sinh glixerol <code>M = 92</code>); <code>RCOOC₆H₄R'</code>: este đơn chức của phenol (tỉ lệ <b><code>1 : 2</code></b> với <code>NaOH</code>, tạo 2 muối + <code>1 H₂O</code>).
      `,
      operationHtml: `
        Khác với thủy phân trong môi trường axit (thuận nghịch <code>⇌</code>), thủy phân este trong môi trường kiềm (xà phòng hóa) là phản ứng <b>một chiều hoàn toàn</b> vì axit cacboxylic sinh ra lập tức bị trung hòa thành anion cacboxylat bền <code>RCOO⁻</code> không còn khả năng este hóa ngược. Riêng khi nhóm <code>−O−</code> của este gắn trực tiếp vào cacbon vòng thơm (este của phenol), sản phẩm phenol sinh ra tiếp tục trung hòa phân tử kiềm thứ hai kèm tách <code>1</code> phân tử nước.
      `,
      applicationsHtml: `
        Công nghiệp nấu xà phòng và sản xuất nhiên liệu sinh học Biodiesel (chuyển vị este dầu thực vật), tổng hợp hương liệu thực phẩm (isoamyl axetat mùi chuối chín, etyl butirat mùi dứa) và tổng hợp thuốc giảm đau kháng viêm Aspirin (axit axetylsalixylic — một este của phenol!).
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Khi đề cho khối lượng "chất rắn khan" sau xà phòng hóa với kiềm dư, dùng Bảo toàn Khối lượng sẽ gộp gọn cả muối lẫn <code>NaOH</code> dư trên 1 dòng.',
        2: '<b>Bài 2:</b> Với triglixerit tinh khiết: <code>n(NaOH) = 3 × n(glixerol)</code> và độ chênh khối lượng <code>m<sub>muối</sub> − m<sub>chất béo</sub> = 28 × n(glixerol)</code>.',
        3: '<b>Bài 3:</b> Đếm đồng phân <code>C<sub>n</sub>H<sub>2n</sub>O₂</code> đơn chức mạch hở tác dụng <code>NaOH</code> phải tính đủ cả hai họ: Axit cacboxylic và Este.',
        4: '<b>Bài 4:</b> Este đơn chức tác dụng <code>NaOH</code> theo tỉ lệ <code>1 : 2</code> là este của phenol; khi bảo toàn khối lượng tìm chất rắn khan bắt buộc trừ <code>m(H₂O)</code> sinh ra!'
      }
    },

    206: {
      name: 'Giải Thuật Ma Trận Nhận Biết Không Thuốc Thử Ngoài & Định Lượng Tinh Thể Hidrat',
      formulaHtml: `
        <div class="math-block">M<sub>A</sub>·nH₂O ${H.rxn('t°')} M<sub>A</sub> + nH₂O↑ &nbsp;&nbsp;;&nbsp;&nbsp; n = ${H.frac('m<sub>hidrat</sub> − m<sub>khan</sub>', '18 × (m<sub>khan</sub> ÷ M<sub>A</sub>)')}</div>
      `,
      symbolsHtml: `
        Chữ ký ma trận bậc 1 của dung dịch <code>i</code>: bộ đếm <code>(số kết tủa ↓, số khí ↑, màu sắc / mùi đặc trưng)</code> trên hàng thứ <code>i</code> của bảng phản ứng chéo <code>N × N</code>; <code>n</code>: số phân tử nước kết tinh nguyên dương gắn với <code>1</code> đơn vị công thức muối khan <code>M<sub>A</sub></code>.
      `,
      operationHtml: `
        Phép nhận biết không thuốc thử ngoài khai thác thông tin nội tại của hệ kín gồm <code>N</code> lọ hóa chất qua <code>N(N − 1) ÷ 2</code> phép thử đôi một. Nếu hai chất có cùng véc-tơ hiện tượng ở bước 1 (đồng bậc đối xứng), ta thu lấy một chất đã định danh hoặc một kết tủa vừa tạo thành làm thuốc thử bậc 2 để tách nốt cặp trùng nhau. Trong phân tích muối ngậm nước, liên kết phối trí ion – lưỡng cực giữ số nguyên phân tử <code>H₂O</code> cố định trong mạng tinh thể và giải phóng định lượng khi sấy trên ngưỡng nhiệt tách nước.
      `,
      applicationsHtml: `
        Thiết kế quy trình kiểm định nhanh hóa chất tại hiện trường (field forensic kits), bảo quản chất chuẩn sơ cấp trong hóa phân tích (như borax <code>Na₂B₄O₇·10H₂O</code>, muối Mohr, phèn chua <code>KAl(SO₄)₂·12H₂O</code>) và vật liệu lưu trữ nhiệt năng ẩn bằng muối ngậm nước chuyển pha.
      `,
      examFormulas: {
        1: '<b>Bài 1:</b> Kẻ bảng vuông <code>N × N</code> (bỏ đường chéo chính), đếm tổ hợp <code>(↑, ↓)</code> trên từng hàng ngang để ánh xạ 1–1 vào từng ống nghiệm.',
        2: '<b>Bài 2:</b> Khi nung tách nước muối hidrat bền nhiệt: số mol muối khan bằng đúng số mol tinh thể hidrat ban đầu, còn độ hụt khối lượng là khối lượng nước.',
        3: '<b>Bài 3:</b> Để phân biệt cặp đối xứng <code>H₂SO₄</code> và <code>Na₂CO₃</code> sau khi đã biết <code>Ba(OH)₂</code>, thử tính tan kèm sủi khí của kết tủa <code>BaCO₃</code> vs <code>BaSO₄</code>.',
        4: '<b>Bài 4:</b> Với muối kép như phèn chua <code>KAl(SO₄)₂·xH₂O</code>, xác định số mol tinh thể qua phản ứng đặc trưng của <code>Al³⁺</code> (hoặc <code>SO₄²⁻</code>) rồi trừ phân tử khối muối khan.'
      }
    }
  };

  /* ========================================================================
     SƯ PHẠM SÂU 6 TRỤC & MỞ RỘNG NGHIÊN CỨU CẤP ĐỘ 2 (201..206)
     ======================================================================== */
  window.DEEP_PEDAGOGY_LEVEL_2 = {
    201: {
      theoryConditionsHtml: 'Quy tắc tổng hóa trị bằng <code>8</code> giữa oxit cao nhất và hợp chất khí với hiđro chỉ áp dụng cho các phi kim nhóm <code>IVA, VA, VIA, VIIA</code> có khả năng đạt số oxi hóa dương cực đại bằng số thứ tự nhóm (<b>ngoại lệ sống còn:</b> Flo <code>Z = 9</code> có độ âm điện lớn nhất bảng tuần hoàn nên không có oxit dương <code>F₂O₇</code>, và Oxi <code>Z = 8</code> không có oxit <code>OO₃</code>!).',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Nhờ hiểu rõ cấu hình bán bão hòa và bão hòa phân lớp <code>d</code> của kim loại chuyển tiếp chu kỳ 4 (<code>Ti, V, Cr, Mn, Fe, Co, Ni, Cu</code>), các nhà hóa học vật liệu ngày nay thiết kế chính xác các tâm xúc tác đơn nguyên tử (Single-Atom Catalysts) thay thế bạch kim đắt đỏ trong pin nhiên liệu hydro!',
      problems: {
        1: {
          howToThinkHtml: 'Thấy cặp dữ kiện "oxit cao nhất + phần trăm khối lượng trong hợp chất khí với hiđro" là kích hoạt ngay quy tắc bù 8 của Mendeleev.',
          theoryApplyHtml: 'Từ <code>RO₃</code> suy ra hóa trị VI với O ⇒ Hóa trị II với H (<code>H₂R</code>), giải <code>M(R) = 32</code> rồi đếm tổng electron của lưu huỳnh.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Trong hiđroxit ứng với oxit cao nhất của nguyên tố <code>R</code> ở Bài 1 (tức axit <code>H₂SO₄</code>), nguyên tố <code>R</code> chiếm bao nhiêu phần trăm về khối lượng?'
        },
        2: {
          howToThinkHtml: 'Phân biệt rạch ròi "kế tiếp trong cùng chu kỳ" (<code>ΔZ = 1</code>) với "kế tiếp trong cùng nhóm A ở chu kỳ 2–3" (<code>ΔZ = 8</code>) hoặc chu kỳ 3–4 (<code>ΔZ = 8</code> hoặc <code>18</code>).',
          theoryApplyHtml: 'Giải ra <code>Z<sub>B</sub> = 13</code>, viết đủ 5 phân lớp <code>1s²2s²2p⁶3s²3p¹</code> và lọc riêng tổng mũ của các chữ <code>p</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Hai nguyên tố <code>X, Y</code> thuộc <b>cùng một nhóm A</b> và ở hai chu kỳ liên tiếp có tổng <code>Z<sub>X</sub> + Z<sub>Y</sub> = 24</code>. Hãy tìm <code>Z<sub>X</sub>, Z<sub>Y</sub></code> và kiểm tra tính duy nhất của nghiệm!'
        },
        3: {
          howToThinkHtml: 'Luôn viết bán phản ứng nhường/nhận electron tường minh (<code>X ⟶ X²⁺ + 2e</code>) thay vì cộng trừ nhẩm trong đầu để triệt tiêu 100% lỗi ngược dấu điện tích.',
          theoryApplyHtml: 'Từ cấu hình <code>[Ar] = 18e</code> suy ngược ra <code>Ca (20)</code> và <code>Cl (17)</code>, ghép đúng công thức <code>CaCl₂</code> có <code>M = 111</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Sắp xếp bán kính của 4 hạt đẳng electron <code>S²⁻, Cl⁻, K⁺, Ca²⁺</code> (đều có 18e) theo chiều từ nhỏ đến lớn và giải thích dựa vào điện tích hạt nhân <code>+Z</code>!'
        },
        4: {
          howToThinkHtml: 'Khi đề bài hỏi "tất cả các nguyên tố ở chu kỳ 4 có ngoài cùng là <code>4s¹</code>", đó là lời nhắc trực tiếp về hai ngoại lệ lừng danh nhất chương Cấu tạo nguyên tử: Crom và Đồng!',
          theoryApplyHtml: 'Quét <code>3d⁰4s¹ (19)</code>, <code>3d⁵4s¹ (24)</code>, <code>3d¹⁰4s¹ (29)</code> và loại các nguyên tố nhóm <code>p</code> như <code>Ga (31: 4s²4p¹)</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Có bao nhiêu nguyên tố thuộc chu kỳ 4 mà nguyên tử ở trạng thái cơ bản có <b>đúng 1 electron độc thân</b>? (Hãy xét kỹ cả <code>K, Cu, Sc, Ga, Br</code> — coi chừng <code>Cr</code> có tới 6 electron độc thân!).'
        }
      }
    },

    202: {
      theoryConditionsHtml: 'Phản ứng nhiệt nhôm chỉ xảy ra trong hỗn hợp rắn khô được khơi mào nhiệt độ cao (thường bằng dải magie cháy) trong điều kiện cách ly không khí (nếu có <code>O₂</code> không khí thì <code>Al</code> bị cháy một phần bởi <code>O₂</code>). Khi giải bài toán khử oxit bằng <code>CO / H₂</code>, chỉ các oxit của kim loại đứng sau <code>Al</code> mới mất oxi!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Tại Thụy Điển, dự án thép xanh HYBRIT đầu tiên trên thế giới đã thay thế hoàn toàn than cốc (<code>CO</code>) bằng khí hiđro điện phân từ năng lượng tái tạo (<code>Fe₂O₃ + 3H₂ ⟶ 2Fe + 3H₂O</code>), biến khí thải nhà máy thép từ hàng triệu tấn <code>CO₂</code> thành hơi nước tinh khiết!',
      problems: {
        1: {
          howToThinkHtml: 'Thấy hỗn hợp nhiều oxit (có lẫn cả <code>MgO</code> không phản ứng) mà chỉ hỏi lượng kết tủa ở bình nước vôi trong: bỏ qua thành phần từng oxit, khóa ngay độ hụt khối lượng rắn <code>Δm = m(O<sub>bị tách</sub>)</code>!',
          theoryApplyHtml: 'Chia <code>4.8 ÷ 16 = 0.30 mol O</code> chuyển thẳng thành <code>0.30 mol CO₂</code> và <code>30 g CaCO₃</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Nếu hỗn hợp khí thoát ra sau ống sứ ở Bài 1 có tỉ khối đối với <code>H₂</code> bằng <code>18</code>, hãy tính tổng số mol khí <code>CO</code> ban đầu đã thổi vào ống sứ!'
        },
        2: {
          howToThinkHtml: 'Dấu hiệu "Hỗn hợp sau nhiệt nhôm hoàn toàn + <code>NaOH</code> dư có khí <code>H₂</code>" là chìa khóa vàng khẳng định <code>Al</code> dư và không còn bất kỳ oxit sắt nào sót lại.',
          theoryApplyHtml: 'Dùng tính bất biến <code>1 Al dư ⟶ 1.5 H₂</code> trong cả kiềm lẫn axit để trừ thẳng lượng khí của hai phần, tìm số mol <code>Fe</code> rồi nhân đôi cho cả hai phần.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Tính phần trăm khối lượng của <code>Al₂O₃</code> có trong hỗn hợp rắn <code>Y</code> sau phản ứng nhiệt nhôm ở Bài 2.'
        },
        3: {
          howToThinkHtml: 'Hễ gặp bài toán hiệu suất có đủ số mol hai chất đầu, thao tác bắt buộc số 1 là lập bất đẳng thức so sánh <code>n₁ ÷ hệ số 1</code> với <code>n₂ ÷ hệ số 2</code>.',
          theoryApplyHtml: 'Từ <code>0.30 ÷ 8 &lt; 0.12 ÷ 3</code> chốt tính hiệu suất theo <code>Al</code>; tìm <code>Al</code> dư từ khí <code>H₂</code> với kiềm.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Nếu hòa tan toàn bộ hỗn hợp rắn <code>Y</code> thu được ở Bài 3 vào dung dịch <code>H₂SO₄</code> loãng dư (không có không khí) thì thu được tối đa bao nhiêu mol khí <code>H₂</code>? (Coi chừng <code>Fe³⁺</code> từ <code>Fe₃O₄</code> dư sẽ oxi hóa một phần <code>Fe</code> kim loại thành <code>Fe²⁺</code> làm giảm lượng <code>H₂</code>!).'
        },
        4: {
          howToThinkHtml: 'Gộp hai chất khử <code>CO</code> và <code>H₂</code> thành một đại diện chung <code>G</code> vì cả hai đều có đương lượng khử như nhau (<code>1</code> phân tử khí lấy <code>1</code> nguyên tử O).',
          theoryApplyHtml: 'Tìm tổng mol <code>G</code> bằng tổng mol nguyên tử O trong các oxit, sau đó dùng tỉ khối tách phần trăm mol của <code>H₂</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Tính khối lượng chất rắn kim loại thu được trong ống sứ sau phản ứng ở Bài 4 bằng hai cách độc lập.'
        }
      }
    },

    203: {
      theoryConditionsHtml: 'Các công thức nhanh đồ thị <code>CO₂ – OH⁻</code> yêu cầu dung dịch kiềm chỉ chứa các bazơ mạnh tan hoàn toàn (<code>NaOH, KOH, Ca(OH)₂, Ba(OH)₂</code>). Trong bài toán nhỏ từ từ axit <code>H⁺</code> vào muối <code>CO₃²⁻ / HCO₃⁻</code>, giả thiết cốt lõi là <b>khuấy trộn lý tưởng</b> (nhỏ rất chậm từng giọt kèm khuấy mạnh để tránh quá bão hòa cục bộ axit tại điểm giọt rơi) và bỏ qua lượng nhỏ <code>CO₂</code> hòa tan vật lý trong nước.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Đại dương Trái Đất chính là một "bể đệm cacbonat khổng lồ" hoạt động theo đúng cân bằng <code>CO₂ + CO₃²⁻ + H₂O ⇌ 2HCO₃⁻</code>: khi nồng độ <code>CO₂</code> khí quyển tăng cao, nước biển hấp thụ <code>CO₂</code> làm sụt giảm nồng độ ion <code>CO₃²⁻</code> (axit hóa đại dương), khiến các rạn san hô và sinh vật có vỏ <code>CaCO₃</code> bị mỏng vỏ và hòa tan!',
      problems: {
        1: {
          howToThinkHtml: 'Hình dung ngay tam giác vuông cân có đỉnh tại <code>a = 0.25</code> và chân phải tại <code>2a = 0.50</code>: hai nghiệm <code>n(CO₂)</code> cho cùng kết tủa luôn có tổng bằng <code>2a = n(OH⁻)</code>!',
          theoryApplyHtml: 'Vì nghiệm nhánh trái là <code>0.15</code> nên nghiệm nhánh phải đối xứng qua <code>0.25</code> chính là <code>0.50 − 0.15 = 0.35 mol</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Nếu đun sôi kỹ phần nước lọc thu được ở Bài 1 sau khi đã lọc bỏ <code>15.0 g CaCO₃</code> đầu tiên, ta sẽ thu thêm được tối đa bao nhiêu gam kết tủa trắng nữa?'
        },
        2: {
          howToThinkHtml: 'Hỗn hợp <code>Ba(OH)₂ + NaOH</code> biến tam giác thành hình thang cân — đừng đoán mò đang ở cạnh nào, cứ tính <code>n(CO₃²⁻) = n(OH⁻) − n(CO₂)</code> rồi lấy <code>min</code> với <code>n(Ba²⁺)</code> là đúng cho cả đoạn ngang lẫn đoạn dốc xuống!',
          theoryApplyHtml: '<code>n(CO₃²⁻) = 0.50 − 0.42 = 0.08 &lt; 0.15</code> nên lấy <code>0.08 mol BaCO₃</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Với cùng dung dịch kiềm ở Bài 2, hãy tìm khoảng giá trị của <code>n(CO₂)</code> để lượng kết tủa <code>BaCO₃</code> luôn giữ mức cực đại không đổi (<code>29.55 g</code>)!'
        },
        3: {
          howToThinkHtml: 'Thấy cụm từ "nhỏ rất từ từ axit vào muối cacbonat": gạch ngay hai chặng nối tiếp — Chặng 1 trả "phí thông hành" <code>n(CO₃²⁻)</code> không có khí, Chặng 2 mới sinh khí tỉ lệ <code>1 : 1</code>.',
          theoryApplyHtml: 'Lấy tổng <code>0.35 mol H⁺</code> trừ đi phí thông hành <code>0.20 mol CO₃²⁻</code> còn đúng <code>0.15 mol CO₂</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Nếu thay <code>0.35 mol HCl</code> ở Bài 3 bằng dung dịch chứa <code>0.20 mol H₂SO₄</code> (tổng <code>H⁺</code> là <code>0.40 mol</code>!) thì thu được bao nhiêu mol khí <code>CO₂</code>?'
        },
        4: {
          howToThinkHtml: 'Tách bạch hai cơ chế: TN1 là "từng giọt axit lạc vào biển muối" (nối tiếp, trừ đoạn trễ), còn TN2 là "từng giọt muối lạc vào biển axit" (đồng thời, nhân hệ số tỉ lệ <code>k</code>)!',
          theoryApplyHtml: 'Dùng TN1 tìm <code>a = 0.16</code>, rồi lập phương trình tiêu thụ axit đồng thời ở TN2: <code>(2 × 0.16 + 0.08)k = 0.30 ⟹ k = 0.75</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Nếu không dùng bất kỳ thuốc thử nào bên ngoài (kể cả quỳ tím), hãy trình bày quy trình thực nghiệm phân biệt hai cốc không màu đựng riêng biệt dung dịch <code>Na₂CO₃ 1 M</code> và dung dịch <code>HCl 1 M</code>!'
        }
      }
    },

    204: {
      theoryConditionsHtml: 'Công thức đồ thị lưỡng tính <code>Al(OH)₃</code> áp dụng cho việc dùng kiềm mạnh (<code>NaOH, KOH, Ba(OH)₂, Ca(OH)₂</code>) và axit mạnh (<code>HCl, H₂SO₄</code> loãng). <b>Chú ý ngoại lệ cực kỳ quan trọng trong đề thi Chuyên:</b> Dung dịch bazơ yếu <code>NH₃</code> tạo kết tủa <code>Al(OH)₃</code> nhưng <b>không hòa tan</b> được <code>Al(OH)₃</code> khi dư (tuy nhiên <code>NH₃</code> dư lại hòa tan được <code>Zn(OH)₂</code> và <code>Cu(OH)₂</code> nhờ tạo phức amoniac tan!); tương tự khí axit yếu <code>CO₂</code> sục đến dư vào <code>NaAlO₂</code> tạo kết tủa <code>Al(OH)₃</code> bền không tan lại!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Hiđroxit nhôm dạng gel keo siêu mịn <code>Al(OH)₃</code> không chỉ là thuốc kháng axit dạ dày (Antacid trung hòa dịch vị <code>HCl</code> êm dịu không gây sủi khí <code>CO₂</code> đầy hơi) mà còn là <b>tá dược miễn dịch (Adjuvant)</b> quan trọng bậc nhất trong nhiều loại vắc-xin hiện đại giúp giải phóng kháng nguyên từ từ để huấn luyện hệ miễn dịch!',
      problems: {
        1: {
          howToThinkHtml: 'Nhớ hình ảnh tam giác lệch 3 : 1: sườn trái thoải dài <code>3a</code>, sườn phải dốc đứng chỉ dài <code>1a</code> (chạm 0 tại <code>4a</code>).',
          theoryApplyHtml: 'Lấy mốc tan sạch <code>4 × 0.20 = 0.80</code> lùi lại một đoạn bằng lượng kết tủa còn sót <code>0.15</code> được <code>0.65 mol</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Nếu thay dung dịch <code>NaOH</code> ở Bài 1 bằng việc sục khí <code>NH₃</code> đến thật dư vào dung dịch chứa <code>0.20 mol AlCl₃</code> thì thu được bao nhiêu gam kết tủa?'
        },
        2: {
          howToThinkHtml: 'Khi hỗn hợp có thêm axit mạnh <code>HCl</code>, hãy tập thói quen kiểm chứng bằng <b>Bảo toàn Điện tích</b> cho dung dịch lọc cuối cùng — nhanh hơn và an toàn hơn cả vẽ đồ thị!',
          theoryApplyHtml: 'Trong dung dịch nhánh phải chỉ có một cation <code>Na⁺</code> cân bằng với hai anion <code>Cl⁻ (0.66)</code> và <code>AlO₂⁻ (0.08)</code> ⇒ <code>0.74 mol ⟹ 370 mL</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Với cùng dung dịch hỗn hợp ở Bài 2, hãy tính thể tích <b>nhỏ nhất</b> của dung dịch <code>NaOH 2.0 M</code> để cũng thu được <code>0.10 mol</code> kết tủa <code>Al(OH)₃</code>!'
        },
        3: {
          howToThinkHtml: 'Đổi vai sang nhỏ <code>H⁺</code> vào <code>AlO₂⁻</code> là đồ thị lật gương thành tam giác lệch <code>1 : 3</code> — sườn phải tốn <code>3 H⁺</code> cho mỗi kết tủa nên công thức phải là <code>4n(AlO₂⁻) − 3n(↓)</code>!',
          theoryApplyHtml: 'Cộng đoạn trễ <code>0.10 mol NaOH</code> với <code>4(0.24) − 3(0.16) = 0.48</code> thu được <code>0.58 mol HCl</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Nếu sục khí <code>CO₂</code> đến dư vào cốc dung dịch ở Bài 3 (<code>0.10 mol NaOH + 0.24 mol NaAlO₂</code>) thay vì dùng <code>HCl</code> thì thu được bao nhiêu gam kết tủa và dung dịch chứa muối gì?'
        },
        4: {
          howToThinkHtml: 'Bất cứ khi nào gặp <code>Ba(OH)₂</code> tác dụng với muối nhôm sunfat <code>Al₂(SO₄)₃</code>, hãy khoanh đỏ hai chữ <b>"Kết tủa kép"</b> để không bao giờ quên <code>BaSO₄</code>!',
          theoryApplyHtml: 'Tính riêng <code>BaSO₄</code> theo <code>min(Ba²⁺, SO₄²⁻)</code> và tính riêng <code>Al(OH)₃</code> theo tỉ số <code>OH⁻ ÷ Al³⁺ = 3.6</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Cần dùng bao nhiêu mol <code>Ba(OH)₂</code> tác dụng với <code>0.10 mol Al₂(SO₄)₃</code> để: (a) Tổng số mol kết tủa đạt cực đại? (b) Tổng <b>khối lượng</b> kết tủa đạt cực đại? (Cẩn thận: hai câu a và b cho hai đáp số khác hẳn nhau đấy — đây là câu phân loại điểm 10 cực hay!).'
        }
      }
    },

    205: {
      theoryConditionsHtml: 'Phản ứng xà phòng hóa tỉ lệ <code>1 : 1</code> chỉ áp dụng cho este đơn chức của ancol. Luôn kiểm tra độ bất bão hòa <code>k = (2C + 2 − H) ÷ 2</code> và vòng thơm khi công thức có <code>C ≥ 7</code> và <code>k ≥ 4</code> để không bỏ lỡ trường hợp <b>este của phenol</b> (tỉ lệ <code>1 : 2</code> với kiềm mạnh, sinh 2 muối + <code>H₂O</code>)!',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Viên thuốc giảm đau – ngừa huyết khối <i>Aspirin</i> (<code>CH₃COO−C₆H₄−COOH</code>) vừa mang nhóm chức axit cacboxylic vừa mang nhóm chức <b>este của phenol</b> trên cùng một vòng benzen, nên <code>1 mol</code> Aspirin phản ứng vừa đủ với tới <b><code>3 mol NaOH</code></b> khi đun nóng!',
      problems: {
        1: {
          howToThinkHtml: 'Khi đề cho khối lượng este, lượng kiềm ban đầu (dư) và khối lượng "chất rắn khan", con đường thẳng nhất tìm ancol là Bảo toàn Khối lượng toàn phương trình.',
          theoryApplyHtml: 'Lấy tổng khối lượng đầu <code>13.2 + 8.0 = 21.2 g</code> trừ đi khối lượng rắn khan <code>14.3 g</code> ra thẳng <code>6.9 g</code> ancol (<code>0.15 mol ⟹ M = 46</code>).',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Nếu đun nóng <code>13.2 g</code> một đồng phân este khác cũng có công thức <code>C₄H₈O₂</code> với <code>0.20 mol NaOH</code> rồi cô cạn thu được <code>16.4 g</code> chất rắn khan, hãy xác định tên gọi của este đó!'
        },
        2: {
          howToThinkHtml: 'Chất béo trung tính luôn khóa chặt tỉ lệ mol <code>n(triglixerit) : n(NaOH) : n(muối) : n(glixerol) = 1 : 3 : 3 : 1</code>.',
          theoryApplyHtml: 'Từ <code>4.60 g</code> glixerol tìm <code>0.050 mol</code> chất béo và <code>0.150 mol NaOH</code>, dùng bảo toàn khối lượng (hoặc tăng giảm khối lượng <code>+28n</code>) ra <code>45.9 g</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Nếu mẫu chất béo ở Bài 2 là triolein <code>(C₁₇H₃₃COO)₃C₃H₅</code> (lỏng) có cùng số mol <code>0.050 mol</code>, cần bao nhiêu mol khí <code>H₂</code> (xúc tác <code>Ni, t°</code>) để hiđro hóa hoàn toàn mẫu dầu đó thành mỡ rắn tristearin?'
        },
        3: {
          howToThinkHtml: 'Đếm đồng phân cấu tạo luôn phải bắt đầu bằng việc tính độ bất bão hòa <code>k</code> và liệt kê hết các họ nhóm chức thỏa mãn tính chất hóa học đề nêu.',
          theoryApplyHtml: 'Với <code>C₄H₈O₂ (k = 1)</code> đơn chức mạch hở tác dụng <code>NaOH</code>, tách thành họ axit (<code>2</code>) và họ este (<code>4</code>) = <code>6</code> đồng phân.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Trong <code>6</code> đồng phân tìm được ở Bài 3, có bao nhiêu đồng phân vừa tác dụng được với <code>NaOH</code> vừa tham gia được phản ứng tráng bạc với thuốc thử Tollens?'
        },
        4: {
          howToThinkHtml: 'Thấy hợp chất đơn chức <code>2</code> oxi có <code>k = 5</code> (<code>C₈H₈O₂</code>) mà tốn gấp đôi số mol <code>NaOH</code> (<code>2 : 1</code>): khẳng định 100% là este của phenol và ghi ngay chữ <code>+ H₂O</code> ở vế phải!',
          theoryApplyHtml: 'Trừ đi <code>0.15 × 18 = 2.7 g H₂O</code> trong phương trình bảo toàn khối lượng để ra đúng <code>33.7 g</code> rắn khan.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Có tất cả bao nhiêu đồng phân cấu tạo là <b>este</b> (gồm cả este của ancol thơm lẫn este của phenol) ứng với công thức phân tử <code>C₈H₈O₂</code>? (Một câu hỏi phân loại kinh điển: đáp số là <code>6</code> este — gồm <code>4</code> este của phenol và <code>2</code> este của ancol/axit thơm!).'
        }
      }
    },

    206: {
      theoryConditionsHtml: 'Trong các bài nhận biết không dùng thuốc thử ngoài, giả thiết mặc định là các dung dịch có nồng độ đủ loãng – vừa phải ở điều kiện phòng (hoặc đun nhẹ khi có muối amoni) để kết tủa/khí biểu hiện rõ, và người làm thí nghiệm được phép trích thành nhiều mẫu thử nhỏ cũng như sử dụng lại sản phẩm của ống vừa thử.',
      applicationsBoostHtml: '<b>Liên hệ kỹ thuật – nghiên cứu hiện đại:</b> Tinh thể muối ngậm nước như <code>Na₂SO₄·10H₂O</code> (muối Glauber) và <code>MgSO₄·7H₂O</code> đang được nghiên cứu làm "pin nhiệt hóa học mùa đông" cho các tòa nhà xanh châu Âu: mùa hè dùng nhiệt mặt trời sấy tách nước thu nhiệt tích trữ dưới dạng muối khan; mùa đông cho hơi ẩm đi qua muối khan kết tinh lại để tỏa nhiệt sưởi ấm cả ngôi nhà!',
      problems: {
        1: {
          howToThinkHtml: 'Lập bảng ma trận đối xứng <code>4 × 4</code> là cách biến bài văn mô tả dài dòng thành một bảng ký hiệu trực quan giải xong trong 30 giây.',
          theoryApplyHtml: 'Ống duy nhất có cả <code>↑</code> lẫn <code>↓</code> trong bộ <code>{Na₂CO₃, HCl, BaCl₂, NaCl}</code> là <code>Na₂CO₃</code> (<code>M = 106</code>).',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 1:</b> Có thể nhận biết 4 dung dịch không màu <code>NaOH, HCl, Phenolphtalein, NaCl</code> mà không dùng thêm bất kỳ thuốc thử nào bên ngoài được không? Hãy trình bày cách làm!'
        },
        2: {
          howToThinkHtml: 'Sấy muối ngậm nước ở nhiệt độ vừa phải (chưa phân hủy gốc axit) bảo toàn nguyên vẹn số mol muối khan: <code>n(muối khan) = n(tinh thể ban đầu)</code>.',
          theoryApplyHtml: 'Chia <code>12.0 ÷ 120 = 0.10 mol</code> muối và <code>12.6 ÷ 18 = 0.70 mol</code> nước để chốt <code>n = 7</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 2:</b> Khi nung thạch cao sống <code>CaSO₄·2H₂O</code> ở khoảng <code>160 °C</code> để đúc tượng và bó bột y tế, nó mất đi <code>75%</code> lượng nước kết tinh tạo thành thạch cao nung. Hãy viết công thức và tính phần trăm khối lượng nước còn lại trong thạch cao nung!'
        },
        3: {
          howToThinkHtml: 'Khi ma trận bước 1 còn sót 2 lọ có hiện tượng y hệt nhau, đừng bỏ cuộc — hãy nhìn xuống đáy các ống nghiệm xem những <b>kết tủa vừa tạo ra</b> có bản chất hóa học khác nhau thế nào!',
          theoryApplyHtml: 'Kết tủa <code>BaCO₃</code> tan sủi bọt khí trong <code>H₂SO₄</code> còn kết tủa <code>BaSO₄</code> trơ trước <code>Na₂CO₃</code>, từ đó khóa chặt <code>(C) = H₂SO₄ (M = 98)</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 3:</b> Không dùng thuốc thử ngoài và cũng không đun nóng, làm thế nào để nhận biết 2 lọ mất nhãn đựng dung dịch <code>AlCl₃</code> và dung dịch <code>NaOH</code>? (Gợi ý: vận dụng kỹ thuật nhỏ từ từ đảo chiều của Chuyên đề 204!).'
        },
        4: {
          howToThinkHtml: 'Kết nối liên chuyên đề: coi tinh thể phèn <code>KAl(SO₄)₂·xH₂O</code> đơn giản là nguồn cung cấp <code>1 mol Al³⁺</code> trên mỗi mol tinh thể cho bài toán đồ thị kiềm – nhôm.',
          theoryApplyHtml: 'Giải <code>n(Al³⁺) = (0.16 + 0.04) ÷ 4 = 0.05 mol</code>, tìm <code>M = 474</code> rồi trừ <code>258</code> chia <code>18</code> được <code>x = 12</code>.',
          extensionHtml: '<b>Bài toán mở rộng từ Bài 4:</b> Nếu thay dung dịch <code>NaOH</code> ở Bài 4 bằng việc nhỏ từ từ dung dịch <code>Ba(OH)₂</code> dư vào dung dịch chứa <code>23.70 g</code> phèn chua <code>KAl(SO₄)₂·12H₂O</code> cho tới khi kết tủa ngừng thay đổi, lọc rửa sấy khô thu được bao nhiêu gam kết tủa? (Coi chừng hệ số <code>2</code> của <code>SO₄²⁻</code> trong phèn chua!).'
        }
      }
    }
  };
})();
