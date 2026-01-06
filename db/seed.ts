import {
  CategoryType,
  CourseLevel,
  CourseStatus,
  LessonType,
  PrismaClient,
  UserRole,
} from "@prisma/client"

const prisma = new PrismaClient()

// eslint-disable-next-line max-lines-per-function
async function main() {
  console.log("🌱 Starting seeding...")

  // 1. Tạo (hoặc tìm) một Giáo viên mẫu
  const teacher = await prisma.user.upsert({
    where: { email: "teacher@example.com" },
    update: {},
    create: {
      email: "teacher@example.com",
      name: "Nguyen Van Teacher",
      role: UserRole.TEACHER,
      bio: "Giảng viên có 10 năm kinh nghiệm trong ngành công nghệ.",
      image: "https://i.pravatar.cc/150?u=teacher",
    },
  })

  console.log(`👤 Teacher created: ${teacher.name} (${teacher.id})`)

  // 2. Xóa dữ liệu cũ (tùy chọn, để tránh duplicate khi chạy lại nhiều lần nếu không dùng upsert)
  // await prisma.course.deleteMany({ where: { teacherId: teacher.id } })

  // --- COURSE 1: Lập trình (Full nội dung, Published) ---
  const course1 = await prisma.course.create({
    data: {
      title: "Fullstack Next.js 14 Ultimate Course",
      description:
        "Khóa học toàn diện từ cơ bản đến nâng cao về Next.js, Prisma, TailwindCSS và PostgreSQL.",
      imageUrl: "https://picsum.photos/seed/nextjs/800/600",
      price: 199.0,
      duration: "4h",
      maxStudents: 500,
      status: CourseStatus.PUBLISHED,
      categoryType: CategoryType.PROGRAMMING,
      level: CourseLevel.INTERMEDIATE,
      isAutoEnroll: true,
      hasCertificate: true,
      teacherId: teacher.id,
      // Tạo luôn Modules và Lessons đi kèm
      modules: {
        create: [
          {
            title: "Chương 1: Giới thiệu & Cài đặt",
            position: 1,
            isPublished: true,
            lessons: {
              create: [
                {
                  title: "Cài đặt môi trường",
                  position: 1,
                  type: LessonType.VIDEO,
                  isPublished: true,
                  duration: "10m",
                },
                {
                  title: "Cấu trúc thư mục",
                  position: 2,
                  type: LessonType.TEXT,
                  isPublished: true,
                },
              ],
            },
          },
          {
            title: "Chương 2: Routing & Server Actions",
            position: 2,
            isPublished: true,
            lessons: {
              create: [
                {
                  title: "App Router cơ bản",
                  position: 1,
                  type: LessonType.VIDEO,
                  isPublished: true,
                },
              ],
            },
          },
        ],
      },
    },
  })
  console.log(`📚 Course 1 created: ${course1.title}`)

  // --- COURSE 2: Thiết kế (Draft, Miễn phí) ---
  const course2 = await prisma.course.create({
    data: {
      title: "Figma Mastery: UI/UX Design",
      description:
        "Học cách thiết kế giao diện người dùng chuyên nghiệp với Figma. Tư duy màu sắc và Typography.",
      imageUrl: "https://picsum.photos/seed/figma/800/600",
      price: 0, // Miễn phí
      duration: "1h",
      maxStudents: 1000,
      status: CourseStatus.DRAFT, // Đang soạn thảo
      categoryType: CategoryType.DESIGN,
      level: CourseLevel.BEGINNER,
      teacherId: teacher.id,
      modules: {
        create: [
          {
            title: "Làm quen với Figma",
            position: 1,
            isPublished: false,
            lessons: {
              create: [
                {
                  title: "Công cụ cơ bản",
                  position: 1,
                  type: LessonType.VIDEO,
                  isPublished: false,
                },
              ],
            },
          },
        ],
      },
    },
  })
  console.log(`📚 Course 2 created: ${course2.title}`)

  // --- COURSE 3: Kinh doanh (Archived, Nâng cao) ---
  const course3 = await prisma.course.create({
    data: {
      title: "Chiến lược quản trị doanh nghiệp 4.0",
      description: "Dành cho cấp quản lý và CEO. Phân tích dữ liệu và ra quyết định dựa trên AI.",
      imageUrl: "https://picsum.photos/seed/business/800/600",
      price: 599.0,
      status: CourseStatus.ARCHIVED, // Đã lưu trữ (không còn bán)
      categoryType: CategoryType.BUSINESS,
      level: CourseLevel.ADVANCED,
      teacherId: teacher.id,
      // Course này không tạo module để test trường hợp course rỗng
    },
  })
  console.log(`📚 Course 3 created: ${course3.title}`)

  console.log("✅ Seeding finished.")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
