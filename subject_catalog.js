/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO — SUBJECT CONFIG, 6 DOMAINS, 6 WORLD TRADITIONS,
   4 PROGRESSIVE LEVELS (L6–12), CLASSIC LIBRARY & INTERNATIONAL CONTEST ATLAS
   ========================================================================== */

window.SUBJECT_CONFIG = {
  subjectKey: 'chemistry',
  storagePrefix: 'hoahoc_',
  brandTitle: 'Hóa Học Olympiad',
  brandSymbol: '🧪',
  encyclopediaLabel: 'Định Luật & Phản Ứng',
  levels: [1, 2, 3, 4],
  levelCodePrefix: { 1: 'C1', 2: 'C2', 3: 'C3', 4: 'C4' },
  levelShort: {
    1: 'Cấp 1 (L6–7)',
    2: 'Cấp 2 (L8–9 Chuyên)',
    3: 'Cấp 3 (L10–11)',
    4: 'Cấp 4 (QG & QT)'
  },
  levelPill: {
    1: 'Cấp 1·6-7',
    2: 'Cấp 2·8-9',
    3: 'Cấp 3·10-11',
    4: 'Cấp 4·QG-QT'
  },
  keypadTokens: [
    { label: 'a/b', insert: '/', title: 'Phân số / Tỉ lệ' },
    { label: '−', insert: '-', title: 'Dấu âm' },
    { label: '×10ⁿ', insert: 'e', title: 'Ký hiệu mũ khoa học (ví dụ 1.8e-5)' },
    { label: '%', insert: '%', title: 'Phần trăm' },
    { label: '→', insert: '→', title: 'Mũi tên phản ứng' },
    { label: '⇌', insert: '⇌', title: 'Cân bằng thuận nghịch' },
    { label: 'Δ', insert: 'Δ', title: 'Biến thiên Enthalpy/Gibbs' },
    { label: ':', insert: ':', title: 'Tỉ lệ mol / khối lượng' }
  ]
};

window.DOMAIN_CATALOG_V15 = [
  { key: 'atom', order: 1, icon: '①', short: 'Nguyên tử & Tinh thể', label: 'Trục 1: Cấu Tạo Nguyên Tử, Liên Kết VSEPR, Tinh Thể & Phức Chất' },
  { key: 'inorg', order: 2, icon: '②', short: 'Hóa Vô cơ & Chuyển hóa', label: 'Trục 2: Hóa Học Vô Cơ, Kim Loại – Phi Kim & Chuỗi Phản Ứng' },
  { key: 'analyt', order: 3, icon: '③', short: 'Bảo toàn, Đồ thị & pH', label: 'Trục 3: Định Luật Bảo Toàn, Đồ Thị Nhỏ Từ Từ, Cân Bằng Ion & Chuẩn Độ' },
  { key: 'phys', order: 4, icon: '④', short: 'Nhiệt, Động học & Điện hóa', label: 'Trục 4: Nhiệt Động Hóa Học, Động Học Tốc Độ & Pin – Điện Phân' },
  { key: 'org', order: 5, icon: '⑤', short: 'Hóa Hữu cơ & Cơ chế', label: 'Trục 5: Hóa Học Hữu Cơ, Đồng Phân Lập Thể, Cơ Chế & Tổng Hợp' },
  { key: 'lab', order: 6, icon: '⑥', short: 'Thực nghiệm & Phổ học', label: 'Trục 6: Thực Nghiệm Tách – Nhận Biết, Chuẩn Độ & Phổ MS/IR' }
];

