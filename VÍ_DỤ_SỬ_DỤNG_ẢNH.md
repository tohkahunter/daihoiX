# Ví dụ Code sử dụng Ảnh và Video

## 1. Thêm Video Background vào Trang chủ

### File: `app/page.tsx`

```tsx
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Video Background */}
      <section className="relative h-screen overflow-hidden">
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/hero-background.mp4" type="video/mp4" />
        </video>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-historic-ink/85 to-primary/90" />

        {/* Content */}
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center text-white px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Logo Đại hội X */}
              <Image
                src="/images/hero/daihoi-logo.png"
                alt="Logo Đại hội X"
                width={200}
                height={200}
                className="mx-auto mb-8"
                priority
              />

              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                Đại hội X của Đảng
              </h1>
              <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
                Tìm hiểu và học tập về Đại hội đại biểu toàn quốc lần thứ X
                của Đảng Cộng sản Việt Nam
              </p>

              <Link
                href="/noi-dung"
                className="inline-block bg-gold text-historic-ink px-8 py-4 rounded-full font-bold text-lg hover:bg-gold-light transition-all"
              >
                Bắt đầu học tập
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="text-white text-center"
          >
            <p className="text-sm mb-2">Cuộn xuống</p>
            <svg className="w-6 h-6 mx-auto" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 3a1 1 0 011 1v10.586l2.293-2.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 14.586V4a1 1 0 011-1z" />
            </svg>
          </motion.div>
        </div>
      </section>

      {/* Rest of homepage content */}
    </div>
  );
}
```

---

## 2. Thêm Ảnh vào Timeline Events

### File: `app/timeline/page.tsx`

Thêm ảnh cho mỗi sự kiện:

```tsx
// Trong phần render event card
<div className="bg-white rounded-xl shadow-xl p-6 border-l-4">
  {/* Thêm ảnh cho sự kiện */}
  {event.image && (
    <div className="mb-4 rounded-lg overflow-hidden">
      <Image
        src={event.image}
        alt={event.title}
        width={800}
        height={600}
        className="w-full h-48 object-cover"
      />
    </div>
  )}

  {/* Nội dung sự kiện */}
  <h3 className="text-xl font-bold">{event.title}</h3>
  <p className="text-gray-600">{event.description}</p>
</div>
```

### File: `data/timeline.ts`

Thêm trường `image` vào mỗi event:

```tsx
export const timelineEvents: TimelineEvent[] = [
  {
    id: 'vn-2',
    date: '18-25/04/2006',
    title: 'Đại hội X của Đảng',
    description: '1.176 đại biểu, Nông Đức Mạnh được bầu làm Tổng bí thư...',
    type: 'vietnam',
    category: 'Chính trị',
    image: '/images/timeline/daihoi-x-2006.jpg' // ← Thêm dòng này
  },
  {
    id: 'vn-3',
    date: '07/11/2006',
    title: 'Gia nhập WTO',
    description: 'Trở thành thành viên thứ 150 của WTO...',
    type: 'vietnam',
    category: 'Kinh tế - Hội nhập',
    image: '/images/timeline/wto-2006.jpg' // ← Thêm dòng này
  },
  // ... các event khác
];
```

### File: `types/index.ts`

Cập nhật type definition:

```tsx
export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  type: 'vietnam' | 'world';
  category: string;
  image?: string; // ← Thêm trường optional này
}
```

---

## 3. Thêm Background Image cho các trang

### Ví dụ: Background cho Quiz Page

```tsx
<div
  className="min-h-screen"
  style={{
    backgroundImage: 'url(/images/background/quiz-bg.jpg)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed'
  }}
>
  {/* Overlay */}
  <div className="min-h-screen bg-white/90">
    {/* Content */}
  </div>
</div>
```

Hoặc dùng Tailwind:

```tsx
<div className="min-h-screen bg-[url('/images/background/quiz-bg.jpg')] bg-cover bg-center bg-fixed">
  <div className="min-h-screen bg-white/90">
    {/* Content */}
  </div>
</div>
```

---

## 4. Thêm Logo vào Footer

### File: `components/Footer.tsx`

