# Prompt: Tạo Website Profile Cá Nhân – Nguyên Xuân Phương

Hãy xây dựng một website **profile cá nhân hiện đại, đơn giản, tối giản và responsive**, ưu tiên trải nghiệm **mobile-first**.

## 1. Thông tin cá nhân

Tên: **Nguyên Xuân Phương**

Chức danh: **Full-stack Developer**

Địa điểm: **Hồ Chí Minh, Việt Nam**

Email: **[phuong.dev@example.com](mailto:phuong.dev@example.com)**

Website: **phuongdev.dev**

GitHub: **github.com/nguyenxuanphuong**

Mô tả ngắn:

> Xin chào, mình là Nguyên Xuân Phương – một Full-stack Developer yêu thích xây dựng các sản phẩm web hiện đại, tối ưu trải nghiệm người dùng và khám phá những công nghệ mới.

## 2. Mục tiêu website

Website đóng vai trò như một **personal portfolio/profile**, giúp người xem nhanh chóng biết:

* Tôi là ai
* Tôi đang làm gì
* Kỹ năng của tôi
* Một số dự án tôi đã thực hiện
* Cách liên hệ với tôi

Không cần xây dựng hệ thống đăng nhập, database, backend hoặc các chức năng phức tạp.

## 3. Công nghệ

Có thể sử dụng một trong các stack sau:

* Vue 3 + Vite
* Nuxt
* Next.js

Ưu tiên lựa chọn công nghệ phù hợp để tạo website profile nhẹ, nhanh và dễ deploy.

Sử dụng:

* HTML5
* CSS3
* JavaScript/TypeScript
* CSS responsive
* Font hiện đại như Inter hoặc tương đương
* Icon library phù hợp

## 4. Thiết kế giao diện

Phong cách:

* Minimal
* Modern
* Clean
* Professional
* Mobile-first
* Không quá nhiều hiệu ứng
* Khoảng trắng hợp lý
* Typography rõ ràng
* Giao diện có cảm giác giống portfolio của một developer chuyên nghiệp

Màu sắc chủ đạo:

* Background sáng hoặc dark mode nhẹ
* Màu accent xanh/tím hiện đại
* Text có độ tương phản cao
* Không sử dụng quá nhiều màu

Website phải hoạt động tốt trên:

* Mobile
* Tablet
* Laptop
* Desktop

## 5. Cấu trúc trang

Tạo một trang profile duy nhất với các section sau:

### Header

Hiển thị:

**Nguyên Xuân Phương**

Menu:

* About
* Skills
* Projects
* Contact

Trên mobile sử dụng menu hamburger hoặc navigation đơn giản.

### Hero Section

Hiển thị nổi bật:

**Nguyên Xuân Phương**

**Full-stack Developer**

Nội dung:

> I build modern, scalable and user-friendly web applications.

Có 2 button:

* **View Projects**
* **Contact Me**

Thêm avatar/profile image dạng hình tròn.

Có thể thêm một dòng nhỏ:

`Available for freelance & interesting projects`

### About

Tiêu đề:

**About Me**

Nội dung mẫu:

> Mình là một developer trẻ đến từ Việt Nam, yêu thích lập trình web và xây dựng những sản phẩm có trải nghiệm người dùng tốt. Mình đặc biệt quan tâm đến frontend, backend và việc triển khai các ứng dụng web lên môi trường production.

Hiển thị thêm một vài thông tin:

* 🎓 Computer Science
* 💻 3+ Years Coding
* 📍 Ho Chi Minh City
* 🚀 Open to New Projects

### Skills

Tạo các nhóm kỹ năng:

**Frontend**

* Vue.js
* React
* Next.js
* TypeScript
* Tailwind CSS

**Backend**

* Node.js
* NestJS
* REST API
* PostgreSQL
* Redis

**Tools**

* Git
* GitHub
* Docker
* VS Code
* Linux

Có thể hiển thị dưới dạng badge/tag hoặc card nhỏ.

### Projects

Tạo 3 project mẫu:

#### Project 1 – Landing Page Builder

Một nền tảng tạo landing page kéo-thả dành cho doanh nghiệp nhỏ.

Tech:

`Vue.js` `TypeScript` `Node.js`

#### Project 2 – Customer Support System

Hệ thống quản lý khách hàng và hỗ trợ trực tuyến.

Tech:

`Next.js` `NestJS` `PostgreSQL` `Redis`

#### Project 3 – Personal Finance

Ứng dụng theo dõi thu nhập và chi tiêu cá nhân.

Tech:

`Vue.js` `Node.js` `PostgreSQL`

Mỗi project có:

* Tên
* Mô tả ngắn
* Technology tags
* Nút **Live Demo**
* Nút **GitHub**

Nếu chưa có link thật thì sử dụng placeholder.

### Contact

Tiêu đề:

**Let's Work Together**

Nội dung:

> Nếu bạn có một ý tưởng thú vị hoặc muốn cùng mình xây dựng một sản phẩm mới, hãy liên hệ nhé.

Hiển thị:

* Email
* GitHub
* LinkedIn

Có button:

**Send me an email**

### Footer

Hiển thị:

`© 2026 Nguyên Xuân Phương. All rights reserved.`

Kèm các icon:

* GitHub
* LinkedIn
* Email

## 6. UX/UI yêu cầu

Ưu tiên **mobile-first**.

Trên mobile:

* Nội dung không bị tràn màn hình
* Button dễ bấm
* Font dễ đọc
* Navigation đơn giản
* Project card xếp dọc
* Skills tự động xuống dòng

Trên desktop:

* Nội dung giới hạn khoảng `1100–1200px`
* Hero bố cục 2 cột
* Project hiển thị dạng grid
* Khoảng cách giữa các section rộng rãi

Thêm các hiệu ứng nhỏ:

* Hover button
* Hover project card
* Smooth scrolling
* Fade-in nhẹ khi section xuất hiện

Không sử dụng animation quá nặng.

## 7. Yêu cầu code

Code phải:

* Có cấu trúc component rõ ràng
* Dễ đọc và dễ chỉnh sửa
* Responsive
* Không hard-code quá nhiều UI
* Tách dữ liệu project/skills thành data riêng nếu phù hợp
* Có semantic HTML
* Có SEO cơ bản
* Có favicon
* Có title và meta description
* Tối ưu tốc độ tải trang

Tên website:

**Nguyên Xuân Phương — Full-stack Developer**

Meta description:

**Portfolio cá nhân của Nguyên Xuân Phương, Full-stack Developer đến từ Hồ Chí Minh, Việt Nam.**

## 8. Kết quả mong muốn

Hãy tạo một website profile cá nhân **hoàn chỉnh có thể chạy ngay sau khi cài dependency**.

Giao diện cần có cảm giác như một portfolio developer thực tế, không giống template quá đơn giản.

Ưu tiên:

**Clean → Fast → Responsive → Professional → Easy to customize**

Không thêm các chức năng backend, authentication, database hoặc dashboard vì đây chỉ là **website profile cá nhân frontend**.
