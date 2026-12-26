/* ==========================================================================
   HÓA HỌC OLYMPIAD STUDIO v3.0 — GLOBAL WORLD ARCHIVE EDITION
   52 Core Topics (208 Problems & 208 5-Stage SVG Virtual Labs) • 20 Exam Sets
   8 Global Traditions • 20 World Organizations & Open Archives •
   20 Classic Textbooks • 22 International Chemistry Competitions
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
  { key: 'atom', order: 1, icon: '①', short: 'Nguyên tử, MO & Tinh thể', label: 'Trục 1: Cấu Tạo Nguyên Tử, Liên Kết VSEPR – MO, Tinh Thể & Phức Chất' },
  { key: 'inorg', order: 2, icon: '②', short: 'Hóa Vô cơ & Phân tích nhiệt', label: 'Trục 2: Hóa Học Vô Cơ, Kim Loại – Phi Kim, Nhiệt Trọng Lượng TGA & Bảo Toàn e' },
  { key: 'phys', order: 3, icon: '③', short: 'Khí, Nhiệt, Dung dịch & Điện hóa', label: 'Trục 3: Định Luật Khí, Nhiệt Động, Tính Chất Tập Hợp, Động Học & Pin – Điện Phân' },
  { key: 'analyt', order: 4, icon: '④', short: 'Dung dịch, Đồ thị & pH/Ksp', label: 'Trục 4: Nồng Độ – Độ Tan, Đồ Thị Nhỏ Từ Từ, Chỉ Thị pH, Đệm & Tích Số Tan Ksp' },
  { key: 'org', order: 5, icon: '⑤', short: 'Hóa Hữu cơ, Cơ chế & Đóng vòng', label: 'Trục 5: Hóa Học Hữu Cơ, Lập Thể, Cơ Chế SN/AE, Đóng Vòng Diels–Alder & Tổng Hợp' },
  { key: 'lab', order: 6, icon: '⑥', short: 'Thực nghiệm & Phổ UV/MS/IR/NMR', label: 'Trục 6: Thực Nghiệm Tách – Chuẩn Độ & Tứ Trụ Phổ Học (UV–Vis, MS, IR, ¹H/¹³C-NMR)' }
];

window.TRADITION_CATALOG_V15 = [
  { key: 'vn', flag: '🇻🇳 VN', short: 'Việt Nam (Chuyên & VChO)', label: 'Việt Nam: Vào 10 Chuyên Hóa (KHTN, ĐHSP, PTNK, Ams, Lam Sơn, PBC) • Olympic 30/4 • Hùng Vương • Duyên Hải • VChO & TST' },
  { key: 'ru_eu', flag: '🇷🇺 Nga/Mendeleev', short: 'Nga & Đông Âu (IMChO / Vseros)', label: 'Nga, Đông Âu & Trung Á: Mendeleev (IMChO – MSU) • All-Russian (Vseros) • Lomonosov • Bekturov (Kazakhstan) • White Nights' },
  { key: 'eu_cont', flag: '🇪🇺 Lục địa Âu', short: 'Lục địa Âu (Đức/Séc/Ba Lan/Pháp)', label: 'Châu Âu Lục Địa: Đức (GDCh & Chemie – die stimmt!) • CH Séc (Chemická olympiáda) • Ba Lan (Olimpiada Chemiczna) • Pháp (ONC) • BChO & NChO • EOES' },
  { key: 'uk_eu', flag: '🇬🇧 Anh/Commonwealth', short: 'Anh & Khối TVC (RSC / Cambridge)', label: 'Anh Quốc & Khối Thịnh Vượng Chung: RSC (UKChO, Schools\' Analyst, Top of the Bench) • Cambridge (C3L6 & Chemistry Race)' },
  { key: 'us', flag: '🇺🇸🇨🇦 Bắc Mỹ', short: 'Mỹ & Canada (ACS / Waterloo)', label: 'Bắc Mỹ: ACS (USNCO Local, National & Study Camp) • CEF (You Be The Chemist) • WUCT • Waterloo (Chem 13 News & Avogadro) • CCO Canada' },
  { key: 'asia', flag: '🌏 Châu Á – Úc', short: 'Châu Á – Úc (CChO/Nhật/Ấn/Úc/IJSO)', label: 'Châu Á – TBD: IJSO • Trung Quốc (CChO – CCS) • Nhật Bản (Kagaku Grand Prix – CSJ) • Ấn Độ (INChO – HBCSE) • Singapore (SJChO/SChO) • Úc (RACI ANCQ)' },
  { key: 'latam', flag: '🌎 Ibero/Mỹ Latinh', short: 'Ibero-America (OIAQ / OBQ)', label: 'Mỹ Latinh & Bán đảo Iberia: Olimpiada Iberoamericana de Química (OIAQ) • Brazil (OBQ & OBQJr) • Tây Ban Nha (OEQ)' },
  { key: 'intl', flag: '🌍 Toàn Cầu', short: 'Toàn Cầu (IChO / IUPAC / IChTo)', label: 'Đỉnh Cao Toàn Cầu: International Chemistry Olympiad (IChO) • Chuẩn Quốc tế IUPAC • Giải Tranh biện Hóa học Quốc tế (IChTo)' }
];

window.LEVEL_METADATA = {
  1: {
    grade: 1,
    baseTitle: 'Cấp Độ 1 (Lớp 6–7) — Toàn Diện Hóa Học Thiếu Niên Đầu Cấp: Đồng Vị, Hóa Trị – NPK, Chất Dư – Hiệu Suất, Chuyển Thể – Graham, C% ↔ C_M Bình Định Mức, Độ Tan, pH, Khí, Sắc Ký & Oxy Không Khí – Nước Cứng',
    sub: 'Nguồn chuẩn: KHTN GDPT 2018 • ANCQ Junior (RACI Úc) • CEF You Be The Chemist (Mỹ) • RSC Salters & Top of the Bench (Anh) • Chemie – die stimmt! (Đức) • Vanda Global',
    color: '#10b981'
  },
  2: {
    grade: 2,
    baseTitle: 'Cấp Độ 2 (Lớp 8–9) — Đỉnh Cao Thiếu Niên THCS, Vào 10 Chuyên Hóa & IJSO: Bảng Tuần Hoàn, Thanh Kim Loại Δm, Hỗn Hợp Na–Ba–Al–Zn, Nhiệt Nhôm, Thang H₃PO₄ – Nitrat, Đồ Thị CO₂/Al³⁺, Oleum, Anken–Ankin, Độ Rượu – Lên Men – Tráng Bạc, Tinh Chế Khí, TGA & Beer–Lambert',
    sub: 'Nguồn chuẩn: Vào 10 Chuyên Hóa (KHTN, ĐHSP, PTNK, Ams) • IJSO Quốc tế • Vseros 8–9 (Nga) • SJChO Singapore • EOES Châu Âu • Chemická olympiáda D/C (Séc) • OBQJr Brazil',
    color: '#d97706'
  },
  3: {
    grade: 3,
    baseTitle: 'Cấp Độ 3 (Lớp 10–11) — Chuyên THPT & Quốc Gia Các Cường Quốc: Tinh Thể, MO – Born–Haber, Quy Đổi e, Halogen, Bom Nhiệt Lượng Kế ΔU↔ΔH & Kirchhoff, Tính Chất Tập Hợp, Đệm & Phân Số α(pH), Lập Thể, Thế Thơm SE_Ar – Aldol – Haloform & Chuẩn Độ Winkler',
    sub: 'Nguồn chuẩn: Olympic 30/4 & Duyên Hải • USNCO (ACS Mỹ) • Waterloo Chem 13 & Avogadro (Canada) • UKChO & Cambridge C3L6 (Anh) • CChO (Trung Quốc) • Kagaku GP (Nhật) • INChO (Ấn Độ)',
    color: '#0d9488'
  },
  4: {
    grade: 4,
    baseTitle: 'Cấp Độ 4 (Lớp 11–12) — Đỉnh Cao VChO, Mendeleev & IChO: Phức Chất CFSE, Nhiễu Xạ Tia X Bragg & Wüstite Fe₁₋ₓO, Động Học, Điện Hóa Nernst, Giản Đồ Frost – Pourbaix & Pin Nhiên Liệu, Ksp, Chuẩn Độ EDTA – Trao Đổi Ion, Peptit, Điểm Đẳng Điện pI – Cơ Kim Grignard – Ozon Phân – Baeyer–Villiger, Diels–Alder & Phổ MS/IR/¹H-NMR',
    sub: 'Nguồn chuẩn: VChO & TST Việt Nam • Mendeleev (IMChO) • Olimpiada Chemiczna (Ba Lan) • Chemická olympiáda A (Séc) • BChO/NChO • OIAQ • IChO Preparatory & Official',
    color: '#7c3aed'
  }
};

window.SUBJECT_SYLLABUS_BLUEPRINT = [
  /* CẤP 1 (L6–7 — 13 Chuyên đề • 52 Bài) */
  { id: 101, grade: 1, domain: 'atom', rank: 1, vizId: 'chem_101_atom', traditions: ['vn', 'asia'], shortTitle: 'Hạt Cơ Bản (p, n, e), Đồng Vị & Nguyên Tử Khối Trung Bình' },
  { id: 109, grade: 1, domain: 'atom', rank: 2, vizId: 'chem_109_valence', traditions: ['vn', 'asia', 'us'], shortTitle: 'Quy Tắc Hóa Trị, Công Thức Khoáng Vật & Độ Dinh Dưỡng Phân Bón NPK' },
  { id: 102, grade: 1, domain: 'inorg', rank: 3, vizId: 'chem_102_masslaw', traditions: ['vn', 'asia'], shortTitle: 'Bảo Toàn Khối Lượng, Mol & Tỉ Khối Hỗn Hợp Khí' },
  { id: 110, grade: 1, domain: 'inorg', rank: 4, vizId: 'chem_110_limiting', traditions: ['vn', 'uk_eu', 'eu_cont'], shortTitle: 'Chất Dư – Chất Hết, Độ Tinh Khiết Quặng & Hiệu Suất Phản Ứng (H%)' },
  { id: 111, grade: 1, domain: 'phys', rank: 5, vizId: 'chem_111_phase_diff', traditions: ['uk_eu', 'us', 'asia'], shortTitle: 'Đồ Thị Chuyển Thể Rắn–Lỏng–Khí (Nhiệt Ẩn) & Định Luật Khuếch Tán Graham' },
  { id: 108, grade: 1, domain: 'phys', rank: 6, vizId: 'chem_108_gaslaw', traditions: ['eu_cont', 'us', 'asia'], shortTitle: 'Định Luật Khí Boyle–Charles, Túi Khí NaN₃ & Thu Khí Đẩy Nước' },
  { id: 104, grade: 1, domain: 'phys', rank: 7, vizId: 'chem_104_exoendo', traditions: ['asia', 'us'], shortTitle: 'Phản Ứng Tỏa Nhiệt – Thu Nhiệt & Các Yếu Tố Tốc Độ' },
  { id: 113, grade: 1, domain: 'analyt', rank: 8, vizId: 'chem_113_molar_dilute', traditions: ['vn', 'uk_eu', 'us'], shortTitle: 'Nồng Độ Mol (C_M), Cầu Nối C% ↔ C_M Theo Khối Lượng Riêng D & Pha Chế Bình Định Mức' },
  { id: 103, grade: 1, domain: 'analyt', rank: 9, vizId: 'chem_103_solub', traditions: ['vn', 'ru_eu'], shortTitle: 'Pha Trộn Dung Dịch Đường Chéo & Độ Tan Kết Tinh Muối' },
  { id: 107, grade: 1, domain: 'analyt', rank: 10, vizId: 'chem_107_phind', traditions: ['us', 'uk_eu', 'eu_cont'], shortTitle: 'Thang pH, Chỉ Thị Bắp Cải Tím Anthocyanin & Trung Hòa Kháng Axit' },
  { id: 105, grade: 1, domain: 'org', rank: 11, vizId: 'chem_105_fuel', traditions: ['asia', 'uk_eu'], shortTitle: 'Đốt Cháy Hiđrocacbon Cơ Bản & Lập Công Thức Thực Nghiệm' },
  { id: 106, grade: 1, domain: 'lab', rank: 12, vizId: 'chem_106_separ', traditions: ['asia', 'uk_eu'], shortTitle: 'Chiết, Chưng Cất, Kết Tinh & Hệ Số Rf Sắc Ký Giấy' },
  { id: 112, grade: 1, domain: 'lab', rank: 13, vizId: 'chem_112_air_water', traditions: ['uk_eu', 'eu_cont', 'vn'], shortTitle: 'Thực Nghiệm Đo Oxy Không Khí, Ăn Mòn Gỉ Sắt, Nước Cứng & Bột Nở NaHCO₃' },

  /* CẤP 2 (L8–9 — 15 Chuyên đề • 60 Bài) */
  { id: 201, grade: 2, domain: 'atom', rank: 1, vizId: 'chem_201_period', traditions: ['vn', 'ru_eu'], shortTitle: 'Cấu Hình Electron & Biện Luận Vị Trí Bảng Tuần Hoàn' },
  { id: 202, grade: 2, domain: 'inorg', rank: 2, vizId: 'chem_202_thermite', traditions: ['vn', 'ru_eu'], shortTitle: 'Phản Ứng Nhiệt Nhôm & Khử Oxit Kim Loại Bằng CO / H₂' },
  { id: 209, grade: 2, domain: 'inorg', rank: 3, vizId: 'chem_209_metal_plate', traditions: ['vn', 'ru_eu', 'asia'], shortTitle: 'Dãy Hoạt Động Kim Loại, Tăng Giảm Thanh Kim Loại (Δm) & Hỗn Hợp Đẩy Muối' },
  { id: 215, grade: 2, domain: 'inorg', rank: 4, vizId: 'chem_215_amphoteric_zn_al', traditions: ['vn', 'ru_eu', 'asia'], shortTitle: 'Hỗn Hợp Na–Ba–Al–Zn Vào Nước vs Kiềm Dư & Quy Đổi Nguyên Tử {Na, Ba, O}' },
  { id: 208, grade: 2, domain: 'inorg', rank: 5, vizId: 'chem_208_tga', traditions: ['eu_cont', 'ru_eu', 'uk_eu', 'vn'], shortTitle: 'Phân Tích Nhiệt Trọng Lượng Đa Nấc (TGA) & Ô Chữ Muối Vô Cơ' },
  { id: 214, grade: 2, domain: 'inorg', rank: 6, vizId: 'chem_214_h3po4_nitrate', traditions: ['vn', 'ru_eu', 'asia'], shortTitle: 'Thang Ba Nấc Tỉ Số T (H₃PO₄ + Kiềm), Phản Ứng Muối Axit & Nhiệt Phân Muối Nitrat' },
  { id: 203, grade: 2, domain: 'analyt', rank: 7, vizId: 'chem_203_co2graph', traditions: ['vn', 'asia'], shortTitle: 'Đồ Thị Sục CO₂ Vào Dung Dịch Kiềm & Nhỏ Từ Từ H⁺ Vào CO₃²⁻' },
  { id: 204, grade: 2, domain: 'analyt', rank: 8, vizId: 'chem_204_al3graph', traditions: ['vn', 'ru_eu'], shortTitle: 'Đồ Thị Kết Tủa Lưỡng Tính Al(OH)₃ & Bảo Toàn Điện Tích' },
  { id: 210, grade: 2, domain: 'analyt', rank: 9, vizId: 'chem_210_oleum_acid', traditions: ['vn', 'ru_eu', 'eu_cont'], shortTitle: 'Pha Chế Oleum (H₂SO₄·nSO₃), Kim Loại – Oxit Với H₂SO₄ Đặc & Bảo Toàn Axit' },
  { id: 211, grade: 2, domain: 'org', rank: 10, vizId: 'chem_211_unsat_hc', traditions: ['vn', 'ru_eu', 'asia'], shortTitle: 'Hiđrocacbon Không No (Anken–Ankin), Crăckinh, Bảo Toàn Liên Kết π & Kết Tủa Ag₂C₂' },
  { id: 212, grade: 2, domain: 'org', rank: 11, vizId: 'chem_212_etoh_gluco', traditions: ['vn', 'asia', 'eu_cont'], shortTitle: 'Độ Rượu (Tác Dụng Na), Lên Men Tinh Bột–Glucozơ, Tráng Bạc & Cân Bằng Este Hóa' },
  { id: 205, grade: 2, domain: 'org', rank: 12, vizId: 'chem_205_ester', traditions: ['vn', 'uk_eu'], shortTitle: 'Biện Luận Este – Chất Béo & Bảo Toàn Khối Lượng Xà Phòng Hóa' },
  { id: 206, grade: 2, domain: 'lab', rank: 13, vizId: 'chem_206_ident', traditions: ['vn', 'ru_eu'], shortTitle: 'Ma Trận Nhận Biết Không Thuốc Thử Ngoài & Muối Ngậm Nước' },
  { id: 213, grade: 2, domain: 'lab', rank: 14, vizId: 'chem_213_gas_purify', traditions: ['vn', 'eu_cont', 'uk_eu'], shortTitle: 'Dây Chuyền Điều Chế – Rửa Khí – Làm Khô Khí & Tách Tinh Khiết Hỗn Hợp Vô Cơ' },
  { id: 207, grade: 2, domain: 'lab', rank: 15, vizId: 'chem_207_beer', traditions: ['asia', 'eu_cont', 'uk_eu'], shortTitle: 'Định Luật Quang Phổ Hấp Thụ Beer–Lambert (A = ε·l·c) & Đường Chuẩn' },

  /* CẤP 3 (L10–11 — 12 Chuyên đề • 48 Bài) */
  { id: 301, grade: 3, domain: 'atom', rank: 1, vizId: 'chem_301_vsepr', traditions: ['us', 'uk_eu', 'vn'], shortTitle: 'Hình Học Phân Tử VSEPR, Lai Hóa & Ô Mạng Tinh Thể Lập Phương' },
  { id: 308, grade: 3, domain: 'atom', rank: 2, vizId: 'chem_308_moborn', traditions: ['asia', 'uk_eu', 'intl'], shortTitle: 'Giản Đồ Orbital Phân Tử (MO), Từ Tính & Chu Trình Nhiệt Born–Haber' },
  { id: 302, grade: 3, domain: 'inorg', rank: 3, vizId: 'chem_302_redox', traditions: ['vn', 'ru_eu'], shortTitle: 'Bảo Toàn Electron Hỗn Hợp Quy Đổi Fe–Cu–O–S Với HNO₃' },
  { id: 309, grade: 3, domain: 'inorg', rank: 4, vizId: 'chem_309_halogen_hno3', traditions: ['vn', 'ru_eu', 'us'], shortTitle: 'Nhóm Halogen: Tự Oxi Hóa–Khử Cl₂/KOH, Đẩy Halogenua Δm, Clorua Vôi & Nước Clo' },
  { id: 304, grade: 3, domain: 'phys', rank: 5, vizId: 'chem_304_thermo', traditions: ['us', 'uk_eu', 'vn'], shortTitle: 'Chu Trình Hess, Năng Lượng Tự Do Gibbs ΔG° & Cân Bằng Kp / Kc' },
  { id: 310, grade: 3, domain: 'phys', rank: 6, vizId: 'chem_310_carnot_calorim', traditions: ['us', 'uk_eu', 'vn', 'intl'], shortTitle: 'Nhiệt Lượng Kế Bom Đẳng Tích (ΔU ↔ ΔH), Định Luật Kirchhoff & Năng Lượng Liên Kết' },
  { id: 307, grade: 3, domain: 'phys', rank: 7, vizId: 'chem_307_collig', traditions: ['us', 'asia', 'eu_cont'], shortTitle: "Tính Chất Tập Hợp Dung Dịch (ΔTf, Π), Hệ Số Van 't Hoff & Đime Hóa" },
  { id: 303, grade: 3, domain: 'analyt', rank: 8, vizId: 'chem_303_titrat', traditions: ['us', 'vn', 'asia'], shortTitle: 'Dung Dịch Đệm Henderson–Hasselbalch & Đường Cong Chuẩn Độ pH' },
  { id: 311, grade: 3, domain: 'analyt', rank: 9, vizId: 'chem_311_polyprotic_alpha', traditions: ['vn', 'us', 'ru_eu', 'intl'], shortTitle: 'Axit Đa Nấc, Phân Số Nồng Độ α(pH), Muối Lưỡng Tính, Ostwald & Tách Sunfua' },
  { id: 305, grade: 3, domain: 'org', rank: 10, vizId: 'chem_305_stereo', traditions: ['uk_eu', 'vn', 'intl'], shortTitle: 'Đồng Phân Lập Thể (E/Z, R/S) & Cơ Chế Phản Ứng SN1 – SN2 – AE' },
  { id: 312, grade: 3, domain: 'org', rank: 11, vizId: 'chem_312_aromatic_carbonyl', traditions: ['uk_eu', 'us', 'vn', 'intl'], shortTitle: 'Thế Thơm SE_Ar (Hệ Số f_p), Ngưng Tụ Aldol, Phản Ứng Haloform CHI₃ & Chiết pKa' },
  { id: 306, grade: 3, domain: 'lab', rank: 12, vizId: 'chem_306_redoxtit', traditions: ['asia', 'us', 'intl'], shortTitle: 'Chuẩn Độ KMnO₄ & Đo Oxy Hòa Tan Winkler (Iot – Thiosunfat)' },

  /* CẤP 4 (L11–12 — 12 Chuyên đề • 48 Bài) */
  { id: 401, grade: 4, domain: 'atom', rank: 1, vizId: 'chem_401_complex', traditions: ['ru_eu', 'intl'], shortTitle: 'Thuyết Trường Tinh Thể Phức Chất (Δo, Từ Tính) & Động Học Phóng Xạ' },
  { id: 409, grade: 4, domain: 'atom', rank: 2, vizId: 'chem_409_solid_xray_defect', traditions: ['asia', 'ru_eu', 'vn', 'intl'], shortTitle: 'Nhiễu Xạ Tia X Bragg, Tinh Thể Ion (ZnS, Perovskite) & Sai Hỏng Wüstite Fe₁₋ₓO' },
  { id: 403, grade: 4, domain: 'phys', rank: 3, vizId: 'chem_403_kinetics', traditions: ['us', 'uk_eu', 'intl'], shortTitle: 'Động Học Phản Ứng Bậc 1–2, Phương Trình Arrhenius & Trạng Thái Dừng' },
  { id: 402, grade: 4, domain: 'phys', rank: 4, vizId: 'chem_402_electro', traditions: ['vn', 'us', 'intl'], shortTitle: 'Pin Điện Hóa Nernst & Đồ Thị Điện Phân Hỗn Hợp Theo Thời Gian' },
  { id: 410, grade: 4, domain: 'phys', rank: 5, vizId: 'chem_410_frost_pourbaix', traditions: ['uk_eu', 'us', 'vn', 'intl'], shortTitle: 'Giản Đồ Frost (N·E°), Giản Đồ Thế–pH Pourbaix & Nhiệt Động Pin Nhiên Liệu' },
  { id: 404, grade: 4, domain: 'analyt', rank: 6, vizId: 'chem_404_ksp', traditions: ['vn', 'ru_eu', 'intl'], shortTitle: 'Tích Số Tan Ksp, Kết Tủa Phân Đoạn & Cân Bằng Tạo Phức' },
  { id: 411, grade: 4, domain: 'analyt', rank: 7, vizId: 'chem_411_edta_ionex', traditions: ['eu_cont', 'us', 'vn', 'intl'], shortTitle: "Chuẩn Độ Complexon EDTA (Hằng Số Điều Kiện K', Che Phức) & Sắc Ký Trao Đổi Ion" },
  { id: 405, grade: 4, domain: 'org', rank: 8, vizId: 'chem_405_peptid', traditions: ['vn', 'uk_eu', 'intl'], shortTitle: 'Thủy Phân Peptit, Vòng Haworth Đường & Tổng Hợp Hữu Cơ Đa Bước' },
  { id: 412, grade: 4, domain: 'org', rank: 9, vizId: 'chem_412_amino_pI_organomet', traditions: ['intl', 'uk_eu', 'us', 'vn'], shortTitle: 'Điểm Đẳng Điện pI, Cơ Kim Grignard Zerewitinoff, Ozon Phân & Baeyer–Villiger' },
  { id: 407, grade: 4, domain: 'org', rank: 10, vizId: 'chem_407_diels', traditions: ['eu_cont', 'uk_eu', 'intl'], shortTitle: 'Đóng Vòng Diels–Alder [4+2] Endo/Exo, Robinson & Tổng Hợp Hội Tụ' },
  { id: 406, grade: 4, domain: 'lab', rank: 11, vizId: 'chem_406_spec', traditions: ['uk_eu', 'us', 'intl'], shortTitle: 'Giải Mã Phổ Khối MS – Hồng Ngoại IR & Độ Bất Bão Hòa DBE' },
  { id: 408, grade: 4, domain: 'lab', rank: 12, vizId: 'chem_408_nmr', traditions: ['intl', 'ru_eu', 'latam', 'vn'], shortTitle: 'Giải Mã Phổ Cộng Hưởng Từ ¹H-NMR & ¹³C-NMR (δ ppm, Tách Vạch & J)' }
];

