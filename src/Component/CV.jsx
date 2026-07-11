import React, { useState, useRef } from "react";
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Container,
  Grid,
  Paper,
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  IconButton,
  useMediaQuery,
  Divider,
  Chip,
  Avatar,
  Link,
  useTheme,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
} from "@mui/material";
import {
  Download,
  Brightness4,
  Brightness7,
  FiberManualRecord,
} from "@mui/icons-material";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  pdf,
  Image,
  Link as PDFLink,
} from "@react-pdf/renderer";

// Demo data for the CV
const cvData = {
  personalInfo: {
    name: "Jatin Sharma",
    jobTitle:
      "Frontend Developer | React.js | JavaScript | Material UI | REST APIs",
    email: "jatin200336@gmail.com",
    address: "Sec 12 A, Gurugram, Haryana",
    phone: "+91 8860133659",
    linkedin: "https://www.linkedin.com/in/jatin-developer/",
    profileImage: "/myImage2.png",
    summary:
      "Frontend Developer with 1.8+ years of experience building scalable, responsive, and production-ready web applications using React.js, JavaScript (ES6+), Material UI, HTML5, and CSS3. Experienced in developing enterprise dashboards, HR management systems, reusable component libraries, authentication flows, role-based access control, API integration, performance optimization, and responsive UI development. Currently working on live commercial products at SainiCollection, collaborating with backend developers and continuously improving application performance and user experience.",
  },
  skills: {
    frontend: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js",
      "Material UI",
      "Responsive Design",
    ],
    api: ["REST APIs", "Axios", "Fetch API"],
    stateManagement: ["Context API", "Redux Toolkit"],
    tools: ["Git", "GitHub", "VS Code", "Figma", "Chrome DevTools", "Postman"],
    deployment: ["Vercel", "Netlify", "Cloudflare"],
  },
  experience: [
    {
      company: "SainiCollection",
      companyLink: "https://sainicollection.com",
      role: "Frontend Developer",
      duration: "Feb 2025 - Present",
      work: [
        "Created and delivered production-ready React applications based on detailed Figma/UI designs, achieving a milestone of 10 successful feature launches per quarter while ensuring cross-browser compatibility and mobile responsiveness.",
        "Built reusable React components using Material UI to reduce duplicate code.",
        "Integrated REST APIs with frontend using Axios/Fetch.",
        "Implemented Authentication (Login, Signup, Forgot Password, OTP Verification).",
        "Developed Role Based Access Control (Admin, Employee, Manager).",
        "Created dynamic forms with validation.",
        "Optimized rendering performance using memoization and efficient state management.",
        "Fixed cross-browser compatibility issues.",
        "Improved website responsiveness across Desktop, Tablet and Mobile devices.",
        "Collaborated with backend developers to integrate APIs.",
        "Used Git & GitHub for version control and collaborative development.",
        "Participated in bug fixing, feature enhancements and deployment support.",
        "Currently contributing to ongoing feature development and UI improvements of live production projects.",
      ],
      keyProjects: [
        {
          name: "HR Management Portal",
        },
        {
          name: "SainiCollection Website",
          link: "https://sainicollection.com",
        },
      ],
    },
  ],
  projects: [
    {
      title: "SainiCollection Website",
      link: "https://sainicollection.com",
      description:
        "Designed and developed a modern, responsive single-page website for SainiCollection, a live commercial e-commerce platform. Created the complete user interface with engaging animations, seamless navigation, and mobile-first responsive design. Implemented contact form with backend API integration for customer inquiries and lead generation.",
      technologies: [
        "React.js",
        "Material UI",
        "JavaScript",
        "REST API",
        "Axios",
        "Git",
        "HTML",
        "CSS",
      ],
      role: "Frontend Developer",
      highlights: [
        "Designed and developed the complete UI from scratch.",
        "Created a fully responsive single-page application.",
        "Built modern, visually appealing user interface with smooth animations.",
        "Implemented contact form with backend API integration.",
        "Connected form submissions to backend services using Axios.",
        "Ensured cross-browser compatibility and mobile responsiveness.",
        "Optimized performance for fast loading times.",
        "Maintained clean, reusable component architecture.",
        "Collaborated with backend team for seamless API integration.",
      ],
    },
    {
      title: "HR Management Portal",
      description:
        "Designed and developed a comprehensive HR Management System for managing employees, departments, attendance, payroll, leave requests, and organizational workflows. The application supports role-based dashboards for Admin and Employees with secure authentication and real-time data updates.",
      technologies: [
        "React.js",
        "Material UI",
        "JavaScript",
        "REST API",
        "Axios",
        "Git",
        "HTML",
        "CSS",
      ],
      role: "Frontend Developer",
      highlights: [
        "Developed the complete frontend using React.js and Material UI.",
        "Converted Figma designs into responsive React components.",
        "Created reusable UI components to maintain design consistency.",
        "Integrated 40+ REST APIs.",
        "Built Login, Signup and Authentication flow.",
        "Implemented Role Based Access Control.",
        "Developed Employee Dashboard.",
        "Developed Admin Dashboard.",
        "Employee CRUD Operations.",
        "Attendance Management Module.",
        "Leave Request Module.",
        "Payroll Module.",
        "Employee Profile Module.",
        "Dashboard Charts.",
        "Table Pagination.",
        "Search and Filtering.",
        "Form Validation.",
        "Responsive Design.",
        "Bug Fixing and Performance Optimization.",
        "Currently enhancing new features and maintaining production deployment.",
      ],
    },
  ],
  achievements: [
    "Built 40+ reusable React components.",
    "Developed production-ready enterprise dashboards.",
    "Rectified 5 critical UI inconsistencies by establishing a reusable component architecture, directly resulting in a 25% decrease in front-end bugs across enterprise dashboards.",
    "Worked on multiple live commercial projects.",
    "Optimized application responsiveness across all screen sizes.",
    "Successfully integrated 40+ REST APIs in a single application.",
    "Implemented secure authentication flow with OTP verification.",
  ],
  education: [
    {
      institution: "Santoshi High School Gurgaon Haryana",
      degree: "10th",
      duration: "2019",
    },
    {
      institution: "Govt Sr. Secondary School Gurgaon Haryana",
      degree: "11th - 12th",
      duration: "2021",
    },
    {
      degree: "B.A Pass",
      institution: "Maharaja Agresen Himalayan Garwal University Uttrakhand",
      duration: "2021 - 2024",
    },
    {
      degree: "MBA in IT",
      institution: "Subharti University Merrut Utter Pradesh",
      duration: "2024 - Present",
    },
  ],
  certifications: [
    {
      name: "Responsive Web Design",
      issuer: "Free Code Camp",
      year: "2025",
      link: "https://www.freecodecamp.org/certification/fcc-d65d8880-3e86-46d8-9aff-cba3843de38e/responsive-web-design",
    },
  ],
  languages: [
    { language: "Hindi", proficiency: "Native" },
    { language: "English", proficiency: "Intermediate" },
  ],
  interests: ["Fitness & meditation", "Yoga", "Hiking", "Tech Meetups"],
};