window.TRADITION_CATALOG_V15 = [
  { key: 'vn', flag: 'VN', short: 'Chuyên & HSG Việt Nam', label: 'Việt Nam: Vào 10 Chuyên Hóa (KHTN, ĐHSP, PTNK, Ams, Lam Sơn, PBC) • HSG Tỉnh • Olympic 30/4 • Duyên Hải • VChO' },
  { key: 'ru_eu', flag: 'Nga/Mendeleev', short: 'Nga & Đông Âu (Mendeleev IMChO)', label: 'Nga & Đông Âu: Olympiad Quốc tế Mendeleev (IMChO) • All-Russian Chemistry Olympiad • Lomonosov • Kuzmenko' },
  { key: 'us', flag: 'Mỹ/Bắc Mỹ', short: 'Bắc Mỹ (USNCO / Waterloo)', label: 'Bắc Mỹ: U.S. National Chemistry Olympiad (USNCO – ACS) • Waterloo Chem 13 News & Avogadro Exam (Canada)' },
  { key: 'asia', flag: 'Úc/Châu Á', short: 'Châu Á – Úc (IJSO / ANCQ / SChO)', label: 'Châu Á – TBD: IJSO Quốc tế • ANCQ Hoàng gia Úc (RACI) • SJChO & SChO Singapore • Chemistry Grand Prix Nhật Bản' },
  { key: 'uk_eu', flag: 'Anh/Châu Âu', short: 'Anh & Âu (UKChO / Cambridge C3L6)', label: 'Anh & Châu Âu: UK Chemistry Olympiad (RSC) • Cambridge Chemistry Challenge (C3L6) • EOES' },
  { key: 'intl', flag: 'IChO', short: 'Đỉnh cao IChO Quốc Tế', label: 'Olympiad Hóa Học Quốc Tế (IChO): Bài toán Preparative & Competition đa phân môn' }
];

window.LEVEL_METADATA = {
  1: {
    grade: 1,
    baseTitle: 'Cấp Độ 1 (Lớp 6–7) — Nền Tảng KHTN Hóa Học: Hạt Cơ Bản – Đồng Vị, Bảo Toàn Khối Lượng, Nồng Độ – Độ Tan, Nhiệt Phản Ứng & Tách Chất',
    sub: 'Nguồn chuẩn: KHTN GDPT 2018 • ANCQ Hoàng gia Úc (Junior) • Vanda Science • IJSO Junior',
    color: '#10b981'
  },
  2: {
    grade: 2,
    baseTitle: 'Cấp Độ 2 (Lớp 8–9) — HSG THCS, Tuyển Sinh Vào 10 Chuyên Hóa & IJSO: Bảng Tuần Hoàn, Nhiệt Nhôm, Đồ Thị CO₂ / Al³⁺, Este & Nhận Biết',
    sub: 'Nguồn chuẩn: Đề vào 10 Chuyên Hóa KHTN, ĐHSP, PTNK, Hà Nội – Ams • HSG Hóa 9 Cấp Tỉnh • IJSO Quốc tế • SJChO Singapore',
    color: '#d97706'
  },
  3: {
    grade: 3,
    baseTitle: 'Cấp Độ 3 (Lớp 10–11) — Chuyên THPT & Olympic Khu Vực: Hình Học VSEPR – Tinh Thể, Bảo Toàn e, Đường Cong Chuẩn Độ pH, Nhiệt Động & Cơ Chế Hữu Cơ',
    sub: 'Nguồn chuẩn: Olympic 30/4 • Duyên hải Bắc Bộ • USNCO (Mỹ) • UKChO & Cambridge C3L6 (Anh) • ANCQ Senior',
    color: '#0d9488'
  },
  4: {
    grade: 4,
    baseTitle: 'Cấp Độ 4 (Lớp 11–12) — HSG Quốc Gia VChO, Mendeleev & IChO: Phức Chất, Pin Nernst – Điện Phân, Động Học Arrhenius, Tích Số Tan Ksp, Peptit & Phổ MS/IR',
    sub: 'Nguồn chuẩn: Đề HSG Quốc gia VChO • Mendeleev Olympiad (IMChO) • Tuyển tập IChO Preparatory & Competition',
    color: '#7c3aed'
  }
};

