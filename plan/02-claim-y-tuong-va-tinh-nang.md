# 02 — Làm rõ Claims, Ý tưởng, Personas Đa Dạng, Luồng 5 Trụ Cột & Đặc tả Tính năng (`BìnhDân-Gov`)

> **Mục tiêu tài liệu:** Hiện thực hóa trọn vẹn **5 trụ cột** (*Đọc mong muốn → Tìm đúng mẫu → Hướng dẫn điền không hàn lâm → Truy xuất khắc phục khi bị reject đa định dạng → Hỗ trợ Voice xuyên suốt*) cho **đa dạng người dân** qua 8 tính năng (`F0`–`F7`) & 4 kịch bản demo.

---

## 1. Năm Core Claims & Cơ chế chứng minh (Claim → Proof)

| Mã | Claim (Phát biểu rõ ràng, đo được) | Vì sao ăn điểm BGK? | Cách `BìnhDân-Gov` chứng minh / thực thi |
| :-: | :--- | :--- | :--- |
| **C1** | **Khép kín 5 trụ cột thực thi (không lặp chatbot tra cứu chữ):** Kết nối liền mạch *Đọc mong muốn đời thường → Tìm đúng mẫu biểu & sàng lọc giấy → Mở biểu mẫu điền trực tiếp kèm nút Chatbot giải nghĩa cạnh từng ô → Truy xuất khắc phục khi bị reject đa định dạng (ảnh/text/PDF) → Voice 3 miền*. | Thoát hoàn toàn “Vùng Đỏ” VNeID/SmartBot/iHanoi; chứng minh **khác biệt ~83%** (Mục 3.1–3.2). | Màn hình chính tối giản **2 lối vào rõ rệt**: `LÀM HỒ SƠ MỚI` (chế độ *Tìm mẫu → Biểu mẫu điền trực tiếp*) và `SỬA HỒ SƠ BỊ TRẢ` (chế độ *Reject Multi-Format → 3-Way Delta*). |
| **C2** | **Thiết kế Phổ quát cho Đa dạng Người dân (`Universal Design`):** Phục vụ đồng thời người trẻ/chủ hộ kinh doanh bận rộn lẫn **14,2–16,5 triệu người cao tuổi & giọng địa phương** trên cùng 1 nền tảng. | Mở rộng quy mô TAM–SAM–SOM mà vẫn giữ chiều sâu nhân văn (Tiêu chí 1.2 & 2.2). | **`SmartUX` 2 chế độ tự thích ứng:** *Fast Mode* (gõ nhanh, xem checklist gọn, điền form siêu tốc) và *Voice-First Mode* (chữ lớn ≥20px, nút to ≥56px, nghe đọc 3 miền & Read-Back). |
| **C3** | **Truy xuất 3 chiều chống ảo giác & Lá chắn an toàn:** Khi người dùng **bấm hỏi cạnh 1 trường** hoặc **nộp thông báo reject**, hệ thống truy xuất đúng **quy định/mẫu biểu gốc** (& hồ sơ trước đó) để trả lời có căn cứ; hạn chót & miễn giấy (TT 60/2026) chạy bằng code tất định; có **Anti-Scam Shield**. | Giải quyết nỗi sợ lớn nhất của GovTech (AI bịa luật / xúi sai); ăn trọn **Tiêu chí 4 (25đ) & 6 (10đ)**. | Citation Span bắt buộc + Python Rules Engine + Anti-Scam Classifier (chặn STK cá nhân/link lạ trước khi hướng dẫn nộp) + nhãn *“AI hỗ trợ, không thay cơ quan nhà nước”*. |
| **C4** | **Đầu ra “bát phở nóng ăn ngay” — điền thẳng trên biểu mẫu:** Không bắt dân tự chép lời khuyên vào Word; người dùng **điền trực tiếp trên màn hình** (có nút Chatbot `? Hỏi trợ lý` cạnh từng ô + tùy chọn nói / CCCD `eKYC` tự điền), xuất file `.docx`/`.pdf` chuẩn NĐ 30/2020 & kiểm định ảnh tránh reject lần 2. | Khớp trực tiếp triết lý BGK UX Nguyễn Huy Hoàng (*“bán bát phở nóng, đừng bán thịt sống”*) & mô hình *mRelief*. | Interactive Form + Per-Field Chatbot (`SmartBot` RAG) + `SmartVoice STT` + `VNPT eKYC` + `python-docx` + `SmartReader Pre-Check`. |
| **C5** | **Tối đa hóa hợp lý hệ sinh thái VNPT AI (đúng giới hạn thật):** Phối hợp hữu cơ **5 công nghệ lõi VNPT AI** (`SmartReader`, `SmartBot`, `SmartVoice`, `VNPT eKYC`, `SmartUX`) + 2 hướng mở rộng (`vnSocial`, `GenAI ROBOT`). | Đúng Tiêu chí 4 (25đ): *chọn công nghệ có cơ sở, phối hợp hợp lý, đo được hiệu quả*. | Tuân thủ 100% giới hạn kỹ thuật BTC trên Telegram & Training Week (chi tiết ở [03-kien-truc-vnpt-ai-va-mvp.md](file:///home/merlin/project/vnptai/plan/03-kien-truc-vnpt-ai-va-mvp.md)). |

---

## 2. Trả lời 4 câu hỏi “Bát phở nóng” (theo BGK UX Nguyễn Huy Hoàng)

| Câu hỏi bắt buộc trên Proposal | Câu trả lời sắc gọn của `BìnhDân-Gov` |
| :--- | :--- |
| **1. Khách hàng mục tiêu là ai?** | **Mọi công dân giao dịch TTHC** — gồm (a) người trẻ/đi làm/chủ hộ kinh doanh nhỏ bận rộn, ngại đọc mẫu đơn hàn lâm; (b) **người cao tuổi, nông dân, người yếu thế, giọng địa phương**; (c) **Tổ công nghệ số cộng đồng / người thân** hỗ trợ. |
| **2. Nỗi đau thực tế đang bỏ ngỏ là gì?** | Khi **làm mới**: nói được mong muốn nhưng không biết tên thủ tục/mẫu cần điền, không hiểu thuật ngữ trong từng ô tờ khai, không biết giấy ở nhà đủ chưa. Khi **bị reject**: thông báo (ảnh/text/PDF) viết mơ hồ → không biết chính xác ô nào sai/thiếu gì để sửa nộp lại. |
| **3. Họ đang gặp khó khăn ra sao?** | Chatbot hiện tại chỉ trả về danh sách chữ luật khô khan; người trẻ mất thời gian dịch thuật ngữ & điền sai bị trả; người cao tuổi mắt mờ, tay run, gõ chậm, dễ sợ hãi trước thông báo lỗi hoặc lừa đảo. |
| **4. “Bát phở nóng ăn ngay” ta trao cho họ là gì?** | Nói/gõ mong muốn *(hoặc dán text/chụp ảnh thông báo reject)* → **mở thẳng biểu mẫu tương tác trên màn hình**, tự điền trực tiếp; **chỗ nào không hiểu bấm ngay nút Chatbot `? Hỏi trợ lý` cạnh trường đó** để được tra cứu & giải thích bình dân (kèm Voice 3 miền) → tải ngay **bộ hồ sơ `.docx`/`.pdf` hoàn chỉnh**! |

---

## 3. Bốn Personas Đại diện Đa dạng Người dân

1. **Minh (24 tuổi, nhân viên / chủ hộ kinh doanh mới) — Nhóm *Fast Mode*:**
   - Rành smartphone, bận rộn, chỉ muốn nói/gõ 1 câu (*“Mình muốn mở tiệm cà phê nhỏ tại nhà”*), ghét đọc văn bản luật dài dòng & dễ điền sai ô *"ngành nghề chính/mã cấp 4"*.
   - *Cần nhất:* Chọn đúng mẫu biểu ngay lập tức, giải nghĩa từng ô bằng ví dụ đời thường và xuất file điền sẵn trong 3 phút (hoặc dán nhanh text thông báo reject từ DVCQG để sửa đúng chỗ sai).
2. **Bác Hùng (68 tuổi, ngoại thành, giọng địa phương) — Nhóm *Voice-First Mode*:**
   - Mắt mờ, tay chậm, dùng nghe gọi/Zalo là chính, ngại gõ bàn phím dài, sợ bấm nhầm & sợ lừa đảo chuyển khoản.
   - *Cần nhất:* Chữ to, ít nút, **nghe đọc 3 miền chậm rãi — nói để tự điền đơn — Read-Back xác nhận** và cảnh báo đỏ nếu thông báo có dấu hiệu giả mạo.
3. **Chị Lan (27 tuổi, Tổ công nghệ số cộng đồng / con gái ở xa) — Người đồng hành:**
   - Hỗ trợ 10–15 bộ hồ sơ/ngày tại xã hoặc làm hộ bố mẹ từ xa.
   - *Cần nhất:* Nhận **phiếu tóm tắt 1 trang** (`SmartVoice Summary` + `SmartBot`) kèm gói PDF đã nén sạch lỗi để nộp hộ trong 2 phút.
4. **Anh Tuấn (Cán bộ Bộ phận Một cửa cấp xã/phường) — Đơn vị hưởng lợi gián tiếp:**
   - Quá tải vì giải thích lặp lại cùng 1 lỗi điền đơn & nhận hồ sơ bổ sung sai lặp lại sau sáp nhập.
   - *Cần nhất:* Hồ sơ nộp vào **đúng mẫu, đủ thành phần, rõ nét, đúng thể thức NĐ 30/2020**.

---

## 4. Luồng Trải nghiệm Thống nhất 5 Trụ cột (Mermaid Flowchart)

```mermaid
flowchart TD
    IN["Đầu vào Đa phương thức\n(Text / Voice Push-to-Talk 3 miền / Ảnh / PDF)"]
    UX["SmartUX Tự thích ứng 2 chế độ\n• Fast Mode (người trẻ / bận rộn)\n• Voice-First Mode (người cao tuổi / yếu thế)"]

    BRANCH{"Chọn nhu cầu"}

    subgraph NEW["Nhánh 1: LÀM HỒ SƠ MỚI (Trụ cột 1, 2, 3)"]
        N1["F0: Đọc mong muốn đời thường\n(không cần biết tên TTHC)"]
        N2["Tìm đúng tài liệu / mẫu biểu cần điền\n+ Check miễn nộp TT 60/2026\n+ Sàng lọc xấp giấy đang có (SmartReader)"]
    end

    subgraph REJ["Nhánh 2: BỊ REJECT / YÊU CẦU BỔ SUNG (Trụ cột 4)"]
        R1["F1: Nhận thông báo đa định dạng\n(Ảnh chụp / Text copy / PDF)"]
        SCAM{"F3: Anti-Scam Shield\nDấu hiệu giả mạo?"}
        WARN["CẢNH BÁO ĐỎ + Đọc to SmartVoice TTS\n(Dừng hướng dẫn chuyển khoản/link lạ)"]
        R2["Truy xuất 3 chiều (3-Way Delta)\nThông báo + Quy định/Mẫu + Hồ sơ trước\n→ Đèn giao thông hạn chót + Đúng chỗ thiếu/sai"]
    end

    FORM["F4: Biểu mẫu ĐIỀN TRỰC TIẾP trên màn hình\n(Gõ trực tiếp / Nói Voice 3 miền / CCCD eKYC tự điền\n• Tô đỏ các ô sai/thiếu nếu từ nhánh Reject)"]
    CHAT["Nút Chatbot cạnh từng trường (? Hỏi trợ lý)\n→ Mở ngăn Chatbot mang sẵn ngữ cảnh (form_id, field_id)\n→ Tra cứu RAG SmartBot & trả lời tiếng bình dân + ví dụ\n(hỗ trợ hỏi thêm bằng Text/Voice & nghe đọc TTS)"]
    CHECK["F5 & F6: Read-Back xác nhận (cho lượt Voice)\n+ Pre-Check ảnh giấy tờ (mờ/mất góc/đủ loại)"]
    OUT["F7: Xuất Gói Hồ sơ Sẵn sàng nộp\n• Biểu mẫu / Đơn giải trình .docx/.pdf chuẩn NĐ 30/2020\n• PDF giấy tờ đã nén gọn (tránh timeout DVCQG)\n• Bản tóm tắt 1 chạm gửi người thân / Tổ CN số"]

    IN --> UX --> BRANCH
    BRANCH -->|Đăng ký mới| N1 --> N2 --> FORM
    BRANCH -->|Bị Reject| R1 --> SCAM
    SCAM -->|Giả mạo| WARN
    SCAM -->|Hợp lệ| R2 --> FORM
    FORM <-->|Click nút ? cạnh ô bất kỳ| CHAT
    FORM --> CHECK --> OUT
```

> **Điểm nhấn UX then chốt (theo BGK Nguyễn Huy Hoàng):**
> - Luôn hiện **thanh tiến trình bình dân** (*“Đang tìm đúng mẫu cho bạn… → Đang đối chiếu chỗ thiếu…”*) — không để khung chat trống hay báo lỗi đỏ `502`.
> - **Con người luôn giữ quyền quyết định cuối cùng:** AI không tự nộp hồ sơ; luôn có nút xác nhận / **Read-Back** và nhãn *“Bản nháp do AI hỗ trợ — vui lòng kiểm tra trước khi ký nộp”*.

---

## 5. Đặc tả Chi tiết 8 Nhóm Tính năng (`F0` – `F7`)

| Mã | Tên tính năng (Map 5 trụ cột) | Mô tả cụ thể (Input → Xử lý → Output) | Vai trò chiến lược | API / Kỹ thuật dùng |
| :-: | :--- | :--- | :--- | :--- |
| **F0** | **Đọc mong muốn → Tìm đúng mẫu biểu & Sàng lọc xấp giấy** *(Trụ cột 1 & 2)* | **In:** Câu nói/gõ đời thường (*không cần tên TTHC*) + (tùy chọn) ảnh chụp xấp giấy đang có → **Xử lý:** `SmartBot` FSM hỏi 2–3 câu ngắn để phân loại thủ tục + `SmartReader` sàng lọc từng tờ ảnh → **Out:** **Đúng file mẫu biểu cần điền** + checklist 3 bước dễ hiểu (*tờ đã có · tờ thiếu · tờ sai địa giới · tờ miễn theo TT 60/2026*). | **Lõi (Core — Làm mới)** — Vượt xa chatbot trả danh sách luật | `SmartBot` (RAG/FSM), `SmartVoice`, `SmartReader` |
| **F1** | **Giải mã Thông báo Reject Đa định dạng & Truy xuất 3 chiều (`Delta`)** *(Trụ cột 4)* | **In:** **Ảnh chụp, text copy (DVCQG/Zalo/SMS), hoặc PDF** thông báo reject (+ hồ sơ/bản nháp trước đó nếu có) → **Xử lý:** `SmartReader` (nếu ảnh/PDF) + **truy xuất 3 chiều** *(thông báo reject ↔ quy định/mẫu biểu ↔ hồ sơ đã nộp)* + Python tính ngày còn lại → **Out:** Danh sách chính xác **ô sai / giấy thiếu / trích dẫn câu gốc** + **Đèn giao thông hạn chót** (Đỏ ≤3 ngày / Vàng 4–7 / Xanh &gt;7). | **Lõi (Core — Gỡ Reject)** — Độc bản tại VN | `SmartReader`, `SmartBot` (RAG), Python Rules |
| **F2** | **Kiểm tra Quyền Miễn Giấy tờ TT 60/2026 & Địa giới Sáp nhập** *(Trụ cột 2 & 4)* | **In:** Giấy tờ bị yêu cầu nộp (khi làm mới hoặc bị reject) + địa chỉ cũ/mới → **Xử lý:** Đối chiếu bảng luật **TT 60/2026/TT-BKHCN** & bảng sáp nhập xã/phường → **Out:** Gắn cờ *“Có thể được miễn nộp nhờ dữ liệu VNeID”* + đoạn giải trình trích đúng căn cứ. | **Khác biệt VN 2027** — Ăn điểm pháp lý & Đề 04 | `SmartBot` (RAG), Rules JSON tất định |
| **F3** | **Lá chắn Chống Thông báo Giả mạo** *(Anti-Scam Shield)* | **In:** Text/ảnh/PDF thông báo reject → **Xử lý:** Regex + LLM quét dấu hiệu lừa đảo (STK cá nhân, hối chuyển *“phí xác minh”*, link lạ không phải `.gov.vn`, thiếu quốc hiệu/số hiệu) → **Out:** Cảnh báo đỏ + giọng đọc cảnh báo chậm + số hotline xác minh. | **Bảo vệ người dân** — Học từ *UK Citizens Advice* | `SmartReader`, `SmartBot`, `SmartVoice TTS`, Regex |
| **F4** | **Biểu mẫu Điền trực tiếp + Nút Chatbot Ngữ cảnh cạnh từng trường** *(Direct Editable Form + Per-Field Chatbot)* | **In:** Biểu mẫu tìm được từ **F0** (hoặc các ô sai/thiếu đánh dấu đỏ từ **F1**) → **Người dùng điền trực tiếp** trên form (gõ, nói Voice 3 miền hoặc quét CCCD `eKYC` tự điền). **Ngay cạnh mỗi trường thông tin có nút Chatbot (`? Hỏi trợ lý`):** bấm vào → mở ngăn Chatbot bên cạnh **đã gắn sẵn ngữ cảnh `(mẫu biểu + tên trường)`** → **`SmartBot` RAG** tra cứu hướng dẫn chính thức & phản hồi **cần điền thông tin gì bằng tiếng đời thường + ví dụ cụ thể** (kèm đọc to `TTS` hoặc hỏi nối tiếp bằng Text/Voice). | **Lõi Đột phá (Core)** — Khác biệt rõ so với chatbot rời rạc | Interactive Form, `SmartBot` (RAG + Context), `SmartVoice`, `VNPT eKYC` |
| **F5** | **`SmartUX` 2 chế độ Tự thích ứng + `Read-Back` xác nhận** *(Trụ cột 5)* | **`Fast Mode`** (người trẻ: màn hình form gọn + ngăn Chatbot trượt cạnh bên, gõ/chọn nhanh) vs **`Voice-First Mode`** (người cao tuổi: chữ ≥20px, nút ≥56px, nghe đọc chậm). Sau mỗi lượt **nhập bằng Voice**: **`TTS` đọc-lại xác nhận** + 2 nút **`ĐÚNG RỒI / NÓI LẠI`**. | **Thiết kế Phổ quát** — Chuẩn *ACM CHI/FAccT* | `SmartUX` SDK (hoặc CSS 2 chế độ), `SmartVoice TTS` |
| **F6** | **Cổng Kiểm định Ảnh Giấy tờ Trước khi Nộp** *(Pre-Submission Gate)* | **In:** Ảnh chụp từng giấy tờ đính kèm / bổ sung → **Xử lý:** `SmartReader` kiểm tra mờ/chói/mất góc (confidence score), đúng loại giấy & khớp tên/CCCD → **Out:** Báo **Đạt (xanh)** hoặc nhắc lỗi đời thường + tự nén ảnh/PDF chuẩn dung lượng tránh timeout DVCQG. | **Giảm reject lần 2** — Học từ *US mRelief* | `SmartReader`, `Pillow` |
| **F7** | **Xuất Gói Hồ sơ Hoàn chỉnh & Bàn giao 1 chạm** *(Ready Pack)* | **In:** Các trường đã điền & xác nhận + giấy tờ đạt kiểm định → **Out:** (1) **Biểu mẫu chính thức đã điền** hoặc **Đơn giải trình/bổ sung `.docx`/`.pdf` chuẩn NĐ 30/2020** (có nhãn *“AI hỗ trợ soạn thảo”*), (2) Bộ PDF gộp gọn tránh timeout, (3) **Phiếu tóm tắt 1 trang** gửi Zalo/email cho người thân hoặc Tổ CN số. | **Đầu ra “bát phở nóng”** — Học từ *KlarText* & *JustFix* | `SmartVoice Summary`, `python-docx`, `ReportLab` |

---

## 6. Bốn Kịch bản Demo Đa dạng Đối tượng (Proposal & MVP Vòng 2)

| Kịch bản | Persona & Tình huống thực tế | Luồng `BìnhDân-Gov` xử lý & Giá trị tạo ra |
| :--- | :--- | :--- |
| **Kịch bản 0 (Làm mới · *Fast Mode* · Người trẻ/Chủ hộ KD)** | **Minh (24 tuổi)** gõ/nói nhanh: *“Mình muốn mở quán cà phê nhỏ ở nhà, không biết điền mẫu nào”*. | **`F0`** mở thẳng **biểu mẫu *Giấy đề nghị ĐK hộ kinh doanh*** lên màn hình → Minh tự điền trực tiếp các ô quen thuộc; tới ô *“Mã ngành kinh tế cấp 4”*, Minh **bấm nút `? Hỏi trợ lý` ngay cạnh ô** → Chatbot bên cạnh tra cứu RAG & trả lời bình dân kèm ví dụ quán cà phê *(“Ghi mã 5630 — Dịch vụ phục vụ đồ uống”)* → **`F7`** xuất file `.docx`/`.pdf` hoàn chỉnh. |
| **Kịch bản 1 (Gỡ Reject ảnh chụp · *Voice-First* · Người cao tuổi)** | **Bác Hùng (68 tuổi, giọng địa phương)** chụp ảnh tờ thông báo trả hồ sơ sang tên sổ đỏ vì *“lệch địa chỉ xã cũ sau sáp nhập & thiếu bản giải trình”* (hạn 5 ngày). | **`F1`** đọc ảnh & truy xuất 3 chiều (**Đèn Vàng — còn 5 ngày**) → tô đỏ đúng trường thiếu/sai trên mẫu đơn giải trình; bác **bấm nút Chatbot cạnh ô “Lý do biến động địa giới”** để nghe `SmartVoice TTS` giải thích dễ hiểu → bác nhấn mic nói lý do + `eKYC` → **`F5` Read-Back** → xuất **Đơn giải trình chuẩn NĐ 30/2020** + **`F6`** kiểm ảnh sổ đỏ. |
| **Kịch bản 2 (Gỡ Reject text copy · Đa kênh · Mọi công dân)** | **Chị Hoa (38 tuổi)** copy 1 đoạn text từ Cổng DVCQG: *“Yêu cầu bổ sung giấy xác nhận thông tin cư trú bản giấy trước ngày…”*. | **`F1`** nhận trực tiếp **text** (không cần ảnh!) → **`F2`** phát hiện giấy cư trú thuộc diện **được miễn/tái sử dụng dữ liệu theo TT 60/2026/TT-BKHCN** → soạn sẵn **Đơn đề nghị cơ quan tra cứu dữ liệu thay thế bản giấy**. |
| **Kịch bản 3 (Anti-Scam · Bảo vệ yếu thế)** | **Ông Tư (72 tuổi)** tải ảnh chụp thông báo giả mạo yêu cầu *“chuyển 150.000đ phí xác minh hồ sơ treo vào STK cá nhân trong 2 giờ”*. | **`F3` Anti-Scam Shield** bật **cảnh báo đỏ** + đọc chậm giọng rõ: *“Cảnh báo! Cơ quan nhà nước không thu phí vào tài khoản cá nhân — bác tuyệt đối không chuyển tiền!”* + hiện kênh xác minh chính thức. |

---

## 7. Chỉ số Tác động Dự kiến (Impact KPIs cho Mục 2.3 — 5đ)

| Chỉ số | Hiện trạng (ước tính/giả định) | Mục tiêu với `BìnhDân-Gov` | Ghi chú giả định minh bạch |
| :--- | :--- | :--- | :--- |
| Thời gian tìm đúng mẫu biểu & hiểu rõ cách điền / sửa reject | 30–60 phút tự tra luật & mẫu trắng | **< 2 phút** (đọc/nghe gọn 3 việc + đúng file mẫu) | Tính trên thủ tục phổ biến & thông báo 1–2 trang. |
| Thời gian điền Tờ khai mới / Đơn giải trình bổ sung | 1–2 giờ đọc thuật ngữ & viết tay/gõ | **~3–5 phút** (nói/chọn + CCCD `eKYC` + Read-Back) | Cắt bỏ hoàn toàn gõ lặp lại thông tin nhân thân. |
| Tỷ lệ lỗi nộp lại (thiếu ô, sai định dạng, ảnh mờ/quá dung lượng) | Phổ biến trên phản ánh PAKN DVCQG | **Giảm ≥ 50%** lỗi nộp lại lần 2 | Nhờ **F1 Delta Retrieval** + **F6 Pre-Check ảnh**. |
| Tỷ lệ hiểu đúng nội dung hướng dẫn bình dân (đa lứa tuổi) | Khó đo trên văn bản hành chính gốc | **≥ 85%** nhắc lại đúng việc cần làm ngay lần đầu | Kiểm thử trên 10–15 người thử nghiệm (cả trẻ lẫn cao tuổi). |
