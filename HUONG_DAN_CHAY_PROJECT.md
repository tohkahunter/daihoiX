# 🚀 Hướng Dẫn Chạy Project - Đại Hội X

## ⚡ QUICK START - Chạy Ngay (3 Bước)

### BƯỚC 1️⃣: Cài đặt Dependencies
```bash
npm install
```
⏱️ **Thời gian:** 2-3 phút (lần đầu)

---

### BƯỚC 2️⃣: Chạy Development Server
```bash
npm run dev
```
⏱️ **Thời gian:** 10-20 giây

---

### BƯỚC 3️⃣: Mở Trình Duyệt
```
Mở: http://localhost:3000
```

**✨ XONG! Website đang chạy!**

---

## 📋 Chi Tiết Từng Bước

### 1. Kiểm tra yêu cầu hệ thống

Trước khi bắt đầu, đảm bảo máy bạn đã cài:

✅ **Node.js** (phiên bản 18 trở lên)
```bash
# Kiểm tra phiên bản Node
node --version
# Kết quả: v18.x.x hoặc cao hơn
```

✅ **npm** (đi kèm với Node.js)
```bash
# Kiểm tra phiên bản npm
npm --version
# Kết quả: 9.x.x hoặc cao hơn
```

**Chưa có Node.js?**
👉 Tải tại: https://nodejs.org (chọn bản LTS)

---

### 2. Mở Terminal/CMD tại thư mục project

**Windows:**
- Cách 1: Click chuột phải trong folder `daihoiX` → "Open in Terminal"
- Cách 2: Mở CMD, gõ: `cd f:\FPTU\project3w\daihoiX`

**Mac/Linux:**
```bash
cd /path/to/daihoiX
```

---

### 3. Cài đặt Dependencies

```bash
npm install
```

**Đang làm gì?**
- Tải tất cả thư viện cần thiết (Next.js, React, Tailwind, etc.)
- Lưu vào folder `node_modules/`

**Kết quả:**
```
✅ added xxx packages
✅ Done in xxs
```

**Lỗi thường gặp:**
- ❌ `npm not found` → Chưa cài Node.js
- ❌ `permission denied` → Chạy Terminal với quyền Admin

---

### 4. Chạy Development Server

```bash
npm run dev
```

**Đang làm gì?**
- Build project ở chế độ development
- Khởi động server tại port 3000
- Auto reload khi bạn sửa code

**Kết quả:**
```
✅ Local:    http://localhost:3000
✅ Ready in xxxms
```

**Server đang chạy! Không tắt Terminal này!**

---

### 5. Mở Trình Duyệt

```
http://localhost:3000
```

Hoặc:
```
http://127.0.0.1:3000
```

**Bạn sẽ thấy:**
- 🏠 Trang chủ với Hero Banner
- 📖 Menu: Nội dung, Quiz, Timeline, Flashcard
- ⭐ Logo Đại hội X

---

## 🎯 Các Trang Trong Website

| URL | Mô tả |
|-----|-------|
| `/` | Trang chủ |
| `/noi-dung` | Nội dung Đại hội X |
| `/timeline` | Timeline sự kiện lịch sử |
| `/quiz` | Danh sách Quiz |
| `/quiz/[id]` | Chi tiết Quiz |
| `/flashcard` | Flashcard ôn tập |
| `/tien-do` | Theo dõi tiến độ học tập |

---

## 🛠️ Các Lệnh Khác

### Build Production (Deploy)
```bash
npm run build
```
Tạo bản build tối ưu để deploy lên server

### Start Production Server
```bash
npm run start
```
Chạy production build (phải build trước)

### Lint Code
```bash
npm run lint
```
Kiểm tra lỗi code

---

## 🔧 Troubleshooting (Xử Lý Lỗi)

### ❌ Lỗi: Port 3000 đã được sử dụng

**Giải pháp 1:** Thay đổi port
```bash
# Windows
set PORT=3001 && npm run dev

# Mac/Linux
PORT=3001 npm run dev
```

**Giải pháp 2:** Tắt ứng dụng đang dùng port 3000

---

### ❌ Lỗi: `ENOENT: no such file or directory`

**Nguyên nhân:** Chưa chạy `npm install`

**Giải pháp:**
```bash
npm install
npm run dev
```

---

### ❌ Lỗi: `Module not found`

**Giải pháp:**
```bash
# Xóa node_modules và cài lại
rm -rf node_modules package-lock.json
npm install
npm run dev
```

---

### ❌ Trang web trắng xóa / Không load được

**Giải pháp:**
1. Kiểm tra Terminal xem có lỗi không
2. Clear cache trình duyệt (Ctrl + Shift + Delete)
3. Hard refresh (Ctrl + F5)
4. Thử trình duyệt khác

---

### ❌ Lỗi: `Error: Cannot find module 'next'`

**Giải pháp:**
```bash
npm install next react react-dom
npm run dev
```

---

### ❌ Ảnh/Video không hiển thị

