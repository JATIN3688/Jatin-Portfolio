import { Box, Button, ToggleButton, ToggleButtonGroup } from "@mui/material";
import { Download, ArrowBack } from "@mui/icons-material";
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
import { useState } from "react";
import { useNavigate } from "react-router-dom";

// ---------- Role-based CV Data ----------
const cvDataByRole = {
  frontend: {
    personalInfo: {
      name: "Jatin Sharma",
      jobTitle:
        "Frontend Developer | React.js | Next.js | JavaScript | Tailwind CSS",
      email: "jatin200336@gmail.com",
      address: "Gurugram, Haryana",
      phone: "+91 8860133659",
      linkedin: "https://www.linkedin.com/in/jatin-developer/",
      portfolio: "https://jatin-portfolio-dev.vercel.app/",
      profileImage: "/myImage2_compressed.jpg",
      summary:
        "Frontend Developer with 1.7+ years of experience building responsive, production-ready web applications using React.js, Next.js, JavaScript, Material UI, HTML5, and CSS3. Experienced in developing enterprise dashboards, reusable components, authentication flows, role-based access control, REST API integrations, and responsive user interfaces. Currently working on live commercial products and collaborating with backend developers to deliver scalable frontend solutions.",
    },
    skills: {
      frontend: [
        "HTML5",
        "CSS3",
        "JavaScript (ES6+)",
        "React.js",
        "Next.js",
        "Tailwind CSS",
        "Material UI",
        "Responsive Design",
      ],
      stateManagement: ["Context API", "Redux Toolkit"],
      api: ["REST APIs", "Axios"],
      tools: ["GitHub", "VS Code", "Figma", "Chrome DevTools"],
      deployment: ["Vercel", "Cloudflare"],
    },
    experience: [
      {
        company: "SainiCollection",
        companyLink: "https://sainicollection.com",
        role: "Frontend Developer",
        duration: "Feb 2025 - Present",
        work: [
          "Created and delivered production-ready React applications from Figma/UI designs while ensuring cross-browser compatibility and mobile responsiveness.",
          "Built reusable React components using Material UI to improve code reusability and maintainability.",
          "Integrated REST APIs with React applications using Axios.",
          "Implemented authentication flows including login, signup, forgot password, and OTP verification.",
          "Developed dynamic forms with client-side validation.",
          "Optimized rendering performance using memoization and efficient state management.",
          "Participated in bug fixing, feature enhancements and deployment support.",
          "Currently contributing to ongoing feature development and UI improvements of live production projects.",
        ],
        keyProjects: [
          { name: "HR Management Portal" },
          {
            name: "SainiCollection Website",
            link: "https://sainicollection.com",
          },
        ],
      },
    ],
    projects: [
      {
        title: "HR Management Portal",
        description:
          "Developed a full-featured HR Management Portal with separate Admin and Employee dashboards, role-based access control, attendance, leave, payroll, employee management, and authentication modules. Integrated 40+ REST APIs and implemented OTP-based verification flows.",
        technologies: [
          "React.js",
          "JavaScript",
          "Material UI",
          "Tailwind CSS",
          "REST APIs",
          "Axios",
          "Context API",
          "Git",
        ],
        role: "Frontend Developer",
        highlights: [
          "Integrated 40+ REST APIs using Axios and managed application state with Context API.",
          "Implemented authentication flows including login, signup, forgot password, and OTP verification.",
          "Developed role-based access control (RBAC) for Admin, Employee, and Manager users.",
          "Built responsive Admin and Employee dashboards with modules for employee management, attendance, leave, payroll, and task management.",
        ],
      },
      {
        title: "BlinkShare - Full Stack Edition(Backend learning project)",
        link: "https://blink-share-seven.vercel.app/",
        role: "Full Stack Developer",
        description:
          "Built the file-sharing platform end-to-end using React.js + Tailwind CSS on the frontend and Node.js + Express.js + MongoDB on the backend. Designed the UI, wired up REST APIs, handled file uploads with Multer, integrated Backblaze B2 cloud storage, and implemented QR-based sharing with automatic file expiry.",
        technologies: [
          "React.js",
          "JavaScript",
          "Tailwind CSS",
          "Node.js",
          "Express.js",
          "MongoDB",
          "Mongoose",
          "Multer",
          "Backblaze B2",
          "Nodemailer",
          "UUID",
          "QR Code",
        ],
        highlights: [],
      },
    ],
    education: [
      {
        degree: "MBA in IT",
        institution: "Subharti University Merrut Utter Pradesh",
        duration: "2025 - Present",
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
  },

  backend: {
    personalInfo: {
      name: "Jatin Sharma",
      jobTitle:
        "Backend Developer | Node.js | Express.js | MongoDB | REST APIs",
      email: "jatin200336@gmail.com",
      address: "Gurugram, Haryana",
      phone: "+91 8860133659",
      linkedin: "https://www.linkedin.com/in/jatin-developer/",
      portfolio: "https://jatin-portfolio-dev.vercel.app/",
      profileImage: "/myImage2_compressed.jpg",
      summary:
        "Backend Developer (Fresher) with hands-on experience building REST APIs and file-handling systems using Node.js, Express.js, MongoDB, Mongoose, and Nodemailer. Familiar with cloud storage integration (Backblaze B2). Strong understanding of API design, middleware, and scalable backend architecture, with a frontend background that helps in building end-to-end features.",
    },
    skills: {
      backend: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "REST APIs",
        "Nodemailer",
        "Multer",
      ],
      cloudStorage: ["Backblaze B2"],
      cms: ["Strapi"],
      tools: ["GitHub", "VS Code", "Postman", "Chrome DevTools"],
      deployment: ["Vercel", "Render"],
    },
    // Fresher — no experience
    experience: [],
    projects: [
      {
        title: "BlinkShare - Large File Sharing Platform",
        link: "https://blink-share-seven.vercel.app/",
        role: "Backend Developer",
        description:
          "Developed a full-stack file sharing application using React.js, Tailwind CSS, Node.js, Express.js, and MongoDB. Implemented multi-file uploads, temporary file handling, QR-based sharing, download links, and automatic file expiry with Backblaze B2 cloud storage.",
        technologies: [
          "Node.js",
          "Express.js",
          "MongoDB",
          "Mongoose",
          "Multer",
          "Backblaze B2",
          "Nodemailer",
          "UUID",
          "QR Code",
        ],
        highlights: [
          "Implemented multi-file uploads supporting up to 6 files with a combined 150 MB upload limit.",
          "Implemented file upload handling using Multer with temporary disk storage and configured upload limits.",
          "Integrated Backblaze B2 cloud storage for uploading, storing, and deleting shared files.",
          "Generated QR codes and unique file identifiers using QR Code and UUID for file sharing and download management.",
        ],
      },
    ],
    education: [
      {
        degree: "MBA in IT",
        institution: "Subharti University Merrut Utter Pradesh",
        duration: "2025 - Present",
      },
    ],
    certifications: [],
  },

  fullstack: {
    personalInfo: {
      name: "Jatin Sharma",
      jobTitle:
        "Full Stack Developer | React.js | Node.js | Express.js | MongoDB",
      email: "jatin200336@gmail.com",
      address: "Gurugram, Haryana",
      phone: "+91 8860133659",
      linkedin: "https://www.linkedin.com/in/jatin-developer/",
      portfolio: "https://jatin-portfolio-dev.vercel.app/",
      profileImage: "/myImage2_compressed.jpg",
      summary:
        "Full Stack Developer with 1.7+ years of experience building production-ready web applications using React.js, Next.js, JavaScript, Node.js, Express.js, MongoDB, and Mongoose. Skilled in developing responsive frontends, designing REST APIs, integrating authentication and role-based access control, handling file uploads with Multer, and integrating cloud storage (Backblaze B2). Comfortable working across the stack to deliver scalable, end-to-end features for enterprise and commercial products.",
    },
    skills: {
      frontend: [
        "HTML5",
        "CSS3",
        "JavaScript (ES6+)",
        "React.js",
        "Next.js",
        "Tailwind CSS",
        "Material UI",
        "Responsive Design",
      ],
      backend: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "REST APIs",
        "JWT Authentication",
        "Nodemailer",
        "Multer",
      ],
      cloudStorage: ["Backblaze B2"],
      cms: ["Strapi", "WordPress"],
      stateManagement: ["Context API", "Redux Toolkit"],
      api: ["REST APIs", "Axios"],
      tools: ["GitHub", "VS Code", "Postman", "Figma", "Chrome DevTools"],
      deployment: ["Vercel", "Render"],
    },
    experience: [
      {
        company: "SainiCollection",
        companyLink: "https://sainicollection.com",
        role: "Frontend Developer",
        duration: "Feb 2025 - Present",
        work: [
          "Developed responsive HR Management Portal interfaces using React.js, JavaScript, HTML, CSS, and Material UI Tailwind CSS.",
          "Implemented authentication flows including login, signup, forgot password, and OTP verification.",
          "Developed role-based access control (RBAC) for Admin, Manager, and Employee dashboards.",
          "Built responsive UI modules for employee management, attendance, leave management, payroll, and task management.",
          "Implemented form validation, conditional rendering, and unauthorized access screens based on user roles and permissions.",
          "Managed shared application state using React Context API and optimized rendering performance using memoization.",
          "Converted Figma designs into responsive React interfaces and contributed to bug fixes, feature enhancements, and UI improvements.",
        ],
        keyProjects: [
          { name: "HR Management Portal" },
          {
            name: "SainiCollection Website",
            link: "https://sainicollection.com",
          },
        ],
      },
    ],
    projects: [
      {
        title: "HR Management Portal",
        description:
          "Developed a full-featured HR Management Portal with Admin and Employee dashboards, RBAC, attendance, leave, payroll, employee management, and authentication modules. Integrated 40+ REST APIs and implemented OTP-based verification flows.",
        technologies: [
          "React.js",
          "JavaScript",
          "Material UI",
          "Tailwind CSS",
          "REST APIs",
          "Axios",
          "Context API",
          "Git",
        ],
        role: "Frontend Developer",
        highlights: [
          "Integrated 40+ REST APIs using Axios and managed application state with Context API.",
          "Implemented authentication flows including login, signup, forgot password, and OTP verification.",
          "Developed role-based access control (RBAC) for Admin, Employee, and Manager users.",
          "Built responsive Admin and Employee dashboards with modules for employee management, attendance, leave, payroll, and task management.",
        ],
      },
      {
        title: "BlinkShare - Large File Sharing Platform",
        link: "https://blink-share-seven.vercel.app/",
        role: "Full Stack Developer (Backend learning project)",
        description:
          "Developed a full-stack file sharing application using React.js, Tailwind CSS, Node.js, Express.js, and MongoDB. Implemented multi-file uploads, temporary file handling, QR-based sharing, download links, and automatic file expiry with Backblaze B2 cloud storage.",
        technologies: [
          "React.js",
          "JavaScript",
          "Tailwind CSS",
          "Node.js",
          "Express.js",
          "MongoDB",
          "Mongoose",
          "Multer",
          "Backblaze B2",
          "Nodemailer",
          "UUID",
          "QR Code",
        ],
        highlights: [
          "Implemented multi-file uploads supporting up to 6 files with a combined 150 MB upload limit.",
          "Implemented file upload handling using Multer with temporary disk storage and configured upload limits.",
          "Integrated Backblaze B2 cloud storage for uploading, storing, and deleting shared files.",
          "Generated QR codes and unique file identifiers using QR Code and UUID for file sharing and download management.",
        ],
      },
    ],
    education: [
      {
        degree: "MBA in IT",
        institution: "Subharti University Merrut Utter Pradesh",
        duration: "2025 - Present",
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
  },
};

// ---------- PDF Styles ----------
const pdfStyles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "#ffffff",
    padding: 30,
    paddingTop: 50,
    fontFamily: "Helvetica",
    fontSize: 11,
  },
  header: { flexDirection: "row", marginBottom: 20, alignItems: "center" },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
    border: "2px solid #2563eb",
  },
  headerText: { flex: 1 },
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
  section: { marginBottom: 12 },
  sectionTitle: {
    letterSpacing: 1,
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 4,
    color: "#2563eb",
    borderBottom: "1px solid #2563eb",
    paddingBottom: 2,
  },
  educationItem: { letterSpacing: 1, marginBottom: 12 },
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
  duration: { letterSpacing: 1, fontSize: 10, color: "#374151" },
  certificationItem: { letterSpacing: 1, marginBottom: 12 },
  certificationName: {
    letterSpacing: 1,
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 4,
  },
  certificationIssuer: { letterSpacing: 1, fontSize: 12, marginBottom: 4 },
  summary: {
    fontSize: 12,
    letterSpacing: 1,
    lineHeight: 1.3,
    textAlign: "justify",
    marginBottom: 8,
  },
  experienceItem: { letterSpacing: 1, marginBottom: 12 },
  companyRow: {
    letterSpacing: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
    alignItems: "center",
  },
  company: { fontSize: 12, fontWeight: "bold", letterSpacing: 1 },
  durationText: { fontSize: 8, color: "#374151", letterSpacing: 1 },
  role: { fontSize: 12, color: "#2563eb", marginBottom: 3, letterSpacing: 1 },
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
  link: {
    color: "#2563eb",
    textDecoration: "none",
    fontSize: 8,
    marginTop: 1,
    letterSpacing: 1,
  },
  projectItem: { marginBottom: 8 },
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
  skillCategory: {
    letterSpacing: 1,
    fontSize: 10,
    fontWeight: "bold",
    marginTop: 3,
    marginBottom: 5,
  },
});

