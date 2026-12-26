---
version: 1.0.0
name: BìnhDân-Gov Civic Paper & Service Desk
description: Hệ thống thiết kế phổ quát 2 chế độ (Fast Mode & Voice-First Mode) cho Trợ lý Hành chính Bình dân Đa phương thức BìnhDân-Gov.
colors:
  surface: "#F8F9FA"
  surface-card: "#FFFFFF"
  surface-subtle: "#EFF3F7"
  border: "#D5DEE8"
  border-strong: "#8FA3B8"
  ink-primary: "#112233"
  ink-secondary: "#47586B"
  primary: "#0B4F8A"
  primary-hover: "#083B68"
  primary-soft: "#EAF3FB"
  accent-danger: "#C81E2B"
  accent-danger-soft: "#FEF2F2"
  status-warning: "#B45309"
  status-warning-soft: "#FFFBEB"
  status-success: "#0F766E"
  status-success-soft: "#ECFDF5"
  voice-active: "#0E7490"
  voice-active-soft: "#ECFEFF"
typography:
  headline-display:
    fontFamily: "Be Vietnam Pro"
    fontSize: 34px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: "Be Vietnam Pro"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 1.28
  headline-md:
    fontFamily: "Be Vietnam Pro"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.35
  body-lg:
    fontFamily: "Be Vietnam Pro"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.65
  body-md:
    fontFamily: "Be Vietnam Pro"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: "Be Vietnam Pro"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
  label-lg:
    fontFamily: "Be Vietnam Pro"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.3
  label-md:
    fontFamily: "Be Vietnam Pro"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.3
  document-serif:
    fontFamily: "Noto Serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.65
  mono-data:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.5
rounded:
  sm: 6px
  md: 10px
  lg: 14px
  xl: 18px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#FFFFFF"
    rounded: "{rounded.md}"
    padding: 12px
    height: 42px
  button-voice-first:
    backgroundColor: "{colors.primary}"
    textColor: "#FFFFFF"
    rounded: "{rounded.lg}"
    padding: 16px
    height: 56px
  button-danger:
    backgroundColor: "{colors.accent-danger}"
    textColor: "#FFFFFF"
    rounded: "{rounded.md}"
    padding: 12px
  input-default:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    height: 42px
  input-voice-first:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
    height: 56px
---

# BìnhDân-Gov Design System

## Overview
**BìnhDân-Gov** áp dụng thẩm mỹ **"Bàn Tiếp nhận Công vụ & Giấy Hành chính Hiện đại"** (Civic Paper & Public Service Desk): sáng rõ, tin cậy, không rườm rà, dễ đọc với cả người trẻ thao tác nhanh lẫn **14,2–16,5 triệu người cao tuổi & người yếu thế**.

Hệ thống hỗ trợ trực tiếp **2 chế độ thích ứng (`SmartUX`)** trên cùng một bộ token:
- **Chế độ Nhanh (`fast`)**: Cỡ chữ `15px`, nút/ô nhập `42px`, bố cục form kết hợp ngăn Chatbot trượt/dính bên cạnh.
- **Chế độ Bình Dân (`voice-first`)**: Cỡ chữ `20px` (tiêu đề `26px–34px`), nút/ô nhập tối thiểu `56px`, viền đậm tương phản cao (`2px`), ưu tiên một cột thoáng đãng và vòng xác nhận đọc lại (`Read-Back`).

## Colors
- **Surface (`#F8F9FA`) & Card (`#FFFFFF`)**: Nền giấy trắng sạch giảm chói, giúp nhận diện chữ tiếng Việt có dấu rõ ràng.
- **Subtle (`#EFF3F7`) & Border (`#D5DEE8`)**: Tách vùng nhập liệu, bảng trích dẫn nguồn và ngăn công cụ không cần đổ bóng nặng.
- **Primary (`#0B4F8A`, hover `#083B68`, soft `#EAF3FB`)**: Xanh công vụ VNPT — dùng cho hành động chính, liên kết điều hướng và nút mở trợ lý.
- **Civic Seal Crimson (`#C81E2B`, soft `#FEF2F2`)**: Chỉ dùng cho cảnh báo lừa đảo `F3 Anti-Scam`, đèn đỏ hạn chót ≤ 3 ngày và ô sai/thiếu từ nhánh Reject `F1`.
- **Warning Amber (`#B45309`, soft `#FFFBEB`)**: Đèn vàng hạn chót 4–7 ngày và giấy tờ cần bổ sung.
- **Jade Success (`#0F766E`, soft `#ECFDF5`)**: Trạng thái đạt kiểm định ảnh `F6`, trường đã tự điền bởi `VNPT eKYC` và thông báo miễn nộp theo **Thông tư 60/2026/TT-BKHCN**.
- **Voice Active Teal (`#0E7490`, soft `#ECFEFF`)**: Trạng thái đang ghi âm Push-to-Talk (`SmartVoice STT`) hoặc đang phát giọng đọc (`TTS`).
- **Quy tắc nghiêm ngặt**: Không sử dụng màu tím hoặc gradient trang trí.

