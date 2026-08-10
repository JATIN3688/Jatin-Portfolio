import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  Button,
  useTheme,
  Divider,
} from "@mui/material";
import { ArrowBack, ArrowForward } from "@mui/icons-material";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, Keyboard } from "swiper/modules";
import { projects } from "../data/projects";
import {
  PiCheckCircleFill,
  PiStarFill,
  PiRocketLaunchFill,
  PiShieldCheckFill,
  PiLightningFill,
  PiGearFill,
  PiUsersFill,
  PiChartBarFill,
  PiWarningFill,
  PiClockFill,
  PiArrowSquareOutFill,
  PiGithubLogoFill,
} from "react-icons/pi";
import {
  SiReact,
  SiJavascript,
  SiMui,
  SiRedux,
  SiAxios,
  SiHtml5,
  SiCss,
  SiGit,
  SiGithub,
  SiJsonwebtokens,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiVercel,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Tech stack with original icons
const techIcons = {
  "React.js": { icon: <SiReact />, color: "#61DAFB" },
  JavaScript: { icon: <SiJavascript />, color: "#F7DF1E" },
  "Material UI": { icon: <SiMui />, color: "#007FFF" },
  "Redux Toolkit": { icon: <SiRedux />, color: "#764ABC" },
  Axios: { icon: <SiAxios />, color: "#5A29E4" },
  HTML5: { icon: <SiHtml5 />, color: "#E34F26" },
  CSS3: { icon: <SiCss />, color: "#1572B6" },
  Git: { icon: <SiGit />, color: "#F05032" },
  GitHub: { icon: <SiGithub />, color: "#181717" },
  "REST API": { icon: <TbApi />, color: "#10B981" },
  JWT: { icon: <SiJsonwebtokens />, color: "#000000" },
  "Node.js": { icon: <SiNodedotjs />, color: "#339933" },
  "Express.js": { icon: <SiExpress />, color: "#000000" },
  MySQL: { icon: <SiMysql />, color: "#4479A1" },
  Vercel: { icon: <SiVercel />, color: "#000000" },
  "Context API": { icon: <SiReact />, color: "#61DAFB" },
};

const ProjectDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();

  const project = projects.find((p) => p.slug === slug);
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  if (!project) {
    return (
      <Container sx={{ py: 10, textAlign: "center" }}>
        <Typography variant="h4">Project not found</Typography>
        <Button onClick={() => navigate("/")} sx={{ mt: 2 }}>
          Back to Home
        </Button>
      </Container>
    );
  }

  const isHRPortal = project.slug === "hr-management-portal";
  const isSainiCollection = project.slug === "sainicollection";
  const isBlinkShare = project.slug === "blinkshare";

  const sliderImages =
    project.images && project.images.length > 0
      ? project.images
      : Array.from(
          { length: 8 },
          (_, i) => `/projects/${project.slug}-${i + 1}.png`,
        );

  // HR Portal specific content
  const hrFeatures = [
    "Authentication (Login/Logout/Forgot Password/OTP)",
    "JWT Authentication & Protected Routes",
    "Role Based Access Control (Admin/HR/Employee)",
    "Admin Dashboard with Analytics & Charts",
    "Employee Dashboard with Quick Actions",
    "Employee CRUD Operations with Search & Filter",
    "Department & Designation Management",
    "Attendance Management (Check-in/Check-out)",
    "Leave Request Module with Approval Workflow",
    "Payroll Overview & Salary Records",
    "Profile Management with Document Upload",
    "Table Pagination, Search, Filter & Sorting",
    "Form Validation across all modules",
    "Responsive Design (Desktop, Tablet, Mobile)",
    "Loading Skeleton & Toast Notifications",
    "API Error Handling with Retry Logic",
  ];

  const hrModules = [
    {
      title: "Admin Module",
      icon: <PiShieldCheckFill />,
      color: "#2563eb",
      items: [
        "Complete system control and user management",
        "Create & manage departments and designations",
        "View all employee records with full CRUD",
        "Approve or reject leave requests",
        "Monitor attendance across organization",
        "Generate reports and analytics",
        "Manage payroll and salary records",
        "System settings and configuration",
      ],
    },
    {
      title: "HR Module",
      icon: <PiUsersFill />,
      color: "#0d9488",
      items: [
        "Employee onboarding and offboarding",
        "Manage leave policies and approvals",
        "Track attendance and work hours",
        "Handle recruitment and interviews",
        "Performance review management",
        "Document and certificate management",
      ],
    },
    {
      title: "Employee Module",
      icon: <PiChartBarFill />,
      color: "#8b5cf6",
      items: [
        "View personal profile and documents",
        "Apply for leaves and track status",
        "Mark daily attendance",
        "View salary slips and payroll details",
        "Update personal information",
        "View holiday calendar and notices",
      ],
    },
  ];

  const hrChallenges = [
    {
      challenge: "Managing complex state across 40+ API endpoints",
      solution:
        "Implemented Redux Toolkit with centralized API service layer and interceptors",
    },
    {
      challenge: "Role-based UI rendering for 3 different user types",
      solution:
        "Created role-based component wrappers and custom permission hooks",
    },
    {
      challenge: "Performance with large data tables and complex forms",
      solution:
        "Used pagination, debouncing, React.memo, and lazy loading techniques",
    },
    {
      challenge: "Complex form validation across multiple modules",
      solution:
        "Built reusable validation hooks with custom error handling patterns",
    },
  ];

  // SainiCollection specific content
  const scFeatures = [
    "Modern, visually appealing single-page design",
    "Fully responsive across all devices (Mobile-first)",
    "Smooth CSS animations and transitions",
    "Contact form with REST API integration",
    "Optimized performance with fast loading times",
    "Cross-browser compatibility (Chrome, Firefox, Safari, Edge)",
    "SEO-friendly structure and meta tags",
    "Reusable React component architecture",
    "Clean and maintainable code structure",
    "Deployed on production server",
  ];

  const scChallenges = [
    {
      challenge: "Creating engaging animations without impacting performance",
      solution:
        "Used CSS animations and optimized rendering cycles for smooth experience",
    },
    {
      challenge:
        "Ensuring pixel-perfect responsive design across all breakpoints",
      solution:
        "Implemented mobile-first approach with thorough testing on real devices",
    },
  ];

  // Select content based on project
  const allFeatures = isHRPortal ? hrFeatures : scFeatures;
  const modules = isHRPortal ? hrModules : [];
  const challengesList = isHRPortal ? hrChallenges : scChallenges;

  const frontendResponsibilities = isHRPortal
    ? [
        "Designed complete responsive UI from Figma designs",
        "Built 40+ reusable React components with Material UI",
        "Integrated 40+ REST APIs using Axios with error handling",
        "Implemented JWT authentication with protected routing",
        "Created reusable form components with validation",
        "Built Redux Toolkit state management architecture",
        "Implemented role-based rendering and permissions",
        "Added loading skeletons and toast notifications",
        "Developed search, filter, sorting, and pagination",
        "Created dashboard charts and data tables",
        "Optimized performance with React.memo and lazy loading",
        "Maintained clean folder structure and Git version control",
      ]
    : [
        "Designed complete UI from scratch as per company branding",
        "Created fully responsive single-page application",
        "Built modern, visually appealing user interface with animations",
        "Implemented contact form with backend API integration",
        "Ensured cross-browser compatibility across all major browsers",
        "Optimized performance for fast loading and smooth experience",
        "Deployed website to production environment",
        "Maintained clean, reusable component architecture",
      ];

  const optimizations = [
    "React.memo for preventing unnecessary re-renders",
    "useMemo & useCallback for expensive computations",
    "Lazy loading & code splitting for faster initial load",
    "Debounced search for API call optimization",
    "Pagination for large data sets",
    "Image optimization and lazy loading",
  ];

  const securityFeatures = isHRPortal
    ? [
        "JWT Token based authentication",
        "Protected routes with role verification",
        "Input validation and sanitization",
        "Secure API calls with error handling",
        "Role-based permission checks",
        "Token expiration and session timeout",
      ]
    : [
        "Input validation and sanitization on contact form",
        "Secure API calls with error handling",
        "HTTPS enforcement",
        "XSS protection",
      ];

  const futureEnhancements = isHRPortal
    ? [
        "AI-powered resume screening",
        "Advanced payroll management system",
        "Real-time chat module for employees",
        "Video interview integration",
        "Biometric attendance system",
        "Mobile application (React Native)",
      ]
    : [
        "Blog section for company updates",
        "Product showcase gallery",
        "Newsletter subscription",
        "Multi-language support",
        "Advanced analytics integration",
      ];

  const projectHighlights = isHRPortal
    ? [
        { value: "50+", label: "Screens", color: "#2563eb" },
        { value: "40+", label: "Reusable Components", color: "#0d9488" },
        { value: "40+", label: "REST APIs", color: "#8b5cf6" },
        { value: "3", label: "User Roles", color: "#f97316" },
        { value: "100%", label: "Responsive", color: "#10b981" },
      ]
    : [
        { value: "100%", label: "Responsive", color: "#10b981" },
        { value: "Fast", label: "Performance", color: "#2563eb" },
        { value: "Live", label: "Production", color: "#0d9488" },
        { value: "SEO", label: "Optimized", color: "#8b5cf6" },
        { value: "Modern", label: "UI/UX", color: "#f97316" },
      ];

  return (
    <Box
      sx={{
        pt: { xs: 8, md: 10 },
        pb: 8,
        background: theme.palette.background.default,
      }}
    >
      <Container maxWidth="lg">
        {/* Back Button */}
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate("/")}
          sx={{
            mb: 3,
            color: "primary.main",
            bgcolor: "transparent",
            fontWeight: 600,
            textTransform: "none",
            "&:hover": { bgcolor: "transparent" },
          }}
        >
          Back to Projects
        </Button>

        {/* Company Context Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card
            sx={{
              mb: 4,
              p: 3,
              background: "rgba(37, 99, 235, 0.04)",
              border: "1px solid",
              borderColor: "primary.main",
              borderRadius: 2,
              boxShadow: "none",
            }}
          >
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ lineHeight: 1.8, textAlign: "center" }}
            >
              {isHRPortal && (
                <>
                  🏢 <strong>SainiCollection Company Project</strong> — I
                  developed this project while working as a{" "}
                  <strong>Frontend Developer at SainiCollection</strong>. This
                  is an internal enterprise application currently under active
                  development. The HR Portal is being built to manage company
                  employees, attendance, payroll, and organizational workflows.
                  <Box
                    component="span"
                    sx={{
                      display: "block",
                      mt: 1,
                      color: "#f59e0b",
                      fontWeight: 600,
                    }}
                  >
                    🚧 Status: Work in Progress — Currently enhancing features
                    and maintaining development.
                  </Box>
                </>
              )}
              {isSainiCollection && (
                <>
                  🏢 <strong>SainiCollection Company Project</strong> — I
                  developed this project while working as a{" "}
                  <strong>Frontend Developer at SainiCollection</strong>. This
                  is the official company website that has been successfully
                  completed and deployed to production. It serves as the digital
                  face of SainiCollection, showcasing their products and
                  services.
                  <Box
                    component="span"
                    sx={{
                      display: "block",
                      mt: 1,
                      color: "#10b981",
                      fontWeight: 600,
                    }}
                  >
                    ✅ Status: Live & Deployed — Website is live and serving
                    customers.
                  </Box>
                </>
              )}
              {isBlinkShare && (
                <>
                  🚀 <strong>Personal Project</strong> — BlinkShare is an
                  independently developed full-stack file-sharing platform built
                  to make sharing large files fast, simple, and accessible
                  without requiring user registration.
                  <Box
                    component="span"
                    sx={{
                      display: "block",
                      mt: 1,
                      color: "#10b981",
                      fontWeight: 600,
                    }}
                  >
                    ✅ Status: Live & Deployed — BlinkShare is live and
                    available for users.
                  </Box>
                </>
              )}{" "}
            </Typography>
          </Card>
        </motion.div>

        {/* Image Slider */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card
            sx={{
              mb: 4,
              borderRadius: 3,
              overflow: "hidden",
              border: "1px solid",
              borderColor: "divider",
              boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
            }}
          >
            <Swiper
              modules={[Navigation, Pagination, Autoplay, Keyboard]}
              navigation
              pagination={{ clickable: true }}
              autoplay={{ delay: 3000, pauseOnMouseEnter: true }}
              keyboard={{ enabled: true }}
              loop={true}
              style={{ width: "100%", height: { xs: 250, sm: 400, md: 500 } }}
            >
              {sliderImages.map((img, index) => (
                <SwiperSlide key={index}>
                  <Box
                    component="img"
                    src={img}
                    alt={`${project.title} - ${index + 1}`}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.5s ease",
                      "&:hover": { transform: "scale(1.02)" },
                    }}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </Card>
        </motion.div>

        {/* Project Name & Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Typography
            variant="h3"
            fontWeight={800}
            gutterBottom
            sx={{ fontSize: { xs: "1.8rem", md: "2.5rem" } }}
          >
            {project.title}
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ mb: 3, fontWeight: 400 }}
          >
            {project.shortDescription}
          </Typography>
        </motion.div>

        {/* Tech Stack with Original Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Typography
            variant="subtitle2"
            fontWeight={700}
            sx={{
              mb: 1.5,
              color: "primary.main",
              display: "flex",
              alignItems: "center",
              gap: 0.8,
            }}
          >
            <PiGearFill style={{ fontSize: 16 }} /> Tech Stack
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.2, mb: 4 }}>
            {(project.technologies || []).map((tech) => {
              const techData = techIcons[tech];
              return (
                <Box
                  key={tech}
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.6,
                    px: 1.5,
                    py: 0.6,
                    borderRadius: 1.5,
                    bgcolor: `${techData?.color || "#2563eb"}15`,
                    border: "1px solid",
                    borderColor: `${techData?.color || "#2563eb"}30`,
                    fontSize: "0.78rem",
                    fontWeight: 500,
                    color: techData?.color || "primary.main",
                    transition: "all 0.2s ease",
                    cursor: "default",
                    "&:hover": {
                      transform: "translateY(-2px)",
                      boxShadow: `0 4px 12px ${techData?.color || "#2563eb"}20`,
                    },
                  }}
                >
                  <Box
                    sx={{
                      fontSize: "0.9rem",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    {techData?.icon || <PiGearFill />}
                  </Box>
                  <Typography sx={{ fontSize: "0.78rem", fontWeight: 500 }}>
                    {tech}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </motion.div>

        <Divider sx={{ mb: 4 }} />

        {/* About Project */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Typography
            variant="h5"
            fontWeight={700}
            gutterBottom
            sx={{ color: "primary.main" }}
          >
            About Project
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ lineHeight: 1.9, mb: 3 }}
          >
            {project.fullDescription}
          </Typography>
          {isHRPortal && (
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ lineHeight: 1.9, mb: 4 }}
            >
              The application follows a modular architecture with clear
              separation of concerns. State management is handled using Redux
              Toolkit for global state and Context API for theme and
              authentication. API integration is done through a centralized
              Axios service with interceptors for JWT token management. The UI
              is built with Material UI components ensuring consistent design
              language and responsive layouts. Role-based access control ensures
              secure and personalized experiences for Admin, HR, and Employee
              users.
            </Typography>
          )}
          {isSainiCollection && (
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ lineHeight: 1.9, mb: 4 }}
            >
              The website was built as a single-page application (SPA) using
              React.js and Material UI, focusing on performance, aesthetics, and
              user experience. The contact form is integrated with a REST API
              backend for capturing customer inquiries and generating leads. The
              design emphasizes clean typography, smooth animations, and
              intuitive navigation to effectively showcase SainiCollection's
              products and brand identity.
            </Typography>
          )}
        </motion.div>

        {/* Key Features - HR Portal */}
        {isHRPortal && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Typography
              variant="h5"
              fontWeight={700}
              gutterBottom
              sx={{
                color: "primary.main",
                display: "flex",
                alignItems: "center",
                gap: 0.8,
              }}
            >
              <PiStarFill style={{ fontSize: 20 }} /> Key Features
            </Typography>
            <Grid container spacing={1} sx={{ mb: 4 }}>
              {allFeatures.map((feature, idx) => (
                <Grid item xs={12} sm={6} md={4} key={idx}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 1.5,
                      py: 0.5,
                    }}
                  >
                    <PiCheckCircleFill
                      style={{
                        color: "#10b981",
                        fontSize: 16,
                        marginTop: 3,
                        flexShrink: 0,
                      }}
                    />
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ fontSize: "0.85rem", lineHeight: 1.6 }}
                    >
                      {feature}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </motion.div>
        )}

        {/* Key Features - SainiCollection */}
        {isSainiCollection && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Typography
              variant="h5"
              fontWeight={700}
              gutterBottom
              sx={{
                color: "primary.main",
                display: "flex",
                alignItems: "center",
                gap: 0.8,
              }}
            >
              <PiStarFill style={{ fontSize: 20 }} /> Key Features
            </Typography>
            <Grid container spacing={1} sx={{ mb: 4 }}>
              {allFeatures.map((feature, idx) => (
                <Grid item xs={12} sm={6} key={idx}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 1.5,
                      py: 0.5,
                    }}
                  >
                    <PiCheckCircleFill
                      style={{
                        color: "#10b981",
                        fontSize: 16,
                        marginTop: 3,
                        flexShrink: 0,
                      }}
                    />
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ fontSize: "0.85rem", lineHeight: 1.6 }}
                    >
                      {feature}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </motion.div>
        )}

        {/* Modules - Only for HR Portal */}
        {isHRPortal && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Typography
              variant="h5"
              fontWeight={700}
              gutterBottom
              sx={{
                color: "primary.main",
                display: "flex",
                alignItems: "center",
                gap: 0.8,
              }}
            >
              <PiUsersFill style={{ fontSize: 20 }} /> Modules
            </Typography>
            <Grid container spacing={2} sx={{ mb: 4 }}>
              {modules.map((mod, idx) => (
                <Grid item xs={12} md={4} key={idx}>
                  <Card
                    sx={{
                      height: "100%",
                      background: theme.palette.background.paper,
                      border: "1px solid",
                      borderColor: "divider",
                      borderRadius: 2,
                      boxShadow: "none",
                      "&:hover": { borderColor: mod.color },
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1.5,
                          mb: 2,
                          pb: 1.5,
                          borderBottom: "1px solid",
                          borderColor: "divider",
                        }}
                      >
                        <Box
                          sx={{
                            width: 36,
                            height: 36,
                            borderRadius: 1.5,
                            bgcolor: `${mod.color}15`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: mod.color,
                            fontSize: "1.2rem",
                          }}
                        >
                          {mod.icon}
                        </Box>
                        <Typography variant="subtitle2" fontWeight={700}>
                          {mod.title}
                        </Typography>
                      </Box>
                      {mod.items.map((item, i) => (
                        <Box
                          key={i}
                          sx={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: 1,
                            mb: 0.8,
                          }}
                        >
                          <Box
                            sx={{
                              width: 5,
                              height: 5,
                              borderRadius: "50%",
                              bgcolor: mod.color,
                              mt: 0.8,
                              flexShrink: 0,
                            }}
                          />
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ fontSize: "0.8rem", lineHeight: 1.5 }}
                          >
                            {item}
                          </Typography>
                        </Box>
                      ))}
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </motion.div>
        )}

        {/* Frontend Responsibilities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Typography
            variant="h5"
            fontWeight={700}
            gutterBottom
            sx={{
              color: "primary.main",
              display: "flex",
              alignItems: "center",
              gap: 0.8,
            }}
          >
            <PiRocketLaunchFill style={{ fontSize: 20 }} />
            {isHRPortal
              ? "Frontend Responsibilities"
              : "My Role & Contributions"}
          </Typography>
          <Grid container spacing={1} sx={{ mb: 4 }}>
            {frontendResponsibilities.map((item, idx) => (
              <Grid item xs={12} sm={6} key={idx}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 1.5,
                    py: 0.5,
                  }}
                >
                  <PiCheckCircleFill
                    style={{
                      color: "#2563eb",
                      fontSize: 16,
                      marginTop: 3,
                      flexShrink: 0,
                    }}
                  />
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ fontSize: "0.85rem", lineHeight: 1.6 }}
                  >
                    {item}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </motion.div>

        {/* Challenges & Solutions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Typography
            variant="h5"
            fontWeight={700}
            gutterBottom
            sx={{
              color: "primary.main",
              display: "flex",
              alignItems: "center",
              gap: 0.8,
            }}
          >
            <PiWarningFill style={{ fontSize: 20 }} /> Challenges & Solutions
          </Typography>
          <Grid container spacing={2} sx={{ mb: 4 }}>
            {challengesList.map((item, idx) => (
              <Grid item xs={12} sm={6} key={idx}>
                <Card
                  sx={{
                    height: "100%",
                    background: theme.palette.background.paper,
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 2,
                    boxShadow: "none",
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Typography
                      variant="subtitle2"
                      fontWeight={700}
                      color="error.main"
                      gutterBottom
                      sx={{ fontSize: "0.85rem" }}
                    >
                      ⚠️ {item.challenge}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="success.main"
                      sx={{ fontSize: "0.82rem", lineHeight: 1.6 }}
                    >
                      ✅ {item.solution}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </motion.div>

        {/* Performance & Security - Only for HR Portal */}
        {isHRPortal && (
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} md={6}>
              <Typography
                variant="h5"
                fontWeight={700}
                gutterBottom
                sx={{
                  color: "primary.main",
                  display: "flex",
                  alignItems: "center",
                  gap: 0.8,
                }}
              >
                <PiLightningFill style={{ fontSize: 20 }} /> Performance
                Optimizations
              </Typography>
              <Card
                sx={{
                  background: theme.palette.background.paper,
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 2,
                  boxShadow: "none",
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  {optimizations.map((item, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 1.5,
                        mb: 1,
                      }}
                    >
                      <PiCheckCircleFill
                        style={{
                          color: "#f59e0b",
                          fontSize: 16,
                          marginTop: 3,
                          flexShrink: 0,
                        }}
                      />
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ fontSize: "0.85rem" }}
                      >
                        {item}
                      </Typography>
                    </Box>
                  ))}
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography
                variant="h5"
                fontWeight={700}
                gutterBottom
                sx={{
                  color: "primary.main",
                  display: "flex",
                  alignItems: "center",
                  gap: 0.8,
                }}
              >
                <PiShieldCheckFill style={{ fontSize: 20 }} /> Security Features
              </Typography>
              <Card
                sx={{
                  background: theme.palette.background.paper,
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 2,
                  boxShadow: "none",
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  {securityFeatures.map((item, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 1.5,
                        mb: 1,
                      }}
                    >
                      <PiCheckCircleFill
                        style={{
                          color: "#10b981",
                          fontSize: 16,
                          marginTop: 3,
                          flexShrink: 0,
                        }}
                      />
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ fontSize: "0.85rem" }}
                      >
                        {item}
                      </Typography>
                    </Box>
                  ))}
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        )}

        {/* Future Enhancements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Typography
            variant="h5"
            fontWeight={700}
            gutterBottom
            sx={{
              color: "primary.main",
              display: "flex",
              alignItems: "center",
              gap: 0.8,
            }}
          >
            <PiClockFill style={{ fontSize: 20 }} /> Future Enhancements
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 4 }}>
            {futureEnhancements.map((item) => (
              <Chip
                key={item}
                label={item}
                size="small"
                variant="outlined"
                sx={{
                  borderRadius: 1.5,
                  fontWeight: 500,
                  fontSize: "0.78rem",
                  borderColor: "divider",
                  color: "text.secondary",
                  "&:hover": {
                    borderColor: "primary.main",
                    color: "primary.main",
                  },
                }}
              />
            ))}
          </Box>
        </motion.div>

        {/* Project Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Typography
            variant="h5"
            fontWeight={700}
            gutterBottom
            sx={{
              color: "primary.main",
              display: "flex",
              alignItems: "center",
              gap: 0.8,
            }}
          >
            <PiStarFill style={{ fontSize: 20 }} /> Project Highlights
          </Typography>
          <Grid container spacing={2} sx={{ mb: 4 }}>
            {projectHighlights.map((item, idx) => (
              <Grid item xs={6} sm={4} md={2.4} key={idx}>
                <Card
                  sx={{
                    textAlign: "center",
                    background: theme.palette.background.paper,
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 2,
                    boxShadow: "none",
                    "&:hover": { borderColor: item.color },
                  }}
                >
                  <CardContent sx={{ p: 2.5 }}>
                    <Typography
                      sx={{
                        fontWeight: 800,
                        fontSize: "1.8rem",
                        color: item.color,
                        mb: 0.5,
                      }}
                    >
                      {item.value}
                    </Typography>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ fontSize: "0.72rem" }}
                    >
                      {item.label}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Box
            sx={{
              display: "flex",
              gap: 2,
              flexWrap: "wrap",
              justifyContent: "center",
              mt: 4,
            }}
          >
            {project.link && (
              <Button
                variant="contained"
                size="large"
                startIcon={<PiArrowSquareOutFill />}
                href={project.link}
                target="_blank"
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  bgcolor: "#10b981",
                  fontWeight: 600,
                  textTransform: "none",
                  "&:hover": { bgcolor: "#059669" },
                }}
              >
                Visit Live Website
              </Button>
            )}
            {!project.link && (
              <Button
                variant="contained"
                size="large"
                disabled
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  bgcolor: "#94a3b8",
                  fontWeight: 600,
                  textTransform: "none",
                }}
              >
                🚧 In Development
              </Button>
            )}
            {project.github && (
              <Button
                variant="outlined"
                size="large"
                startIcon={<PiGithubLogoFill />}
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  fontWeight: 600,
                  textTransform: "none",
                }}
              >
                GitHub
              </Button>
            )}
            {nextProject && (
              <Button
                variant="text"
                size="large"
                endIcon={<ArrowForward />}
                onClick={() => navigate(`/project/${nextProject.slug}`)}
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  color: "primary.main",
                  fontWeight: 600,
                  textTransform: "none",
                }}
              >
                Next: {nextProject.title}
              </Button>
            )}
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default ProjectDetails;
