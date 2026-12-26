# `BìnhDân-Gov` — Hồ sơ Quy hoạch Ý tưởng, Nghiên cứu & Kiến trúc (Idea 5 · Đề 04)

> **Tài liệu nội bộ để rà soát trước khi viết Proposal song ngữ Việt–Anh (Track 1 – The Dreamer, VNPT AI Hackathon 2026).**
> **Cập nhật:** 26/12/2026 (Bản cải biên 5 trụ cột cho **đa dạng người dân**) · **Đề bài:** `04` — Cơ quan nhà nước (tăng năng suất xử lý hồ sơ, minh bạch, cải thiện sự hài lòng người dân).

---

## 1. Elevator Pitch (Tóm tắt 1 đoạn)

> **Tagline:** *“Nói mong muốn — Tìm đúng mẫu — Điền dễ hiểu — Gỡ sạch thiếu sót khi bị trả hồ sơ”.*

**`BìnhDân-Gov`** là **Trợ lý Hành chính Bình dân Đa phương thức (Text + Voice 3 miền)** dành cho **mọi công dân** — từ người trẻ, nhân viên văn phòng, chủ hộ kinh doanh nhỏ bận rộn đến **14,2–16,5 triệu người cao tuổi & nhóm yếu thế** — thông qua **2 chế độ giao diện tự thích ứng (`SmartUX`: *Chế độ Nhanh* & *Chế độ Bình Dân / Voice-First*)**. Khác với chatbot tra cứu thủ tục chỉ trả về đoạn luật khô khan (đã có trên VNeID, iHanoi, VNPT SmartBot), `BìnhDân-Gov` khép kín **5 trụ cột thực chiến**: **(1) Đọc mong muốn đời thường** → **(2) Tìm đúng tài liệu/mẫu biểu cần điền & kiểm tra miễn nộp theo TT 60/2026** → **(3) Mở biểu mẫu điền trực tiếp trên màn hình + nút Chatbot `? Hỏi trợ lý` ngay cạnh từng trường thông tin** để tra cứu & giải thích bình dân kèm ví dụ (hỗ trợ cả gõ/Voice & `VNPT eKYC` tự điền) → **(4) Khi bị reject (ảnh chụp, text copy, PDF), truy xuất 3 chiều chỉ rõ thiếu sót ngay trên trường sai & giúp sửa để nộp lại** → **(5) Hỗ trợ Voice tiếng Việt 3 miền xuyên suốt**. Khai thác đồng bộ **5 công nghệ lõi VNPT AI** (`SmartReader`, `SmartBot`, `SmartVoice`, `VNPT eKYC`, `SmartUX`).

---

## 2. Bản đồ bộ tài liệu trong `plan/`

