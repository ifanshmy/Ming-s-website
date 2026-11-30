import type { PhotoName } from "./photos";
import { l, same, type L } from "@/lib/i18n";

/**
 * ALL copy, links and project data for the site lives here (plus one MDX file
 * per case study in ./work and per journal post in ./journal).
 * Every visible string is an L = { en, ms, zh } built with l("English", "Bahasa Melayu", "中文").
 * TODO: have a native speaker review the BM and 中文 text.
 *
 * Photos stay in the same section they had on the original Wix site:
 *   hero (ming-kebaya), Our Projects slideshow, Hey I'm Ming Hui (ming-thumbs-up),
 *   My Highlights (ming-tea-hills + 12 moments), Course Projects, My Thoughts,
 *   Through My Eyes, the Things Sentral projects page, and the blog post.
 */
export const site = {
  name: "Wong Ming Hui",
  firstName: "Ming Hui",
  brand: "Moment Made Mine",
  role: "Mechanical & Manufacturing Engineering student",
  school: "Universiti Kebangsaan Malaysia (UKM)",
  positioning: "I turn circuits, CAD and cloud data into products people actually want on their desk.",
  quote: l("Where my feet wander, my words follow.", "Ke mana kaki melangkah, ke situ kata-kataku mengikut.", "足迹所至，文字相随。"),
  url: "https://mings-website.netlify.app", // TODO: replace with the real Netlify URL or custom domain (no trailing slash)
  email: "mhinstra11@gmail.com",
  phone: "+60 18-908 1751",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/mh_ins18" },
    { label: "Facebook", href: "https://www.facebook.com/share/18tKWXrsrm/" },
    { label: "WhatsApp", href: "https://wa.me/60189081751" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ming-hui-wong-169399340/" },
  ],
  // Same order as the sections down the home page
  nav: [
    { label: l("About", "Tentang", "关于"), href: "/#about" },
    { label: l("Projects", "Projek", "项目"), href: "/#projects" },
    { label: l("Highlights", "Sorotan", "精彩时刻"), href: "/#highlights" },
    { label: l("Journal", "Jurnal", "随笔"), href: "/#journal" },
    { label: l("Lens", "Lensa", "镜头"), href: "/#lens" },
    { label: l("Contact", "Hubungi", "联系"), href: "/#contact" },
  ],
  // OG images and icons cannot read CSS variables: mirror the Tier 1 raw tokens here.
  og: { ground: "#fbf8ff", ink: "#2b2342", accent: "#952c5e", soft: "#f5adc6", lilac: "#e4d8fb", blush: "#fbd5e2" },
};

/** Shared interface words. */
export const ui = {
  menu: l("Menu", "Menu", "菜单"),
  close: l("Close", "Tutup", "关闭"),
  backToTop: l("Back to top", "Kembali ke atas", "回到顶部"),
  backHome: l("← Back to home", "← Kembali ke laman utama", "← 返回首页"),
  myRole: l("My role", "Peranan saya", "我的角色"),
  builtWith: l("Built with", "Dibina dengan", "使用技术"),
  nextProject: l("Next project", "Projek seterusnya", "下一个项目"),
  englishOnly: l("", "Artikel ini dalam Bahasa Inggeris.", "本文为英文。"),
  readStory: l("Read the story", "Baca kisahnya", "阅读全文"),
  language: "Language",
  music: "Background music",
  tapForMusic: l("Tap anywhere to play music", "Klik di mana-mana untuk memainkan muzik", "点击任意处播放音乐"),
};

/* ---------- Home ---------- */

