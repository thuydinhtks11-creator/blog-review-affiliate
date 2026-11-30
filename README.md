# Blog Review Affiliate

Website blog review sản phẩm làm affiliate, xây bằng Astro, giao diện mobile-first.
Bài viết nằm trong `src/content/blog/` dưới dạng Markdown, trang chủ tự liệt kê bài mới nhất.

## Chạy thử ở máy

```bash
npm install
npm run dev
```

Mở địa chỉ Astro in ra (thường là http://localhost:4321).

## Thêm bài review mới

1. Tạo file mới trong `src/content/blog/`, ví dụ `ten-san-pham.md`.
2. Điền frontmatter theo mẫu các bài có sẵn: `title`, `description`, `pubDate`, `category`, `pros`, `cons`, `affiliateUrl`.
3. Viết nội dung Markdown bên dưới frontmatter. Bảng ưu/nhược điểm và nút CTA "Xem giá tốt nhất" tự hiển thị từ frontmatter.
4. Thay `affiliateUrl: "#"` bằng link affiliate thật của bạn trước khi đăng công khai.

## Deploy lên Cloudflare Pages

- Build command: `npm run build`
- Output directory: `dist`
- Sau khi có domain thật, sửa `site` trong `astro.config.mjs` thành domain của bạn rồi deploy lại.

## Lưu ý nội dung

- Giữ disclosure affiliate ở đầu mỗi bài review (đã có sẵn trong layout trang bài viết).
- Không ghi giá, sao đánh giá hay khẳng định đã dùng thử nếu chưa kiểm chứng được.
- Nút CTA dùng `rel="sponsored nofollow noopener"` cho link affiliate.
