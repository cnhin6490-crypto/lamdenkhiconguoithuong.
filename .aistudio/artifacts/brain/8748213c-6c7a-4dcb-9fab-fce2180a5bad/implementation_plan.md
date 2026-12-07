# Tối Ưu Hiệu Năng Trang Chủ & Hướng Dẫn Làm Bài Cho PC

Kế hoạch này giải quyết triệt để tình trạng giật lag khi mở Trang chủ bằng cách loại bỏ các nút thắt tính toán GPU/CSS Paint ẩn mà **vẫn giữ trọn độ trong, viền sáng và chiều sâu của Liquid Glass**, đồng thời bổ sung thanh hướng dẫn tự nhận diện thiết bị PC/điện thoại và bộ phím tắt đầy đủ (`A–D`, `1–4`, mũi tên) cho cả hai chế độ làm bài.

---

## User Review & Critical Decisions

> [!NOTE] Giải đáp băn khoăn về thẩm mỹ Liquid Glass khi tối ưu:
> **Không hề bị xấu hay phẳng lì đi.** Thậm chí chữ số và nội dung trên các thẻ nhỏ sẽ sắc nét hơn, vì toàn bộ hiệu ứng "đắt giá" tạo nên cảm giác kính lỏng (viền sáng đa góc XOR, khối bóng nổi 3 lớp trong-ngoài, ánh sáng ấm phản chiếu bên trong và vệt sáng theo chuột) **vẫn được giữ nguyên 100% trên mọi thẻ**. Điểm thay đổi duy nhất là không ép 15 thẻ nhỏ phải chạy bộ lọc bẻ cong RGB 3 kênh cùng lúc mỗi khung hình.

- **Chiến lược giữ đẹp & mượt (Đã điều chỉnh bổ sung)**:
  - **Thẻ chính trọng tâm** (Hero Banner, hộp môn Sinh học 12, Dynamic Island, bảng mở rộng, hộp thoại nổi và thẻ câu hỏi Focus): Giữ **kính khúc xạ quang học (`GlassSurface` SVG)** với vệt sáng lướt qua chỉ chạy bằng GPU (`transform`), không gây khựng.
  - **Thẻ nhỏ & lưới lặp** (3 ô thống kê, bưu thiếp, 5 thẻ *Coming soon...*, 6 thẻ bài học, danh sách câu hỏi): Dùng **kính mờ bóng đồng bộ** (`blur(16px) saturate(1.55)`), giữ nguyên **viền kính XOR, độ bóng nổi đa lớp và ánh sáng phản chiếu chuột** để đồng nhất màu sắc và độ sang với thẻ chính mà không bị nhòe chữ nhỏ.
- **Hiển thị hướng dẫn làm bài theo thiết bị (Đã chốt)**: Tự nhận diện PC (hiện phím tắt + thao tác chuột) vs điện thoại/cảm ứng (hiện vuốt ngang + chạm Dynamic Island) ngay dưới khu vực làm bài.
- **Mở rộng phím tắt trên PC (Đã chốt)**: Hỗ trợ chọn nhanh `1–4` song song `A–D` và di chuyển bằng phím mũi tên cho **cả hai chế độ** (*Từng câu* và *Danh sách*).

---

## 1. Overview & Core Concept

- **Mục tiêu**: Đưa Trang chủ về độ mượt `60 FPS` ổn định trên máy phổ thông và điện thoại, giữ nguyên cảm giác "kính lỏng Giáng Sinh cao cấp" xuyên suốt giao diện, và hoàn thiện trải nghiệm điều khiển bằng bàn phím trên PC.
- **Nguyên nhân thực sự gây lag hiện tại**:
  1. **Tái tính toán đồng loạt 15 bộ lọc khúc xạ SVG mỗi khung hình** do lớp nền phía sau (`.cozy-wallpaper` dịch chuyển liên tục 6 giây + `#aurora-bg` WebGL + `#snow-canvas` vẽ chữ xoay mỗi khung hình) làm trình duyệt phải chạy lại phép lọc 3 kênh màu RGB trên toàn bộ thẻ cùng lúc.
  2. **CSS Paint liên tục trên toàn bộ thẻ**: Hiệu ứng `liquidCausticFlow` (dịch `background-position`) và `rimSweep` (`@property --rim-angle`) buộc CPU/GPU vẽ lại bề mặt tất cả các thẻ mỗi giây ngay cả khi người dùng không chạm vào trang.
  3. **Hiệu ứng blur toàn khối lúc mới tải**: `playHomeEntrance` chạy `filter: blur(7px)` đè lên các thẻ kính gây khựng giây đầu tiên.

