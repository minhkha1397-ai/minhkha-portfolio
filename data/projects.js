/**
 * ============================================================================
 * DỮ LIỆU TRUNG TÂM PORTFOLIO — MINH KHA
 * ============================================================================
 * Hướng dẫn chỉnh sửa nhanh (dành cho người không rành code):
 * 1. THÔNG TIN CÁ NHÂN (profile): Sửa tên hiển thị, chức danh, bio, bộ công cụ.
 * 2. LINK LIÊN HỆ (contacts): Thay đổi Email, WhatsApp, Zalo, Behance, Facebook.
 *    - Mẹo: Nếu muốn ẨN tạm thời một nút nào đó, chỉ cần xóa link thành ""
 *      hoặc để "[INSERT_...]" thì website sẽ tự động ẩn nút đó đi.
 * 3. DANH SÁCH DỰ ÁN (projects):
 *    - Thêm dự án mới: Copy một khối { id: "...", ... } và dán vào vị trí muốn hiển thị.
 *    - Đổi thứ tự: Cắt và dán khối dự án lên/xuống trong mảng `projects`.
 *    - Xóa dự án: Xóa nguyên khối { ... }, từ dấu { đến dấu }, tương ứng.
 *    - Chọn dự án nổi bật (Flagship): Đặt `featured: true` (các video khác để `false`).
 *    - Phân loại tab (`category`): Chỉ dùng 1 trong 3 giá trị:
 *        + "short"  -> hiển thị ở tab Short-Form (9:16)
 *        + "motion" -> hiển thị ở tab Motion & SaaS (16:9)
 *        + "long"   -> hiển thị ở tab Long-Form (16:9)
 *    - Link Video Full (`videoUrl`): Hỗ trợ tự động YouTube, YouTube Shorts, Vimeo và TikTok.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  // 1. THÔNG TIN CÁ NHÂN & ĐỊNH VỊ
  profile: {
    displayName: "Minh Kha",
    fullName: "Nguyen Minh Kha",
    title: "Video Editor & Motion Designer",
    bio: "Full-stack video editor and motion designer crafting high-impact brand films, event recaps, SaaS motion graphics, and fast-paced social short-form content. End-to-end post-production across editing, pacing, color grading, motion graphics, and sound design.",
    availability: "Available for Freelance & Full-Time Projects",
    location: "Ho Chi Minh City, Vietnam",
    toolkit: [
      "Adobe Premiere Pro",
      "Adobe After Effects",
      "Adobe Audition",
      "DaVinci Resolve"
    ]
  },

  // 2. CÁC KÊNH LIÊN HỆ & MẠNG XÃ HỘI
  // Lưu ý: Để trống "" hoặc "[INSERT_...]" trong trường `url` để tự động ẩn nút.
  contacts: [
    {
      id: "email",
      label: "Email",
      value: "minhkha1397@gmail.com",
      url: "mailto:minhkha1397@gmail.com",
      icon: "email",
      primary: true
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      value: "+84 909 365 561",
      url: "https://wa.me/84909365561",
      icon: "whatsapp",
      primary: false
    },
    {
      id: "zalo",
      label: "Zalo",
      value: "0909 365 561",
      url: "https://zalo.me/0909365561",
      icon: "zalo",
      primary: false
    },
    {
      id: "behance",
      label: "Behance",
      value: "Portfolio Gallery",
      url: "https://www.behance.net/gallery/254471771/Porfolio-Video-Editor",
      icon: "behance",
      primary: false
    },
    {
      id: "facebook",
      label: "Facebook",
      value: "minh.kha.1536",
      url: "https://www.facebook.com/minh.kha.1536/",
      icon: "facebook",
      primary: false
    }
  ],

  // 3. CẤU HÌNH CÁC TAB LỌC DANH MỤC (?tab=...)
  tabs: [
    { id: "all", label: "All Work" },
    { id: "short", label: "Short-Form" },
    { id: "motion", label: "Motion & SaaS" },
    { id: "long", label: "Long-Form" }
  ],

  // 4. DANH SÁCH 15 DỰ ÁN VIDEO
  projects: [
    {
      id: "01",
      title: "Vietnamese Cultural Heritage Recap",
      category: "long",
      featured: false,
      duration: "01:56",
      aspect: "16:9",
      thumb: "assets/previews/01_Chúc mừng ngày văn hóa việt nam_thumb.jpg",
      preview: "assets/previews/01_Chúc mừng ngày văn hóa việt nam_preview.mp4",
      videoUrl: "https://www.youtube.com/watch?v=wfoK2feCtp4",
      platform: "YouTube",
      client: "Van Lang University",
      role: "Full-Stack Video Editor (Editing, Color Grading, Motion Graphics, Sound Design)",
      tools: ["Premiere Pro", "After Effects", "Audition"],
      description:
        "A vibrant cultural recap highlighting Van Lang University student events that celebrate Vietnamese heritage and traditions. Crafted with rhythmic pacing, cohesive color grading, and festive sound design to bring traditional elements to life for a young audience."
    },
    {
      id: "02",
      title: "Year-End Student Collaborator Recap",
      category: "long",
      featured: false,
      duration: "06:23",
      aspect: "16:9",
      thumb: "assets/previews/02_Clip CTV_thumb.jpg",
      preview: "assets/previews/02_Clip CTV_preview.mp4",
      videoUrl: "https://youtu.be/UtNW7P5i3RU",
      platform: "YouTube",
      client: "Van Lang University",
      role: "Full-Stack Video Editor (Editing, Color Grading, Motion Graphics, Sound Design)",
      tools: ["Premiere Pro", "After Effects", "Audition"],
      description:
        "A heartfelt long-form year-end retrospective honoring the university's student collaborator team. Structured to sustain emotional momentum across six minutes through curated archival highlights, seamless narrative pacing, and layered audio mixing."
    },
    {
      id: "03",
      title: "Law Faculty Mock Trial Feature",
      category: "long",
      featured: false,
      duration: "02:22",
      aspect: "16:9",
      thumb: "assets/previews/03_Phiên Tòa Giả Định_thumb.jpg",
      preview: "assets/previews/03_Phiên Tòa Giả Định_preview.mp4",
      videoUrl: "https://youtu.be/n8_9v1yPQF8",
      platform: "YouTube",
      client: "Faculty of Law, Van Lang University",
      role: "Full-Stack Video Editor (Editing, Color Grading, Motion Graphics, Sound Design)",
      tools: ["Premiere Pro", "After Effects", "Audition"],
      description:
        "A documentary-style feature and interview piece decoding the Faculty of Law's annual mock trial program. Balances authoritative courtroom atmosphere with crisp interview cutting, clean lower thirds, and structured storytelling to showcase hands-on legal education."
    },
    {
      id: "14",
      title: "TRESemmé × Tun Phạm — Commercial Short",
      category: "short",
      featured: false,
      duration: "01:09",
      aspect: "9:16",
      thumb: "assets/previews/14_Video 1 - Tun Phạm_Round 4_thumb.jpg",
      preview: "assets/previews/14_Video 1 - Tun Phạm_Round 4_preview.mp4",
      videoUrl: "https://youtube.com/shorts/dBqEn4-TeAM",
      platform: "YouTube Shorts",
      client: "TRESemmé × Tun Phạm (3M+ Followers KOL)",
      role: "Full-Stack Video Editor (Editing, Pacing, Color Grading, Motion Graphics, Sound Design)",
      tools: ["Premiere Pro", "After Effects", "Audition"],
      description:
        "Branded short-form commercial collaboration featuring top Vietnamese creator Tun Phạm (3M+ followers) for TRESemmé. Edited for instant hook retention, glossy commercial color finish, and tight rhythm tailored for vertical social feeds."
    },
    {
      id: "05",
      title: "Google Stitch — SaaS Motion Concept",
      category: "motion",
      featured: false,
      duration: "00:30",
      aspect: "16:9",
      thumb: "assets/previews/05_SAAS Animation 2_Personal project_thumb.jpg",
      preview: "assets/previews/05_SAAS Animation 2_Personal project_preview.mp4",
      videoUrl: "https://vimeo.com/1219460355",
      platform: "Vimeo",
      client: "Personal Project (Spec Work for Google Stitch)",
      role: "Motion Designer & Sound Designer (Concept, UI Animation, Compositing, SFX)",
      tools: ["After Effects", "Premiere Pro", "Audition"],
      description:
        "A sleek 30-second SaaS promo animation showcasing Google Stitch's product workflow. Designed from scratch with smooth UI choreography, snappy easing curves, kinetic typography, and tactile micro-sound effects tailored for modern tech product launches."
    },
    {
      id: "06",
      title: "SaaS Product Launch — Concept Animation",
      category: "motion",
      featured: false,
      duration: "00:25",
      aspect: "16:9",
      thumb: "assets/previews/06_SAAS Animation_Personal project_thumb.jpg",
      preview: "assets/previews/06_SAAS Animation_Personal project_preview.mp4",
      videoUrl: "https://vimeo.com/1219460357",
      platform: "Vimeo",
      client: "Personal Project (Original Fictional SaaS Brand Concept)",
      role: "Motion Designer & Sound Designer (Art Direction, UI Motion, SFX)",
      tools: ["After Effects", "Premiere Pro", "Audition"],
      description:
        "A punchy 25-second SaaS explainer and launch teaser built for an original fictional software brand. Demonstrates clean visual hierarchy, fluid screen transitions, and high-energy pacing designed to communicate product value in under half a minute."
    },
    {
      id: "07",
      title: "\"Đảo Hoa Hậu\" — Official Show Teaser",
      category: "short",
      featured: false,
      duration: "00:22",
      aspect: "9:16",
      thumb: "assets/previews/07_Teaser_thumb.jpg",
      preview: "assets/previews/07_Teaser_preview.mp4",
      videoUrl: "https://youtube.com/shorts/oXb7-Z7CUEg",
      platform: "YouTube Shorts",
      client: "Mai Bao Vinh (TikTok Creator)",
      role: "Full-Stack Video Editor (Editing, Motion Graphics, Color Grading, Sound Design)",
      tools: ["Premiere Pro", "After Effects", "Audition"],
      description:
        "A high-energy vertical show teaser created for prominent Vietnamese TikTok creator Mai Bao Vinh's \"Đảo Hoa Hậu\" project. Features dynamic multi-frame photo collages, beat-synced shutter transitions, glossy pacing, and bold title reveals built to maximize hook rate."
    },
    {
      id: "08",
      title: "K32 Freshmen Anthem — Opening Ceremony",
      category: "long",
      featured: true,
      duration: "07:31",
      aspect: "16:9",
      thumb: "assets/previews/08_Vid Khai Giảng up Social_thumb.jpg",
      preview: "assets/previews/08_Vid Khai Giảng up Social_preview.mp4",
      videoUrl: "https://www.youtube.com/watch?v=NdAaGJ76Moo",
      platform: "YouTube",
      client: "Van Lang University",
      role: "Lead Full-Stack Video Editor (Complex Multi-Story Editing, Motion Graphics, Color Grading, Sound Design)",
      tools: ["Premiere Pro", "After Effects", "Audition"],
      description:
        "Flagship centerpiece film screened live at Van Lang University's K32 Opening Ceremony and released across official social channels (\"Khóa 32 – Mỗi Sắc Màu, Một Hành Trình Rực Rỡ\"). Interweaves diverse freshman stories across majors into a cinematic, multi-layered narrative combining intricate transitions, custom graphics, and an uplifting musical climax."
    },
    {
      id: "09",
      title: "Graduation Ceremony Recap (Session 8)",
      category: "long",
      featured: false,
      duration: "08:51",
      aspect: "16:9",
      thumb: "assets/previews/09_Video Tốt Nghiệp Ca 8 nen_thumb.jpg",
      preview: "assets/previews/09_Video Tốt Nghiệp Ca 8 nen_preview.mp4",
      videoUrl: "https://youtu.be/txsGmKhvQUc",
      platform: "YouTube",
      client: "Van Lang University",
      role: "Full-Stack Video Editor (Opening Hook Direction, Interview Cutting, B-Roll Assembly, Color & Audio)",
      tools: ["Premiere Pro", "After Effects", "Audition"],
      description:
        "Full-length graduation event recap anchored by a high-impact, cinematic opening sequence that hooks viewers immediately before transitioning into heartfelt graduate interviews and curated ceremony B-roll."
    },
    {
      id: "10",
      title: "Jørgen Vig Knudstorp (Former LEGO CEO) — Talking-Head Feature",
      category: "long",
      featured: false,
      duration: "03:03",
      aspect: "16:9",
      thumb: "assets/previews/10_Video Ông Jørgen Vig Knudstorp_thumb.jpg",
      preview: "assets/previews/10_Video Ông Jørgen Vig Knudstorp_preview.mp4",
      videoUrl: "https://youtu.be/FFvZoIBzQ8g",
      platform: "YouTube",
      client: "Van Lang University",
      role: "Video Editor — Body & Outro Sections (Talking-Head Editing, Kinetic Typography, Motion Text Graphics)",
      tools: ["Premiere Pro", "After Effects"],
      description:
        "Executive talking-head feature spotlighting former LEGO Group CEO Jørgen Vig Knudstorp. Responsible for crafting the entire main body and outro (excluding the opening teaser), elevating spoken insights with clean kinetic typography, visual callouts, and structured pacing."
    },
    {
      id: "15",
      title: "Unicorn Gaming — Arena & Rig Showcase",
      category: "short",
      featured: false,
      duration: "00:30",
      aspect: "9:16",
      thumb: "assets/previews/15_Khu vực thi đấu_thumb.jpg",
      preview: "assets/previews/15_Khu vực thi đấu_preview.mp4",
      videoUrl: "https://youtube.com/shorts/3uvHZybPCkU",
      platform: "YouTube Shorts",
      client: "Unicorn Gaming",
      role: "Full-Stack Video Editor (Speed Ramping, Kinetic Typography, Color Grading, Sound Design)",
      tools: ["Premiere Pro", "After Effects", "Audition"],
      description:
        "High-octane vertical promo showcasing Unicorn Gaming's competitive arena and high-end PC rigs. Driven by aggressive speed ramps, punchy kinetic typography highlighting hardware specs, and rhythmic bass-synced transitions."
    },
    {
      id: "04",
      title: "Graduation Emotional Highlights",
      category: "short",
      featured: false,
      duration: "01:07",
      aspect: "9:16",
      thumb: "assets/previews/04_Reaction cảm xúc_thumb.jpg",
      preview: "assets/previews/04_Reaction cảm xúc_preview.mp4",
      videoUrl: "https://youtube.com/shorts/LqkaRf7rdVs",
      platform: "YouTube Shorts",
      client: "Van Lang University",
      role: "Full-Stack Video Editor (Editing, Color Grading, Motion Graphics, Sound Design)",
      tools: ["Premiere Pro", "After Effects", "Audition"],
      description:
        "A high-retention vertical montage capturing genuine tears, smiles, and milestone reactions from graduating students. Edited for emotional build-up and social shareability with music-driven cuts and warm color treatment."
    },
    {
      id: "11",
      title: "\"Mười\" Vertical Horror Short Film — Episode 1",
      category: "short",
      featured: false,
      duration: "01:16",
      aspect: "9:16",
      thumb: "assets/previews/11_[FINAL]_MƯỜI_EP_1_CAO SU_thumb.jpg",
      preview: "assets/previews/11_[FINAL]_MƯỜI_EP_1_CAO SU_preview.mp4",
      videoUrl: "https://www.tiktok.com/@clfilm.celebnetwork/video/7629727306797321490",
      platform: "TikTok",
      client: "CL FILM (Celeb Group)",
      role: "Production Lead (On-Set Lighting, Cinematography, Editing, Color Grading, Horror Sound Design)",
      tools: ["Premiere Pro", "After Effects", "Audition", "DaVinci Resolve"],
      description:
        "Opening episode of the vertical horror short film series \"Mười\" published on CL FILM's TikTok channel. Led end-to-end production from atmospheric on-set lighting and camera work to suspenseful editing, moody color grading, and tension-building horror sound design."
    },
    {
      id: "12",
      title: "\"Mười\" Vertical Horror Short Film — Official Teaser",
      category: "short",
      featured: false,
      duration: "00:43",
      aspect: "9:16",
      thumb: "assets/previews/12_[FINAL]_MƯỜI_TEASER_thumb.jpg",
      preview: "assets/previews/12_[FINAL]_MƯỜI_TEASER_preview.mp4",
      videoUrl: "https://www.tiktok.com/@clfilm.celebnetwork/video/7629322801710714130",
      platform: "TikTok",
      client: "CL FILM (Celeb Group)",
      role: "Production Lead (On-Set Lighting, Cinematography, Editing, Color Grading, Sound Design)",
      tools: ["Premiere Pro", "After Effects", "Audition", "DaVinci Resolve"],
      description:
        "Official 43-second teaser engineered to build intrigue and drive viewership for the \"Mười\" TikTok horror series. Uses escalating audio risers, sharp atmospheric cuts, and dark cinematic grading to hook horror fans within the first three seconds."
    },
    {
      id: "13",
      title: "Open Day — Fast-Paced POV Vlog",
      category: "short",
      featured: false,
      duration: "01:35",
      aspect: "9:16",
      thumb: "assets/previews/13_vlog open day_thumb.jpg",
      preview: "assets/previews/13_vlog open day_preview.mp4",
      videoUrl: "https://youtube.com/shorts/6cmjv2s4tQI",
      platform: "YouTube Shorts",
      client: "Van Lang University",
      role: "Full-Stack Video Editor (Editing, Color Grading, Motion Graphics, Sound Design)",
      tools: ["Premiere Pro", "After Effects", "Audition"],
      description:
        "Energetic first-person POV vlog capturing the campus vibe of Van Lang University's Open Day. Driven by rapid-fire cuts, punchy sound effects, and snappy pacing to mirror Gen-Z social viewing habits."
    }
  ]
};
