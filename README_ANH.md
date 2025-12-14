# 🖼️ Hệ Thống Quản Lý Ảnh - Website Đại Hội X

## 📚 Danh Sách Tài Liệu

Bạn có **4 file hướng dẫn** chi tiết:

### 1. ⚡ [QUICK_START_THEM_ANH.md](QUICK_START_THEM_ANH.md) - **BẮT ĐẦU TẠI ĐÂY**
> Hướng dẫn nhanh 3 bước để thêm ảnh ngay lập tức

### 2. 📖 [HUONG_DAN_THEM_ANH_CHI_TIET.md](HUONG_DAN_THEM_ANH_CHI_TIET.md)
> Hướng dẫn chi tiết từng bước, đầy đủ nhất

### 3. 💡 [VI_DU_SU_DUNG_ANH.md](VI_DU_SU_DUNG_ANH.md)
> Các ví dụ cụ thể, dễ hiểu

### 4. 🔍 [CAC_ANH_CAN_TIM.md](CAC_ANH_CAN_TIM.md)
> Danh sách ảnh cần tìm + nguồn gợi ý

### 5. 📋 [HUONG_DAN_THEM_ANH.md](HUONG_DAN_THEM_ANH.md)
> File hướng dẫn gốc (technical)

---

## 🚀 Bắt Đầu Ngay (30 Giây)

### Bước 1: Đổi tên ảnh
```
vn-2.jpg   → Đại hội X
vn-3.jpg   → WTO
vn-4.jpg   → APEC 2006
```

### Bước 2: Copy vào folder
```
public/images/timeline/
```

### Bước 3: Refresh
```
Ctrl + F5
```

**✨ Done!**

---

## 📂 Cấu Trúc Thư Mục

```
daihoiX/
├── public/
│   ├── images/
│   │   ├── hero/
│   │   │   ├── hero-banner.jpg      ← Banner trang chủ
│   │   │   └── daihoi-logo.png      ← Logo (nếu có)
│   │   ├── timeline/
│   │   │   ├── vn-2.jpg             ← Đại hội X
│   │   │   ├── vn-3.jpg             ← WTO
│   │   │   ├── vn-4.jpg             ← APEC
│   │   │   └── world-5.jpg          ← Khủng hoảng 2008
│   │   └── content/                 ← (Dự phòng cho tương lai)
│   └── videos/
│       └── hero-bg.mp4              ← Video background trang chủ
```

---

## 📝 Quy Tắc Đặt Tên

### Timeline:
- **Tên file = ID trong data/timeline.ts**
- Ví dụ: Event `id: 'vn-2'` → File: `vn-2.jpg`

### Trang chủ:
- Banner: `hero-banner.jpg` (chính xác)
- Video: `hero-bg.mp4` (chính xác)

---

## 🎯 TOP 5 Ảnh Ưu Tiên

1. **vn-2.jpg** - Đại hội X (18-25/4/2006) ⭐⭐⭐
2. **vn-3.jpg** - Gia nhập WTO (7/11/2006) ⭐⭐⭐
3. **vn-4.jpg** - APEC 2006 ⭐⭐
4. **world-5.jpg** - Khủng hoảng 2008 ⭐⭐
5. **hero-banner.jpg** - Banner trang chủ ⭐

---

## ✅ Features Đã Implement

### ✨ Timeline Page
- [x] Tự động load ảnh từ folder `public/images/timeline/`
- [x] Hiển thị ảnh theo ID sự kiện
- [x] Fallback nếu ảnh không tồn tại (không bị lỗi)
- [x] Responsive: Ảnh tự động scale trên mobile/desktop
- [x] Lazy loading: Ảnh chỉ load khi scroll đến

### ✨ Homepage
- [x] Hero banner image support
- [x] Video background support (optional)
- [x] Fallback nếu không có ảnh/video
- [x] Gradient overlay để text rõ ràng
- [x] Priority loading cho hero banner

---

## 🛠️ Cách Hoạt Động (Technical)

### Timeline Auto-Load:
```tsx
// data/timeline.ts
{
  id: 'vn-2',
  image: '/images/timeline/vn-2.jpg'  // ← Tự động map
}

// app/timeline/page.tsx
<Image src={event.image} ... />  // ← Tự động hiển thị
```

### Error Handling:
```tsx
onError={(e) => {
  e.currentTarget.style.display = 'none';  // Ẩn nếu không load được
}}
```

---

## 🎨 Kích Thước Ảnh Khuyến Nghị

| Loại | Kích thước | Format |
|------|-----------|--------|
| Timeline | 1200x800px | JPG/PNG |
| Hero Banner | 1920x1080px | JPG |
| Logo | 512x512px | PNG (transparent) |
| Video | 1920x1080px | MP4 < 10MB |

---

## 🔗 Quick Links

- [Bắt đầu nhanh](QUICK_START_THEM_ANH.md)
- [Hướng dẫn chi tiết](HUONG_DAN_THEM_ANH_CHI_TIET.md)
- [Ví dụ](VI_DU_SU_DUNG_ANH.md)
- [Danh sách ảnh cần tìm](CAC_ANH_CAN_TIM.md)

---

## 📞 Support

Gặp vấn đề? Kiểm tra:
1. Tên file có đúng không? (`vn-2.jpg` chứ không phải `vn2.jpg`)
2. File có trong đúng folder không?
3. Đã refresh trang chưa? (Ctrl + F5)
4. Mở console (F12) xem có lỗi gì

---

**Made with ❤️ for Đại Hội X Project**