// ---------- Image to base64 ----------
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

// ---------- PDF Document ----------
const CVPDFDocument = ({ imageData, cvData }) => (
  <Document>
    <Page size="A4" style={pdfStyles.page}>
      {/* Header */}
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
              {cvData.personalInfo.linkedin}
            </PDFLink>
            <Text>•</Text>
            <PDFLink src={cvData.personalInfo.portfolio} style={pdfStyles.link}>
              {cvData.personalInfo.portfolio}
            </PDFLink>
          </View>
          <Text style={pdfStyles.address}>{cvData.personalInfo.address}</Text>
        </View>
      </View>

      {/* Summary */}
      <View style={pdfStyles.section}>
        <Text style={pdfStyles.sectionTitle}>Summary</Text>
        <Text style={pdfStyles.summary}>{cvData.personalInfo.summary}</Text>
      </View>

      {/* Experience (hide if empty) */}
      {cvData.experience.length > 0 && (
        <View style={pdfStyles.section}>
          <Text style={pdfStyles.sectionTitle}>Experience</Text>
          {cvData.experience.map((exp, index) => (
            <View key={index} style={pdfStyles.experienceItem}>
              <View style={pdfStyles.companyRow}>
                <Text style={pdfStyles.company}>{exp.company}</Text>
                <Text style={pdfStyles.durationText}>{exp.duration}</Text>
              </View>
              <Text style={pdfStyles.role}>{exp.role}</Text>
              {exp.work.map((item, idx) => (
                <Text key={idx} style={pdfStyles.workBullet}>
                  • {item}
                </Text>
              ))}
              {exp.keyProjects?.length > 0 && (
                <Text style={pdfStyles.keyProjectsTitle}>Key Projects:</Text>
              )}
              {exp.keyProjects?.map((project, idx) => (
                <View key={idx}>
                  {project.link ? (
                    <View
                      style={{ flexDirection: "row", alignItems: "center" }}
                    >
                      <Text style={pdfStyles.keyProjectItem}>
                        • {project.name}
                      </Text>
                      <PDFLink src={project.link} style={pdfStyles.link}>
                        ({project.link})
                      </PDFLink>
                    </View>
                  ) : (
                    <Text style={pdfStyles.keyProjectItem}>
                      • {project.name}
                    </Text>
                  )}
                </View>
              ))}
            </View>
          ))}
        </View>
      )}

      {/* Skills */}
      <View style={pdfStyles.section}>
        <Text style={pdfStyles.sectionTitle}>Skills</Text>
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

      {/* Education (hide if empty) */}
      {cvData.education.length > 0 && (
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
      )}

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
            {(project.highlights || []).slice(0, 8).map((highlight, idx) => (
              <Text key={idx} style={pdfStyles.projectHighlight}>
                • {highlight}
              </Text>
            ))}
          </View>
        ))}
      </View>

      {/* Certifications (hide if empty) */}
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
                  {cert.link}
                </PDFLink>
              )}
            </View>
          ))}
        </View>
      )}
    </Page>
  </Document>
);