export const hero = {
  label: l("Year 4 at UKM", "Tahun 4 di UKM", "UKM 大四"),
  intro: l(
    "Year 4 Mechanical & Manufacturing Engineering student at UKM. I turn circuits, CAD and cloud data into products people actually want on their desk.",
    "Pelajar Tahun 4 Kejuruteraan Mekanikal & Pembuatan di UKM. Saya mengubah litar, CAD dan data awan menjadi produk yang orang benar-benar mahu di atas meja mereka.",
    "马来西亚国民大学（UKM）机械与制造工程系大四学生。我把电路、CAD 和云端数据，变成人们真正想放在桌上的产品。",
  ),
  workCta: l("See my work", "Lihat hasil kerja saya", "查看我的作品"),
  helloCta: l("Say hello", "Tegur saya", "打个招呼"),
  photo: "ming-kebaya" as PhotoName,
  /** "Currently" glass badge on the hero photo */
  now: {
    label: l("Currently", "Kini", "目前"),
    text: l("Assistant Researcher, Things Sentral", "Pembantu Penyelidik, Things Sentral", "Things Sentral 助理研究员"),
  },
  /** Glass achievement cards under the buttons */
  proof: [
    { icon: "trophy", value: l("1st place", "Johan", "冠军"), label: same("MIKEF 2025") },
    { icon: "medal", value: l("2nd prize", "Naib Johan", "亚军"), label: l("6th Sustainability Challenge", "Cabaran Kelestarian ke-6", "第六届可持续发展挑战赛") },
    { icon: "globe", value: l("ASEAN finalist", "Finalis ASEAN", "东盟决赛入围"), label: l("Sunway University", "Universiti Sunway", "双威大学") },
  ] as { icon: "trophy" | "medal" | "globe"; value: L; label: L }[],
};

/** Wix "Our Projects" slideshow + the "I am currently serving..." text. */
export const current = {
  label: l("Our projects", "Projek kami", "我们的项目"),
  title: l("What I'm building now", "Apa yang sedang saya bina", "我正在打造的项目"),
  paragraphs: [
    l(
      "I'm an Assistant Researcher on the Things Sentral Project under Assoc. Prof. Dr. Mohamad Hanif bin Md Saad. Our team built an IoT smart plug connected to the Things Sentral cloud. I worked on circuit design, embedded programming, relay control and real-time cloud monitoring.",
      "Saya Pembantu Penyelidik dalam Projek Things Sentral di bawah seliaan Prof. Madya Dr. Mohamad Hanif bin Md Saad. Pasukan kami membina palam pintar IoT yang disambungkan ke awan Things Sentral. Saya mengendalikan reka bentuk litar, pengaturcaraan terbenam, kawalan geganti dan pemantauan awan masa nyata.",
      "我在 Assoc. Prof. Dr. Mohamad Hanif bin Md Saad 的指导下，担任 Things Sentral 项目的助理研究员。我们团队打造了一款连接 Things Sentral 云平台的物联网智能插座，我负责电路设计、嵌入式编程、继电器控制和实时云端监测。",
    ),
    l(
      "Beyond the product, I'm an IoT trainer and technical speaker. I run hands-on workshops where students wire sensors with Arduino (C/C++) and watch their own data appear on a live cloud dashboard.",
      "Selain produk, saya juga jurulatih IoT dan penceramah teknikal. Saya mengendalikan bengkel amali di mana pelajar menyambung sensor dengan Arduino (C/C++) dan melihat data mereka sendiri muncul pada papan pemuka awan secara langsung.",
      "除了产品开发，我也是物联网培训讲师和技术讲者，带领实操工作坊，让学生用 Arduino（C/C++）连接传感器，并在云端仪表板上实时看到自己的数据。",
    ),
  ],
  cta: { label: l("Explore the project", "Terokai projek ini", "了解这个项目"), href: "/work/snapwatt/" },
  slides: [
    { photo: "snapwatt-hero", caption: l("Syok Circuit energy meter plugs", "Palam meter tenaga Syok Circuit", "Syok Circuit 电能计量插座") },
    { photo: "snapwatt-duo-reflection", caption: l("Pink and grey SnapWatt prototypes", "Prototaip SnapWatt merah jambu dan kelabu", "粉色与灰色的 SnapWatt 原型") },
    { photo: "snapwatt-pink", caption: l("The pink plug up close", "Palam merah jambu dari dekat", "粉色插座特写") },
    { photo: "enclosure-motion", caption: l("Motion sensor enclosure", "Kotak sensor gerakan", "人体感应器外壳") },
    { photo: "enclosure-ultrasonic-front", caption: l("Ultrasonic sensor enclosure", "Kotak sensor ultrasonik", "超声波传感器外壳") },
    { photo: "enclosure-temperature-side", caption: l("Temperature sensor enclosure", "Kotak sensor suhu", "温度传感器外壳") },
  ] as { photo: PhotoName; caption: L }[],
};

