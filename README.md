# The N2T – landing page

Landing page thương hiệu The N2T (đặc sản vùng miền Việt Nam), phase 1.

## Công nghệ

- Next.js 16 (App Router, trang tĩnh, Server Components), React 19
- Chữ: Playfair Display và Be Vietnam Pro qua `next/font`, có bảng chữ tiếng Việt
- SEO: metadata, Open Graph, `sitemap.xml`, `robots.txt`, JSON-LD (Organization, WebSite, danh sách bộ quà)
- Hiệu ứng: CSS thuần (hoa rơi, chữ chạy, hover), tắt khi máy bật "giảm chuyển động"

## Chạy thử

```bash
npm install
npm run dev
```

Mở http://localhost:3000.

## Nội dung

Toàn bộ chữ, ảnh và thứ tự các khối nằm trong `content/site.ts`. Ở bước tiếp theo, file này được thay bằng Payload CMS 3 gắn ngay trong app (`/admin`), để sửa nội dung không cần code.

## Biến môi trường

Xem `.env.example`. `NEXT_PUBLIC_SITE_URL` là địa chỉ chính thức, dùng cho sitemap và canonical.

## Việc còn lại

- Gắn Payload CMS 3 với Postgres (Neon) và Vercel Blob cho ảnh
- Form đặt quà lưu đơn vào CMS
- Thay giá, sản phẩm thật và thông tin liên hệ
