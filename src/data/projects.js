export const projects = [
  {
    id: 1,
    title: "HR Management Portal",
    slug: "hr-management-portal",
    shortDescription:
      "Comprehensive HR Management System for managing employees, departments, and organizational workflows.",
    fullDescription:
      "Designed and developed a comprehensive HR Management System for managing employees, departments, attendance, payroll, leave requests, and organizational workflows. The application supports role-based dashboards for Admin and Employees with secure authentication and real-time data updates.",
    role: "Frontend Developer",
    duration: "2025",
    status: "work in progress",
    thumbnail: "/hrportal.png",
    images: ["/hrportal.png", "/websitesc.png"],
    technologies: [
      "React.js",
      "Material UI",
      "JavaScript",
      "REST API",
      "Axios",
      "Git",
      "HTML5",
      "CSS3",
    ],
    features: [
      "Admin Dashboard with analytics",
      "Employee Dashboard",
      "Employee CRUD Operations",
      "Attendance Management",
      "Leave Request Module",
      "Payroll Module",
      "Role Based Access Control",
      "Secure Authentication Flow",
    ],
    highlights: [
      "Developed complete frontend using React.js and Material UI",
      "Converted Figma designs into responsive React components",
      "Created reusable UI components to maintain design consistency",
      "Integrated 40+ REST APIs",
      "Built Login, Signup and Authentication flow",
      "Implemented Role Based Access Control",
      "Table Pagination with Search and Filtering",
      "Form Validation",
      "Responsive Design across all devices",
    ],
    challenges: [
      {
        challenge: "Managing complex state across multiple modules",
        solution: "Implemented Redux Toolkit for centralized state management",
      },
      {
        challenge: "Handling 40+ API integrations efficiently",
        solution:
          "Created a centralized API service layer with error handling and loading states",
      },
    ],
    results: [
      "25% decrease in front-end bugs through reusable component architecture",
      "100% responsive across all devices",
      "Seamless role-based access for different user types",
    ],
  },
  {
    id: 2,
    title: "SainiCollection Website",
    slug: "sainicollection",
    link: "https://sainicollection.com",
    shortDescription:
      "Modern, responsive single-page website for a live commercial e-commerce platform.",
    fullDescription:
      "Designed and developed a modern, responsive single-page website for SainiCollection, a live commercial e-commerce platform. Created the complete user interface with engaging animations, seamless navigation, and mobile-first responsive design. Implemented contact form with backend API integration for customer inquiries and lead generation.",
    role: "Frontend Developer",
    duration: "2025",
    status: "Live",
    thumbnail: "/websitesc.png",
    images: ["/websitesc.png", "/hrportal.png"],
    technologies: [
      "React.js",
      "Material UI",
      "JavaScript",
      "REST API",
      "Axios",
      "Git",
      "HTML5",
      "CSS3",
    ],
    features: [
      "Modern UI with smooth animations",
      "Mobile-first responsive design",
      "Contact form with API integration",
      "Optimized performance",
      "SEO friendly structure",
    ],
    highlights: [
      "Designed and developed complete UI from scratch",
      "Created fully responsive single-page application",
      "Built modern, visually appealing user interface",
      "Implemented contact form with backend API integration",
      "Ensured cross-browser compatibility",
      "Optimized performance for fast loading times",
    ],
    challenges: [
      {
        challenge: "Creating engaging animations without performance impact",
        solution: "Used CSS animations and optimized rendering cycles",
      },
    ],
    results: [
      "Successful launch of live commercial website",
      "Fast loading times with optimized assets",
      "Seamless contact form integration",
    ],
  },
];
