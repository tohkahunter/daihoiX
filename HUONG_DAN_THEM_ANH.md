# Hướng dẫn thêm Ảnh và Video vào Website

## 📁 Cấu trúc thư mục

```
daihoiX/
├── public/
│   ├── images/              # Thư mục chứa ảnh
│   │   ├── hero/           # Ảnh cho trang chủ
│   │   ├── timeline/       # Ảnh cho timeline events
│   │   ├── content/        # Ảnh minh họa nội dung
│   │   ├── quiz/           # Ảnh cho quiz
│   │   └── background/     # Ảnh nền
│   └── videos/             # Thư mục chứa video
│       └── hero-bg.mp4     # Video background trang chủ
```

## 🖼️ Các vị trí cần thêm ảnh

### 1. **Trang chủ (Homepage)**

**Ảnh Hero Banner:**
- **Vị trí:** `public/images/hero/`
- **Tên file đề xuất:**
  - `hero-banner.jpg` - Banner chính (1920x1080px)
  - `daihoi-logo.png` - Logo Đại hội X (500x500px, nền trong suốt)
  - `party-flag.png` - Cờ đảng (512x512px)

**Video Background (Optional):**
- **Vị trí:** `public/videos/`
- **Tên file:** `hero-background.mp4`
- **Kích thước:** 1920x1080px, dung lượng < 10MB
- **Nội dung:** Video về Việt Nam, cờ đảng, hoặc cảnh Hà Nội

---

### 2. **Timeline**

**Ảnh cho các sự kiện:**
- **Vị trí:** `public/images/timeline/`
- **Tên file đề xuất:**
  - `wto-2006.jpg` - Lễ gia nhập WTO
  - `apec-2006.jpg` - APEC 2006 tại Hà Nội
  - `daihoi-x-2006.jpg` - Hình ảnh Đại hội X
  - `nong-duc-manh.jpg` - Tổng bí thư Nông Đức Mạnh
  - `china-wto-2001.jpg` - Trung Quốc gia nhập WTO
  - `financial-crisis-2008.jpg` - Khủng hoảng 2008
  - `vietnam-growth.jpg` - Phát triển kinh tế VN

**Kích thước:** 800x600px hoặc 16:9 aspect ratio

---

### 3. **Trang Nội dung**

**Ảnh minh họa các chủ đề:**
- **Vị trí:** `public/images/content/`
- **Tên file đề xuất:**
  - `kinh-te-thi-truong.jpg` - Kinh tế thị trường
  - `cong-nghiep-hoa.jpg` - Công nghiệp hóa, hiện đại hóa
  - `nong-nghiep.jpg` - Nông nghiệp, nông thôn
  - `giao-duc.jpg` - Giáo dục đào tạo
  - `hoi-nhap.jpg` - Hội nhập quốc tế
  - `xay-dung-dang.jpg` - Xây dựng Đảng

**Kích thước:** 1200x800px

---

### 4. **Quiz**

**Ảnh minh họa câu hỏi (Optional):**
- **Vị trí:** `public/images/quiz/`
- **Tên file:** `quiz-bg.jpg` - Background cho trang quiz
- **Kích thước:** 1920x1080px

---

### 5. **Footer**

**Logo và icon:**
- **Vị trí:** `public/images/`
- **Tên file:**
  - `logo-fptu.png` - Logo trường (nếu có)
  - `logo-group.png` - Logo nhóm (nếu có)

---

## 💻 Cách sử dụng ảnh trong code

### **Cách 1: Dùng thẻ img HTML thông thường**

```tsx
<img
  src="/images/hero/hero-banner.jpg"
  alt="Đại hội X"
  className="w-full h-auto"
/>
```

### **Cách 2: Dùng Next.js Image component (Tối ưu hơn)**

Next.js Image tự động optimize ảnh, lazy loading, responsive.

**Bước 1:** Import Image component
```tsx
import Image from 'next/image';
```

**Bước 2:** Sử dụng
```tsx
<Image
  src="/images/hero/hero-banner.jpg"
  alt="Đại hội X"
  width={1920}
  height={1080}
  className="w-full h-auto"
  priority // Ưu tiên load ảnh này trước
/>
```

---

## 🎬 Cách thêm Video Background

### **Ví dụ: Video background cho Hero section**

```tsx
<div className="relative h-screen overflow-hidden">
  {/* Video Background */}
  <video
    autoPlay
    loop
    muted
    playsInline
    className="absolute inset-0 w-full h-full object-cover opacity-30"
  >
    <source src="/videos/hero-background.mp4" type="video/mp4" />
  </video>

  {/* Overlay */}
  <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-historic-ink/80" />

  {/* Content */}
  <div className="relative z-10">
    <h1>Đại hội X</h1>
  </div>
</div>
```