export const about = {
  label: l("About me", "Tentang saya", "关于我"),
  title: l("Hey, I'm Ming Hui", "Hai, saya Ming Hui", "嗨，我是 Ming Hui"),
  lead: l("A travel soul with a backpack and a curious mind.", "Jiwa pengembara dengan beg galas dan minda yang ingin tahu.", "背着背包、带着好奇心的旅行灵魂。"),
  paragraphs: [
    l(
      "I'm a Year 4 Mechanical and Manufacturing Engineering student at The National University of Malaysia (UKM). Engineering is what I study, but learning goes beyond the classroom for me.",
      "Saya pelajar Tahun 4 Kejuruteraan Mekanikal dan Pembuatan di Universiti Kebangsaan Malaysia (UKM). Kejuruteraan ialah bidang pengajian saya, tetapi pembelajaran saya melangkaui bilik darjah.",
      "我是马来西亚国民大学（UKM）机械与制造工程系的大四学生。工程是我的专业，但我的学习从不止于课堂。",
    ),
    l(
      "I join competitions and mobility programmes and put myself in situations that stretch my abilities. Not always to win, but to grow, reflect and come back better.",
      "Saya menyertai pertandingan dan program mobiliti, dan meletakkan diri dalam situasi yang mencabar kebolehan saya. Bukan semestinya untuk menang, tetapi untuk berkembang, bermuhasabah dan kembali lebih baik.",
      "我积极参加比赛和交流项目，让自己走出舒适圈。不一定为了赢，而是为了成长、反思，然后变得更好。",
    ),
    l(
      "I also love meeting people from different backgrounds. Conversations, collaborations and shared experiences have shaped me just as much as technical knowledge has.",
      "Saya juga suka berkenalan dengan orang dari pelbagai latar belakang. Perbualan, kerjasama dan pengalaman bersama telah membentuk diri saya sama seperti ilmu teknikal.",
      "我也喜欢结识来自不同背景的人。交流、合作与共同的经历，和专业知识一样塑造了今天的我。",
    ),
  ],
  signoff: l("Still learning. Still improving. Still becoming.", "Masih belajar. Masih memperbaiki diri. Masih membentuk diri.", "仍在学习，仍在进步，仍在成长。"),
  photo: "ming-thumbs-up" as PhotoName,
  stats: [
    { value: "4", label: l("engineering projects", "projek kejuruteraan", "个工程项目") },
    { value: "3", label: l("podiums and finals", "podium dan final", "次获奖与决赛") },
    { value: "6", label: l("countries in my camera roll", "negara dalam galeri kamera saya", "个国家留在我的相册里") }, // TODO: confirm count
  ],
  cta: { label: l("See my highlights", "Lihat sorotan saya", "看看我的精彩时刻"), href: "/#highlights" },
};

export type Project = {
  slug: string;
  title: string;
  kicker: L;
  year: string;
  role: L;
  summary: L;
  cover: PhotoName;
  /** "contain" = drawing on a white background, shown whole on a white card. Default fills the frame. */
  coverFit?: "contain";
  /** Pastel used for this project's card and page accents. */
  tint: "sky" | "mint" | "butter" | "lilac" | "blush";
  tags: string[];
  updated: string; // ISO date
  metrics: { label: L; value: L }[];
};

