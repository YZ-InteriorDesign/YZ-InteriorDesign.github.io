/**
 * YZ設計 / YZ-InteriorDesign 網站資料設定檔
 * ---------------------------------------------------------
 * 日後若要補充聯絡方式、新增或修改作品集，只要修改這個檔案即可！
 */

const SITE_CONFIG = {
  brand: {
    nameZh: "YZ設計",
    nameEn: "YZ-InteriorDesign",
    slogan: "設計來自人性",
    subSlogan:
      "從日常起居的細微感受出發，以人為尺度，將光影、自然材質與空間比例揉合成可長久居住的靜謐場域。",
    year: "2026"
  },

  /**
   * 聯絡資訊（目前留空，待您確認後填入即可自動顯示於頁面上）
   * 範例：
   *   email: "hello@yz-interiordesign.com",
   *   phone: "02-1234-5678",
   *   line: "@yz-design",
   *   instagram: "https://instagram.com/your_handle",
   *   facebook: "https://facebook.com/your_page",
   *   address: "台北市...",
   *   hours: "週一至週五 09:30 – 18:30（預約制）"
   */
  contact: {
    email: "",
    phone: "",
    line: "",
    instagram: "",
    facebook: "",
    address: "",
    hours: ""
  },

  /**
   * 精選作品集（以下為展示範例，可隨時替換為真實案例與照片）
   * category 可選值：'residence'（住宅空間）、'renovation'（老屋翻新）、'commercial'（商業空間）
   */
  projects: [
    {
      id: "warm-horizon",
      title: "沐光・留白居所",
      subtitle: "Light & Horizon Residence",
      category: "residence",
      categoryLabel: "住宅空間",
      area: "36 坪",
      year: "2026",
      image: "assets/work-01.jpg",
      materials: "天然白橡木、萊姆石、礦物藝術漆、亞麻織品",
      summary:
        "以柔弧牆面消弭樑柱壓迫，讓自然光沿著溫潤木質與石材肌理流動，回歸純粹且鬆弛的家庭日常。",
      description:
        "本案回歸居住者的真實動線，將客廳與餐廚串聯成開闊的共享軸線。透過低彩度的礦物漆與天然橡木櫃體包覆機能，讓收納隱於無形；午後光線灑落洞石餐桌，創造出安靜卻富有溫度的居家風景。"
    },
    {
      id: "wabi-sanctuary",
      title: "靜嶼・侘寂私宅",
      subtitle: "Serene Wabi-Sabi Sanctuary",
      category: "residence",
      categoryLabel: "住宅空間",
      area: "28 坪",
      year: "2026",
      image: "assets/work-02.jpg",
      materials: "胡桃實木、手工灰泥、格柵木作、棉麻軟裝",
      summary:
        "在城市節奏中留出一座靜心角落，透過木格柵柔化日照，打造能讓身心真正安頓的私密臥眠與品茗空間。",
      description:
        "設計團隊以「慢呼吸」為核心概念，運用手工灰泥的細緻紋理取代冰冷平滑的牆面，並以實木格柵過濾窗外強光。臥室一隅規劃沉靜的臨窗閱讀茶席，讓清晨與夜晚都有最貼合人性的陪伴尺度。"
    },
    {
      id: "arch-renewal",
      title: "拾光・老屋新生",
      subtitle: "Timeless Apartment Renewal",
      category: "renovation",
      categoryLabel: "老屋翻新",
      area: "32 坪",
      year: "2025",
      image: "assets/work-03.jpg",
      materials: "胡桃木皮、霧面石英石、手工窯變磚、微水泥",
      summary:
        "重整三十年老屋的基礎管線與陰暗隔間，以開放式石材中島與拱門語彙引進採光，讓老空間重新呼吸。",
      description:
        "針對高齡住宅常見的採光不足與動線零碎問題，我們徹底梳理水電結構並打開封閉式廚房。溫潤胡桃木與霧面中島成為全家的情感核心，一旁的拱形門洞柔化了書房界線，使視線與微風得以自由穿梭。"
    },
    {
      id: "stone-salon",
      title: "蘊石・靜謐藝廊商空",
      subtitle: "Monolith Tea & Craft Salon",
      category: "commercial",
      categoryLabel: "商業空間",
      area: "45 坪",
      year: "2025",
      image: "assets/work-04.jpg",
      materials: "天然洞石、實木格樑、拉絲古銅、美術館級照明",
      summary:
        "以原石量體與克制光影形塑品牌辨識度，讓每位踏入空間的訪客在片刻停留間感受細膩的五感體驗。",
      description:
        "商業空間不只是視覺展演，更承載著品牌與人的對話。本案以整座天然洞石接待台定調沉穩氣場，搭配溫潤木質天花與精準的重點洗牆照明，在極簡線條中展現內斂而持久的空間張力。"
    }
  ]
};