```tsx
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-historic-ink to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Logo Section */}
        <div className="flex justify-center gap-8 mb-8">
          {/* Logo FPTU */}
          <Image
            src="/images/logo-fptu.png"
            alt="Logo FPTU"
            width={120}
            height={120}
            className="object-contain"
          />

          {/* Logo Nhóm */}
          <Image
            src="/images/logo-group.png"
            alt="Logo Nhóm 11"
            width={120}
            height={120}
            className="object-contain"
          />
        </div>

        {/* Rest of footer */}
      </div>
    </footer>
  );
}
```

---

## 5. Lazy Loading cho Ảnh

Để tối ưu performance, dùng lazy loading:

```tsx
<Image
  src="/images/timeline/apec-2006.jpg"
  alt="APEC 2006"
  width={800}
  height={600}
  loading="lazy" // ← Chỉ load khi scroll đến
  className="w-full h-auto"
/>
```

---

## 6. Placeholder Blur cho Ảnh

Tạo hiệu ứng blur khi đang load:

```tsx
<Image
  src="/images/hero/hero-banner.jpg"
  alt="Đại hội X"
  width={1920}
  height={1080}
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRg..." // Base64 của ảnh blur
  className="w-full h-auto"
/>
```

**Tạo blurDataURL online:** https://blurred.dev/

---

## 7. Responsive Images

Hiển thị ảnh khác nhau trên mobile và desktop:

```tsx
<picture>
  {/* Mobile */}
  <source
    media="(max-width: 768px)"
    srcSet="/images/hero/hero-banner-mobile.jpg"
  />
  {/* Desktop */}
  <source
    media="(min-width: 769px)"
    srcSet="/images/hero/hero-banner.jpg"
  />
  {/* Fallback */}
  <img
    src="/images/hero/hero-banner.jpg"
    alt="Đại hội X"
    className="w-full h-auto"
  />
</picture>
```

---

## 8. Gallery cho Trang Nội dung

Thêm gallery ảnh minh họa:

```tsx
const contentImages = [
  { src: '/images/content/kinh-te-thi-truong.jpg', title: 'Kinh tế thị trường' },
  { src: '/images/content/cong-nghiep-hoa.jpg', title: 'Công nghiệp hóa' },
  { src: '/images/content/nong-nghiep.jpg', title: 'Nông nghiệp' },
];

<div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
  {contentImages.map((img, index) => (
    <div key={index} className="group cursor-pointer">
      <Image
        src={img.src}
        alt={img.title}
        width={400}
        height={300}
        className="rounded-lg shadow-lg group-hover:shadow-xl transition-shadow"
      />
      <p className="text-center mt-2 font-semibold">{img.title}</p>
    </div>
  ))}
</div>
```

---

## 9. Kiểm tra Ảnh Tồn tại

Xử lý trường hợp ảnh không tồn tại:

```tsx
import { useState } from 'react';

function EventImage({ src, alt }: { src: string; alt: string }) {
  const [error, setError] = useState(false);

  if (error) {
    // Hiển thị placeholder khi ảnh lỗi
    return (
      <div className="w-full h-48 bg-gray-200 flex items-center justify-center rounded-lg">
        <p className="text-gray-500">Ảnh không khả dụng</p>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={800}
      height={600}
      onError={() => setError(true)}
      className="w-full h-48 object-cover rounded-lg"
    />
  );
}
```

---

## 10. Tối ưu Video

Nếu video quá nặng, dùng fallback image:

```tsx
<div className="relative h-screen">
  {/* Fallback Image */}
  <Image
    src="/images/hero/hero-banner.jpg"
    alt="Background"
    fill
    className="object-cover"
    priority
  />

  {/* Video (chỉ load trên desktop) */}
  <video
    autoPlay
    loop
    muted
    playsInline
    className="absolute inset-0 w-full h-full object-cover hidden md:block"
  >
    <source src="/videos/hero-background.mp4" type="video/mp4" />
  </video>

  {/* Content */}
</div>
```

---

## Checklist sau khi thêm ảnh

- [ ] Tất cả ảnh đã được thêm vào đúng thư mục
- [ ] Tên file ảnh trùng khớp với code
- [ ] Đã import `Image` từ `next/image`
- [ ] Đã test hiển thị trên localhost
- [ ] Đã test responsive (mobile, tablet, desktop)
- [ ] Ảnh load nhanh (< 500KB mỗi ảnh)
- [ ] Video < 10MB (nếu có)
- [ ] Không có lỗi console

---

Nếu cần hỗ trợ code cho trang cụ thể, hãy cho tôi biết!