/** projects[0] is the Projects page (Things Sentral); the rest are the Wix "Course Project" cards. */
export const projects: Project[] = [
  {
    slug: "snapwatt",
    title: "SnapWatt Smart Plug",
    kicker: same("Things Sentral, Team Syok Circuit"),
    year: "2025",
    role: l("Embedded programming and cloud integration", "Pengaturcaraan terbenam dan integrasi awan", "嵌入式编程与云端集成"),
    summary: l(
      "A modular smart plug that shows what every appliance really costs, live on the Things Sentral cloud. Designed, wired, coded and 3D-printed by three mechanical engineering students.",
      "Palam pintar modular yang menunjukkan kos sebenar setiap perkakas, secara langsung di awan Things Sentral. Direka, didawai, diprogram dan dicetak 3D oleh tiga pelajar kejuruteraan mekanikal.",
      "一款模块化智能插座，实时在 Things Sentral 云端显示每件电器的真实耗费。由三名机械工程学生亲手设计、布线、编程和 3D 打印。",
    ),
    cover: "ts-banner",
    tint: "sky",
    tags: ["IoT", "ESP32", "Cloud dashboard", "3D printing"],
    updated: "2025-10-10",
    metrics: [
      { label: l("6th Sustainability Challenge", "Cabaran Kelestarian ke-6", "第六届可持续发展挑战赛"), value: l("2nd", "Naib Johan", "亚军") },
      { label: l("Snap-on modules", "Modul pasang-tanggal", "可拼装模块"), value: same("4") },
      { label: l("Target price per set", "Sasaran harga setiap set", "每套目标售价"), value: same("RM150") },
    ],
  },
  {
    slug: "parcel-sorting-robot",
    title: "Autonomous Parcel Sorting Robot",
    kicker: l("Integrated Design Project, Year 3", "Projek Reka Bentuk Bersepadu, Tahun 3", "综合设计项目（大三）"),
    year: "2026",
    role: l("Group capstone", "Projek puncak berkumpulan", "小组综合设计"),
    summary: l(
      "A year-long capstone taking a sorting robot from 3D model to working prototype. It uses NFC and cloud services to identify, price and sort parcels without human error.",
      "Projek puncak selama setahun yang membawa robot penyusun dari model 3D kepada prototaip berfungsi. Ia menggunakan NFC dan perkhidmatan awan untuk mengenal pasti, menentukan harga dan menyusun bungkusan tanpa kesilapan manusia.",
      "为期一年的综合设计项目，把分拣机器人从 3D 模型做成可运作的原型。它利用 NFC 和云服务识别、计价并分拣包裹，杜绝人为错误。",
    ),
    cover: "parcel-robot",
    tint: "sky",
    tags: ["NFC", "Sensor fusion", "FEA", "CAD"],
    updated: "2026-11-01",
    metrics: [
      { label: l("Capstone length", "Tempoh projek", "项目周期"), value: l("1 yr", "1 tahun", "1 年") },
      { label: l("Status", "Status", "状态"), value: l("Building", "Dalam pembinaan", "制作中") }, // TODO: update now that Year 3 is finished
    ],
  },
  {
    slug: "pipe-climbing-robot",
    title: "Pipe Climbing Inspection Robot",
    kicker: l("Integrated Project, Year 2", "Projek Bersepadu, Tahun 2", "综合项目（大二）"),
    year: "2024",
    role: l("Group concept design", "Reka bentuk konsep berkumpulan", "小组概念设计"),
    summary: l(
      "A climbing robot concept for high-risk pipeline maintenance. We iterated the mechanical grips in 3D CAD and checked them with FEA under vertical loads.",
      "Konsep robot memanjat untuk penyelenggaraan saluran paip berisiko tinggi. Kami mengulang reka bentuk pencengkam mekanikal dalam CAD 3D dan menyemaknya dengan FEA di bawah beban menegak.",
      "一款用于高风险管道维护的爬管机器人概念设计。我们在 3D CAD 中反复改进机械夹爪，并用有限元分析（FEA）验证其在垂直载荷下的表现。",
    ),
    cover: "pipe-robot",
    coverFit: "contain",
    tint: "mint",
    tags: ["CAD", "FEA", "Mechanisms"],
    updated: "2025-01-15",
    metrics: [{ label: l("Design stage", "Peringkat reka bentuk", "设计阶段"), value: l("Concept", "Konsep", "概念") }], // TODO: real figure
  },
  {
    slug: "helical-gearbox",
    title: "Double Helical Elevator Gearbox",
    kicker: l("MIKEF Competition 2025", "Pertandingan MIKEF 2025", "MIKEF 2025 比赛"),
    year: "2025",
    role: l("Group design, 1st place", "Reka bentuk berkumpulan, tempat pertama", "小组设计，第一名"),
    summary: l(
      "A lightweight double helical gear-shaft system that lifts 50 kg over 20 m in 60 seconds, validated with static and dynamic FEA. It won first place at the faculty's MIKEF 2025.",
      "Sistem gear-aci heliks berganda yang ringan, mampu mengangkat 50 kg setinggi 20 m dalam 60 saat, disahkan dengan FEA statik dan dinamik. Ia memenangi tempat pertama di MIKEF 2025 peringkat fakulti.",
      "一套轻量化的双斜齿轮轴系统，可在 60 秒内将 50 公斤提升 20 米，并通过静态与动态有限元分析验证。荣获学院 MIKEF 2025 第一名。",
    ),
    cover: "gearbox-housing",
    coverFit: "contain",
    tint: "butter",
    tags: ["Gear design", "FEA", "Housing design"],
    updated: "2025-06-01",
    metrics: [
      { label: same("MIKEF 2025"), value: l("1st", "Johan", "冠军") },
      { label: l("Payload", "Beban", "载重"), value: same("50 kg") },
      { label: l("Lift height", "Ketinggian angkat", "提升高度"), value: same("20 m") },
      { label: l("Lift time", "Masa angkat", "提升时间"), value: same("60 s") },
    ],
  },
];