| Tệp | Vai trò | Khi nào nên đọc |
| :--- | :--- | :--- |
| [00-README-tong-quan.md](file:///home/merlin/project/vnptai/plan/00-README-tong-quan.md) | Trang chủ điều hướng, Elevator Pitch, **5 Core Claims**, Map Rubric 100đ & Quyết định cần chốt | Đọc đầu tiên (3 phút) |
| [01-nghien-cuu-va-chong-trung-lap.md](file:///home/merlin/project/vnptai/plan/01-nghien-cuu-va-chong-trung-lap.md) | Kiểm toán 6 hệ thống "Vùng Đỏ" Việt Nam 2024–2026, nghiên cứu 6 mô hình quốc tế, ma trận khác biệt ≥ 30% (12 năng lực) & TAM–SAM–SOM cho toàn dân | Khi kiểm tra chống trùng lặp & lấy dẫn chứng Mục 1.3, 2.2, 3.1, 3.2 |
| [02-claim-y-tuong-va-tinh-nang.md](file:///home/merlin/project/vnptai/plan/02-claim-y-tuong-va-tinh-nang.md) | Giải phẫu 5 Core Claims, 4 câu hỏi "Bát phở nóng", **4 Personas đa dạng**, luồng 5 trụ cột (Mermaid), đặc tả **8 tính năng (`F0`–`F7`)** & 4 kịch bản demo đa đối tượng | Khi chốt phạm vi sản phẩm & tính năng cốt lõi |
| [03-kien-truc-vnpt-ai-va-mvp.md](file:///home/merlin/project/vnptai/plan/03-kien-truc-vnpt-ai-va-mvp.md) | Kiến trúc tối đa hóa **5+2 API VNPT AI**, **Tech Stack 7 tầng (Docker-ready)**, **Interactive Form + Per-Field Chatbot API**, ma trận tuân thủ BTC, **8 KPI** & MVP 4 ngày | Khi rà tính khả thi kỹ thuật, tech stack, license OSS & rủi ro |

---

## 3. Tóm tắt 5 Core Claims (Trụ cột lập luận của `BìnhDân-Gov`)

| Mã | Claim (Tuyên bố cốt lõi) | Bằng chứng / Cơ sở chính | Mục Rubric ăn điểm |
| :-: | :--- | :--- | :--- |
| **C1** | **Khép kín toàn vòng đời nộp hồ sơ (5 trụ cột — không lặp chatbot tra cứu):** Nối liền **Đọc mong muốn → Tìm đúng mẫu & sàng lọc giấy → Điền trực tiếp trên biểu mẫu kèm nút Chatbot giải nghĩa cạnh từng trường → Truy xuất khắc phục khi bị reject đa định dạng (ảnh/text/PDF)**. | VNeID, SmartBot, Smart Kiosk dừng ở trả text tra cứu hoặc nhắc trạng thái thụ động; chưa có sản phẩm nào làm *Direct Editable Form + Per-Field Contextual Chatbot* + *Multi-Format Rejection Delta Retrieval*. | **1.1, 1.3, 3.1, 3.2** (25đ) |
| **C2** | **Thiết kế Phổ quát cho Đa dạng Người dân (`Universal Design`):** Một lõi AI phục vụ cả người trẻ/đi làm/hộ kinh doanh (gõ/chọn nhanh) lẫn **14,2–16,5 triệu người cao tuổi & người giọng địa phương** (Voice-First 3 miền, chữ lớn, Read-Back). | Tận dụng trực tiếp `SmartUX` (2 chế độ *Fast Mode* & *Voice-First Accessible Mode*) + nghiên cứu *India Bhashini / Samadhan Didi* & *CHI 2026*. | **1.2, 2.1, 2.2, 2.3** (20đ) |
| **C3** | **Truy xuất 3 chiều chống ảo giác & Lá chắn an toàn:** Khi bị reject hoặc khi người dùng bấm hỏi cạnh 1 trường, hệ thống truy xuất **kho quy định/mẫu biểu gốc** (& hồ sơ trước đó) để trả lời đúng căn cứ; hạn chót & miễn giấy tờ (TT 60/2026) chạy bằng code tất định; có **Anti-Scam Shield**. | Chuẩn *AWS Automated Reasoning (arXiv:2511.09008)*, *ELGEPA (KI 2025)*, *UK Citizens Advice*; bám **Thông tư 60/2026/TT-BKHCN**. | **4.2, 4.3, 6.2** (25đ) |
| **C4** | **Đầu ra “bát phở nóng ăn ngay” — điền thẳng trên biểu mẫu:** Người dùng **điền trực tiếp trên form tương tác** (có thể bấm nút Chatbot ngay cạnh ô khó hiểu để hỏi & xem ví dụ đời thường, hoặc quét CCCD `eKYC` tự điền), xuất ngay file `.docx`/`.pdf` chuẩn NĐ 30/2020 & kiểm định ảnh tránh reject lần 2. | Triết lý BGK UX Nguyễn Huy Hoàng (*“bán bát phở nóng, đừng bán thịt sống”*) + mô hình *mRelief* (pre-check ảnh) & *KlarText* (sinh văn bản phản hồi). | **2.1, 3.2, 5.1, 5.3** (20đ) |
| **C5** | **Khai thác sâu & khớp 100% giới hạn thật của hệ sinh thái VNPT AI:** Phối hợp hữu cơ **5 công nghệ lõi** (`SmartReader`, `SmartBot`, `SmartVoice`, `VNPT eKYC`, `SmartUX`) + lộ trình mở rộng sang `vnSocial` & `GenAI ROBOT`. | Tuân thủ 100% xác nhận BTC trên Telegram (#1039, #1287, #1289) & 7 buổi Training Week (batch STT ≤ 250MB, cache TTS, JSON validate/retry, hash eKYC 5–7 ngày). | **4.1, 4.2, 5.2, 6.1** (30đ) |

---

## 4. Ma trận bao phủ Tiêu chí chấm điểm Vòng 1 (100 điểm · ngưỡng Top 20 ≥ 70đ)

| Nhóm tiêu chí (Trọng số) | Cách `BìnhDân-Gov` ăn điểm tối đa | Tài liệu đối chiếu |
| :--- | :--- | :--- |
| **1. Tính phù hợp (20đ)** | Bám sát Đề 04; **4 Personas đa dạng** (người trẻ/chủ hộ KD, người cao tuổi, Tổ CN số, cán bộ Một cửa); số liệu DVCQG PAKN & dân số già hóa. | `01` §4, `02` §2–§3 |
| **2. Giá trị đề xuất & Tiềm năng (15đ)** | Tác động toàn dân + hòa nhập số; bảng ước tính **TAM–SAM–SOM mở rộng cho mọi công dân làm TTHC** (với người cao tuổi là phân khúc hưởng lợi sâu nhất). | `01` §4, `02` §1 |
| **3. Tính đổi mới sáng tạo (15đ)** | Kiểm toán 6 hệ thống VN 2024–2026 + ma trận 12 năng lực → chứng minh **khác biệt 10/12 (≈ 83%) tổ hợp cốt lõi** (vượt xa ngưỡng 30%). | `01` §1–§3 |
| **4. Phương pháp AI (25đ — cao nhất)** | Kiến trúc lai *Intake + Direct Form & Per-Field Contextual RAG Chatbot + 3-Way Retrieval Delta + Rules-as-Code + Push-to-Talk Voice + Read-Back*; **8 KPI** đo lường rõ. | `03` §1–§4 |
| **5. Thiết kế & Kiến trúc (15đ)** | Giao diện 2 chế độ `SmartUX` (*Fast* / *Voice-First*), **biểu mẫu điền trực tiếp + nút Chatbot cạnh từng ô**, 8 tính năng (`F0`–`F7`), sơ đồ Mermaid, MVP 4 ngày gọn. | `02` §4–§5, `03` §2, §5 |
| **6. Khả thi & Quản trị rủi ro (10đ)** | Dữ liệu giả lập/công khai hợp pháp, chống ảo giác bằng trích dẫn nguồn gốc, chống lừa đảo giả mạo & nhãn minh bạch AI *(phần chi tiết bảo vệ dữ liệu cá nhân bổ sung sau)*. | `03` §6 |

---

## 5. Checklist 4 điểm cần bạn chốt trước khi xuất Proposal song ngữ

- [ ] **Quyết định 1 — Tên sản phẩm (tránh nhầm với cổng học `binhdanhocvuso.gov.vn`):** Giữ **`BìnhDân-Gov`** *(ghi rõ tinh thần phổ cập dễ hiểu cho mọi tầng lớp)* hay đổi sang **`DânHiểu-Gov`** / **`GầnDân AI`** / **`MộtCửa-DễHiểu`**?
- [ ] **Quyết định 2 — Phạm vi thủ tục mẫu trong MVP 4 ngày:** Chốt **2–3 bộ mẫu biểu thật** có sẵn form công khai trên DVCQG để điền từng ô & test reject *(đề xuất: Đăng ký hộ kinh doanh cá thể, Cấp đổi sổ đỏ/Đất đai sau sáp nhập, Trợ cấp người cao tuổi — đại diện đủ 3 nhóm đối tượng đa dạng)*.
- [ ] **Quyết định 3 — Phạm vi API trong MVP 4 ngày:** Giữ **4 API REST lõi** (`SmartReader`, `SmartBot`, `SmartVoice`, `VNPT eKYC`) + `SmartUX` *(fallback CSS 2 chế độ *Fast Mode* / *Senior Voice-First Mode* nếu SDK chưa kịp cấu hình)*?
- [ ] **Quyết định 4 — Định dạng nộp Vòng 1 trước 23:59 tối nay (26/12):** Xuất **1 file song ngữ** hay **2 file tách riêng (`.docx` VI + `.docx` EN)** + kèm slide tóm tắt (`.pptx`)? *(Lưu `.docx` chuẩn bằng Microsoft Word để tránh lỗi upload).*