window.CURRICULUM_TAXONOMY_V15 = {};
window.SUBJECT_SYLLABUS_BLUEPRINT.forEach(it => {
  window.CURRICULUM_TAXONOMY_V15[it.id] = { domain: it.domain, rank: it.rank, traditions: it.traditions };
});

/* ==========================================================================
   20 TỔ CHỨC HÓA HỌC QUỐC TẾ & KHO ĐỀ / HỌC LIỆU MỞ CHÍNH THỨC TRÊN THẾ GIỚI
   ========================================================================== */
window.GLOBAL_ORGANIZATIONS_AND_ARCHIVES = [
  {
    code: 'IUPAC',
    region: 'Toàn Cầu • Hiệp Hội Chuẩn Quốc Tế',
    tradition: 'intl',
    grades: [1, 2, 3, 4],
    name: 'IUPAC — International Union of Pure and Applied Chemistry',
    host: 'Liên đoàn Hóa học Thuần túy và Ứng dụng Quốc tế (Zurich / Toàn cầu)',
    officialUrl: 'https://iupac.org/what-we-do/books/color-books/',
    openResources: 'IUPAC Color Books (Gold Book từ điển thuật ngữ, Blue Book danh pháp hữu cơ, Red Book danh pháp vô cơ, Green Book đại lượng – đơn vị hóa lý SI) và Bảng Tuần Hoàn Khối Lượng Nguyên Tử Chuẩn.',
    howToUse: 'Dùng để chuẩn hóa tuyệt đối ký hiệu nhiệt động (ΔrH°, ΔrG°), quy ước dấu công – nhiệt, tên gọi lập thể (R/S, E/Z) và hằng số vật lý trước mọi kỳ thi Quốc gia & Quốc tế.',
    sampleTopicIds: [101, 304, 305],
    sampleExamSetId: 'chem_exam_18'
  },
  {
    code: 'IChO-Archive',
    region: 'Toàn Cầu • Đỉnh Cao Olympiad (1968 – nay)',
    tradition: 'intl',
    grades: [3, 4],
    name: 'IChO Steering Committee & Official Preparatory Problems Archive',
    host: 'Ủy ban Điều hành Olympiad Hóa học Quốc tế (khai sinh năm 1968 tại Tiệp Khắc)',
    officialUrl: 'https://www.icho-official.org/',
    openResources: 'Trọn bộ đề thi Lý thuyết (Theoretical), Thực hành (Practical) và đặc biệt là Tập Bài Toán Chuẩn Bị (Preparatory Problems, 25–35 bài/năm kèm lời giải của nước đăng cai Thụy Sĩ, Nhật Bản, Trung Quốc, Pháp, Ả Rập Xê Út, UAE...).',
    howToUse: 'Tập Preparatory Problems hàng năm tiết lộ chính xác các chủ đề tiên tiến (xúc tác bất đối xứng, qNMR, MOFs, điện hóa pin nhiên liệu) sẽ xuất hiện trong đề chính thức.',
    sampleTopicIds: [409, 410, 411, 412, 408],
    sampleExamSetId: 'chem_exam_18'
  },
  {
    code: 'RSC-UK',
    region: 'Vương Quốc Anh • Hiệp Hội Hoàng Gia (1841)',
    tradition: 'uk_eu',
    grades: [1, 2, 3, 4],
    name: 'Royal Society of Chemistry (RSC Education, UKChO & Top of the Bench)',
    host: 'Hội Hóa học Hoàng gia Anh (Burlington House, London & Cambridge)',
    officialUrl: 'https://edu.rsc.org/uk-chemistry-olympiad/past-papers',
    openResources: 'Kho đề & đáp án chính thức UK Chemistry Olympiad (UKChO Round 1 từ 2003–nay), cuộc thi phân tích thực nghiệm Schools\' Analyst, sân chơi THCS Top of the Bench (Lớp 9–11), Spectraschool (phổ IR/MS/NMR) và đồ họa Compound Interest.',
    howToUse: 'Đề UKChO lấy trực tiếp từ các bài báo nghiên cứu mới nhất nhưng dẫn dắt từng bước rất sư phạm — cực tốt để rèn kỹ năng đọc cấu trúc lạ và phổ học từ Lớp 10.',
    sampleTopicIds: [111, 112, 207, 305, 406],
    sampleExamSetId: 'chem_exam_12'
  },
  {
    code: 'ACS-USNCO',
    region: 'Hoa Kỳ • Hiệp Hội Hóa Học Mỹ (1876)',
    tradition: 'us',
    grades: [1, 2, 3, 4],
    name: 'American Chemical Society (ACS) — USNCO & ChemClub / CEF',
    host: 'Hội Hóa học Hoa Kỳ (Washington, D.C.) & Chemical Educational Foundation (CEF)',
    officialUrl: 'https://www.acs.org/education/olympiad/prepare-for-exams.html',
    openResources: 'Kho hơn 20 năm đề thi chính thức USNCO Local Exam (60 câu trắc nghiệm chuẩn), National Exam Part I, Part II (8 bài tự luận lập luận sâu) và Part III (2 bài thiết kế thí nghiệm mở), cùng học liệu THCS You Be The Chemist.',
    howToUse: 'Luyện Local Exam để xây phản xạ tốc độ phủ kín 10 chuyên đề Hóa đại cương; luyện National Part II & III để làm chủ lập luận Hóa lý, Đệm pH, Động học và Thiết kế thực nghiệm.',
    sampleTopicIds: [109, 111, 301, 303, 403],
    sampleExamSetId: 'chem_exam_12'
  },
  {
    code: 'CAMBRIDGE-C3L6',
    region: 'Anh & CH Séc • ĐH Cambridge & Pardubice',
    tradition: 'uk_eu',
    grades: [2, 3, 4],
    name: 'University of Cambridge — C3L6, Isaac Chemistry & Cambridge Chemistry Race',
    host: 'Khoa Hóa học Yusuf Hamied (ĐH Cambridge) & ĐH Pardubice (CH Séc)',
    officialUrl: 'https://c3l6.com/',
    openResources: 'Toàn bộ đề & hướng dẫn chấm Cambridge Chemistry Challenge Lower Sixth (C3L6 từ 2011–nay cho Lớp 11), kho đề đồng đội tốc độ Cambridge Chemistry Race (Chemiklání) và nền tảng bài tập phân bậc tự chấm Isaac Chemistry.',
    howToUse: 'C3L6 nổi tiếng với các nghịch lý nhiệt động (như vì sao MgCl không bền) và chuỗi suy luận nguyên tố bí ẩn; Chemistry Race rèn tốc độ giải quyết vấn đề định lượng nhóm.',
    sampleTopicIds: [208, 308, 407],
    sampleExamSetId: 'chem_exam_08'
  },
  {
    code: 'WATERLOO-CIC',
    region: 'Canada • ĐH Waterloo & Viện Hóa Học Canada',
    tradition: 'us',
    grades: [1, 2, 3, 4],
    name: 'University of Waterloo (Chem 13 News & Avogadro Exam) & CIC CCO',
    host: 'Khoa Hóa học ĐH Waterloo (Ontario) & Chemical Institute of Canada (CIC)',
    officialUrl: 'https://uwaterloo.ca/chem13-news-magazine/',
    openResources: 'Tạp chí sư phạm mở Chem 13 News Magazine, đề luyện Avogadro Exam (dành cho Lớp 10–11), Chem 13 News Exam (Lớp 11–12) và đề tuyển chọn Canadian Chemistry Olympiad (CCO).',
    howToUse: 'Đề Waterloo thiết kế các câu hỏi khái niệm tinh tế bậc nhất Bắc Mỹ về định luật khí, tính chất tập hợp dung dịch, cân bằng axit–bazơ và hóa học vật liệu.',
    sampleTopicIds: [108, 303, 307],
    sampleExamSetId: 'chem_exam_13'
  },
  {
    code: 'MSU-MENDELEEV',
    region: 'Nga, Đông Âu & Trung Á • ĐHQG Moscow (MSU)',
    tradition: 'ru_eu',
    grades: [2, 3, 4],
    name: 'International Mendeleev Olympiad (IMChO) & All-Russian Olympiad (Vseros)',
    host: 'Khoa Hóa học ĐHQG M.V. Lomonosov Moscow (MSU) & Hội đồng Vseros',
    officialUrl: 'https://mendeleevolympiad.org/',
    openResources: 'Kho đề tiếng Anh & tiếng Nga của IMChO (Vòng 1 bắt buộc + Vòng 2 tự chọn 5 phân môn Vô cơ / Phân tích / Hóa lý / Hữu cơ / Khoa học sự sống + Thực hành), cùng đề Vseros từ Lớp 8 đến Lớp 11 trên Chem.msu.ru.',
    howToUse: 'Kho tài liệu số 1 thế giới về các bài toán "ô chữ vô cơ định lượng % khối lượng", phức chất kim loại chuyển tiếp và tổng hợp dược chất đa bước.',
    sampleTopicIds: [209, 210, 214, 401, 408],
    sampleExamSetId: 'chem_exam_18'
  },
  {
    code: 'GDCH-IPN-DE',
    region: 'CHLB Đức • GDCh & Viện IPN Kiel',
    tradition: 'eu_cont',
    grades: [1, 2, 3, 4],
    name: 'GDCh & IPN Kiel — Chemie – die stimmt! (Lớp 8–10) & IChO Deutschland',
    host: 'Hội Hóa học Đức (GDCh) & Viện Nghiên cứu Giáo dục Khoa học Leibniz (IPN Kiel)',
    officialUrl: 'https://www.chemie-die-stimmt.de/',
    openResources: 'Kho đề 4 vòng thi Hóa học trẻ toàn nước Đức "Chemie – die stimmt!" (Lớp 8–9 và Lớp 9–10), cuộc thi DECHEMAX và 4 vòng tuyển chọn đội tuyển quốc gia IChO Đức tại IPN Kiel.',
    howToUse: 'Tài liệu mẫu mực cho học sinh THCS & đầu THPT: kết hợp chặt chẽ thực nghiệm đo khí, chuẩn độ, an toàn phòng lab và tính toán hợp thức chuẩn xác.',
    sampleTopicIds: [110, 112, 208, 213],
    sampleExamSetId: 'chem_exam_03'
  },
  {
    code: 'VSCHT-CZ',
    region: 'Cộng Hòa Séc • Cái Nôi Khai Sinh IChO (1968)',
    tradition: 'eu_cont',
    grades: [2, 3, 4],
    name: 'Chemická olympiáda (Danh Mục D, C, B, A — VŠCHT Praha)',
    host: 'Đại học Công nghệ Hóa học Praha (UCT Prague / VŠCHT) & Viện Hóa học Séc',
    officialUrl: 'https://olympiada.vscht.cz/',
    openResources: 'Hệ thống 60+ năm đề lý thuyết & thực hành chia 4 bậc rõ rệt: Hạng D & C (THCS Lớp 8–9), Hạng B (Lớp 10–11) và Hạng A (Quốc gia Lớp 11–12) kèm tài liệu tự học đầu năm.',
    howToUse: 'Đặc trưng bởi giản đồ phân tích nhiệt trọng lượng (TGA), hóa học khoáng vật, cân bằng tạo phức – kết tủa và định danh chất vô cơ chưa biết.',
    sampleTopicIds: [208, 311, 404, 411],
    sampleExamSetId: 'chem_exam_17'
  },
  {
    code: 'PTCHEM-PL',
    region: 'Ba Lan • Hội Hóa Học Ba Lan (Từ 1954)',
    tradition: 'eu_cont',
    grades: [3, 4],
    name: 'Olimpiada Chemiczna (Polish Chemistry Olympiad — PTChem)',
    host: 'Hội Hóa học Ba Lan (Polskie Towarzystwo Chemiczne) & ĐH Warszawa',
    officialUrl: 'https://www.olimpiada.edu.pl/',
    openResources: 'Lưu trữ trọn vẹn hơn 70 kỳ Olimpiada Chemiczna (Thư mục Bài toán Chuẩn bị Folder Wstępny, Vòng I, II, III Lý thuyết & Thực hành phân tích – tổng hợp).',
    howToUse: 'Chuẩn mực vàng của Châu Âu về lập thể hóa học, đóng vòng pericyclic Diels–Alder, phân tích ngược tổng hợp hữu cơ (retrosynthesis) và phổ cộng hưởng từ NMR.',
    sampleTopicIds: [305, 404, 407, 408],
    sampleExamSetId: 'chem_exam_17'
  },
  {
    code: 'SCF-ONC-FR',
    region: 'Cộng Hòa Pháp • SCF & Concours Général',
    tradition: 'eu_cont',
    grades: [3, 4],
    name: 'Olympiades Nationales de la Chimie (ONC) & Concours Général',
    host: 'Hội Hóa học Pháp (Société Chimique de France — SCF) & Bộ Giáo dục Pháp',
    officialUrl: 'https://www.olympiades-chimie.fr/',
    openResources: 'Kho đề chuyên đề thường niên gắn với công nghiệp thực tế (Hóa học & Thể thao, Mỹ phẩm, Năng lượng tái tạo, Môi trường đô thị) và đề Concours Général Physique-Chimie.',
    howToUse: 'Rèn lối trình bày bài toán bối cảnh thực tế dài (problem-based case study) kết hợp hóa hữu cơ thiên nhiên, hương liệu, điện hóa và chuẩn độ đo quang.',
    sampleTopicIds: [207, 306, 402, 405],
    sampleExamSetId: 'chem_exam_08'
  },
  {
    code: 'BCHO-NCHO',
    region: 'Bắc Âu & Baltic • 8 Quốc Gia Liên Kết',
    tradition: 'eu_cont',
    grades: [3, 4],
    name: 'Baltic Chemistry Olympiad (BChO) & Nordic Chemistry Olympiad (NChO)',
    host: 'ĐH Tartu (Estonia), Latvia, Lithuania & Liên minh Đan Mạch – Na Uy – Thụy Điển – Phần Lan – Iceland',
    officialUrl: 'https://eko.olumpiaadid.ee/',
    openResources: 'Tuyển tập hơn 30 năm đề thi tiếng Anh chính thức của Baltic Chemistry Olympiad (6 bài lý thuyết cao cấp + 2 bài thực hành) và Nordic Chemistry Olympiad.',
    howToUse: 'Đề viết sẵn bằng tiếng Anh chuẩn quốc tế, nổi tiếng ngắn gọn nhưng cực sắc bén về động học trạng thái dừng, hóa học môi trường Bắc Âu và tổng hợp hội tụ.',
    sampleTopicIds: [107, 403, 407],
    sampleExamSetId: 'chem_exam_17'
  },
  {
    code: 'CCS-CCHO-CN',
    region: 'Trung Quốc • Hội Hóa Học Trung Quốc (CCS)',
    tradition: 'asia',
    grades: [3, 4],
    name: 'Chinese Chemistry Olympiad (CChO — Sơ Loại Tỉnh & Chung Kết Quốc Gia)',
    host: 'Hội Hóa học Trung Quốc (Chinese Chemical Society — CCS) & ĐH Bắc Kinh',
    officialUrl: 'https://www.chemsoc.org.cn/',
    openResources: 'Đề thi CChO Vòng sơ loại toàn quốc (Tháng 9) và Vòng chung kết mùa đông (10–12 bài lớn) — một trong những hệ thống đề có hàm lượng Hóa cấu tạo & Tinh thể tia X sâu nhất thế giới.',
    howToUse: 'Đặc biệt mạnh để rèn mảng Ô mạng tinh thể nâng cao, Giản đồ Orbital Phân Tử (MO), đối xứng nhóm điểm, nhiệt động phức chất và cơ chế hữu cơ hiện đại.',
    sampleTopicIds: [301, 310, 409, 410],
    sampleExamSetId: 'chem_exam_13'
  },
  {
    code: 'CSJ-GP-JP',
    region: 'Nhật Bản • Hội Hóa Học Nhật Bản (CSJ)',
    tradition: 'asia',
    grades: [2, 3, 4],
    name: 'Chemistry Grand Prix (Kagaku Grand Prix) & Kagaku Koshien',
    host: 'Hội Hóa học Nhật Bản (Chemical Society of Japan — CSJ)',
    officialUrl: 'https://gp.csj.jp/',
    openResources: 'Đề Vòng 1 (4 bài luận phân tích dữ liệu dài 150 phút) & Vòng 2 Thực nghiệm của Kagaku Grand Prix, cùng sân chơi đồng đội THCS–THPT Kagaku Koshien.',
    howToUse: 'Phong cách Nhật Bản dẫn dắt học sinh tự khám phá định luật mới từ bảng số liệu thô (như đime hóa axit trong benzen, xúc tác quang hóa TiO₂ và pin lithium-ion).',
    sampleTopicIds: [306, 307, 402, 403],
    sampleExamSetId: 'chem_exam_13'
  },
  {
    code: 'HBCSE-INCHO-IN',
    region: 'Ấn Độ • Viện Tata TIFR – HBCSE & IACT',
    tradition: 'asia',
    grades: [2, 3, 4],
    name: 'Indian National Chemistry Olympiad (INChO), NSEC & INJSO',
    host: 'Trung tâm Giáo dục Khoa học Homi Bhabha (HBCSE – TIFR, Mumbai) & IACT',
    officialUrl: 'https://olympiads.hbcse.tifr.res.in/how-to-prepare/past-papers/',
    openResources: 'Kho đề tiếng Anh miễn phí 100% kèm đáp án chính thức của INJSO (Khoa học trẻ U16), NSEC (Vòng 1 quốc gia) và INChO (Vòng 2 tự luận sâu 3 giờ từ 2008–nay).',
    howToUse: 'Một trong những kho đề tiếng Anh miễn phí chất lượng nhất châu Á: bài toán INChO kết hợp tuyệt đẹp Hóa vô cơ định tính, MO, cân bằng dung dịch và hóa sinh.',
    sampleTopicIds: [207, 303, 308, 405],
    sampleExamSetId: 'chem_exam_13'
  },
  {
    code: 'SNIC-SG',
    region: 'Singapore • Viện Hóa Học Quốc Gia SNIC & NUS',
    tradition: 'asia',
    grades: [2, 3, 4],
    name: 'Singapore Junior Chemistry Olympiad (SJChO) & SChO',
    host: 'Viện Hóa học Quốc gia Singapore (SNIC), ĐH Quốc gia Singapore (NUS) & NTU',
    officialUrl: 'https://snic.org.sg/index.php/event/sjcho',
    openResources: 'Hệ thống đề cương & đề mẫu SJChO (dành cho học sinh Lớp 8–10 / Sec 2–4) và Singapore Chemistry Olympiad SChO (JC 1–2 / Lớp 11–12).',
    howToUse: 'Cầu nối lý tưởng giữa kiến thức THCS Chuyên với chuẩn quốc tế bằng tiếng Anh, chú trọng lập luận mol, chuẩn độ oxy hóa–khử và hóa hữu cơ cơ sở.',
    sampleTopicIds: [110, 209, 211, 212, 306],
    sampleExamSetId: 'chem_exam_07'
  },
  {
    code: 'RACI-AU',
    region: 'Úc & Châu Á – TBD • Viện Hoàng Gia RACI',
    tradition: 'asia',
    grades: [1, 2, 3, 4],
    name: 'Royal Australian Chemical Institute — ANCQ & Australian Science Olympiads (ASOE)',
    host: 'Viện Hóa học Hoàng gia Úc (RACI) & Australian Science Innovations (ASI)',
    officialUrl: 'https://www.ancq.com/',
    openResources: 'Bộ đề ANCQ 4 bảng tuổi (Years 7–8, 9–10, 11, 12) tổ chức tại hơn 20 quốc gia và kho đề thi mở kèm đáp án Australian Science Olympiad Exam – Chemistry (ASOE).',
    howToUse: 'ANCQ rất mạnh về tư duy đọc đồ thị, bảng dữ liệu thực nghiệm và hóa học xanh cho Lớp 6–9; ASOE là nguồn đề tự luyện Cấp 3–4 bằng tiếng Anh cực kỳ bài bản.',
    sampleTopicIds: [101, 109, 110, 212, 304],
    sampleExamSetId: 'chem_exam_02'
  },
  {
    code: 'EOES-IJSO',
    region: 'Liên Minh Châu Âu & Quốc Tế Trẻ (U16–U17)',
    tradition: 'eu_cont',
    grades: [1, 2, 3],
    name: 'EOES (European Olympiad of Experimental Science) & IJSO Official',
    host: 'Hiệp hội EOES Châu Âu (Luxembourg) & Ủy ban Khoa học Trẻ Quốc tế IJSO',
    officialUrl: 'https://eoes.science/',
    openResources: 'Tuyển tập các bài thi thực nghiệm tích hợp Hóa – Sinh – Lý 4 giờ của EOES (tiền thân là EUSO) và kho đề Lý thuyết – Thực nghiệm IJSO cho học sinh dưới 16 tuổi.',
    howToUse: 'Rèn tư duy phòng thí nghiệm thực thụ: lập đường chuẩn quang phổ Beer–Lambert, chuẩn độ Winkler đo oxy nước sông, sắc ký sắc tố lá và động học enzyme.',
    sampleTopicIds: [106, 112, 213, 207, 306],
    sampleExamSetId: 'chem_exam_08'
  },
  {
    code: 'OIAQ-OBQ',
    region: 'Ibero-America & Brazil • 22 Quốc Gia',
    tradition: 'latam',
    grades: [2, 3, 4],
    name: 'Olimpiada Iberoamericana de Química (OIAQ) & Olimpíada Brasileira (OBQ / OBQJr)',
    host: 'Liên đoàn Hóa học Mỹ Latinh – Tây Ban Nha – Bồ Đào Nha & Chương trình OBQ Brazil',
    officialUrl: 'https://obquimica.org/',
    openResources: 'Kho đề mở từ năm 1995–nay của OIAQ, đề Hóa học trẻ OBQJr (Lớp 8–9) và OBQ Fase III–IV (THPT), nổi bật với hóa học sản phẩm thiên nhiên nhiệt đới, khoáng sản và phổ học.',
    howToUse: 'Bổ sung nguồn bài toán định lượng qNMR, điện hóa ăn mòn kim loại, hóa học môi trường rừng nhiệt đới và chuẩn độ phức chất EDTA rất giàu bản sắc.',
    sampleTopicIds: [208, 402, 404, 408],
    sampleExamSetId: 'chem_exam_17'
  },
  {
    code: 'LIBRE-MIT-ICHTO',
    region: 'Học Liệu Mở Đại Học & Giải Tranh Biện Thế Giới',
    tradition: 'intl',
    grades: [2, 3, 4],
    name: 'Chemistry LibreTexts, MIT OpenCourseWare & International Chemistry Tournament (IChTo)',
    host: 'UC Davis LibreTexts, Học viện Công nghệ Massachusetts (MIT) & Hội đồng IChTo Quốc tế',
    officialUrl: 'https://chem.libretexts.org/',
    openResources: 'Thư viện giáo trình mở lớn nhất thế giới Chemistry LibreTexts, bài giảng & đề thi MIT OCW (5.111/5.112/5.12/5.13) và bộ đề mở không đáp án có sẵn của giải tranh biện IChTo (ichto.org).',
    howToUse: 'Tra cứu sâu mọi chứng minh cơ chế, giản đồ MO/trường tinh thể từ gốc đại học và tập thiết kế giải pháp sáng tạo cho các bài toán nghiên cứu mở.',
    sampleTopicIds: [308, 401, 407, 408],
    sampleExamSetId: 'chem_exam_18'
  }
];