window.SUBJECT_SYLLABUS_BLUEPRINT = [
  { id: 101, grade: 1, domain: 'atom', rank: 1, vizId: 'chem_101_atom', traditions: ['vn', 'asia'], shortTitle: 'Hạt Cơ Bản (p, n, e), Đồng Vị & Nguyên Tử Khối Trung Bình' },
  { id: 102, grade: 1, domain: 'inorg', rank: 2, vizId: 'chem_102_masslaw', traditions: ['vn', 'asia'], shortTitle: 'Bảo Toàn Khối Lượng, Mol & Tỉ Khối Hỗn Hợp Khí' },
  { id: 103, grade: 1, domain: 'analyt', rank: 3, vizId: 'chem_103_solub', traditions: ['vn', 'ru_eu'], shortTitle: 'Pha Trộn Dung Dịch Đường Chéo & Độ Tan Kết Tinh Muối' },
  { id: 104, grade: 1, domain: 'phys', rank: 4, vizId: 'chem_104_exoendo', traditions: ['asia', 'us'], shortTitle: 'Phản Ứng Tỏa Nhiệt – Thu Nhiệt & Các Yếu Tố Tốc Độ' },
  { id: 105, grade: 1, domain: 'org', rank: 5, vizId: 'chem_105_fuel', traditions: ['asia', 'uk_eu'], shortTitle: 'Đốt Cháy Hiđrocacbon Cơ Bản & Lập Công Thức Thực Nghiệm' },
  { id: 106, grade: 1, domain: 'lab', rank: 6, vizId: 'chem_106_separ', traditions: ['asia', 'uk_eu'], shortTitle: 'Chiết, Chưng Cất, Kết Tinh & Hệ Số Rf Sắc Ký Giấy' },

  { id: 201, grade: 2, domain: 'atom', rank: 1, vizId: 'chem_201_period', traditions: ['vn', 'ru_eu'], shortTitle: 'Cấu Hình Electron & Biện Luận Vị Trí Bảng Tuần Hoàn' },
  { id: 202, grade: 2, domain: 'inorg', rank: 2, vizId: 'chem_202_thermite', traditions: ['vn', 'ru_eu'], shortTitle: 'Phản Ứng Nhiệt Nhôm & Khử Oxit Kim Loại Bằng CO / H₂' },
  { id: 203, grade: 2, domain: 'analyt', rank: 3, vizId: 'chem_203_co2graph', traditions: ['vn', 'asia'], shortTitle: 'Đồ Thị Sục CO₂ Vào Dung Dịch Kiềm & Nhỏ Từ Từ H⁺ Vào CO₃²⁻' },
  { id: 204, grade: 2, domain: 'analyt', rank: 4, vizId: 'chem_204_al3graph', traditions: ['vn', 'ru_eu'], shortTitle: 'Đồ Thị Kết Tủa Lưỡng Tính Al(OH)₃ & Bảo Toàn Điện Tích' },
  { id: 205, grade: 2, domain: 'org', rank: 5, vizId: 'chem_205_ester', traditions: ['vn', 'uk_eu'], shortTitle: 'Biện Luận Este – Chất Béo & Bảo Toàn Khối Lượng Xà Phòng Hóa' },
  { id: 206, grade: 2, domain: 'lab', rank: 6, vizId: 'chem_206_ident', traditions: ['vn', 'ru_eu'], shortTitle: 'Ma Trận Nhận Biết Không Thuốc Thử Ngoài & Muối Ngậm Nước' },

  { id: 301, grade: 3, domain: 'atom', rank: 1, vizId: 'chem_301_vsepr', traditions: ['us', 'uk_eu', 'vn'], shortTitle: 'Hình Học Phân Tử VSEPR, Lai Hóa & Ô Mạng Tinh Thể Lập Phương' },
  { id: 302, grade: 3, domain: 'inorg', rank: 2, vizId: 'chem_302_redox', traditions: ['vn', 'ru_eu'], shortTitle: 'Bảo Toàn Electron Hỗn Hợp Quy Đổi Fe–Cu–O–S Với HNO₃' },
  { id: 303, grade: 3, domain: 'analyt', rank: 3, vizId: 'chem_303_titrat', traditions: ['us', 'vn', 'asia'], shortTitle: 'Dung Dịch Đệm Henderson–Hasselbalch & Đường Cong Chuẩn Độ pH' },
  { id: 304, grade: 3, domain: 'phys', rank: 4, vizId: 'chem_304_thermo', traditions: ['us', 'uk_eu', 'vn'], shortTitle: 'Chu Trình Hess, Năng Lượng Tự Do Gibbs ΔG° & Cân Bằng Kp / Kc' },
  { id: 305, grade: 3, domain: 'org', rank: 5, vizId: 'chem_305_stereo', traditions: ['uk_eu', 'vn', 'intl'], shortTitle: 'Đồng Phân Lập Thể (E/Z, R/S) & Cơ Chế Phản Ứng SN1 – SN2 – AE' },
  { id: 306, grade: 3, domain: 'lab', rank: 6, vizId: 'chem_306_redoxtit', traditions: ['asia', 'us', 'intl'], shortTitle: 'Chuẩn Độ KMnO₄ & Đo Oxy Hòa Tan Winkler (Iot – Thiosunfat)' },

  { id: 401, grade: 4, domain: 'atom', rank: 1, vizId: 'chem_401_complex', traditions: ['ru_eu', 'intl'], shortTitle: 'Thuyết Trường Tinh Thể Phức Chất (Δo, Từ Tính) & Động Học Phóng Xạ' },
  { id: 402, grade: 4, domain: 'phys', rank: 2, vizId: 'chem_402_electro', traditions: ['vn', 'us', 'intl'], shortTitle: 'Pin Điện Hóa Nernst & Đồ Thị Điện Phân Hỗn Hợp Theo Thời Gian' },
  { id: 403, grade: 4, domain: 'phys', rank: 3, vizId: 'chem_403_kinetics', traditions: ['us', 'uk_eu', 'intl'], shortTitle: 'Động Học Phản Ứng Bậc 1–2, Phương Trình Arrhenius & Trạng Thái Dừng' },
  { id: 404, grade: 4, domain: 'analyt', rank: 4, vizId: 'chem_404_ksp', traditions: ['vn', 'ru_eu', 'intl'], shortTitle: 'Tích Số Tan Ksp, Kết Tủa Phân Đoạn & Cân Bằng Tạo Phức' },
  { id: 405, grade: 4, domain: 'org', rank: 5, vizId: 'chem_405_peptid', traditions: ['vn', 'uk_eu', 'intl'], shortTitle: 'Thủy Phân Peptit, Vòng Haworth Đường & Tổng Hợp Hữu Cơ Đa Bước' },
  { id: 406, grade: 4, domain: 'lab', rank: 6, vizId: 'chem_406_spec', traditions: ['uk_eu', 'us', 'intl'], shortTitle: 'Giải Mã Phổ Khối MS – Hồng Ngoại IR & Độ Bất Bão Hòa DBE' }
];

