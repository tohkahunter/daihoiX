# Đại hội X - Website tương tác về Lịch sử Đảng

Website học tập tương tác về Đại hội đại biểu toàn quốc lần thứ X của Đảng Cộng sản Việt Nam.

## Tính năng

### 📖 Nội dung
- Trình bày ngắn gọn các điểm chính của văn kiện Đại hội X
- Bố cục rõ ràng với sidebar navigation
- Highlight các nội dung quan trọng

### 🎯 Quiz
- 4 bộ quiz với 22 câu hỏi tổng hợp từ nội dung
- Giao diện tương tác, chọn đáp án dễ dàng
- Hiển thị kết quả chi tiết với giải thích sau mỗi câu
- Tự động lưu kết quả vào LocalStorage

### 📈 Timeline
- Dòng thời gian các sự kiện thế giới và Việt Nam giai đoạn Đại hội X
- Filter theo loại sự kiện (Việt Nam/Thế giới)
- Animation mượt mà khi scroll

### ⭐ Flashcard
- 20 flashcard ôn tập kiến thức nhanh
- Flip animation đẹp mắt
- Hỗ trợ phím tắt (Space, Arrow keys)
- Filter theo category

### 📊 Tiến độ
- Tracking số quiz đã làm, câu trả lời đúng, độ chính xác
- Hệ thống achievements (thành tích)
- Progress bar cho các mục tiêu
- Lịch sử làm bài chi tiết

## Công nghệ sử dụng

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animation**: Framer Motion
- **Storage**: LocalStorage API
- **Deploy**: Vercel

## Cài đặt

```bash
# Clone repository
git clone <repo-url>

# Cài đặt dependencies
npm install

# Chạy development server
npm run dev

# Build cho production
npm run build

# Start production server
npm start
```

## Cấu trúc thư mục

```
daihoiX/
├── app/                    # Next.js App Router pages
│   ├── flashcard/         # Trang Flashcard
│   ├── noi-dung/          # Trang Nội dung
│   ├── quiz/              # Trang Quiz
│   │   └── [id]/          # Dynamic route cho từng quiz
│   ├── tien-do/           # Trang Tiến độ
│   ├── timeline/          # Trang Timeline
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Trang chủ
├── components/            # React components
│   └── Navigation.tsx     # Navigation bar
├── data/                  # Data files
│   ├── quizzes.ts        # Quiz questions
│   ├── timeline.ts       # Timeline events
│   └── flashcards.ts     # Flashcard data
├── lib/                   # Utility functions
│   └── storage.ts        # LocalStorage helpers
└── types/                 # TypeScript types
    └── index.ts          # Type definitions
```

## Deploy lên Vercel

1. Push code lên GitHub
2. Import project từ Vercel Dashboard
3. Vercel sẽ tự động detect Next.js và deploy

Hoặc dùng Vercel CLI:

```bash
npm install -g vercel
vercel
```

## Tính năng LocalStorage

Website sử dụng LocalStorage để lưu:
- Tiến độ học tập (số quiz đã làm, câu đúng)
- Lịch sử làm bài quiz
- Achievements đã đạt được
- Độ chính xác trung bình

**Lưu ý**: Dữ liệu chỉ lưu trên trình duyệt hiện tại. Clear cache sẽ mất dữ liệu.

## Theme và Design

- **Màu chính**: Đỏ (#DA251D) - màu cờ Đảng
- **Màu phụ**: Vàng ngôi sao (#FFD700)
- **Background**: Màu giấy cổ (#F5F1E8)
- **Font**: Sans-serif hiện đại kết hợp với cảm giác truyền thống

## License

Dự án sản phẩm sáng tạo cho môn Lịch sử Đảng.

---

🎓 Made with ❤️ for learning Vietnamese Party History
