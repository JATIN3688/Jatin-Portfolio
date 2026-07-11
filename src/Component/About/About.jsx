import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Chip,
  useTheme,
  Card,
  CardContent,
} from "@mui/material";
import { motion } from "framer-motion";
import SectionTitle from "../SectionTitle/SectionTitle";
import { personalInfo } from "../../data/personal";
import {
  PiBriefcaseFill,
  PiMapPinFill,
  PiEnvelopeFill,
  PiCodeFill,
  PiDevicesFill,
  PiPlugsFill,
  PiGaugeFill,
  PiCheckCircleFill,
  PiBuildingsFill,
} from "react-icons/pi";

const About = () => {
  const theme = useTheme();

  const quickFacts = [
    {
      icon: <PiBriefcaseFill />,
      label: "Current Role",
      value: "Frontend Developer",
      color: "#2563eb",
    },
    {
      icon: <PiBuildingsFill />,
      label: "Current Company",
      value: "SainiCollection",
      color: "#0d9488",
    },
    {
      icon: <PiMapPinFill />,
      label: "Location",
      value: "Gurugram, Haryana",
      color: "#f97316",
    },
    {
      icon: <PiEnvelopeFill />,
      label: "Email",
      value: "jatin200336@gmail.com",
      color: "#ef4444",
    },
  ];

  const expertise = [
    {
      icon: <PiCodeFill />,
      title: "React.js Development",
      description: "Building scalable SPAs with modern React patterns",
      color: "#61DAFB",
    },
    {
      icon: <PiDevicesFill />,
      title: "Responsive UI/UX",
      description: "Pixel-perfect interfaces across all devices",
      color: "#10b981",
    },
    {
      icon: <PiPlugsFill />,
      title: "API Integration",
      description: "RESTful APIs with efficient state management",
      color: "#8b5cf6",
    },
    {
      icon: <PiGaugeFill />,
      title: "Performance Optimization",
      description: "Fast loading, smooth user experiences",
      color: "#f59e0b",
    },
  ];

  const atsKeywords = [
    "React.js",
    "JavaScript ES6+",
    "Material UI",
    "REST APIs",
    "Axios",
    "Redux Toolkit",
    "Context API",
    "Git",
    "GitHub",
    "HTML5",
    "CSS3",
    "Responsive Design",
    "Figma",
    "Postman",
    "VS Code",
  ];

  const coreCompetencies = [
    "Building reusable component libraries",
    "State management with Redux Toolkit & Context API",
    "Authentication flows & Role-Based Access Control",
    "Enterprise dashboard development",
    "Cross-browser compatibility",
    "Performance optimization & debugging",
    "Agile development & team collaboration",
    "Code reviews & best practices",
  ];

  return (
    <Box
      id="about"
      sx={{
        py: { xs: 8, md: 12 },
        background: theme.palette.background.default,
        borderTop: "1px solid",
        borderColor: "divider",
      }}
    >
      <Container maxWidth="lg">
        <SectionTitle
          title="About Me"
          subtitle="Frontend Developer crafting scalable web solutions"
        />

        <Grid container spacing={4}>
          {/* Left Column */}
          <Grid item xs={12} md={7}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Professional Summary */}
              <Card
                sx={{
                  mb: 3,
                  background: theme.palette.background.paper,
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 2,
                  boxShadow: "none",
                }}
              >
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  <Typography
                    variant="h5"
                    fontWeight={700}
                    gutterBottom
                    sx={{ color: "primary.main" }}
                  >
                    Professional Summary
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{ lineHeight: 1.9, color: "text.secondary", mb: 2 }}
                  >
                    {personalInfo.summary}
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{ lineHeight: 1.9, color: "text.secondary" }}
                  >
                    Currently contributing to live commercial products at{" "}
                    <strong>SainiCollection</strong>, collaborating with backend
                    developers and continuously improving application
                    performance and user experience. Actively working on an{" "}
                    <strong>HR Management Portal</strong> and the official{" "}
                    <strong>SainiCollection website</strong>.
                  </Typography>
                </CardContent>
              </Card>

              {/* Quick Facts */}
              <Grid container spacing={2}>
                {quickFacts.map((fact, index) => (
                  <Grid item xs={12} sm={12} key={index}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <Card
                        sx={{
                          background: theme.palette.background.paper,
                          border: "1px solid",
                          borderColor: "divider",
                          borderRadius: 2,
                          boxShadow: "none",
                          transition: "all 0.2s ease",
                          "&:hover": {
                            borderColor: fact.color,
                          },
                        }}
                      >
                        <CardContent
                          sx={{
                            p: 2,
                            display: "flex",
                            alignItems: "center",
                            gap: 2,
                          }}
                        >
                          <Box
                            sx={{
                              width: 40,
                              height: 40,
                              borderRadius: 2,
                              bgcolor: `${fact.color}15`,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: fact.color,
                              fontSize: "1.1rem",
                              flexShrink: 0,
                            }}
                          >
                            {fact.icon}
                          </Box>
                          <Box>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{ fontSize: "0.7rem", letterSpacing: 0.5 }}
                            >
                              {fact.label}
                            </Typography>
                            <Typography
                              variant="body2"
                              fontWeight={600}
                              sx={{ fontSize: "0.85rem" }}
                            >
                              {fact.value}
                            </Typography>
                          </Box>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            </motion.div>
          </Grid>

          {/* Right Column */}
          <Grid item xs={12} md={5}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* Expertise Cards */}
              <Typography
                variant="h6"
                fontWeight={700}
                gutterBottom
                sx={{ mb: 2 }}
              >
                Areas of Expertise
              </Typography>
              <Grid container spacing={2} sx={{ mb: 3 }}>
                {expertise.map((item, index) => (
                  <Grid item xs={12} sm={6} key={index}>
                    <Card
                      sx={{
                        height: "100%",
                        background: theme.palette.background.paper,
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 2,
                        boxShadow: "none",
                        transition: "all 0.2s ease",
                        "&:hover": {
                          borderColor: item.color,
                        },
                      }}
                    >
                      <CardContent sx={{ p: 2.5, textAlign: "center" }}>
                        <Box
                          sx={{
                            width: 44,
                            height: 44,
                            borderRadius: 2,
                            bgcolor: `${item.color}15`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: item.color,
                            fontSize: "1.4rem",
                            mx: "auto",
                            mb: 1.5,
                          }}
                        >
                          {item.icon}
                        </Box>
                        <Typography
                          variant="subtitle2"
                          fontWeight={700}
                          gutterBottom
                          sx={{ fontSize: "0.85rem" }}
                        >
                          {item.title}
                        </Typography>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ fontSize: "0.72rem", lineHeight: 1.5 }}
                        >
                          {item.description}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>

              {/* Core Competencies */}
              <Card
                sx={{
                  background: theme.palette.background.paper,
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 2,
                  boxShadow: "none",
                }}
              >
                <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
                  <Typography
                    variant="subtitle2"
                    fontWeight={700}
                    gutterBottom
                    sx={{ mb: 5 }}
                  >
                    Core Competencies
                  </Typography>
                  <Box
                    sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}
                  >
                    {coreCompetencies.map((competency, index) => (
                      <Box
                        key={index}
                        sx={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 1.5,
                        }}
                      >
                        <PiCheckCircleFill
                          style={{
                            fontSize: 16,
                            color: "#2563eb",
                            marginTop: 3,
                            flexShrink: 0,
                          }}
                        />
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ fontSize: "0.82rem", lineHeight: 1.6 }}
                        >
                          {competency}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default About;