---

## 2. User Experience & Visual Design

### A. Bảo Toàn Thẩm Mỹ Liquid Glass Khi Tối Ưu Hiệu Năng

- **Đồng bộ thị giác giữa 2 tầng kính (Không bị lệch tông)**:
  - Cả thẻ chính (`svg`) và thẻ nhỏ (`frosted`) dùng chung bảng màu nền kính ấm, chung lớp bóng vát cạnh bên trong (`inset highlight + bevel`) và chung viền khúc xạ XOR nên nhìn tổng thể vẫn đồng nhất như một khối thủy tinh nguyên bản.
  - Chỉ các thẻ chính lớn (vùng có nhiều không gian viền) giữ bộ lọc bẻ cong ánh sáng 3 kênh RGB (`GlassSurface` SVG); các thẻ nhỏ giữ độ mờ sâu `blur(16px) saturate(1.55)` để chữ và số liệu sắc nét, không bị viền nhiễu màu quanh chữ nhỏ.
- **Thay hoạt ảnh nặng Paint bằng chuyển động thuần GPU**:
  - Ngừng dịch chuyển liên tục nền `.cozy-wallpaper` (vì cực quang `#aurora-bg` phía trên đã tạo chuyển động tự nhiên dịu mắt) và giới hạn cực quang ở mức chi tiết vừa phải để không ép các thẻ kính tính toán lại liên tục.
  - Dừng `rimSweep` và `liquidCausticFlow` lặp vô tận trên 15 thẻ nhỏ; chỉ giữ một lớp ánh sáng lướt mượt bằng `transform3d` trên thẻ Hero và hộp Sinh học 12 chủ đạo, còn thẻ nhỏ sáng lên tức thì khi di chuột hoặc chạm.
  - Tạo sẵn bộ đệm ảnh 4 bông tuyết một lần duy nhất (`drawImage` thay vì dựng chữ & xoay canvas mỗi khung hình) và loại bỏ `filter: blur()` trong hiệu ứng hiện trang lúc mới vào.

### B. Thanh Hướng Dẫn Làm Bài Tự Nhận Diện PC / Điện Thoại

- **Vị trí & bố cục**: Đặt ngay bên dưới khung câu hỏi (`#study-bottom-hint`), dùng typography sạch, phím tắt hiển thị dạng keycap `JetBrains Mono` dễ đọc ở cả nền Sáng lẫn Tối.
- **Nội dung thích ứng tự động**:
  - **PC (`pointer: fine` & `hover: hover`)**:
    - *Chế độ Từng câu*: `[←] [→]` Chuyển câu · `[A–D]` hoặc `[1–4]` Chọn đáp án · `[Enter]` Nhập đáp án ngắn · `[Ctrl+K]` Tìm câu · Bấm Dynamic Island để nhảy câu & Nộp bài.
    - *Chế độ Danh sách*: `[↑] [↓]` hoặc `[←] [→]` Chọn câu · `[A–D]` / `[1–4]` Chọn nhanh đáp án · `[Ctrl+K]` Tìm câu · Cột phải hoặc Dynamic Island để Nộp bài.
  - **Điện thoại / Cảm ứng (`pointer: coarse`)**:
    - *Chế độ Từng câu*: Vuốt ngang để chuyển câu · Chạm Dynamic Island ở trên để nhảy câu & Nộp bài.
    - *Chế độ Danh sách*: Chạm chọn đáp án, lướt để cuộn · Chạm Dynamic Island ở trên để mở bản đồ câu hỏi & Nộp bài.
- **Cập nhật hộp Hướng dẫn đầu trang**: Bổ sung mục phím tắt PC vào cửa sổ hướng dẫn lần đầu để người dùng máy tính biết ngay khi mở web.

### C. Phím Tắt Điều Hướng & Chọn Đáp Án Cho Cả 2 Chế Độ

