# AGV Lms

Hệ thống quản lý học tập

```
MAIL WEB : http://localhost:8025/
S3 WEB : http://localhost:9001/
```

## Yêu cầu hệ thống

- Node.js (phiên bản 18 hoặc cao hơn)
- PostgreSQL
- npm hoặc yarn

## Cài đặt

1. **Clone repository**
   ```bash
   cs sandbox && cp .env.example .env
   docker compose up -d
   ```

2. **Cài đặt dependencies**
   ```bash
   npm install
   # hoặc
   yarn install
   ```

3. **Cấu hình môi trường**
   - Copy file `.env.example` thành `.env.local`
   ```bash
   cp .env.example .env
   ```
   - Chỉnh sửa file `.env` với thông tin cấu hình của bạn:
     - `DATABASE_URL`: URL kết nối PostgreSQL
     - `SESSION_SECRET_KEY`: Secret key cho session (tạo chuỗi ngẫu nhiên 32 ký tự)

4. **Setup database**
   ```bash
   # Tạo migration
   npx blitz prisma migrate dev
   
   # Hoặc nếu muốn reset database
   npx blitz prisma migrate reset
   ```

## Chạy development server

```bash
npm run dev
# hoặc
yarn dev
```

Ứng dụng sẽ chạy tại: [http://localhost:3000](http://localhost:3000)

## Các lệnh phát triển chính

- `npm run dev` - Chạy development server
- `npm run build` - Build production
- `npm start` - Chạy production server
- `npm run lint` - Kiểm tra code với ESLint
- `npm test` - Chạy tests
- `npx blitz prisma studio` - Mở Prisma Studio để quản lý database

## Tính năng chính

- **Authentication**: Đăng ký, đăng nhập, quên mật khẩu
- **User Management**: Quản lý người dùng với các vai trò khác nhau
- **Session Management**: Quản lý phiên đăng nhập an toàn
- **Database**: PostgreSQL với Prisma ORM

## Cấu trúc thư mục

```
AGVlms/
├── db/                    # Database schema và migrations
├── src/
│   └── app/
│       ├── (auth)/       # Module authentication
│       │   ├── components/ # Components UI
│       │   ├── mutations/  # Server actions
│       │   └── validations/ # Zod schemas
│       └── api/           # API routes
├── mailers/              # Email templates và logic
└── integrations/         # Third-party integrations
```

## Hỗ trợ

Nếu gặp lỗi khi chạy project:
1. Kiểm tra Node.js version (>= 18)
2. Kiểm tra PostgreSQL connection
3. Chạy `npm install` lại nếu cần
4. Kiểm tra file `.env.local` đã được cấu hình đúng