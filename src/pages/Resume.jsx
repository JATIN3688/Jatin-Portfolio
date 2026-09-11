import { Box, Button } from "@mui/material";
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
import { useNavigate } from "react-router-dom";

// Demo data for the CV
const cvData = {
  personalInfo: {
    name: "Jatin Sharma",
    jobTitle:
      "Frontend Developer | React.js | JavaScript | Tailwind CSS | Material UI",
    email: "jatin200336@gmail.com",
    address: " Gurugram, Haryana",
    phone: "+91 8860133659",
    linkedin: "https://www.linkedin.com/in/jatin-developer/",
    profileImage: "/myImage2_compressed.jpg",
    summary:
      "Frontend Developer with 1.7+ years of experience building responsive, production-ready web applications using React.js, JavaScript, Material UI, HTML5, and CSS3. Experienced in developing enterprise dashboards, reusable components, authentication flows, role-based access control, REST API integrations, and responsive user interfaces. Currently working on live commercial products and collaborating with backend developers to deliver scalable frontend solutions.",
  },
  skills: {
    frontend: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js",
      "Tailwind CSS",
      "Material UI",
      "Responsive Design",
    ],
    backend: ["Node.js", "Express.js"],
    cms: ["WordPress", "Elementor"],
    cloudStorage: ["Backblaze B2"],
    fileHandling: ["Multer", "QR Code", "UUID"],
    api: ["REST APIs", "Axios", "Fetch API"],
    stateManagement: ["Context API", "Redux Toolkit"],
    tools: ["Git", "GitHub", "VS Code", "Figma", "Chrome DevTools", "Postman"],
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
        "Integrated REST APIs with React applications using Axios and Fetch API.",
        "Implemented authentication flows including login, signup, forgot password, and OTP verification.",
        "Implemented role-based access control (RBAC) for Admin, Employee, and Manager roles.",
        "Developed dynamic forms with client-side validation.",
        "Optimized rendering performance using memoization and efficient state management.",
        "Resolved cross-browser compatibility issues across modern browsers.",
        "Improved responsive behavior across desktop, tablet, and mobile devices.",
        "Collaborated with backend developers to integrate and consume REST APIs in React applications.",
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
        "Designed and developed a modern, responsive single-page website for SainiCollection, Created the complete user interface with engaging animations, seamless navigation, and mobile-first responsive design. Implemented contact form with backend API integration for customer inquiries and lead generation.",
      technologies: [
        "React.js",
        "JavaScript",
        "Material UI",
        "HTML5",
        "CSS3",
        "REST APIs",
        "Axios",
        "Git",
      ],
      role: "Frontend Developer",
      highlights: [
        "Designed and developed the complete UI from Figma designs using React.js and Material UI.",
        "Built a fully responsive single-page application with smooth animations and mobile-first layouts.",
        "Integrated the contact form with backend APIs using Axios for customer inquiries.",
        "Maintained reusable component architecture and optimized frontend performance.",
        "Ensured cross-browser compatibility across desktop, tablet, and mobile devices.",
      ],
    },
    {
      title: "HR Management Portal",
      description:
        "Developed a full-featured HR Management Portal with separate Admin and Employee dashboards, role-based access control, attendance, leave, payroll, employee management, and authentication modules. Integrated 40+ REST APIs and implemented OTP-based verification flows.",
      technologies: [
        "React.js",
        "JavaScript",
        "Material UI",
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
        "Implemented CRUD operations for employee records, departments, designations, leave requests, attendance, and payroll data.",
        "Built reusable React components and responsive layouts using Material UI for consistent user experience across devices.",
      ],
    },
    {
      title: "Portfolio Website",
      link: "https://jatin-portfolio-dev.vercel.app/",
      description:
        "Designed and developed a responsive personal portfolio website using React.js to showcase projects and technical skills. Built reusable UI sections, responsive layouts, smooth navigation, and contact form functionality.",
      technologies: [
        "React.js",
        "JavaScript",
        "Material UI",
        "HTML5",
        "CSS3",
        "REST APIs",
        "Axios",
        "Git",
        "Node.js",
        "Express.js",
        "MongoDB",
      ],
      role: "Full Stack Developer (Backend Learning Project)",
      highlights: [
        "Developed responsive React components to showcase projects, skills, and professional experience.",
        "Built reusable UI sections with Material UI and responsive layouts for desktop, tablet, and mobile devices.",
        "Implemented smooth navigation and integrated the contact form with backend APIs using Axios.",
        "Optimized the website for usability, responsiveness, and cross-browser compatibility.",
      ],
    },
    {
      title: "BlinkShare - Large File Sharing Platform",
      link: "https://blink-share-seven.vercel.app/",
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
        "UUID",
        "QR Code",
      ],
      role: "Full Stack Developer",
      highlights: [
        "Implemented multi-file uploads supporting up to 6 files with a combined 150 MB upload limit.",
        "Implemented file upload handling using Multer with temporary disk storage and configured upload limits.",
        "Integrated Backblaze B2 cloud storage for uploading, storing, and deleting shared files.",
        "Stored file metadata and expiry information in MongoDB using Mongoose.",
        "Generated QR codes and unique file identifiers using QR Code and UUID for file sharing and download management.",
        "Built a responsive React and Tailwind CSS interface with drag-and-drop uploads, upload progress, file previews, and sharing actions.",
      ],
    },
  ],
  achievements: [
    "Built 40+ reusable React components for scalable frontend applications.",
    "Improved frontend stability by adopting reusable components and consistent UI patterns.",
    "Integrated 40+ REST APIs in an enterprise HR Management Portal.",
    "Implemented authentication and OTP verification flows across production applications.",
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
      institution: "Maharaja Agrasen Himalayan Garhwal University",
      duration: "2021 - 2024",
    },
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
  languages: [
    { language: "Hindi", proficiency: "Native" },
    { language: "English", proficiency: "Professional Working Proficiency" },
  ],
  // ADDED: interests array
  interests: [
    "Web Development",
    "Learning New Technologies",
    "UI/UX Design",
    "gym & Fitness",
    "yoga & meditation",
  ],
};

