export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  featured?: boolean;
}

export interface SkillGroup {
  category: string;
  iconName: string;
  items: { name: string; level?: string }[];
}

export interface QuickFact {
  icon: string;
  text: string;
  subtext?: string;
}

export const profileData = {
  name: "Nguyên Xuân Phương",
  title: "Full-stack Developer",
  location: "Hồ Chí Minh, Việt Nam",
  email: "phuong.dev@example.com",
  website: "phuongdev.dev",
  github: "https://github.com/nguyenxuanphuong",
  linkedin: "https://linkedin.com/in/nguyenxuanphuong",
  
  shortBio: "Xin chào, mình là Nguyên Xuân Phương – một Full-stack Developer yêu thích xây dựng các sản phẩm web hiện đại, tối ưu trải nghiệm người dùng và khám phá những công nghệ mới.",
  
  heroHeadline: "I build modern, scalable and user-friendly web applications.",
  
  statusTag: "Available for freelance & interesting projects",
  
  aboutMe: "Mình là một developer trẻ đến từ Việt Nam, yêu thích lập trình web và xây dựng những sản phẩm có trải nghiệm người dùng tốt. Mình đặc biệt quan tâm đến frontend, backend và việc triển khai các ứng dụng web lên môi trường production.",
  
  quickFacts: [
    { icon: "GraduationCap", text: "Computer Science", label: "Học vấn" },
    { icon: "Code2", text: "3+ Years Coding", label: "Kinh nghiệm" },
    { icon: "MapPin", text: "Ho Chi Minh City", label: "Địa điểm" },
    { icon: "Rocket", text: "Open to New Projects", label: "Trạng thái" },
  ],
  
  skillGroups: [
    {
      category: "Frontend",
      iconName: "Layout",
      description: "Xây dựng giao diện responsive, hiện đại và tối ưu hiệu năng",
      items: [
        { name: "Vue.js" },
        { name: "React" },
        { name: "Next.js" },
        { name: "TypeScript" },
        { name: "Tailwind CSS" }
      ]
    },
    {
      category: "Backend",
      iconName: "Server",
      description: "Phát triển API tin cậy, kiến trúc scalable và xử lý dữ liệu",
      items: [
        { name: "Node.js" },
        { name: "NestJS" },
        { name: "REST API" },
        { name: "PostgreSQL" },
        { name: "Redis" }
      ]
    },
    {
      category: "Tools & DevOps",
      iconName: "Wrench",
      description: "Công cụ quản lý mã nguồn, đóng gói ứng dụng và môi trường làm việc",
      items: [
        { name: "Git" },
        { name: "GitHub" },
        { name: "Docker" },
        { name: "VS Code" },
        { name: "Linux" }
      ]
    }
  ],
  
  projects: [
    {
      id: "landing-page-builder",
      title: "Landing Page Builder",
      description: "Một nền tảng tạo landing page kéo-thả dành cho doanh nghiệp nhỏ. Giúp tùy chỉnh giao diện nhanh chóng, tối ưu hóa SEO và tốc độ tải trang.",
      tech: ["Vue.js", "TypeScript", "Node.js"],
      liveUrl: "https://demo.phuongdev.dev/landing-builder",
      githubUrl: "https://github.com/nguyenxuanphuong/landing-page-builder",
      featured: true
    },
    {
      id: "customer-support-system",
      title: "Customer Support System",
      description: "Hệ thống quản lý khách hàng và hỗ trợ trực tuyến realtime với kênh ticket, live chat và tích hợp thông báo tự động.",
      tech: ["Next.js", "NestJS", "PostgreSQL", "Redis"],
      liveUrl: "https://demo.phuongdev.dev/support-system",
      githubUrl: "https://github.com/nguyenxuanphuong/customer-support-system",
      featured: true
    },
    {
      id: "personal-finance",
      title: "Personal Finance",
      description: "Ứng dụng theo dõi thu nhập và chi tiêu cá nhân trực quan. Phân tích báo cáo chi tiêu hàng tháng với biểu đồ và cảnh báo ngân sách.",
      tech: ["Vue.js", "Node.js", "PostgreSQL"],
      liveUrl: "https://demo.phuongdev.dev/personal-finance",
      githubUrl: "https://github.com/nguyenxuanphuong/personal-finance-app",
      featured: true
    }
  ]
};