// Theme configuration
const getDesignTokens = (mode) => ({
  palette: {
    mode,
    ...(mode === "light"
      ? {
          primary: { main: "#2563eb" },
          secondary: { main: "#0d9488" },
          background: {
            default: "#f8fafc",
            paper: "#ffffff",
          },
          text: {
            primary: "#111827",
            secondary: "#374151",
          },
        }
      : {
          primary: { main: "#60a5fa" },
          secondary: { main: "#7dd3fc" },
          background: {
            default: "#1f2937",
            paper: "#374151",
          },
          text: {
            primary: "#f9fafb",
            secondary: "#e5e7eb",
          },
        }),
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 700,
      fontSize: "2rem",
      "@media (max-width:600px)": {
        fontSize: "1.5rem",
      },
    },
    h5: {
      fontWeight: 600,
      fontSize: "1.5rem",
      "@media (max-width:600px)": {
        fontSize: "1.25rem",
      },
    },
    h6: {
      fontWeight: 600,
      fontSize: "1.25rem",
      "@media (max-width:600px)": {
        fontSize: "1.1rem",
      },
    },
    subtitle1: {
      fontWeight: 500,
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.6,
      "@media (max-width:600px)": {
        fontSize: "0.9rem",
        lineHeight: 1.5,
      },
    },
    body2: {
      fontSize: "0.875rem",
      lineHeight: 1.6,
      "@media (max-width:600px)": {
        fontSize: "0.8rem",
        lineHeight: 1.5,
      },
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow:
            "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
          "@media (max-width:600px)": {
            borderRadius: 8,
            boxShadow:
              "0 2px 4px -1px rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.06)",
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          fontWeight: 500,
          "@media (max-width:600px)": {
            fontSize: "0.7rem",
          },
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          "@media (max-width:600px)": {
            paddingLeft: "12px",
            paddingRight: "12px",
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          "@media (max-width:600px)": {
            minHeight: "40px",
            fontSize: "0.8rem",
            fontWeight: "bold",
            padding: "6px 12px",
          },
        },
      },
    },
  },
});

