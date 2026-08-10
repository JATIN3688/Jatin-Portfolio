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
    images: [
      "/hrportal.png",
      "/hrportal2.png",
      "/hr3.png",
      "/hr4.png",
      "/hr5.png",
      "/hr6.png",
      "/hr7.png",
    ],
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
    images: [
      "/websitesc.png",
      "/sc2.png",
      "/sc3.png",
      "/sc4.png",
      "/sc5.png",
      "/sc6.png",
    ],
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
  {
    id: 3,

    title: "BlinkShare",

    slug: "blinkshare",
    link: "https://blink-share-seven.vercel.app/",
    github: "https://github.com/JATIN3688/Blink-Share",

    shortDescription:
      "Fast and secure file-sharing platform for uploading and sharing large files without user registration.",

    fullDescription:
      "Designed and developed BlinkShare, a no-login file-sharing platform inspired by Quick Share and AirDrop. Users can upload images, videos, PDFs, ZIP files, and documents, after which the platform generates a unique download link and QR code for easy sharing. The application uses a React frontend with a Node.js and Express backend, MongoDB for file metadata, and Backblaze B2 for cloud file storage.",

    role: "Full Stack Developer",

    duration: "2026",

    status: "Live",

    thumbnail: "/blinkshare.png",

    images: [
      "/blinkshare1.png",
      "/blinkshare2.png",
      "/blinkshare3.png",
      "/blinkshare4.png",
    ],

    technologies: [
      "React.js",
      "TailWind CSS",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Backblaze B2",
      "AWS SDK",
      "REST API",
      "Axios",
      "Multer",
      "Busboy",
      "QRCode",
      "UUID",
    ],

    features: [
      "No-login file sharing",
      "Large file upload support",
      "Drag and drop file upload",
      "Upload progress tracking",
      "Unique download link generation",
      "QR code generation",
      "File preview",
      "Direct file download",
      "Cloud file storage",
      "MongoDB metadata storage",
      "Support for images, videos, PDFs, ZIP and documents",
    ],

    highlights: [
      "Built the frontend using React.js and Material UI",
      "Developed REST APIs using Node.js and Express.js",
      "Implemented file upload handling using Multer and Busboy",
      "Integrated Backblaze B2 for cloud file storage",
      "Used AWS SDK for S3-compatible storage operations",
      "Implemented MongoDB with Mongoose for file metadata",
      "Generated unique download links using UUID",
      "Implemented QR code generation for file sharing",
      "Added upload progress tracking with Axios",
      "Built file preview and download functionality",
      "Designed a responsive interface for different screen sizes",
    ],

    challenges: [
      {
        challenge: "Handling large file uploads efficiently",
        solution:
          "Implemented a backend upload pipeline using Express.js, file upload middleware, and Backblaze B2 cloud storage.",
      },

      {
        challenge: "Tracking upload progress on the frontend",
        solution:
          "Implemented Axios upload progress handling to provide users with real-time upload progress feedback.",
      },

      {
        challenge: "Managing file metadata separately from cloud storage",
        solution:
          "Stored file metadata and unique identifiers in MongoDB while keeping the actual files in Backblaze B2.",
      },
    ],

    results: [
      "Successfully implemented a no-login file-sharing workflow",
      "Cloud-based file storage using Backblaze B2",
      "Unique download links and QR codes for easy file sharing",
      "Responsive file upload and download experience",
    ],
  },
];