export const work = {
  label: l("Course projects", "Projek kursus", "课程项目"),
  title: l("Things I've built in class", "Hasil binaan saya di kelas", "课堂上的作品"),
  intro: l(
    "Group projects from my degree. Each one opens into the problem, the design and the results.",
    "Projek berkumpulan sepanjang pengajian saya. Setiap satu menceritakan masalah, reka bentuk dan hasilnya.",
    "大学期间的小组项目。点开每一个，可以看到问题、设计和成果。",
  ),
};

/* ---------- Home: My Highlights ---------- */

export const highlights = {
  label: l("My highlights", "Sorotan saya", "我的精彩时刻"),
  title: l("Welcome to my sharing space", "Selamat datang ke ruang perkongsian saya", "欢迎来到我的分享空间"),
  intro: l(
    "Competitions, programmes and stages from my degree so far. Some I won, all of them taught me something. This space is a reflection of that journey: the lessons that shaped me along the way.",
    "Pertandingan, program dan pentas sepanjang pengajian saya. Ada yang saya menangi, semuanya mengajar saya sesuatu. Ruang ini mencerminkan perjalanan itu: pengajaran yang membentuk saya sepanjang jalan.",
    "这些是我大学以来参加过的比赛、项目和舞台。有些赢了，每一次都让我学到东西。这个空间记录了这段旅程，以及一路上塑造我的那些经历。",
  ),
  photo: "ming-tea-hills" as PhotoName,
  photoCaption: l("Tea hills, camera in hand", "Ladang teh, kamera di tangan", "茶园里，相机在手"),
  count: l("12 moments", "12 detik", "12 个瞬间"),
  stripTitle: l("Rooms I've been brave in", "Tempat saya pernah berani", "我曾勇敢站上的舞台"),
  stripHint: l(
    "Scroll sideways through the gallery, or keep scrolling down.",
    "Leret ke tepi untuk melihat galeri, atau terus tatal ke bawah.",
    "横向滑动浏览，或继续向下滚动。",
  ),
  // Same order as the Wix page
  items: [
    { photo: "hl-sustainability", title: l("2nd Prize", "Hadiah Kedua", "二等奖"), meta: l("6th Sustainability Challenge, UKM", "Cabaran Kelestarian ke-6, UKM", "UKM 第六届可持续发展挑战赛") },
    { photo: "hl-asean-finals", title: l("ASEAN Finals", "Pusingan Akhir ASEAN", "东盟总决赛"), meta: l("Team SnapWatt at Sunway University", "Pasukan SnapWatt di Universiti Sunway", "SnapWatt 团队在双威大学") },
    { photo: "hl-thingssentral-trip", title: l("On the road", "Dalam perjalanan", "在路上"), meta: l("Taking Things Sentral to new places", "Membawa Things Sentral ke tempat baharu", "把 Things Sentral 带到新地方") }, // TODO: name the event
    { photo: "hl-asean-group", title: l("ASEAN Finals", "Pusingan Akhir ASEAN", "东盟总决赛"), meta: l("With finalists from across the region", "Bersama finalis dari seluruh rantau", "与来自区域各地的决赛选手合影") },
    { photo: "hl-semicon", title: same("SEMICON SEA 2025"), meta: l("Southeast Asia's semiconductor expo", "Pameran semikonduktor Asia Tenggara", "东南亚半导体展") },
    { photo: "hl-warisan", title: same("WaRISAN"), meta: l("Event night with the team", "Malam acara bersama pasukan", "与团队的活动之夜") }, // TODO: describe the event
    { photo: "hl-techzoomers", title: same("Tech Zoomers"), meta: l("Students bootcamp", "Kem latihan pelajar", "学生训练营") },
    { photo: "hl-nus120", title: same("#NUS120"), meta: l("Programme at NUS, Singapore", "Program di NUS, Singapura", "新加坡国立大学交流项目") }, // TODO: confirm programme name
    { photo: "hl-exhibit", title: l("Syok Circuit series", "Siri Syok Circuit", "Syok Circuit 系列"), meta: l("Showcasing our smart plugs to judges", "Mempamerkan palam pintar kami kepada juri", "向评委展示我们的智能插座") },
    { photo: "hl-robot-competition", title: l("National robot competition", "Pertandingan robot kebangsaan", "全国机器人比赛"), meta: l("Faculty team at UTHM", "Pasukan fakulti di UTHM", "学院代表队在 UTHM") }, // TODO: confirm event name
    { photo: "hl-robot-team", title: l("Competition day", "Hari pertandingan", "比赛日"), meta: l("Team robot, team vests", "Robot pasukan, jaket pasukan", "团队机器人，团队背心") },
    { photo: "hl-mikef", title: l("1st Place", "Tempat Pertama", "第一名"), meta: l("MIKEF 2025, Faculty of Engineering, UKM", "MIKEF 2025, Fakulti Kejuruteraan, UKM", "UKM 工程学院 MIKEF 2025") },
  ] as { photo: PhotoName; title: L; meta: L }[],
};