/* ==========================================================================
   20 BỘ GIÁO TRÌNH & TUYỂN TẬP OLYMPIAD HÓA HỌC KINH ĐIỂN TOÀN CẦU
   ========================================================================== */
window.WORLD_OLYMPIAD_LIBRARY_V15 = [
  {
    badge: '🇻🇳 Kinh Điển Hóa Học Thiếu Niên THCS & Vào 10 Chuyên Hóa',
    title: '500 Bài Toán Chọn Lọc Hóa Học THCS, Chuyên Đề Bồi Dưỡng HSG Hóa 8–9 & Chinh Phục Đề Thi Vào 10 Chuyên',
    authors: 'Vũ Anh Tuấn, Nguyễn Xuân Trường, Ngô Ngọc An, Cao Cự Giác, Trần Trung Ninh',
    tradition: 'vn',
    grades: [1, 2],
    focus: 'Quy tắc hóa trị – phân bón NPK, chất dư – hiệu suất, tăng giảm khối lượng thanh kim loại, pha chế oleum, thang 3 nấc H₃PO₄, nhiệt phân muối nitrat, bảo toàn liên kết π anken–ankin, độ rượu – lên men – tráng bạc và sơ đồ tinh chế khí phòng thí nghiệm.',
    whyGreat: 'Hệ thống hóa trọn vẹn mọi dạng bài tập cốt lõi và bẫy thực nghiệm dành riêng cho lứa tuổi thiếu niên (11–15 tuổi) từ KHTN nâng cao đến kỳ thi tuyển sinh vào lớp 10 Chuyên Hóa trên toàn quốc.',
    sampleIds: [109, 113, 209, 210, 211, 212, 214, 215]
  },
  {
    badge: '🇻🇳 Tủ Sách Chuyên Hóa Việt Nam (THCS – THPT)',
    title: 'Bồi Dưỡng Học Sinh Giỏi Hóa Học & Hệ Thống Tư Duy Định Luật Bảo Toàn',
    authors: 'Đào Hữu Vinh, Nguyễn Tinh Dung, Ngô Ngọc An, Cao Cự Giác, Vũ Anh Tuấn',
    tradition: 'vn',
    grades: [1, 2, 3, 4],
    focus: 'Bảo toàn khối lượng, bảo toàn nguyên tố, bảo toàn điện tích, bảo toàn electron, quy đổi hỗn hợp đa chất và đồ thị nhỏ từ từ CO₂ / Al³⁺.',
    whyGreat: 'Rút gọn các hệ phản ứng nối tiếp phức tạp thành bất biến đại số cực kỳ trong sáng, đặc sản của trường phái Chuyên Hóa Việt Nam.',
    sampleIds: [110, 203, 209, 210, 214, 302]
  },
  {
    badge: '🇻🇳 Bách Khoa Hóa Vô Cơ Việt Nam',
    title: 'Hóa Học Vô Cơ (Bộ 3 Tập) & Tài Liệu Giáo Khoa Chuyên Hóa THPT',
    authors: 'GS. Hoàng Nhâm, Lê Xuân Trọng, Nguyễn Quốc Chính, Trần Thành Huế',
    tradition: 'vn',
    grades: [2, 3, 4],
    focus: 'Bản chất cấu tạo nguyên tử, nhiệt động – thế điện cực của các nguyên tố phân nhóm chính và kim loại chuyển tiếp d, phức chất và chuỗi chuyển hóa.',
    whyGreat: 'Giải thích có hệ thống mối liên hệ giữa bán kính ion, năng lượng mạng lưới và tính chất axit–bazơ / oxy hóa–khử của từng nhóm nguyên tố.',
    sampleIds: [201, 209, 213, 214, 302, 401]
  },
  {
    badge: '🇺🇸🇬🇧 Kinh Điển Hóa Đại Cương & Hóa Lý',
    title: 'Chemical Principles: The Quest for Insight & Physical Chemistry',
    authors: 'Peter Atkins, Loretta Jones, Leroy Laverman & Julio de Paula (Oxford / W.H. Freeman)',
    tradition: 'us',
    grades: [3, 4],
    focus: 'Nhiệt động lực học từ vi mô đến vĩ mô (Entropy, Gibbs ΔG°, cân bằng Kp/Kc), phương trình Nernst, động học phản ứng và cấu trúc lượng tử.',
    whyGreat: 'Cuốn sách nền tảng số 1 được khuyến nghị cho vòng Quốc gia USNCO, UKChO, VChO và đội tuyển IChO toàn thế giới.',
    sampleIds: [304, 310, 402, 410, 403]
  },
  {
    badge: '🇺🇸 Hóa Đại Cương Chuẩn USNCO Bắc Mỹ',
    title: 'Chemistry & Principles of Modern Chemistry',
    authors: 'Steven S. Zumdahl, Susan A. Zumdahl & David W. Oxtoby, H.P. Gillis, Alan Campion',
    tradition: 'us',
    grades: [1, 2, 3],
    focus: 'Định luật khí lý tưởng & thực, tính chất tập hợp dung dịch (ΔTf, Π, hệ số Van \'t Hoff i), dung dịch đệm và phương pháp giải quyết vấn đề định lượng.',
    whyGreat: 'Lối diễn giải trực quan từ mô hình phân tử kèm hàng nghìn bài toán thực tế sát chuẩn đề thi Bắc Mỹ và Canada.',
    sampleIds: [104, 108, 303, 307]
  },
  {
    badge: '🇬🇧 Kinh Thánh Cơ Chế Hóa Hữu Cơ Thế Giới',
    title: 'Organic Chemistry (2nd Edition) & The Disconnection Approach',
    authors: 'Jonathan Clayden, Nick Greeves, Stuart Warren (Oxford University Press)',
    tradition: 'uk_eu',
    grades: [3, 4],
    focus: 'Cơ chế mũi tên cong (curved-arrow mechanism), tương tác orbital biên HOMO–LUMO, lập thể học, đóng vòng Diels–Alder, Robinson, tautome hóa và phổ ¹H/¹³C-NMR.',
    whyGreat: 'Dạy học sinh tư duy như nhà nghiên cứu tổng hợp hữu cơ thực thụ thay vì học vẹt danh sách phản ứng rời rạc.',
    sampleIds: [305, 312, 407, 412, 408]
  },
  {
    badge: '🇬🇧🇺🇸 Nền Tảng Cơ Chế & Phản Xạ Hữu Cơ',
    title: 'Organic Chemistry as a Second Language & Guidebook to Mechanism',
    authors: 'David R. Klein (Johns Hopkins) & Peter Sykes (University of Cambridge)',
    tradition: 'uk_eu',
    grades: [2, 3, 4],
    focus: 'Hiệu ứng cảm ứng – liên hợp, độ bền carbocation, chuyển vị 1,2-hiđrua, cạnh tranh SN1/SN2/E1/E2 và nhận diện tâm ái nhân – ái điện tử.',
    whyGreat: 'Cầu nối hoàn hảo giúp học sinh Lớp 9–11 bước từ hóa hữu cơ phổ thông lên hóa hữu cơ cơ chế chuẩn Olympiad quốc tế.',
    sampleIds: [211, 212, 205, 305, 407]
  },
  {
    badge: '🇬🇧 Chuẩn Hóa Vô Cơ Hiện Đại & Tinh Thể',
    title: 'Inorganic Chemistry (5th Edition) & Chemistry of the Elements',
    authors: 'Catherine E. Housecroft, Alan G. Sharpe & N.N. Greenwood, A. Earnshaw',
    tradition: 'uk_eu',
    grades: [3, 4],
    focus: 'Giản đồ Orbital Phân Tử (MO), chu trình nhiệt mạng lưới Born–Haber (nghịch lý MgCl), ô mạng lập phương, thuyết trường tinh thể CFSE và giản đồ Latimer – Frost.',
    whyGreat: 'Nguồn tham khảo chuẩn mực đứng sau hàng loạt bài toán Vô cơ và Cấu tạo chất trong đề C3L6, UKChO, CChO và IChO.',
    sampleIds: [301, 309, 401, 409, 410]
  },
  {
    badge: '🇺🇸 Chuẩn Hóa Học Phân Tích Định Lượng',
    title: 'Quantitative Chemical Analysis & Fundamentals of Analytical Chemistry',
    authors: 'Daniel C. Harris (W.H. Freeman) & Douglas A. Skoog, Donald M. West, F. James Holler',
    tradition: 'us',
    grades: [2, 3, 4],
    focus: 'Đường cong chuẩn độ axit–bazơ đa nấc (Warder), chuẩn độ oxy hóa–khử (Winkler, KMnO₄, Iodometry), chuẩn độ kết tủa Mohr (Ksp) và quang phổ hấp thụ Beer–Lambert.',
    whyGreat: 'Cung cấp nền tảng sai số thực nghiệm, hệ số pha loãng và cân bằng điện tích/khối lượng chính xác tuyệt đối cho cả thi Lý thuyết lẫn Thực hành.',
    sampleIds: [113, 303, 311, 404, 411]
  },
  {
    badge: '🇺🇸🇪🇺 Tứ Trụ Phổ Học Giải Cấu Trúc Phân Tử',
    title: 'Introduction to Spectroscopy & Spectrometric Identification of Organic Compounds',
    authors: 'Donald L. Pavia, Gary M. Lampman, George S. Kriz & Robert M. Silverstein',
    tradition: 'intl',
    grades: [3, 4],
    focus: 'Phối hợp đồng thời độ bất bão hòa DBE, phân mảnh phổ khối EI-MS (McLafferty, đồng vị Br/Cl), tần số dao động Hooke trên IR và cây tách vạch J trên ¹H/¹³C-NMR.',
    whyGreat: 'Giúp giải mã trọn vẹn cấu trúc phân tử chưa biết từ tập dữ liệu phổ thực tế trong đề thi IChO, UKChO, Ba Lan và VChO Ngày 2.',
    sampleIds: [101, 406, 408]
  },
  {
    badge: '🇷🇺 Trường Phái ĐHQG Moscow (MSU) & Mendeleev',
    title: '2500 Bài Toán Hóa Học Sơ Cấp – Nâng Cao & Tuyển Tập Mendeleev (IMChO)',
    authors: 'N.E. Kuzmenko, V.V. Eremin, V.A. Popkov, V.V. Lunin & Y.D. Tretyakov (MSU)',
    tradition: 'ru_eu',
    grades: [1, 2, 3, 4],
    focus: 'Kết tinh muối ngậm nước, bài toán hỗn hợp khử oxit, ô chữ vô cơ đa nguyên tố và động học – nhiệt động hóa học nâng cao.',
    whyGreat: 'Rèn kỹ năng lập luận sắc bén khi đề bài cố tình ẩn danh tính nguyên tố đằng sau các tỉ lệ khối lượng tinh tế.',
    sampleIds: [109, 110, 209, 210, 208]
  },
  {
    badge: '🇨🇿🇵🇱 Tinh Hoa Đông – Trung Âu (Séc & Ba Lan)',
    title: 'Tuyển Tập 60 Năm Chemická olympiáda (Praha) & Olimpiada Chemiczna (Warszawa)',
    authors: 'Hội đồng Khoa học VŠCHT Praha (CH Séc) & Hội Hóa học Ba Lan (PTChem)',
    tradition: 'eu_cont',
    grades: [2, 3, 4],
    focus: 'Phân tích nhiệt trọng lượng đa nấc (TGA), hóa học khoáng vật Dolomit/Oxalat, lập thể đóng vòng Diels–Alder và phân tích ngược tổng hợp hữu cơ.',
    whyGreat: 'Mang đậm truyền thống cái nôi sáng lập IChO năm 1968: câu hỏi gọn, sâu và đòi hỏi tư duy không gian 3D cùng bảo toàn nguyên tố chặt chẽ.',
    sampleIds: [208, 305, 404, 407]
  },
  {
    badge: '🇩🇪🇫🇷 Thực Nghiệm & Bối Cảnh Lục Địa Âu',
    title: 'Tuyển Tập Chemie – die stimmt! (Đức), IChO IPN Kiel & Olympiades de la Chimie (Pháp)',
    authors: 'GDCh / Viện IPN Kiel (Đức) & Société Chimique de France (SCF)',
    tradition: 'eu_cont',
    grades: [1, 2, 3, 4],
    focus: 'Đo thể tích khí Eudiometer, chỉ thị pH tự nhiên, hóa học xanh bền vững, tổng hợp dược chất Ibuprofen (quy trình BHC) và phân tích môi trường.',
    whyGreat: 'Kết nối lý thuyết hóa học trên giấy với quy trình công nghiệp xanh và kỹ thuật đo đạc chuẩn phòng thí nghiệm Châu Âu.',
    sampleIds: [107, 108, 207, 405]
  },
  {
    badge: '🇨🇦 Tuyển Tập Tư Duy Khái Niệm Waterloo',
    title: 'Chem 13 News & Avogadro Exam Problem Compendium (University of Waterloo)',
    authors: 'Ban biên tập Khoa Hóa học Đại học Waterloo & Viện Hóa học Canada (CIC)',
    tradition: 'us',
    grades: [1, 2, 3],
    focus: 'Bẫy khái niệm về áp suất hơi bão hòa, bình thông nhau đẳng nhiệt, độ hạ điểm đông đặc và chuẩn độ axit yếu.',
    whyGreat: 'Phát hiện và sửa chữa tận gốc những ngộ nhận thầm lặng mà học sinh thường mắc khi áp công thức máy móc.',
    sampleIds: [108, 303, 307]
  },
  {
    badge: '🇨🇳 Trường Phái Cấu Tạo Chất & Tinh Thể Trung Hoa',
    title: 'Tuyển Tập Đề Thi CChO & Chuyên Khảo Hóa Học Cấu Tạo (Structural Chemistry)',
    authors: 'Hội Hóa học Trung Quốc (CCS) & Nhóm giáo sư ĐH Bắc Kinh – ĐH Phúc Đán',
    tradition: 'asia',
    grades: [3, 4],
    focus: 'Hệ số đặc khít mạng tinh thể (FCC, BCC, kim cương, perovskit), giản đồ MO phân tử hai nguyên tử, trộn s–p và nhiệt động phức chất.',
    whyGreat: 'Cung cấp phương pháp hình học không gian và lượng tử cực mạnh cho các câu hỏi Hóa cấu tạo điểm cao.',
    sampleIds: [301, 308, 401]
  },
  {
    badge: '🇯🇵🇰🇷 Trường Phái Khám Phá Dữ Liệu Đông Á',
    title: 'Tuyển Tập Kagaku Grand Prix (CSJ Nhật Bản) & Korean Chemistry Olympiad (KChO)',
    authors: 'Chemical Society of Japan (CSJ) & Korean Chemical Society (KCS)',
    tradition: 'asia',
    grades: [2, 3, 4],
    focus: 'Xử lý bảng số liệu thực nghiệm mới (đime hóa liên kết hiđro trong benzen, pin điện hóa hiện đại, động học xúc tác dị thể).',
    whyGreat: 'Huấn luyện kỹ năng đọc hiểu giả thiết khoa học mới ngay trong phòng thi — năng lực sống còn ở các kỳ IChO hiện đại.',
    sampleIds: [304, 310, 402, 410, 403]
  },
  {
    badge: '🇮🇳🇦🇺🇸🇬 Tuyển Tập Tiếng Anh Châu Á – Úc',
    title: 'HBCSE INChO/INJSO Past Papers (Ấn Độ), RACI ANCQ/ASOE (Úc) & SNIC SJChO (Singapore)',
    authors: 'Viện HBCSE–TIFR Mumbai, Viện Hoàng gia RACI Úc & Viện SNIC Singapore',
    tradition: 'asia',
    grades: [1, 2, 3, 4],
    focus: 'Từ hóa học thực tiễn Lớp 7–9 (ANCQ, INJSO, SJChO) đến bài toán tổng hợp Hóa lý – Vô cơ – Sinh hóa tự luận 3 giờ (INChO, ASOE).',
    whyGreat: 'Hệ thống tài liệu tiếng Anh chuẩn quốc tế phủ liền mạch mọi lứa tuổi từ THCS đến đội tuyển Quốc gia.',
    sampleIds: [101, 106, 207, 308]
  },
  {
    badge: '🇪🇺 Đấu Trường Thực Nghiệm Liên Môn Trẻ',
    title: 'Kỷ Yếu Thực Nghiệm EOES (Châu Âu) & IJSO International Junior Science Olympiad',
    authors: 'Ủy ban Khoa học EOES (EU) & IJSO International Board',
    tradition: 'eu_cont',
    grades: [1, 2, 3],
    focus: 'Đường chuẩn quang phổ hấp thụ UV–Vis, chuẩn độ đo oxy hòa tan Winkler, kiểm nghiệm Vitamin C và sắc ký sắc tố thực vật.',
    whyGreat: 'Xây dựng tư duy thực nghiệm định lượng, đường chuẩn hồi quy và kiểm soát mẫu trắng (blank) ngay từ bậc THCS.',
    sampleIds: [106, 207, 306]
  },
  {
    badge: '🌎 Tinh Hoa Hóa Học Ibero-America & Mỹ Latinh',
    title: 'Tuyển Tập Olimpiada Iberoamericana de Química (OIAQ) & OBQ Brazil',
    authors: 'Hội đồng OIAQ (22 quốc gia) & Chương trình Olympiad Hóa học Brazil (OBQ)',
    tradition: 'latam',
    grades: [2, 3, 4],
    focus: 'Hóa học hợp chất thiên nhiên, định lượng qNMR, khoáng sản nhiệt đới, điện hóa môi trường và chuẩn độ tạo phức.',
    whyGreat: 'Mở rộng tầm nhìn với các bài toán ứng dụng giàu bản sắc địa hóa, dược liệu và phân tích công cụ hiện đại.',
    sampleIds: [208, 404, 405, 408]
  },
  {
    badge: '🧬 Giao Thoa Hóa Sinh & Hóa Dược Hiện Đại',
    title: 'Lehninger Principles of Biochemistry & Hóa Sinh Cho Olympiad Hóa Học',
    authors: 'David L. Nelson, Michael M. Cox (W.H. Freeman)',
    tradition: 'intl',
    grades: [3, 4],
    focus: 'Điểm đẳng điện pI và giải trình tự peptit bằng cắt đặc hiệu enzyme (Trypsin, Chymotrypsin, Edman), động học enzyme Michaelis–Menten và cấu trúc vòng đường Haworth.',
    whyGreat: 'Giải quyết trọn vẹn mảng Hóa sinh luôn chiếm 10–15% số điểm trong đề thi VChO, IMChO Mendeleev và IChO.',
    sampleIds: [403, 405, 412]
  },
  {
    badge: '🌍 Đỉnh Cao Đề Chuẩn Bị & Chính Thức IChO',
    title: '55+ Năm Tuyển Tập IChO Preparatory & Competition Problems (1968 – Nay)',
    authors: 'International Chemistry Olympiad Host Scientific Committees',
    tradition: 'intl',
    grades: [4],
    focus: 'Bài toán đa phân môn kết hợp Tinh thể – Phức chất – Nhiệt động – Động học – Tổng hợp toàn phần – Phổ MS/IR/¹H-NMR.',
    whyGreat: 'Đích đến cao nhất tổng hợp toàn bộ tinh hoa của các trường phái Hóa học trên thế giới.',
    sampleIds: [401, 406, 407, 408]
  }
];

