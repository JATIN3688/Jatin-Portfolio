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
} from "@mui/material";
import { Download, Brightness4, Brightness7 } from "@mui/icons-material";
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
    jobTitle: "Frontend Developer | React.js MUI Specialist",
    email: "jatin200336@gmail.com",
    phone: "+91 8860133659",
    linkedin: "https://www.linkedin.com/in/jatin-developer/",
    profileImage: "/myimage.jpg",
    summary:
      "Results-driven Frontend Developer with 1.5 years of experience developing modern, responsive web applications using React, JavaScript, and Material UI. Actively contributing to live projects, implementing reusable components, optimizing UI performance, and ensuring seamless user experiences. Committed to clean code principles, problem-solving, and continuous learning to build scalable and efficient applications.",
  },
  skills: [
    "JavaScript (ES6+)",
    "React.js",
    "Material-UI",
    "HTML5/CSS3",
    "REST APIs",
    "Git/GitHub",
    "Responsive Design",
    "Jest/Testing Library",
    "Webpack",
  ],
  experience: [
    {
      company: "SainiCollection",
      role: "Frontend Developer",
      duration: "Feb 2025 - Present",
      work: `Designed and developed responsive websites using React JavaScript and Material UI,
Contributed to UI/UX improvements, ensuring modern and user-friendly designs,
Managed code and collaborated via GitHub, following version control best practices,
Performed basic testing and debugging to maintain application performance,
Actively learning and applying new web technologies to improve project outcomes.`,
    },
  ],
  // Projects Section
  projects: [
    {
      title: "HR Portal Dashboard",
      description:
        "A comprehensive HR management dashboard built with React, JavaScript, and Material-UI. Features include employee management, attendance tracking, leave management, payroll processing, and role-based access control with 45+ custom components. Implemented responsive design, data visualization with charts, and real-time updates.",
      technologies: [
        "React.js",
        "Material-UI",
        "JavaScript",
        "HTML5/CSS3",
        "REST APIs",
        "Chart.js",
      ],
      role: "Frontend Developer",
      highlights: [
        "Role-based access control implementation",
        "45+ reusable UI components",
        "Interactive dashboards with charts",
        "Responsive design for all devices",
      ],
    },
    {
      title: "Portfolio Website",
      description:
        "A modern, responsive portfolio website showcasing frontend development skills. Built with React, Material-UI, and JavaScript featuring smooth animations, interactive UI components, and optimized performance. Includes project showcase, skills section, and contact form with validation.",
      technologies: [
        "React.js",
        "Material-UI",
        "JavaScript",
        "CSS3",
        "HTML5",
        "Framer Motion",
      ],
      role: "Frontend Developer",
      highlights: [
        "Smooth animations and transitions",
        "Responsive across all devices",
        "Optimized performance and loading",
        "Interactive project gallery",
      ],
    },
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
    fontSize: 10,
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
  },
  jobTitle: {
    fontSize: 12,
    color: "#2563eb",
    marginBottom: 8,
  },
  contactInfo: {
    flexDirection: "row",
    flexWrap: "wrap",
    fontSize: 10,
    gap: 3,
  },
  section: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 6,
    color: "#2563eb",
    borderBottom: "1px solid #2563eb",
    paddingBottom: 2,
  },
  educationItem: {
    marginBottom: 12,
  },
  degree: {
    fontSize: 11,
    fontWeight: "bold",
    marginBottom: 3,
  },
  institution: {
    fontSize: 10,
    marginBottom: 3,
  },
  duration: {
    fontSize: 8,
    color: "#374151",
  },
  certificationItem: {
    marginBottom: 12,
  },
  certificationName: {
    fontSize: 10,
    fontWeight: "bold",
    marginBottom: 6,
  },
  certificationIssuer: {
    fontSize: 10,
    marginBottom: 3,
  },
  languageItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  language: {
    fontSize: 10,
    fontWeight: "bold",
  },
  proficiency: {
    fontSize: 8,
    color: "#374151",
  },
  summary: {
    fontSize: 10,
    lineHeight: 1.3,
    textAlign: "justify",
    marginBottom: 12,
  },
  experienceItem: {
    marginBottom: 10,
  },
  companyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 2,
  },
  company: {
    fontSize: 11,
    fontWeight: "bold",
  },
  durationText: {
    fontSize: 8,
    color: "#374151",
  },
  role: {
    fontSize: 10,
    fontStyle: "italic",
    marginBottom: 4,
  },
  workDescription: {
    fontSize: 10,
    lineHeight: 1.2,
    textAlign: "justify",
  },
  skillChip: {
    fontSize: 8,
    margin: 1,
    padding: "2 4",
    border: "1px solid #ccc",
    borderRadius: 2,
  },
  interestsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 2,
  },
  interestChip: {
    fontSize: 8,
    padding: "2 4",
    border: "1px solid #ccc",
    borderRadius: 2,
  },
  twoColumn: {
    flexDirection: "row",
  },
  leftColumn: {
    width: "35%",
    paddingRight: 10,
  },
  rightColumn: {
    width: "65%",
    paddingLeft: 10,
  },
  divider: {
    borderBottom: "1px solid #eee",
    marginVertical: 4,
  },
  link: {
    color: "#2563eb",
    textDecoration: "none",
    fontSize: 9,
    marginTop: 1,
  },
  projectItem: {
    marginBottom: 10,
  },
  projectTitle: {
    fontSize: 11,
    fontWeight: "bold",
    marginBottom: 2,
  },
  projectRole: {
    fontSize: 9,
    fontStyle: "italic",
    marginBottom: 3,
    color: "#2563eb",
  },
  projectDescription: {
    fontSize: 9,
    lineHeight: 1.2,
    textAlign: "justify",
    marginBottom: 3,
  },
  projectTech: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 2,
    marginBottom: 3,
  },
  projectTechChip: {
    fontSize: 7,
    padding: "1 4",
    border: "1px solid #ddd",
    borderRadius: 2,
    backgroundColor: "#f5f5f5",
  },
  projectHighlight: {
    fontSize: 8,
    lineHeight: 1.1,
    marginBottom: 1,
    paddingLeft: 6,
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
    );