// PDF Styles
const pdfStyles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "#ffffff",
    padding: 30,
    paddingTop: 50,
    justifyContent: "flex-between",
    fontFamily: "Helvetica",
    fontSize: 11,
  },
  header: {
    flexDirection: "row",
    marginBottom: 20,
    alignItems: "center",
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
    border: "2px solid #2563eb",
  },
  headerText: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 3,
    color: "#111827",
    letterSpacing: 1,
  },
  jobTitle: {
    fontSize: 12,
    color: "#2563eb",
    marginBottom: 8,
    letterSpacing: 1,
  },
  contactInfo: {
    flexDirection: "row",
    flexWrap: "wrap",
    fontSize: 10,
    gap: 3,
    letterSpacing: 1,
    marginBottom: 2,
  },
  address: {
    fontSize: 10,
    color: "#374151",
    marginBottom: 4,
    letterSpacing: 1,
  },
  section: {
    marginBottom: 12,
  },
  sectionTitle: {
    letterSpacing: 1,
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 4,
    color: "#2563eb",
    borderBottom: "1px solid #2563eb",
    paddingBottom: 2,
  },
  educationItem: {
    letterSpacing: 1,
    marginBottom: 12,
  },
  degree: {
    letterSpacing: 1,
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 5,
  },
  institution: {
    letterSpacing: 1,
    fontSize: 12,
    lineHeight: 1.2,
    marginBottom: 5,
  },
  duration: {
    letterSpacing: 1,
    fontSize: 10,
    color: "#374151",
  },
  certificationItem: {
    letterSpacing: 1,
    marginBottom: 12,
  },
  certificationName: {
    letterSpacing: 1,
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 4,
  },
  certificationIssuer: {
    letterSpacing: 1,
    fontSize: 12,
    marginBottom: 4,
  },
  languageItem: {
    letterSpacing: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  language: {
    letterSpacing: 2,
    fontSize: 9,
    fontWeight: "bold",
  },
  proficiency: {
    letterSpacing: 2,
    fontSize: 8,
    color: "#374151",
  },
  summary: {
    fontSize: 12,
    letterSpacing: 1,
    lineHeight: 1.3,
    textAlign: "justify",
    marginBottom: 8,
  },
  experienceItem: {
    letterSpacing: 1,
    marginBottom: 12,
  },
  companyRow: {
    letterSpacing: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
    alignItems: "center",
  },
  company: {
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  durationText: {
    fontSize: 8,
    color: "#374151",
    letterSpacing: 1,
  },
  role: {
    fontSize: 12,
    color: "#2563eb",
    marginBottom: 3,
    letterSpacing: 1,
  },
  workBullet: {
    fontSize: 12,
    lineHeight: 1.2,
    textAlign: "justify",
    marginBottom: 3,
    paddingLeft: 6,
  },
  keyProjectsTitle: {
    fontSize: 10,
    fontWeight: "bold",
    marginTop: 5,
    marginBottom: 3,
    letterSpacing: 1,
  },
  keyProjectItem: {
    fontSize: 12,
    marginBottom: 2,
    paddingLeft: 6,
    letterSpacing: 1,
  },
  skillChip: {
    fontSize: 8,
    fontWeight: "bold",
    margin: 4,
    padding: "2 4",
    border: "1px solid #ccc",
    borderRadius: 2,
    letterSpacing: 1,
  },
  interestsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 4,
  },
  interestChip: {
    fontSize: 9,
    fontWeight: "bold",
    padding: "2 4",
    border: "1px solid #ccc",
    borderRadius: 2,
    letterSpacing: 1,
  },
  link: {
    color: "#2563eb",
    textDecoration: "none",
    fontSize: 8,
    marginTop: 1,
    letterSpacing: 1,
  },
  projectItem: {
    marginBottom: 8,
  },
  projectTitle: {
    letterSpacing: 1,
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 4,
  },
  projectRole: {
    letterSpacing: 1,
    fontSize: 12,
    fontStyle: "italic",
    marginBottom: 4,
    color: "#2563eb",
  },
  projectDescription: {
    letterSpacing: 1,
    fontSize: 12,
    lineHeight: 1.2,
    textAlign: "justify",
    marginBottom: 6,
  },
  projectTech: {
    letterSpacing: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 4,
    marginBottom: 6,
  },
  projectTechChip: {
    fontSize: 8,
    fontWeight: "bold",
    padding: "2 4",
    border: "1px solid #ccc",
    borderRadius: 2,
    letterSpacing: 1,
    marginBottom: 6,
  },
  projectHighlight: {
    letterSpacing: 1,
    fontSize: 12,
    lineHeight: 1.1,
    marginBottom: 6,
    paddingLeft: 6,
  },
  achievementItem: {
    letterSpacing: 1,
    fontSize: 12,
    lineHeight: 1.2,
    marginBottom: 6,
    paddingLeft: 6,
  },
  skillCategory: {
    letterSpacing: 1,
    fontSize: 10,
    fontWeight: "bold",
    marginTop: 3,
    marginBottom: 5,
  },
  companyLogo: {
    letterSpacing: 1,
    width: 20,
    height: 20,
    marginRight: 6,
  },
  companyNameWithLogo: {
    flexDirection: "row",
    alignItems: "center",
  },
});

// Function to convert image to base64
const toDataURL = (url) =>
  fetch(url)
    .then((response) => response.blob())
    .then(
      (blob) =>
        new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        }),
    )
    .catch(() => null);

