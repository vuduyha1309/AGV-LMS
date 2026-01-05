import db from "."

const userId = "7ade3952-db25-4df6-948f-8f221d634aed"

async function seed() {
  console.log("🌱 Bắt đầu seed dữ liệu...\n")

  // Kiểm tra user có tồn tại không
  const user = await db.user.findUnique({
    where: { id: userId },
  })

  if (!user) {
    console.error(`❌ User với ID ${userId} không tồn tại!`)
    console.log("💡 Vui lòng tạo user này trước hoặc thay đổi userId trong seed.ts")
    return
  }

  console.log(`✅ Đã tìm thấy user: ${user.email}\n`)

  // ==================== COURSES ====================
  console.log("📚 Đang tạo courses...")

  const courses = [
    {
      id: "course-001",
      title: "Lập trình Web với React và Next.js",
      description:
        "Học cách xây dựng ứng dụng web hiện đại với React và Next.js. Khóa học bao gồm các khái niệm cơ bản đến nâng cao, từ components, hooks, state management đến server-side rendering và deployment.",
      imageUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
      price: 1500000,
      duration: 4800,
      maxStudents: 50,
      status: "PUBLISHED" as const,
      categoryType: "PROGRAMMING" as const,
      level: "INTERMEDIATE" as const,
      isAutoEnroll: false,
      hasCertificate: true,
      teacherId: userId,
    },
    {
      id: "course-002",
      title: "UI/UX Design Fundamentals",
      description:
        "Khóa học thiết kế giao diện và trải nghiệm người dùng từ cơ bản đến nâng cao. Học cách sử dụng Figma, Adobe XD và các công cụ thiết kế phổ biến.",
      imageUrl: "https://images.unsplash.com/photo-1561070791-2526d30994b5",
      price: 1200000,
      duration: 3600,
      maxStudents: 40,
      status: "PUBLISHED" as const,
      categoryType: "DESIGN" as const,
      level: "BEGINNER" as const,
      isAutoEnroll: false,
      hasCertificate: true,
      teacherId: userId,
    },
    {
      id: "course-003",
      title: "Python cho Data Science",
      description:
        "Khóa học toàn diện về Python cho phân tích dữ liệu và machine learning. Bao gồm NumPy, Pandas, Matplotlib, Scikit-learn và các thư viện phổ biến.",
      imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5",
      price: 2000000,
      duration: 6000,
      maxStudents: 60,
      status: "PUBLISHED" as const,
      categoryType: "DATA_SCIENCE" as const,
      level: "ADVANCED" as const,
      isAutoEnroll: false,
      hasCertificate: true,
      teacherId: userId,
    },
    {
      id: "course-004",
      title: "Digital Marketing Master Class",
      description:
        "Học cách xây dựng và thực hiện chiến lược marketing số hiệu quả. Từ SEO, SEM, Social Media Marketing đến Email Marketing và Analytics.",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
      price: 1800000,
      duration: 4200,
      maxStudents: 100,
      status: "PUBLISHED" as const,
      categoryType: "MARKETING" as const,
      level: "INTERMEDIATE" as const,
      isAutoEnroll: true,
      hasCertificate: true,
      teacherId: userId,
    },
    {
      id: "course-005",
      title: "Khởi nghiệp và Quản trị Doanh nghiệp",
      description:
        "Khóa học về khởi nghiệp, phát triển ý tưởng kinh doanh, lập kế hoạch và quản trị doanh nghiệp hiệu quả.",
      imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40",
      price: 2500000,
      duration: 5400,
      maxStudents: 30,
      status: "DRAFT" as const,
      categoryType: "BUSINESS" as const,
      level: "ADVANCED" as const,
      isAutoEnroll: false,
      hasCertificate: false,
      teacherId: userId,
    },
  ]

  for (const course of courses) {
    try {
      await db.course.create({ data: course })
      console.log(`  ✅ ${course.title}`)
    } catch (error) {
      console.log(`  ⚠️  ${course.title} - Có thể đã tồn tại`)
    }
  }

  // ==================== ASSIGNMENTS ====================
  console.log("\n📝 Đang tạo assignments...")

  const assignments = [
    {
      id: "assignment-001",
      title: "Bài tập 1: Xây dựng Todo App với React",
      description:
        "Tạo một ứng dụng Todo List hoàn chỉnh với các tính năng: thêm, sửa, xóa, đánh dấu hoàn thành. Sử dụng React Hooks (useState, useEffect) và localStorage để lưu trữ dữ liệu.",
      courseId: "course-001",
      deadline: new Date("2025-01-20T23:59:59"),
      maxScore: 100,
      assignmentStatus: "PENDING" as const,
      assignmentType: "ESSAY" as const,
      canSubmitLate: true,
      shouldRequireFileUpload: true,
      rubric: {
        criteria: [
          {
            id: "c1",
            name: "Giao diện người dùng",
            maxScore: 20,
            description: "UI đẹp, responsive",
          },
          { id: "c2", name: "Chức năng", maxScore: 40, description: "Đầy đủ CRUD operations" },
          { id: "c3", name: "Code quality", maxScore: 25, description: "Code sạch, có comments" },
          { id: "c4", name: "Sáng tạo", maxScore: 15, description: "Tính năng đặc biệt" },
        ],
      },
    },
    {
      id: "assignment-002",
      title: "Bài tập 2: Blog Website với Next.js",
      description:
        "Xây dựng một trang blog cá nhân sử dụng Next.js với SSR/SSG. Hiển thị danh sách bài viết, chi tiết bài viết, và tính năng tìm kiếm.",
      courseId: "course-001",
      deadline: new Date("2025-02-10T23:59:59"),
      maxScore: 150,
      assignmentStatus: "PENDING" as const,
      assignmentType: "ESSAY" as const,
      canSubmitLate: true,
      shouldRequireFileUpload: true,
      rubric: {
        criteria: [
          { id: "c1", name: "SSR/SSG Implementation", maxScore: 40 },
          { id: "c2", name: "Routing & Navigation", maxScore: 30 },
          { id: "c3", name: "Design & UX", maxScore: 40 },
          { id: "c4", name: "Performance", maxScore: 40 },
        ],
      },
    },
    {
      id: "assignment-003",
      title: "Quiz: React Hooks và State Management",
      description:
        "Trắc nghiệm kiến thức về React Hooks (useState, useEffect, useContext, useReducer) và các pattern quản lý state.",
      courseId: "course-001",
      deadline: new Date("2025-01-15T23:59:59"),
      maxScore: 50,
      assignmentStatus: "UNDER_REVIEW" as const,
      assignmentType: "MULTIPLE_CHOICE" as const,
      canSubmitLate: false,
      shouldRequireFileUpload: false,
    },
    {
      id: "assignment-004",
      title: "Thiết kế Mobile App UI",
      description:
        "Thiết kế giao diện hoàn chỉnh cho một ứng dụng mobile (iOS hoặc Android). Bao gồm ít nhất 5 màn hình chính với prototype tương tác.",
      courseId: "course-002",
      deadline: new Date("2025-01-25T23:59:59"),
      maxScore: 100,
      assignmentStatus: "PENDING" as const,
      assignmentType: "ESSAY" as const,
      canSubmitLate: true,
      shouldRequireFileUpload: true,
      rubric: {
        criteria: [
          { id: "c1", name: "Visual Design", maxScore: 30 },
          { id: "c2", name: "User Experience", maxScore: 30 },
          { id: "c3", name: "Consistency", maxScore: 20 },
          { id: "c4", name: "Innovation", maxScore: 20 },
        ],
      },
    },
    {
      id: "assignment-005",
      title: "Nghiên cứu User Research",
      description:
        "Thực hiện một dự án user research nhỏ: phỏng vấn ít nhất 5 người dùng, tạo personas và user journey map.",
      courseId: "course-002",
      deadline: new Date("2025-02-05T23:59:59"),
      maxScore: 80,
      assignmentStatus: "PENDING" as const,
      assignmentType: "ESSAY" as const,
      canSubmitLate: false,
      shouldRequireFileUpload: true,
      rubric: {
        criteria: [
          { id: "c1", name: "Research Quality", maxScore: 35 },
          { id: "c2", name: "Personas", maxScore: 25 },
          { id: "c3", name: "User Journey", maxScore: 20 },
        ],
      },
    },
    {
      id: "assignment-006",
      title: "Phân tích dữ liệu với Pandas",
      description:
        "Sử dụng Pandas để phân tích một dataset về bán hàng. Tạo báo cáo với các biểu đồ và insights từ dữ liệu.",
      courseId: "course-003",
      deadline: new Date("2025-01-30T23:59:59"),
      maxScore: 120,
      assignmentStatus: "PENDING" as const,
      assignmentType: "ESSAY" as const,
      canSubmitLate: true,
      shouldRequireFileUpload: true,
      rubric: {
        criteria: [
          { id: "c1", name: "Data Cleaning", maxScore: 30 },
          { id: "c2", name: "Analysis", maxScore: 40 },
          { id: "c3", name: "Visualization", maxScore: 30 },
          { id: "c4", name: "Insights", maxScore: 20 },
        ],
      },
    },
    {
      id: "assignment-007",
      title: "Dự án Machine Learning",
      description:
        "Xây dựng một mô hình machine learning để dự đoán giá nhà. Sử dụng Scikit-learn, train model, evaluate và tạo báo cáo chi tiết.",
      courseId: "course-003",
      deadline: new Date("2025-02-20T23:59:59"),
      maxScore: 200,
      assignmentStatus: "PENDING" as const,
      assignmentType: "ESSAY" as const,
      canSubmitLate: true,
      shouldRequireFileUpload: true,
      rubric: {
        criteria: [
          { id: "c1", name: "Data Preprocessing", maxScore: 40 },
          { id: "c2", name: "Model Selection", maxScore: 40 },
          { id: "c3", name: "Model Performance", maxScore: 60 },
          { id: "c4", name: "Documentation", maxScore: 60 },
        ],
      },
    },
    {
      id: "assignment-008",
      title: "Chiến lược SEO cho Website",
      description:
        "Phân tích một website thực tế và đề xuất chiến lược SEO tổng thể. Bao gồm keyword research, on-page và off-page SEO.",
      courseId: "course-004",
      deadline: new Date("2025-01-28T23:59:59"),
      maxScore: 100,
      assignmentStatus: "PENDING" as const,
      assignmentType: "ESSAY" as const,
      canSubmitLate: true,
      shouldRequireFileUpload: true,
      rubric: {
        criteria: [
          { id: "c1", name: "Keyword Research", maxScore: 25 },
          { id: "c2", name: "On-page SEO", maxScore: 25 },
          { id: "c3", name: "Off-page Strategy", maxScore: 25 },
          { id: "c4", name: "Action Plan", maxScore: 25 },
        ],
      },
    },
    {
      id: "assignment-009",
      title: "Facebook Ads Campaign",
      description:
        "Thiết kế một chiến dịch quảng cáo Facebook hoàn chỉnh cho một sản phẩm/dịch vụ. Bao gồm audience targeting, ad creative và budget plan.",
      courseId: "course-004",
      deadline: new Date("2025-02-15T23:59:59"),
      maxScore: 90,
      assignmentStatus: "PENDING" as const,
      assignmentType: "ESSAY" as const,
      canSubmitLate: false,
      shouldRequireFileUpload: true,
      rubric: {
        criteria: [
          { id: "c1", name: "Targeting Strategy", maxScore: 30 },
          { id: "c2", name: "Ad Creative", maxScore: 30 },
          { id: "c3", name: "Budget & ROI", maxScore: 30 },
        ],
      },
    },
    // Thêm assignments cho Course 001
    {
      id: "assignment-010",
      title: "Bài tập 3: E-commerce Product Page",
      description:
        "Xây dựng trang chi tiết sản phẩm cho website thương mại điện tử. Bao gồm: gallery ảnh, thông tin sản phẩm, reviews, add to cart, và related products.",
      courseId: "course-001",
      deadline: new Date("2025-02-25T23:59:59"),
      maxScore: 130,
      assignmentStatus: "PENDING" as const,
      assignmentType: "ESSAY" as const,
      canSubmitLate: true,
      shouldRequireFileUpload: true,
      rubric: {
        criteria: [
          { id: "c1", name: "Component Structure", maxScore: 30 },
          { id: "c2", name: "State Management", maxScore: 35 },
          { id: "c3", name: "UI/UX Design", maxScore: 35 },
          { id: "c4", name: "Responsive Design", maxScore: 30 },
        ],
      },
    },
    {
      id: "assignment-011",
      title: "Bài tập 4: Authentication System",
      description:
        "Tạo hệ thống đăng nhập/đăng ký với Next.js. Bao gồm form validation, protected routes, session management, và forgot password flow.",
      courseId: "course-001",
      deadline: new Date("2025-03-05T23:59:59"),
      maxScore: 180,
      assignmentStatus: "PENDING" as const,
      assignmentType: "ESSAY" as const,
      canSubmitLate: true,
      shouldRequireFileUpload: true,
      rubric: {
        criteria: [
          { id: "c1", name: "Security Implementation", maxScore: 50 },
          { id: "c2", name: "Form Validation", maxScore: 40 },
          { id: "c3", name: "User Flow", maxScore: 45 },
          { id: "c4", name: "Error Handling", maxScore: 45 },
        ],
      },
    },
    {
      id: "assignment-012",
      title: "Quiz: Next.js App Router và Server Components",
      description:
        "Trắc nghiệm về App Router, Server Components, Client Components, và các tính năng mới của Next.js 13+.",
      courseId: "course-001",
      deadline: new Date("2025-02-20T23:59:59"),
      maxScore: 60,
      assignmentStatus: "PENDING" as const,
      assignmentType: "MULTIPLE_CHOICE" as const,
      canSubmitLate: false,
      shouldRequireFileUpload: false,
    },
    // Thêm assignments cho Course 002 - UI/UX Design
    {
      id: "assignment-013",
      title: "Website Redesign Case Study",
      description:
        "Chọn một website hiện có và thực hiện redesign hoàn chỉnh. Trình bày quá trình phân tích, wireframes, mockups và prototype.",
      courseId: "course-002",
      deadline: new Date("2025-02-28T23:59:59"),
      maxScore: 150,
      assignmentStatus: "PENDING" as const,
      assignmentType: "ESSAY" as const,
      canSubmitLate: true,
      shouldRequireFileUpload: true,
      rubric: {
        criteria: [
          { id: "c1", name: "Problem Analysis", maxScore: 35 },
          { id: "c2", name: "Wireframes", maxScore: 30 },
          { id: "c3", name: "Visual Design", maxScore: 40 },
          { id: "c4", name: "Prototype", maxScore: 45 },
        ],
      },
    },
    {
      id: "assignment-014",
      title: "Design System Creation",
      description:
        "Tạo một design system hoàn chỉnh bao gồm: color palette, typography, components library, spacing system và documentation.",
      courseId: "course-002",
      deadline: new Date("2025-03-10T23:59:59"),
      maxScore: 120,
      assignmentStatus: "PENDING" as const,
      assignmentType: "ESSAY" as const,
      canSubmitLate: false,
      shouldRequireFileUpload: true,
      rubric: {
        criteria: [
          { id: "c1", name: "Consistency", maxScore: 35 },
          { id: "c2", name: "Components Quality", maxScore: 40 },
          { id: "c3", name: "Documentation", maxScore: 25 },
          { id: "c4", name: "Scalability", maxScore: 20 },
        ],
      },
    },
    {
      id: "assignment-015",
      title: "Quiz: Design Principles và Color Theory",
      description:
        "Trắc nghiệm về các nguyên tắc thiết kế, lý thuyết màu sắc, typography và accessibility.",
      courseId: "course-002",
      deadline: new Date("2025-02-15T23:59:59"),
      maxScore: 50,
      assignmentStatus: "PENDING" as const,
      assignmentType: "MULTIPLE_CHOICE" as const,
      canSubmitLate: false,
      shouldRequireFileUpload: false,
    },
    // Thêm assignments cho Course 003 - Python Data Science
    {
      id: "assignment-016",
      title: "Exploratory Data Analysis (EDA)",
      description:
        "Thực hiện EDA trên dataset Titanic hoặc tương tự. Phân tích các biến, tìm correlations, xử lý missing values và visualize insights.",
      courseId: "course-003",
      deadline: new Date("2025-02-08T23:59:59"),
      maxScore: 100,
      assignmentStatus: "PENDING" as const,
      assignmentType: "ESSAY" as const,
      canSubmitLate: true,
      shouldRequireFileUpload: true,
      rubric: {
        criteria: [
          { id: "c1", name: "Data Understanding", maxScore: 25 },
          { id: "c2", name: "Statistical Analysis", maxScore: 30 },
          { id: "c3", name: "Visualizations", maxScore: 25 },
          { id: "c4", name: "Insights Quality", maxScore: 20 },
        ],
      },
    },
    {
      id: "assignment-017",
      title: "Time Series Analysis & Forecasting",
      description:
        "Phân tích dữ liệu time series (sales, stock prices, etc.) và xây dựng model để dự đoán xu hướng tương lai.",
      courseId: "course-003",
      deadline: new Date("2025-03-01T23:59:59"),
      maxScore: 160,
      assignmentStatus: "PENDING" as const,
      assignmentType: "ESSAY" as const,
      canSubmitLate: true,
      shouldRequireFileUpload: true,
      rubric: {
        criteria: [
          { id: "c1", name: "Time Series Understanding", maxScore: 40 },
          { id: "c2", name: "Model Selection", maxScore: 40 },
          { id: "c3", name: "Forecast Accuracy", maxScore: 40 },
          { id: "c4", name: "Interpretation", maxScore: 40 },
        ],
      },
    },
    {
      id: "assignment-018",
      title: "Quiz: NumPy và Pandas Fundamentals",
      description:
        "Trắc nghiệm về các operations cơ bản và nâng cao của NumPy arrays và Pandas DataFrames.",
      courseId: "course-003",
      deadline: new Date("2025-01-25T23:59:59"),
      maxScore: 50,
      assignmentStatus: "PENDING" as const,
      assignmentType: "MULTIPLE_CHOICE" as const,
      canSubmitLate: false,
      shouldRequireFileUpload: false,
    },
    {
      id: "assignment-019",
      title: "Natural Language Processing Project",
      description:
        "Xây dựng model phân loại text hoặc sentiment analysis. Sử dụng NLTK hoặc spaCy để preprocessing và scikit-learn cho modeling.",
      courseId: "course-003",
      deadline: new Date("2025-03-15T23:59:59"),
      maxScore: 170,
      assignmentStatus: "PENDING" as const,
      assignmentType: "ESSAY" as const,
      canSubmitLate: true,
      shouldRequireFileUpload: true,
      rubric: {
        criteria: [
          { id: "c1", name: "Text Preprocessing", maxScore: 40 },
          { id: "c2", name: "Feature Engineering", maxScore: 45 },
          { id: "c3", name: "Model Performance", maxScore: 45 },
          { id: "c4", name: "Documentation", maxScore: 40 },
        ],
      },
    },
    // Thêm assignments cho Course 004 - Digital Marketing
    {
      id: "assignment-020",
      title: "Content Marketing Strategy",
      description:
        "Xây dựng chiến lược content marketing 3 tháng cho một brand. Bao gồm content calendar, topic ideas, distribution channels và KPIs.",
      courseId: "course-004",
      deadline: new Date("2025-02-18T23:59:59"),
      maxScore: 110,
      assignmentStatus: "PENDING" as const,
      assignmentType: "ESSAY" as const,
      canSubmitLate: true,
      shouldRequireFileUpload: true,
      rubric: {
        criteria: [
          { id: "c1", name: "Strategy Quality", maxScore: 30 },
          { id: "c2", name: "Content Calendar", maxScore: 30 },
          { id: "c3", name: "Channel Selection", maxScore: 25 },
          { id: "c4", name: "KPI Definition", maxScore: 25 },
        ],
      },
    },
    {
      id: "assignment-021",
      title: "Email Marketing Campaign",
      description:
        "Thiết kế và viết email marketing campaign hoàn chỉnh: welcome series, promotional emails, và automated workflows.",
      courseId: "course-004",
      deadline: new Date("2025-03-05T23:59:59"),
      maxScore: 100,
      assignmentStatus: "PENDING" as const,
      assignmentType: "ESSAY" as const,
      canSubmitLate: false,
      shouldRequireFileUpload: true,
      rubric: {
        criteria: [
          { id: "c1", name: "Email Copy", maxScore: 30 },
          { id: "c2", name: "Design & Layout", maxScore: 25 },
          { id: "c3", name: "Automation Flow", maxScore: 25 },
          { id: "c4", name: "A/B Testing Plan", maxScore: 20 },
        ],
      },
    },
    {
      id: "assignment-022",
      title: "Quiz: Google Analytics và Marketing Metrics",
      description:
        "Trắc nghiệm về Google Analytics, các metrics quan trọng, conversion tracking và reporting.",
      courseId: "course-004",
      deadline: new Date("2025-02-12T23:59:59"),
      maxScore: 50,
      assignmentStatus: "PENDING" as const,
      assignmentType: "MULTIPLE_CHOICE" as const,
      canSubmitLate: false,
      shouldRequireFileUpload: false,
    },
    {
      id: "assignment-023",
      title: "Social Media Marketing Plan",
      description:
        "Lập kế hoạch marketing trên social media (Facebook, Instagram, TikTok) cho 1 sản phẩm. Bao gồm content strategy, posting schedule và engagement tactics.",
      courseId: "course-004",
      deadline: new Date("2025-03-20T23:59:59"),
      maxScore: 95,
      assignmentStatus: "PENDING" as const,
      assignmentType: "ESSAY" as const,
      canSubmitLate: true,
      shouldRequireFileUpload: true,
      rubric: {
        criteria: [
          { id: "c1", name: "Platform Strategy", maxScore: 25 },
          { id: "c2", name: "Content Ideas", maxScore: 30 },
          { id: "c3", name: "Engagement Plan", maxScore: 20 },
          { id: "c4", name: "Analytics Approach", maxScore: 20 },
        ],
      },
    },
    // Thêm assignments cho Course 005 - Business
    {
      id: "assignment-024",
      title: "Business Plan Development",
      description:
        "Viết business plan hoàn chỉnh cho một startup idea. Bao gồm: executive summary, market analysis, financial projections, và go-to-market strategy.",
      courseId: "course-005",
      deadline: new Date("2025-02-28T23:59:59"),
      maxScore: 200,
      assignmentStatus: "PENDING" as const,
      assignmentType: "ESSAY" as const,
      canSubmitLate: true,
      shouldRequireFileUpload: true,
      rubric: {
        criteria: [
          { id: "c1", name: "Market Analysis", maxScore: 50 },
          { id: "c2", name: "Business Model", maxScore: 50 },
          { id: "c3", name: "Financial Projections", maxScore: 50 },
          { id: "c4", name: "Execution Plan", maxScore: 50 },
        ],
      },
    },
    {
      id: "assignment-025",
      title: "Competitive Analysis Report",
      description:
        "Phân tích chi tiết 3-5 competitors trong một ngành cụ thể. SWOT analysis, positioning map, và strategic recommendations.",
      courseId: "course-005",
      deadline: new Date("2025-03-10T23:59:59"),
      maxScore: 120,
      assignmentStatus: "PENDING" as const,
      assignmentType: "ESSAY" as const,
      canSubmitLate: false,
      shouldRequireFileUpload: true,
      rubric: {
        criteria: [
          { id: "c1", name: "Research Depth", maxScore: 35 },
          { id: "c2", name: "SWOT Quality", maxScore: 30 },
          { id: "c3", name: "Strategic Insights", maxScore: 30 },
          { id: "c4", name: "Presentation", maxScore: 25 },
        ],
      },
    },
    {
      id: "assignment-026",
      title: "Pitch Deck Creation",
      description:
        "Tạo pitch deck 10-15 slides để present startup idea cho investors. Phải truyền tải được problem, solution, market opportunity và traction.",
      courseId: "course-005",
      deadline: new Date("2025-03-25T23:59:59"),
      maxScore: 150,
      assignmentStatus: "PENDING" as const,
      assignmentType: "ESSAY" as const,
      canSubmitLate: true,
      shouldRequireFileUpload: true,
      rubric: {
        criteria: [
          { id: "c1", name: "Story Flow", maxScore: 40 },
          { id: "c2", name: "Visual Design", maxScore: 35 },
          { id: "c3", name: "Data & Metrics", maxScore: 40 },
          { id: "c4", name: "Clarity & Impact", maxScore: 35 },
        ],
      },
    },
    {
      id: "assignment-027",
      title: "Quiz: Business Fundamentals và Strategy",
      description:
        "Trắc nghiệm về business models, strategy frameworks (Porter's Five Forces, Blue Ocean, etc.), và entrepreneurship basics.",
      courseId: "course-005",
      deadline: new Date("2025-02-25T23:59:59"),
      maxScore: 60,
      assignmentStatus: "PENDING" as const,
      assignmentType: "MULTIPLE_CHOICE" as const,
      canSubmitLate: false,
      shouldRequireFileUpload: false,
    },
  ]

  for (const assignment of assignments) {
    try {
      await db.assignment.create({ data: assignment })
      console.log(`  ✅ ${assignment.title}`)
    } catch (error) {
      console.log(`  ⚠️  ${assignment.title} - Có thể đã tồn tại`)
    }
  }

  console.log("\n✨ Hoàn thành seed dữ liệu!")
  console.log(`📊 Tổng kết: ${courses.length} courses, ${assignments.length} assignments`)
}

export default seed