/* ==========================================================================
   22 KỲ THI HÓA HỌC TRẺ, QUỐC GIA & QUỐC TẾ TIÊU BIỂU TRÊN KHẮP THẾ GIỚI
   ========================================================================== */
window.US_INTL_CONTEST_GUIDE = [
  {
    region: "Vương Quốc Anh (Salters' Institute) • Lớp 6–8",
    ages: '11–14 tuổi',
    name: "Salters' Festivals of Chemistry & RSC Chemistry Challenge (Thiếu Niên Anh Quốc)",
    format: 'Ngày hội thực nghiệm tại hơn 50 trường đại học Anh Quốc cho đội 4 học sinh tuổi 11–14 giải bài toán truy tìm thủ phạm hóa học, đo %O₂ không khí, khuếch tán Graham và ăn mòn kim loại.',
    signature: 'Biến hóa học thiếu niên thành cuộc thám hiểm thực nghiệm sống động với ống khuếch tán NH₃–HCl, chỉ thị tự nhiên, nước cứng và bột nở thực phẩm.',
    sampleId: 112,
    sampleExam: 1
  },
  {
    region: 'Liên Bang Nga (Vseros Junior) • Lớp 7–9',
    ages: '12–15 tuổi',
    name: 'All-Russian Chemistry Olympiad Junior Track (Всероссийская олимпиада 8–9 класс)',
    format: '4 vòng thi từ cấp Trường, Thành phố, Vùng đến Chung kết cho học sinh Lớp 8–9 Nga với 5 bài toán định lượng sâu và 1 vòng thực hành phân tích – tách chất.',
    signature: 'Nổi tiếng toàn cầu với các bài toán thanh kim loại tăng giảm khối lượng, pha chế oleum nồng độ ảo >100%, chuỗi muối axit – nitrat và hiđrocacbon không no.',
    sampleId: 209,
    sampleExam: 2
  },
  {
    region: 'Úc & 20+ Quốc Gia • Lớp 7–12',
    ages: '12–18 tuổi',
    name: 'Australian National Chemistry Quiz (ANCQ — Viện Hoàng Gia Úc RACI)',
    format: '30 câu hỏi tư duy dữ liệu, đồ thị và thí nghiệm trong 60 phút; chia 4 bảng: Junior (L7–8), Intermediate (L9–10), Senior (L11) và Final (L12).',
    signature: 'Không đố mẹo tính toán nặng mà xoáy sâu vào đọc bảng tuần hoàn, đồ thị độ tan, định luật khí và hóa học thực tiễn.',
    sampleId: 103,
    sampleExam: 1
  },
  {
    region: 'Hoa Kỳ (CEF) • Lớp 5–8 THCS',
    ages: '10–14 tuổi',
    name: 'You Be The Chemist Challenge (Chemical Educational Foundation — Mỹ)',
    format: 'Thi cá nhân & đồng đội nhiều vòng cấp tiểu bang và toàn quốc Mỹ dành riêng cho học sinh THCS (Grades 5–8).',
    signature: 'Khơi dậy tư duy thực nghiệm từ sớm qua thang pH chỉ thị tự nhiên, trung hòa kháng axit, an toàn phòng lab và vật liệu đời sống.',
    sampleId: 107,
    sampleExam: 1
  },
  {
    region: 'Vương Quốc Anh (RSC) • Lớp 9–11',
    ages: '13–16 tuổi',
    name: 'RSC Top of the Bench & Schools\' Analyst Competition (Hội Hoàng Gia Anh)',
    format: 'Đội tuyển 4 học sinh (Lớp 9, 10, 11) giải bài kiểm tra kiến thức nhanh và thực hiện bài phân tích định lượng trực tiếp trong phòng lab đại học.',
    signature: 'Đề cao kỹ năng pha loãng bình định mức, dựng đường chuẩn quang phổ hấp thụ Beer–Lambert và chuẩn độ chính xác.',
    sampleId: 207,
    sampleExam: 3
  },
  {
    region: 'CHLB Đức • Lớp 8–10 Trẻ',
    ages: '13–16 tuổi',
    name: 'Chemie – die stimmt! (Kỳ Thi Olympiad Hóa Học Trẻ Toàn Nước Đức)',
    format: '4 vòng lũy tiến (Vòng trường → Tiểu bang → Khu vực thực hành → Chung kết toàn liên bang tại Leipzig) dành riêng cho Lớp 8–10 trước tuổi dự IChO.',
    signature: 'Bài toán cực kỳ sáng tạo về thu khí Eudiometer, bình thông nhau, phân tích muối vô cơ và hóa học môi trường.',
    sampleId: 108,
    sampleExam: 1
  },
  {
    region: 'Singapore & Quốc Tế • Lớp 6–11',
    ages: '11–17 tuổi',
    name: 'Vanda International Science Competition & Singapore Junior Chemistry Olympiad (SJChO)',
    format: 'Vanda dành cho Lớp 3–11 toàn cầu; SJChO (do Viện SNIC & ĐH NUS tổ chức) gồm Vòng 1 lý thuyết 2 giờ và Vòng 2 thực hành cho Lớp 8–10.',
    signature: 'Gắn chặt định luật bảo toàn, sắc ký, pH mưa axit và biện luận hữu cơ cơ sở với bối cảnh nghiên cứu khoa học hiện đại.',
    sampleId: 107,
    sampleExam: 2
  },
  {
    region: 'Việt Nam • Lớp 8–9 THCS',
    ages: '13–15 tuổi',
    name: 'Tuyển Sinh Vào Lớp 10 Chuyên Hóa (KHTN, ĐHSP, PTNK, Hà Nội – Ams, Lam Sơn)',
    format: '5–6 câu tự luận lớn (120–150 phút): Chuỗi chuyển hóa – Nhận biết, Đồ thị CO₂/Al³⁺, Hỗn hợp Vô cơ bảo toàn, Độ tan tinh thể hidrat & Biện luận Hữu cơ.',
    signature: 'Đỉnh cao kỹ thuật bảo toàn nguyên tố – khối lượng – điện tích, quy đổi hỗn hợp và biện luận công thức cấu tạo este/hiđrocacbon.',
    sampleId: 203,
    sampleExam: 1
  },
  {
    region: 'Quốc Tế Trẻ • Dưới 16 Tuổi',
    ages: '12–15 tuổi',
    name: 'International Junior Science Olympiad (IJSO — Phân Môn Hóa Học)',
    format: '3 bài thi (Trắc nghiệm MCQ + Lý thuyết tự luận + Thực hành nhóm 3 học sinh) tích hợp Hóa – Lý – Sinh cho hơn 50 quốc gia.',
    signature: 'Xoáy sâu vào chuẩn độ thể tích (Winkler, Vitamin C), quang phổ hấp thụ Beer–Lambert, pH và cân bằng vật chất liên môn.',
    sampleId: 207,
    sampleExam: 1
  },
  {
    region: 'Liên Minh Châu Âu • Dưới 17 Tuổi',
    ages: '14–16 tuổi',
    name: 'European Olympiad of Experimental Science (EOES / EUSO)',
    format: '2 ngày thi thực nghiệm tích hợp kéo dài 4 giờ/ngày giải quyết các nhiệm vụ điều tra môi trường, thực phẩm và pháp y của Châu Âu.',
    signature: 'Đòi hỏi kỹ năng giải hệ phương trình quang phổ hai cấu tử, xử lý số liệu đường chuẩn và kiểm soát sai số thực nghiệm.',
    sampleId: 207,
    sampleExam: 4
  },
  {
    region: 'Brazil & Mỹ Latinh • Lớp 8–9',
    ages: '13–15 tuổi',
    name: 'Olimpíada Brasileira de Química Júnior (OBQJr — Brazil)',
    format: '2 giai đoạn (Trắc nghiệm toàn quốc + Tự luận phân tích hiện tượng & khoáng chất) thu hút hàng trăm nghìn học sinh THCS Brazil.',
    signature: 'Kết hợp sinh động hóa học khoáng vật (nhiệt phân Dolomit), năng lượng sinh học etanol và bảo vệ hệ sinh thái nhiệt đới.',
    sampleId: 208,
    sampleExam: 4
  },
  {
    region: 'Canada (ĐH Waterloo & CIC) • Lớp 10–12',
    ages: '15–18 tuổi',
    name: 'Avogadro Exam (Lớp 11), Chem 13 News Exam (Lớp 12) & Canadian CCO',
    format: '40 câu hỏi trắc nghiệm tư duy khái niệm sâu trong 75 phút (Waterloo), tiếp nối bởi bài tự luận & trại tuyển chọn CCO của Viện CIC.',
    signature: 'Nổi danh khắp Bắc Mỹ với các câu hỏi tinh tế về tính chất tập hợp dung dịch (ΔTf, Π, hệ số Van \'t Hoff), khí thực và nhiệt hóa học.',
    sampleId: 307,
    sampleExam: 1
  },
  {
    region: 'Hoa Kỳ (ACS) • THPT',
    ages: '15–18 tuổi',
    name: 'U.S. National Chemistry Olympiad (USNCO) & Giải Đồng Đội ĐH Mỹ (WUCT)',
    format: 'Local Exam (60 câu) → National Exam (Part I 60 MCQ + Part II 8 bài tự luận 105p + Part III 2 bài thực hành lab) → Study Camp 2 tuần.',
    signature: 'Phủ toàn diện và cân đối bậc nhất giữa VSEPR, Tinh thể, Nhiệt động Gibbs, Động học Arrhenius, Đệm pH, Điện hóa Nernst và Hữu cơ.',
    sampleId: 303,
    sampleExam: 1
  },
  {
    region: 'Anh Quốc & CH Séc • THPT',
    ages: '15–18 tuổi',
    name: 'Cambridge Chemistry Challenge (C3L6) & Cambridge Chemistry Race (Chemiklání)',
    format: 'C3L6 gồm 2–3 bài tự luận dẫn dắt sâu (90 phút); Chemistry Race là cuộc đua đồng đội 3–5 học sinh giải liên tiếp 60 bài toán định lượng trực tiếp trong 2 giờ.',
    signature: 'Đặt ra những nghịch lý hóa học bất ngờ (như nhiệt tự phân hủy MgCl hay muối nhiệt phân không cặn) buộc học sinh suy luận từ nguyên lý gốc.',
    sampleId: 308,
    sampleExam: 4
  },
  {
    region: 'Vương Quốc Anh (RSC) • Lớp 10–12',
    ages: '15–18 tuổi',
    name: 'UK Chemistry Olympiad (UKChO — Royal Society of Chemistry)',
    format: 'Round 1 (5–6 bài toán bối cảnh nghiên cứu 2 giờ) → Round 2 (trại tuyển chọn lý thuyết & thực hành tại ĐH Nottingham/Cambridge).',
    signature: 'Chuyển thể trực tiếp các công trình tổng hợp dược chất mới, đóng vòng Robinson, ô mạng tinh thể và phổ MS/IR/NMR trên tạp chí khoa học.',
    sampleId: 407,
    sampleExam: 3
  },
  {
    region: 'CH Séc & Slovakia • Lớp 8–12',
    ages: '13–19 tuổi',
    name: 'Chemická olympiáda (Danh Mục D, C, B, A — Cái Nôi IChO 1968)',
    format: 'Chia 4 hạng tuổi từ Lớp 8 (Hạng D/C) đến Quốc gia THPT (Hạng A), mỗi hạng gồm vòng tự nghiên cứu tại nhà, vòng vùng và chung kết lý thuyết + thực hành.',
    signature: 'Bậc thầy về giản đồ phân tích nhiệt trọng lượng (TGA), cân bằng tạo phức – kết tủa đa nấc và tổng hợp vô cơ – hữu cơ.',
    sampleId: 208,
    sampleExam: 1
  },
  {
    region: 'Ba Lan & Hungary • THPT Đỉnh Cao',
    ages: '15–19 tuổi',
    name: 'Olimpiada Chemiczna (Ba Lan) & Irinyi János / OKTV Kémia (Hungary)',
    format: '3 vòng thi khắt khe kéo dài suốt năm học (kèm 5 giờ thi Lý thuyết & 5 giờ Thực hành phân tích – tổng hợp ở Chung kết toàn quốc).',
    signature: 'Độ khó lập thể hữu cơ (đóng vòng Diels–Alder, đối xứng phân tử), giải phổ NMR và tính toán phân tích định lượng ngang tầm IChO.',
    sampleId: 407,
    sampleExam: 2
  },
  {
    region: 'Pháp, Bắc Âu & Baltic • THPT',
    ages: '15–19 tuổi',
    name: 'Olympiades Nationales de la Chimie (Pháp), Baltic (BChO) & Nordic (NChO)',
    format: 'ONC Pháp gắn với chủ đề công nghiệp – mỹ phẩm – năng lượng xanh; BChO & NChO là kỳ thi khu vực bằng tiếng Anh chọn đội tuyển 8 nước Bắc Âu – Baltic.',
    signature: 'Bài toán súc tích, hiện đại, nổi bật ở mảng hiệu suất tổng hợp hội tụ (convergent synthesis), động học enzyme và hóa học môi trường.',
    sampleId: 407,
    sampleExam: 4
  },
  {
    region: 'Trung Quốc (CCS) • THPT Đỉnh Cao',
    ages: '15–18 tuổi',
    name: 'Chinese Chemistry Olympiad (CChO — Vòng Tỉnh & Chung Kết Quốc Gia)',
    format: 'Vòng sơ loại toàn quốc (3 giờ) chọn học sinh xuất sắc từ hơn 100.000 thí sinh vào Chung kết mùa đông và Trại tuyển chọn đội tuyển quốc gia.',
    signature: 'Nổi tiếng toàn cầu về độ sâu Cấu tạo chất – Tinh thể học tia X, Giản đồ MO và chuỗi tổng hợp hữu cơ hiện đại nhiều bước.',
    sampleId: 308,
    sampleExam: 1
  },
  {
    region: 'Nhật Bản (CSJ) & Hàn Quốc (KCS) • THPT',
    ages: '15–18 tuổi',
    name: 'Chemistry Grand Prix (Kagaku Grand Prix — Nhật) & Korean KChO',
    format: 'Vòng 1 gồm 4 bài toán chuyên khảo dài (150 phút) đầy ắp bảng số liệu và đồ thị thực nghiệm; Vòng 2 là kỳ thi Thực hành viết báo cáo nghiên cứu.',
    signature: 'Kiểm tra khả năng phát hiện quy luật hóa lý (như cân bằng đime hóa trong dung môi không phân cực, pin nhiên liệu và xúc tác).',
    sampleId: 307,
    sampleExam: 4
  },
  {
    region: 'Ấn Độ (HBCSE – TIFR) • THPT',
    ages: '15–18 tuổi',
    name: 'NSEC & Indian National Chemistry Olympiad (INChO — Ấn Độ)',
    format: 'NSEC (trắc nghiệm sàng lọc toàn quốc) → INChO (5–6 bài tự luận sâu trong 3 giờ bằng tiếng Anh) → Trại OCSC Mumbai.',
    signature: 'Kết hợp hài hòa thuyết MO – từ tính spin, cơ chế hữu cơ, hóa học phối trí và phân tích định lượng cổ điển.',
    sampleId: 308,
    sampleExam: 2
  },
  {
    region: 'Ibero-America (22 Nước) • THPT',
    ages: '15–18 tuổi',
    name: 'Olimpiada Iberoamericana de Química (OIAQ — Tây Ban Nha, Bồ Đào Nha & Mỹ Latinh)',
    format: 'Bài thi Lý thuyết 5 giờ + Thực hành phòng thí nghiệm 4–5 giờ quy tụ đội tuyển quốc gia của 22 nước nói tiếng Tây Ban Nha và Bồ Đào Nha.',
    signature: 'Giàu bài toán thực tế về định lượng cộng hưởng từ qNMR, hóa học hợp chất thiên nhiên, điện hóa và hóa phân tích môi trường.',
    sampleId: 408,
    sampleExam: 1
  },
  {
    region: 'Nga, Đông Âu & Việt Nam • Đỉnh Cao QG–QT',
    ages: '15–19 tuổi',
    name: 'International Mendeleev Olympiad (IMChO) & Kỳ Thi HSG Quốc Gia VChO / TST',
    format: 'VChO gồm 2 ngày thi Lý thuyết (180p/ngày) + Thực hành TST; IMChO gồm 2 vòng Lý thuyết chuyên sâu (5 giờ/vòng) + Thực hành 5 giờ.',
    signature: 'Thử thách khắc nghiệt nhất về cân bằng ion đa nấc (Ksp, Ka, β), nhiệt động – động học, vô cơ nâng cao và tổng hợp – giải phổ hữu cơ.',
    sampleId: 404,
    sampleExam: 1
  },
  {
    region: 'Toàn Cầu (90+ Quốc Gia) • Đỉnh Cao THPT',
    ages: '16–19 tuổi',
    name: 'International Chemistry Olympiad (IChO) & International Chemistry Tournament (IChTo)',
    format: 'IChO: 8–9 bài Lý thuyết lớn (5 giờ) + 3 bài Thực hành tổng hợp & phân tích (5 giờ); IChTo: giải đấu tranh biện đồng đội giải các bài toán nghiên cứu mở.',
    signature: 'Đỉnh cao hội tụ mọi phân môn Hóa học hiện đại: từ lượng tử, tinh thể, xúc tác bất đối xứng đến tứ trụ phổ học UV–MS–IR–NMR.',
    sampleId: 408,
    sampleExam: 4
  }
];