// PDF Document Component
const CVPDFDocument = ({ imageData, companyLogoData }) => (
  <Document>
    <Page size="A4" style={pdfStyles.page}>
      {/* Header Section */}
      <View style={pdfStyles.header}>
        {imageData && <Image style={pdfStyles.avatar} src={imageData} />}
        <View style={pdfStyles.headerText}>
          <Text style={pdfStyles.name}>{cvData.personalInfo.name}</Text>
          <Text style={pdfStyles.jobTitle}>{cvData.personalInfo.jobTitle}</Text>
          <View style={pdfStyles.contactInfo}>
            <Text>{cvData.personalInfo.email}</Text>
            <Text>•</Text>
            <Text>{cvData.personalInfo.phone}</Text>
            <Text>•</Text>
            <PDFLink src={cvData.personalInfo.linkedin} style={pdfStyles.link}>
              www.linkedin.com/in/jatin-developer/
            </PDFLink>
          </View>
          <Text style={pdfStyles.address}>{cvData.personalInfo.address}</Text>
        </View>
      </View>

      {/* Professional Summary */}
      <View style={pdfStyles.section}>
        <Text style={pdfStyles.sectionTitle}>Professional Summary</Text>
        <Text style={pdfStyles.summary}>{cvData.personalInfo.summary}</Text>
      </View>

      {/* Professional Experience */}
      <View style={pdfStyles.section}>
        <Text style={pdfStyles.sectionTitle}>Professional Experience</Text>
        {cvData.experience.map((exp, index) => (
          <View key={index} style={pdfStyles.experienceItem}>
            <View style={pdfStyles.companyRow}>
              <View style={pdfStyles.companyNameWithLogo}>
                <Text style={pdfStyles.company}>{exp.company}</Text>
              </View>
              <Text style={pdfStyles.durationText}>{exp.duration}</Text>
            </View>
            <Text style={pdfStyles.role}>{exp.role}</Text>
            {exp.work.map((item, idx) => (
              <Text key={idx} style={pdfStyles.workBullet}>
                • {item}
              </Text>
            ))}
            {/* Key Projects in PDF */}
            <Text style={pdfStyles.keyProjectsTitle}>Key Projects:</Text>
            {exp.keyProjects.map((project, idx) => (
              <View key={idx}>
                {project.link ? (
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Text style={pdfStyles.keyProjectItem}>
                      • {project.name}
                    </Text>
                    <PDFLink src={project.link} style={pdfStyles.link}>
                      ({project.link})
                    </PDFLink>
                  </View>
                ) : (
                  <Text style={pdfStyles.keyProjectItem}>• {project.name}</Text>
                )}
              </View>
            ))}
            {index < cvData.experience.length - 1 && (
              <View style={{ marginBottom: 4 }} />
            )}
          </View>
        ))}
      </View>

      {/* Education */}
      <View style={pdfStyles.section}>
        <Text style={pdfStyles.sectionTitle}>Education</Text>
        {cvData.education.map((edu, index) => (
          <View key={index} style={pdfStyles.educationItem}>
            <Text style={pdfStyles.degree}>{edu.degree}</Text>
            <Text style={pdfStyles.institution}>{edu.institution}</Text>
            <Text style={pdfStyles.duration}>{edu.duration}</Text>
          </View>
        ))}
      </View>

      {/* Technical Skills */}
      <View style={pdfStyles.section}>
        <Text style={pdfStyles.sectionTitle}>Technical Skills</Text>
        <View>
          {Object.entries(cvData.skills).map(([category, skills]) => (
            <View key={category}>
              <Text style={pdfStyles.skillCategory}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  flexWrap: "wrap",
                  marginBottom: 3,
                }}
              >
                {skills.map((skill, idx) => (
                  <Text key={idx} style={pdfStyles.skillChip}>
                    {skill}
                  </Text>
                ))}
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Projects */}
      <View style={pdfStyles.section}>
        <Text style={pdfStyles.sectionTitle}>Projects</Text>
        {cvData.projects.map((project, index) => (
          <View key={index} style={pdfStyles.projectItem}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Text style={pdfStyles.projectTitle}>{project.title}</Text>
              {project.link && (
                <PDFLink src={project.link} style={pdfStyles.link}>
                  ({project.link})
                </PDFLink>
              )}
            </View>
            <Text style={pdfStyles.projectRole}>{project.role}</Text>
            <Text style={pdfStyles.projectDescription}>
              {project.description}
            </Text>
            <View style={pdfStyles.projectTech}>
              {project.technologies.map((tech, idx) => (
                <Text key={idx} style={pdfStyles.projectTechChip}>
                  {tech}
                </Text>
              ))}
            </View>
            {project.highlights.slice(0, 8).map((highlight, idx) => (
              <Text key={idx} style={pdfStyles.projectHighlight}>
                • {highlight}
              </Text>
            ))}
          </View>
        ))}
      </View>

      {/* Achievements */}
      <View style={pdfStyles.section}>
        <Text style={pdfStyles.sectionTitle}>Achievements</Text>
        {cvData.achievements.map((achievement, idx) => (
          <Text key={idx} style={pdfStyles.achievementItem}>
            • {achievement}
          </Text>
        ))}
      </View>

      {/* Certifications */}
      {cvData.certifications.length > 0 && (
        <View style={pdfStyles.section}>
          <Text style={pdfStyles.sectionTitle}>Certifications</Text>
          {cvData.certifications.map((cert, index) => (
            <View key={index} style={pdfStyles.certificationItem}>
              <Text style={pdfStyles.certificationName}>{cert.name}</Text>
              <Text style={pdfStyles.certificationIssuer}>
                {cert.issuer}, {cert.year}
              </Text>
              {cert.link && (
                <PDFLink src={cert.link} style={pdfStyles.link}>
                  View Certificate
                </PDFLink>
              )}
            </View>
          ))}
        </View>
      )}

      {/* Languages */}
      <View style={pdfStyles.section}>
        <Text style={pdfStyles.sectionTitle}>Languages</Text>
        {cvData.languages.map((lang, index) => (
          <View key={index} style={pdfStyles.languageItem}>
            <Text style={pdfStyles.language}>{lang.language}</Text>
            <Text style={pdfStyles.proficiency}>({lang.proficiency})</Text>
          </View>
        ))}
      </View>

      {/* Interests */}
      <View style={pdfStyles.section}>
        <Text style={pdfStyles.sectionTitle}>Interests</Text>
        <View style={pdfStyles.interestsContainer}>
          {cvData.interests.map((interest, index) => (
            <Text key={index} style={pdfStyles.interestChip}>
              {interest}
            </Text>
          ))}
        </View>
      </View>
    </Page>
  </Document>
);

