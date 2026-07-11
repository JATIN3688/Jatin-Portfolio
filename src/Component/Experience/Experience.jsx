import React from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Chip,
  Button,
  Grid,
  useTheme,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
} from "@mui/material";
import { OpenInNew, ArrowForward } from "@mui/icons-material";
import { motion } from "framer-motion";
import {
  PiBuildingOfficeFill,
  PiMapPinFill,
  PiCalendarCheckFill,
  PiStarFill,
  PiRocketLaunchFill,
  PiCheckCircleFill,
  PiArrowSquareOutFill,
} from "react-icons/pi";
import SectionTitle from "../SectionTitle/SectionTitle";
import { experience } from "../../data/experience";

const Experience = () => {
  const theme = useTheme();

  return (
    <Box
      id="experience"
      sx={{
        py: { xs: 8, md: 12 },
        background:
          theme.palette.mode === "light"
            ? "linear-gradient(180deg, #f8fafc 0%, #f0f4ff 50%, #f8fafc 100%)"
            : "background.default",
        borderTop: "1px solid",
        borderColor: "divider",
      }}
    >
      <Container maxWidth="md">
        <SectionTitle
          title="Professional Experience"
          subtitle="Where I've worked and what I've built"
        />

        {experience.map((exp, index) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <Card
              sx={{
                mb: 4,
                background: theme.palette.background.paper,
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 2,
                boxShadow: "none",
                position: "relative",
                transition: "all 0.2s ease",
                "&:hover": {
                  borderColor: "primary.main",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                },
              }}
            >
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                {/* Header - Company & Duration */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                    gap: 2,
                    mb: 3,
                  }}
                >
                  {/* Company Info */}
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        bgcolor: "rgba(37, 99, 235, 0.08)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <PiBuildingOfficeFill
                        style={{
                          color: theme.palette.primary.main,
                          fontSize: 24,
                        }}
                      />
                    </Box>
                    <Box>
                      <Typography
                        variant="h6"
                        fontWeight={700}
                        sx={{ fontSize: "1.1rem" }}
                      >
                        {exp.company}
                      </Typography>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          mt: 0.3,
                        }}
                      >
                        <PiMapPinFill
                          style={{
                            fontSize: 13,
                            color: theme.palette.text.secondary,
                          }}
                        />
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ fontSize: "0.8rem" }}
                        >
                          Gurugram, Haryana
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                  {/* Duration */}
                  <Box>
                    <Chip
                      icon={<PiCalendarCheckFill style={{ fontSize: 14 }} />}
                      label={exp.duration}
                      size="small"
                      sx={{
                        fontWeight: 500,
                        fontSize: "0.78rem",
                        bgcolor: "rgba(37, 99, 235, 0.06)",
                        color: "primary.main",
                        borderRadius: 1.5,
                      }}
                    />
                  </Box>
                </Box>

                <Divider sx={{ mb: 3 }} />

                {/* Role & Description */}
                <Box sx={{ mb: 3 }}>
                  <Typography
                    variant="subtitle1"
                    color="primary.main"
                    fontWeight={700}
                    gutterBottom
                    sx={{ fontSize: "1rem" }}
                  >
                    {exp.role}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ lineHeight: 1.8, fontSize: "0.9rem" }}
                  >
                    {exp.description ||
                      `Working as a Frontend Developer at ${exp.company}, responsible for building and maintaining 
                      production-ready React applications. Focused on creating scalable, responsive, and high-performance 
                      web solutions with modern JavaScript frameworks and libraries.`}
                  </Typography>
                </Box>

                {/* Key Achievements / Highlights */}
                <Box sx={{ mb: 3 }}>
                  <Typography
                    variant="subtitle2"
                    fontWeight={700}
                    sx={{
                      mb: 1.5,
                      display: "flex",
                      alignItems: "center",
                      gap: 0.8,
                      color: "primary.main",
                    }}
                  >
                    <PiStarFill style={{ fontSize: 16 }} />
                    Key Achievements & Highlights
                  </Typography>
                  <List dense disablePadding>
                    {exp.responsibilities.slice(0, 8).map((item, idx) => (
                      <ListItem
                        key={idx}
                        sx={{ alignItems: "flex-start", py: 0.4, px: 0 }}
                      >
                        <ListItemIcon sx={{ minWidth: 24, mt: 0.8 }}>
                          <PiCheckCircleFill
                            style={{
                              fontSize: 15,
                              color: theme.palette.primary.main,
                            }}
                          />
                        </ListItemIcon>
                        <ListItemText
                          primary={item}
                          primaryTypographyProps={{
                            variant: "body2",
                            sx: { lineHeight: 1.7, fontSize: "0.85rem" },
                          }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </Box>

                {/* Key Projects */}
                <Box sx={{ mb: 2 }}>
                  <Typography
                    variant="subtitle2"
                    fontWeight={700}
                    sx={{
                      mb: 1.5,
                      display: "flex",
                      alignItems: "center",
                      gap: 0.8,
                      color: "primary.main",
                    }}
                  >
                    <PiRocketLaunchFill style={{ fontSize: 16 }} />
                    Key Projects Delivered
                  </Typography>
                  <Grid container spacing={2}>
                    {exp.keyProjects.map((project, idx) => (
                      <Grid item xs={12} sm={6} key={idx}>
                        <Card
                          variant="outlined"
                          sx={{
                            p: 2,
                            borderRadius: 2,
                            background: "rgba(37, 99, 235, 0.02)",
                            border: "1px solid",
                            borderColor: "divider",
                            boxShadow: "none",
                            transition: "all 0.2s ease",
                            "&:hover": {
                              borderColor: "primary.main",
                            },
                          }}
                        >
                          <Typography
                            variant="subtitle2"
                            fontWeight={700}
                            gutterBottom
                            sx={{ fontSize: "0.85rem" }}
                          >
                            {project.name}
                          </Typography>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{
                              fontSize: "0.75rem",
                              mb: 1.5,
                              lineHeight: 1.5,
                            }}
                          >
                            {project.name === "HR Management Portal"
                              ? "Comprehensive HR system with role-based dashboards, attendance, payroll & leave management."
                              : "Modern responsive single-page website with contact form API integration."}
                          </Typography>
                          {project.link && (
                            <Button
                              size="small"
                              endIcon={
                                <PiArrowSquareOutFill
                                  style={{ fontSize: 13 }}
                                />
                              }
                              href={project.link}
                              target="_blank"
                              rel="noopener"
                              sx={{
                                color: "primary.main",
                                fontWeight: 600,
                                fontSize: "0.78rem",
                                textTransform: "none",
                                p: 0,
                                "&:hover": { bgcolor: "transparent" },
                              }}
                            >
                              View Live
                            </Button>
                          )}
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                </Box>

                {/* Company Website Link */}
                <Box
                  sx={{
                    mt: 2,
                    pt: 2,
                    borderTop: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <Button
                    variant="text"
                    size="small"
                    endIcon={<PiArrowSquareOutFill style={{ fontSize: 13 }} />}
                    href={exp.companyLink}
                    target="_blank"
                    rel="noopener"
                    sx={{
                      color: "text.secondary",
                      fontWeight: 500,
                      fontSize: "0.82rem",
                      textTransform: "none",
                      "&:hover": {
                        color: "primary.main",
                        bgcolor: "transparent",
                      },
                    }}
                  >
                    Visit {exp.company}
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </Container>
    </Box>
  );
};

export default Experience;
