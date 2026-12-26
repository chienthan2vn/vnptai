# 04 — Sơ đồ chuẩn Mermaid (`BìnhDân-Gov` · Anh – Việt)

> Bộ mã nguồn chuẩn Mermaid (đã bỏ thẻ HTML thô, DFD thuần luồng dữ liệu không nhắc công nghệ), dùng vẽ, duyệt trực quan và xuất ảnh trực tiếp trên `mermaid.ai`.

---

## 1. Biểu đồ Use Case tổng quan (Bản tiếng Việt)

```mermaid
---
config:
  theme: neutral
  look: classic
---
flowchart LR
    A1["Người dân<br/>(Chế độ Nhanh / Giọng nói)"]
    A2["Tổ CN số /<br/>Người thân"]
    A3["Cán bộ Một cửa<br/>(Nhận hồ sơ chuẩn)"]

    subgraph SYS["Hệ thống BìnhDân-Gov"]
        UC1(["UC1. Nêu mong muốn<br/>& tìm đúng mẫu biểu"])
        UC2(["UC2. Điền trực tiếp<br/>trên biểu mẫu"])
        UC2a(["UC2a. Hỏi Chatbot<br/>giải nghĩa trường"])
        UC2b(["UC2b. Nhập giọng nói 3 miền<br/>hoặc quét giấy tờ tùy thân"])
        UC3(["UC3. Nộp thông báo<br/>từ chối & xem thiếu sót"])
        UC3a(["UC3a. Cảnh báo giả mạo<br/>& kiểm tra miễn giấy tờ"])
        UC4(["UC4. Kiểm tra ảnh giấy tờ &<br/>xuất bộ hồ sơ hoàn chỉnh"])
    end

    A1 --- UC1
    A1 --- UC2
    A1 --- UC3
    A1 --- UC4
    A2 --- UC3
    A2 --- UC4
    UC2a -.->|"«extend»"| UC2
    UC2b -.->|"«extend»"| UC2
    UC3 -.->|"«include»"| UC3a
    UC4 --- A3
```

## 2. Overview Use Case Diagram (English Edition)

```mermaid
---
config:
  theme: neutral
  look: classic
---
flowchart LR
    A1["Citizen<br/>(Fast / Voice-First)"]
    A2["Community Group /<br/>Family Helper"]
    A3["One-Stop Officer<br/>(Receives clean files)"]

    subgraph SYS["BinhDan-Gov System"]
        UC1(["UC1. State Everyday Need<br/>& Find Right Form"])
        UC2(["UC2. Fill Directly<br/>on Interactive Form"])
        UC2a(["UC2a. Ask Chatbot for<br/>Field Explanation"])
        UC2b(["UC2b. Use 3-Region Voice<br/>or Scan ID Card"])
        UC3(["UC3. Submit Rejection<br/>Notice & View Gaps"])
        UC3a(["UC3a. Scam Warning &<br/>Exemption Check"])
        UC4(["UC4. Check Document Photos<br/>& Export Complete Pack"])
    end

    A1 --- UC1
    A1 --- UC2
    A1 --- UC3
    A1 --- UC4
    A2 --- UC3
    A2 --- UC4
    UC2a -.->|"«extend»"| UC2
    UC2b -.->|"«extend»"| UC2
    UC3 -.->|"«include»"| UC3a
    UC4 --- A3
```

---

## 3. Biểu đồ luồng dữ liệu — DFD thuần logic (Bản tiếng Việt)

> Chỉ mô tả dòng chảy dữ liệu, tiến trình nghiệp vụ và kho dữ liệu — không đề cập công nghệ, API hay thư viện.

```mermaid
---
config:
  theme: neutral
  look: classic
---
flowchart LR
    E1["Người dân"]
    E2["Cán bộ Một cửa"]

    subgraph S1["Luồng xử lý dữ liệu BìnhDân-Gov"]
        direction LR
        P1("1.0 Tiếp nhận &<br/>chuẩn hóa yêu cầu")
        P2("2.0 Xác định mẫu &<br/>đối chiếu quy định")
        P4("4.0 Phân tích thông báo<br/>trả hồ sơ & tìm lỗi")
        P3("3.0 Giải nghĩa trường &<br/>hoàn thiện nội dung đơn")
        P5("5.0 Kiểm tra hợp lệ &<br/>đóng gói hồ sơ")
    end

    D1[("D1. Kho biểu mẫu &<br/>quy định hành chính")]
    D2[("D2. Kho hướng dẫn bình dân<br/>& ví dụ minh họa")]
    D3[("D3. Hồ sơ tạm trong<br/>phiên làm việc")]

    E1 -->|"Mong muốn / giấy tờ"| P1
    E1 -->|"Thông báo trả hồ sơ"| P4
    P1 -->|"Yêu cầu chuẩn hóa"| P2
    D1 -->|"Biểu mẫu & điều kiện"| P2
    D1 -->|"Căn cứ quy định"| P4
    P2 -->|"Mẫu phù hợp"| P3
    P4 -->|"Ô sai / thiếu & hạn chót"| P3
    D2 -->|"Giải thích & ví dụ"| P3
    P3 <-->|"Bản nháp hồ sơ"| D3
    P3 -->|"Nội dung đã xác nhận"| P5
    P5 -->|"Bộ hồ sơ & tóm tắt"| E1
    P5 -->|"Hồ sơ chuẩn tiếp nhận"| E2
```

