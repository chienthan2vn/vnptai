# BìnhDân-Gov — Web POC (React + Mock Data · Giao diện Tinh gọn)

> Bản thử nghiệm giao diện và luồng trải nghiệm (POC) chạy **hoàn toàn ở phía trình duyệt bằng dữ liệu giả lập**, đã được tinh gọn tối đa và dùng **1 nút `Hỏi trợ lý` duy nhất (Auto-Prompt · Zero-PII)**.

---

## 1. Yêu cầu & Cách chạy nhanh

**Yêu cầu:** Node.js ≥ 18 và npm.

```bash
cd web
npm install
npm run dev
```

Mở trình duyệt tại địa chỉ Vite in ra (mặc định `http://localhost:5173`, hoặc cổng kế tiếp nếu cổng đã bận).

```bash
npm test        # Chạy unit test Vitest (Anti-Scam, Traffic Light, TT 60, Zero-PII Assistant)
npm run build   # Kiểm tra TypeScript strict & build bản tĩnh vào web/dist/
npm run preview # Xem thử bản build tĩnh
```

---

## 2. Điểm mới: 1 nút `Hỏi trợ lý` duy nhất (Zero-PII)

- Không còn đặt hàng loạt nút `? Hỏi trợ lý` và nút mic rải rác cạnh từng ô biểu mẫu.
- Toàn ứng dụng chỉ có **1 nút nổi `Hỏi trợ lý` ở góc dưới bên phải**.
- Khi bạn mở hoặc gửi câu hỏi, frontend **chỉ gửi metadata cấu trúc không chứa thông tin cá nhân**:
  - `active_view` (đang ở bước nào)
  - `form_id` (đang mở mẫu nào)
  - `focused_field_id` (ô vừa chạm, chỉ gửi mã ID — **không gửi giá trị đã gõ**)
  - `flagged_field_ids` (các ô bị tô đỏ nếu đi từ nhánh Reject)
- Backend (`mockVnptAi.service.ts` giả lập) **tự nạp prompt hướng dẫn & căn cứ pháp lý**, tự định tuyến câu hỏi theo từ khóa (hoặc theo ô đang focus), rồi trả về giải thích bình dân kèm nút **Điền gợi ý** chạy cục bộ trên máy người dùng.
- Bạn có thể bấm **`Log AI`** ở header để kiểm tra trực tiếp payload có cờ `backend_prompt_loaded: true`, `pii_included: false`, `user_values_sent: false`.

---

## 3. Hướng dẫn bấm thử 4 kịch bản demo

Chọn trực tiếp từ menu **`Thử: KB0…`** trên header hoặc 4 nút pill ở trang chủ:

1. **`KB0 · Minh (24t)` — Làm mới hồ sơ (`Fast Mode`):** Tìm đúng mẫu *Đăng ký hộ kinh doanh* (tự hiển thị checklist giấy tờ kèm mục miễn TT 60/2026) → mở form → bấm nút nổi **`Hỏi trợ lý`** hỏi *"Bán cà phê ghi mã ngành số mấy?"* → nhận `5630` và bấm điền gợi ý.
2. **`KB1 · Bác Hùng (68t)` — Gỡ Reject ảnh chụp (`Chữ lớn / Voice-First`):** Tự bật giao diện chữ lớn → phân tích ảnh báo trả Sổ đỏ → thấy 2 ô tô đỏ trên đơn giải trình → chạm vào ô đang cần sửa để hiện nút **`Nói để điền ô này`** + vòng **Read-Back (`Đúng rồi` / `Nói lại`)**.
3. **`KB2 · Chị Hoa (38t)` — Gỡ Reject text copy (`TT 60/2026`):** Dán thông báo DVCQG đòi CT07 → hiện cảnh báo **Đèn Đỏ** + **Miễn nộp bản giấy theo Thông tư 60/2026/TT-BKHCN**.
4. **`KB3 · Ông Tư (72t)` — Chống lừa đảo (`F3 Anti-Scam`):** Tin nhắn đòi chuyển khoản 150.000đ phí xác minh → bật **Cảnh báo đỏ**, chặn bước điền/nộp phí và hỗ trợ **Nghe cảnh báo**.

---

## 4. Cấu trúc mã nguồn tinh gọn

```text
web/src/
├── App.tsx                                    # 5 màn hình chính + 1 nút Hỏi trợ lý nổi
├── index.css                                  # Token thiết kế, Chế độ Chữ lớn, @media print NĐ 30
├── types/domain.ts                            # TypeScript strict models
├── data/
│   ├── mockProcedures.ts                      # 3 mẫu thủ tục (Hộ KD, Sổ đỏ sáp nhập, Miễn TT 60)
│   └── mockScenarios.ts                       # 4 kịch bản demo (KB0–KB3)
├── services/
│   ├── mockVnptAi.service.ts                  # Mock AI + Zero-PII askUnifiedAssistant + Rules Engine
│   ├── mockVnptAi.service.test.ts             # Unit tests Vitest
│   └── documentExport.service.ts              # Xuất Word (.doc) NĐ 30/2020 & tóm tắt Zalo
├── hooks/
│   ├── useVoiceSpeech.ts                      # TTS (có fallback) + Push-to-Talk STT mock
│   └── useAppFlow.ts                          # State ứng dụng & single assistant state
└── components/
    ├── assistant/UnifiedAssistantDrawer.tsx   # Nút nổi + Ngăn Trợ lý duy nhất (Zero-PII)
    ├── layout/                                # TopHeader tối giản, ProgressStepper, Inspector
    ├── home/HomeView.tsx                      # 2 lối vào chính + 4 nút thử nhanh
    ├── intake/NewIntakeView.tsx               # Tìm mẫu + checklist giấy tờ tự động
    ├── reject/RejectIntakeView.tsx            # Đa định dạng + Anti-Scam + 3-Way Delta gọn
    ├── form/                                  # Biểu mẫu 1 cột sạch + EkycMockModal
    └── export/ReviewExportView.tsx            # Kiểm ảnh gọn + xem trước/xuất đơn NĐ 30/2020
```

> **Lưu ý:** Toàn bộ là dữ liệu công khai/giả lập chạy cục bộ trong trình duyệt, không lưu PII thật và không gọi API bên ngoài.
