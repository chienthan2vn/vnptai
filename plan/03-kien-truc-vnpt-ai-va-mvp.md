# 03 — Kiến trúc Tối đa hóa API VNPT AI, Tuân thủ Giới hạn & Kế hoạch MVP 4 Ngày

> **Mục tiêu tài liệu:** Chứng minh **Tiêu chí 4 (Phương pháp AI — 25đ)**, **Tiêu chí 5 (Kiến trúc & MVP — 15đ)** và **Tiêu chí 6 (Dữ liệu, Rủi ro & Tuân thủ — 10đ)** — tối đa hóa **5 công nghệ lõi + 2 mở rộng** của VNPT AI đúng 100% giới hạn kỹ thuật thật BTC xác nhận.

---

## 1. Chiến lược Tối đa hóa Hệ sinh thái VNPT AI (2 Tầng · Không nhồi nhét)

> **Nguyên tắc BTC (Telegram #1289):** Thể lệ *không cộng điểm theo số lượng API*, mà chấm **lựa chọn công nghệ có cơ sở, phối hợp hợp lý và đo được hiệu quả**. Mỗi công nghệ VNPT AI dưới đây giữ **1 mắt xích bắt buộc, không thể thay thế**:

### Tầng 1 — 5 Công nghệ Lõi trong Sản phẩm (`Core Architecture`)

| # | Công nghệ VNPT AI | Vai trò cụ thể không thể thiếu | Dùng trong tính năng | MVP 4 ngày Vòng 2? |
| :-: | :--- | :--- | :--- | :-: |
| **1** | **`SmartReader`** *(OCR & bóc tách tài liệu)* | Đọc ảnh chụp/PDF **thông báo reject**, **xấp giấy tờ ở nhà (triage đăng ký mới)** và **ảnh giấy bổ sung** (đa trang, ≤ 5.000 trang/file); trả vị trí dòng chữ + confidence để gắn trích dẫn & check mờ/mất góc. | `F0`, `F1`, `F3`, `F6` | **✅ Có (Lõi)** |
| **2** | **`SmartBot`** *(RAG + LLM + Agentic Flowise)* | Kho tri thức **mẫu biểu + hướng dẫn từng trường + luật** (TT 60/2026, NĐ 30/2020, địa giới sau sáp nhập); **hiểu mong muốn → tìm đúng mẫu (`Intake`)**; **Chatbot ngữ cảnh cạnh từng ô** *(nhận `form_id + field_id + câu hỏi` → tra cứu & giải thích bình dân kèm ví dụ)*; **truy xuất 3 chiều chỉ rõ thiếu sót (`Delta`)**. | `F0`, `F1`, `F2`, `F3`, `F4` | **✅ Có (Lõi)** |
| **3** | **`SmartVoice`** *(STT batch + TTS + Tóm tắt)* | **STT batch** tiếng Việt 3 miền (MP3 ≤ 250MB) nhận mong muốn & câu trả lời từng ô; **TTS** 3 miền (MOS ~3,8/4) đọc hướng dẫn bình dân, cảnh báo lừa đảo & Read-Back; **Tóm tắt hội thoại** tạo phiếu bàn giao 1 trang. | `F0`, `F1`, `F3`, `F4`, `F5`, `F7` | **✅ Có (Lõi)** |
| **4** | **`VNPT eKYC`** *(OCR CCCD + Liveness 2D)* | Quét CCCD tự động điền họ tên, số CCCD, ngày sinh, địa chỉ (**~99%**) vào thẳng biểu mẫu mới/đơn giải trình; `Liveness Face 2D` + `Compare Face` xác thực khi cần chống mạo danh. | `F0`, `F4`, `F7` | **✅ Có (Lõi / Tùy chọn an toàn)** |
| **5** | **`SmartUX`** *(SDK thích ứng giao diện)* | **Chìa khóa phục vụ đa dạng người dân:** Tự động thích ứng **2 chế độ giao diện** — *Fast Mode* (gọn, nhanh cho người trẻ/đi làm/hộ KD) & *Voice-First Accessible Mode* (chữ lớn ≥20px, nút ≥56px cho người cao tuổi/yếu thế). | `F0`, `F5` | **⚠️ Tích hợp SDK nếu kịp; fallback CSS 2 chế độ** |

### Tầng 2 — Lộ trình Mở rộng Quy mô Quốc gia (`Post-MVP Scale`)

| # | Công nghệ VNPT AI | Vai trò khi mở rộng triển khai thực tế sau Hackathon |
| :-: | :--- | :--- |
| **6** | **`vnSocial`** *(Trending + Sentiment Analysis API)* | Gom & phân tích phản ánh theo địa phương/thủ tục → chỉ ra *“Top 3 biểu mẫu khó hiểu / lý do reject lặp lại nhiều nhất”* để cơ quan nhà nước sửa quy trình. |
| **7** | **`GenAI ROBOT`** *(Orion Star / Agent OS 0.4.7)* & **VNPT Smart Kiosk** | Nhúng `BìnhDân-Gov` vào **Ki-ốt thông minh Một cửa (NĐ 309/2026)** & Robot đón tiếp tại 6 trung tâm HCC — tự động bàn giao ngữ cảnh đã điền/giải mã cho cán bộ quầy tiếp nhận. |

### 1.4. Tech Stack Chi tiết theo 7 Tầng (MVP 4 ngày → Production · Sạch License)

| Tầng | Công nghệ / Thư viện | License | Vai trò & Lý do chọn cho MVP 4 ngày |
| :--- | :--- | :--- | :--- |
| **1. Frontend** *(Web/PWA · Kiosk-ready)* | **Next.js** (React + TypeScript), **Tailwind CSS**, Web Audio / `MediaRecorder` API, **`VNPT SmartUX SDK`** | MIT *(SDK theo quy định BTC)* | Dựng nhanh 2 chế độ giao diện (**Fast Mode** & **Voice-First Mode** chữ ≥20px, nút ≥56px); ghi âm Push-to-Talk MP3 batch (≤ 250MB); chạy mượt trên điện thoại lẫn màn hình Ki-ốt. |
| **2. Backend & AI Orchestration** | **Python 3.11+**, **FastAPI**, **Pydantic v2**, **`httpx`** (async), **LangGraph** *(hoặc Python FSM thuần)* | PSF / MIT | Điều phối async tốc độ cao tới nhiều API VNPT AI; ép luồng FSM tất định 5 trụ cột; **Pydantic validator + auto-retry (max 2 lần)** chặn lỗi format JSON (&lt;5%) từ `SmartBot`. |
| **3. VNPT AI Sovereign Core** | **`SmartReader`**, **`SmartBot`** *(RAG + Flowise Agentic)*, **`SmartVoice`** *(STT/TTS/Tóm tắt)*, **`VNPT eKYC`**, **`SmartUX`** *(mở rộng: `vnSocial`, `GenAI ROBOT`)* | Cấp theo thể lệ VNPT AI Hackathon 2026 | Giữ vai trò lõi chủ quyền Việt Nam (hiểu tiếng Việt 3 miền, luật VN, OCR tới 5.000 trang, eKYC ~99%). |
| **4. Xử lý Tài liệu & Tự điền Mẫu biểu** | **`python-docx`**, **`pypdf` + `ReportLab`**, **`Pillow`** | MIT / BSD-3 / HPND | **Form Field Filler** điền thẳng vào mẫu `.docx` chuẩn NĐ 30/2020; gộp & nén PDF tránh timeout DVCQG (tránh `PyMuPDF` AGPL-3.0); resize Full HD cho `eKYC` & pre-check ảnh cơ bản. |
| **5. Dữ liệu & Cache** | **PostgreSQL** *(kho mẫu biểu, hướng dẫn trường, luật)*, **Valkey / Redis** *(session + TTS cache)* | PostgreSQL / BSD-3 | Lưu cấu trúc mẫu biểu, kho tri thức giải thích từng trường, luật TT 60/2026 & bảng sáp nhập. Redis giữ session hội thoại và **pre-cache audio TTS cố định** (giảm 50–70% quota). *(Chi tiết bảo mật dữ liệu cá nhân thiết kế ở giai đoạn sau).* |
| **6. Kiểm thử & Đo lường KPI** | **`pytest`**, Structured JSON Logging | MIT | Chạy tự động bộ **Ground Truth** (15 tình huống intake, 15 bộ ảnh xấp giấy, 20 thông báo reject ảnh/text/PDF) & đo độ chính xác/độ trễ. |
| **7. Đóng gói & Triển khai** | **Docker & Docker Compose** *(HTTPS reverse proxy)* → sẵn sàng **VNPT Cloud** | Apache-2.0 | Khớp định hướng Training Week API LLM (đóng gói nộp Docker cho Track 1); tách riêng biến môi trường `VNPT_TTS_*` vs `VNPT_STT_*`, chạy 1 lệnh `docker compose up` là tái lập được ngay. |

---

## 2. Sơ đồ Kiến trúc Hệ thống & Luồng Dữ liệu

```mermaid
flowchart LR
    subgraph Client["Giao diện Đa đối tượng (Web / PWA · Kiosk-ready)"]
        UX["SmartUX Adaptive UI\n(Fast Mode / Voice-First Mode)"]
        FORM_UI["Biểu mẫu Điền trực tiếp\n+ Nút ? Hỏi trợ lý cạnh từng ô"]
        DRAWER["Ngăn Chatbot Ngữ cảnh\n(gửi form_id + field_id + câu hỏi)"]
        IN_MM["Đầu vào Đa phương thức\n(Text / Copy DVCQG / Ảnh / PDF)"]
        MIC["Push-to-Talk Recorder\n(MP3 15–30s/lượt)"]
    end

    subgraph Backend["Backend Orchestrator (FastAPI)"]
        FSM["FSM & Form Context Router\n• Intake & Tìm mẫu\n• Per-Field Chatbot Handler\n• Multi-Format Reject"]
        DELTA["3-Way Retrieval & Rules Engine\n• Thông báo ↔ Luật/Mẫu ↔ Hồ sơ\n• Hạn chót, TT 60/2026, Anti-Scam"]
        VAL["JSON Validator & Auto-Retry\n(Pydantic · tối đa 2 lần)"]
        CACHE["TTS Prompt Cache\n(Lưu sẵn câu thoại cố định)"]
        FILL["Form Field Filler & Packager\n(python-docx / ReportLab NĐ 30/2020)"]
    end

    subgraph VNPT["Hệ sinh thái API VNPT AI (Lõi chủ quyền)"]
        SR["SmartReader API\n(OCR PDF ≤ 5.000 trang,\nvị trí chữ + confidence)"]
        SB["SmartBot API\n(RAG Mẫu biểu, Trường & Luật\n3 mức model / Agentic)"]
        SV["SmartVoice API\n(STT batch ≤ 250MB,\nTTS 3 miền, Tóm tắt)"]
        EK["VNPT eKYC API\n(Add File→hash, OCR CCCD,\nLiveness 2D, Compare Face)"]
    end

    IN_MM --> FSM
    MIC --> SV
    UX <--> FORM_UI
    FORM_UI <-->|Click nút ? cạnh trường| DRAWER
    DRAWER --> FSM
    FORM_UI --> FSM
    FSM --> SR
    FSM --> EK
    SR --> DELTA
    DELTA --> SB
    SB --> VAL --> FSM
    SV --> FSM
    FSM --> CACHE --> SV
    FSM --> FILL --> FORM_UI
```

---

## 3. Ma trận Tuân thủ 100% Giới hạn Kỹ thuật Thực tế của BTC

> Mọi giới hạn kỹ thuật BTC đã xác nhận trên Telegram (#1039, #1287, #1289) và 7 buổi Training Week đều được thiết kế giải pháp vòng (*workaround*) rõ ràng ngay trong kiến trúc:

| API VNPT AI | Giới hạn thực tế đã xác nhận | Cách `BìnhDân-Gov` xử lý an toàn trong thiết kế |
| :--- | :--- | :--- |
| **`SmartVoice STT`** | **Không** WebSocket streaming, **không** diarization, **không** phân tích cảm xúc, **chỉ Tiếng Việt**; file MP3 ≤ 250MB (~2h); mic **&lt; 30cm** mới chính xác (~95%). | **Push-to-Talk ghi âm theo lượt** (15–30s MP3/lượt, 1 người nói, không cần diarization/WebSocket) + nhắc bằng giọng đọc đưa mic gần miệng. |
| **`SmartVoice TTS`** | **Không** streaming; **không** VAD/barge-in; có **daily quota**; **token riêng** với STT. | **Pre-cache toàn bộ câu thoại cố định** (chào, hướng dẫn từng ô mẫu, cảnh báo lừa đảo) giảm 50–70% lượt gọi. Tách cứng `VNPT_TTS_*` vs `VNPT_STT_*`. |
| **`SmartBot` (LLM)** | Chỉ nhận **Text**; **không JSON Mode gốc** (&gt;95% đúng, &lt;5% lỗi); Thẻ API chỉ `POST`; context **~65K tokens** (giảm khi bật 5 lượt lịch sử); không seed/cache; `temperature` ~0.7 cố định ở bản cơ bản. | OCR qua **`SmartReader` trước** rồi mới đưa text sang `SmartBot`. Tắt streaming + prompt ngoặc vuông `[...]` + **Pydantic validator & auto-retry (tối đa 2 lần)**. Ngày hạn chót/TT 60 chạy bằng **Python tất định**. Dùng **Agentic Flowise** khi cần hạ `temperature` (~0.1–0.2) & đẩy cặp Q&amp;A chuẩn vào Ngân hàng dữ liệu làm cache. |
| **`VNPT eKYC`** | Bắt buộc **`Add File → hash`** (TTL **5–7 ngày**); web dùng **Liveness 2D**; phân biệt `Compare Face` vs `Compare General`; `crop_param=0,0` cho ảnh đã cắt sát; Token mức 2/3 an toàn hơn mức 1. | Wrapper `ekyc_client`: lấy access token **mức 2/3** (`Authorization` header) → upload ảnh Full HD nhận `hash` → **tái dùng `hash` mặt trước** cho `Compare Face` → cảnh báo upload lại nếu hết TTL. |
| **`SmartUX`** | **Không có REST API riêng** (chỉ cấp tài khoản + SDK web/app). | Tích hợp SDK ở tầng Client Web/PWA để bật 2 chế độ *Fast / Voice-First*; MVP 4 ngày kèm sẵn fallback CSS 2 chế độ để không trễ tiến độ. |

---

## 4. Bộ 8 Chỉ số & Phương pháp Đánh giá Chất lượng AI (Map Mục 4.3 — 5đ)

| # | Chỉ số đo lường (KPI) | Phương pháp kiểm thử (Ground Truth) | Mục tiêu chất lượng |
| :-: | :--- | :--- | :--- |
| **1** | **Chọn đúng mẫu biểu & ánh xạ trường** *(Form Selection & Field-Mapping Accuracy)* | Kiểm thử **15 tình huống mong muốn đời thường** (text & voice) trên bộ 3 thủ tục mẫu → kiểm tra chọn đúng mẫu và điền đúng ô. | **≥ 92%** chọn đúng mẫu & ánh xạ đúng ô |
| **2** | **Sàng lọc xấp giấy đang có (`F0` Triage)** | Kiểm thử **15 bộ ảnh xấp giấy** (đủ/thiếu/lệch địa giới/mờ). | **≥ 90%** phân loại đúng tờ dùng được/thiếu/sai |
| **3** | **Trích xuất thiếu sót Reject đa định dạng (`F1` Delta F1)** | Gắn nhãn **20 thông báo reject giả lập** (10 ảnh chụp, 5 text copy, 5 PDF; kèm 5 mẫu giả mạo). | **F1 ≥ 92%**; hạn chót đúng **100%** (Rules-as-Code) |
| **4** | **Tỷ lệ gắn trích dẫn gốc** *(Citation Grounding Rate)* | Đối chiếu mọi lời giải thích/hướng dẫn ô với đoạn gốc từ `SmartReader` hoặc kho mẫu biểu. | **100%** ý chính có nút xem nguồn gốc |
| **5** | **Phát hiện thông báo giả mạo (`F3` Anti-Scam Recall)** | Test trên 5 mẫu giả (STK cá nhân, link lạ, phí xác minh) & 15 mẫu thật. | **Recall = 100%**; False Positive ≤ 10% |
| **6** | **Độ hợp lệ JSON đầu ra** *(Structured Validity)* | Chạy 50 lượt `SmartBot` liên tiếp qua Prompt + Pydantic retry. | **≥ 99,5%** hợp lệ (từ &gt;95% gốc) |
| **7** | **Độ hiểu của người dùng đa lứa tuổi** | Cho **10–15 người** (cả người trẻ *Fast Mode* lẫn người cao tuổi *Voice-First*) thử 1 kịch bản. | **≥ 85%** hiểu đúng ngay lần đầu; **100%** đơn Voice qua Read-Back |
| **8** | **Thời gian phản hồi đầu–cuối** *(Latency)* | Đo từ lúc bấm gửi ảnh/text/ghi âm đến khi trả kết quả/phát tiếng. | Text: **≤ 3–4s**; ảnh/PDF: **≤ 5–8s**; voice lượt ngắn: **≤ 3–5s** |

---

## 5. Phạm vi & Kế hoạch Triển khai MVP 4 Ngày Vòng 2 (30/12 – 02/01)

### 5.1. Cắt gọt thông minh (Trong MVP vs Để sau Vòng 2)

| ✅ LÀM TRONG 4 NGÀY VÒNG 2 (Đủ 5 trụ cột, chạy mượt) | 🚫 ĐỂ SAU VÒNG 2 (Post-MVP Roadmap) |
| :--- | :--- |
| **Intake & Tìm mẫu (`F0`):** Nói/gõ mong muốn → chọn đúng **2–3 mẫu biểu tiêu biểu** (VD: ĐK hộ kinh doanh, Sổ đỏ sau sáp nhập, Trợ cấp người cao tuổi) + sàng lọc xấp giấy mẫu | Phủ toàn bộ 1.800+ TTHC toàn quốc & phân tích diện rộng bằng `vnSocial` |
| **Biểu mẫu điền trực tiếp + Nút Chatbot cạnh từng trường (`F4`):** Điền thẳng trên màn hình, click nút `? Hỏi trợ lý` cạnh ô bất kỳ để mở Chatbot đã gắn ngữ cảnh tra cứu RAG + CCCD `VNPT eKYC` tự điền + xuất file `.docx`/`.pdf` thật | Tích hợp trực tiếp Cổng DVCQG / VNeID / iGate sản xuất |
| **Gỡ Reject đa định dạng (`F1`–`F3`):** Nhận **Ảnh chụp + Text copy + PDF**, truy xuất 3 chiều tô đỏ ô sai/thiếu trên form + Đèn giao thông hạn chót + check **TT 60/2026** + **Anti-Scam** | Tích hợp phần cứng `GenAI ROBOT` Orion Star tại sảnh |
| **Voice 3 miền & `SmartUX` 2 chế độ (`F5`):** *Fast Mode* + *Voice-First Mode*, Read-Back, TTS cache | Hỗ trợ đa ngôn ngữ dân tộc thiểu số / tiếng Anh |
| **Pre-Check ảnh (`F6`) & Gói bàn giao 1 trang (`F7`)** | Thanh toán lệ phí / chữ ký số SmartCA trực tiếp |

### 5.2. Lịch triển khai 4 ngày & Kịch bản Demo 2 màn hình
- **Ngày 1 (30/12):** Nhận API Key VNPT AI, dựng wrapper chuẩn (`SmartReader`, `SmartBot`, `SmartVoice` tách token TTS/STT, `VNPT eKYC` token mức 2/3), nạp kho mẫu biểu + luật TT 60/2026 + 20 mẫu reject giả lập (ảnh/text/PDF).
- **Ngày 2 (31/12):** Code backend FastAPI (FSM 5 trụ cột, 3-Way Retrieval Delta, Rules Engine hạn chót & Anti-Scam, Pydantic retry, TTS prompt cache, **Form Field Filler** `.docx`/`.pdf` chuẩn NĐ 30/2020).
- **Ngày 3 (01/01):** Dựng giao diện Web/PWA 2 chế độ (**Fast Mode** & **Voice-First Mode** — **biểu mẫu điền trực tiếp + ngăn Chatbot `? Hỏi trợ lý` cạnh từng ô**, Push-to-Talk, Read-Back, thanh tiến trình bình dân). Ghép end-to-end 4 kịch bản demo.
- **Ngày 4 (02/01):** Kiểm thử 10–15 người thật + bộ Ground Truth; ghi KPI lên dashboard; quay video demo & viết thuyết minh MVP song ngữ VI–EN.
- **Mẹo Demo Chung kết (học từ quán quân 2025):** Dùng **2 màn hình song song** — *Màn hình 1:* Điện thoại người dân dùng *Fast Mode* hoặc *Voice-First* → *Màn hình 2:* File `.docx`/`.pdf` đã điền chuẩn thể thức + log truy xuất 3 chiều & trích dẫn nguồn hiện lên theo thời gian thực.

---

## 6. Tính khả thi Dữ liệu & Quản trị Rủi ro (Map Mục 6.1 & 6.2 — 10đ)

### 6.1. Nguồn dữ liệu hợp pháp
- **Không dùng hồ sơ thật chưa được phép.** Dùng văn bản pháp luật & biểu mẫu công khai trên DVCQG (NĐ 30/2020, TT 60/2026), **20 thông báo reject giả lập** (ảnh/text/PDF từ mô-típ PAKN DVCQG), **15 bộ ảnh giấy tờ giả lập**, và CCCD mẫu công khai.

### 6.2. Bảo vệ dữ liệu & Minh bạch AI *(chi tiết sẽ bổ sung sau)*
- Thiết kế bảo mật dữ liệu cá nhân (PII / tuân thủ Nghị định 13/2023/NĐ-CP) sẽ được đặc tả sâu ở giai đoạn tiếp theo. Trước mắt giữ 2 nguyên tắc nền: chỉ dùng **dữ liệu công khai/giả lập** khi phát triển & luôn gắn nhãn *“Bản nháp do AI hỗ trợ — không thay thế quyết định/tư vấn pháp lý chính thức”*.

### 6.3. Sổ đăng ký Rủi ro chính & Biện pháp giảm thiểu

| Rủi ro | Mức độ | Biện pháp phòng ngừa & xử lý dự phòng |
| :--- | :-: | :--- |
| **Hallucination pháp lý / hướng dẫn sai ô** | 🔴 Cao | Grounded RAG trên kho mẫu biểu gốc + **trích dẫn span bắt buộc** + hạn chót/TT 60 bằng Python tất định + Human-in-the-Loop. |
| **ASR nghe sai giọng cao tuổi / phương ngữ** | 🔴 Cao | Push-to-Talk từng câu ngắn + **vòng Read-Back** + 2 nút `ĐÚNG RỒI / NÓI LẠI` (lỗi 2 lần → gợi ý gõ tay hoặc gửi người thân/Tổ CN số). |
| **Tin nhầm thông báo reject giả mạo** | 🔴 Cao | **F3 Anti-Scam Shield** chạy trước bước truy xuất khắc phục; quét đa lớp (regex STK cá nhân + domain + LLM ngữ cảnh); ưu tiên Recall = 100%. |
| **Chọn sai mẫu biểu khi mong muốn mơ hồ** | 🟡 Vừa | FSM bắt buộc hỏi 2–3 câu làm rõ nếu độ tin cậy &lt; 0.8 trước khi mở mẫu; hiển thị tóm tắt 1 dòng để người dùng bấm xác nhận. |
| **Hết daily quota TTS / dùng nhầm token** | 🟡 Vừa | **Pre-cache 100% câu thoại cố định**; tách biến `VNPT_TTS_*` vs `VNPT_STT_*`; luôn có văn bản chữ lớn làm fallback. |
| **Lỗi JSON sai định dạng (&lt;5%) từ `SmartBot`** | 🟡 Vừa | Non-streaming, prompt chặt + **Pydantic validator + auto-retry tối đa 2 lần**; fallback thông báo tiếng Việt thân thiện (không hiện mã `500/502`). |
