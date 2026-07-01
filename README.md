# AI Flipbook Video Studio

Ứng dụng nội bộ tạo video kiến thức dọc 9:16 bằng nhiều ảnh AI và chuyển động giới hạn kiểu flipbook / limited animation.

## Mục tiêu sản phẩm

- Nhận **ý tưởng hoặc nội dung tiếng Việt**.
- Dùng AI phân tích thành hook, kịch bản lời thoại, scene và frame plan.
- Sinh **từng scene** để người dùng duyệt, sửa prompt hoặc sinh lại trước khi làm scene kế tiếp.
- Hỗ trợ nhiều style và nhiều nhân vật tái sử dụng; nhân vật là tuỳ chọn theo channel/project.
- Kết hợp nhiều nhà cung cấp API; Gemini là mặc định nhưng không bị khoá vào Gemini.
- Render video MP4 9:16 có voice-over, subtitle và nhạc bằng FFmpeg.

## Nguyên tắc vận hành

1. Không sinh toàn bộ video khi chưa duyệt scene.
2. Một scene chỉ được khoá khi người dùng xác nhận frame pack đạt yêu cầu.
3. Không gọi API tạo ảnh/video/giọng nói ngoài ý muốn của người dùng.
4. Không thay đổi scope phase hiện tại.
5. API key không được ghi vào Git, log, ảnh chụp màn hình hoặc thông báo lỗi.

## Stack đã chốt

- **Ngôn ngữ:** TypeScript.
- **Web/API:** Next.js App Router.
- **Tác vụ nền:** Node.js worker TypeScript, chạy độc lập với web app.
- **Cơ sở dữ liệu:** SQLite + Prisma.
- **Render media:** FFmpeg + ffprobe.
- **Quản lý package:** npm workspaces.
- **Lưu file local:** thư mục `storage/`, không commit Git.

Lý do: đây là modular monolith phù hợp app một người dùng, chạy Windows không Docker. TypeScript dùng chung kiểu dữ liệu giữa web, API provider và worker. Phần xử lý video không cần Python vì FFmpeg đảm nhiệm pipeline ảnh, audio và encode.

## Cấu trúc repository

```text
ai-flipbook-video-studio/
├─ AGENTS.md                     # chỉ dẫn bắt buộc cho Codex
├─ MEMORY.md                     # trạng thái gọn, cập nhật sau mỗi phase
├─ README.md                     # tài liệu tổng quan này
├─ .gitignore
├─ apps/
│  ├─ studio/                    # Next.js UI + route handlers
│  └─ worker/                    # Node worker cho generation/render jobs
├─ packages/
│  ├─ core/                      # domain types, validation, business rules
│  └─ media/                     # FFmpeg command builders, media contracts
├─ storage/                      # assets, previews, renders, tạm; không commit
├─ docs/
│  ├─ ARCHITECTURE.md
│  ├─ CODEX_WORKFLOW.md
│  ├─ COMMANDS_WINDOWS.md
│  ├─ DECISIONS.md
│  ├─ PROGRESS.md
│  └─ phases/
│     ├─ README.md
│     ├─ PHASE_01_FOUNDATION.md
│     ├─ PHASE_02_PROJECT_LIBRARY.md
│     ├─ PHASE_03_SCRIPT_AND_SCENES.md
│     ├─ PHASE_04_FRAME_PACKS.md
│     ├─ PHASE_05_PROVIDER_MANAGER.md
│     ├─ PHASE_06_RENDER_PIPELINE.md
│     └─ PHASE_07_QUALITY_AND_RELEASE.md
└─ scripts/
   └─ verify-project-state.md    # checklist, chưa là script thực thi
```

## Cách dùng Codex — bắt buộc theo phase

Mỗi lần chỉ gửi đúng một lệnh ngắn dưới đây từ thư mục gốc dự án:

```text
Build Phase 1 only. Read AGENTS.md, MEMORY.md, docs/PROGRESS.md and docs/phases/PHASE_01_FOUNDATION.md first. Do not start another phase. Implement, test, then update MEMORY.md and docs/PROGRESS.md.
```

Thay `1` bằng số phase cần làm. Không viết thêm yêu cầu không liên quan trong cùng một prompt.

## Trước khi bắt đầu Phase 1

Đọc theo thứ tự:

1. `AGENTS.md`
2. `MEMORY.md`
3. `docs/PROGRESS.md`
4. `docs/ARCHITECTURE.md`
5. Tệp phase tương ứng trong `docs/phases/`

## Quy ước trạng thái

- `PENDING`: chưa được làm.
- `IN_PROGRESS`: đã bắt đầu, chưa đạt toàn bộ tiêu chí.
- `BLOCKED`: thiếu thông tin/credential hoặc lỗi môi trường.
- `DONE`: đã đạt acceptance criteria và test đã chạy.

Hiện tại toàn bộ phase là `PENDING`. Repository này chỉ là **bộ khung tài liệu**; chưa có source application.