## 4. Pure Logical Data Flow Diagram — DFD (English Edition)

> Strictly depicts data movement, logical processes, and data stores — zero technology, API, or library names.

```mermaid
---
config:
  theme: neutral
  look: classic
---
flowchart LR
    E1["Citizen"]
    E2["One-Stop Officer"]

    subgraph S1["BinhDan-Gov Data Flow"]
        direction LR
        P1("1.0 Receive &<br/>Normalize Request")
        P2("2.0 Match Form &<br/>Check Rules")
        P4("4.0 Analyze Rejection<br/>Notice & Find Gaps")
        P3("3.0 Explain Fields &<br/>Complete Form Content")
        P5("5.0 Validate &<br/>Package Dossier")
    end

    D1[("D1. Forms & Administrative<br/>Rules Store")]
    D2[("D2. Plain-Language Guides<br/>& Examples Store")]
    D3[("D3. Working Session<br/>Draft Store")]

    E1 -->|"Need / documents"| P1
    E1 -->|"Rejection notice"| P4
    P1 -->|"Normalized request"| P2
    D1 -->|"Form & conditions"| P2
    D1 -->|"Rule references"| P4
    P2 -->|"Matched form"| P3
    P4 -->|"Missing fields & deadline"| P3
    D2 -->|"Guidance & examples"| P3
    P3 <-->|"Draft dossier"| D3
    P3 -->|"Confirmed content"| P5
    P5 -->|"Complete pack & summary"| E1
    P5 -->|"Ready-to-review dossier"| E2
```

---

## 5. Sơ đồ kiến trúc chính 3 tầng (Bản tiếng Việt)

```mermaid
---
config:
  theme: neutral
  look: classic
---
flowchart TB
    subgraph T1["Tầng 1: Giao diện đa đối tượng (Web / PWA · Kiosk)"]
        UX["SmartUX<br/>(Fast / Voice-First)"]
        FM["Biểu mẫu điền trực tiếp<br/>+ Nút Chatbot ngữ cảnh"]
        MM["Đầu vào đa phương thức<br/>(Text / Voice / Ảnh / PDF)"]
    end

    subgraph T2["Tầng 2: Điều phối Backend (FastAPI · Docker)"]
        FSM["FSM & Context Router"]
        DL["3-Way Delta & Rules<br/>(Hạn chót · TT 60 · Anti-Scam)"]
        VAL["Pydantic Validator<br/>(retry ≤ 2 lần)"]
        PK["Form Filler & Packager<br/>(NĐ 30/2020)"]
    end

    subgraph T3["Tầng 3: Lõi VNPT AI & Lưu trữ"]
        SR["SmartReader<br/>(OCR tài liệu)"]
        SB["SmartBot<br/>(RAG / Flowise)"]
        SV["SmartVoice<br/>(STT / TTS 3 miền)"]
        EK["VNPT eKYC<br/>(OCR CCCD / Liveness 2D)"]
        DB[("PostgreSQL & Redis<br/>(Kho tri thức · Đệm TTS)")]
    end

    UX <-->|"HTTPS"| FSM
    FM <-->|"Ngữ cảnh ô"| DL
    MM <-->|"Audio / Ảnh"| VAL
    MM <-->|"Tệp xuất"| PK
    FSM <-->|"OCR"| SR
    DL <-->|"RAG"| SB
    VAL <-->|"TTS / STT"| SV
    PK <-->|"eKYC"| EK
    DL <-->|"Dữ liệu / Cache"| DB
```

## 6. Main 3-Tier System Architecture (English Edition)

```mermaid
---
config:
  theme: neutral
  look: classic
---
flowchart TB
    subgraph T1["Tier 1: Adaptive Citizen Client (Web / PWA · Kiosk)"]
        UX["SmartUX<br/>(Fast / Voice-First)"]
        FM["Direct Editable Form<br/>+ Contextual Chatbot"]
        MM["Multimodal Input<br/>(Text / Voice / Photo / PDF)"]
    end

    subgraph T2["Tier 2: Backend Orchestrator (FastAPI · Docker)"]
        FSM["FSM & Context Router"]
        DL["3-Way Delta & Rules<br/>(Deadlines · TT 60 · Anti-Scam)"]
        VAL["Pydantic Validator<br/>(retry ≤ 2x)"]
        PK["Form Filler & Packager<br/>(ND 30/2020)"]
    end

    subgraph T3["Tier 3: VNPT AI Core & Storage"]
        SR["SmartReader<br/>(Document OCR)"]
        SB["SmartBot<br/>(RAG / Flowise)"]
        SV["SmartVoice<br/>(STT / 3-Region TTS)"]
        EK["VNPT eKYC<br/>(ID OCR / Liveness 2D)"]
        DB[("PostgreSQL & Redis<br/>(KB · TTS Cache)")]
    end

    UX <-->|"HTTPS"| FSM
    FM <-->|"Field context"| DL
    MM <-->|"Audio / Image"| VAL
    MM <-->|"Export file"| PK
    FSM <-->|"OCR"| SR
    DL <-->|"RAG"| SB
    VAL <-->|"TTS / STT"| SV
    PK <-->|"eKYC"| EK
    DL <-->|"Data / Cache"| DB
```