const CVApp = () => {
  const [mode, setMode] = useState("light");
  const cvRef = useRef();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const muiTheme = React.useMemo(
    () => createTheme(getDesignTokens(mode)),
    [mode],
  );

  const toggleColorMode = () => {
    setMode((prevMode) => (prevMode === "light" ? "dark" : "light"));
  };

  const handleDownloadPDF = async () => {
    try {
      const [dataUrl, companyLogo] = await Promise.all([
        toDataURL(cvData.personalInfo.profileImage),
        toDataURL("/sainicollection-logo.png"),
      ]);
      const blob = await pdf(
        <CVPDFDocument imageData={dataUrl} companyLogoData={companyLogo} />,
      ).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${cvData.personalInfo.name.replace(/\s+/g, "_")}_CV.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error generating PDF:", error);
      const blob = await pdf(<CVPDFDocument />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${cvData.personalInfo.name.replace(/\s+/g, "_")}_CV.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    }
  };

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <Container
        maxWidth="lg"
        sx={{
          py: isMobile ? 2 : 4,
          px: isMobile ? 1.5 : 2,
        }}
      >
        {/* Action buttons */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: 1,
            mb: isMobile ? 2 : 3,
            mr: 4,
          }}
        >
          <IconButton
            onClick={toggleColorMode}
            color="inherit"
            sx={{
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 1,
            }}
          >
            {mode === "dark" ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
          <Button
            variant="contained"
            startIcon={<Download />}
            onClick={handleDownloadPDF}
            sx={{
              borderRadius: 1,
              px: isMobile ? 2 : 3,
              py: isMobile ? 1 : 1,
              background: "linear-gradient(45deg, #2563eb 30%, #0d9488 90%)",
              boxShadow: "0 3px 5px 2px rgba(37, 99, 235, .3)",
              fontSize: isMobile ? "0.8rem" : "0.875rem",
              minHeight: isMobile ? "40px" : "auto",
            }}
          >
            Download CV
          </Button>
        </Box>

        {/* CV Content */}
        <Box
          ref={cvRef}
          sx={{
            p: isMobile ? 1 : 4,
            backgroundColor: "background.default",
          }}
        >
          <Paper
            elevation={2}
            sx={{
              p: isMobile ? 2 : 4,
              backgroundColor: "background.paper",
              borderRadius: isMobile ? 2 : 3,
            }}
          >
            <Grid container spacing={isMobile ? 2 : 4}>
              {/* Header Section - Full Width */}
              <Grid item xs={12}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: isMobile ? "column" : "row",
                    alignItems: "center",
                    gap: isMobile ? 2 : 3,
                    textAlign: isMobile ? "center" : "left",
                  }}
                >
                  <Avatar
                    src={cvData.personalInfo.profileImage}
                    sx={{
                      width: isMobile ? 90 : 120,
                      height: isMobile ? 90 : 120,
                      border: `4px solid ${muiTheme.palette.primary.main}`,
                    }}
                  />
                  <Box sx={{ textAlign: isMobile ? "center" : "left" }}>
                    <Typography
                      variant="h4"
                      component="h1"
                      gutterBottom
                      sx={{ letterSpacing: 1 }}
                    >
                      {cvData.personalInfo.name}
                    </Typography>
                    <Typography
                      variant="h6"
                      component="h2"
                      color="primary"
                      gutterBottom
                      sx={{ letterSpacing: 1 }}
                    >
                      {cvData.personalInfo.jobTitle}
                    </Typography>
                    <Box
                      sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 1,
                        mt: 1,
                        justifyContent: isMobile ? "center" : "flex-start",
                      }}
                    >
                      <Typography variant="body2" sx={{ letterSpacing: 1 }}>
                        {cvData.personalInfo.email}
                      </Typography>
                      <Typography variant="body2" sx={{ letterSpacing: 1 }}>
                        •
                      </Typography>
                      <Typography variant="body2" sx={{ letterSpacing: 1 }}>
                        {cvData.personalInfo.phone}
                      </Typography>
                      <Typography variant="body2" sx={{ letterSpacing: 1 }}>
                        •
                      </Typography>
                      <Link
                        href={cvData.personalInfo.linkedin}
                        target="_blank"
                        rel="noopener"
                        variant="body2"
                        sx={{
                          textDecoration: "none",
                          "&:hover": { textDecoration: "underline" },
                          letterSpacing: 1,
                        }}
                      >
                        www.linkedin.com/in/jatin-developer/
                      </Link>
                    </Box>
                    <Typography
                      variant="body2"
                      sx={{
                        mt: 1,
                        color: "text.secondary",
                        letterSpacing: 1,
                      }}
                    >
                      {cvData.personalInfo.address}
                    </Typography>
                  </Box>
                </Box>
              </Grid>

              {/* Single Column Layout for both mobile and desktop */}
              <Grid item xs={12}>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                  {/* Professional Summary */}
                  <Card>
                    <CardContent>
                      <Typography
                        variant="h5"
                        component="h3"
                        gutterBottom
                        color="primary"
                        sx={{ letterSpacing: 1 }}
                      >
                        Professional Summary
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{
                          whiteSpace: "pre-line",
                          lineHeight: 1.6,
                          letterSpacing: 1,
                        }}
                      >
                        {cvData.personalInfo.summary}
                      </Typography>
                    </CardContent>
                  </Card>

                  {/* Professional Experience */}
                  <Card>
                    <CardContent>
                      <Typography
                        variant="h5"
                        component="h3"
                        gutterBottom
                        color="primary"
                        sx={{ letterSpacing: 1 }}
                      >
                        Professional Experience
                      </Typography>
                      {cvData.experience.map((exp, index) => (
                        <Box key={index} sx={{ mb: 3 }}>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              flexWrap: "wrap",
                            }}
                          >
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                flexDirection: "column",
                                gap: 0.5,
                              }}
                            >
                              <Typography
                                variant="subtitle1"
                                fontWeight="bold"
                                sx={{ letterSpacing: 1 }}
                              >
                                <Link
                                  href={exp.companyLink}
                                  target="_blank"
                                  rel="noopener"
                                  sx={{
                                    textDecoration: "none",
                                    "&:hover": { textDecoration: "underline" },
                                  }}
                                >
                                  {exp.company}
                                </Link>
                              </Typography>
                              <Typography
                                variant="subtitle1"
                                fontWeight="bold"
                                gutterBottom
                                sx={{
                                  fontStyle: "italic",
                                  ml: 4,
                                  letterSpacing: 1,
                                }}
                              >
                                {exp.role}
                              </Typography>
                            </Box>
                            <Typography variant="body2" color="text.secondary">
                              {exp.duration}
                            </Typography>
                          </Box>

                          <List dense disablePadding sx={{ ml: 5 }}>
                            {exp.work.map((item, idx) => (
                              <ListItem
                                key={idx}
                                disablePadding
                                sx={{ alignItems: "flex-start", mb: 0.5 }}
                              >
                                <ListItemIcon sx={{ minWidth: 24, mt: 1.3 }}>
                                  <FiberManualRecord
                                    sx={{
                                      fontSize: 11,
                                      color: "primary.main",
                                    }}
                                  />
                                </ListItemIcon>
                                <ListItemText
                                  primary={item}
                                  primaryTypographyProps={{
                                    variant: "body2",
                                    sx: { lineHeight: 1.6, letterSpacing: 1 },
                                  }}
                                />
                              </ListItem>
                            ))}
                          </List>

                          {/* Key Projects Section */}
                          <Box sx={{ ml: 5, mt: 2 }}>
                            <Typography
                              variant="subtitle2"
                              fontWeight="bold"
                              sx={{ letterSpacing: 1 }}
                            >
                              Key Projects:
                            </Typography>
                            <Box
                              sx={{
                                display: "flex",
                                flexDirection: "column",
                                gap: 0.5,
                                ml: 2,
                              }}
                            >
                              {exp.keyProjects.map((project, idx) => (
                                <Box
                                  key={idx}
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 0.5,
                                  }}
                                >
                                  <Typography
                                    variant="body2"
                                    sx={{ letterSpacing: 1 }}
                                  >
                                    • {project.name}
                                  </Typography>
                                  {project.link && (
                                    <Link
                                      href={project.link}
                                      target="_blank"
                                      rel="noopener"
                                      variant="body2"
                                      sx={{
                                        fontSize: "0.8rem",
                                        textDecoration: "none",
                                        "&:hover": {
                                          textDecoration: "underline",
                                        },
                                      }}
                                    >
                                      ({project.link})
                                    </Link>
                                  )}
                                </Box>
                              ))}
                            </Box>
                          </Box>

                          {index < cvData.experience.length - 1 && (
                            <Divider sx={{ mt: 2 }} />
                          )}
                        </Box>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Education */}
                  <Card>
                    <CardContent>
                      <Typography
                        variant="h5"
                        component="h3"
                        gutterBottom
                        color="primary"
                        sx={{ letterSpacing: 1 }}
                      >
                        Education
                      </Typography>
                      {cvData.education.map((edu, index) => (
                        <Box key={index} sx={{ mb: 2 }}>
                          <Typography
                            variant="subtitle1"
                            fontWeight="bold"
                            sx={{ letterSpacing: 1 }}
                          >
                            {edu.degree}
                          </Typography>
                          <Typography variant="body2" sx={{ letterSpacing: 1 }}>
                            {edu.institution}
                          </Typography>
                          <Typography
                            variant="body2"
                            color="primary"
                            sx={{ fontStyle: "italic" }}
                          >
                            {edu.duration}
                          </Typography>
                        </Box>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Technical Skills */}
                  <Card>
                    <CardContent>
                      <Typography
                        variant="h5"
                        component="h3"
                        gutterBottom
                        color="primary"
                        sx={{ letterSpacing: 1 }}
                      >
                        Technical Skills
                      </Typography>
                      {Object.entries(cvData.skills).map(
                        ([category, skills]) => (
                          <Box key={category} sx={{ mb: 2 }}>
                            <Typography
                              variant="subtitle2"
                              color="text.secondary"
                              sx={{
                                fontWeight: "bold",
                                mb: 1,
                                letterSpacing: 1,
                              }}
                            >
                              {category.charAt(0).toUpperCase() +
                                category.slice(1)}
                            </Typography>
                            <Box
                              sx={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: 1,
                              }}
                            >
                              {skills.map((skill, index) => (
                                <Chip
                                  key={index}
                                  label={skill}
                                  variant="outlined"
                                  sx={{
                                    mb: 1,
                                    mr: 1,
                                    borderColor: "primary.main",
                                    color: "text.primary",
                                    letterSpacing: 1,
                                  }}
                                />
                              ))}
                            </Box>
                          </Box>
                        ),
                      )}
                    </CardContent>
                  </Card>

                  {/* Projects */}
                  <Card>
                    <CardContent>
                      <Typography
                        variant="h5"
                        component="h3"
                        gutterBottom
                        color="primary"
                        sx={{ letterSpacing: 1 }}
                      >
                        Projects
                      </Typography>
                      {cvData.projects.map((project, index) => (
                        <Box key={index} sx={{ mb: 3 }}>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1,
                            }}
                          >
                            <Typography
                              variant="subtitle1"
                              fontWeight="bold"
                              sx={{ letterSpacing: 1 }}
                            >
                              {project.title}
                            </Typography>
                            {project.link && (
                              <Link
                                href={project.link}
                                target="_blank"
                                rel="noopener"
                                variant="body2"
                                sx={{
                                  fontSize: "0.8rem",
                                  textDecoration: "none",
                                  "&:hover": { textDecoration: "underline" },
                                }}
                              >
                                ({project.link})
                              </Link>
                            )}
                          </Box>
                          <Typography
                            variant="subtitle1"
                            fontWeight="bold"
                            gutterBottom
                            sx={{
                              fontStyle: "italic",
                              letterSpacing: 1,
                            }}
                          >
                            {project.role}
                          </Typography>
                          <Typography
                            variant="body1"
                            sx={{
                              whiteSpace: "pre-line",
                              lineHeight: 1.6,
                              letterSpacing: 1,
                              mb: 2,
                            }}
                          >
                            {project.description}
                          </Typography>
                          <Box
                            sx={{
                              display: "flex",
                              flexWrap: "wrap",
                              gap: 3,
                              mb: 2,
                            }}
                          >
                            {project.technologies.map((tech, idx) => (
                              <Chip
                                key={idx}
                                label={tech}
                                size="small"
                                variant="outlined"
                                sx={{
                                  borderColor: "secondary.main",
                                  color: "text.primary",
                                  letterSpacing: 1,
                                }}
                              />
                            ))}
                          </Box>
                          <List dense disablePadding>
                            {project.highlights.map((highlight, idx) => (
                              <ListItem
                                key={idx}
                                disablePadding
                                sx={{ alignItems: "flex-start", mb: 0.3 }}
                              >
                                <ListItemIcon sx={{ minWidth: 24, mt: 1.3 }}>
                                  <FiberManualRecord
                                    sx={{
                                      fontSize: 11,
                                      color: "primary.main",
                                    }}
                                  />
                                </ListItemIcon>
                                <ListItemText
                                  primary={highlight}
                                  primaryTypographyProps={{
                                    variant: "body2",
                                    sx: {
                                      fontSize: "0.9rem",
                                      lineHeight: 1.5,
                                      letterSpacing: 1,
                                    },
                                  }}
                                />
                              </ListItem>
                            ))}
                          </List>
                          {index < cvData.projects.length - 1 && (
                            <Divider sx={{ mt: 2 }} />
                          )}
                        </Box>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Achievements */}
                  <Card>
                    <CardContent>
                      <Typography
                        variant="h5"
                        component="h3"
                        gutterBottom
                        color="primary"
                        sx={{ letterSpacing: 1 }}
                      >
                        Achievements
                      </Typography>
                      <List dense disablePadding>
                        {cvData.achievements.map((achievement, idx) => (
                          <ListItem
                            key={idx}
                            disablePadding
                            sx={{ alignItems: "flex-start", mb: 0.5 }}
                          >
                            <ListItemIcon sx={{ minWidth: 24, mt: 1.3 }}>
                              <FiberManualRecord
                                sx={{ fontSize: 11, color: "primary.main" }}
                              />
                            </ListItemIcon>
                            <ListItemText
                              primary={achievement}
                              primaryTypographyProps={{
                                variant: "body2",
                                sx: { lineHeight: 1.6, letterSpacing: 1 },
                              }}
                            />
                          </ListItem>
                        ))}
                      </List>
                    </CardContent>
                  </Card>

                  {/* Certifications */}
                  {cvData.certifications.length > 0 && (
                    <Card>
                      <CardContent>
                        <Typography
                          variant="h5"
                          component="h3"
                          gutterBottom
                          color="primary"
                          sx={{ letterSpacing: 1 }}
                        >
                          Certifications
                        </Typography>
                        {cvData.certifications.map((cert, index) => (
                          <Box key={index} sx={{ mb: 2 }}>
                            <Typography
                              variant="subtitle1"
                              fontWeight="bold"
                              sx={{ letterSpacing: 1 }}
                            >
                              {cert.name}
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{ letterSpacing: 1 }}
                            >
                              {cert.issuer}, {cert.year}
                            </Typography>
                            {cert.link && (
                              <Link
                                href={cert.link}
                                target="_blank"
                                rel="noopener"
                                variant="body2"
                                sx={{ display: "block", mt: 0.5 }}
                              >
                                View Certificate
                              </Link>
                            )}
                          </Box>
                        ))}
                      </CardContent>
                    </Card>
                  )}

                  {/* Languages */}
                  <Card>
                    <CardContent>
                      <Typography
                        variant="h5"
                        component="h3"
                        gutterBottom
                        color="primary"
                        sx={{ letterSpacing: 1 }}
                      >
                        Languages
                      </Typography>
                      {cvData.languages.map((lang, index) => (
                        <Box
                          key={index}
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            mb: 1,
                          }}
                        >
                          <Typography variant="body2" sx={{ letterSpacing: 3 }}>
                            {lang.language}
                          </Typography>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ letterSpacing: 2 }}
                          >
                            ({lang.proficiency})
                          </Typography>
                        </Box>
                      ))}
                    </CardContent>
                  </Card>

                  {/* Interests */}
                  <Card>
                    <CardContent>
                      <Typography
                        variant="h5"
                        component="h3"
                        gutterBottom
                        color="primary"
                        sx={{ letterSpacing: 1 }}
                      >
                        Interests
                      </Typography>
                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                        {cvData.interests.map((interest, index) => (
                          <Chip
                            key={index}
                            label={interest}
                            size="medium"
                            variant="outlined"
                            sx={{
                              mb: 1,
                              mr: 1,
                              borderColor: "secondary.main",
                              color: "text.primary",
                              letterSpacing: 1,
                            }}
                          />
                        ))}
                      </Box>
                    </CardContent>
                  </Card>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Box>

        <Box
          sx={{
            mt: 4,
            mb: 2,
            p: isMobile ? 1.5 : 2,
            textAlign: "center",
            color: "text.secondary",
            fontStyle: "italic",
            fontSize: isMobile ? "0.75rem" : "0.875rem",
            backgroundColor:
              mode === "light"
                ? "rgba(0, 0, 0, 0.04)"
                : "rgba(255, 255, 255, 0.08)",
            borderRadius: 2,
            border: `1px solid ${mode === "light" ? "rgba(0, 0, 0, 0.12)" : "rgba(255, 255, 255, 0.12)"}`,
            maxWidth: 600,
            mx: "auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 1,
            "@media print": {
              display: "none",
            },
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <Typography
              component="span"
              sx={{
                fontSize: isMobile ? "1.2rem" : "1.2rem",
                position: "relative",
                top: "-4px",
                lineHeight: 0,
              }}
            >
              🌐
            </Typography>
            <Typography
              variant="body2"
              component="span"
              sx={{
                fontSize: isMobile ? "0.75rem" : "0.875rem",
                letterSpacing: 1,
              }}
            >
              This profile is best experienced online for design and
              interactivity.
            </Typography>
          </Box>
          <Typography
            variant="body2"
            sx={{
              fontSize: isMobile ? "0.75rem" : "0.875rem",
              textAlign: "center",
              letterSpacing: 1,
            }}
          >
            If you require a standardized version for recruitment or applicant
            tracking systems, please use the{" "}
            <Box
              component="span"
              onClick={handleDownloadPDF}
              sx={{
                cursor: "pointer",
                fontWeight: "bold",
                color: "primary.main",
                textDecoration: "underline",
              }}
            >
              Download CV
            </Box>{" "}
          </Typography>
        </Box>
      </Container>
    </ThemeProvider>
  );
};

export default CVApp;