**Lưu ý:**
- Video nên nhẹ (< 10MB) để tải nhanh
- Luôn có `muted` để autoplay hoạt động
- Có thể dùng opacity thấp để không lấn át nội dung

---

## 📝 Checklist thêm ảnh

### **Trang chủ:**
- [ ] `public/images/hero/hero-banner.jpg` - Banner chính
- [ ] `public/images/hero/daihoi-logo.png` - Logo Đại hội X
- [ ] `public/videos/hero-background.mp4` - Video background (optional)

### **Timeline:**
- [ ] `public/images/timeline/wto-2006.jpg`
- [ ] `public/images/timeline/apec-2006.jpg`
- [ ] `public/images/timeline/daihoi-x-2006.jpg`
- [ ] `public/images/timeline/financial-crisis-2008.jpg`

### **Nội dung:**
- [ ] `public/images/content/kinh-te-thi-truong.jpg`
- [ ] `public/images/content/cong-nghiep-hoa.jpg`
- [ ] `public/images/content/nong-nghiep.jpg`
- [ ] `public/images/content/giao-duc.jpg`

### **Footer:**
- [ ] `public/images/logo-fptu.png` (nếu có)
- [ ] `public/images/logo-group.png` (nếu có)

---

## 🎨 Khuyến nghị về ảnh

### **Định dạng:**
- **JPG/JPEG**: Cho ảnh phức tạp, nhiều màu sắc
- **PNG**: Cho ảnh có nền trong suốt (logo, icon)
- **WebP**: Format hiện đại, nhẹ hơn JPG/PNG (khuyến nghị)

### **Kích thước:**
- **Hero Banner**: 1920x1080px (Full HD)
- **Timeline Images**: 800x600px hoặc 1200x800px
- **Content Images**: 1200x800px
- **Thumbnails**: 400x300px
- **Icons/Logos**: 512x512px (PNG trong suốt)

### **Dung lượng:**
- Mỗi ảnh nên < 500KB
- Video background < 10MB
- Sử dụng công cụ nén: TinyPNG, Squoosh.app

### **Tên file:**
- Dùng chữ thường, không dấu
- Phân cách bằng dấu gạch ngang `-`
- Ví dụ: `dai-hoi-x-2006.jpg`, `wto-vietnam.jpg`

---

## 🔧 Tối ưu hóa

### **1. Sử dụng Next.js Image**
Next.js tự động optimize ảnh khi dùng component `<Image>`:
- Lazy loading (chỉ load khi scroll đến)
- Responsive images
- Tự động chuyển sang WebP
- Blur placeholder

### **2. Blur Placeholder**
```tsx
<Image
  src="/images/hero/hero-banner.jpg"
  alt="Đại hội X"
  width={1920}
  height={1080}
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,/9j/4AAQ..." // Base64 blur
/>
```

### **3. Preload ảnh quan trọng**
Thêm vào `<head>` trong layout:
```tsx
<link
  rel="preload"
  href="/images/hero/hero-banner.jpg"
  as="image"
/>
```

---

## 📚 Nguồn ảnh miễn phí

Nếu bạn cần ảnh minh họa:
- **Unsplash**: https://unsplash.com
- **Pexels**: https://pexels.com
- **Pixabay**: https://pixabay.com
- **Flickr Creative Commons**: https://flickr.com/creativecommons

Hoặc tìm kiếm ảnh lịch sử Việt Nam:
- VTV Images
- Báo Tuổi Trẻ, Thanh Niên (cẩn thận bản quyền)
- Wikipedia Commons

---

## ⚠️ Lưu ý bản quyền

- Chỉ sử dụng ảnh có quyền sử dụng miễn phí hoặc đã mua bản quyền
- Ghi rõ nguồn nếu cần thiết
- Đối với ảnh lịch sử: ưu tiên nguồn chính thức (Bảo tàng, Cơ quan nhà nước)

---

## 🚀 Sau khi thêm ảnh

1. **Kiểm tra hiển thị:**
   - Chạy `npm run dev`
   - Mở http://localhost:3001
   - Kiểm tra ảnh load đúng

2. **Kiểm tra responsive:**
   - Test trên mobile, tablet, desktop
   - Dùng Chrome DevTools (F12) > Toggle device toolbar

3. **Kiểm tra performance:**
   - Dùng Lighthouse trong Chrome DevTools
   - Đảm bảo điểm Performance > 80

---

Nếu cần hỗ trợ code cụ thể để thêm ảnh vào từng trang, hãy cho tôi biết!
