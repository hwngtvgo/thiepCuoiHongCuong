# Thiệp cưới chị gái

Thiệp cưới online: một trang tĩnh (HTML/CSS/JS), không cần build.

- Nội dung (tên, ngày giờ, địa điểm, ảnh, số tài khoản…) sửa trong `config.js`.
- Ảnh trong `images/`, nhạc nền trong `music/`.

## Link cho khách

- Nhà trai: `/`
- Nhà gái: `/nhagai/`
- Link cũ `/?ben=trai`, `/?ben=gai` vẫn dùng được.

`nhagai/index.html` là bản chép của `index.html` (khác: đường dẫn `../` và dòng
`window.__ROOT = "../"; window.__BEN = "gai";`). Sửa `index.html` thì nhớ sửa cả file này.

## Deploy

Trang tĩnh, đưa cả thư mục lên GitHub Pages, Netlify, Vercel hoặc Cloudflare Pages
(không có lệnh build, thư mục xuất bản là thư mục gốc).