/* ---------- Home: Through My Eyes ---------- */

export const lens = {
  label: l("Through my eyes", "Melalui mata saya", "我眼中的世界"),
  title: l("Me, my camera and the world", "Saya, kamera saya dan dunia", "我、我的相机和这个世界"),
  intro: l(
    "My masterpieces from the road, shot on whatever was in my bag.",
    "Karya terbaik saya dari perjalanan, dirakam dengan apa sahaja yang ada dalam beg.",
    "旅途中的得意之作，用包里随手带着的相机拍下。",
  ),
  // Same order as the Wix page
  items: [
    { photo: "lens-bath", place: l("Hilltop view, England", "Pemandangan dari bukit, England", "英格兰山顶远眺") }, // TODO: confirm town
    { photo: "lens-westminster", place: l("Westminster, London", "Westminster, London", "伦敦威斯敏斯特") },
    { photo: "lens-venice", place: l("Venice, Italy", "Venice, Itali", "意大利威尼斯") },
    { photo: "lens-huangshan", place: l("Above the clouds, China", "Di atas awan, China", "中国，云海之上") }, // TODO: confirm (Huangshan?)
    { photo: "lens-ceiling", place: l("Temple ceiling, China", "Siling kuil, China", "中国寺庙穹顶") },
    { photo: "lens-bromo", place: l("Mount Bromo, Indonesia", "Gunung Bromo, Indonesia", "印尼布罗莫火山") },
    { photo: "lens-jeep", place: l("Jeep ride, Bromo", "Menaiki jip, Bromo", "布罗莫吉普车之旅") },
    { photo: "lens-clouds", place: l("A valley of mist", "Lembah berkabus", "雾中山谷") },
    { photo: "lens-great-wall", place: l("Great Wall, China", "Tembok Besar China", "中国长城") },
    { photo: "lens-big-ben", place: l("London, England", "London, England", "英国伦敦") },
  ] as { photo: PhotoName; place: L }[],
};