window.CURRICULUM_TAXONOMY_V15 = {};
window.SUBJECT_SYLLABUS_BLUEPRINT.forEach(it => {
  window.CURRICULUM_TAXONOMY_V15[it.id] = { domain: it.domain, rank: it.rank, traditions: it.traditions };
});

window.WORLD_OLYMPIAD_LIBRARY_V15 = [
  {
    badge: '🇻🇳 Tủ Sách Chuyên Hóa Việt Nam',
    title: 'Đào Tạo Học Sinh Giỏi Hóa Học THCS – THPT & Phương Pháp Bảo Toàn',
    authors: 'Đào Hữu Vinh, Nguyễn Tinh Dung, Ngô Ngọc An, Hoàng Nhâm, Cao Cự Giác',
    tradition: 'vn',
    grades: [1, 2, 3, 4],
    focus: 'Hệ thống tư duy bảo toàn (khối lượng, nguyên tố, electron, điện tích), quy đổi hỗn hợp, đồ thị sục khí và hữu cơ biện luận.',
    whyGreat: 'Biến những bài toán hỗn hợp vô cơ – hữu cơ nhiều giai đoạn thành hệ phương trình bảo toàn ngắn gọn, trong sáng.',
    sampleIds: [203, 204, 302, 402]
  },
  {
    badge: '🇷🇺 Trường Phái Mendeleev & Nga',
    title: 'Tuyển Tập Olympiad Hóa Học Quốc Tế Mendeleev (IMChO) & Lomonosov',
    authors: 'Khoa Hóa học ĐHQG Moscow (MSU) — V.V. Lunin, N.E. Kuzmenko',
    tradition: 'ru_eu',
    grades: [2, 3, 4],
    focus: 'Các bài toán "ô chữ vô cơ" dựa trên màu sắc, tinh thể ngậm nước, hàm lượng % khối lượng và phản ứng đặc trưng bất ngờ.',
    whyGreat: 'Rèn khả năng kết hợp suy luận định tính (hiện tượng, kết tủa, khí) với kiểm chứng định lượng phân tử khối chính xác.',
    sampleIds: [103, 202, 206, 401]
  },
  {
    badge: '🇺🇸 Chuẩn Hóa Lý & Phân Tích Bắc Mỹ',
    title: 'Chemical Principles (Zumdahl / Atkins) & Tuyển Tập Đề Thi USNCO',
    authors: 'Steven Zumdahl, Peter Atkins, American Chemical Society (ACS)',
    tradition: 'us',
    grades: [1, 3, 4],
    focus: 'Hình học phân tử VSEPR, nhiệt động học Gibbs, động học Arrhenius, pin Nernst và chuẩn độ thực nghiệm chính xác.',
    whyGreat: 'Giải thích tường tận "vì sao phản ứng tự diễn biến" qua năng lượng và cấu trúc electron thay vì học thuộc lòng phương trình.',
    sampleIds: [301, 303, 304, 403]
  },
  {
    badge: '🇬🇧 Trường Phái Cơ Chế Hữu Cơ Anh Quốc',
    title: 'Organic Chemistry (Clayden) & UKChO / Cambridge Chemistry Challenge (C3L6)',
    authors: 'Jonathan Clayden, Nick Greeves, Stuart Warren & Royal Society of Chemistry',
    tradition: 'uk_eu',
    grades: [2, 3, 4],
    focus: 'Cơ chế dịch chuyển mũi tên cong, lập thể học R/S – E/Z, tổng hợp hoạt chất dược phẩm thực tế và giải phổ MS/IR.',
    whyGreat: 'Giúp học sinh tự suy luận sản phẩm của phản ứng mới chưa từng gặp dựa trên mật độ điện tử và hiệu ứng không gian.',
    sampleIds: [205, 305, 405, 406]
  },
  {
    badge: '🇦🇺 Olympiad Hóa Học Trẻ Châu Á – Úc',
    title: 'Australian National Chemistry Quiz (ANCQ), IJSO & Singapore Chemistry Olympiad',
    authors: 'Royal Australian Chemical Institute (RACI) & IJSO Scientific Committee',
    tradition: 'asia',
    grades: [1, 2, 3],
    focus: 'Hóa học môi trường, chuẩn độ Winkler đo chất lượng nước, năng lượng xanh, sắc ký tách chất và đọc đồ thị thực nghiệm.',
    whyGreat: 'Đưa Hóa học gắn liền với đời sống, y sinh và kỹ thuật hiện đại ngay từ lớp 6–9.',
    sampleIds: [101, 106, 203, 306]
  },
  {
    badge: '🌍 Đỉnh Cao Hóa Học Thế Giới',
    title: 'Tuyển Tập Bài Toán Chuẩn Bị & Đề Thi Chính Thức IChO (Preparatory Problems)',
    authors: 'International Chemistry Olympiad Steering & Host Committees',
    tradition: 'intl',
    grades: [4],
    focus: 'Tích hợp ô mạng tinh thể tia X, phức chất kim loại chuyển tiếp, cân bằng đa nấc Ksp – Kf, động học enzyme/xúc tác và tổng hợp toàn phần.',
    whyGreat: 'Chuẩn mực cao nhất để rèn tư duy nghiên cứu hóa học liên ngành trước bậc đại học.',
    sampleIds: [401, 404, 405, 406]
  }
];

