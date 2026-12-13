(() => {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const VALID_TABS = ["all", "short", "motion", "long"];
  const CATEGORY_LABELS = {
    short: "Short-Form",
    motion: "Motion & SaaS",
    long: "Long-Form"
  };

  const VALID_LANGS = ["en", "vi"];
  let currentLang = "en";
  let statsAnimDone = false;
  let openModalProjectId = null;

  const I18N = {
    en: {
      pageTitle: "MINH KHA — Video Editor & Motion Designer",
      "nav.work": "Selected Work",
      "nav.experience": "Experience",
      "nav.contact": "Contact",
      "nav.cta": "Let's Talk",
      "hero.hello": "HELLO, I'M",
      "hero.availability": "Available for Freelance & Full-Time Projects",
      "hero.role": "VIDEO EDITOR & MOTION DESIGNER",
      "hero.bio": "Full-stack video editor and motion designer crafting high-impact brand films, event recaps, SaaS motion graphics, and fast-paced social short-form content. End-to-end post-production across editing, pacing, color grading, motion graphics, and sound design.",
      "hero.toolkitLabel": "TOOLKIT",
      "hero.contactLabel": "CONTACT",
      "stats.videos": "VIDEOS COMPLETED",
      "stats.views": "TOTAL VIEWS",
      "stats.experience": "EXPERIENCE",
      "stats.yearSingular": " YEAR",
      "stats.yearPlural": " YEARS",
      "stats.yearsFinal": "2 YEARS",
      "tabs.all": "All Work",
      "tabs.short": "Short-Form",
      "tabs.motion": "Motion & SaaS",
      "tabs.long": "Long-Form",
      "copy.default": "Copy Filter Link",
      "copy.copied": "Link Copied!",
      "work.heading": "SELECTED WORK",
      "work.flagship": "Flagship Highlight",
      "work.centerpiece": "Centerpiece",
      "work.featured": "Featured",
      "work.landscape": "Landscape Films & Motion",
      "work.long": "Long-Form Productions",
      "work.motion": "Motion & SaaS Design",
      "work.vertical": "Vertical & Short-Form",
      "work.projectsSuffix": "Projects",
      "work.watchFull": "Watch Full Film",
      "badge.flagship": "FLAGSHIP",
      "badge.preview": "PREVIEW",
      "cat.short": "Short-Form",
      "cat.motion": "Motion & SaaS",
      "cat.long": "Long-Form",
      "wall.kicker": "BEYOND SELECTED WORK · 50+ DELIVERED EDITS",
      "wall.heading": "ARCHIVE IN MOTION",
      "wall.sub": "A continuous live reel across commercial shoots, TikTok campaigns, lyric videos, UI animations, and campus productions.",
      "exp.heading": "WORK EXPERIENCE",
      "exp.01.org": "VLU Communication Team",
      "exp.01.year": "2024 – Present",
      "exp.01.role": "Video Editor",
      "exp.01.b1": "Produced and delivered 50+ multi-format videos for official university channels.",
      "exp.01.b2": "Directed flagship Opening Ceremony, Graduation & executive interview edits.",
      "exp.01.b3": "Maintained consistent visual pacing, custom motion graphics & sound design.",
      "exp.02.org": "CELEB Group",
      "exp.02.year": "2026",
      "exp.02.role": "Video Production & Post-Production Intern (CL FILM)",
      "exp.02.b1": "Led lighting, cinematography & full post-production for 10 vertical short films.",
      "exp.02.b2": 'Spearheaded the <em>"Mười"</em> TikTok horror remake series from set to final export.',
      "exp.02.b3": "Crafted dark atmospheric DaVinci Resolve grading & tension-driven horror SFX.",
      "exp.03.org": "Vong Tay Do Event",
      "exp.03.year": "2025",
      "exp.03.role": "Head of Media Team",
      "exp.03.b1": "Managed production schedules, crew allocation & campaign delivery timelines.",
      "exp.03.b2": "Supervised end-to-end editing quality across all Fanpage & TikTok video releases.",
      "footer.title1": "READY TO CUT YOUR NEXT STORY?",
      "footer.title2": "LET'S WORK TOGETHER",
      "footer.location": "Ho Chi Minh City, Vietnam",
      "footer.pipelinePrefix": "Core Pipeline:",
      "footer.copy": "© {year} Nguyen Minh Kha. All rights reserved.",
      "footer.backToTop": "BACK TO TOP",
      "deck.kicker": "POST-PRODUCTION PIPELINE",
      "deck.title": "LET'S WORK TOGETHER",
      "deck.sub": "CUT · COLOR · MOTION · SOUND",
      "modal.client": "Client",
      "modal.runtime": "Runtime",
      "modal.format": "Format",
      "modal.aspectVertical": "9:16 (Vertical)",
      "modal.aspectLandscape": "16:9 (Landscape)",
      "modal.role": "Role & Craft",
      "modal.tools": "Software & Pipeline",
      "modal.overview": "Overview",
      "modal.watchYoutube": "Watch on YouTube ↗",
      "modal.watchVimeo": "Watch on Vimeo ↗",
      "modal.openTiktok": "Open on TikTok ↗",
      "modal.openExternal": "Open Video Link ↗"
    },
    vi: {
      pageTitle: "MINH KHA — Video Editor & Motion Designer",
      "nav.work": "Dự án",
      "nav.experience": "Kinh nghiệm",
      "nav.contact": "Liên hệ",
      "nav.cta": "Kết nối ngay",
      "hero.hello": "CHÀO BẠN, MÌNH LÀ",
      "hero.availability": "Đang mở lịch nhận dự án Freelance & Full-Time",
      "hero.role": "VIDEO EDITOR & MOTION DESIGNER",
      "hero.bio": "Mình là Video Editor & Motion Designer, trực tiếp đứng sau toàn bộ khâu hậu kỳ — từ phim thương hiệu, recap sự kiện, đồ họa SaaS cho tới video ngắn bắt nhịp nhanh. Lo trọn gói từ dựng phim, chỉnh màu, motion graphics đến âm thanh để mỗi khung hình đều trọn vẹn cảm xúc.",
      "hero.toolkitLabel": "PHẦN MỀM",
      "hero.contactLabel": "LIÊN HỆ",
      "stats.videos": "VIDEO ĐÃ THỰC HIỆN",
      "stats.views": "TỔNG LƯỢT XEM",
      "stats.experience": "KINH NGHIỆM",
      "stats.yearSingular": " NĂM",
      "stats.yearPlural": " NĂM",
      "stats.yearsFinal": "2 NĂM",
      "tabs.all": "Tất cả",
      "tabs.short": "Video ngắn",
      "tabs.motion": "Motion & SaaS",
      "tabs.long": "Video dài",
      "copy.default": "Sao chép link mục này",
      "copy.copied": "Đã chép link!",
      "work.heading": "DỰ ÁN TIÊU BIỂU",
      "work.flagship": "Tác phẩm tâm điểm",
      "work.centerpiece": "Tâm điểm",
      "work.featured": "Nổi bật",
      "work.landscape": "Phim Ngang & Motion",
      "work.long": "Sản phẩm Video Dài",
      "work.motion": "Đồ họa Motion & SaaS",
      "work.vertical": "Video Dọc & Short-Form",
      "work.projectsSuffix": "Dự án",
      "work.watchFull": "Xem trọn vẹn",
      "badge.flagship": "TÂM ĐIỂM",
      "badge.preview": "XEM NHANH",
      "cat.short": "Video ngắn",
      "cat.motion": "Motion & SaaS",
      "cat.long": "Video dài",
      "wall.kicker": "KHÔNG CHỈ DỪNG LẠI Ở ĐÓ · HƠN 50 SẢN PHẨM THỰC CHIẾN",
      "wall.heading": "NHỊP DỰNG QUA TỪNG DỰ ÁN",
      "wall.sub": "Một vòng nhìn nhanh qua hàng loạt dự án mình từng thực hiện — từ TVC nhãn hàng, clip TikTok, lyric video, UI animation cho đến các sự kiện lớn tại trường đại học.",
      "exp.heading": "KINH NGHIỆM LÀM VIỆC",
      "exp.01.org": "Ban Truyền thông ĐH Văn Lang",
      "exp.01.year": "2024 – Hiện tại",
      "exp.01.role": "Video Editor",
      "exp.01.b1": "Dựng và bàn giao hơn 50 video đa thể loại cho các kênh truyền thông chính thức của trường.",
      "exp.01.b2": "Đứng hậu kỳ chính cho các phim sự kiện trọng điểm như Lễ Khai giảng, Lễ Tốt nghiệp và phỏng vấn lãnh đạo.",
      "exp.01.b3": "Giữ trọn chất lượng hình ảnh đồng bộ qua nhịp cắt gọn, motion graphics riêng và âm thanh có chiều sâu.",
      "exp.02.org": "CELEB Group",
      "exp.02.year": "2026",
      "exp.02.role": "Thực tập sinh Sản xuất & Hậu kỳ (CL FILM)",
      "exp.02.b1": "Đảm nhận ánh sáng tại set và lo trọn khâu hậu kỳ cho 10 tập phim ngắn dọc phát hành trên TikTok.",
      "exp.02.b2": 'Đồng hành xuyên suốt series phim kinh dị remake <em>"Mười"</em> từ lúc bấm máy đến bản dựng hoàn chỉnh.',
      "exp.02.b3": "Kéo màu tông tối ma mị trên DaVinci Resolve và thiết kế âm thanh tạo không khí rợn người.",
      "exp.03.org": "Sự kiện Vòng Tay Đỏ",
      "exp.03.year": "2025",
      "exp.03.role": "Trưởng ban Media",
      "exp.03.b1": "Điều phối lịch quay dựng, phân chia đầu việc cho team và giữ đúng tiến độ xuyên suốt chiến dịch.",
      "exp.03.b2": "Kiểm duyệt chất lượng từng video trước khi lên sóng trên Fanpage và TikTok.",
      "footer.title1": "BẠN ĐÃ SẴN SÀNG CHO DỰ ÁN TIẾP THEO?",
      "footer.title2": "HÃY HỢP TÁC CÙNG NHAU",
      "footer.location": "TP. Hồ Chí Minh, Việt Nam",
      "footer.pipelinePrefix": "Phần mềm chính:",
      "footer.copy": "© {year} Nguyễn Minh Kha.",
      "footer.backToTop": "LÊN ĐẦU TRANG",
      "deck.kicker": "QUY TRÌNH HẬU KỲ TRỌN GÓI",
      "deck.title": "KỂ CÂU CHUYỆN CỦA BẠN",
      "deck.sub": "DỰNG PHIM · CHỈNH MÀU · MOTION · ÂM THANH",
      "modal.client": "Khách hàng",
      "modal.runtime": "Thời lượng",
      "modal.format": "Khung hình",
      "modal.aspectVertical": "9:16 (Dọc)",
      "modal.aspectLandscape": "16:9 (Ngang)",
      "modal.role": "Vai trò đảm nhận",
      "modal.tools": "Phần mềm sử dụng",
      "modal.overview": "Câu chuyện dự án",
      "modal.watchYoutube": "Xem trên YouTube ↗",
      "modal.watchVimeo": "Xem trên Vimeo ↗",
      "modal.openTiktok": "Xem trên TikTok ↗",
      "modal.openExternal": "Mở link video ↗"
    }
  };

  // Built-in Vietnamese translations for known projects (overridden automatically if data/projects.js defines *_vi fields)
  const PROJECT_VI_FALLBACK = {
    "01": {
      title: "Recap Ngày hội Di sản Văn hóa Việt Nam",
      client: "Trường Đại học Văn Lang",
      role: "Video Editor trọn gói (Dựng phim, Nhịp dựng, Chỉnh màu, Âm thanh)",
      description: "Thước phim recap sự kiện tôn vinh di sản văn hóa Việt Nam tại Đại học Văn Lang — kết hợp những cú chuyển cảnh mượt theo nhạc, bảng màu ấm áp và bầu không khí giàu cảm xúc."
    },
    "02": {
      title: "Recap Tổng kết Đội ngũ Cộng tác viên Sinh viên",
      client: "Trường Đại học Văn Lang",
      role: "Video Editor trọn gói (Dựng phim, Motion Graphics, Chỉnh màu, Âm thanh)",
      description: "Nhìn lại hành trình một năm rực rỡ của đội ngũ Cộng tác viên Tuyển sinh & Truyền thông Đại học Văn Lang, đan xen đồ họa số liệu sinh động cùng những khoảnh khắc đáng nhớ."
    },
    "03": {
      title: "Sinh viên Luật giải mã Phiên tòa giả định",
      client: "Khoa Luật — Trường Đại học Văn Lang",
      role: "Video Editor trọn gói (Dựng phim, Đồ họa chữ, Chỉnh màu, Âm thanh)",
      description: "Phóng sự ghi lại không khí tranh tụng đầy kịch tính tại Phiên tòa giả định của sinh viên Khoa Luật, dựng gãy gọn kèm phụ đề rõ nét và âm thanh phỏng vấn trong trẻo."
    },
    "04": {
      title: "Những Khoảnh Khắc Lắng Đọng — Lễ Tốt Nghiệp",
      client: "Trường Đại học Văn Lang",
      role: "Video Editor trọn gói (Dựng phim, Kể chuyện cảm xúc, Chỉnh màu, Âm thanh)",
      description: "Đoạn phim dọc ghi lại những khoảnh khắc vỡ òa, xúc động nhất của tân cử nhân cùng gia đình trong ngày Lễ Tốt nghiệp tại Đại học Văn Lang — nhẹ nhàng, giàu cảm xúc với nhịp cắt tinh tế và âm nhạc sâu lắng."
    },
    "05": {
      title: "Google Stitch — Phim Motion Concept SaaS",
      client: "Dự án cá nhân (Spec Work cho Google Stitch)",
      role: "Motion Designer & Video Editor (Animation UI, Kinetic Text, Sound Design)",
      description: "Video giới thiệu sản phẩm mang tinh thần công nghệ hiện đại dành cho Google Stitch, tập trung vào chuyển động giao diện mượt mà, nhịp cắt dứt khoát và hiệu ứng âm thanh bắt tai."
    },
    "06": {
      title: "Ra mắt Sản phẩm SaaS — Video Motion Concept",
      client: "Dự án cá nhân (Thương hiệu SaaS Concept)",
      role: "Motion Designer & Video Editor (Motion Graphics, 2.5D/3D, Sound Design)",
      description: "Sản phẩm quảng bá ra mắt thương hiệu SaaS tự xây dựng, làm nổi bật trải nghiệm người dùng bằng đồ họa chuyển động sắc nét, hiệu ứng ánh sáng tinh tế và nhịp dựng dứt khoát."
    },
    "07": {
      title: '"Đảo Hoa Hậu" — Teaser Chính thức (Mai Bảo Vinh)',
      client: "Mai Bảo Vinh (KOL)",
      role: "Video Editor trọn gói (Dựng phim, Nhịp cắt nhanh, Chỉnh màu, SFX)",
      description: "Teaser dọc chính thức cho dự án của Mai Bảo Vinh — kéo sự chú ý ngay trong 3 giây đầu nhờ nhịp dựng dồn dập, chuyển cảnh mượt và âm thanh đẩy cao trào."
    },
    "08": {
      title: "Khóa 32 — Mỗi Sắc Màu, Một Hành Trình Rực Rỡ (Lễ Khai giảng)",
      client: "Trường Đại học Văn Lang",
      role: "Video Editor chính (Dựng phim, Kể chuyện, Motion Graphics, Chỉnh màu, Âm thanh)",
      description: "Phim tâm điểm chiếu trực tiếp trên màn hình lớn Lễ Khai giảng Khóa 32 Đại học Văn Lang. Đan cài câu chuyện của tân sinh viên đa ngành thành một bản hòa ca điện ảnh đầy năng lượng và cảm xúc."
    },
    "09": {
      title: "Recap Lễ Tốt nghiệp (Ca 8)",
      client: "Trường Đại học Văn Lang",
      role: "Video Editor trọn gói (Dựng phim, Kể chuyện cảm xúc, Chỉnh màu, Âm thanh)",
      description: "Lưu giữ trọn vẹn những nụ cười, giọt nước mắt và khoảnh khắc tự hào của tân cử nhân cùng gia đình tại Lễ Tốt nghiệp Ca 8 qua nhịp dựng lắng đọng và âm nhạc giàu cảm xúc."
    },
    "10": {
      title: "Jørgen Vig Knudstorp (Cựu CEO LEGO) — Phóng sự Phỏng vấn",
      client: "Trường Đại học Văn Lang",
      role: "Video Editor trọn gói (Dựng phỏng vấn, B-Roll, Motion Title, Âm thanh)",
      description: "Phóng sự chào đón và trò chuyện cùng ông Jørgen Vig Knudstorp (Cựu CEO Tập đoàn LEGO) tại Đại học Văn Lang, kết hợp nhịp nhàng giữa chia sẻ truyền cảm hứng, B-roll sống động và đồ họa tiêu đề chuẩn quốc tế."
    },
    "11": {
      title: '"Mười" — Phim Ngắn Kinh Dị Dọc (Tập 1)',
      client: "CL FILM (Celeb Group)",
      role: "Thực tập sinh Sản xuất & Hậu kỳ (Ánh sáng tại set, Dựng phim, Chỉnh màu DaVinci Resolve, Âm thanh kinh dị)",
      description: "Tập mở màn của series phim ngắn kinh dị dọc lấy cảm hứng từ truyền thuyết Ma Mười sản xuất cho CL FILM trên TikTok. Tạo bầu không khí rợn người nhờ ánh sáng tương phản, bảng màu tối ma mị kéo trên DaVinci Resolve và thiết kế âm thanh đẩy cao trào nghẹt thở."
    },
    "12": {
      title: '"Mười" — Phim Ngắn Kinh Dị Dọc (Teaser Chính Thức)',
      client: "CL FILM (Celeb Group)",
      role: "Thực tập sinh Sản xuất & Hậu kỳ (Ánh sáng tại set, Dựng nhịp nhanh, Chỉnh màu, SFX kinh dị)",
      description: "Teaser chính thức mở màn cho series phim kinh dị remake 'Mười' của CL FILM trên TikTok. Dựng dồn dập kết hợp nhá hàng từng khung hình ám ảnh, hiệu ứng âm thanh tạo giật mình và màu sắc điện ảnh u tối để kéo tò mò ngay từ giây đầu."
    },
    "13": {
      title: "Open Day — Vlog Góc Nhìn Thứ Nhất (POV) Tốc Độ Cao",
      client: "Trường Đại học Văn Lang",
      role: "Video Editor trọn gói (Dựng phim, Chỉnh màu, Motion Graphics, Thiết kế âm thanh)",
      description: "Vlog góc nhìn thứ nhất (POV) tràn đầy năng lượng tái hiện không khí sôi động ngày hội Open Day tại Đại học Văn Lang. Cuốn hút với những cú cắt nhanh dứt khoát, hiệu ứng âm thanh bắt tai và nhịp dựng gọn gàng đúng gu xem video ngắn của Gen Z."
    },
    "14": {
      title: "TRESemmé × Tun Phạm — Video Quảng cáo Ngắn",
      client: "TRESemmé × Tun Phạm (KOL 3M+ Followers)",
      role: "Video Editor trọn gói (Dựng phim, Nhịp dựng, Chỉnh màu, Motion Graphics, Âm thanh)",
      description: "Video quảng cáo ngắn kết hợp cùng Tun Phạm (hơn 3 triệu người theo dõi) cho nhãn hàng TRESemmé — giữ chân người xem từ giây đầu với màu sắc quảng cáo trong trẻo và nhịp cắt gọn gàng chuẩn TikTok/Shorts."
    },
    "15": {
      title: "Unicorn Gaming — Giới thiệu Khu Thi đấu & Dàn Máy Khủng",
      client: "Unicorn Gaming",
      role: "Video Editor trọn gói (Speed Ramp, Kinetic Typography, Chỉnh màu, Sound Design)",
      description: "Video dọc tốc độ cao phô diễn không gian thi đấu và dàn PC cấu hình khủng tại Unicorn Gaming, nổi bật với cú giật tốc độ (speed ramp), chữ động bắt mắt và từng nhát cắt khớp trọn nhịp bass."
    }
  };

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || (I18N.en && I18N.en[key]) || key;
  }

  function getLocalizedProject(project) {
    if (currentLang !== "vi") {
      return {
        title: project.title,
        client: project.client,
        role: project.role,
        description: project.description
      };
    }
    const fb = PROJECT_VI_FALLBACK[String(project.id)] || {};
    return {
      title: project.title_vi || fb.title || project.title,
      client: project.client_vi || fb.client || project.client,
      role: project.role_vi || fb.role || project.role,
      description: project.description_vi || fb.description || project.description
    };
  }



  // Store encoded preview URLs in memory so IDM never grabs them on initial load
  const PREVIEW_URL_MAP = new Map();

  let activeTab = "all";
  let lastFocusedElement = null;
  let copyTimer = null;
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const el = {
    emberCanvas: document.getElementById("ember-canvas"),
    cursorGlow: document.getElementById("cursor-glow"),
    headerBrand: document.getElementById("header-brand"),
    headerCta: document.getElementById("header-cta"),
    langSwitcher: document.getElementById("lang-switcher"),
    statYears: document.getElementById("stat-years"),
    heroWatermark: document.getElementById("hero-watermark"),
    heroEclipseParallax: document.getElementById("hero-eclipse-parallax"),
    heroEclipse: document.getElementById("hero-eclipse"),
    heroPortraitParallax: document.getElementById("hero-portrait-parallax"),
    heroPortrait: document.getElementById("hero-portrait"),
    heroAvailability: document.getElementById("hero-availability"),
    heroName: document.getElementById("hero-name"),
    heroRole: document.getElementById("hero-role"),
    heroBio: document.getElementById("hero-bio"),
    heroToolkit: document.getElementById("hero-toolkit"),
    heroContacts: document.getElementById("hero-contacts"),
    categoryTabs: document.getElementById("category-tabs"),
    copyLinkBtn: document.getElementById("copy-link-btn"),
    copyLinkLabel: document.getElementById("copy-link-label"),
    portfolioContent: document.getElementById("portfolio-content"),
    expWaveformZone: document.getElementById("exp-waveform-zone"),
    experienceWaveform: document.getElementById("experience-waveform"),
    expLineFill: document.getElementById("exp-line-fill"),
    deckTimecode: document.getElementById("deck-timecode"),
    footerLocation: document.getElementById("footer-location"),
    footerContacts: document.getElementById("footer-contacts"),
    footerToolkit: document.getElementById("footer-toolkit"),
    footerCopy: document.getElementById("footer-copy"),
    backToTop: document.getElementById("back-to-top"),
    modal: document.getElementById("video-modal"),
    modalBackdrop: document.getElementById("modal-backdrop"),
    modalDialog: document.getElementById("modal-dialog"),
    modalClose: document.getElementById("modal-close"),
    modalPlayer: document.getElementById("modal-player"),
    modalFlagship: document.getElementById("modal-flagship"),
    modalCategory: document.getElementById("modal-category"),
    modalPlatform: document.getElementById("modal-platform"),
    modalTitle: document.getElementById("modal-title"),
    modalClient: document.getElementById("modal-client"),
    modalDuration: document.getElementById("modal-duration"),
    modalAspect: document.getElementById("modal-aspect"),
    modalRole: document.getElementById("modal-role"),
    modalTools: document.getElementById("modal-tools"),
    modalDescription: document.getElementById("modal-description"),
    modalExternalLink: document.getElementById("modal-external-link")
  };

  // =========================================================================
  // UTILITIES
  // =========================================================================

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function encodeAssetPath(rawPath) {
    if (!rawPath) return "";
    return String(rawPath)
      .normalize("NFC")
      .split("/")
      .map((segment) => encodeURIComponent(segment))
      .join("/");
  }

  function isValidExternalUrl(url) {
    if (!url) return false;
    const trimmed = String(url).trim();
    if (!trimmed || trimmed === "#") return false;
    if (/\[INSERT_/i.test(trimmed)) return false;
    return true;
  }

  function getIcon(name) {
    const icons = {
      email:
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
      whatsapp:
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
      zalo:
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M8 10h8l-8 4h8"/></svg>',
      behance:
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h6a3 3 0 0 1 0 6H3V6z"/><path d="M3 12h6.5a3.5 3.5 0 0 1 0 7H3v-7z"/><path d="M15 7h5"/><path d="M21 14.5a3.5 3.5 0 1 0-1.1 2.55"/><path d="M14.5 14.5H21"/></svg>',
      facebook:
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
      play:
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><polygon points="7,4 20,12 7,20"/></svg>'
    };
    return icons[name] || "";
  }

  // =========================================================================
  // 2. FLOATING CINEMATIC EMBER PARTICLES
  // =========================================================================

  function initEmberParticles() {
    const canvas = el.emberCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const COUNT = window.innerWidth < 768 ? 16 : 36;
    let w = 0;
    let h = 0;
    const particles = [];

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
    }

    function spawn(randomY) {
      const isHot = Math.random() > 0.62;
      return {
        x: Math.random() * w,
        y: randomY ? Math.random() * h : h + 12,
        r: Math.random() * 1.9 + 0.6,
        vy: -(Math.random() * 0.45 + 0.16),
        vx: (Math.random() - 0.5) * 0.26,
        phase: Math.random() * Math.PI * 2,
        alpha: Math.random() * 0.5 + 0.18,
        color: isHot ? "255, 115, 55" : "229, 20, 32"
      };
    }

    resize();
    for (let i = 0; i < COUNT; i++) particles.push(spawn(true));
    window.addEventListener("resize", resize, { passive: true });

    let rafId = null;
    function tick(now) {
      if (document.hidden) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, w, h);
      const t = now * 0.001;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.vy;
        p.x += p.vx + Math.sin(t * 0.9 + p.phase) * 0.18;

        if (p.y < -15 || p.x < -20 || p.x > w + 20) {
          particles[i] = spawn(false);
          continue;
        }

        const flicker = 0.6 + 0.4 * Math.sin(t * 2.4 + p.phase);
        ctx.fillStyle = `rgba(${p.color}, ${(p.alpha * flicker).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(tick);
      }
    });
  }

  // =========================================================================
  // 3. HERO 2.5D PARALLAX, PC CURSOR SPOTLIGHT & FOOTER TIMECODE
  // =========================================================================

  function initHeroParallax() {
    if (!isFinePointer) return;
    const heroEl = document.getElementById("top");
    if (!heroEl || !el.heroWatermark || !el.heroEclipseParallax || !el.heroPortraitParallax) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = null;

    function tick() {
      curX += (targetX - curX) * 0.085;
      curY += (targetY - curY) * 0.085;

      el.heroWatermark.style.transform = `translate3d(${(curX * -6).toFixed(2)}px, ${(curY * -3).toFixed(2)}px, 0)`;
      el.heroEclipseParallax.style.transform = `translate3d(${(curX * 9).toFixed(2)}px, ${(curY * 5).toFixed(2)}px, 0)`;
      el.heroPortraitParallax.style.transform = `translate3d(${(curX * 15).toFixed(2)}px, ${(curY * 7).toFixed(2)}px, 0)`;

      if (Math.abs(targetX - curX) < 0.002 && Math.abs(targetY - curY) < 0.002) {
        rafId = null;
        return;
      }
      rafId = requestAnimationFrame(tick);
    }

    heroEl.addEventListener(
      "mousemove",
      (e) => {
        const rect = heroEl.getBoundingClientRect();
        targetX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
        targetY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
        if (!rafId) rafId = requestAnimationFrame(tick);
      },
      { passive: true }
    );

    heroEl.addEventListener("mouseleave", () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = requestAnimationFrame(tick);
    });
  }

  function initCursorGlow() {
    const glow = el.cursorGlow;
    if (!glow || !isFinePointer) return;

    const HALF_SIZE = 270;
    const LERP = 0.12;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = null;
    let initialized = false;

    function tick() {
      currentX += (targetX - currentX) * LERP;
      currentY += (targetY - currentY) * LERP;

      if (Math.abs(targetX - currentX) < 0.4 && Math.abs(targetY - currentY) < 0.4) {
        currentX = targetX;
        currentY = targetY;
        glow.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
        rafId = null;
        return;
      }

      glow.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
      rafId = requestAnimationFrame(tick);
    }

    const hideGlow = () => {
      glow.style.opacity = "0";
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    function onMove(e) {
      // Strictly allow real mouse movement only (blocks touch/pen & synthetic mobile mousemove)
      if (e.pointerType !== "mouse") {
        hideGlow();
        return;
      }
      targetX = e.clientX - HALF_SIZE;
      targetY = e.clientY - HALF_SIZE;

      if (!initialized) {
        initialized = true;
        currentX = targetX;
        currentY = targetY;
        glow.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
      }

      glow.style.opacity = "1";
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("touchstart", hideGlow, { passive: true });
    document.addEventListener("mouseleave", hideGlow);
    window.addEventListener("blur", hideGlow);
  }

  function initDeckTimecode() {
    if (!el.deckTimecode) return;
    let frames = 24 * 84 + 18;
    setInterval(() => {
      if (document.hidden) return;
      frames = (frames + 1) % (24 * 3600);
      const ff = String(frames % 24).padStart(2, "0");
      const totalSec = Math.floor(frames / 24);
      const ss = String(totalSec % 60).padStart(2, "0");
      const mm = String(Math.floor(totalSec / 60) % 60).padStart(2, "0");
      el.deckTimecode.textContent = `00:${mm}:${ss}:${ff}`;
    }, 125);
  }

  function bindCardSpotlight(root) {
    if (!isFinePointer) return;
    root.querySelectorAll(".interactive-card").forEach((card) => {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = "1";
      card.addEventListener(
        "mousemove",
        (e) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(0)}px`);
          card.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(0)}px`);
        },
        { passive: true }
      );
    });
  }

  // =========================================================================
  // 4. BUILT-IN SMOOTH STAT COUNT-UP + BI-DIRECTIONAL 60FPS SCROLL PHYSICS
  //    Scroll down -> staggered upward push-in wave (PC & Mobile)
  //    Scroll up   -> smooth reverse push-out downward (infinite loop)
  //    Idle-aware rAF stops completely at 0% CPU once all cards settle.
  // =========================================================================

  let revealItems = [];
  let revealRafId = null;
  let measureQueued = false;

  function isDesktopViewport() {
    return (window.innerWidth || document.documentElement.clientWidth) >= 900;
  }

  function applyRevealVisual(item) {
    const p = item.currentP;
    const node = item.node;

    if (p >= 0.997 && item.targetP >= 0.997) {
      if (!item.settled) {
        item.settled = true;
        item.appliedY = 0;
        node.style.opacity = "";
        node.style.transform = "";
        node.style.willChange = "";
        node.classList.add("is-settled");
      }
      return;
    }

    if (item.settled) {
      item.settled = false;
      node.classList.remove("is-settled");
    }

    const clamped = Math.max(0, Math.min(1, p));
    const easedY = 1 - Math.pow(1 - clamped, 2.2);
    const easedOp = Math.min(1, Math.pow(clamped, 0.85));
    const maxY = isDesktopViewport() ? 78 : 58;
    const ty = (1 - easedY) * maxY;
    const sc = 0.93 + 0.07 * easedY;

    item.appliedY = ty;
    node.style.willChange = "transform, opacity";
    node.style.opacity = easedOp.toFixed(3);
    node.style.transform = `translate3d(0, ${ty.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;
  }

  function computeTargets(snapInitial = false) {
    const vh = window.innerHeight || document.documentElement.clientHeight || 800;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const docH = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
    const maxScroll = Math.max(0, docH - vh);
    const desktop = isDesktopViewport();

    for (let i = 0; i < revealItems.length; i++) {
      const item = revealItems[i];
      const elViewTop = item.docTop - scrollY;

      // Column stagger gives a crisp left-to-right wave on scroll down
      // and a reverse right-to-left push-out wave on scroll up.
      const stagger = desktop
        ? Math.min(item.colIndex * 54, 216)
        : Math.min(item.colIndex * 34, 102);

      const baseStart = vh * (desktop ? 0.97 : 0.96) - stagger * 0.4;
      const baseEnd = vh * (desktop ? 0.56 : 0.58) - stagger * 0.55;

      // Ensure bottom-most elements (Footer / last Experience row) always reach P = 1
      // when scrolled to the bottom, while still retracting cleanly when scrolling up.
      const minPossibleViewTop = item.docTop - maxScroll;
      const effEnd = Math.max(baseEnd, Math.min(vh * 0.9, minPossibleViewTop + 18));
      const travel = Math.max(150, baseStart - baseEnd);
      const effStart = Math.max(baseStart, effEnd + Math.min(travel, vh * 0.32));

      let targetP;
      if (elViewTop <= effEnd) {
        targetP = 1;
      } else if (elViewTop >= effStart) {
        targetP = 0;
      } else {
        targetP = (effStart - elViewTop) / Math.max(1, effStart - effEnd);
      }

      item.targetP = Math.max(0, Math.min(1, targetP));

      if (snapInitial) {
        // Items completely scrolled above the screen snap to 1; items below snap to 0;
        // items currently in view on tab switch start at 0 so they wave smoothly upward.
        if (elViewTop + item.height < -20) {
          item.currentP = 1;
        } else if (item.targetP <= 0.01) {
          item.currentP = 0;
        } else {
          item.currentP = 0;
        }
        applyRevealVisual(item);
      }
    }
  }

  function stepRevealLoop() {
    computeTargets(false);

    let needsMoreFrames = false;
    const LERP = isDesktopViewport() ? 0.14 : 0.17;

    for (let i = 0; i < revealItems.length; i++) {
      const item = revealItems[i];
      const diff = item.targetP - item.currentP;

      if (Math.abs(diff) > 0.0025) {
        item.currentP += diff * LERP;
        needsMoreFrames = true;
      } else {
        item.currentP = item.targetP;
      }

      applyRevealVisual(item);
    }

    if (needsMoreFrames) {
      revealRafId = requestAnimationFrame(stepRevealLoop);
    } else {
      revealRafId = null;
    }
  }

  function wakeRevealLoop() {
    if (!revealItems.length) return;
    if (!revealRafId) {
      revealRafId = requestAnimationFrame(stepRevealLoop);
    }
  }

  function measureRevealItems() {
    if (!revealItems.length) return;
    const scrollY = window.scrollY || window.pageYOffset || 0;

    // 1. Measure untransformed document Y & X for every tracked block
    for (let i = 0; i < revealItems.length; i++) {
      const item = revealItems[i];
      const rect = item.node.getBoundingClientRect();
      item.docTop = rect.top + scrollY - item.appliedY;
      item.height = rect.height;
      item.left = rect.left;
    }

    // 2. Group blocks sharing the same visual row (within 36px vertically) to assign colIndex
    const sorted = revealItems.slice().sort((a, b) => {
      if (Math.abs(a.docTop - b.docTop) > 36) return a.docTop - b.docTop;
      return a.left - b.left;
    });

    let rowTop = null;
    let colIdx = 0;
    for (let i = 0; i < sorted.length; i++) {
      const item = sorted[i];
      if (rowTop === null || Math.abs(item.docTop - rowTop) > 36) {
        rowTop = item.docTop;
        colIdx = 0;
      } else {
        colIdx += 1;
      }
      item.colIndex = colIdx;
    }

    wakeRevealLoop();
  }

  function scheduleMeasure() {
    if (measureQueued) return;
    measureQueued = true;
    requestAnimationFrame(() => {
      measureQueued = false;
      measureRevealItems();
    });
  }

  function collectRevealTargets(animateInViewFromZero = false) {
    const nodes = Array.from(
      document.querySelectorAll(
        ".section-heading, .flagship-card, .project-card, .motion-wall-header, .motion-wall-stage, .exp-row, .footer-grid"
      )
    );

    const prevMap = new WeakMap();
    revealItems.forEach((it) => prevMap.set(it.node, it));

    revealItems = nodes.map((node) => {
      node.classList.add("reveal-block");
      const existing = prevMap.get(node);
      if (existing && !animateInViewFromZero) {
        return existing;
      }
      node.classList.remove("is-settled");
      return {
        node,
        docTop: 0,
        height: 0,
        left: 0,
        colIndex: 0,
        currentP: 0,
        targetP: 0,
        appliedY: 0,
        settled: false
      };
    });

    measureRevealItems();
    computeTargets(animateInViewFromZero || revealItems.every((it) => it.currentP === 0));
    wakeRevealLoop();
  }

  function initScrollRevealEngine() {
    document.documentElement.classList.add("has-reveal");

    window.addEventListener("scroll", wakeRevealLoop, { passive: true });
    window.addEventListener("resize", scheduleMeasure, { passive: true });
    window.addEventListener("load", scheduleMeasure);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleMeasure);
    }

    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(scheduleMeasure).observe(document.body);
    }
  }

  function updateYearsStatForLanguage() {
    if (!el.statYears) return;
    el.statYears.dataset.suffix = t("stats.yearPlural");
    el.statYears.dataset.final = t("stats.yearsFinal");
    if (statsAnimDone) {
      el.statYears.textContent = t("stats.yearsFinal");
    }
  }

  function initStatCountUp() {
    const statEls = document.querySelectorAll(".stat-value[data-target]");
    if (!statEls.length) return;

    updateYearsStatForLanguage();

    const DURATION = 1750;
    const DELAY = 220;

    setTimeout(() => {
      const start = performance.now();
      function step(now) {
        const raw = Math.min(1, (now - start) / DURATION);
        // Smooth easeOutExpo curve
        const eased = raw === 1 ? 1 : 1 - Math.pow(2, -10 * raw);

        statEls.forEach((statEl) => {
          const target = parseFloat(statEl.dataset.target || "0");
          const suffix = statEl.dataset.suffix || "";
          const decimals = parseInt(statEl.dataset.decimals || "0", 10);
          const finalText = statEl.dataset.final || `${target}${suffix}`;

          if (raw >= 1) {
            statEl.textContent = finalText;
          } else {
            const current = target * eased;
            const formatted = decimals > 0 ? current.toFixed(decimals) : Math.round(current);
            const isYears = statEl.id === "stat-years";
            const dynSuffix = isYears
              ? (formatted === 1 ? t("stats.yearSingular") : t("stats.yearPlural"))
              : suffix;
            statEl.textContent = `${formatted}${dynSuffix}`;
          }
        });

        if (raw < 1) {
          requestAnimationFrame(step);
        } else {
          statsAnimDone = true;
        }
      }
      requestAnimationFrame(step);
    }, DELAY);
  }

  function initGSAPMotion() {
    if (typeof window.gsap === "undefined") return;
    const gsap = window.gsap;

    // Hero Entrance Choreography (always plays smoothly on PC & Mobile)
    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
    heroTl
      .from(".hero-status", { opacity: 0, y: -12, duration: 0.55 }, 0)
      .from(el.heroWatermark, { opacity: 0, scale: 1.04, duration: 0.95, ease: "expo.out" }, 0.04)
      .from(el.heroEclipse, { opacity: 0, scale: 0.84, duration: 0.95, ease: "expo.out" }, 0.1)
      .from(el.heroPortrait, { opacity: 0, y: 28, duration: 0.9, ease: "power3.out" }, 0.16)
      .from(
        ".hero-hello, .hero-title, .hero-role, .hero-bio, .hero-meta-group",
        { opacity: 0, y: 20, duration: 0.65, stagger: 0.075 },
        0.18
      )
      .from(".stat-item", { opacity: 0, x: 22, duration: 0.65, stagger: 0.1 }, 0.22);
  }

  function animatePortfolioCards(isTabSwitch) {
    collectRevealTargets(Boolean(isTabSwitch));
  }

  // =========================================================================
  // URL FILTER STATE (?tab=...)
  // =========================================================================

  function getTabFromUrl() {
    try {
      const params = new URLSearchParams(window.location.search);
      const tab = (params.get("tab") || "").toLowerCase().trim();
      return VALID_TABS.includes(tab) ? tab : "all";
    } catch (_) {
      return "all";
    }
  }

  function getLangFromUrl() {
    try {
      const params = new URLSearchParams(window.location.search);
      const lang = (params.get("lang") || "").toLowerCase().trim();
      if (lang === "vn") return "vi";
      return VALID_LANGS.includes(lang) ? lang : "en";
    } catch (_) {
      return "en";
    }
  }

  function buildShareUrl(tabId, langCode = currentLang) {
    const url = new URL(window.location.href);
    url.hash = "";
    if (tabId && tabId !== "all") {
      url.searchParams.set("tab", tabId);
    } else {
      url.searchParams.delete("tab");
    }
    if (langCode === "vi") {
      url.searchParams.set("lang", "vi");
    } else {
      url.searchParams.delete("lang");
    }
    return url.toString();
  }

  function syncUrlState(tabId = activeTab, langCode = currentLang) {
    try {
      window.history.replaceState({ tab: tabId, lang: langCode }, "", buildShareUrl(tabId, langCode));
    } catch (_) {}
  }

  function syncUrlTab(tabId) {
    syncUrlState(tabId, currentLang);
  }

  function copyCurrentFilterLink() {
    const shareUrl = buildShareUrl(activeTab, currentLang);
    const onCopied = () => {
      el.copyLinkBtn.classList.add("is-copied");
      el.copyLinkLabel.textContent = t("copy.copied");
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        el.copyLinkBtn.classList.remove("is-copied");
        el.copyLinkLabel.textContent = t("copy.default");
      }, 2000);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareUrl).then(onCopied).catch(() => {
        fallbackCopyText(shareUrl);
        onCopied();
      });
    } else {
      fallbackCopyText(shareUrl);
      onCopied();
    }
  }

  function fallbackCopyText(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try { document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(textarea);
  }

  // =========================================================================
  // PROFILE & CONTACTS RENDERING
  // =========================================================================

  function renderProfileAndContacts() {
    const { profile, contacts } = DATA;

    if (el.headerBrand) el.headerBrand.textContent = profile.displayName.toUpperCase();
    if (el.heroAvailability) {
      el.heroAvailability.textContent =
        currentLang === "vi" ? (profile.availability_vi || t("hero.availability")) : profile.availability;
    }
    if (el.heroName) el.heroName.textContent = profile.displayName.toUpperCase();
    if (el.heroRole) {
      el.heroRole.textContent =
        currentLang === "vi" ? (profile.title_vi || t("hero.role")) : profile.title.toUpperCase();
    }
    if (el.heroBio) {
      el.heroBio.textContent =
        currentLang === "vi" ? (profile.bio_vi || t("hero.bio")) : profile.bio;
    }
    const fullToolkit = Array.isArray(profile.toolkit) ? [...profile.toolkit] : [];
    if (!fullToolkit.some((tool) => /capcut/i.test(String(tool)))) {
      fullToolkit.push("CapCut");
    }

    if (el.heroToolkit) {
      el.heroToolkit.innerHTML = fullToolkit
        .map(
          (tool, idx) =>
            `${idx > 0 ? '<span class="toolkit-sep" aria-hidden="true">/</span>' : ""}<span class="toolkit-item">${escapeHtml(tool)}</span>`
        )
        .join("");
    }
    if (el.footerLocation) {
      el.footerLocation.textContent =
        currentLang === "vi" ? (profile.location_vi || t("footer.location")) : profile.location;
    }
    if (el.footerToolkit) {
      el.footerToolkit.textContent = `${t("footer.pipelinePrefix")} ${fullToolkit.join(" · ")}`;
    }
    if (el.footerCopy) {
      const year = new Date().getFullYear();
      el.footerCopy.textContent =
        currentLang === "vi"
          ? t("footer.copy").replace("{year}", String(year))
          : `© ${year} ${profile.fullName}. All rights reserved.`;
    }

    const activeContacts = (contacts || []).filter((c) => isValidExternalUrl(c.url));
    const emailContact = activeContacts.find((c) => c.id === "email");
    if (el.headerCta) {
      if (emailContact) {
        el.headerCta.href = emailContact.url;
        el.headerCta.hidden = false;
      } else {
        el.headerCta.hidden = true;
      }
    }

    const renderButtons = (container) => {
      if (!container) return;
      container.innerHTML = activeContacts
        .map((c) => {
          const isMail = c.url.startsWith("mailto:");
          const targetAttrs = isMail ? "" : ' target="_blank" rel="noopener noreferrer"';
          const primaryClass = c.primary ? " contact-pill--primary" : "";
          return `
            <a class="contact-pill${primaryClass}" href="${escapeHtml(c.url)}"${targetAttrs} aria-label="${escapeHtml(c.label + ": " + c.value)}">
              ${getIcon(c.icon)}
              <span>${escapeHtml(c.label)}</span>
            </a>
          `;
        })
        .join("");
    };

    renderButtons(el.heroContacts);
    renderButtons(el.footerContacts);
  }

  // =========================================================================
  // PORTFOLIO GRID RENDERING
  // =========================================================================

  function getCategoryCounts() {
    const counts = { all: DATA.projects.length, short: 0, motion: 0, long: 0 };
    DATA.projects.forEach((p) => {
      if (counts[p.category] !== undefined) counts[p.category] += 1;
    });
    return counts;
  }

  function renderTabs() {
    const counts = getCategoryCounts();
    el.categoryTabs.innerHTML = DATA.tabs
      .map((tab) => {
        const isActive = tab.id === activeTab;
        const count = counts[tab.id] ?? 0;
        return `
          <button
            type="button"
            class="tab-btn${isActive ? " is-active" : ""}"
            role="tab"
            aria-selected="${isActive}"
            data-tab="${escapeHtml(tab.id)}"
          >
            <span>${escapeHtml(t("tabs." + tab.id) || tab.label)}</span>
            <span class="tab-count">${String(count).padStart(2, "0")}</span>
          </button>
        `;
      })
      .join("");
  }

  function createMediaMarkup(project, isFlagship) {
    const isVertical = project.aspect === "9:16";
    const aspectClass = isVertical ? "card-media--9x16" : "card-media--16x9";
    const thumbSrc = encodeAssetPath(project.thumb);
    if (project.preview) {
      PREVIEW_URL_MAP.set(project.id, encodeAssetPath(project.preview));
    }
    const loadingAttr = isFlagship ? "eager" : "lazy";

    return `
      <div class="card-media ${aspectClass}">
        <img
          class="card-thumb"
          src="${thumbSrc}"
          alt="${escapeHtml(project.title)}"
          loading="${loadingAttr}"
          decoding="async"
        >
        <div class="media-vignette" aria-hidden="true"></div>
        <div class="media-top-badges">
          <span class="media-top-left">
            <span class="id-badge">${escapeHtml(project.id)}</span>
            <span class="preview-indicator">
              <span class="preview-dot"></span>
              ${escapeHtml(t("badge.preview"))}
            </span>
          </span>
          <span class="duration-pill">${escapeHtml(project.duration)}</span>
        </div>
        <span class="play-center" aria-hidden="true">${getIcon("play")}</span>
      </div>
    `;
  }

  function createFlagshipMarkup(project) {
    const loc = getLocalizedProject(project);
    const catLabel = t("cat." + project.category) || CATEGORY_LABELS[project.category] || project.category;

    return `
      <article
        class="flagship-card interactive-card"
        tabindex="0"
        role="button"
        aria-label="${escapeHtml(t("work.watchFull") + ": " + loc.title)}"
        data-project-id="${escapeHtml(project.id)}"
      >
        ${createMediaMarkup(project, true)}
        <div class="flagship-content">
          <div class="flagship-top">
            <div class="flagship-kicker">
              <span class="flagship-kicker-accent">${escapeHtml(t("badge.flagship"))}</span>
              <span class="flagship-kicker-sep" aria-hidden="true">/</span>
              <span>${escapeHtml(catLabel)}</span>
              <span class="flagship-kicker-sep" aria-hidden="true">·</span>
              <span>${escapeHtml(project.platform)}</span>
            </div>
            <h3 class="flagship-title">${escapeHtml(loc.title)}</h3>
            <p class="flagship-client">${escapeHtml(loc.client)}</p>
            <p class="flagship-desc">${escapeHtml(loc.description)}</p>
          </div>
          <div class="flagship-footer">
            <p class="flagship-tools-inline">${(project.tools || []).map(escapeHtml).join("  /  ")}</p>
            <span class="watch-cta sheen-btn">
              ${getIcon("play")}
              <span>${escapeHtml(t("work.watchFull"))}</span>
            </span>
          </div>
        </div>
      </article>
    `;
  }

  function createProjectCardMarkup(project) {
    const loc = getLocalizedProject(project);
    const catLabel = t("cat." + project.category) || CATEGORY_LABELS[project.category] || project.category;
    const shortPlatform =
      project.platform === "YouTube Shorts" ? "YT SHORTS" : project.platform.toUpperCase();

    return `
      <article
        class="project-card interactive-card"
        tabindex="0"
        role="button"
        aria-label="${escapeHtml(loc.title)}"
        data-project-id="${escapeHtml(project.id)}"
      >
        ${createMediaMarkup(project, false)}
        <div class="card-body">
          <div class="card-meta-line">
            <span class="card-meta-cat">${escapeHtml(catLabel)}</span>
            <span class="card-meta-dot" aria-hidden="true">·</span>
            <span class="card-meta-platform">${escapeHtml(shortPlatform)}</span>
          </div>
          <h3 class="card-title">${escapeHtml(loc.title)}</h3>
          <p class="card-client">${escapeHtml(loc.client)}</p>
        </div>
      </article>
    `;
  }

  function createSectionMarkup(title, tag, countText, bodyHtml) {
    return `
      <section class="portfolio-section">
        <div class="section-heading">
          <div class="section-title-group">
            <h3 class="section-title">${escapeHtml(title)}</h3>
            ${tag ? `<span class="section-tag">${escapeHtml(tag)}</span>` : ""}
          </div>
          <span class="section-count">${escapeHtml(countText)}</span>
        </div>
        ${bodyHtml}
      </section>
    `;
  }

  function renderPortfolio(isTabSwitch = false) {
    cleanupAllPreviews();

    const projects = DATA.projects;
    const flagship = projects.find((p) => p.featured);
    let html = "";

    const projSuffix = t("work.projectsSuffix");

    if (activeTab === "all") {
      if (flagship) {
        html += createSectionMarkup(
          t("work.flagship"),
          "16:9",
          t("work.centerpiece"),
          createFlagshipMarkup(flagship)
        );
      }

      const landscapeItems = projects.filter(
        (p) => p.aspect === "16:9" && (!flagship || p.id !== flagship.id)
      );
      if (landscapeItems.length) {
        const cardsHtml = landscapeItems.map(createProjectCardMarkup).join("");
        html += createSectionMarkup(
          t("work.landscape"),
          "16:9",
          `${landscapeItems.length} ${projSuffix}`,
          `<div class="bento-landscape" data-count="${landscapeItems.length}">${cardsHtml}</div>`
        );
      }

      const verticalItems = projects.filter((p) => p.aspect === "9:16");
      if (verticalItems.length) {
        const cardsHtml = verticalItems.map(createProjectCardMarkup).join("");
        html += createSectionMarkup(
          t("work.vertical"),
          "9:16",
          `${verticalItems.length} ${projSuffix}`,
          `<div class="grid-vertical" data-count="${verticalItems.length}">${cardsHtml}</div>`
        );
      }
    } else if (activeTab === "long") {
      const longItems = projects.filter((p) => p.category === "long");
      const longFlagship = longItems.find((p) => p.featured);
      const restLong = longItems.filter((p) => !longFlagship || p.id !== longFlagship.id);

      if (longFlagship) {
        html += createSectionMarkup(
          t("work.flagship"),
          "16:9",
          t("work.featured"),
          createFlagshipMarkup(longFlagship)
        );
      }
      if (restLong.length) {
        const cardsHtml = restLong.map(createProjectCardMarkup).join("");
        html += createSectionMarkup(
          t("work.long"),
          "16:9",
          `${restLong.length} ${projSuffix}`,
          `<div class="bento-landscape" data-count="${restLong.length}">${cardsHtml}</div>`
        );
      }
    } else if (activeTab === "motion") {
      const motionItems = projects.filter((p) => p.category === "motion");
      const cardsHtml = motionItems.map(createProjectCardMarkup).join("");
      html += createSectionMarkup(
        t("work.motion"),
        "16:9",
        `${motionItems.length} ${projSuffix}`,
        `<div class="bento-landscape" data-count="${motionItems.length}">${cardsHtml}</div>`
      );
    } else if (activeTab === "short") {
      const shortItems = projects.filter((p) => p.category === "short");
      const cardsHtml = shortItems.map(createProjectCardMarkup).join("");
      html += createSectionMarkup(
        t("work.vertical"),
        "9:16",
        `${shortItems.length} ${projSuffix}`,
        `<div class="grid-vertical" data-count="${shortItems.length}">${cardsHtml}</div>`
      );
    }

    el.portfolioContent.innerHTML = html;
    bindCardInteractions();
    bindCardSpotlight(el.portfolioContent);
    animatePortfolioCards(isTabSwitch);
  }

  // =========================================================================
  // ON-DEMAND CANVAS HOVER PREVIEW (OFF-DOM VIDEO DECODER -> 2D CANVAS)
  // Zero <video> elements ever enter the visible DOM, completely preventing
  // Chromium/Brave Windows DirectComposition black-box GPU overlay glitches.
  // =========================================================================

  const ACTIVE_PREVIEWS = new WeakMap();

  function drawCoverFrame(ctx, video, cw, ch) {
    const vw = video.videoWidth;
    const vh = video.videoHeight;
    if (!vw || !vh) return false;

    const videoRatio = vw / vh;
    const canvasRatio = cw / ch;
    let sx = 0;
    let sy = 0;
    let sw = vw;
    let sh = vh;

    if (videoRatio > canvasRatio) {
      sw = vh * canvasRatio;
      sx = (vw - sw) * 0.5;
    } else if (videoRatio < canvasRatio) {
      sh = vw / canvasRatio;
      sy = (vh - sh) * 0.5;
    }

    ctx.drawImage(video, sx, sy, sw, sh, 0, 0, cw, ch);
    return true;
  }

  function mountPreviewVideo(card) {
    const projectId = card.dataset.projectId;
    const previewSrc = PREVIEW_URL_MAP.get(projectId);
    const media = card.querySelector(".card-media");
    if (!media || !previewSrc || ACTIVE_PREVIEWS.has(card)) return;

    const isVertical = media.classList.contains("card-media--9x16");
    const cw = isVertical ? 360 : 640;
    const ch = isVertical ? 640 : 360;

    // Visible 2D canvas inside .card-media (never triggers hardware video overlay bug)
    const canvas = document.createElement("canvas");
    canvas.className = "card-preview";
    canvas.width = cw;
    canvas.height = ch;
    canvas.setAttribute("aria-hidden", "true");

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    // Detached off-DOM video decoder
    const video = document.createElement("video");
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "auto";
    video.src = previewSrc;

    const thumb = media.querySelector(".card-thumb");
    if (thumb && thumb.nextSibling) {
      media.insertBefore(canvas, thumb.nextSibling);
    } else {
      media.appendChild(canvas);
    }

    const state = {
      video,
      canvas,
      destroyed: false,
      rafId: null,
      vfcId: null,
      shown: false
    };
    ACTIVE_PREVIEWS.set(card, state);

    const hasRVFC = typeof video.requestVideoFrameCallback === "function";

    function scheduleNextFrame() {
      if (state.destroyed) return;
      if (hasRVFC) {
        state.vfcId = video.requestVideoFrameCallback(renderFrame);
      } else {
        state.rafId = requestAnimationFrame(renderFrame);
      }
    }

    function renderFrame() {
      if (state.destroyed) return;
      if (video.readyState >= 2) {
        const drew = drawCoverFrame(ctx, video, cw, ch);
        if (drew && !state.shown) {
          state.shown = true;
          card.classList.add("is-playing");
        }
      }
      scheduleNextFrame();
    }

    video.addEventListener(
      "loadeddata",
      () => {
        if (state.destroyed) return;
        const drew = drawCoverFrame(ctx, video, cw, ch);
        if (drew && !state.shown) {
          state.shown = true;
          card.classList.add("is-playing");
        }
      },
      { once: true }
    );

    const playPromise = video.play();
    scheduleNextFrame();

    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => unmountPreviewVideo(card));
    }
  }

  function unmountPreviewVideo(card) {
    card.classList.remove("is-playing");
    const state = ACTIVE_PREVIEWS.get(card);
    if (!state) return;

    state.destroyed = true;
    ACTIVE_PREVIEWS.delete(card);

    if (state.rafId !== null) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    if (state.vfcId !== null && typeof state.video.cancelVideoFrameCallback === "function") {
      try {
        state.video.cancelVideoFrameCallback(state.vfcId);
      } catch (_) {}
      state.vfcId = null;
    }

    try {
      state.video.pause();
      state.video.removeAttribute("src");
      state.video.load();
    } catch (_) {}

    if (state.canvas && state.canvas.parentNode) {
      state.canvas.remove();
    }
  }

  function cleanupAllPreviews() {
    document.querySelectorAll(".project-card, .flagship-card").forEach(unmountPreviewVideo);
  }

  function bindCardInteractions() {
    const cards = el.portfolioContent.querySelectorAll("[data-project-id]");
    cards.forEach((card) => {
      const projectId = card.dataset.projectId;
      card.addEventListener("click", () => openModal(projectId));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(projectId);
        }
      });

      if (isFinePointer) {
        card.addEventListener("mouseenter", () => mountPreviewVideo(card));
        card.addEventListener("mouseleave", () => unmountPreviewVideo(card));
      }
    });
  }


  // =========================================================================
  // ARCHIVE MOTION WALL — 3D DYNAMIC MIXED-RATIO BENTO COLLAGE
  // Reuses existing assets/wall/row1.mp4 (16:9), row2.mp4 (9:16), row3.mp4 (16:9)
  // as live video texture atlases, composited into an interlocking staggered
  // Bento mosaic with smooth 3D perspective mouse tilt (60fps, zero DOM <video>).
  // =========================================================================

  function initMotionWall() {
    const section = document.getElementById("archive-wall");
    const stage = document.getElementById("motion-wall-stage");
    const viewport3d = document.getElementById("wall-3d-viewport");
    const canvas = document.getElementById("wall-collage-canvas");
    if (!section || !stage || !viewport3d || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    // 3 video texture atlases:
    // Atlas 0 = row1 (6 landscape 310x176, stride 320)
    // Atlas 1 = row2 (16 portrait 110x176, stride 120)
    // Atlas 2 = row3 (6 landscape 310x176, stride 320)
    const atlases = [1, 2, 3].map((rowNum) => {
      const a = {
        rowNum,
        video: document.createElement("video"),
        videoReady: false,
        videoFailed: false,
        posterImg: null,
        posterReady: false
      };

      const poster = new Image();
      poster.decoding = "async";
      poster.onload = () => {
        a.posterImg = poster;
        a.posterReady = true;
      };
      poster.src = encodeAssetPath(`assets/wall/row${rowNum}.jpg`);

      const v = a.video;
      v.muted = true;
      v.defaultMuted = true;
      v.loop = true;
      v.playsInline = true;
      v.preload = "metadata";
      v.setAttribute("muted", "");
      v.setAttribute("loop", "");
      v.setAttribute("playsinline", "");
      v.addEventListener("loadeddata", () => {
        if (v.videoWidth > 0 && v.videoHeight > 0) a.videoReady = true;
      });
      v.addEventListener("error", () => {
        a.videoFailed = true;
      });
      return a;
    });

    // Interlocking staggered Bento mosaic blueprint (virtual height = 420px)
    // Mixes 16:9 landscape (310x174) and 9:16 portrait (204x362) cleanly with
    // organic vertical stagger so it feels dynamic & editorial without cutting heads.
    const VIRTUAL_H = 420;
    const GAP = 14;
    const L_W = 308;
    const L_H = 173;
    const P_W = 204;
    const P_H = 360;

    // Repeating horizontal pattern (~2240px wide, 15 mixed tiles per cycle)
    const TILES = [];
    let cx = 0;

    // Col 1: Two stacked landscapes (slight top offset)
    TILES.push({ type: "L", atlas: 0, idx: 0, x: cx, y: 18, w: L_W, h: L_H });
    TILES.push({ type: "L", atlas: 2, idx: 0, x: cx, y: 18 + L_H + GAP, w: L_W, h: L_H });
    cx += L_W + GAP;

    // Col 2: Full-height Portrait (staggered down slightly)
    TILES.push({ type: "P", atlas: 1, idx: 0, x: cx, y: 36, w: P_W, h: P_H });
    cx += P_W + GAP;

    // Col 3: Two stacked landscapes (staggered up)
    TILES.push({ type: "L", atlas: 0, idx: 1, x: cx, y: 8, w: L_W, h: L_H });
    TILES.push({ type: "L", atlas: 2, idx: 1, x: cx, y: 8 + L_H + GAP, w: L_W, h: L_H });
    cx += L_W + GAP;

    // Col 4: Two stacked landscapes (staggered down)
    TILES.push({ type: "L", atlas: 0, idx: 2, x: cx, y: 38, w: L_W, h: L_H });
    TILES.push({ type: "L", atlas: 2, idx: 2, x: cx, y: 38 + L_H + GAP, w: L_W, h: L_H });
    cx += L_W + GAP;

    // Col 5: Portrait (staggered up)
    TILES.push({ type: "P", atlas: 1, idx: 1, x: cx, y: 14, w: P_W, h: P_H });
    cx += P_W + GAP;

    // Col 6: Portrait (staggered down — dynamic duo, distinct slot from Col 5)
    TILES.push({ type: "P", atlas: 1, idx: 6, x: cx, y: 42, w: P_W, h: P_H });
    cx += P_W + GAP;

    // Col 7: Two stacked landscapes (centered)
    TILES.push({ type: "L", atlas: 0, idx: 3, x: cx, y: 24, w: L_W, h: L_H });
    TILES.push({ type: "L", atlas: 2, idx: 3, x: cx, y: 24 + L_H + GAP, w: L_W, h: L_H });
    cx += L_W + GAP;

    // Col 8: Portrait (staggered up)
    TILES.push({ type: "P", atlas: 1, idx: 3, x: cx, y: 16, w: P_W, h: P_H });
    cx += P_W + GAP;

    // Col 9: Two stacked landscapes (staggered down)
    TILES.push({ type: "L", atlas: 0, idx: 4, x: cx, y: 34, w: L_W, h: L_H });
    TILES.push({ type: "L", atlas: 2, idx: 4, x: cx, y: 34 + L_H + GAP, w: L_W, h: L_H });
    cx += L_W + GAP;

    // Col 10: Portrait (staggered mid)
    TILES.push({ type: "P", atlas: 1, idx: 4, x: cx, y: 26, w: P_W, h: P_H });
    cx += P_W + GAP;

    // Col 11: Final landscape pair
    TILES.push({ type: "L", atlas: 0, idx: 5, x: cx, y: 12, w: L_W, h: L_H });
    TILES.push({ type: "L", atlas: 2, idx: 5, x: cx, y: 12 + L_H + GAP, w: L_W, h: L_H });
    cx += L_W + GAP;

    const CYCLE_W = cx;

    let canvasW = 0;
    let canvasH = 0;
    let scale = 1;
    let scrollOffset = 0;
    let speedFactor = 1.0;
    let targetSpeedFactor = 1.0;
    let isVisible = false;
    let videosAttached = false;
    let rafId = null;
    let lastTime = 0;

    // Smooth 3D tilt state
    let targetRotX = 4.5;
    let targetRotY = -1.5;
    let curRotX = 4.5;
    let curRotY = -1.5;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(1.75, window.devicePixelRatio || 1);
      const w = Math.max(320, Math.floor(rect.width));
      const h = Math.max(260, Math.floor(rect.height));
      const pw = Math.floor(w * dpr);
      const ph = Math.floor(h * dpr);
      if (canvasW !== w || canvasH !== h || canvas.width !== pw) {
        canvasW = w;
        canvasH = h;
        canvas.width = pw;
        canvas.height = ph;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        scale = h / VIRTUAL_H;
      }
    }

    function attachAndPlayVideos() {
      atlases.forEach((a) => {
        if (!a.video || a.videoFailed) return;
        if (!videosAttached) {
          a.video.src = encodeAssetPath(`assets/wall/row${a.rowNum}.mp4`);
        }
        const p = a.video.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {});
        }
      });
      videosAttached = true;
    }

    function pauseVideos() {
      atlases.forEach((a) => {
        if (a.video) {
          try {
            a.video.pause();
          } catch (_) {}
        }
      });
    }

    // Smart visual deduplicator for portrait atlas (row2) so no two vertical tiles show the same clip
    const portraitTiles = TILES.filter((tile) => tile.type === "P");
    let portraitDedupeStage = 0; // 0 = not checked, 1 = checked first half, 2 = checked second half
    const probeCanvas = document.createElement("canvas");
    probeCanvas.width = 16;
    probeCanvas.height = 24;
    const probeCtx = probeCanvas.getContext("2d", { willReadFrequently: true });

    function dedupePortraitTiles(src) {
      if (!src || !probeCtx || portraitTiles.length < 2) return;
      try {
        const isHD = src.h > 260;
        const slotCount = isHD ? 8 : 16;
        const fingerprints = [];

        for (let s = 0; s < slotCount; s++) {
          const sxRatio = isHD ? (s * 280 + 2) / 2240 : (s * 120 + 1) / 1920;
          const swRatio = isHD ? 266 / 2240 : 108 / 1920;
          probeCtx.clearRect(0, 0, 16, 24);
          probeCtx.drawImage(src.el, sxRatio * src.w, 0, swRatio * src.w, src.h, 0, 0, 16, 24);
          const data = probeCtx.getImageData(0, 0, 16, 24).data;

          // Build compact RGB grid + 24-bin color signature to catch exact & slightly time-shifted duplicates
          const hist = new Float32Array(24);
          const nPx = 16 * 24;
          for (let k = 0; k < data.length; k += 4) {
            hist[(data[k] >> 5)] += 1;
            hist[8 + (data[k + 1] >> 5)] += 1;
            hist[16 + (data[k + 2] >> 5)] += 1;
          }
          for (let b = 0; b < 24; b++) hist[b] /= nPx;
          fingerprints.push({ data, hist });
        }

        function slotDistance(a, b) {
          const fa = fingerprints[a];
          const fb = fingerprints[b];
          if (!fa || !fb) return 999;
          let rgbSum = 0;
          for (let k = 0; k < fa.data.length; k += 4) {
            rgbSum +=
              Math.abs(fa.data[k] - fb.data[k]) +
              Math.abs(fa.data[k + 1] - fb.data[k + 1]) +
              Math.abs(fa.data[k + 2] - fb.data[k + 2]);
          }
          const rgbDiff = rgbSum / (16 * 24 * 3); // 0..255
          let histDiff = 0;
          for (let b = 0; b < 24; b++) histDiff += Math.abs(fa.hist[b] - fb.hist[b]);
          histDiff /= 3; // 0..2
          return { rgbDiff, histDiff, score: rgbDiff + histDiff * 60 };
        }

        function isDuplicateSlot(a, b) {
          const d = slotDistance(a, b);
          return d.rgbDiff < 24 || d.histDiff < 0.22;
        }

        for (let i = 0; i < portraitTiles.length; i++) {
          for (let j = i + 1; j < portraitTiles.length; j++) {
            const idxA = portraitTiles[i].idx;
            const idxB = portraitTiles[j].idx;
            if (idxA === idxB || isDuplicateSlot(idxA, idxB)) {
              const used = new Set(portraitTiles.map((pt) => pt.idx));
              let bestSlot = idxB;
              let bestMinScore = -1;

              for (let cand = 0; cand < slotCount; cand++) {
                if (used.has(cand)) continue;
                let minScore = Infinity;
                for (let m = 0; m < portraitTiles.length; m++) {
                  if (m === j) continue;
                  const s = slotDistance(cand, portraitTiles[m].idx).score;
                  if (s < minScore) minScore = s;
                }
                if (minScore > bestMinScore) {
                  bestMinScore = minScore;
                  bestSlot = cand;
                }
              }

              if (bestSlot !== idxB) {
                portraitTiles[j].idx = bestSlot;
              }
            }
          }
        }
      } catch (_) {
        // Ignore SecurityError when previewing directly via file:/// protocol
      }
    }

    function getAtlasSource(atlasIdx) {
      const a = atlases[atlasIdx];
      if (!a) return null;
      if (a.videoReady && a.video.readyState >= 2) {
        const src = { el: a.video, w: a.video.videoWidth, h: a.video.videoHeight };
        if (atlasIdx === 1) {
          if (portraitDedupeStage === 0) {
            portraitDedupeStage = 1;
            dedupePortraitTiles(src);
          } else if (portraitDedupeStage === 1 && a.video.currentTime >= 3.2) {
            portraitDedupeStage = 2;
            dedupePortraitTiles(src);
          }
        }
        return src;
      }
      if (a.posterReady && a.posterImg) {
        return { el: a.posterImg, w: a.posterImg.naturalWidth, h: a.posterImg.naturalHeight };
      }
      return null;
    }

    function drawRoundedRectPath(x, y, w, h, r) {
      const rad = Math.min(r, w * 0.5, h * 0.5);
      ctx.beginPath();
      ctx.moveTo(x + rad, y);
      ctx.lineTo(x + w - rad, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
      ctx.lineTo(x + w, y + h - rad);
      ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
      ctx.lineTo(x + rad, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
      ctx.lineTo(x, y + rad);
      ctx.quadraticCurveTo(x, y, x + rad, y);
      ctx.closePath();
    }

    function drawFrame(dt) {
      if (!canvasW || !canvasH) return;

      // Smooth 3D tilt interpolation
      curRotX += (targetRotX - curRotX) * 0.065;
      curRotY += (targetRotY - curRotY) * 0.065;
      viewport3d.style.transform = `perspective(1200px) rotateX(${curRotX.toFixed(2)}deg) rotateY(${curRotY.toFixed(2)}deg)`;

      // Advance horizontal scroll
      const BASE_SPEED = 44; // virtual px/sec
      speedFactor += (targetSpeedFactor - speedFactor) * 0.08;
      scrollOffset = (scrollOffset + BASE_SPEED * speedFactor * dt) % CYCLE_W;

      ctx.clearRect(0, 0, canvasW, canvasH);

      const scaledCycleW = CYCLE_W * scale;
      const startX = -scrollOffset * scale;
      const radius = Math.max(4, 7 * scale);

      for (let cycleStart = startX; cycleStart < canvasW + 40; cycleStart += scaledCycleW) {
        for (let i = 0; i < TILES.length; i++) {
          const tile = TILES[i];
          const dx = cycleStart + tile.x * scale;
          const dw = tile.w * scale;

          // Frustum cull offscreen tiles
          if (dx + dw < -10 || dx > canvasW + 10) continue;

          const dy = tile.y * scale;
          const dh = tile.h * scale;
          const src = getAtlasSource(tile.atlas);

          ctx.save();
          drawRoundedRectPath(dx, dy, dw, dh, radius);
          ctx.clip();

          if (src) {
            // Auto-detect HD atlas (2880x270 landscape / 2240x480 portrait) vs legacy 1920x176
            const isPortrait = tile.type === "P";
            let sxRatio, swRatio;
            if (isPortrait) {
              if (src.h > 260) {
                // Sharp HD portrait atlas: 8 tiles of 270x480 (stride 280, total 2240x480)
                sxRatio = (tile.idx * 280 + 2) / 2240;
                swRatio = 266 / 2240;
              } else {
                // Legacy 1920x176 portrait atlas
                sxRatio = (tile.idx * 120 + 1) / 1920;
                swRatio = 108 / 1920;
              }
            } else {
              if (src.w > 2200) {
                // Sharp HD landscape atlas: 6 tiles of 470x270 (stride 480, total 2880x270)
                sxRatio = (tile.idx * 480 + 2) / 2880;
                swRatio = 466 / 2880;
              } else {
                // Legacy 1920x176 landscape atlas
                sxRatio = (tile.idx * 320 + 1) / 1920;
                swRatio = 308 / 1920;
              }
            }
            const sx = sxRatio * src.w;
            const sw = swRatio * src.w;
            ctx.drawImage(src.el, sx, 0, sw, src.h, dx, dy, dw, dh);
          } else {
            ctx.fillStyle = "#111116";
            ctx.fillRect(dx, dy, dw, dh);
          }
          ctx.restore();

          // Subtle crisp glass bevel rim for 3D depth
          drawRoundedRectPath(dx + 0.5, dy + 0.5, dw - 1, dh - 1, radius);
          ctx.strokeStyle = "rgba(255, 255, 255, 0.09)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    function loop(now) {
      if (!isVisible || document.hidden) {
        rafId = null;
        return;
      }
      const dt = lastTime ? Math.min(0.05, (now - lastTime) * 0.001) : 0.016;
      lastTime = now;
      drawFrame(dt);
      rafId = requestAnimationFrame(loop);
    }

    if (isFinePointer) {
      stage.addEventListener("mouseenter", () => {
        targetSpeedFactor = 0.28;
      });
      stage.addEventListener("mousemove", (e) => {
        const rect = stage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
        const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
        targetRotY = nx * 8;
        targetRotX = 3.5 - ny * 7;
      }, { passive: true });
      stage.addEventListener("mouseleave", () => {
        targetSpeedFactor = 1.0;
        targetRotX = 4.5;
        targetRotY = -1.5;
      });
    }

    resize();
    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(resize).observe(stage);
    } else {
      window.addEventListener("resize", resize, { passive: true });
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        (entries) => {
          isVisible = entries[0].isIntersecting;
          if (isVisible) {
            attachAndPlayVideos();
            lastTime = 0;
            if (!rafId) rafId = requestAnimationFrame(loop);
          } else {
            pauseVideos();
            if (rafId) {
              cancelAnimationFrame(rafId);
              rafId = null;
            }
          }
        },
        { rootMargin: "220px 0px", threshold: 0.01 }
      ).observe(section);
    } else {
      isVisible = true;
      attachAndPlayVideos();
      rafId = requestAnimationFrame(loop);
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        pauseVideos();
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else if (isVisible) {
        attachAndPlayVideos();
        lastTime = 0;
        if (!rafId) rafId = requestAnimationFrame(loop);
      }
    });
  }

  // =========================================================================
  // LIVE DANCING AUDIO WAVEFORM (ALWAYS ALIVE WHEN IN VIEW + HOVER RIPPLE)
  // =========================================================================

  function initWaveform() {
    const canvas = el.experienceWaveform;
    if (!canvas || !canvas.getContext) return;

    const ctx = canvas.getContext("2d");
    const BAR_COUNT = 68;
    let width = 0;
    let height = 0;
    let barGrad = null;
    let phase = 0.8;
    let hoverNormX = -1;
    let hoverStrength = 0;
    let targetStrength = 0;
    let rafId = null;
    let isVisible = true;

    function resizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(260, Math.floor(rect.width));
      height = Math.max(170, Math.floor(rect.height));
      canvas.width = width;
      canvas.height = height;

      barGrad = ctx.createLinearGradient(0, 0, 0, height);
      barGrad.addColorStop(0.0, "#8C000A");
      barGrad.addColorStop(0.24, "#E50914");
      barGrad.addColorStop(0.5, "#FF8A3D");
      barGrad.addColorStop(0.76, "#E50914");
      barGrad.addColorStop(1.0, "#8C000A");
    }

    function drawFrame(t) {
      ctx.clearRect(0, 0, width, height);

      const step = width / BAR_COUNT;
      const barWidth = Math.max(2, Math.floor(step * 0.44));
      const midY = height * 0.5;

      // Glowing horizon line
      ctx.fillStyle = "rgba(255, 78, 32, 0.34)";
      ctx.fillRect(0, Math.round(midY), width, 1);

      ctx.fillStyle = barGrad;
      for (let i = 0; i < BAR_COUNT; i++) {
        const norm = i / (BAR_COUNT - 1);
        const env = Math.sin(norm * Math.PI);
        const envCurve = Math.pow(env, 1.35);

        const w1 = Math.sin(norm * 15 + t * 2.8);
        const w2 = Math.cos(norm * 27 - t * 2.1);
        const w3 = Math.sin(norm * 8 + t * 1.45);
        const beat = 0.82 + 0.18 * Math.sin(t * 3.4);
        let amp = Math.abs(w1 * 0.46 + w2 * 0.34 + w3 * 0.24) * beat;

        if (hoverStrength > 0.01 && hoverNormX >= 0) {
          const dist = Math.abs(norm - hoverNormX);
          const surge = Math.exp(-dist * dist * 38) * hoverStrength;
          amp += surge * 0.72;
        }

        const barH = Math.min(height * 0.94, Math.max(5, amp * (height * 0.88) * envCurve + 6 * env));
        const x = Math.round(i * step + (step - barWidth) * 0.5);
        const y = Math.round(midY - barH * 0.5);

        ctx.globalAlpha = 0.24 + 0.76 * env;
        ctx.fillRect(x, y, barWidth, Math.round(barH));
      }
      ctx.globalAlpha = 1;
    }

    function loop() {
      if (!isVisible || document.hidden) {
        rafId = null;
        return;
      }
      hoverStrength += (targetStrength - hoverStrength) * 0.12;
      phase += 0.03 + hoverStrength * 0.014;
      drawFrame(phase);
      rafId = requestAnimationFrame(loop);
    }

    if (isFinePointer) {
      canvas.addEventListener(
        "mousemove",
        (e) => {
          const rect = canvas.getBoundingClientRect();
          hoverNormX = (e.clientX - rect.left) / Math.max(1, rect.width);
          targetStrength = 1;
        },
        { passive: true }
      );
      canvas.addEventListener("mouseleave", () => {
        targetStrength = 0;
      });
    }

    resizeCanvas();
    drawFrame(phase);

    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(() => {
        resizeCanvas();
        if (!isVisible) drawFrame(phase);
      }).observe(canvas);
    } else {
      window.addEventListener("resize", () => {
        resizeCanvas();
        if (!isVisible) drawFrame(phase);
      });
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        (entries) => {
          isVisible = entries[0].isIntersecting;
          if (isVisible && !rafId) {
            rafId = requestAnimationFrame(loop);
          } else if (!isVisible && rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
          }
        },
        { threshold: 0.02 }
      ).observe(canvas);
    }

    rafId = requestAnimationFrame(loop);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && isVisible && !rafId) {
        rafId = requestAnimationFrame(loop);
      }
    });
  }

  // =========================================================================
  // VIDEO LIGHTBOX MODAL (YouTube No-Cookie, Vimeo, TikTok)
  // =========================================================================

  function parseVideoEmbed(url, aspect) {
    const cleanUrl = String(url || "").trim();

    const ytMatch = cleanUrl.match(
      /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i
    );
    if (ytMatch && ytMatch[1]) {
      const isShorts = /\/shorts\//i.test(cleanUrl) || aspect === "9:16";
      return {
        provider: "youtube",
        embedUrl: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?autoplay=1&rel=0`,
        isVertical: isShorts,
        externalLabel: t("modal.watchYoutube")
      };
    }

    const vimeoMatch = cleanUrl.match(/vimeo\.com\/(?:video\/|channels\/[^/]+\/)?(\d+)/i);
    if (vimeoMatch && vimeoMatch[1]) {
      return {
        provider: "vimeo",
        embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1&title=0&byline=0&portrait=0`,
        isVertical: aspect === "9:16",
        externalLabel: t("modal.watchVimeo")
      };
    }

    const tiktokMatch = cleanUrl.match(/tiktok\.com\/.*\/video\/(\d+)/i);
    if (tiktokMatch && tiktokMatch[1]) {
      return {
        provider: "tiktok",
        embedUrl: `https://www.tiktok.com/embed/v2/${tiktokMatch[1]}`,
        isVertical: true,
        externalLabel: t("modal.openTiktok")
      };
    }

    return {
      provider: "external",
      embedUrl: "",
      isVertical: aspect === "9:16",
      externalLabel: t("modal.openExternal")
    };
  }

  function openModal(projectId) {
    const project = DATA.projects.find((p) => p.id === projectId);
    if (!project) return;

    cleanupAllPreviews();
    lastFocusedElement = document.activeElement;

    const embed = parseVideoEmbed(project.videoUrl, project.aspect);
    el.modalDialog.classList.toggle("modal-dialog--vertical", embed.isVertical);

    el.modalPlayer.innerHTML = "";
    if (embed.embedUrl) {
      const iframe = document.createElement("iframe");
      iframe.src = embed.embedUrl;
      iframe.title = `${project.title} — Video Player`;
      iframe.allow = "autoplay; fullscreen; picture-in-picture; encrypted-media";
      iframe.allowFullscreen = true;
      iframe.setAttribute("allowfullscreen", "");
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      if (embed.provider === "tiktok") iframe.setAttribute("scrolling", "no");
      el.modalPlayer.appendChild(iframe);
    }

    openModalProjectId = project.id;
    const loc = getLocalizedProject(project);
    el.modalFlagship.hidden = !project.featured;
    el.modalCategory.textContent = t("cat." + project.category) || CATEGORY_LABELS[project.category] || project.category;
    el.modalPlatform.textContent = project.platform;
    el.modalTitle.textContent = loc.title;
    el.modalClient.textContent = loc.client;
    el.modalDuration.textContent = project.duration;
    el.modalAspect.textContent = project.aspect === "9:16" ? t("modal.aspectVertical") : t("modal.aspectLandscape");
    el.modalRole.textContent = loc.role;
    el.modalDescription.textContent = loc.description;

    el.modalTools.innerHTML = (project.tools || [])
      .map((tool) => `<span class="tool-pill">${escapeHtml(tool)}</span>`)
      .join("");

    if (isValidExternalUrl(project.videoUrl)) {
      el.modalExternalLink.href = project.videoUrl;
      el.modalExternalLink.textContent = embed.externalLabel;
      el.modalExternalLink.classList.toggle("btn-external--tiktok", embed.provider === "tiktok");
      el.modalExternalLink.hidden = false;
    } else {
      el.modalExternalLink.hidden = true;
    }

    el.modal.hidden = false;
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => {
      el.modal.classList.add("is-open");
      el.modalClose.focus();
    });
  }

  function closeModal() {
    if (el.modal.hidden) return;
    el.modal.classList.remove("is-open");
    el.modal.hidden = true;
    document.body.classList.remove("modal-open");

    const iframe = el.modalPlayer.querySelector("iframe");
    if (iframe) iframe.src = "about:blank";
    el.modalPlayer.innerHTML = "";

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
    openModalProjectId = null;
    lastFocusedElement = null;
  }

  // =========================================================================
  // LANGUAGE SWITCHER (EN DEFAULT / VN ON CLICK)
  // =========================================================================

  function applyStaticTranslations() {
    document.documentElement.lang = currentLang === "vi" ? "vi" : "en";
    document.title = t("pageTitle");

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (key) node.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-html]").forEach((node) => {
      const key = node.getAttribute("data-i18n-html");
      if (key) node.innerHTML = t(key);
    });

    if (el.copyLinkLabel && !el.copyLinkBtn.classList.contains("is-copied")) {
      el.copyLinkLabel.textContent = t("copy.default");
    }

    if (el.langSwitcher) {
      el.langSwitcher.dataset.langActive = currentLang;
      el.langSwitcher.querySelectorAll("[data-lang]").forEach((btn) => {
        const isActive = btn.dataset.lang === currentLang;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });
    }

    updateYearsStatForLanguage();
  }

  function triggerLangTextFade() {
    const nodes = document.querySelectorAll(
      "[data-i18n], [data-i18n-html], #hero-availability, #hero-role, #hero-bio, #footer-location, #footer-toolkit, #footer-copy, #stat-years, #copy-link-label"
    );
    nodes.forEach((n) => {
      n.classList.remove("lang-fade");
    });
    requestAnimationFrame(() => {
      nodes.forEach((n) => n.classList.add("lang-fade"));
    });
  }

  function setLanguage(nextLang, syncUrl = true) {
    if (!VALID_LANGS.includes(nextLang) || nextLang === currentLang) return;
    currentLang = nextLang;
    if (syncUrl) syncUrlState(activeTab, currentLang);

    applyStaticTranslations();
    triggerLangTextFade();
    renderProfileAndContacts();
    renderTabs();
    renderPortfolio(false);

    // Keep currently visible cards visible cleanly after language swap without jumping
    computeTargets(false);
    for (let i = 0; i < revealItems.length; i++) {
      revealItems[i].currentP = revealItems[i].targetP;
      applyRevealVisual(revealItems[i]);
    }
    scheduleMeasure();

    // If modal happens to be open, refresh its text immediately
    if (openModalProjectId && !el.modal.hidden) {
      const proj = DATA.projects.find((p) => p.id === openModalProjectId);
      if (proj) {
        const loc = getLocalizedProject(proj);
        const embed = parseVideoEmbed(proj.videoUrl, proj.aspect);
        el.modalCategory.textContent = t("cat." + proj.category) || CATEGORY_LABELS[proj.category] || proj.category;
        el.modalTitle.textContent = loc.title;
        el.modalClient.textContent = loc.client;
        el.modalAspect.textContent = proj.aspect === "9:16" ? t("modal.aspectVertical") : t("modal.aspectLandscape");
        el.modalRole.textContent = loc.role;
        el.modalDescription.textContent = loc.description;
        el.modalExternalLink.textContent = embed.externalLabel;
      }
    }
  }

  // =========================================================================
  // GLOBAL EVENTS & INIT
  // =========================================================================

  function bindGlobalEvents() {
    el.categoryTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-tab]");
      if (!btn) return;
      const nextTab = btn.dataset.tab;
      if (!VALID_TABS.includes(nextTab) || nextTab === activeTab) return;

      activeTab = nextTab;
      syncUrlTab(activeTab);
      renderTabs();
      renderPortfolio(true);
    });

    if (el.langSwitcher) {
      el.langSwitcher.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-lang]");
        if (!btn) return;
        setLanguage(btn.dataset.lang, true);
      });
    }

    el.copyLinkBtn.addEventListener("click", copyCurrentFilterLink);
    el.modalClose.addEventListener("click", closeModal);
    el.modalBackdrop.addEventListener("click", closeModal);

    if (el.backToTop) {
      el.backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !el.modal.hidden) closeModal();
    });

    let scrollCleanupQueued = false;
    window.addEventListener(
      "scroll",
      () => {
        if (scrollCleanupQueued) return;
        scrollCleanupQueued = true;
        requestAnimationFrame(() => {
          cleanupAllPreviews();
          scrollCleanupQueued = false;
        });
      },
      { passive: true }
    );

    window.addEventListener("blur", cleanupAllPreviews);

    window.addEventListener("popstate", () => {
      const urlLang = getLangFromUrl();
      const urlTab = getTabFromUrl();
      if (urlLang !== currentLang) {
        setLanguage(urlLang, false);
      }
      if (urlTab !== activeTab) {
        activeTab = urlTab;
        renderTabs();
        renderPortfolio(true);
      }
    });
  }

  function init() {
    activeTab = getTabFromUrl();
    currentLang = getLangFromUrl();
    initScrollRevealEngine();
    applyStaticTranslations();
    renderProfileAndContacts();
    renderTabs();
    initEmberParticles();
    renderPortfolio(false);
    collectRevealTargets(true);
    bindCardSpotlight(document);
    initMotionWall();
    initWaveform();
    initCursorGlow();
    initHeroParallax();
    initDeckTimecode();
    initStatCountUp();
    initGSAPMotion();
    bindGlobalEvents();
  }

  init();
})();