## Typography
- **Be Vietnam Pro**: Phông chữ chính cho toàn bộ giao diện, nhãn trường, nút bấm và ngăn Chatbot (dấu tiếng Việt cân đối, dễ đọc ở cả 15px và 20px).
- **Noto Serif**: Dành riêng cho vùng **xem trước văn bản chuẩn Nghị định 30/2020/NĐ-CP** (cả trên màn hình lẫn khi in/lưu PDF).
- **JetBrains Mono**: Dành riêng cho mã hồ sơ, mã ngành cấp 4 và JSON payload trong **Ngăn Kiến trúc VNPT AI (Pipeline Inspector)**.

## Layout
- Bề rộng nội dung tối đa `1280px`, căn giữa với khoảng đệm ngang linh hoạt (`16px` mobile, `24px` desktop).
- Thanh trên cùng gồm `TopHeader` cố định và dải `DemoScenarioBar` 4 nút chuyển kịch bản (`KB0`–`KB3`).
- Ở màn hình `form` (`F4`):
  - Chế độ `fast` trên màn hình lớn (`lg+`): 2 cột — Biểu mẫu điền trực tiếp bên trái (`1fr`) + Ngăn Chatbot ngữ cảnh dính bên phải (`390px` khi mở).
  - Chế độ `voice-first`: 1 cột rộng rãi ở trung tâm; ngăn Chatbot mở dạng bảng phủ bên phải rõ nét, dễ bấm.
- Mọi thành phần đều hiển thị phản hồi hành động theo tiến trình tiếng Việt bình dân, không dùng thông báo lỗi mã HTTP kỹ thuật.

## Elevation & Depth
- Phẳng, sắc nét bằng viền `1px` (ở `fast`) và `2px` (ở `voice-first`) thay cho bóng đổ mờ lan rộng.
- Chỉ dùng bóng đổ nhẹ (`0 12px 32px -12px rgba(17, 34, 51, 0.16)`) cho các lớp nổi như `PipelineInspectorDrawer`, `EkycMockModal` và ngăn Chatbot dạng trượt trên màn hình nhỏ.

## Shapes
- Nút bấm & ô nhập: `10px` (`fast`), `14px` (`voice-first`).
- Khung biểu mẫu & thẻ lối vào: `14px`–`18px`.
- Nhãn trạng thái (badge / chip): `9999px` (pill).
- Tờ văn bản mẫu `NĐ 30/2020`: góc nhẹ `4px` mô phỏng khổ giấy A4 in thật.

## Components
- **Interactive Form Field (`F4`)**: Gồm nhãn tiếng Việt bình dân, thuật ngữ gốc nhỏ bên dưới (không ALL-CAPS), ô nhập liệu, nút `🎤 Nói` và nút `? Hỏi trợ lý` đặt cạnh ngay trường thông tin.
- **Read-Back Confirmation (`F5`)**: Khung xác nhận xuất hiện ngay dưới trường vừa nhập bằng giọng nói với 2 nút lớn `ĐÚNG RỒI` / `NÓI LẠI`.
- **Anti-Scam Shield (`F3`)**: Khối cảnh báo viền đỏ đậm `#C81E2B`, danh sách dấu hiệu lừa đảo, nút `Nghe đọc cảnh báo` và kênh xác minh chính thức.
- **Traffic Light Deadline Banner (`F1`)**: Thanh trạng thái màu Đỏ / Vàng / Xanh theo số ngày còn lại tính bằng logic tất định.
- **NĐ 30/2020 Document Sheet (`F7`)**: Khổ giấy trắng `Noto Serif` có Quốc hiệu, Tiêu ngữ, bảng/trường thông tin đồng bộ thời gian thực và chân trang minh bạch AI; ẩn mọi chrome giao diện khi `@media print`.

## Do's and Don'ts
- **Do** đảm bảo tương phản WCAG AA ≥ 4.5:1 cho toàn bộ chữ, biểu tượng và trạng thái lỗi.
- **Do** dùng thẻ `<button>` cho mọi hành động và `<label htmlFor="...">` cho mọi ô nhập liệu.
- **Do** hỗ trợ phím `Escape` để đóng modal/drawer và hiện vòng `focus-visible` rõ ràng (`3px solid #0B4F8A`).
- **Don't** dùng màu tím, chữ neon, hay hiệu ứng chuyển động lộn xộn không do người dùng kích hoạt.
- **Don't** nhồi nhét mã kỹ thuật hoặc lỗi `500/502` vào luồng giao diện người dân; chỉ đặt dữ liệu JSON trong ngăn `Kiến trúc VNPT AI`.
- **Don't** để chữ ALL-CAPS dày đặc trên nhãn hoặc eyebrow.
