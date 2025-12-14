# Hướng dẫn Deploy lên Vercel

## Bước 1: Chuẩn bị

1. Tạo tài khoản GitHub (nếu chưa có): https://github.com
2. Tạo tài khoản Vercel (nếu chưa có): https://vercel.com
3. Kết nối Vercel với GitHub

## Bước 2: Push code lên GitHub

```bash
# Khởi tạo git repository (nếu chưa có)
git init

# Add tất cả files
git add .

# Commit
git commit -m "Initial commit: Đại hội X website"

# Tạo repository mới trên GitHub
# Sau đó push code lên

git remote add origin https://github.com/YOUR_USERNAME/daihoi-x.git
git branch -M main
git push -u origin main
```

## Bước 3: Deploy trên Vercel

### Cách 1: Sử dụng Vercel Dashboard (Dễ nhất)

1. Truy cập https://vercel.com/new
2. Click "Import Git Repository"
3. Chọn repository `daihoi-x` từ GitHub
4. Vercel sẽ tự động detect Next.js configuration
5. Click "Deploy"
6. Đợi vài phút để build hoàn tất
7. Nhận được URL: `https://daihoi-x-YOUR_USERNAME.vercel.app`

### Cách 2: Sử dụng Vercel CLI

```bash
# Cài đặt Vercel CLI
npm install -g vercel

# Login vào Vercel
vercel login

# Deploy
vercel

# Hoặc deploy production
vercel --prod
```

## Bước 4: Custom Domain (Optional)

1. Vào Vercel Dashboard → Settings → Domains
2. Thêm custom domain của bạn
3. Cấu hình DNS theo hướng dẫn

## Environment Variables

Project này không cần environment variables vì:
- Sử dụng LocalStorage cho storage
- Không có API keys
- Tất cả data đều static

## Cập nhật website

Mỗi khi push code mới lên GitHub, Vercel sẽ tự động:
1. Detect changes
2. Build lại project
3. Deploy version mới
4. Cập nhật production URL

```bash
# Sau khi sửa code
git add .
git commit -m "Update: mô tả thay đổi"
git push

# Vercel sẽ tự động deploy
```

## Kiểm tra build locally trước khi deploy

```bash
# Build production
npm run build

# Chạy production server
npm start

# Mở http://localhost:3000 để test
```

## Troubleshooting

### Build failed
- Check build logs trên Vercel Dashboard
- Đảm bảo đã commit tất cả files cần thiết
- Chạy `npm run build` locally để test

### Runtime errors
- Check Vercel Function logs
- LocalStorage chỉ hoạt động trên client-side
- Đảm bảo tất cả client components có directive 'use client'

### Performance issues
- Vercel cung cấp Edge Network tự động
- Next.js tự động optimize images và code splitting
- Sử dụng Vercel Analytics để monitor performance

## Link hữu ích

- Vercel Docs: https://vercel.com/docs
- Next.js Deployment: https://nextjs.org/docs/deployment
- Vercel Support: https://vercel.com/support

---

Chúc bạn deploy thành công! 🚀
