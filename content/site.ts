// Nội dung trang ở phase 1. Ở bước gắn Payload CMS, file này được thay bằng dữ liệu lấy từ CMS,
// các component giữ nguyên vì chỉ nhận dữ liệu qua props.

export type Collection = {
  slug: string;
  chapter: string;
  name: string;
  tier: string;
  wish: string;
  color: string;
  bg: string;
  image: string;
  alt: string;
  price: string;
};

export type Product = { region: string; regionColor: string; regionBg: string; name: string; spec: string; price: string };

export const site = {
  brand: "The N2T",
  tagline: "Đặc sản vùng miền Việt Nam",
  seo: {
    title: "The N2T | Quà Tết đặc sản vùng miền Việt Nam",
    description:
      "Hộp quà Tết đồ khô đặc sản Bắc, Trung, Nam với bao bì tôn vinh văn hoá Việt từ cổ tích đến hiện đại. Đặt quà sớm, in lời chúc riêng.",
  },
  hero: {
    eyebrow: "Bộ sưu tập Tết 2027",
    title: "Quà Tết Trọn Thân Tình",
    sub: "Đặc sản đồ khô ba miền trong những hộp quà kể chuyện văn hoá Việt, từ cổ tích đến hôm nay.",
    ctaPrimary: "Đặt quà Tết",
    ctaSecondary: "Xem bộ sưu tập",
    image: "/images/cophong/nen-dau-trang.webp",
    imageAlt: "Núi non, mây sóng và lụa đỏ dưới vầng trăng vàng, dê trắng thần thú năm Đinh Mùi 2027",
  },
  marquee:
    "Tinh hoa truyền thống · Kết nối hôm nay · Đặc sản Bắc · Trung · Nam · Đồ khô tuyển chọn · Hộp quà kể chuyện văn hoá Việt ·",
  story: {
    kicker: "Bộ sưu tập Tết",
    title: "Từ cổ tích đến hiện đại",
    intro:
      "Bốn hộp quà là bốn chương của một câu chuyện: từ phố cổ kinh kỳ, sông nước phương Nam, ngày Bắc Nam sum vầy đến Việt Nam hôm nay.",
  },
  collections: [
    { slug: "dao-tham-kinh-ky", chapter: "CHƯƠNG 01 · CỔ TÍCH", name: "Đào Thắm Kinh Kỳ", tier: "Hồng Bảo", wish: "Dịu dàng, may mắn", color: "#A21C3A", bg: "#7A1A26", image: "/images/dao-tham.jpg", alt: "Hộp quà Đào Thắm Kinh Kỳ màu đỏ hồng", price: "[GIÁ]" },
    { slug: "mai-vang-phuong-nam", chapter: "CHƯƠNG 02 · SÔNG NƯỚC", name: "Mai Vàng Phương Nam", tier: "Lục Bảo", wish: "An khang, thịnh vượng", color: "#1F5E45", bg: "#123D2C", image: "/images/mai-vang.jpg", alt: "Hộp quà Mai Vàng Phương Nam màu xanh lục", price: "[GIÁ]" },
    { slug: "bac-nam-sum-vay", chapter: "CHƯƠNG 03 · SUM VẦY", name: "Bắc Nam Sum Vầy", tier: "Kim Phúc", wish: "Phú quý, bình an", color: "#8A5A12", bg: "#6B4510", image: "/images/bac-nam.jpg", alt: "Hộp quà Bắc Nam Sum Vầy màu vàng kim", price: "[GIÁ]" },
    { slug: "di-san-tuong-lai", chapter: "CHƯƠNG 04 · HÔM NAY", name: "Di Sản Tương Lai", tier: "Lam Ngọc", wish: "Thành cao, cát tường", color: "#1E3A5F", bg: "#142844", image: "/images/di-san.jpg", alt: "Hộp quà Di Sản Tương Lai màu xanh lam", price: "[GIÁ]" },
  ] satisfies Collection[],
  banner: {
    image: "/images/banner.jpg",
    alt: "Quà Tết Trọn Thân Tình: hộp quà đỏ bên mai vàng và thành phố lúc hoàng hôn",
  },
  packaging: {
    kicker: "Bao bì đồng bộ",
    title: "Giấy gói, tem quà và hộp kể cùng một câu chuyện",
    intro: "Mỗi bộ sưu tập có màu nơ và lời chúc riêng.",
    image: "/images/bao-bi.jpg",
    alt: "Bộ bao bì Đào Thắm Kinh Kỳ: giấy gói, tem quà, hộp quà và bốn kiểu nơ",
  },
  products: {
    kicker: "Đặc sản ba miền",
    title: "Đồ khô tuyển chọn từ khắp Việt Nam",
    intro: "Sản phẩm mẫu, ảnh và thông tin thật sẽ được thêm trong trang quản trị.",
    items: [
      { region: "Miền Bắc", regionColor: "#8B1A1E", regionBg: "#FBE9EC", name: "[Tên sản phẩm]", spec: "[Quy cách]", price: "[GIÁ]" },
      { region: "Miền Trung", regionColor: "#7A4E0E", regionBg: "#FBF1DC", name: "[Tên sản phẩm]", spec: "[Quy cách]", price: "[GIÁ]" },
      { region: "Miền Nam", regionColor: "#1F5E45", regionBg: "#E6F1EC", name: "[Tên sản phẩm]", spec: "[Quy cách]", price: "[GIÁ]" },
    ] satisfies Product[],
  },
  contact: {
    title: "Đặt quà Tết sớm",
    intro: "Để lại thông tin, The N2T sẽ gọi lại tư vấn bộ quà và in lời chúc theo yêu cầu.",
    phone: "[SỐ ĐIỆN THOẠI]",
    zalo: "[ZALO]",
    address: "[ĐỊA CHỈ]",
  },
  // Thứ tự các khối giữa trang; CMS sẽ cho kéo thả và ẩn hiện.
  blocks: ["story", "banner", "packaging", "products"] as const,
};

// Thứ tự ưu tiên: địa chỉ đặt tay, rồi tên miền production mà Vercel tự cấp, cuối cùng là máy local.
const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? (vercelProd ? `https://${vercelProd}` : "http://localhost:3000")
).replace(/\/$/, "");
