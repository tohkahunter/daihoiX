# 🎨 Hướng Dẫn Thêm Ảnh/Video - Tự Động Hiển Thị

## 🚀 Cách Thêm Ảnh Nhanh (Chỉ Cần Bỏ Vào Folder)

### ✅ BƯỚC 1: Chuẩn bị ảnh

**Tên file ảnh phải đúng format:**

#### 📸 Ảnh cho Timeline (Tự động hiển thị):
Đặt ảnh vào: `public/images/timeline/`

- `world-1.jpg` → Sự kiện Trung Quốc gia nhập WTO
- `vn-1.jpg` → Sự kiện Đẩy nhanh đàm phán WTO
- `vn-2.jpg` → Đại hội X
- `vn-3.jpg` → Gia nhập WTO
- `vn-4.jpg` → APEC 2006
- `world-5.jpg` → Khủng hoảng tài chính 2008
- v.v...

**Quy tắc đặt tên:**
- Tên file = `id` của sự kiện trong data/timeline.ts
- Ví dụ: Sự kiện có `id: 'vn-2'` → Đặt ảnh tên `vn-2.jpg` hoặc `vn-2.png`

#### 🏠 Ảnh/Video cho Trang chủ:
**Ảnh Hero Banner:**
- `public/images/hero/hero-banner.jpg` (1920x1080px)
- `public/images/hero/daihoi-logo.png` (Logo Đại hội X, PNG trong suốt)

**Video Background:**
- `public/videos/hero-bg.mp4` (Video nền cho trang chủ, < 10MB)

---

### ✅ BƯỚC 2: Bỏ ảnh vào folder

```
daihoiX/
├── public/
│   ├── images/
│   │   ├── hero/
│   │   │   ├── hero-banner.jpg      ← Bỏ ảnh vào đây
│   │   │   └── daihoi-logo.png      ← Bỏ ảnh vào đây
│   │   ├── timeline/
│   │   │   ├── vn-2.jpg             ← Bỏ ảnh vào đây (Đại hội X)
│   │   │   ├── vn-3.jpg             ← Bỏ ảnh vào đây (WTO)
│   │   │   ├── vn-4.jpg             ← Bỏ ảnh vào đây (APEC)
│   │   │   └── world-5.jpg          ← Bỏ ảnh vào đây (Khủng hoảng)
│   └── videos/
│       └── hero-bg.mp4              ← Bỏ video vào đây
```

---

### ✅ BƯỚC 3: Chạy website

```bash
npm run dev
```

Mở trình duyệt: http://localhost:3000

**Ảnh sẽ TỰ ĐỘNG hiển thị!** ✨

---

## 📝 Danh Sách ID Sự Kiện Timeline

Để biết đặt tên ảnh thế nào, xem bảng dưới:

| ID Sự Kiện | Tên Ảnh | Nội Dung |
|------------|---------|----------|
| `world-1` | `world-1.jpg` | Trung Quốc gia nhập WTO |
| `vn-1` | `vn-1.jpg` | VN đẩy nhanh đàm phán WTO |
| `world-2` | `world-2.jpg` | Giá dầu tăng cao 2005 |
| `vn-2` | `vn-2.jpg` | **Đại hội X** (18-25/4/2006) |
| `world-3` | `world-3.jpg` | ASEAN-China FTA |
| `vn-3` | `vn-3.jpg` | **Gia nhập WTO** (7/11/2006) |
| `vn-4` | `vn-4.jpg` | **APEC 2006** Hà Nội |
| `vn-5` | `vn-5.jpg` | Tăng trưởng 8.5% năm 2007 |
| `world-4` | `world-4.jpg` | Khủng hoảng tài chính Mỹ |
| `vn-6` | `vn-6.jpg` | Nghị quyết 17 - Cải cách hành chính |
| `world-5` | `world-5.jpg` | **Khủng hoảng tài chính 2008** |
| `vn-7` | `vn-7.jpg` | Gói kích cầu 1000 tỷ |
| `vn-8` | `vn-8.jpg` | Nghị quyết 25 - Thanh niên |
| `world-6` | `world-6.jpg` | Giá hàng hóa sụt giảm 2009 |
| `vn-9` | `vn-9.jpg` | Tăng trưởng 5.3% trong khủng hoảng |
| `world-7` | `world-7.jpg` | Tranh chấp Biển Đông |
| `vn-10` | `vn-10.jpg` | Phân giới với Trung Quốc |
| `vn-11` | `vn-11.jpg` | Xuất khẩu 71.6 tỷ USD |

---

## 🎯 Ưu Tiên Tìm/Tạo Ảnh Cho

**TOP 5 sự kiện quan trọng nhất:**

1. ✅ **vn-2.jpg** - Đại hội X (18-25/4/2006)
2. ✅ **vn-3.jpg** - Gia nhập WTO (7/11/2006)
3. ✅ **vn-4.jpg** - APEC 2006 tại Hà Nội
4. ✅ **world-5.jpg** - Khủng hoảng tài chính 2008
5. ✅ **vn-7.jpg** - Gói kích cầu ứng phó khủng hoảng

**Ảnh trang chủ:**
- ✅ `hero-banner.jpg` - Banner chính (có thể dùng ảnh quốc kỳ, cờ đảng, Hà Nội)
- ✅ `daihoi-logo.png` - Logo Đại hội X (nếu tìm được)

---

## 🖼️ Kích Thước Ảnh Khuyến Nghị

- **Timeline**: 800x600px hoặc 1200x800px
- **Hero Banner**: 1920x1080px
- **Logo**: 512x512px (PNG trong suốt)
- **Video**: 1920x1080px, < 10MB

**Format:** JPG (ảnh thường), PNG (logo, ảnh trong suốt), MP4 (video)

---

## 💡 Nguồn Ảnh Gợi Ý

### Ảnh Lịch Sử Việt Nam:
1. **Unsplash** - Tìm: "Vietnam flag", "Hanoi", "Vietnamese culture"
2. **Pexels** - Tìm: "Vietnam", "Communist flag"
3. **Wikimedia Commons** - Ảnh lịch sử miễn phí
4. **Google Images** → Công cụ → Quyền sử dụng → "Creative Commons"

### Ảnh Kinh Tế/Thế Giới:
1. Tìm "WTO logo", "APEC 2006", "2008 financial crisis"
2. Unsplash: "stock market crash", "economics"

---

## ⚙️ Troubleshooting

### ❌ Ảnh không hiện?

**Kiểm tra:**
1. Tên file có đúng với ID không? (`vn-2.jpg`, KHÔNG phải `vn2.jpg` hay `VN-2.JPG`)
2. Ảnh có nằm trong `public/images/timeline/` không?
3. Đã refresh trình duyệt chưa? (Ctrl + F5)
4. File ảnh có bị lỗi không? Thử mở xem có hiển thị được không

### ❌ Video không chạy?

1. Kiểm tra tên file: `hero-bg.mp4` (chữ thường)
2. Dung lượng < 10MB
3. Format: MP4 (H.264 codec)

---

## 🎨 Tips Chỉnh Ảnh Nhanh

Nếu ảnh quá lớn/nặng:

1. **Nén online:**
   - TinyPNG.com (ảnh PNG/JPG)
   - Squoosh.app (Google, rất tốt)

2. **Resize:**
   - iloveimg.com/resize-image
   - Chọn kích thước 1200x800px cho timeline

---

## 📞 Hỗ Trợ

Nếu cần thêm ảnh cho các phần khác (Quiz, Flashcard, Content), liên hệ để được hướng dẫn thêm!

Chúc bạn thành công! 🎉