**Kiểm tra:**
1. File có tồn tại trong `public/images/` hoặc `public/videos/`?
2. Tên file có đúng không? (chữ thường, đúng extension)
3. Đã refresh trang chưa? (Ctrl + F5)

**Xem thêm:** [BAT_DAU_O_DAY.md](BAT_DAU_O_DAY.md)

---

## 🔄 Hot Reload (Auto Refresh)

Next.js tự động refresh khi bạn sửa code!

**Thử ngay:**
1. Mở file `app/page.tsx`
2. Sửa text "Đại hội đại biểu toàn quốc lần thứ X"
3. Save (Ctrl + S)
4. Trang tự động reload! ✨

---

## 🌐 Deploy Lên Internet

### Option 1: Vercel (Miễn phí, dễ nhất)

1. Đăng ký tài khoản: https://vercel.com
2. Connect GitHub repository
3. Click "Deploy"
4. Done! 🎉

### Option 2: Netlify

1. Đăng ký: https://netlify.com
2. Drag & drop folder hoặc connect Git
3. Build command: `npm run build`
4. Deploy! 🚀

**Xem hướng dẫn chi tiết:** [DEPLOY.md](DEPLOY.md) (nếu có)

---

## 📱 Test Responsive (Mobile/Tablet)

### Cách 1: Chrome DevTools
1. Mở website: http://localhost:3000
2. Nhấn F12
3. Click icon "Toggle device toolbar" (Ctrl + Shift + M)
4. Chọn thiết bị: iPhone, iPad, v.v.

### Cách 2: Test trên điện thoại thật
1. Laptop và điện thoại cùng WiFi
2. Tìm IP laptop:
   ```bash
   # Windows
   ipconfig

   # Mac/Linux
   ifconfig
   ```
3. Mở trên điện thoại: `http://192.168.x.x:3000`

---

## 📊 Performance Check

### Lighthouse (Chrome)
1. Mở website: http://localhost:3000
2. F12 → Tab "Lighthouse"
3. Click "Analyze page load"
4. Xem điểm Performance, SEO, Accessibility

**Target:**
- Performance: > 80
- SEO: > 90
- Accessibility: > 80

---

## 🎨 Sửa Code (Developer)

### Cấu trúc thư mục quan trọng:

```
daihoiX/
├── app/                    # Pages (Next.js App Router)
│   ├── page.tsx           # Trang chủ
│   ├── timeline/page.tsx  # Timeline page
│   └── quiz/page.tsx      # Quiz page
├── components/            # Reusable components
│   ├── Navigation.tsx     # Menu
│   └── Footer.tsx         # Footer
├── data/                  # Static data
│   ├── timeline.ts        # Dữ liệu timeline
│   ├── quizzes.ts         # Dữ liệu quiz
│   └── flashcards.ts      # Dữ liệu flashcard
├── lib/                   # Utilities
│   └── storage.ts         # LocalStorage helper
├── types/                 # TypeScript types
│   └── index.ts           # Type definitions
├── public/                # Static files
│   ├── images/           # Ảnh
│   └── videos/           # Video
└── tailwind.config.ts    # Tailwind CSS config
```

### Sửa nội dung:
- **Timeline:** `data/timeline.ts`
- **Quiz:** `data/quizzes.ts`
- **Flashcard:** `data/flashcards.ts`

### Sửa giao diện:
- **Màu sắc:** `tailwind.config.ts`
- **Layout:** `app/layout.tsx`
- **Components:** `components/`

---

## 🎓 Học Thêm

### Next.js Documentation
📖 https://nextjs.org/docs

### React Documentation
⚛️ https://react.dev

### Tailwind CSS
🎨 https://tailwindcss.com/docs

---

## ✅ Checklist Chạy Project Thành Công

- [ ] Đã cài Node.js (v18+)
- [ ] Đã chạy `npm install` thành công
- [ ] Đã chạy `npm run dev` thành công
- [ ] Mở được http://localhost:3000
- [ ] Trang chủ hiển thị đầy đủ
- [ ] Điều hướng giữa các trang OK
- [ ] (Optional) Đã thêm ảnh vào timeline
- [ ] (Optional) Đã test responsive

---

## 📞 Hỗ Trợ

### Gặp lỗi không giải quyết được?

1. **Check Terminal:** Xem lỗi gì
2. **Google lỗi:** Copy thông báo lỗi vào Google
3. **Clear & Reinstall:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   npm run dev
   ```
4. **Restart máy:** Đôi khi hiệu quả! 😄

---

## 🎉 Thành Công!

Website đang chạy tại: **http://localhost:3000**

**Tiếp theo:**
- 👉 Thêm ảnh: [BAT_DAU_O_DAY.md](BAT_DAU_O_DAY.md)
- 👉 Sửa nội dung: `data/timeline.ts`, `data/quizzes.ts`
- 👉 Customize: `tailwind.config.ts`

---

**Chúc bạn làm việc vui vẻ! 🚀**