/* ---------- Home: My Thoughts ---------- */

export type JournalPost = {
  slug: string;
  title: string;
  excerpt: L;
  date: string; // ISO
  readingTime: L;
  cover: PhotoName;
};

export const journal = {
  label: l("My thoughts", "Catatan saya", "我的随想"),
  title: l("Notes from the road", "Catatan dari perjalanan", "旅途笔记"),
  intro: l(
    "Travel days, random thoughts and small wonders, from time to time.",
    "Hari-hari kembara, fikiran rawak dan keajaiban kecil, dari semasa ke semasa.",
    "旅行的日子、随想和生活中的小美好，不定期更新。",
  ),
  posts: [
    {
      slug: "first-time-lost-then-found",
      title: "First Time Lost, Then Found: My European Solo Trip",
      excerpt: l(
        "The journey from Malaysia to the UK was not just about exploring a new land but about uncovering courage, starting with a missed flight in Doha.",
        "Perjalanan dari Malaysia ke UK bukan sekadar meneroka tempat baharu, tetapi menemui keberanian, bermula dengan penerbangan yang terlepas di Doha.",
        "从马来西亚到英国的旅程，不只是探索新的土地，更是找到勇气的过程，一切从在多哈错过航班开始。",
      ),
      date: "2025-04-30",
      readingTime: l("4 min read", "Bacaan 4 minit", "阅读约 4 分钟"),
      cover: "blog-qatar-airways",
    },
  ] as JournalPost[],
};

export const contact = {
  label: l("Stay in touch", "Kekal berhubung", "保持联系"),
  title: l("Let's make something lovely", "Jom cipta sesuatu yang indah", "一起创造美好的事物吧"),
  body: l(
    "Internships, collaborations, workshops, or just a travel tip. My inbox is open.",
    "Latihan industri, kerjasama, bengkel, atau sekadar tip pelancongan. Peti masuk saya sentiasa terbuka.",
    "实习、合作、工作坊，或只是一个旅行小建议，都欢迎来信。",
  ),
  email: l("Email", "E-mel", "邮箱"),
  phone: l("Phone", "Telefon", "电话"),
  elsewhere: l("Elsewhere", "Di tempat lain", "其他平台"),
  form: {
    name: l("Name", "Nama", "姓名"),
    email: l("Email", "E-mel", "邮箱"),
    message: l("Message", "Mesej", "留言"),
    send: l("Send message", "Hantar mesej", "发送留言"),
    sending: l("Sending…", "Menghantar…", "发送中…"),
    orEmail: l("or email", "atau e-mel", "或发邮件至"),
    sent: l("Thank you! Your message is on its way. I'll reply soon.", "Terima kasih! Mesej anda sedang dihantar. Saya akan membalas tidak lama lagi.", "谢谢！你的留言已发送，我会尽快回复。"),
    failed: l("That didn't send. Please email me directly instead.", "Mesej tidak dihantar. Sila e-mel saya terus.", "留言未能发送，请直接发邮件给我。"),
    errName: l("Please add your name.", "Sila masukkan nama anda.", "请填写你的名字。"),
    errEmail: l("Please add a valid email address.", "Sila masukkan alamat e-mel yang sah.", "请填写有效的邮箱地址。"),
    errMessage: l("A message of at least 10 characters, please.", "Mesej sekurang-kurangnya 10 aksara.", "留言至少需要 10 个字符。"),
  },
};

export const notFound = {
  label: l("Page not found", "Halaman tidak dijumpai", "找不到页面"),
  title: l("Lost", "Sesat", "迷路了"),
  body: l(
    "I once missed a flight in Doha and found a whole city. This page doesn't exist, but there's plenty more to explore.",
    "Saya pernah terlepas penerbangan di Doha dan menemui sebuah bandar. Halaman ini tidak wujud, tetapi banyak lagi yang boleh diterokai.",
    "我曾在多哈错过航班，却意外发现了一整座城市。这个页面不存在，但还有很多值得探索的地方。",
  ),
  home: l("Back home", "Laman utama", "返回首页"),
};