// ---------- Browser Styles ----------
const browserStyles = {
  page: {
    backgroundColor: "#ffffff",
    padding: "30px",
    paddingTop: "50px",
    fontFamily: "Helvetica, Arial, sans-serif",
    fontSize: "11px",
    color: "#000000",
    maxWidth: "210mm",
    margin: "0 auto",
    minHeight: "297mm",
  },
  header: {
    display: "flex",
    flexDirection: "row",
    marginBottom: "20px",
    alignItems: "center",
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: "12px",
    border: "2px solid #2563eb",
    objectFit: "cover",
  },
  headerText: { flex: 1 },
  name: {
    fontSize: "18px",
    fontWeight: "bold",
    marginBottom: "3px",
    color: "#111827",
    letterSpacing: "1px",
  },
  jobTitle: {
    fontSize: "12px",
    color: "#2563eb",
    marginBottom: "8px",
    letterSpacing: "1px",
  },
  contactInfo: {
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    fontSize: "10px",
    gap: "3px",
    letterSpacing: "1px",
    marginBottom: "2px",
  },
  address: {
    fontSize: "10px",
    color: "#374151",
    marginBottom: "4px",
    letterSpacing: "1px",
  },
  section: { marginBottom: "12px" },
  sectionTitle: {
    letterSpacing: "1px",
    fontSize: "12px",
    fontWeight: "bold",
    marginBottom: "4px",
    color: "#2563eb",
    borderBottom: "1px solid #2563eb",
    paddingBottom: "2px",
  },
  summary: {
    fontSize: "12px",
    letterSpacing: "1px",
    lineHeight: "1.3",
    textAlign: "justify",
    marginBottom: "8px",
  },
  experienceItem: { marginBottom: "12px" },
  companyRow: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: "4px",
    alignItems: "center",
  },
  company: { fontSize: "12px", fontWeight: "bold", letterSpacing: "1px" },
  durationText: { fontSize: "8px", color: "#374151", letterSpacing: "1px" },
  role: {
    fontSize: "12px",
    color: "#2563eb",
    marginBottom: "3px",
    letterSpacing: "1px",
  },
  workBullet: {
    fontSize: "12px",
    lineHeight: "1.2",
    textAlign: "justify",
    marginBottom: "3px",
    paddingLeft: "6px",
  },
  keyProjectsTitle: {
    fontSize: "10px",
    fontWeight: "bold",
    marginTop: "5px",
    marginBottom: "3px",
    letterSpacing: "1px",
  },
  keyProjectItem: {
    fontSize: "12px",
    marginBottom: "2px",
    paddingLeft: "6px",
    letterSpacing: "1px",
  },
  skillCategory: {
    fontSize: "10px",
    fontWeight: "bold",
    marginTop: "3px",
    marginBottom: "5px",
  },
  skillChip: {
    display: "inline-block",
    fontSize: "8px",
    fontWeight: "bold",
    margin: "4px",
    padding: "2px 4px",
    border: "1px solid #ccc",
    borderRadius: "2px",
    letterSpacing: "1px",
  },
  projectItem: { marginBottom: "8px" },
  projectTitle: {
    fontSize: "12px",
    fontWeight: "bold",
    marginBottom: "4px",
    letterSpacing: "1px",
  },
  projectRole: {
    fontSize: "12px",
    fontStyle: "italic",
    marginBottom: "4px",
    color: "#2563eb",
  },
  projectDescription: {
    fontSize: "12px",
    lineHeight: "1.2",
    textAlign: "justify",
    marginBottom: "6px",
  },
  projectTechChip: {
    display: "inline-block",
    fontSize: "8px",
    fontWeight: "bold",
    padding: "2px 4px",
    border: "1px solid #ccc",
    borderRadius: "2px",
    letterSpacing: "1px",
    marginBottom: "6px",
    marginRight: "4px",
  },
  projectHighlight: {
    fontSize: "12px",
    lineHeight: "1.1",
    marginBottom: "6px",
    paddingLeft: "6px",
  },
  educationItem: { marginBottom: "12px" },
  degree: { fontSize: "12px", fontWeight: "bold", marginBottom: "5px" },
  institution: { fontSize: "12px", lineHeight: "1.2", marginBottom: "5px" },
  duration: { fontSize: "10px", color: "#374151" },
  certificationItem: { marginBottom: "12px" },
  certificationName: {
    fontSize: "12px",
    fontWeight: "bold",
    marginBottom: "4px",
  },
  certificationIssuer: { fontSize: "12px", marginBottom: "4px" },
  link: {
    color: "#2563eb",
    textDecoration: "none",
    fontSize: "8px",
    marginTop: "1px",
    letterSpacing: "1px",
  },
};