window.US_INTL_CONTEST_GUIDE = [
  {
    region: 'Úc & Quốc Tế • Lớp 7–12',
    ages: '12–18 tuổi',
    name: 'Australian National Chemistry Quiz (ANCQ — Hoàng Gia Úc RACI)',
    format: '30 câu hỏi tư duy dữ liệu, bảng biểu và thí nghiệm trong 60 phút, chia rõ bảng Junior (L7–8), Intermediate (L9–10), Senior (L11–12).',
    signature: 'Không đố mẹo tính toán nặng mà xoáy sâu vào đọc bảng tuần hoàn, đồ thị độ tan, tốc độ phản ứng và hóa học thực tiễn.',
    sampleId: 103,
    sampleExam: 1
  },
  {
    region: 'Việt Nam • Lớp 8–9',
    ages: '13–15 tuổi',
    name: 'Tuyển Sinh Vào Lớp 10 Chuyên Hóa (KHTN, ĐHSP, PTNK, Hà Nội – Ams)',
    format: '4–6 câu tự luận lớn (120–150 phút): Chuỗi chuyển hóa – Nhận biết, Đồ thị CO₂/Al³⁺, Hỗn hợp Vô cơ bảo toàn, Biện luận Hữu cơ Este – Hiđrocacbon & Độ tan.',
    signature: 'Đặc trưng bởi kỹ thuật bảo toàn nguyên tố – khối lượng, quy đổi hỗn hợp và biện luận công thức cấu tạo hữu cơ chặt chẽ.',
    sampleId: 203,
    sampleExam: 1
  },
  {
    region: 'Quốc Tế Trẻ • Dưới 16 tuổi',
    ages: '12–15 tuổi',
    name: 'International Junior Science Olympiad (IJSO — Phần Hóa Học & Chuẩn Độ)',
    format: 'Trắc nghiệm + Tự luận định lượng + Thực hành chuẩn độ thể tích / phân tích định tính.',
    signature: 'Kết nối chặt chẽ mol, nồng độ, pH, chuẩn độ axit–bazơ / oxy hóa–khử với các bài toán môi trường và sinh hóa.',
    sampleId: 306,
    sampleExam: 1
  },
  {
    region: 'Mỹ (ACS) • THPT',
    ages: '15–18 tuổi',
    name: 'U.S. National Chemistry Olympiad (USNCO Local & National Exam)',
    format: 'Phần I: 60 câu trắc nghiệm tốc độ (90–110p); Phần II: 8 bài tự luận sâu (105p); Phần III: 2 bài thiết kế thực nghiệm phòng lab.',
    signature: 'Phủ cực đều VSEPR, nhiệt động Gibbs, động học, cân bằng dung dịch đệm, điện hóa Nernst và cơ chế hữu cơ.',
    sampleId: 303,
    sampleExam: 1
  },
  {
    region: 'Anh Quốc (RSC & Cambridge) • Lớp 10–12',
    ages: '15–18 tuổi',
    name: 'UK Chemistry Olympiad (UKChO) & Cambridge Chemistry Challenge (C3L6)',
    format: '5–6 bài toán bối cảnh nghiên cứu thật (2 giờ) lấy trực tiếp từ các công bố khoa học mới trên tạp chí Nature / JACS.',
    signature: 'Cung cấp gợi ý dẫn dắt từng ý nhỏ để học sinh tự giải mã cấu trúc phân tử mới, ô mạng tinh thể và phổ MS/IR.',
    sampleId: 406,
    sampleExam: 1
  },
  {
    region: 'Nga & Đông Âu • THPT Đỉnh Cao',
    ages: '15–18 tuổi',
    name: 'International Mendeleev Chemistry Olympiad (IMChO)',
    format: 'Vòng 1 (8 bài bắt buộc) + Vòng 2 (chọn 5 bài theo 5 chuyên ngành: Vô cơ, Phân tích, Hóa lý, Hữu cơ, Hóa sinh) + Vòng 3 Thực hành 5 giờ.',
    signature: 'Nổi tiếng toàn cầu với độ sâu học thuật ngang ngửa hoặc vượt IChO, đặc biệt ở mảng Vô cơ định lượng và Tổng hợp hữu cơ.',
    sampleId: 401,
    sampleExam: 1
  },
  {
    region: 'Việt Nam • Lớp 10–12',
    ages: '15–18 tuổi',
    name: 'Olympic 30/4, Duyên Hải Bắc Bộ & Kỳ Thi HSG Quốc Gia Hóa Học (VChO)',
    format: 'VChO gồm 2 ngày thi Lý thuyết (180 phút/ngày): Ngày 1 thiên về Cấu tạo – Hóa lý – Vô cơ – Phân tích; Ngày 2 thiên về Hữu cơ – Hóa sinh – Phổ học.',
    signature: 'Đòi hỏi tính chính xác tuyệt đối trong tính toán cân bằng ion đa nấc (Ksp, Ka, Kf) và cơ chế tổng hợp hữu cơ đa bước.',
    sampleId: 404,
    sampleExam: 1
  },
  {
    region: 'Toàn Cầu • Đỉnh Cao THPT',
    ages: '16–19 tuổi',
    name: 'International Chemistry Olympiad (IChO)',
    format: '8–9 bài toán Lý thuyết tổng hợp (5 giờ) + 3 bài Thực hành tổng hợp hữu cơ & phân tích chuẩn độ (5 giờ).',
    signature: 'Kết tinh nghệ thuật mô hình hóa cấu trúc phân tử, động học – nhiệt động học và tư duy hóa học xanh bền vững.',
    sampleId: 405,
    sampleExam: 1
  }
];