// PDF Document Component
// PDF Document Component
const CVPDFDocument = ({ imageData }) => (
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
              LinkedIn - Jatin-Developer
            </PDFLink>
          </View>
        </View>
      </View>

      <View style={pdfStyles.twoColumn}>
        {/* Left Column */}
        <View style={pdfStyles.leftColumn}>
          {/* Education Section */}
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

          {/* Certifications Section */}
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

          {/* Languages Section */}
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.sectionTitle}>Languages</Text>
            {cvData.languages.map((lang, index) => (
              <View key={index} style={pdfStyles.languageItem}>
                <Text style={pdfStyles.language}>{lang.language}</Text>
                <Text style={pdfStyles.proficiency}>({lang.proficiency})</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Right Column */}
        <View style={pdfStyles.rightColumn}>
          {/* Professional Summary */}
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.sectionTitle}>Professional Summary</Text>
            <Text style={pdfStyles.summary}>{cvData.personalInfo.summary}</Text>
          </View>

          {/* Experience Section */}
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.sectionTitle}>Professional Experience</Text>
            {cvData.experience.map((exp, index) => (
              <View key={index} style={pdfStyles.experienceItem}>
                <View style={pdfStyles.companyRow}>
                  <Text style={pdfStyles.company}>{exp.company}</Text>
                  <Text style={pdfStyles.durationText}>{exp.duration}</Text>
                </View>
                <Text style={pdfStyles.role}>{exp.role}</Text>
                <Text style={pdfStyles.workDescription}>{exp.work}</Text>
                {index < cvData.experience.length - 1 && (
                  <View style={pdfStyles.divider} />
                )}
              </View>
            ))}
          </View>

          {/* Skills Section */}
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.sectionTitle}>Skills</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
              {cvData.skills.map((skill, index) => (
                <Text key={index} style={pdfStyles.skillChip}>
                  {skill}
                </Text>
              ))}
            </View>
          </View>

          {/* Projects Section - PDF with TWO COLUMN GRID */}
          <View style={pdfStyles.section}>
            <Text style={pdfStyles.sectionTitle}>Projects</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
              {cvData.projects.map((project, index) => (
                <View
                  key={index}
                  style={{
                    width: "50%",
                    paddingRight: index % 2 === 0 ? 4 : 0,
                    paddingLeft: index % 2 === 1 ? 4 : 0,
                    marginBottom: 8,
                  }}
                >
                  <View style={pdfStyles.projectItem}>
                    <Text style={pdfStyles.projectTitle}>{project.title}</Text>
                    <Text style={pdfStyles.projectRole}>
                      {project.role} • {project.codeLines} lines
                    </Text>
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
                    {project.highlights.map((highlight, idx) => (
                      <Text key={idx} style={pdfStyles.projectHighlight}>
                        • {highlight}
                      </Text>
                    ))}
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* Interests Section */}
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
      const dataUrl = await toDataURL(cvData.personalInfo.profileImage);
      const blob = await pdf(<CVPDFDocument imageData={dataUrl} />).toBlob();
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
                    <Typography variant="h4" component="h1" gutterBottom>
                      {cvData.personalInfo.name}
                    </Typography>
                    <Typography
                      variant="h6"
                      component="h2"
                      color="primary"
                      gutterBottom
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
                      <Typography variant="body2">
                        {cvData.personalInfo.email}
                      </Typography>
                      <Typography variant="body2">•</Typography>
                      <Typography variant="body2">
                        {cvData.personalInfo.phone}
                      </Typography>
                      <Typography variant="body2">•</Typography>
                      <Link
                        href={cvData.personalInfo.linkedin}
                        target="_blank"
                        rel="noopener"
                        variant="body2"
                      >
                        LinkedIn - Jatin-Developer
                      </Link>
                    </Box>
                  </Box>
                </Box>
              </Grid>

              {/* Single column layout for mobile */}
              {isMobile ? (
                <Grid item xs={12}>
                  <Box
                    sx={{ display: "flex", flexDirection: "column", gap: 2 }}
                  >
                    {/* Professional Summary */}
                    <Card>
                      <CardContent>
                        <Typography
                          variant="h5"
                          component="h3"
                          gutterBottom
                          color="primary"
                        >
                          Professional Summary
                        </Typography>
                        <Typography
                          variant="body1"
                          sx={{ whiteSpace: "pre-line", lineHeight: 1.6 }}
                        >
                          {cvData.personalInfo.summary}
                        </Typography>
                      </CardContent>
                    </Card>

                    {/* Experience Section */}
                    <Card>
                      <CardContent>
                        <Typography
                          variant="h5"
                          component="h3"
                          gutterBottom
                          color="primary"
                        >
                          Professional Experience
                        </Typography>
                        {cvData.experience.map((exp, index) => (
                          <Box key={index} sx={{ mb: 3 }}>
                            <Box
                              sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "flex-start",
                                flexDirection: "column",
                              }}
                            >
                              <Typography variant="subtitle1" fontWeight="bold">
                                {exp.company}
                              </Typography>
                              <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{ mt: 0.5 }}
                              >
                                {exp.duration}
                              </Typography>
                            </Box>
                            <Typography
                              variant="body2"
                              gutterBottom
                              sx={{ fontStyle: "italic" }}
                            >
                              {exp.role}
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{ whiteSpace: "pre-line", lineHeight: 1.6 }}
                            >
                              {exp.work}
                            </Typography>
                            {index < cvData.experience.length - 1 && (
                              <Divider sx={{ mt: 2 }} />
                            )}
                          </Box>
                        ))}
                      </CardContent>
                    </Card>

                    {/* Skills Section */}
                    <Card>
                      <CardContent>
                        <Typography
                          variant="h5"
                          component="h3"
                          gutterBottom
                          color="primary"
                        >
                          Skills
                        </Typography>
                        <Box
                          sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}
                        >
                          {cvData.skills.map((skill, index) => (
                            <Chip
                              key={index}
                              label={skill}
                              variant="outlined"
                              sx={{
                                mb: 1,
                                mr: 0.5,
                                borderColor: "primary.main",
                                color: "text.primary",
                                fontSize: "0.7rem",
                              }}
                            />
                          ))}
                        </Box>
                      </CardContent>
                    </Card>

                    {/* Education Section */}
                    <Card>
                      <CardContent>
                        <Typography
                          variant="h5"
                          component="h3"
                          gutterBottom
                          color="primary"
                        >
                          Education
                        </Typography>
                        {cvData.education.map((edu, index) => (
                          <Box key={index} sx={{ mb: 2 }}>
                            <Typography variant="subtitle1" fontWeight="bold">
                              {edu.degree}
                            </Typography>
                            <Typography variant="body2">
                              {edu.institution}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {edu.duration}
                            </Typography>
                          </Box>
                        ))}
                      </CardContent>
                    </Card>

                    {/* Certifications Section */}
                    {cvData.certifications.length > 0 && (
                      <Card>
                        <CardContent>
                          <Typography
                            variant="h5"
                            component="h3"
                            gutterBottom
                            color="primary"
                          >
                            Certifications
                          </Typography>
                          {cvData.certifications.map((cert, index) => (
                            <Box key={index} sx={{ mb: 2 }}>
                              <Typography variant="subtitle1" fontWeight="bold">
                                {cert.name}
                              </Typography>
                              <Typography variant="body2">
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

                    {/* Languages Section */}
                    <Card>
                      <CardContent>
                        <Typography
                          variant="h5"
                          component="h3"
                          gutterBottom
                          color="primary"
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
                            <Typography variant="body2">
                              {lang.language}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              ({lang.proficiency})
                            </Typography>
                          </Box>
                        ))}
                      </CardContent>
                    </Card>

                    {/* Interests Section */}
                    <Card>
                      <CardContent>
                        <Typography
                          variant="h5"
                          component="h3"
                          gutterBottom
                          color="primary"
                        >
                          Interests
                        </Typography>
                        <Box
                          sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}
                        >
                          {cvData.interests.map((interest, index) => (
                            <Chip
                              key={index}
                              label={interest}
                              size="small"
                              variant="outlined"
                              sx={{
                                mb: 1,
                                mr: 0.5,
                                borderColor: "secondary.main",
                                color: "text.primary",
                                fontSize: "0.7rem",
                              }}
                            />
                          ))}
                        </Box>
                      </CardContent>
                    </Card>

                    {/* Projects Section - Bottom for Mobile */}
                    <Card>
                      <CardContent>
                        <Typography
                          variant="h5"
                          component="h3"
                          gutterBottom
                          color="primary"
                        >
                          Projects
                        </Typography>
                        {cvData.projects.map((project, index) => (
                          <Box key={index} sx={{ mb: 3 }}>
                            <Typography variant="subtitle1" fontWeight="bold">
                              {project.title}
                            </Typography>
                            <Typography
                              variant="body2"
                              color="primary"
                              sx={{ fontStyle: "italic", mb: 0.5 }}
                            >
                              {project.role} • {project.codeLines} lines
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{ lineHeight: 1.6, mb: 1 }}
                            >
                              {project.description}
                            </Typography>
                            <Box
                              sx={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: 0.5,
                                mb: 1,
                              }}
                            >
                              {project.technologies.map((tech, idx) => (
                                <Chip
                                  key={idx}
                                  label={tech}
                                  size="small"
                                  variant="outlined"
                                  sx={{
                                    fontSize: "0.65rem",
                                    borderColor: "secondary.main",
                                  }}
                                />
                              ))}
                            </Box>
                            <Box component="ul" sx={{ m: 0, pl: 2 }}>
                              {project.highlights.map((highlight, idx) => (
                                <Typography
                                  component="li"
                                  variant="body2"
                                  key={idx}
                                  sx={{ fontSize: "0.8rem" }}
                                >
                                  {highlight}
                                </Typography>
                              ))}
                            </Box>
                            {index < cvData.projects.length - 1 && (
                              <Divider sx={{ mt: 2 }} />
                            )}
                          </Box>
                        ))}
                      </CardContent>
                    </Card>
                  </Box>
                </Grid>
              ) : (
                /* Desktop layout - Two Columns */
                <>
                  <Grid item xs={12} md={4}>
                    <Box
                      sx={{ display: "flex", flexDirection: "column", gap: 3 }}
                    >
                      {/* Education Section */}
                      <Card>
                        <CardContent>
                          <Typography
                            variant="h5"
                            component="h3"
                            gutterBottom
                            color="primary"
                          >
                            Education
                          </Typography>
                          {cvData.education.map((edu, index) => (
                            <Box key={index} sx={{ mb: 2 }}>
                              <Typography variant="subtitle1" fontWeight="bold">
                                {edu.degree}
                              </Typography>
                              <Typography variant="body2">
                                {edu.institution}
                              </Typography>
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                {edu.duration}
                              </Typography>
                            </Box>
                          ))}
                        </CardContent>
                      </Card>

                      {/* Certifications Section */}
                      {cvData.certifications.length > 0 && (
                        <Card>
                          <CardContent>
                            <Typography
                              variant="h5"
                              component="h3"
                              gutterBottom
                              color="primary"
                            >
                              Certifications
                            </Typography>
                            {cvData.certifications.map((cert, index) => (
                              <Box key={index} sx={{ mb: 2 }}>
                                <Typography
                                  variant="subtitle1"
                                  fontWeight="bold"
                                >
                                  {cert.name}
                                </Typography>
                                <Typography variant="body2">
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

                      {/* Languages Section */}
                      <Card>
                        <CardContent>
                          <Typography
                            variant="h5"
                            component="h3"
                            gutterBottom
                            color="primary"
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
                              <Typography variant="body2">
                                {lang.language}
                              </Typography>
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                ({lang.proficiency})
                              </Typography>
                            </Box>
                          ))}
                        </CardContent>
                      </Card>

                      {/* Interests Section - Left Column */}
                      <Card>
                        <CardContent>
                          <Typography
                            variant="h5"
                            component="h3"
                            gutterBottom
                            color="primary"
                          >
                            Interests
                          </Typography>
                          <Box
                            sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}
                          >
                            {cvData.interests.map((interest, index) => (
                              <Chip
                                key={index}
                                label={interest}
                                size="small"
                                variant="outlined"
                                sx={{
                                  mb: 1,
                                  mr: 1,
                                  borderColor: "secondary.main",
                                  color: "text.primary",
                                }}
                              />
                            ))}
                          </Box>
                        </CardContent>
                      </Card>
                    </Box>
                  </Grid>

                  <Grid item xs={12} md={8}>
                    <Box
                      sx={{ display: "flex", flexDirection: "column", gap: 3 }}
                    >
                      {/* Professional Summary */}
                      <Card>
                        <CardContent>
                          <Typography
                            variant="h5"
                            component="h3"
                            gutterBottom
                            color="primary"
                          >
                            Professional Summary
                          </Typography>
                          <Typography
                            variant="body1"
                            sx={{ whiteSpace: "pre-line", lineHeight: 1.6 }}
                          >
                            {cvData.personalInfo.summary}
                          </Typography>
                        </CardContent>
                      </Card>

                      {/* Experience Section */}
                      <Card>
                        <CardContent>
                          <Typography
                            variant="h5"
                            component="h3"
                            gutterBottom
                            color="primary"
                          >
                            Professional Experience
                          </Typography>
                          {cvData.experience.map((exp, index) => (
                            <Box key={index} sx={{ mb: 3 }}>
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "flex-start",
                                }}
                              >
                                <Typography
                                  variant="subtitle1"
                                  fontWeight="bold"
                                >
                                  {exp.company}
                                </Typography>
                                <Typography
                                  variant="body2"
                                  color="text.secondary"
                                >
                                  {exp.duration}
                                </Typography>
                              </Box>
                              <Typography
                                variant="body2"
                                gutterBottom
                                sx={{ fontStyle: "italic" }}
                              >
                                {exp.role}
                              </Typography>
                              <Typography
                                variant="body2"
                                sx={{ whiteSpace: "pre-line", lineHeight: 1.6 }}
                              >
                                {exp.work}
                              </Typography>
                              {index < cvData.experience.length - 1 && (
                                <Divider sx={{ mt: 2 }} />
                              )}
                            </Box>
                          ))}
                        </CardContent>
                      </Card>

                      {/* Skills Section */}
                      <Card>
                        <CardContent>
                          <Typography
                            variant="h5"
                            component="h3"
                            gutterBottom
                            color="primary"
                          >
                            Skills
                          </Typography>
                          <Box
                            sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}
                          >
                            {cvData.skills.map((skill, index) => (
                              <Chip
                                key={index}
                                label={skill}
                                variant="outlined"
                                sx={{
                                  mb: 1,
                                  mr: 1,
                                  borderColor: "primary.main",
                                  color: "text.primary",
                                }}
                              />
                            ))}
                          </Box>
                        </CardContent>
                      </Card>

                      {/* Projects Section - Bottom for Desktop (Full Width inside Right Column) */}
                      <Card>
                        <CardContent>
                          <Typography
                            variant="h5"
                            component="h3"
                            gutterBottom
                            color="primary"
                          >
                            Projects
                          </Typography>
                          <Grid container spacing={2}>
                            {cvData.projects.map((project, index) => (
                              <Grid item xs={12} md={6} key={index}>
                                <Box sx={{ height: "100%" }}>
                                  <Typography
                                    variant="subtitle1"
                                    fontWeight="bold"
                                  >
                                    {project.title}
                                  </Typography>
                                  <Typography
                                    variant="body2"
                                    color="primary"
                                    sx={{ fontStyle: "italic", mb: 0.5 }}
                                  >
                                    {project.role} • {project.codeLines} lines
                                  </Typography>
                                  <Typography
                                    variant="body2"
                                    sx={{ lineHeight: 1.6, mb: 1 }}
                                  >
                                    {project.description}
                                  </Typography>
                                  <Box
                                    sx={{
                                      display: "flex",
                                      flexWrap: "wrap",
                                      gap: 0.5,
                                      mb: 1,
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
                                        }}
                                      />
                                    ))}
                                  </Box>
                                  <Box component="ul" sx={{ m: 0, pl: 2 }}>
                                    {project.highlights.map(
                                      (highlight, idx) => (
                                        <Typography
                                          component="li"
                                          variant="body2"
                                          key={idx}
                                        >
                                          {highlight}
                                        </Typography>
                                      ),
                                    )}
                                  </Box>
                                </Box>
                              </Grid>
                            ))}
                          </Grid>
                        </CardContent>
                      </Card>
                    </Box>
                  </Grid>
                </>
              )}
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
              sx={{ fontSize: isMobile ? "0.75rem" : "0.875rem" }}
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
