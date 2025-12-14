# 📸 Ví Dụ Cụ Thể: Thêm Ảnh Vào Website

## 🎯 Ví dụ 1: Thêm ảnh cho Đại hội X (Timeline)

### Bước 1: Tìm/Tải ảnh về
Giả sử bạn tìm được ảnh Đại hội X từ Google Images hoặc Unsplash.

### Bước 2: Đổi tên file ảnh
```
Ảnh gốc: daihoi10.jpg
Đổi tên thành: vn-2.jpg
```

**Tại sao `vn-2`?**
- Xem file `data/timeline.ts`, sự kiện Đại hội X có `id: 'vn-2'`
- Tên file phải khớp với ID này!

### Bước 3: Copy ảnh vào folder
```
Drag & drop file vn-2.jpg vào:
daihoiX/public/images/timeline/vn-2.jpg
```

### Bước 4: Chạy website
```bash
npm run dev
```

### Bước 5: Xem kết quả
- Mở http://localhost:3000/timeline
- Ảnh Đại hội X sẽ tự động hiện ở sự kiện ngày 18-25/04/2006! ✨

---

## 🎯 Ví dụ 2: Thêm ảnh gia nhập WTO

### Bước 1: Tìm ảnh
Tìm "Vietnam WTO 2006" trên Google Images

### Bước 2: Đổi tên
```
vietnam-wto.jpg → vn-3.jpg
```

(Vì sự kiện "Gia nhập WTO" có `id: 'vn-3'`)

### Bước 3: Copy vào folder
```
daihoiX/public/images/timeline/vn-3.jpg
```

### Bước 4: Refresh trình duyệt
Ảnh xuất hiện ngay! 🎉

---

## 🎯 Ví dụ 3: Thêm nhiều ảnh cùng lúc

**Tình huống:** Bạn có 5 ảnh muốn thêm vào timeline

### Các file bạn có:
```
dai-hoi-x.jpg
wto-vietnam.jpg
apec-hanoi-2006.png
khung-hoang-2008.jpg
nong-duc-manh.jpg
```

### Đổi tên theo ID:
```
dai-hoi-x.jpg       → vn-2.jpg    (Đại hội X)
wto-vietnam.jpg     → vn-3.jpg    (Gia nhập WTO)
apec-hanoi-2006.png → vn-4.png    (APEC 2006)
khung-hoang-2008.jpg→ world-5.jpg (Khủng hoảng 2008)
nong-duc-manh.jpg   → vn-2.jpg    (Cũng dùng cho Đại hội X)
```

### Copy tất cả vào:
```
daihoiX/public/images/timeline/
```

### Kết quả:
```
public/images/timeline/
├── vn-2.jpg       ✅
├── vn-3.jpg       ✅
├── vn-4.png       ✅
└── world-5.jpg    ✅
```

Refresh trang → 4 sự kiện hiện ảnh! 🎊

---

## 🎯 Ví dụ 4: Thêm ảnh Hero Banner (Trang chủ)

### Bước 1: Tìm ảnh đẹp về Việt Nam/Cờ Đảng
Ví dụ: Ảnh Hà Nội hoặc Cờ đỏ sao vàng

### Bước 2: Đặt tên file CHÍNH XÁC
```
Đổi tên thành: hero-banner.jpg
```

**Lưu ý:** Tên phải là `hero-banner.jpg`, KHÔNG phải `herobanner.jpg` hay `Hero-Banner.JPG`

### Bước 3: Copy vào folder
```
daihoiX/public/images/hero/hero-banner.jpg
```

### Bước 4: Refresh trang chủ
- Mở http://localhost:3000
- Ảnh banner xuất hiện ở phần Hero! 🏞️

---

## 🎯 Ví dụ 5: Thêm Video Background (Trang chủ)

### Bước 1: Tìm/Tạo video ngắn
Ví dụ: Video cờ Việt Nam tung bay (10 giây)

### Bước 2: Nén video nếu quá nặng
- Dùng: handbrake.fr hoặc cloudconvert.com
- Target: < 10MB
- Format: MP4 (H.264)

### Bước 3: Đổi tên
```
vietnam-flag.mp4 → hero-bg.mp4
```

**Lưu ý:** Tên PHẢI là `hero-bg.mp4`

### Bước 4: Copy vào folder
```
daihoiX/public/videos/hero-bg.mp4
```

### Bước 5: Refresh trang chủ
Video chạy background tự động! 🎥

---

## 🔥 Tips & Tricks

### ✅ Checklist trước khi thêm ảnh:

- [ ] Tên file đúng chính xác (lowercase, đúng ID)
- [ ] File nằm đúng folder (`timeline/` hoặc `hero/` hoặc `videos/`)
- [ ] Kích thước ảnh phù hợp (không quá lớn)
- [ ] Format đúng (JPG, PNG, hoặc MP4 cho video)

### ❌ Lỗi thường gặp:

**1. Ảnh không hiện**
- ✅ Kiểm tra tên file: `vn-2.jpg` chứ KHÔNG phải `vn2.jpg` hay `VN-2.JPG`
- ✅ Kiểm tra đường dẫn: `public/images/timeline/` chứ không phải `public/image/timeline/`
- ✅ Refresh trình duyệt (Ctrl + F5)

**2. Video không chạy**
- ✅ Kiểm tra format: Phải là MP4
- ✅ Kiểm tra dung lượng: < 10MB
- ✅ Tên file: `hero-bg.mp4` (chữ thường)

**3. Ảnh bị vỡ/mờ**
- ✅ Resize ảnh về kích thước phù hợp:
  - Timeline: 1200x800px
  - Hero: 1920x1080px

---

## 🎨 Nguồn Ảnh Miễn Phí Gợi Ý

### Ảnh Đại hội X, Chính trị:
```
Tìm trên Google:
- "Vietnam Communist Party congress 2006"
- "Nong Duc Manh"
- "Dai hoi dang X"
- Lọc: Tools → Usage rights → Creative Commons
```

### Ảnh WTO, APEC:
```
Unsplash.com:
- "Vietnam flag"
- "Hanoi skyline"
- "Business meeting"

Pexels.com:
- "Economics"
- "International trade"
```

### Ảnh Khủng hoảng 2008:
```
Wikimedia Commons:
- "2008 financial crisis"
- "Stock market crash"
```

---

## 📞 Cần Trợ Giúp?

**Ảnh không hiện sau khi làm đúng hết?**
1. Kiểm tra console (F12) xem có lỗi gì
2. Chụp màn hình gửi để được support
3. Kiểm tra file có thật sự tồn tại không bằng cách mở trực tiếp:
   ```
   http://localhost:3000/images/timeline/vn-2.jpg
   ```

Chúc bạn thành công! 🎉