// PDF Styles
const pdfStyles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "#ffffff",
    padding: 30,
    paddingTop: 50,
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
              LinkedIn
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
              <Text style={pdfStyles.company}>{exp.company}</Text>
              <Text style={pdfStyles.durationText}>{exp.duration}</Text>
            </View>
            <Text style={pdfStyles.role}>{exp.role}</Text>
            {exp.work.map((item, idx) => (
              <Text key={idx} style={pdfStyles.workBullet}>
                • {item}
              </Text>
            ))}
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

// Browser View Styles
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
  achievementItem: {
    fontSize: "12px",
    lineHeight: "1.2",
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
  languageItem: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: "4px",
  },
  language: { letterSpacing: "2px", fontSize: "9px", fontWeight: "bold" },
  proficiency: { letterSpacing: "2px", fontSize: "8px", color: "#374151" },
  interestsContainer: {
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: "4px",
  },
  interestChip: {
    fontSize: "9px",
    fontWeight: "bold",
    padding: "2px 4px",
    border: "1px solid #ccc",
    borderRadius: "2px",
    letterSpacing: "1px",
  },
  link: {
    color: "#2563eb",
    textDecoration: "none",
    fontSize: "8px",
    marginTop: "1px",
    letterSpacing: "1px",
  },
};

const Resume = () => {
  const navigate = useNavigate();

  const handleDownloadPDF = async () => {
    try {
      const dataUrl = await toDataURL(cvData.personalInfo.profileImage);
      const blob = await pdf(<CVPDFDocument imageData={dataUrl} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      // link.download = `${cvData.personalInfo.name.replace(/\s+/g, "_")}_CV.pdf`;
      link.download = "Jatin-Sharma-Frontend-Developer-CV.pdf";
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error generating PDF:", error);
      const blob = await pdf(<CVPDFDocument />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      // link.download = `${cvData.personalInfo.name.replace(/\s+/g, "_")}_CV.pdf`;
      link.download = "Jatin-Sharma-Frontend-Developer-CV.pdf";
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
        }}
      >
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
        {/* Header Section */}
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
                LinkedIn
              </a>
            </Box>
            <div style={browserStyles.address}>
              {cvData.personalInfo.address}
            </div>
          </Box>
        </Box>

        {/* Professional Summary */}
        <Box style={browserStyles.section}>
          <div style={browserStyles.sectionTitle}>Professional Summary</div>
          <div style={browserStyles.summary}>{cvData.personalInfo.summary}</div>
        </Box>

        {/* Professional Experience */}
        <Box style={browserStyles.section}>
          <div style={browserStyles.sectionTitle}>Professional Experience</div>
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
              <div style={browserStyles.keyProjectsTitle}>Key Projects:</div>
              {exp.keyProjects.map((project, idx) => (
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

        {/* Education */}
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

        {/* Technical Skills */}
        <Box style={browserStyles.section}>
          <div style={browserStyles.sectionTitle}>Technical Skills</div>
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
              {project.highlights.slice(0, 8).map((highlight, idx) => (
                <div key={idx} style={browserStyles.projectHighlight}>
                  • {highlight}
                </div>
              ))}
            </Box>
          ))}
        </Box>

        {/* Achievements */}
        <Box style={browserStyles.section}>
          <div style={browserStyles.sectionTitle}>Achievements</div>
          {cvData.achievements.map((achievement, idx) => (
            <div key={idx} style={browserStyles.achievementItem}>
              • {achievement}
            </div>
          ))}
        </Box>

        {/* Certifications */}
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
                    View Certificate
                  </a>
                )}
              </Box>
            ))}
          </Box>
        )}

        {/* Languages */}
        <Box style={browserStyles.section}>
          <div style={browserStyles.sectionTitle}>Languages</div>
          {cvData.languages.map((lang, index) => (
            <Box key={index} style={browserStyles.languageItem}>
              <span style={browserStyles.language}>{lang.language}</span>
              <span style={browserStyles.proficiency}>
                ({lang.proficiency})
              </span>
            </Box>
          ))}
        </Box>

        {/* Interests */}
        <Box style={browserStyles.section}>
          <div style={browserStyles.sectionTitle}>Interests</div>
          <Box style={browserStyles.interestsContainer}>
            {cvData.interests.map((interest, index) => (
              <span key={index} style={browserStyles.interestChip}>
                {interest}
              </span>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Resume;