- **Theo dõi câu đang focus ở chế độ Danh sách**: Ghi nhớ câu đang chọn (`activeListQuestionId`) với viền focus tinh tế, tự động cuộn mượt vào giữa màn hình khi bấm mũi tên `↑ / ↓ / ← / →`.
- **Hỗ trợ `1–4` và `A–D` thông minh theo từng phần**:
  - *Phần I (4 phương án)*: Bấm `1–4` hoặc `A–D` chọn phương án tương ứng (theo đúng thứ tự hiển thị).
  - *Phần II (Đúng/Sai 4 ý a–d)*: Bấm `1–4` hoặc `A–D` đảo trạng thái Đúng/Sai của ý tương ứng kèm hiệu ứng & âm thanh phản hồi.
  - *Phần III (Trả lời ngắn)*: Bấm `Enter` hoặc `1` để đưa con trỏ vào ô nhập số; bấm `Esc` để thoát ô nhập và dùng lại phím mũi tên.

---

## 3. Key Product Decisions & Trade-Offs

- **Quyết định 1 — Tối ưu nguồn gây vẽ lại (Backdrop Invalidation & CSS Paint) thay vì làm mờ thô**:
  - *Giải pháp chọn*: Giữ viền sáng XOR, bóng nổi đa lớp và độ bão hòa kính trên toàn bộ thẻ; tách SVG bẻ cong RGB cho thẻ chính và cắt bỏ chuyển động nền/paint dư thừa.
  - *Lý do*: Liquid Glass đẹp nhờ ánh sáng cạnh, độ trong và chiều sâu tương phản chứ không phải nhờ chạy 15 shader nặng cùng lúc. Cách này vừa hết lag rõ rệt vừa giữ thẩm mỹ như bản gốc.
- **Quyết định 2 — Nhận diện thiết bị theo năng lực con trỏ (`pointer: fine` / `coarse`)**:
  - *Giải pháp chọn*: Dựa vào `matchMedia('(hover: hover) and (pointer: fine)')` kèm lắng nghe thay đổi động thay vì đo chiều rộng màn hình.
  - *Lý do*: Laptop màn hình nhỏ vẫn nhận hướng dẫn PC, còn tablet/điện thoại màn hình lớn vẫn nhận hướng dẫn chạm chuẩn xác.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

```
┌──────────────────────────────────────────────────────────────────────────┐
│                 BỘ TỐI ƯU HIỆU NĂNG & PHÂN TẦNG KÍNH                     │
│  • Focal Cards (Hero, Bio Active, Island, Modals, Focus Card) -> SVG RGB │
│  • Secondary Cards (Stats, Postcard, Lessons, Soon, List)     -> Frosted │
│    (Giữ nguyên viền XOR, bevel shadow đa lớp & hover spotlight)          │
│  • Snow Sprite Cache + Static Wallpaper + Gentle Aurora + Compositor     │
│  • Rolling FPS Monitor (Tự hạ chi tiết mượt nếu máy yếu khi cuộn)        │
└───────────────────────────────────┬──────────────────────────────────────┘
                                    │
                                    ▼
┌──────────────────────────────────────────────────────────────────────────┐
│               KHU VỰC LÀM BÀI (PC KEYBOARD + ADAPTIVE HINT)              │
│  • Focus & List Navigation: ArrowLeft / ArrowRight / ArrowUp / ArrowDown │
│  • Quick Answer: Keys 1–4 & A–D (Phần I chọn A-D, Phần II đảo ý a-d)     │
│  • Short Answer: Enter focus input Phần III, Esc quay lại điều hướng     │
│  • #study-bottom-hint: Tự đổi nội dung PC (kbd) <-> Mobile (touch/swipe) │
└──────────────────────────────────────────────────────────────────────────┘
```

- **Quản lý tầng kính**: `applyGlassModeToElement` phân biệt nhóm thẻ trọng tâm (`svg`) và thẻ nhỏ/lưới (`frosted`), đồng thời `initFpsGovernor` theo dõi thêm nhịp khung hình thực tế sau khi trang ổn định.
- **Quản lý phím tắt & hướng dẫn**: Cập nhật `renderQuestionsList`, `syncFocusStageClasses`, `handleStudyKeydown` và lắng nghe thay đổi con trỏ để thanh `#study-bottom-hint` luôn khớp thiết bị và chế độ hiện tại.
