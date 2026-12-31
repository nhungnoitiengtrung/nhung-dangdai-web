/* 50 Bộ Thủ Vàng Phồn Thể — Nhung nói tiếng Trung (v7.61) */
window.NHUNG_RADICALS_DATA = {
  islands: [
    {
      id: "nature",
      num: 1,
      name: "Đảo Thiên Nhiên",
      subtitle: "8 bộ nền tảng dễ hình dung nhất",
      badge: "🌿 Huy hiệu Thiên Nhiên",
      cover: "./assets/radicals/img/island_1.jpg",
      accent: "#10B981",
      softBg: "#ECFDF5",
      intro: "Bắt đầu thật nhẹ nhàng với mặt trời, mặt trăng, nước, lửa, cây và núi — những hình ảnh quen thuộc nhất trong tự nhiên!"
    },
    {
      id: "people",
      num: 2,
      name: "Làng Con Người",
      subtitle: "10 bộ về người, cảm xúc & cơ thể",
      badge: "🩷 Huy hiệu Con Người",
      cover: "./assets/radicals/img/island_2.jpg",
      accent: "#EC4899",
      softBg: "#FDF2F8",
      intro: "Gặp gỡ các bộ thủ xuất hiện dày đặc nhất trong giao tiếp hằng ngày: người, mẹ, miệng, tay, trái tim và lời nói."
    },
    {
      id: "home",
      num: 3,
      name: "Phố Xá & Bếp Ấm",
      subtitle: "9 bộ nhà cửa, ăn uống & đồ dùng",
      badge: "🍜 Huy hiệu Bếp Ấm",
      cover: "./assets/radicals/img/island_3.jpg",
      accent: "#F59E0B",
      softBg: "#FFFBEB",
      intro: "Bước vào căn bếp ấm cúng và dãy phố Đài Loan: mái nhà, cánh cửa, bữa cơm ngon, áo đẹp, tiền bạc và xe cộ."
    },
    {
      id: "action",
      num: 4,
      name: "Con Đường Phiêu Lưu",
      subtitle: "8 bộ di chuyển, hành động & công cụ",
      badge: "🧭 Huy hiệu Phiêu Lưu",
      cover: "./assets/radicals/img/island_4.jpg",
      accent: "#3B82F6",
      softBg: "#EFF6FF",
      intro: "Những bộ thủ mang năng lượng chuyển động: bước đi, con đường dài, sức mạnh, dao kéo và hành động hằng ngày."
    },
    {
      id: "animals",
      num: 5,
      name: "Rừng Động Vật",
      subtitle: "7 bộ động vật tượng hình siêu dễ nhớ",
      badge: "🐴 Huy hiệu Rừng Xanh",
      cover: "./assets/radicals/img/island_5.jpg",
      accent: "#8B5CF6",
      softBg: "#F5F3FF",
      intro: "Khám phá khu rừng đáng yêu nơi hình dáng chú ngựa, con cá, chú chim, cún con hiện rõ ngay trong từng nét chữ Phồn thể."
    },
    {
      id: "twins",
      num: 6,
      name: "Tháp Song Sinh",
      subtitle: "8 bộ khung bao & cặp dễ nhầm TOCFL",
      badge: "🏮 Huy hiệu Song Sinh",
      cover: "./assets/radicals/img/island_6.jpg",
      accent: "#E11D48",
      softBg: "#FFF1F2",
      intro: "Chinh phục chặng cuối với các bộ khung bao và những 'cặp anh em sinh đôi' hay làm mất điểm nhất trong đề TOCFL A1."
    }
  ],

  radicals: [
    // ===== CHẶNG 1: THIÊN NHIÊN (8 bộ) =====
    {
      id: "r_ri", pinyin: "rì", zhName: "日字旁 (rì zì páng)", speak: "日", readTip: "Âm r phát âm cong lưỡi nhẹ (giống 'gi/r' tròn môi), thanh 4 dứt khoát từ trên rơi xuống: 'rư!' (gần giống rưi nhưng ngậm nhẹ).", detail: "Bắt nguồn từ hình mặt trời tròn có một chấm ở giữa. Chữ chứa bộ 日 hầu hết chỉ thời gian, ánh sáng, thời tiết ban ngày (明, 晴, 時, 早, 晚).", art: "./assets/radicals/art/r_ri.jpg", island: "nature", char: "日", variant: "", hv: "Nhật", mean: "Mặt trời, ngày", strokes: 4, pos: "Trái / Trên",
      mnemonic: "Hình mặt trời tròn có 1 chấm sáng ở giữa, vuông vắn lại thành chữ 日.",
      svg: "<circle cx='60' cy='60' r='26' fill='#FDE68A' stroke='#D97706' stroke-width='4'/><circle cx='60' cy='60' r='7' fill='#F59E0B'/><path d='M60 18v10M60 92v10M18 60h10M92 60h10M30 30l7 7M83 83l7 7M90 30l-7 7M37 83l-7 7' stroke='#F59E0B' stroke-width='4' stroke-linecap='round'/>",
      examples: [
        { han: "明", py: "míng", mean: "sáng, ngày mai", split: "日 (trời) + 月 (trăng) = sáng rực" },
        { han: "晴", py: "qíng", mean: "trời nắng", split: "日 (nắng) + 青 (âm thanh)" },
        { han: "時", py: "shí", mean: "thời gian, giờ", split: "日 (mặt trời) + 寺" }
      ]
    },
    {
      id: "r_yue", pinyin: "yuè", zhName: "月字旁 (yuè zì páng)", speak: "月", readTip: "Vần üe tròn môi như 'uy-ê' đọc nhanh, thanh 4 rơi mạnh: 'duy-ê!'. Lưu ý khi đứng bên trái chữ, 月 thường là dạng rút gọn của 肉 (nhục - thịt).", detail: "Có hai nguồn gốc gộp lại: (1) Mặt trăng/tháng/thời gian (明, 期, 朝); (2) Thịt/cơ thể người 肉 khi đứng bên trái (胖 mập, 腳 chân, 臉 mặt, 胸 ngực).", art: "./assets/radicals/art/r_yue.jpg", island: "nature", char: "月", variant: "⺼ (nhục/thịt)", hv: "Nguyệt", mean: "Mặt trăng, tháng (cơ thể)", strokes: 4, pos: "Trái / Phải",
      mnemonic: "Vầng trăng khuyết cong cong có 2 vệt mây ngang. Đứng bên trái thường liên quan bộ phận cơ thể!",
      svg: "<path d='M72 22a36 36 0 1 0 0 76 28 28 0 1 1 0-76z' fill='#FEF08A' stroke='#CA8A04' stroke-width='4' stroke-linejoin='round'/><circle cx='82' cy='38' r='3' fill='#F59E0B'/><circle cx='90' cy='58' r='2.5' fill='#F59E0B'/>",
      examples: [
        { han: "朋", py: "péng", mean: "bạn bè", split: "月 + 月 = hai vầng trăng kề nhau" },
        { han: "期", py: "qī", mean: "tuần, kỳ hạn", split: "其 + 月 (tháng)" },
        { han: "胖", py: "pàng", mean: "mập, béo", split: "⺼ (cơ thể) + 半" }
      ]
    },
    {
      id: "r_shui", pinyin: "shuǐ", zhName: "三點水 (sān diǎn shuǐ)", speak: "水", readTip: "Âm sh cong lưỡi, thanh 3 xuống thấp rồi hơi nâng lên: 'xuẩy'. Khi đi học ở Đài Loan, cô giáo thường gọi biến thể 氵 là 三點水 (ba chấm thủy).", detail: "Mô phỏng dòng nước chảy. Đây là một trong những bộ xuất hiện nhiều nhất: chỉ nước, chất lỏng, thời tiết ẩm ướt, rửa sạch, sông biển (洗, 湯, 河, 海, 游, 渴).", art: "./assets/radicals/art/r_shui.jpg", island: "nature", char: "水", variant: "氵 (3 chấm thủy)", hv: "Thủy", mean: "Nước, chất lỏng", strokes: 4, pos: "Trái (氵) / Dưới",
      mnemonic: "Dòng suối chảy ở giữa bắn nước 2 bên; ghép bên trái thu gọn thành 3 giọt nước 氵 siêu dễ nhận!",
      svg: "<path d='M60 22c-16 22-26 36-26 50a26 26 0 0 0 52 0c0-14-10-28-26-50z' fill='#BAE6FD' stroke='#0284C7' stroke-width='4'/><path d='M48 68c0 8 6 14 12 14' fill='none' stroke='#FFFFFF' stroke-width='4' stroke-linecap='round'/>",
      examples: [
        { han: "洗", py: "xǐ", mean: "rửa, giặt", split: "氵 (nước) + 先" },
        { han: "湯", py: "tāng", mean: "canh, súp", split: "氵 (nước) + 易" },
        { han: "河", py: "hé", mean: "dòng sông", split: "氵 (nước) + 可" }
      ]
    },
    {
      id: "r_huo", pinyin: "huǒ", zhName: "火字旁 / 四點底 (sì diǎn dǐ)", speak: "火", readTip: "Đọc 'huổ' (thanh 3 trầm xuống). Khi nằm đáy chữ thành 灬, giáo viên gọi là 四點底 (bốn chấm đáy).", detail: "Gợi hình ngọn lửa đang cháy bập bùng. Gắn với nhiệt độ, ánh sáng, nấu nướng, cảm xúc nóng nảy (熱, 炒, 燈, 煮, 點, 燒).", art: "./assets/radicals/art/r_huo.jpg", island: "nature", char: "火", variant: "灬 (4 chấm hỏa)", hv: "Hỏa", mean: "Lửa, nấu nướng, nóng", strokes: 4, pos: "Trái / Dưới (灬)",
      mnemonic: "Ngọn lửa bùng lên như người dang tay nhảy múa; nằm dưới đáy chữ biến thành 4 đốm than hồng 灬.",
      svg: "<path d='M60 18c8 18 26 26 26 48a26 26 0 0 1-52 0c0-14 8-24 14-32 0 10 6 14 6 14s-2-18 6-30z' fill='#FCA5A5' stroke='#DC2626' stroke-width='4' stroke-linejoin='round'/><path d='M60 52c6 8 10 14 10 22a10 10 0 0 1-20 0c0-6 4-14 10-22z' fill='#FDE047'/>",
      examples: [
        { han: "熱", py: "rè", mean: "nóng", split: "埶 + 灬 (lửa cháy bên dưới)" },
        { han: "炒", py: "chǎo", mean: "xào (nấu ăn)", split: "火 (lửa) + 少" },
        { han: "點", py: "diǎn", mean: "giờ, gọi món, chấm", split: "黑 (có 灬) + 占" }
      ]
    },
    {
      id: "r_mu", pinyin: "mù", zhName: "木字旁 (mù zì páng)", speak: "木", readTip: "Thanh 4 rơi dứt khoát, môi hơi chúm: 'mu!'. Đọc nhanh và gọn, không kéo dài.", detail: "Hình thân cây có cành trên và rễ dưới. Gắn với thực vật, đồ vật làm bằng gỗ, bàn ghế, kiến trúc gỗ, trường học ngày xưa (杯, 校, 樹, 桌, 椅, 樓).", art: "./assets/radicals/art/r_mu.jpg", island: "nature", char: "木", variant: "", hv: "Mộc", mean: "Cây, gỗ", strokes: 4, pos: "Trái / Dưới",
      mnemonic: "Thân cây thẳng đứng, cành xòe ngang trên và bộ rễ bám chắc hai bên dưới.",
      svg: "<path d='M60 98V56' stroke='#92400E' stroke-width='8' stroke-linecap='round'/><path d='M60 76L44 96M60 76L76 96' stroke='#92400E' stroke-width='5' stroke-linecap='round'/><circle cx='60' cy='42' r='26' fill='#86EFAC' stroke='#15803D' stroke-width='4'/><circle cx='42' cy='48' r='14' fill='#86EFAC'/><circle cx='78' cy='48' r='14' fill='#86EFAC'/>",
      examples: [
        { han: "休", py: "xiū", mean: "nghỉ ngơi", split: "亻 (người) + 木 (cây) = tựa cây nghỉ" },
        { han: "杯", py: "bēi", mean: "cái ly, cốc", split: "木 (gỗ) + 不" },
        { han: "校", py: "xiào", mean: "trường học", split: "木 + 交" }
      ]
    },
    {
      id: "r_shan", pinyin: "shān", zhName: "山字旁 (shān zì páng)", speak: "山", readTip: "Âm sh cong lưỡi, thanh 1 cao đều và phẳng: 'san—' (giống hát một nốt cao giữ nguyên).", detail: "Vẽ 3 đỉnh núi liền nhau. Xuất hiện trong các chữ chỉ địa hình núi đồi, hòn đảo, vách đá, hang động (島, 峰, 岩, 岸).", art: "./assets/radicals/art/r_shan.jpg", island: "nature", char: "山", variant: "", hv: "Sơn", mean: "Núi, đồi", strokes: 3, pos: "Trái / Trên",
      mnemonic: "Ba đỉnh núi nhấp nhô, đỉnh giữa cao nhất — nhìn một lần là thuộc ngay!",
      svg: "<path d='M16 92L38 46L52 72L66 28L104 92Z' fill='#A7F3D0' stroke='#047857' stroke-width='4' stroke-linejoin='round'/><path d='M58 46l8-18 10 18-9 4z' fill='#FFFFFF'/>",
      examples: [
        { han: "歲", py: "suì", mean: "tuổi", split: "止 + 戌 (dạng chữ thường gặp từ núi/năm)" },
        { han: "島", py: "dǎo", mean: "hòn đảo", split: "鳥 (chim) đậu trên 山 (núi giữa biển)" },
        { han: "峰", py: "fēng", mean: "đỉnh núi", split: "山 (núi) + 夆" }
      ]
    },
    {
      id: "r_yu", pinyin: "yǔ", zhName: "雨字頭 (yǔ zì tóu)", speak: "雨", readTip: "Nguyên âm ü tròn môi (nói 'i' nhưng chúm môi như 'u'), thanh 3 trầm: 'uỷ'. Gọi là 雨字頭 vì thường đội trên đầu chữ.", detail: "Hình đám mây trên trời có 4 giọt mưa rơi xuống. Chữ có 雨 trên đầu hầu hết liên quan đến hiện tượng thời tiết (雪 tuyết, 雲 mây, 雷 sấm, 電 điện/sét, 霧 sương mù).", art: "./assets/radicals/art/r_yu.jpg", island: "nature", char: "雨", variant: "⻗", hv: "Vũ", mean: "Mưa, thời tiết", strokes: 8, pos: "Trên đầu",
      mnemonic: "Đám mây ngang trên trời, bên dưới là 4 giọt mưa rơi tí tách — hễ thấy đội đầu là chuyện thời tiết!",
      svg: "<path d='M32 54h56a14 14 0 0 0 0-28 20 20 0 0 0-38-4 15 15 0 0 0-18 32z' fill='#E0F2FE' stroke='#0284C7' stroke-width='4'/><path d='M40 66l-4 14M56 66l-4 16M72 66l-4 14M84 66l-4 16' stroke='#38BDF8' stroke-width='4.5' stroke-linecap='round'/>",
      examples: [
        { han: "雪", py: "xuě", mean: "tuyết", split: "雨 (mưa trời) + 彐 (quét được)" },
        { han: "雲", py: "yún", mean: "đám mây", split: "雨 (trời) + 云" },
        { han: "零", py: "líng", mean: "số 0, lẻ", split: "雨 + 令" }
      ]
    },
    {
      id: "r_tu", pinyin: "tǔ", zhName: "提土旁 (tí tǔ páng)", speak: "土", readTip: "Âm t bật hơi mạnh (có luồng gió thoát ra), thanh 3 trầm: 'thủ'. Khi đứng bên trái, nét ngang dưới hất xéo lên nên gọi là 提土旁.", detail: "Hình mầm cây nhú lên từ mặt đất. Biểu thị đất đai, địa điểm, công trình xây dựng, bề mặt (地, 坐, 場, 牆, 城, 壞).", art: "./assets/radicals/art/r_tu.jpg", island: "nature", char: "土", variant: "", hv: "Thổ", mean: "Đất, địa điểm", strokes: 3, pos: "Trái / Dưới",
      mnemonic: "Mầm cây nhú lên từ mặt đất phẳng — chú ý nét ngang dưới DÀI hơn nét trên (ngược với chữ 士 Sĩ).",
      svg: "<path d='M18 86h84' stroke='#92400E' stroke-width='6' stroke-linecap='round'/><path d='M34 62h52' stroke='#B45309' stroke-width='5' stroke-linecap='round'/><path d='M60 32v54' stroke='#78350F' stroke-width='6' stroke-linecap='round'/><path d='M60 36c-12-12-20 0-10 8M60 36c12-12 20 0 10 8' fill='#86EFAC' stroke='#15803D' stroke-width='3'/>",
      examples: [
        { han: "地", py: "dì", mean: "đất, địa phương", split: "土 (đất) + 也" },
        { han: "坐", py: "zuò", mean: "ngồi", split: "人 + 人 ngồi trên 土 (mặt đất)" },
        { han: "場", py: "chǎng", mean: "sân, bãi, quảng trường", split: "土 (đất rộng) + 昜" }
      ]
    },

    // ===== CHẶNG 2: CON NGƯỜI (10 bộ) =====
    {
      id: "r_ren", pinyin: "rén", zhName: "單人旁 (dān rén páng)", speak: "人", readTip: "Âm r cong lưỡi nhẹ, thanh 2 đi lên như dấu hỏi/sắc tiếng Việt: 'rớn'. Biến thể 亻 gọi là 單人旁 (nhân đứng 1 nét).", detail: "Hình người đang bước đi. Biến thể 亻 đứng bên trái xuất hiện dày đặc trong đại từ, nghề nghiệp, hành vi con người (你, 他, 們, 休, 作, 住, 體).", art: "./assets/radicals/art/r_ren.jpg", island: "people", char: "人", variant: "亻 (nhân đứng)", hv: "Nhân", mean: "Con người", strokes: 2, pos: "Trái (亻) / Trên",
      mnemonic: "Hai chân bước đi hiên ngang; khi đứng ghép bên trái thì đứng thẳng nghiêm trang thành 亻!",
      svg: "<circle cx='60' cy='28' r='13' fill='#FBCFE8' stroke='#BE185D' stroke-width='4'/><path d='M60 41v22M60 63L38 96M60 63L82 96M42 52h36' stroke='#BE185D' stroke-width='5' stroke-linecap='round'/>",
      examples: [
        { han: "你", py: "nǐ", mean: "bạn", split: "亻 (người) + 爾" },
        { han: "他", py: "tā", mean: "anh ấy", split: "亻 (người) + 也" },
        { han: "們", py: "men", mean: "các (số nhiều)", split: "亻 (người) + 門" }
      ]
    },
    {
      id: "r_nv", pinyin: "nǚ", zhName: "女字旁 (nǚ zì páng)", speak: "女", readTip: "Nguyên âm ü (môi tròn khít như huýt sáo rồi đọc 'nư/nuy'), thanh 3 trầm: 'nủy'. Nhớ đừng đọc nhầm thành nǔ!", detail: "Hình dáng người phụ nữ ngồi duyên dáng. Gặp trong từ chỉ người nữ, quan hệ gia đình bên ngoại/vợ, hoặc những nét đẹp, điều tốt lành (媽, 姐, 妹, 她, 好, 婚).", art: "./assets/radicals/art/r_nv.jpg", island: "people", char: "女", variant: "", hv: "Nữ", mean: "Phụ nữ, mẹ, chị em", strokes: 3, pos: "Trái / Dưới",
      mnemonic: "Dáng người phụ nữ xưa ngồi duyên dáng chắp tay — gặp là biết ngay họ hàng bên nữ hoặc chữ tốt đẹp!",
      svg: "<circle cx='60' cy='28' r='12' fill='#FDE68A' stroke='#DB2777' stroke-width='4'/><path d='M60 40L42 74h36L60 40z' fill='#FBCFE8' stroke='#DB2777' stroke-width='4' stroke-linejoin='round'/><path d='M48 74v18M72 74v18' stroke='#DB2777' stroke-width='4' stroke-linecap='round'/>",
      examples: [
        { han: "媽", py: "mā", mean: "mẹ", split: "女 (phụ nữ) + 馬 (đọc mǎ)" },
        { han: "好", py: "hǎo", mean: "tốt, khỏe", split: "女 (mẹ) + 子 (con) = tốt đẹp" },
        { han: "姐", py: "jiě", mean: "chị gái", split: "女 + 且" }
      ]
    },
    {
      id: "r_zi", pinyin: "zǐ", zhName: "子字旁 (zǐ zì páng)", speak: "子", readTip: "Âm z không bật hơi (đọc gần 'ch/dz' nhẹ ở đầu lưỡi), vần i câm (âm ư), thanh 3: 'chử'. Đọc thanh nhẹ khi đứng sau danh từ (桌子 zhuōzi).", detail: "Hình em bé quấn tã giơ hai tay. Liên quan đến trẻ em, học hành, sự sinh sôi và hậu tố danh từ quen thuộc (孩, 學, 字, 孫, 孝).", art: "./assets/radicals/art/r_zi.jpg", island: "people", char: "子", variant: "", hv: "Tử", mean: "Em bé, con cái", strokes: 3, pos: "Trái / Phải / Dưới",
      mnemonic: "Em bé quấn tã dang hai cánh tay nhỏ xíu đòi bế!",
      svg: "<circle cx='60' cy='32' r='14' fill='#FEF3C7' stroke='#D97706' stroke-width='4'/><path d='M32 54h56' stroke='#D97706' stroke-width='5' stroke-linecap='round'/><path d='M60 46v44c0 6-8 8-14 4' fill='none' stroke='#D97706' stroke-width='5' stroke-linecap='round'/>",
      examples: [
        { han: "學", py: "xué", mean: "học tập", split: "Mái trường che chở 子 (em bé)" },
        { han: "字", py: "zì", mean: "chữ viết", split: "宀 (mái nhà) + 子 (con) = sinh chữ" },
        { han: "孩", py: "hái", mean: "trẻ con", split: "子 (trẻ) + 亥" }
      ]
    },
    {
      id: "r_kou", pinyin: "kǒu", zhName: "口字旁 (kǒu zì páng)", speak: "口", readTip: "Âm k bật hơi rõ ràng, thanh 3 xuống thấp: 'khẩu'.", detail: "Hình chiếc miệng mở. Gần như mọi động tác liên quan đến ăn, uống, nói, cười, hát, hỏi và các trợ từ ngữ khí cuối câu đều có 口 (吃, 喝, 叫, 問, 嗎, 呢, 吧).", art: "./assets/radicals/art/r_kou.jpg", island: "people", char: "口", variant: "", hv: "Khẩu", mean: "Cái miệng, ăn, nói", strokes: 3, pos: "Trái / Dưới",
      mnemonic: "Chiếc miệng mở tròn cười tươi — chữ nào ăn, uống, gọi, hát, hỏi đều có 口!",
      svg: "<rect x='28' y='34' width='64' height='50' rx='14' fill='#FECDD3' stroke='#E11D48' stroke-width='5'/><path d='M42 62c6 10 30 10 36 0' fill='none' stroke='#BE123C' stroke-width='4' stroke-linecap='round'/>",
      examples: [
        { han: "吃", py: "chī", mean: "ăn", split: "口 (miệng) + 乞" },
        { han: "喝", py: "hē", mean: "uống", split: "口 (miệng) + 曷" },
        { han: "嗎", py: "ma", mean: "không? (câu hỏi)", split: "口 (lời nói) + 馬" }
      ]
    },
    {
      id: "r_shou", pinyin: "shǒu", zhName: "提手旁 (tí shǒu páng)", speak: "手", readTip: "Âm sh cong lưỡi, thanh 3: 'xẩu'. Biến thể 扌 đứng bên trái được gọi cực phổ biến là 提手旁 (tài gẩy).", detail: "Hình bàn tay 5 ngón. Các động từ thao tác bằng tay trong tiếng Trung đều mang 扌 (打, 找, 拿, 拉, 推, 拍, 幫, 報).", art: "./assets/radicals/art/r_shou.jpg", island: "people", char: "手", variant: "扌 (tài gẩy)", hv: "Thủ", mean: "Bàn tay, động tác tay", strokes: 4, pos: "Trái (扌)",
      mnemonic: "Bàn tay 5 ngón; đứng bên trái gọn thành 扌 (tài gẩy) — đánh, cầm, tìm, kéo đều dùng tay!",
      svg: "<path d='M42 88V50a5 5 0 0 1 10 0v14V32a5 5 0 0 1 10 0v32V34a5 5 0 0 1 10 0v30V44a5 5 0 0 1 10 0v36c0 12-10 18-20 18H52c-6 0-10-4-10-10z' fill='#FDE68A' stroke='#B45309' stroke-width='4'/>",
      examples: [
        { han: "打", py: "dǎ", mean: "đánh, gọi điện", split: "扌 (tay) + 丁" },
        { han: "找", py: "zhǎo", mean: "tìm kiếm", split: "扌 (tay) + 戈" },
        { han: "拿", py: "ná", mean: "cầm, lấy", split: "合 + 手 (bàn tay)" }
      ]
    },
    {
      id: "r_xin", pinyin: "xīn", zhName: "豎心旁 (shù xīn páng)", speak: "心", readTip: "Âm x mềm (đầu lưỡi hạ xuống răng dưới), thanh 1 cao phẳng: 'xin—'. Dạng 忄 đứng trái gọi là 豎心旁 (tâm đứng).", detail: "Mô phỏng trái tim con người. Biểu thị tâm trạng, cảm xúc, suy nghĩ, tính cách (想, 忘, 急, 忙, 快, 情, 怕, 慢).", art: "./assets/radicals/art/r_xin.jpg", island: "people", char: "心", variant: "忄 (tâm đứng)", hv: "Tâm", mean: "Trái tim, cảm xúc, suy nghĩ", strokes: 4, pos: "Trái (忄) / Dưới",
      mnemonic: "Trái tim đang đập; nằm đáy giữ nguyên 心 (nghĩ, nhớ), đứng bên trái thành 忄 (vui, sợ, bận)!",
      svg: "<path d='M60 92C36 74 22 60 22 44a18 18 0 0 1 38-8 18 18 0 0 1 38 8c0 16-14 30-38 48z' fill='#FDA4AF' stroke='#E11D48' stroke-width='4'/>",
      examples: [
        { han: "想", py: "xiǎng", mean: "nhớ, nghĩ, muốn", split: "相 + 心 (trái tim)" },
        { han: "忙", py: "máng", mean: "bận rộn", split: "忄 (tâm) + 亡 (quên mất mình)" },
        { han: "快", py: "kuài", mean: "nhanh, vui vẻ", split: "忄 (tâm) + 夬" }
      ]
    },
    {
      id: "r_mu_eye", pinyin: "mù", zhName: "目字旁 (mù zì páng)", speak: "目", readTip: "Thanh 4 rơi dứt khoát: 'mu!' — đọc giống hệt 木 (mù) nhưng khác nghĩa hoàn toàn (đôi mắt).", detail: "Hình con mắt dựng dọc có 2 nét ngang bên trong (nhiều hơn 日 1 nét). Gặp trong các chữ về thị giác, nhìn, ngủ, bộ phận mắt (看, 睡, 眼, 睛, 睜).", art: "./assets/radicals/art/r_mu_eye.jpg", island: "people", char: "目", variant: "", hv: "Mục", mean: "Đôi mắt, nhìn, ngủ", strokes: 5, pos: "Trái / Dưới",
      mnemonic: "Con mắt dựng đứng có 2 nét ngang bên trong (nhiều hơn 日 1 nét ngang nhé!).",
      svg: "<path d='M16 60c14-22 30-30 44-30s30 8 44 30c-14 22-30 30-44 30S30 82 16 60z' fill='#FFFFFF' stroke='#4F46E5' stroke-width='4'/><circle cx='60' cy='60' r='16' fill='#818CF8'/><circle cx='60' cy='60' r='7' fill='#1E1B4B'/><circle cx='65' cy='55' r='3' fill='#FFFFFF'/>",
      examples: [
        { han: "看", py: "kàn", mean: "nhìn, xem", split: "手 (tay che trán) trên 目 (mắt)" },
        { han: "睡", py: "shuì", mean: "ngủ", split: "目 (mắt) + 垂 (sụp xuống)" },
        { han: "眼", py: "yǎn", mean: "mắt", split: "目 (mắt) + 艮" }
      ]
    },
    {
      id: "r_yan", pinyin: "yán", zhName: "言字旁 (yán zì páng)", speak: "言", readTip: "Thanh 2 kéo đi lên: 'dién'. Phồn thể giữ nguyên trọn 7 nét 言 cực kỳ dễ nhận diện trong sách vở Đài Loan.", detail: "Hình lời nói phát ra từ cái miệng 口. Chữ mang 言 liên quan đến giao tiếp, hỏi đáp, ngôn ngữ, lời hứa, học thuật (請, 謝, 說, 語, 話, 課, 試, 認).", art: "./assets/radicals/art/r_yan.jpg", island: "people", char: "言", variant: "訁 (bên trái)", hv: "Ngôn", mean: "Lời nói, ngôn ngữ", strokes: 7, pos: "Trái / Dưới",
      mnemonic: "Phồn thể giữ nguyên trọn bộ 言 cực đẹp — hễ nói, hỏi, cảm ơn, xin mời đều có bộ Ngôn!",
      svg: "<path d='M24 34h72a10 10 0 0 1 10 10v32a10 10 0 0 1-10 10H52l-18 14V86H24a10 10 0 0 1-10-10V44a10 10 0 0 1 10-10z' fill='#DBEAFE' stroke='#2563EB' stroke-width='4'/><path d='M36 52h48M36 66h34' stroke='#2563EB' stroke-width='4.5' stroke-linecap='round'/>",
      examples: [
        { han: "請", py: "qǐng", mean: "mời, xin vui lòng", split: "言 (lời nói) + 青" },
        { han: "謝", py: "xiè", mean: "cảm ơn", split: "言 (lời nói) + 射" },
        { han: "說", py: "shuō", mean: "nói", split: "言 (lời nói) + 兌" }
      ]
    },
    {
      id: "r_zu", pinyin: "zú", zhName: "足字旁 (zú zì páng)", speak: "足", readTip: "Âm z không bật hơi, thanh 2 đi lên: 'dú/chú'.", detail: "Gồm đầu gối (口) và bàn chân sải bước bên dưới. Chỉ động tác chân, di chuyển, đường xá, thể thao (跑, 跳, 路, 踢, 跨, 跟).", art: "./assets/radicals/art/r_zu.jpg", island: "people", char: "足", variant: "⻊", hv: "Túc", mean: "Bàn chân, chạy, nhảy", strokes: 7, pos: "Trái / Dưới",
      mnemonic: "Trên là đầu gối (口), dưới là bước chân đang sải — chạy, nhảy, đá bóng đều có bộ Túc!",
      svg: "<path d='M44 26v42c0 8 8 14 22 14h24c6 0 10 4 10 10H36c-8 0-12-6-12-14V26z' fill='#FED7AA' stroke='#C2410C' stroke-width='4' stroke-linejoin='round'/>",
      examples: [
        { han: "跑", py: "pǎo", mean: "chạy", split: "⻊ (chân) + 包" },
        { han: "路", py: "lù", mean: "con đường", split: "⻊ (chân bước) + 各" },
        { han: "跳", py: "tiào", mean: "nhảy", split: "⻊ (chân) + 兆" }
      ]
    },
    {
      id: "r_er", pinyin: "ěr", zhName: "耳字旁 (ěr zì páng)", speak: "耳", readTip: "Âm cong lưỡi đặc trưng (uốn nhẹ đầu lưỡi lên khi phát âm), thanh 3: 'ở'.", detail: "Hình vành tai người nhìn nghiêng. Chữ có 耳 liên quan đến thính giác, nghe hiểu, lắng nghe, liên kết (聽, 聊, 聞, 聯, 聰).", art: "./assets/radicals/art/r_er.jpg", island: "people", char: "耳", variant: "", hv: "Nhĩ", mean: "Đôi tai, nghe", strokes: 6, pos: "Trái / Trong",
      mnemonic: "Hình vành tai người nhìn nghiêng — nghe nhạc, nghe giảng đều cần đôi tai 耳!",
      svg: "<path d='M48 24c24 0 38 14 38 34 0 18-10 34-26 34-10 0-14-6-14-14' fill='none' stroke='#DB2777' stroke-width='5' stroke-linecap='round'/><path d='M52 40c14 0 20 8 20 18 0 10-6 16-14 16' fill='none' stroke='#F472B6' stroke-width='4' stroke-linecap='round'/>",
      examples: [
        { han: "聽", py: "tīng", mean: "nghe", split: "耳 (tai) + 王 + 十 + 目 + 一 + 心 (nghe bằng cả trái tim!)" },
        { han: "聊", py: "liáo", mean: "tán gẫu", split: "耳 (tai) + 卯" },
        { han: "聯", py: "lián", mean: "liên lạc", split: "耳 + 絲" }
      ]
    },

    // ===== CHẶNG 3: NHÀ CỬA & BẾP ẤM (9 bộ) =====
    {
      id: "r_mian", pinyin: "mián", zhName: "寶蓋頭 (bǎo gài tóu)", speak: "宀", readTip: "Thanh 2 đi lên: 'mién'. Trong lớp tiếng Trung luôn gọi bộ này là 寶蓋頭 (mái nhà che chở).", detail: "Hình mái nhà lớn có chóp nhỏ phía trên. Gắn liền với nhà cửa, gia đình, phòng ốc, sự an toàn và bao bọc (家, 安, 客, 室, 完, 定, 宿).", art: "./assets/radicals/art/r_mian.jpg", island: "home", char: "宀", variant: "", hv: "Miên", mean: "Mái nhà che chở", strokes: 3, pos: "Trên đầu",
      mnemonic: "Chiếc mái nhà có ống khói nhỏ ở đỉnh — bên dưới là gia đình, căn phòng và sự bình an!",
      svg: "<path d='M16 62L60 26L104 62' fill='none' stroke='#D97706' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'/><path d='M30 62v32h60V62' fill='#FEF3C7' stroke='#D97706' stroke-width='4'/><rect x='50' y='70' width='20' height='24' rx='3' fill='#F59E0B'/>",
      examples: [
        { han: "家", py: "jiā", mean: "nhà, gia đình", split: "宀 (mái nhà) + 豕 (nuôi lợn = ấm no)" },
        { han: "安", py: "ān", mean: "bình an", split: "宀 (mái nhà) + 女 (người mẹ trong nhà)" },
        { han: "客", py: "kè", mean: "khách", split: "宀 (nhà) + 各 (người đến)" }
      ]
    },
    {
      id: "r_men", pinyin: "mén", zhName: "門字框 (mén zì kuàng)", speak: "門", readTip: "Thanh 2 đi lên rõ ràng: 'mớn'. Nhớ là chữ Phồn thể có 8 nét hai cánh cửa cực cân đối.", detail: "Hình đôi cánh cửa gỗ. Biểu thị cửa ra vào, mở/đóng, hỏi han, lắng nghe, khoảng không/thời gian (問, 開, 關, 間, 聞).", art: "./assets/radicals/art/r_men.jpg", island: "home", char: "門", variant: "", hv: "Môn", mean: "Cánh cửa hai cánh", strokes: 8, pos: "Bao ngoài",
      mnemonic: "Hai cánh cửa gỗ lớn mở ra chào đón — đặt miệng vào cửa là Hỏi (問), đặt tai vào cửa là Nghe (聞)!",
      svg: "<rect x='24' y='24' width='34' height='72' rx='4' fill='#FDE68A' stroke='#B45309' stroke-width='4'/><rect x='62' y='24' width='34' height='72' rx='4' fill='#FDE68A' stroke='#B45309' stroke-width='4'/><circle cx='50' cy='62' r='4' fill='#92400E'/><circle cx='70' cy='62' r='4' fill='#92400E'/>",
      examples: [
        { han: "問", py: "wèn", mean: "hỏi", split: "門 (cửa) + 口 (miệng ghé cửa hỏi)" },
        { han: "開", py: "kāi", mean: "mở ra", split: "門 (cửa) + 干 (gỡ chốt cửa)" },
        { han: "間", py: "jiān", mean: "căn phòng, khoảng thời gian", split: "門 (cửa) + 日 (nắng lọt khe cửa)" }
      ]
    },
    {
      id: "r_shi", pinyin: "shí", zhName: "食字旁 (shí zì páng)", speak: "食", readTip: "Âm sh cong lưỡi, thanh 2 đi lên: 'sứ'. Biến thể bên trái 飠 xuất hiện rất nhiều trong thực đơn Đài Loan.", detail: "Hình bát cơm có nắp đậy. Mọi chữ chỉ món ăn, bữa ăn, cảm giác đói no hay món quà đồ ăn đều có 食/飠 (飯, 餓, 飽, 飲, 餅, 餃, 館).", art: "./assets/radicals/art/r_shi.jpg", island: "home", char: "食", variant: "飠 (bên trái)", hv: "Thực", mean: "Thức ăn, bữa cơm", strokes: 9, pos: "Trái (飠) / Dưới",
      mnemonic: "Chiếc lồng bàn đậy trên bát cơm nóng — thấy 飠 bên trái là biết ngay món ngon hoặc đói bụng!",
      svg: "<path d='M24 58h72a36 32 0 0 1-72 0z' fill='#FED7AA' stroke='#C2410C' stroke-width='4'/><path d='M42 48c0-10 6-14 6-22M60 48c0-10 6-14 6-22M78 48c0-10 6-14 6-22' fill='none' stroke='#FB923C' stroke-width='4' stroke-linecap='round'/>",
      examples: [
        { han: "飯", py: "fàn", mean: "cơm, bữa ăn", split: "飠 (ăn) + 反" },
        { han: "餓", py: "è", mean: "đói bụng", split: "飠 (ăn) + 我 (tôi)" },
        { han: "飽", py: "bǎo", mean: "no bụng", split: "飠 (ăn) + 包" }
      ]
    },
    {
      id: "r_yi", pinyin: "yī", zhName: "衣字旁 (yī zì páng)", speak: "衣", readTip: "Thanh 1 cao phẳng: 'i—'. Lưu ý biến thể 衤 có 2 nét nhỏ bên phải (khác 礻 chỉ có 1 chấm!).", detail: "Hình chiếc áo cổ chữ V. Xuất hiện trong tên quần áo, phụ kiện vải vóc, mặc đồ (襯衫, 褲, 裙, 襪, 補, 裝).", art: "./assets/radicals/art/r_yi.jpg", island: "home", char: "衣", variant: "衤 (y đứng)", hv: "Y", mean: "Quần áo, trang phục", strokes: 6, pos: "Trái (衤) / Dưới",
      mnemonic: "Chiếc áo cổ chữ V có hai tay áo — biến thể 衤 có 2 nét phẩy bên phải (nhiều hơn 礻 1 nét!).",
      svg: "<path d='M42 26L22 44l14 12 8-8v44h32V48l8 8 14-12-20-18-18 12z' fill='#FBCFE8' stroke='#BE185D' stroke-width='4' stroke-linejoin='round'/>",
      examples: [
        { han: "襯", py: "chèn", mean: "áo sơ mi (襯衫)", split: "衤 (áo) + 親" },
        { han: "褲", py: "kù", mean: "cái quần", split: "衤 (quần áo) + 庫" },
        { han: "裙", py: "qún", mean: "chân váy", split: "衤 (quần áo) + 君" }
      ]
    },
    {
      id: "r_mi_silk", pinyin: "mì", zhName: "絞絲旁 (jiǎo sī páng)", speak: "糸", readTip: "Thanh 4 rơi gọn: 'mi!'. Ở Đài Loan thường gọi biến thể 糹 là 絞絲旁 (cuộn chỉ tơ xoắn).", detail: "Hình cuộn sợi tơ mảnh xoắn vào nhau. Chỉ vải vóc, dây buộc, màu sắc nhuộm tơ, kết nối, giấy và viết lách (紅, 綠, 給, 紙, 線, 結, 經, 練).", art: "./assets/radicals/art/r_mi_silk.jpg", island: "home", char: "糸", variant: "糹 (bên trái)", hv: "Mịch", mean: "Sợi tơ, dây, màu sắc", strokes: 6, pos: "Trái (糹)",
      mnemonic: "Cuộn chỉ tơ xoắn lại gọn gàng — liên quan đến vải vóc, màu sắc, kết nối và giấy!",
      svg: "<path d='M60 22c-16 0-20 14 0 22s16 22 0 22-20 14 0 22' fill='none' stroke='#9333EA' stroke-width='5' stroke-linecap='round'/><circle cx='60' cy='22' r='5' fill='#C084FC'/><circle cx='60' cy='88' r='5' fill='#C084FC'/>",
      examples: [
        { han: "紅", py: "hóng", mean: "màu đỏ", split: "糹 (tơ lụa) + 工" },
        { han: "給", py: "gěi", mean: "cho, đưa cho", split: "糹 (kết nối) + 合" },
        { han: "紙", py: "zhǐ", mean: "tờ giấy", split: "糹 + 氏" }
      ]
    },
    {
      id: "r_bei", pinyin: "bèi", zhName: "貝字旁 (bèi zì páng)", speak: "貝", readTip: "Âm b không bật hơi, thanh 4 dứt khoát: 'bây!'.", detail: "Thời cổ đại dùng vỏ sò làm tiền tệ. Vì thế chữ có 貝 đều gắn với tiền bạc, giá cả, mua bán, phần thưởng, sự quý giá (貴, 買, 賣, 費, 貼, 賺, 貸).", art: "./assets/radicals/art/r_bei.jpg", island: "home", char: "貝", variant: "", hv: "Bối", mean: "Vỏ sò, tiền bạc, quý giá", strokes: 7, pos: "Trái / Dưới",
      mnemonic: "Ngày xưa dùng vỏ sò 貝 làm tiền — chữ nào có 貝 đều dính tới mua bán, đắt rẻ, quà tặng!",
      svg: "<path d='M24 72c0-26 16-44 36-44s36 18 36 44l-14 14H38z' fill='#FEF08A' stroke='#CA8A04' stroke-width='4' stroke-linejoin='round'/><path d='M60 28v58M44 34l8 52M76 34l-8 52' stroke='#CA8A04' stroke-width='3'/>",
      examples: [
        { han: "貴", py: "guì", mean: "đắt, quý", split: "中 + 一 + 貝 (tiền)" },
        { han: "買", py: "mǎi", mean: "mua", split: "网 + 貝 (dùng tiền mua)" },
        { han: "賣", py: "mài", mean: "bán", split: "士 + 買 (đem ra bán)" }
      ]
    },
    {
      id: "r_jin", pinyin: "jīn", zhName: "金字旁 (jīn zì páng)", speak: "金", readTip: "Âm j nhẹ (mặt lưỡi áp vòm miệng), thanh 1 cao phẳng: 'chin—'.", detail: "Biểu thị kim loại, vàng bạc, đồng xu và vật dụng kim loại (錢 tiền, 銀 bạc/ngân hàng, 鐘 đồng hồ, 錶 đồng hồ đeo tay, 錯 nhầm, 鋼 thép).", art: "./assets/radicals/art/r_jin.jpg", island: "home", char: "金", variant: "釒 (bên trái)", hv: "Kim", mean: "Kim loại, vàng, tiền", strokes: 8, pos: "Trái (釒) / Dưới",
      mnemonic: "Hai thỏi vàng nằm dưới mái đất — gặp 釒 là liên quan tiền bạc, đồng hồ, ngân hàng!",
      svg: "<path d='M30 84l10-34h40l10 34z' fill='#FDE047' stroke='#B45309' stroke-width='4' stroke-linejoin='round'/><path d='M48 36l4-12M60 32V18M72 36l-4-12' stroke='#F59E0B' stroke-width='4' stroke-linecap='round'/>",
      examples: [
        { han: "錢", py: "qián", mean: "tiền bạc", split: "釒 (kim loại) + 戔" },
        { han: "銀", py: "yín", mean: "bạc (銀行 ngân hàng)", split: "釒 (kim loại) + 艮" },
        { han: "鐘", py: "zhōng", mean: "đồng hồ, cái chuông", split: "釒 (kim loại) + 童" }
      ]
    },
    {
      id: "r_cao", pinyin: "cǎo", zhName: "草字頭 (cǎo zì tóu)", speak: "草", readTip: "Âm c bật hơi mạnh ('ts' có gió), thanh 3 trầm: 'thảo/tsảo'. Khi viết ghép trên đầu thì rút gọn thành 艹 (草字頭).", detail: "Hình hai ngọn cỏ non. Xuất hiện ở tên hoa lá, rau củ, trà, thuốc nam, mùa màng (茶, 菜, 花, 藥, 苦, 蘋, 藍).", art: "./assets/radicals/art/r_cao.jpg", island: "home", char: "艸", variant: "艹 (thảo đầu)", hv: "Thảo", mean: "Cỏ cây, hoa lá, trà, rau", strokes: 3, pos: "Trên đầu (艹)",
      mnemonic: "Hai ngọn cỏ xanh mơn mởn đội trên đầu 艹 — hoa, trà, rau, thuốc đều có bộ Thảo!",
      svg: "<path d='M22 60h76' stroke='#16A34A' stroke-width='5' stroke-linecap='round'/><path d='M44 30v52M76 30v52' stroke='#16A34A' stroke-width='5' stroke-linecap='round'/><path d='M44 46c-12-8-14-18-4-20M76 46c12-8 14-18 4-20' fill='none' stroke='#4ADE80' stroke-width='4' stroke-linecap='round'/>",
      examples: [
        { han: "茶", py: "chá", mean: "trà", split: "艹 (lá) + 人 + 木 (cây)" },
        { han: "菜", py: "cài", mean: "rau, món ăn", split: "艹 (rau) + 采 (hái)" },
        { han: "花", py: "huā", mean: "bông hoa, tiêu (tiền)", split: "艹 (cây cỏ) + 化" }
      ]
    },
    {
      id: "r_che", pinyin: "chē", zhName: "車字旁 (chē zì páng)", speak: "車", readTip: "Âm ch cong lưỡi và bật hơi mạnh, thanh 1 cao phẳng: 'trơ—'.", detail: "Nhìn từ trên xuống một cỗ xe có thùng và 2 bánh. Liên quan đến xe cộ, giao thông, độ nặng nhẹ, so sánh (輕 nhẹ, 轉 rẽ, 較 so sánh, 軟 mềm, 輪 bánh xe).", art: "./assets/radicals/art/r_che.jpg", island: "home", char: "車", variant: "", hv: "Xa", mean: "Xe cộ, phương tiện", strokes: 7, pos: "Trái / Dưới",
      mnemonic: "Nhìn từ trên xuống: thùng xe ở giữa, trục bánh xuyên ngang và hai bánh hai đầu!",
      svg: "<rect x='22' y='44' width='76' height='30' rx='10' fill='#93C5FD' stroke='#1D4ED8' stroke-width='4'/><circle cx='38' cy='78' r='11' fill='#1E293B'/><circle cx='82' cy='78' r='11' fill='#1E293B'/><circle cx='38' cy='78' r='4' fill='#E2E8F0'/><circle cx='82' cy='78' r='4' fill='#E2E8F0'/>",
      examples: [
        { han: "較", py: "jiào", mean: "tương đối, so sánh", split: "車 + 交" },
        { han: "輕", py: "qīng", mean: "nhẹ nhàng", split: "車 (xe) + 巠" },
        { han: "轉", py: "zhuǎn", mean: "rẽ, chuyển xe", split: "車 (xe) + 專" }
      ]
    },

    // ===== CHẶNG 4: CON ĐƯỜNG PHIÊU LƯU (8 bộ) =====
    {
      id: "r_chuo", art: "./assets/radicals/art/r_chuo.jpg", pinyin: "chuò", zhName: "走之底 (zǒu zhī dǐ)", speak: "辶", readTip: "Âm ch cong lưỡi bật hơi, thanh 4 rơi: 'truô!'. Trong lớp tiếng Trung hay gọi là 走之底 (bộ quai xước).", detail: "Gợi hình con đường uốn lượn và dấu chân bước. Xuất hiện trong hàng loạt từ về di chuyển, khoảng cách, thời gian trôi qua (這, 那, 遠, 近, 送, 進, 過, 還, 道).", island: "action", char: "辶", variant: "辵 (quai xước)", hv: "Sước", mean: "Con đường, bước đi, khoảng cách", strokes: 4, pos: "Trái & Dưới (đỡ)",
      mnemonic: "Chiếc thuyền/con đường cong cong nâng chữ ở trên — đi đâu, gần xa, tiễn đưa đều có 辶!",
      svg: "<path d='M24 88c14-14 22-40 42-46 14-4 24-12 30-22' fill='none' stroke='#2563EB' stroke-width='6' stroke-linecap='round' stroke-dasharray='8 8'/><circle cx='24' cy='88' r='7' fill='#3B82F6'/><circle cx='96' cy='20' r='7' fill='#F59E0B'/>",
      examples: [
        { han: "這", py: "zhè", mean: "này, đây", split: "辶 (bước tới) + 言" },
        { han: "遠", py: "yuǎn", mean: "xa xôi", split: "辶 (đường) + 袁" },
        { han: "送", py: "sòng", mean: "tặng, tiễn đưa", split: "辶 (đưa đi) + 关" }
      ]
    },
    {
      id: "r_zou", art: "./assets/radicals/art/r_zou.jpg", pinyin: "zǒu", zhName: "走字旁 (zǒu zì páng)", speak: "走", readTip: "Âm z không bật hơi, thanh 3 xuống thấp: 'chẩu/dzẩu'.", detail: "Trên là 土 (đất), dưới là đôi chân đang bước. Trong tiếng Trung hiện đại 走 nghĩa là 'đi bộ' (起 dậy, 超 siêu, 越 vượt qua, 趕 vội vàng).", island: "action", char: "走", variant: "", hv: "Tẩu", mean: "Đi bộ, bước tới", strokes: 7, pos: "Trái & Dưới",
      mnemonic: "Chữ 土 (đất) ở trên, đôi chân sải bước ở dưới — bước chân đi trên mặt đất!",
      svg: "<circle cx='66' cy='24' r='11' fill='#BFDBFE' stroke='#1D4ED8' stroke-width='4'/><path d='M62 36l-8 26 24 14M54 62l-18 28M44 48l34-4' fill='none' stroke='#1D4ED8' stroke-width='5' stroke-linecap='round' stroke-linejoin='round'/>",
      examples: [
        { han: "起", py: "qǐ", mean: "dậy, bắt đầu", split: "走 (bước) + 己 (bản thân)" },
        { han: "超", py: "chāo", mean: "siêu (超市 siêu thị)", split: "走 + 召" },
        { han: "越", py: "yuè", mean: "vượt qua, càng", split: "走 + 戉" }
      ]
    },
    {
      id: "r_chi", art: "./assets/radicals/art/r_chi.jpg", pinyin: "chì", zhName: "雙人旁 (shuāng rén páng)", speak: "彳", readTip: "Âm ch cong lưỡi bật hơi, thanh 4: 'trư!'. Thường gọi là 雙人旁 (nhân đứng 2 nét phẩy để phân biệt với 單人旁 亻).", detail: "Hình ngã tư đường và bước chân ngắn. Thường gặp trong các động từ đi lại hoặc từ rất phổ biến (很, 得, 往, 從, 待, 街).", island: "action", char: "彳", variant: "", hv: "Xích", mean: "Bước chân ngắn, đi lại", strokes: 3, pos: "Trái",
      mnemonic: "Hai nét phẩy song song như dấu bước chân nhỏ nối tiếp nhau (họ hàng với 亻 nhưng có 2 phẩy!).",
      svg: "<ellipse cx='42' cy='40' rx='10' ry='16' transform='rotate(-20 42 40)' fill='#93C5FD' stroke='#1D4ED8' stroke-width='3'/><ellipse cx='74' cy='72' rx='10' ry='16' transform='rotate(-20 74 72)' fill='#93C5FD' stroke='#1D4ED8' stroke-width='3'/>",
      examples: [
        { han: "很", py: "hěn", mean: "rất", split: "彳 + 艮" },
        { han: "得", py: "de / děi", mean: "được, phải", split: "彳 + 㝵" },
        { han: "往", py: "wǎng", mean: "hướng về, đi tới", split: "彳 (bước đi) + 主" }
      ]
    },
    {
      id: "r_dao", art: "./assets/radicals/art/r_dao.jpg", pinyin: "dāo", zhName: "立刀旁 (lì dāo páng)", speak: "刀", readTip: "Âm d không bật hơi (đọc gần 't' nhẹ không gió), thanh 1 cao phẳng: 'tao—'. Biến thể 刂 gọi là 立刀旁 (đao đứng).", detail: "Hình lưỡi dao cong. Biểu thị cắt, chia tách, đến nơi hoặc rạch rõ ràng (到 đến, 別 đừng/khác, 分 chia/phút, 切 cắt, 利 lợi ích, 刷 chải).", island: "action", char: "刀", variant: "刂 (đao đứng)", hv: "Đao", mean: "Con dao, cắt, chia", strokes: 2, pos: "Phải (刂) / Dưới",
      mnemonic: "Lưỡi dao cong sắc bén; đứng bên phải biến thành 2 nét thẳng đứng 刂 (đao đứng) cực gọn!",
      svg: "<path d='M30 86L82 26c10 10 8 28-8 44L44 88z' fill='#E2E8F0' stroke='#475569' stroke-width='4' stroke-linejoin='round'/><path d='M22 92l16-14' stroke='#B45309' stroke-width='7' stroke-linecap='round'/>",
      examples: [
        { han: "到", py: "dào", mean: "đến nơi", split: "至 + 刂 (đao đứng)" },
        { han: "別", py: "bié", mean: "đừng, khác", split: "另 + 刂 (cắt tách ra)" },
        { han: "分", py: "fēn", mean: "phút, chia ra", split: "八 (tách hai) + 刀 (dao)" }
      ]
    },
    {
      id: "r_li", art: "./assets/radicals/art/r_li.jpg", pinyin: "lì", zhName: "力字旁 (lì zì páng)", speak: "力", readTip: "Thanh 4 rơi gọn, rõ: 'li!'.", detail: "Hình bắp tay hoặc lưỡi cày cần nhiều sức. Gắn với sức mạnh, lao động, cố gắng, giải quyết việc (男 nam giới, 辦 làm/xử lý, 動 cử động, 加 thêm, 努 nỗ lực).", island: "action", char: "力", variant: "", hv: "Lực", mean: "Sức mạnh, nỗ lực", strokes: 2, pos: "Phải / Dưới",
      mnemonic: "Cánh tay cuồn cuộn cơ bắp (nhìn giống 刀 nhưng nét phẩy xuyên vượt lên trên đầu!).",
      svg: "<path d='M30 78c10-26 30-42 52-38 8 2 12 10 8 20-6 14-20 20-34 18' fill='none' stroke='#EA580C' stroke-width='8' stroke-linecap='round'/><circle cx='78' cy='46' r='10' fill='#FDBA74' stroke='#EA580C' stroke-width='4'/>",
      examples: [
        { han: "男", py: "nán", mean: "nam giới", split: "田 (ruộng) + 力 (sức) = người làm ruộng" },
        { han: "幫", py: "bāng", mean: "giúp đỡ", split: "封 + 巾 (dùng sức hỗ trợ)" },
        { han: "辦", py: "bàn", mean: "làm, xử lý", split: "辛 + 力 (sức) + 辛" }
      ]
    },
    {
      id: "r_pu", art: "./assets/radicals/art/r_pu.jpg", pinyin: "pū", zhName: "反文旁 (fǎn wén páng)", speak: "攵", readTip: "Âm p bật hơi mạnh, thanh 1 cao: 'phu—'. Trong lớp thường gọi biến thể 攵 là 反文旁 (nhìn hơi giống chữ 文).", detail: "Hình bàn tay cầm gậy nhỏ gõ nhẹ. Biểu thị hành động tác động, dạy dỗ, thu nhận, thay đổi (教 dạy, 放 đặt/nghỉ, 做 làm, 收 thu/nhận, 改 sửa).", island: "action", char: "攴", variant: "攵 (phộc)", hv: "Phộc", mean: "Tay cầm gậy gõ, dạy dỗ, làm", strokes: 4, pos: "Phải (攵)",
      mnemonic: "Bàn tay cầm thước/gậy nhỏ gõ nhẹ — dạy học, sửa chữa, đặt để đều có 攵 bên phải!",
      svg: "<path d='M32 86L84 32' stroke='#B45309' stroke-width='6' stroke-linecap='round'/><path d='M68 24l24 24' stroke='#F59E0B' stroke-width='5' stroke-linecap='round'/><circle cx='84' cy='32' r='6' fill='#FDE047'/>",
      examples: [
        { han: "教", py: "jiāo", mean: "dạy học", split: "孝 + 攵 (cầm thước dạy)" },
        { han: "放", py: "fàng", mean: "đặt, để, nghỉ (lễ)", split: "方 + 攵" },
        { han: "做", py: "zuò", mean: "làm việc", split: "亻 + 古 + 攵" }
      ]
    },
    {
      id: "r_ye", art: "./assets/radicals/art/r_ye.jpg", pinyin: "yè", zhName: "頁字旁 (yè zì páng)", speak: "頁", readTip: "Thanh 4 rơi dứt khoát: 'diê!'.", detail: "Nghĩa gốc là cái đầu/khuôn mặt con người; nghĩa mở rộng là trang sách. Gặp trong từ về đầu mặt, đề bài, cảm giác ở đầu (題 đề bài, 頭 đầu, 預 chuẩn bị, 煩 phiền, 顏 màu sắc).", island: "action", char: "頁", variant: "", hv: "Hiệt", mean: "Cái đầu, khuôn mặt, trang giấy", strokes: 9, pos: "Phải",
      mnemonic: "Hình khuôn mặt có cổ và vai — chữ nào có 頁 bên phải thường nói về đầu óc, đề bài hoặc trang sách!",
      svg: "<rect x='30' y='22' width='60' height='74' rx='8' fill='#FEF9C3' stroke='#CA8A04' stroke-width='4'/><path d='M42 42h36M42 56h36M42 70h24' stroke='#CA8A04' stroke-width='4' stroke-linecap='round'/>",
      examples: [
        { han: "題", py: "tí", mean: "đề bài, câu hỏi", split: "是 + 頁 (trang/đầu đề)" },
        { han: "預", py: "yù", mean: "chuẩn bị trước (預習)", split: "予 + 頁" },
        { han: "煩", py: "fán", mean: "phiền phức", split: "火 (lửa bốc) + 頁 (lên đầu!)" }
      ]
    },
    {
      id: "r_guang", art: "./assets/radicals/art/r_guang.jpg", pinyin: "guǎng", zhName: "廣字旁 (guǎng zì páng)", speak: "广", readTip: "Âm g không bật hơi (đọc gần 'c/k' nhẹ), thanh 3 trầm: 'coảng'. Đừng nhầm với 疒 (có thêm 2 chấm bên trái!).", detail: "Hình mái hiên rộng tựa vách đá. Liên quan đến nhà cửa rộng rãi, cửa hàng, phòng ốc (店 tiệm, 座 chỗ ngồi, 床 giường, 庭 sân, 度 độ/mức).", island: "action", char: "广", variant: "", hv: "Nghiễm", mean: "Mái hiên rộng, cửa hàng", strokes: 3, pos: "Bao trên & trái",
      mnemonic: "Mái hiên che một bên tường — cửa hàng, nhà bếp, chỗ ngồi rộng rãi đều đứng dưới 广!",
      svg: "<path d='M60 22v10M28 36h68M32 36v56' fill='none' stroke='#0284C7' stroke-width='6' stroke-linecap='round'/><rect x='46' y='52' width='40' height='36' rx='6' fill='#BAE6FD' stroke='#0284C7' stroke-width='3'/>",
      examples: [
        { han: "店", py: "diàn", mean: "cửa hàng, tiệm", split: "广 (mái hiên) + 占" },
        { han: "座", py: "zuò", mean: "chỗ ngồi", split: "广 (nhà) + 坐 (ngồi)" },
        { han: "床", py: "chuáng", mean: "cái giường", split: "广 (nhà) + 木 (gỗ)" }
      ]
    },

    // ===== CHẶNG 5: RỪNG ĐỘNG VẬT (7 bộ) =====
    {
      id: "r_ma", art: "./assets/radicals/art/r_ma.jpg", pinyin: "mǎ", zhName: "馬字旁 (mǎ zì páng)", speak: "馬", readTip: "Thanh 3 trầm sâu rồi nâng nhẹ: 'mả'.", detail: "Tượng hình chú ngựa có bờm, đuôi và 4 chân (灬). Ngoài nghĩa liên quan đến ngựa/cưỡi, 馬 còn là gốc âm cực phổ biến cho 媽, 嗎, 碼 (騎 cưỡi/lái xe máy, 駕 lái xe).", island: "animals", char: "馬", variant: "", hv: "Mã", mean: "Con ngựa", strokes: 10, pos: "Trái / Phải / Dưới",
      mnemonic: "Đầu ngựa, bờm tung bay, đuôi cong và 4 chấm 灬 ở dưới chính là 4 vó ngựa đang phi!",
      svg: "<path d='M36 86V58c0-14 14-26 28-26 10 0 18 6 20 14l10 6-6 10-12-4v28' fill='#FDE68A' stroke='#92400E' stroke-width='4' stroke-linejoin='round'/><circle cx='74' cy='44' r='3' fill='#451A03'/><path d='M36 62c-10 4-14 14-12 22' fill='none' stroke='#92400E' stroke-width='4' stroke-linecap='round'/>",
      examples: [
        { han: "騎", py: "qí", mean: "cưỡi (ngựa), chạy xe máy", split: "馬 (ngựa) + 奇" },
        { han: "媽", py: "mā", mean: "mẹ", split: "女 + 馬 (mượn âm mǎ)" },
        { han: "駕", py: "jià", mean: "lái xe", split: "加 + 馬" }
      ]
    },
    {
      id: "r_yu_fish", art: "./assets/radicals/art/r_yu_fish.jpg", pinyin: "yú", zhName: "魚字旁 (yú zì páng)", speak: "魚", readTip: "Nguyên âm ü tròn môi, thanh 2 đi lên: 'úy' (chúm môi tròn giữ nguyên!).", detail: "Tượng hình con cá dựng đứng (đầu trên, thân vảy 田, đuôi 灬). Xuất hiện trong tên các loài cá, hải sản và độ tươi ngon (鮮 tươi ngon, 鮭 cá hồi, 魷 mực).", island: "animals", char: "魚", variant: "", hv: "Ngư", mean: "Con cá", strokes: 11, pos: "Trái / Dưới",
      mnemonic: "Đầu cá nhọn ở trên, thân có vảy hình ô vuông 田 và 4 chấm 灬 dưới cùng là chiếc đuôi đang quẫy!",
      svg: "<path d='M26 60c14-22 44-24 62-4 2 2 2 6 0 8-18 20-48 18-62-4z' fill='#FDBA74' stroke='#EA580C' stroke-width='4'/><path d='M86 60l18-16v32z' fill='#FB923C' stroke='#EA580C' stroke-width='4' stroke-linejoin='round'/><circle cx='42' cy='56' r='4' fill='#7C2D12'/>",
      examples: [
        { han: "鮮", py: "xiān", mean: "tươi ngon (hải sản)", split: "魚 (cá) + 羊 (cừu) = cực tươi!" },
        { han: "鮭", py: "guī", mean: "cá hồi", split: "魚 (cá) + 圭" },
        { han: "魷", py: "yóu", mean: "con mực", split: "魚 + 尤" }
      ]
    },
    {
      id: "r_niao", art: "./assets/radicals/art/r_niao.jpg", pinyin: "niǎo", zhName: "鳥字旁 (niǎo zì páng)", speak: "鳥", readTip: "Thanh 3 xuống thấp: 'niảo'.", detail: "Tượng hình chú chim có mào, mắt chấm, cánh và 4 móng. Gặp trong tên các loài chim và gia cầm (雞 gà, 鴨 vịt, 鵝 ngỗng, 島 đảo - chim đậu trên núi).", island: "animals", char: "鳥", variant: "", hv: "Điểu", mean: "Con chim", strokes: 11, pos: "Phải / Dưới",
      mnemonic: "Chú chim có mào nhỏ trên đầu, 1 chấm mắt tinh anh, thân tròn và 4 chấm móng đậu trên cành!",
      svg: "<path d='M36 68c0-20 14-34 32-34 12 0 22 8 22 20 0 18-16 32-36 32H28l8-18z' fill='#BAE6FD' stroke='#0284C7' stroke-width='4'/><path d='M90 50l12 4-12 6z' fill='#F59E0B'/><circle cx='74' cy='48' r='3.5' fill='#0F172A'/>",
      examples: [
        { han: "雞", py: "jī", mean: "con gà", split: "奚 + 鳥 (gia cầm)" },
        { han: "鴨", py: "yā", mean: "con vịt", split: "甲 + 鳥 (loài chim)" },
        { han: "鵝", py: "é", mean: "con ngỗng", split: "我 + 鳥" }
      ]
    },
    {
      id: "r_quan", art: "./assets/radicals/art/r_quan.jpg", pinyin: "quǎn", zhName: "反犬旁 (fǎn quǎn páng)", speak: "犬", readTip: "Âm q bật hơi và tròn môi (vần üan), thanh 3: 'chuy-ển'. Biến thể 犭 bên trái gọi là 反犬旁.", detail: "Gợi hình chú chó và các loài thú bốn chân. Hầu hết tên động vật có lông/móng vuốt đều mang 犭 (狗 chó, 貓 mèo, 豬 lợn, 猴 khỉ, 獅 sư tử, 猜 đoán).", island: "animals", char: "犬", variant: "犭 (khuyển)", hv: "Khuyển", mean: "Chó, loài thú 4 chân", strokes: 4, pos: "Trái (犭)",
      mnemonic: "Khi ghép bên trái thành 犭 — chó, mèo, sư tử, khỉ đều mang dấu chân thú 犭!",
      svg: "<circle cx='60' cy='58' r='26' fill='#FDE68A' stroke='#B45309' stroke-width='4'/><ellipse cx='34' cy='54' rx='10' ry='18' fill='#F59E0B' stroke='#B45309' stroke-width='3'/><ellipse cx='86' cy='54' rx='10' ry='18' fill='#F59E0B' stroke='#B45309' stroke-width='3'/><circle cx='51' cy='54' r='3.5' fill='#451A03'/><circle cx='69' cy='54' r='3.5' fill='#451A03'/><ellipse cx='60' cy='64' rx='6' ry='4' fill='#451A03'/>",
      examples: [
        { han: "狗", py: "gǒu", mean: "con chó", split: "犭 (thú) + 句" },
        { han: "貓", py: "māo", mean: "con mèo", split: "犭 (thú) + 苗 (kêu meo!)" },
        { han: "猜", py: "cāi", mean: "đoán", split: "犭 + 青" }
      ]
    },
    {
      id: "r_niu", art: "./assets/radicals/art/r_niu.jpg", pinyin: "niú", zhName: "牛字旁 (niú zì páng)", speak: "牛", readTip: "Thanh 2 đi lên: 'niếu/niú'.", detail: "Vẽ cặp sừng bò vểnh lên. Xuất hiện trong từ chỉ gia súc, đồ vật (lễ tế dùng bò), tính đặc biệt (牛肉 thịt bò, 牛奶 sữa bò, 物 đồ vật, 特 đặc biệt).", island: "animals", char: "牛", variant: "牜", hv: "Ngưu", mean: "Con bò, trâu", strokes: 4, pos: "Trái (牜) / Dưới",
      mnemonic: "Cặp sừng bò vểnh lên trời và khuôn mặt bò mạnh mẽ — nhớ ngay 牛肉 (thịt bò) và 牛奶 (sữa bò)!",
      svg: "<path d='M32 30c-4 14 6 22 14 22h28c8 0 18-8 14-22' fill='none' stroke='#78350F' stroke-width='6' stroke-linecap='round'/><rect x='38' y='46' width='44' height='40' rx='14' fill='#FDE68A' stroke='#78350F' stroke-width='4'/><circle cx='50' cy='62' r='3.5' fill='#451A03'/><circle cx='70' cy='62' r='3.5' fill='#451A03'/>",
      examples: [
        { han: "物", py: "wù", mean: "đồ vật (動物 động vật)", split: "牜 (bò) + 勿" },
        { han: "特", py: "tè", mean: "đặc biệt", split: "牜 (bò quý) + 寺" },
        { han: "牧", py: "mù", mean: "chăn nuôi", split: "牜 (bò) + 攵 (cầm roi chăn)" }
      ]
    },
    {
      id: "r_yang", art: "./assets/radicals/art/r_yang.jpg", pinyin: "yáng", zhName: "羊字旁 (yáng zì páng)", speak: "羊", readTip: "Thanh 2 đi lên rõ: 'dáng/diáng'.", detail: "Hình cặp sừng cừu/dê cân đối. Thời xưa cừu béo tượng trưng cho sự tốt đẹp, sung túc và thơm ngon (美 đẹp, 鮮 tươi ngon, 樣 kiểu dáng).", island: "animals", char: "羊", variant: "⺷", hv: "Dương", mean: "Con cừu, dê, điều tốt đẹp", strokes: 6, pos: "Trên / Trái",
      mnemonic: "Hai chiếc sừng cừu xinh xắn ở trên cùng — ngày xưa cừu béo là đẹp, nên Mỹ (美) có bộ Dương!",
      svg: "<path d='M38 36c-12-8-14 8-4 14M82 36c12-8 14 8 4 14' fill='none' stroke='#78350F' stroke-width='5' stroke-linecap='round'/><circle cx='60' cy='58' r='24' fill='#FFFFFF' stroke='#94A3B8' stroke-width='4'/><circle cx='52' cy='56' r='3.5' fill='#334155'/><circle cx='68' cy='56' r='3.5' fill='#334155'/>",
      examples: [
        { han: "美", py: "měi", mean: "đẹp (美國 nước Mỹ)", split: "羊 (cừu) + 大 (to béo) = đẹp!" },
        { han: "鮮", py: "xiān", mean: "tươi ngon", split: "魚 (cá) + 羊 (cừu)" },
        { han: "樣", py: "yàng", mean: "kiểu dáng, giống như", split: "木 + 羊 + 永" }
      ]
    },
    {
      id: "r_chong", art: "./assets/radicals/art/r_chong.jpg", pinyin: "chóng", zhName: "蟲字旁 (chóng zì páng)", speak: "虫", readTip: "Âm ch cong lưỡi bật hơi, thanh 2 đi lên: 'trúng/trống'.", detail: "Hình chú sâu nhỏ ngẩng đầu. Chữ mang 虫 thường chỉ côn trùng, sâu bọ, giáp xác, loài bò sát (蛋 trứng, 蜜 mật ong, 蝦 tôm, 蟹 cua, 蝶 bướm).", island: "animals", char: "虫", variant: "", hv: "Trùng", mean: "Côn trùng, sâu bọ", strokes: 6, pos: "Trái / Dưới",
      mnemonic: "Hình chú sâu nhỏ ngẩng đầu lên — ong, bướm, kiến, trứng (蛋) đều có bộ Trùng!",
      svg: "<circle cx='34' cy='68' r='12' fill='#86EFAC' stroke='#15803D' stroke-width='3.5'/><circle cx='54' cy='62' r='13' fill='#86EFAC' stroke='#15803D' stroke-width='3.5'/><circle cx='76' cy='54' r='15' fill='#4ADE80' stroke='#15803D' stroke-width='3.5'/><circle cx='81' cy='50' r='3' fill='#14532D'/><path d='M74 39l-6-10M82 39l6-10' stroke='#15803D' stroke-width='3' stroke-linecap='round'/>",
      examples: [
        { han: "蛋", py: "dàn", mean: "quả trứng (蛋糕 bánh kem)", split: "疋 + 虫" },
        { han: "蜜", py: "mì", mean: "mật ong", split: "宀 + 必 + 虫" },
        { han: "蝦", py: "xiā", mean: "con tôm", split: "虫 + 叚" }
      ]
    },

    // ===== CHẶNG 6: THÁP SONG SINH & KHUNG BAO (8 bộ) =====
    {
      id: "r_wei", art: "./assets/radicals/art/r_wei.jpg", pinyin: "wéi", zhName: "國字框 (guó zì kuàng)", speak: "囗", readTip: "Thanh 2 đi lên: 'uấy/uây'. Ở lớp hay gọi là 國字框 (khung chữ Quốc) để phân biệt với bộ 口 nhỏ.", detail: "Biểu thị bức tường thành, biên giới, vòng bao kín. Luôn bao trọn phần chữ khác bên trong (國 đất nước, 回 quay về, 園 vườn/công viên, 圖 bản đồ/tranh).", island: "twins", char: "囗", variant: "", hv: "Vi", mean: "Vòng vây, biên giới", strokes: 3, pos: "Bao kín toàn chữ",
      mnemonic: "Nhìn giống 口 nhưng TO BAO TRỌN bên ngoài cả chữ khác — như tường thành bao bọc đất nước!",
      svg: "<rect x='20' y='22' width='80' height='76' rx='8' fill='#FFE4E6' stroke='#E11D48' stroke-width='6'/><circle cx='60' cy='60' r='16' fill='#FDA4AF'/>",
      examples: [
        { han: "國", py: "guó", mean: "đất nước", split: "囗 (biên giới) bao lấy 或" },
        { han: "回", py: "huí", mean: "quay về", split: "囗 bao ngoài 口 = vòng xoáy quay lại" },
        { han: "園", py: "yuán", mean: "công viên, vườn", split: "囗 (tường rào) + 袁" }
      ]
    },
    {
      id: "r_bing", art: "./assets/radicals/art/r_bing.jpg", pinyin: "bīng", zhName: "兩點水 (liǎng diǎn shuǐ)", speak: "冫", readTip: "Âm b không bật hơi, thanh 1 cao phẳng: 'ping—'. Gọi là 兩點水 (2 chấm băng) để khỏi nhầm với 三點水 氵.", detail: "Hình nước đóng thành băng giá. Xuất hiện trong các chữ chỉ sự lạnh lẽo, đông cứng, mùa đông (冷 lạnh, 冰 nước đá, 冬 mùa đông, 涼 mát lạnh).", island: "twins", char: "冫", variant: "", hv: "Băng", mean: "Nước đá, lạnh giá", strokes: 2, pos: "Trái",
      mnemonic: "Chỉ có 2 chấm băng lạnh cóng (ít hơn 氵 3 chấm thủy 1 chấm!) — thấy là lạnh run!",
      svg: "<path d='M60 22v76M26 42l68 36M94 42L26 78' stroke='#0284C7' stroke-width='5' stroke-linecap='round'/><circle cx='60' cy='60' r='10' fill='#BAE6FD' stroke='#0284C7' stroke-width='3'/>",
      examples: [
        { han: "冷", py: "lěng", mean: "lạnh", split: "冫 (băng) + 令" },
        { han: "冰", py: "bīng", mean: "nước đá", split: "冫 (băng) + 水 (nước)" },
        { han: "準", py: "zhǔn", mean: "chuẩn bị", split: "氵/冫 + 隼" }
      ]
    },
    {
      id: "r_shi_spirit", art: "./assets/radicals/art/r_shi_spirit.jpg", pinyin: "shì", zhName: "示字旁 (shì zì páng)", speak: "示", readTip: "Âm sh cong lưỡi, thanh 4 rơi dứt khoát: 'sư!'. Nhớ biến thể 礻 chỉ có 1 nét chấm phải.", detail: "Hình bàn thờ cổ dâng lễ trời đất. Gắn với thần linh, lễ nghi, lời chúc phúc, may mắn (禮 lễ/quà, 祝 chúc, 神 thần, 福 phúc, 票 vé).", island: "twins", char: "示", variant: "礻 (thị đứng)", hv: "Thị", mean: "Thần linh, lễ nghĩa, chúc phúc", strokes: 5, pos: "Trái (礻) / Dưới",
      mnemonic: "Bàn thờ lễ nghi — biến thể 礻 chỉ có 1 nét chấm bên phải (KHÁC 衤 quần áo có 2 nét nhé!).",
      svg: "<path d='M26 36h68M36 52h48M60 52v38M44 68l-10 14M76 68l10 14' stroke='#9333EA' stroke-width='5' stroke-linecap='round'/>",
      examples: [
        { han: "禮", py: "lǐ", mean: "lễ, quà tặng (禮物)", split: "礻 (lễ nghi) + 豐" },
        { han: "祝", py: "zhù", mean: "chúc mừng", split: "礻 (cầu chúc) + 兄" },
        { han: "票", py: "piào", mean: "vé (xe, phim)", split: "西 + 示" }
      ]
    },
    {
      id: "r_fu_left", art: "./assets/radicals/art/r_fu_left.jpg", pinyin: "fù", zhName: "左耳旁 (zuǒ ěr páng)", speak: "阜", readTip: "Thanh 4 rơi gọn: 'phu!'. Rất dễ nhớ nhờ tên gọi: 左耳旁 (bộ tai bên TRÁI — gò đất/bậc thang).", detail: "Chỉ gò đất, bậc thang, sườn đồi, tầng cao, khu vực. Luôn đứng bên TRÁI chữ (院 bệnh viện, 陽 mặt trời, 附 gần, 隊 đội ngũ, 樓/階 bậc).", island: "twins", char: "阜", variant: "阝 (đứng bên TRÁI)", hv: "Phụ", mean: "Gò đất, bậc thang, tầng cao", strokes: 3, pos: "CHỈ ĐỨNG BÊN TRÁI",
      mnemonic: "Mẹo vàng: 阝 đứng bên TRÁI là Gò đất/Bậc thang (viện, tầng, đội) — như bậc cầu thang leo lên!",
      svg: "<path d='M24 88h20V68h20V48h20V28h16' fill='none' stroke='#D97706' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'/>",
      examples: [
        { han: "院", py: "yuàn", mean: "bệnh viện, sân (醫院)", split: "阝 (trái: khu đất) + 完" },
        { han: "陽", py: "yáng", mean: "mặt trời (太陽)", split: "阝 (trái: sườn núi đón nắng) + 昜" },
        { han: "附", py: "fù", mean: "gần kề (附近)", split: "阝 (trái) + 付" }
      ]
    },
    {
      id: "r_yi_right", art: "./assets/radicals/art/r_yi_right.jpg", pinyin: "yì", zhName: "右耳旁 (yòu ěr páng)", speak: "邑", readTip: "Thanh 4 rơi gọn: 'i!'. Tên gọi: 右耳旁 (bộ tai bên PHẢI — thành ấp/địa danh).", detail: "Chỉ thành phố, làng mạc, địa danh hành chính. Luôn đứng bên PHẢI chữ (那 kia/đó, 哪 đâu, 都 đều/thủ đô, 郵 bưu điện, 鄰 hàng xóm).", island: "twins", char: "邑", variant: "阝 (đứng bên PHẢI)", hv: "Ấp", mean: "Thành phố, làng mạc, địa danh", strokes: 3, pos: "CHỈ ĐỨNG BÊN PHẢI",
      mnemonic: "Mẹo vàng: 阝 đứng bên PHẢI là Thành ấp/Khu dân cư — thấy ở đó (那), đâu (哪), bưu điện (郵)!",
      svg: "<rect x='26' y='46' width='26' height='44' rx='4' fill='#FCA5A5' stroke='#BE123C' stroke-width='4'/><rect x='56' y='30' width='36' height='60' rx='4' fill='#FECDD3' stroke='#BE123C' stroke-width='4'/><path d='M66 44h6M78 44h6M66 58h6M78 58h6' stroke='#BE123C' stroke-width='4' stroke-linecap='round'/>",
      examples: [
        { han: "那", py: "nà", mean: "kia, đó", split: "冄 + 阝 (phải: địa danh)" },
        { han: "都", py: "dōu", mean: "đều, thủ đô", split: "者 + 阝 (phải: đô thị)" },
        { han: "郵", py: "yóu", mean: "bưu điện (郵局)", split: "垂 + 阝 (phải: trạm dịch)" }
      ]
    },
    {
      id: "r_ne", art: "./assets/radicals/art/r_ne.jpg", pinyin: "nè", zhName: "病字頭 (bìng zì tóu)", speak: "疒", readTip: "Thanh 4 rơi: 'nơ!'. Gọi thân thiện là 病字頭 (bộ bệnh tật — giống 广 nhưng thêm 2 chấm mồ hôi).", detail: "Hình người nằm trên giường bệnh. Gặp chữ nào có 疒 là biết ngay chuyện ốm đau, triệu chứng cơ thể (病 bệnh, 痛 đau, 瘦 gầy, 累/疲 mệt, 疼 nhức).", island: "twins", char: "疒", variant: "", hv: "Nạch", mean: "Bệnh tật, đau ốm", strokes: 5, pos: "Bao trên & trái",
      mnemonic: "Giống mái nhà 广 nhưng có thêm 2 chấm mồ hôi lạnh bên trái — thấy là biết đang ốm, đau, mệt!",
      svg: "<rect x='24' y='40' width='72' height='48' rx='12' fill='#FFE4E6' stroke='#E11D48' stroke-width='4'/><path d='M60 50v28M46 64h28' stroke='#E11D48' stroke-width='7' stroke-linecap='round'/>",
      examples: [
        { han: "病", py: "bìng", mean: "bệnh (生病 bị ốm)", split: "疒 (bệnh) + 丙" },
        { han: "痛", py: "tòng", mean: "đau nhức", split: "疒 (bệnh) + 甬" },
        { han: "瘦", py: "shòu", mean: "gầy, ốm", split: "疒 (bệnh) + 叟" }
      ]
    },
    {
      id: "r_he", art: "./assets/radicals/art/r_he.jpg", pinyin: "hé", zhName: "禾木旁 (hé mù páng)", speak: "禾", readTip: "Thanh 2 đi lên: 'hớ'. Gọi là 禾木旁 (cây lúa có bông rủ xuống trên đầu cây 木).", detail: "Tượng hình cây lúa chín cúi bông. Gắn với ngũ cốc, mùa màng, nông nghiệp, sự đủ đầy hòa thuận (秋 mùa thu, 和 và/hòa, 種 loại/trồng, 利 thuận lợi).", island: "twins", char: "禾", variant: "", hv: "Hòa", mean: "Cây lúa, mùa màng", strokes: 5, pos: "Trái / Trên",
      mnemonic: "Giống cây 木 nhưng có thêm 1 nét phẩy rủ xuống trên đầu — chính là bông lúa chín trĩu hạt!",
      svg: "<path d='M60 94V38' stroke='#CA8A04' stroke-width='5' stroke-linecap='round'/><path d='M60 38c14-14 28-8 26 4M60 52c-16-8-24 2-18 10M60 64c16-8 24 2 18 10' fill='none' stroke='#EAB308' stroke-width='5' stroke-linecap='round'/>",
      examples: [
        { han: "秋", py: "qiū", mean: "mùa thu", split: "禾 (lúa chín) + 火 (đỏ rực)" },
        { han: "和", py: "hé", mean: "và, hòa thuận", split: "禾 (có lúa) + 口 (đủ ăn)" },
        { han: "種", py: "zhǒng", mean: "loại, trồng cây", split: "禾 (lúa) + 重" }
      ]
    },
    {
      id: "r_shi_scholar", art: "./assets/radicals/art/r_shi_scholar.jpg", pinyin: "shì", zhName: "士字頭 (shì zì tóu)", speak: "士", readTip: "Âm sh cong lưỡi, thanh 4 dứt khoát: 'sư!' (đọc giống 示). Chú ý nét ngang TRÊN dài hơn nét dưới.", detail: "Biểu thị người học thức, bậc quân tử, người đàn ông có tài thời xưa. Đừng nhầm với 土 (đất — nét dưới dài hơn!) (吉 tốt lành, 喜 vui mừng, 賣 bán).", island: "twins", char: "士", variant: "", hv: "Sĩ", mean: "Kẻ sĩ, người học thức", strokes: 3, pos: "Trên",
      mnemonic: "Anh em sinh đôi của 土 (Đất): 士 có nét ngang TRÊN dài hơn nét dưới — như bờ vai rộng của bậc quân tử!",
      svg: "<path d='M22 46h76' stroke='#4F46E5' stroke-width='6' stroke-linecap='round'/><path d='M38 78h44' stroke='#6366F1' stroke-width='5' stroke-linecap='round'/><path d='M60 24v54' stroke='#4338CA' stroke-width='6' stroke-linecap='round'/>",
      examples: [
        { han: "吉", py: "jí", mean: "tốt lành", split: "士 (người hiền) + 口 (lời hay)" },
        { han: "喜", py: "xǐ", mean: "vui mừng (喜歡 thích)", split: "壴 (trống vui) + 口 (cười)" },
        { han: "賣", py: "mài", mean: "bán hàng", split: "士 + 買" }
      ]
    }
  ],

  // ===== XƯỞNG GHÉP CHỮ (8 họ chữ hình thanh Đương Đại 1) =====
  fusionFamilies: [
    {
      stem: "青", stemPy: "qīng", stemMean: "xanh tươi",
      combos: [
        { rad: "氵", radName: "Thủy (nước)", result: "清", py: "qīng", mean: "trong sạch, rõ ràng", note: "Nước (氵) + 青 → dòng nước trong vắt!" },
        { rad: "日", radName: "Nhật (mặt trời)", result: "晴", py: "qíng", mean: "trời nắng đẹp", note: "Mặt trời (日) + 青 → bầu trời xanh nắng!" },
        { rad: "言", radName: "Ngôn (lời nói)", result: "請", py: "qǐng", mean: "mời, xin vui lòng", note: "Lời nói (言) + 青 → lời mời lịch sự!" },
        { rad: "忄", radName: "Tâm (trái tim)", result: "情", py: "qíng", mean: "tình cảm, sự việc", note: "Trái tim (忄) + 青 → tình cảm chân thành!" },
        { rad: "目", radName: "Mục (đôi mắt)", result: "睛", py: "jīng", mean: "con ngươi (眼睛 mắt)", note: "Đôi mắt (目) + 青 → ánh mắt sáng trong!" }
      ]
    },
    {
      stem: "馬", stemPy: "mǎ", stemMean: "con ngựa",
      combos: [
        { rad: "女", radName: "Nữ (phụ nữ)", result: "媽", py: "mā", mean: "mẹ", note: "Phụ nữ (女) + âm 馬 → gọi Mẹ (mā)!" },
        { rad: "口", radName: "Khẩu (miệng)", result: "嗎", py: "ma", mean: "không? (từ để hỏi)", note: "Miệng (口) + âm 馬 → câu hỏi cuối câu!" },
        { rad: "虫", radName: "Trùng (côn trùng)", result: "螞", py: "mǎ", mean: "con kiến (螞蟻)", note: "Côn trùng (虫) + âm 馬 → chú kiến chăm chỉ!" },
        { rad: "石", radName: "Thạch (đá)", result: "碼", py: "mǎ", mean: "mã số (號碼 số ĐT)", note: "Đá đếm số (石) + âm 馬 → con số, mật mã!" }
      ]
    },
    {
      stem: "包", stemPy: "bāo", stemMean: "gói, bọc",
      combos: [
        { rad: "⻊", radName: "Túc (bàn chân)", result: "跑", py: "pǎo", mean: "chạy", note: "Chân (⻊) + 包 → chạy thật nhanh!" },
        { rad: "飠", radName: "Thực (ăn uống)", result: "飽", py: "bǎo", mean: "no bụng", note: "Thức ăn (飠) + 包 → ăn no căng bụng!" },
        { rad: "氵", radName: "Thủy (nước)", result: "泡", py: "pào", mean: "pha trà, ngâm nước", note: "Nước (氵) + 包 → pha trà nóng / bong bóng!" },
        { rad: "火", radName: "Hỏa (lửa)", result: "炮", py: "pào", mean: "pháo hoa", note: "Lửa (火) + 包 → tiếng pháo nổ rộn ràng!" }
      ]
    },
    {
      stem: "門", stemPy: "mén", stemMean: "cánh cửa",
      combos: [
        { rad: "口", radName: "Khẩu (miệng)", result: "問", py: "wèn", mean: "hỏi thăm", note: "Ghé miệng (口) vào cửa (門) để hỏi!" },
        { rad: "耳", radName: "Nhĩ (đôi tai)", result: "聞", py: "wén", mean: "nghe tin, ngửi mùi", note: "Áp tai (耳) vào cửa (門) nghe tin tức!" },
        { rad: "日", radName: "Nhật (mặt trời)", result: "間", py: "jiān", mean: "căn phòng, thời gian", note: "Ánh nắng (日) lọt qua khe cửa (門)!" },
        { rad: "木", radName: "Mộc (cây gỗ)", result: "閒", py: "xián", mean: "nhàn rỗi", note: "Chốt gỗ đóng cửa (門) nghỉ ngơi nhàn rỗi!" }
      ]
    },
    {
      stem: "主", stemPy: "zhǔ", stemMean: "chủ nhân",
      combos: [
        { rad: "亻", radName: "Nhân (người)", result: "住", py: "zhù", mean: "ở, sinh sống", note: "Người (亻) làm chủ (主) nơi mình ở!" },
        { rad: "氵", radName: "Thủy (nước)", result: "注", py: "zhù", mean: "chú ý, rót vào", note: "Nước (氵) tập trung chảy vào 1 chỗ!" },
        { rad: "木", radName: "Mộc (gỗ)", result: "柱", py: "zhù", mean: "cây cột nhà", note: "Cây gỗ (木) trụ cột chính (主) của nhà!" },
        { rad: "馬", radName: "Mã (ngựa)", result: "駐", py: "zhù", mean: "dừng chân, đóng quân", note: "Ngựa (馬) dừng lại nghỉ chân!" }
      ]
    },
    {
      stem: "巴", stemPy: "bā", stemMean: "mong đợi",
      combos: [
        { rad: "父", radName: "Phụ (cha)", result: "爸", py: "bà", mean: "bố, ba", note: "Cha (父) + âm 巴 → gọi Bố (bà)!" },
        { rad: "口", radName: "Khẩu (miệng)", result: "吧", py: "ba", mean: "nhé, đi thôi!", note: "Miệng (口) + âm 巴 → trợ từ đề nghị dễ thương!" },
        { rad: "扌", radName: "Thủ (bàn tay)", result: "把", py: "bǎ", mean: "cầm, nắm (lượng từ)", note: "Bàn tay (扌) nắm chặt lấy vật!" },
        { rad: "艹", radName: "Thảo (cây cỏ)", result: "芭", py: "bā", mean: "cây chuối / múa ba-lê", note: "Cỏ cây (艹) + âm 巴 → lá chuối xanh!" }
      ]
    },
    {
      stem: "白", stemPy: "bái", stemMean: "màu trắng",
      combos: [
        { rad: "忄", radName: "Tâm (trái tim)", result: "怕", py: "pà", mean: "sợ hãi", note: "Trái tim (忄) sợ đến trắng bệch (白)!" },
        { rad: "扌", radName: "Thủ (bàn tay)", result: "拍", py: "pāi", mean: "vỗ tay, chụp ảnh", note: "Bàn tay (扌) vỗ hoặc bấm máy chụp ảnh!" },
        { rad: "亻", radName: "Nhân (người)", result: "伯", py: "bó", mean: "bác trai", note: "Người (亻) anh lớn của bố!" },
        { rad: "木", radName: "Mộc (cây gỗ)", result: "柏", py: "bǎi", mean: "cây bách", note: "Cây gỗ (木) xanh tốt quanh năm!" }
      ]
    },
    {
      stem: "交", stemPy: "jiāo", stemMean: "giao lưu",
      combos: [
        { rad: "木", radName: "Mộc (gỗ)", result: "校", py: "xiào", mean: "trường học (學校)", note: "Mái trường gỗ (木) nơi giao lưu học tập!" },
        { rad: "車", radName: "Xa (xe cộ)", result: "較", py: "jiào", mean: "tương đối (比較)", note: "Xe (車) đặt cạnh nhau so sánh!" },
        { rad: "飠", radName: "Thực (ăn uống)", result: "餃", py: "jiǎo", mean: "sủi cảo (水餃)", note: "Món ăn (飠) gói mép giao nhau cực ngon!" },
        { rad: "艹", radName: "Thảo (cây cỏ)", result: "茭", py: "jiāo", mean: "củ niễng (茭白筍)", note: "Rau cỏ (艹) đặc sản Đài Loan!" }
      ]
    }
  ],

  // ===== KÍNH LÚP SOI BỘ (20 câu từ vựng Đương Đại 1) =====
  detectiveQuiz: [
    { han: "媽", py: "mā", mean: "mẹ", ansId: "r_nv", ansChar: "女", split: "女 (phụ nữ) + 馬 (âm mǎ)" },
    { han: "飯", py: "fàn", mean: "cơm, bữa ăn", ansId: "r_shi", ansChar: "食 / 飠", split: "飠 (thức ăn) + 反" },
    { han: "想", py: "xiǎng", mean: "nhớ, muốn", ansId: "r_xin", ansChar: "心", split: "相 + 心 (trái tim)" },
    { han: "謝", py: "xiè", mean: "cảm ơn", ansId: "r_yan", ansChar: "言", split: "言 (lời nói) + 射" },
    { han: "洗", py: "xǐ", mean: "rửa, giặt", ansId: "r_shui", ansChar: "水 / 氵", split: "氵 (3 chấm thủy) + 先" },
    { han: "休", py: "xiū", mean: "nghỉ ngơi", ansId: "r_ren", ansChar: "人 / 亻", split: "亻 (người) + 木 (cây)" },
    { han: "喝", py: "hē", mean: "uống", ansId: "r_kou", ansChar: "口", split: "口 (cái miệng) + 曷" },
    { han: "睡", py: "shuì", mean: "ngủ", ansId: "r_mu_eye", ansChar: "目", split: "目 (đôi mắt) + 垂" },
    { han: "錢", py: "qián", mean: "tiền bạc", ansId: "r_jin", ansChar: "金 / 釒", split: "釒 (kim loại) + 戔" },
    { han: "這", py: "zhè", mean: "này, đây", ansId: "r_chuo", ansChar: "辶", split: "辶 (con đường) + 言" },
    { han: "茶", py: "chá", mean: "trà", ansId: "r_cao", ansChar: "艸 / 艹", split: "艹 (cỏ lá) + 人 + 木" },
    { han: "家", py: "jiā", mean: "gia đình, nhà", ansId: "r_mian", ansChar: "宀", split: "宀 (mái nhà) + 豕" },
    { han: "跑", py: "pǎo", mean: "chạy", ansId: "r_zu", ansChar: "足 / ⻊", split: "⻊ (bàn chân) + 包" },
    { han: "熱", py: "rè", mean: "nóng", ansId: "r_huo", ansChar: "火 / 灬", split: "埶 + 灬 (4 chấm hỏa)" },
    { han: "貓", py: "māo", mean: "con mèo", ansId: "r_quan", ansChar: "犬 / 犭", split: "犭 (loài thú) + 苗" },
    { han: "冷", py: "lěng", mean: "lạnh", ansId: "r_bing", ansChar: "冫", split: "冫 (2 chấm băng) + 令" },
    { han: "問", py: "wèn", mean: "hỏi", ansId: "r_men", ansChar: "門", split: "門 (cánh cửa) + 口" },
    { han: "禮", py: "lǐ", mean: "lễ, quà tặng", ansId: "r_shi_spirit", ansChar: "示 / 礻", split: "礻 (lễ nghi - 1 chấm) + 豐" },
    { han: "病", py: "bìng", mean: "bị bệnh", ansId: "r_ne", ansChar: "疒", split: "疒 (bệnh tật) + 丙" },
    { han: "貴", py: "guì", mean: "đắt, quý", ansId: "r_bei", ansChar: "貝", split: "中 + 一 + 貝 (vỏ sò tiền)" }
  ],

  // ===== 8 CẶP BỘ HAY NHẦM (GÓC SONG SINH) =====
  twinPairs: [
    {
      a: { char: "日", hv: "Nhật (mặt trời)", ex: "晴 (nắng), 明 (sáng)" },
      b: { char: "目", hv: "Mục (đôi mắt)", ex: "看 (nhìn), 睡 (ngủ)" },
      diff: "日 có 1 nét ngang ở giữa (mặt trời); 目 có 2 nét ngang bên trong (đôi mắt)."
    },
    {
      a: { char: "氵", hv: "Thủy (nước)", ex: "洗 (rửa), 河 (sông)" },
      b: { char: "冫", hv: "Băng (nước đá)", ex: "冷 (lạnh), 冰 (đá)" },
      diff: "氵 có 3 giọt nước chảy; 冫 chỉ có 2 chấm băng lạnh cóng."
    },
    {
      a: { char: "礻", hv: "Thị (lễ nghi)", ex: "禮 (lễ), 祝 (chúc)" },
      b: { char: "衤", hv: "Y (quần áo)", ex: "褲 (quần), 裙 (váy)" },
      diff: "礻 có 1 nét chấm phải; 衤 có thêm 1 nét phẩy nhỏ bên phải (tổng 2 nét nhỏ)."
    },
    {
      a: { char: "亻", hv: "Nhân (người)", ex: "你 (bạn), 休 (nghỉ)" },
      b: { char: "彳", hv: "Xích (bước đi)", ex: "很 (rất), 往 (đi tới)" },
      diff: "亻 chỉ có 1 nét phẩy; 彳 có 2 nét phẩy song song như hai bước chân."
    },
    {
      a: { char: "阝 (Trái)", hv: "Phụ (gò đất)", ex: "院 (viện), 陽 (mặt trời)" },
      b: { char: "阝 (Phải)", hv: "Ấp (thành phố)", ex: "那 (đó), 都 (đều)" },
      diff: "Cùng nét vẽ 阝 nhưng đứng TRÁI là gò đất/tầng, đứng PHẢI là thành ấp/địa danh!"
    },
    {
      a: { char: "土", hv: "Thổ (đất)", ex: "地 (đất), 坐 (ngồi)" },
      b: { char: "士", hv: "Sĩ (kẻ sĩ)", ex: "吉 (lành), 喜 (vui)" },
      diff: "土 (đất) nét ngang DƯỚI dài làm nền; 士 (kẻ sĩ) nét ngang TRÊN dài như bờ vai rộng."
    },
    {
      a: { char: "木", hv: "Mộc (cây gỗ)", ex: "杯 (cốc), 校 (trường)" },
      b: { char: "禾", hv: "Hòa (cây lúa)", ex: "秋 (thu), 和 (và)" },
      diff: "禾 có thêm 1 nét phẩy rủ trên đầu — chính là bông lúa chín cúi đầu."
    },
    {
      a: { char: "口", hv: "Khẩu (miệng)", ex: "吃 (ăn), 喝 (uống)" },
      b: { char: "囗", hv: "Vi (vòng vây)", ex: "國 (nước), 回 (về)" },
      diff: "口 nhỏ xinh đứng 1 góc; 囗 to rộng bao kín toàn bộ chữ khác bên trong."
    }
  ]
};