// ---------- Main Component ----------
const Resume = () => {
  const [selectedRole, setSelectedRole] = useState("frontend");
  const cvData = cvDataByRole[selectedRole];
  const navigate = useNavigate();

  const handleDownloadPDF = async () => {
    try {
      const dataUrl = await toDataURL(cvData.personalInfo.profileImage);
      const blob = await pdf(
        <CVPDFDocument imageData={dataUrl} cvData={cvData} />,
      ).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `Jatin-Sharma-${selectedRole}-CV.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error generating PDF:", error);
      const blob = await pdf(<CVPDFDocument cvData={cvData} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `Jatin-Sharma-${selectedRole}-CV.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    }
  };

  return (
    <Box sx={{ backgroundColor: "#e5e5e5", minHeight: "100vh", py: 2 }}>
      <Box
        sx={{
          position: "fixed",
          top: 20,
          right: 20,
          zIndex: 1000,
          display: "flex",
          gap: 1,
          alignItems: "center",
        }}
      >
        <ToggleButtonGroup
          value={selectedRole}
          exclusive
          onChange={(e, newRole) => newRole && setSelectedRole(newRole)}
          size="small"
          sx={{ backgroundColor: "#fff" }}
        >
          <ToggleButton value="frontend">Frontend</ToggleButton>
          <ToggleButton value="backend">Backend</ToggleButton>
          <ToggleButton value="fullstack">Full Stack</ToggleButton>
        </ToggleButtonGroup>

        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate("/")}
          sx={{
            color: "primary.main",
            bgcolor: "transparent",
            fontWeight: 600,
            textTransform: "none",
            "&:hover": { bgcolor: "transparent" },
          }}
        >
          Back
        </Button>
        <Button
          startIcon={<Download />}
          onClick={handleDownloadPDF}
          sx={{
            color: "primary.main",
            bgcolor: "transparent",
            fontWeight: 600,
            textTransform: "none",
            "&:hover": { bgcolor: "transparent" },
          }}
        >
          Download PDF
        </Button>
      </Box>

      <Box style={browserStyles.page}>
        {/* Header */}
        <Box style={browserStyles.header}>
          <img
            src={cvData.personalInfo.profileImage}
            alt="Profile"
            style={browserStyles.avatar}
          />
          <Box style={browserStyles.headerText}>
            <div style={browserStyles.name}>{cvData.personalInfo.name}</div>
            <div style={browserStyles.jobTitle}>
              {cvData.personalInfo.jobTitle}
            </div>
            <Box style={browserStyles.contactInfo}>
              <span>{cvData.personalInfo.email}</span>
              <span>•</span>
              <span>{cvData.personalInfo.phone}</span>
              <span>•</span>
              <a
                href={cvData.personalInfo.linkedin}
                style={browserStyles.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {cvData.personalInfo.linkedin}
              </a>
              <span>•</span>
              <a
                href={cvData.personalInfo.portfolio}
                style={browserStyles.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {cvData.personalInfo.portfolio}
              </a>
            </Box>
            <div style={browserStyles.address}>
              {cvData.personalInfo.address}
            </div>
          </Box>
        </Box>

        {/* Summary */}
        <Box style={browserStyles.section}>
          <div style={browserStyles.sectionTitle}>Summary</div>
          <div style={browserStyles.summary}>{cvData.personalInfo.summary}</div>
        </Box>

        {/* Experience (hide if empty) */}
        {cvData.experience.length > 0 && (
          <Box style={browserStyles.section}>
            <div style={browserStyles.sectionTitle}>Experience</div>
            {cvData.experience.map((exp, index) => (
              <Box key={index} style={browserStyles.experienceItem}>
                <Box style={browserStyles.companyRow}>
                  <div style={browserStyles.company}>{exp.company}</div>
                  <div style={browserStyles.durationText}>{exp.duration}</div>
                </Box>
                <div style={browserStyles.role}>{exp.role}</div>
                {exp.work.map((item, idx) => (
                  <div key={idx} style={browserStyles.workBullet}>
                    • {item}
                  </div>
                ))}
                {exp.keyProjects?.length > 0 && (
                  <div style={browserStyles.keyProjectsTitle}>
                    Key Projects:
                  </div>
                )}
                {exp.keyProjects?.map((project, idx) => (
                  <div key={idx}>
                    {project.link ? (
                      <div style={{ display: "flex", alignItems: "center" }}>
                        <span style={browserStyles.keyProjectItem}>
                          • {project.name}
                        </span>
                        <a
                          href={project.link}
                          style={browserStyles.link}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          ({project.link})
                        </a>
                      </div>
                    ) : (
                      <div style={browserStyles.keyProjectItem}>
                        • {project.name}
                      </div>
                    )}
                  </div>
                ))}
              </Box>
            ))}
          </Box>
        )}

        {/* Skills */}
        <Box style={browserStyles.section}>
          <div style={browserStyles.sectionTitle}>Skills</div>
          {Object.entries(cvData.skills).map(([category, skills]) => (
            <Box key={category}>
              <div style={browserStyles.skillCategory}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </div>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  marginBottom: "3px",
                }}
              >
                {skills.map((skill, idx) => (
                  <span key={idx} style={browserStyles.skillChip}>
                    {skill}
                  </span>
                ))}
              </div>
            </Box>
          ))}
        </Box>

        {/* Projects */}
        <Box style={browserStyles.section}>
          <div style={browserStyles.sectionTitle}>Projects</div>
          {cvData.projects.map((project, index) => (
            <Box key={index} style={browserStyles.projectItem}>
              <div style={{ display: "flex", alignItems: "center" }}>
                <span style={browserStyles.projectTitle}>{project.title}</span>
                {project.link && (
                  <a
                    href={project.link}
                    style={browserStyles.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ({project.link})
                  </a>
                )}
              </div>
              <div style={browserStyles.projectRole}>{project.role}</div>
              <div style={browserStyles.projectDescription}>
                {project.description}
              </div>
              <div>
                {project.technologies.map((tech, idx) => (
                  <span key={idx} style={browserStyles.projectTechChip}>
                    {tech}
                  </span>
                ))}
              </div>
              {(project.highlights || []).slice(0, 8).map((highlight, idx) => (
                <div key={idx} style={browserStyles.projectHighlight}>
                  • {highlight}
                </div>
              ))}
            </Box>
          ))}
        </Box>

        {/* Education (hide if empty) */}
        {cvData.education.length > 0 && (
          <Box style={browserStyles.section}>
            <div style={browserStyles.sectionTitle}>Education</div>
            {cvData.education.map((edu, index) => (
              <Box key={index} style={browserStyles.educationItem}>
                <div style={browserStyles.degree}>{edu.degree}</div>
                <div style={browserStyles.institution}>{edu.institution}</div>
                <div style={browserStyles.duration}>{edu.duration}</div>
              </Box>
            ))}
          </Box>
        )}

        {/* Certifications (hide if empty) */}
        {cvData.certifications.length > 0 && (
          <Box style={browserStyles.section}>
            <div style={browserStyles.sectionTitle}>Certifications</div>
            {cvData.certifications.map((cert, index) => (
              <Box key={index} style={browserStyles.certificationItem}>
                <div style={browserStyles.certificationName}>{cert.name}</div>
                <div style={browserStyles.certificationIssuer}>
                  {cert.issuer}, {cert.year}
                </div>
                {cert.link && (
                  <a
                    href={cert.link}
                    style={browserStyles.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {cert.link}
                  </a>
                )}
              </Box>
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default Resume;
