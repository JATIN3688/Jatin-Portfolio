import React from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  useTheme,
  Button,
  Chip,
  LinearProgress,
} from "@mui/material";
import { CalendarToday, OpenInNew } from "@mui/icons-material";
import { motion } from "framer-motion";
import {
  PiStudentBold,
  PiCertificateBold,
  PiTranslateBold,
} from "react-icons/pi";
import SectionTitle from "../SectionTitle/SectionTitle";
import { education } from "../../data/education";
import { certificates } from "../../data/certificates";
import { languages } from "../../data/languages";

const Education = () => {
  const theme = useTheme();

  return (
    <Box
      id="education"
      sx={{
        py: { xs: 8, md: 12 },
        background: theme.palette.background.default,
        borderTop: "1px solid",
        borderColor: "divider",
      }}
    >
      <Container maxWidth="md">
        <SectionTitle
          title="Education & Certifications"
          subtitle="Academic background and professional credentials"
        />

        {/* Education Section */}
        <Typography
          variant="h6"
          fontWeight={700}
          sx={{ mb: 3, display: "flex", alignItems: "center", gap: 1 }}
        >
          <PiStudentBold
            style={{ color: theme.palette.primary.main, fontSize: 20 }}
          />
          Education
        </Typography>

        <Grid container spacing={2} sx={{ mb: 5 }}>
          {education.map((edu, index) => (
            <Grid item xs={12} key={edu.id}>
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
                      borderColor: "primary.main",
                      boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                    },
                  }}
                >
                  <CardContent
                    sx={{
                      p: { xs: 2.5, md: 3 },
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      flexWrap: "wrap",
                      gap: 2,
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <Box
                        sx={{
                          width: 44,
                          height: 44,
                          borderRadius: 2,
                          bgcolor: "rgba(37, 99, 235, 0.08)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <PiStudentBold
                          style={{
                            color: theme.palette.primary.main,
                            fontSize: 22,
                          }}
                        />
                      </Box>
                      <Box>
                        <Typography
                          variant="subtitle1"
                          fontWeight={700}
                          sx={{ fontSize: "0.95rem" }}
                        >
                          {edu.degree}
                        </Typography>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            flexWrap: "wrap",
                          }}
                        >
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ fontSize: "0.8rem" }}
                          >
                            {edu.institution}
                          </Typography>
                          {edu.type && (
                            <Chip
                              label={edu.type}
                              size="small"
                              sx={{
                                height: 20,
                                fontSize: "0.65rem",
                                fontWeight: 600,
                                bgcolor: "rgba(37, 99, 235, 0.08)",
                                color: "primary.main",
                              }}
                            />
                          )}
                        </Box>
                      </Box>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        flexShrink: 0,
                      }}
                    >
                      <CalendarToday
                        sx={{ fontSize: 14, color: "text.secondary" }}
                      />
                      <Typography
                        variant="body2"
                        color="primary.main"
                        fontWeight={600}
                        sx={{ fontSize: "0.8rem" }}
                      >
                        {edu.duration}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Certifications + Languages Row */}
        <Grid container spacing={3}>
          {/* Certifications - Left Side */}
          <Grid item xs={12} md={7}>
            {certificates && certificates.length > 0 && (
              <>
                <Typography
                  variant="h6"
                  fontWeight={700}
                  sx={{ mb: 3, display: "flex", alignItems: "center", gap: 1 }}
                >
                  <PiCertificateBold
                    style={{ color: theme.palette.primary.main, fontSize: 20 }}
                  />
                  Certifications
                </Typography>

                <Grid container spacing={2}>
                  {certificates.map((cert, index) => (
                    <Grid item xs={12} key={cert.id}>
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
                              borderColor: "primary.main",
                              boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                            },
                          }}
                        >
                          <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "flex-start",
                                gap: 2,
                              }}
                            >
                              <PiCertificateBold
                                style={{
                                  color: theme.palette.primary.main,
                                  fontSize: 24,
                                  marginTop: 4,
                                }}
                              />
                              <Box sx={{ flex: 1 }}>
                                <Typography
                                  variant="subtitle1"
                                  fontWeight={700}
                                  sx={{ fontSize: "0.9rem", mb: 0.5 }}
                                >
                                  {cert.name}
                                </Typography>
                                <Typography
                                  variant="body2"
                                  color="text.secondary"
                                  sx={{ fontSize: "0.8rem", mb: 0.5 }}
                                >
                                  {cert.issuer}
                                </Typography>
                                <Box
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    flexWrap: "wrap",
                                    gap: 1,
                                  }}
                                >
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                    sx={{ fontSize: "0.72rem" }}
                                  >
                                    {cert.year}
                                    {cert.credential
                                      ? ` • ${cert.credential}`
                                      : ""}
                                  </Typography>
                                  <Button
                                    size="small"
                                    endIcon={<OpenInNew />}
                                    href={cert.link}
                                    target="_blank"
                                    rel="noopener"
                                    sx={{
                                      fontSize: "0.75rem",
                                      fontWeight: 600,
                                      textTransform: "none",
                                      color: "primary.main",
                                      "&:hover": {
                                        bgcolor: "rgba(37, 99, 235, 0.06)",
                                      },
                                    }}
                                  >
                                    View
                                  </Button>
                                </Box>
                              </Box>
                            </Box>
                          </CardContent>
                        </Card>
                      </motion.div>
                    </Grid>
                  ))}
                </Grid>
              </>
            )}
          </Grid>

          {/* Languages - Right Side */}
          <Grid item xs={12} md={5}>
            <Typography
              variant="h6"
              fontWeight={700}
              sx={{ mb: 3, display: "flex", alignItems: "center", gap: 1 }}
            >
              <PiTranslateBold
                style={{ color: theme.palette.primary.main, fontSize: 20 }}
              />
              Languages
            </Typography>

            <Grid container spacing={2}>
              {languages.map((lang, index) => (
                <Grid item xs={12} key={index}>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.15 }}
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
                          borderColor: "primary.main",
                          boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                        },
                      }}
                    >
                      <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            mb: 2,
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1.5,
                            }}
                          >
                            <Box
                              sx={{
                                width: 40,
                                height: 40,
                                borderRadius: 2,
                                bgcolor: "rgba(37, 99, 235, 0.08)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <PiTranslateBold
                                style={{
                                  color: theme.palette.primary.main,
                                  fontSize: 20,
                                }}
                              />
                            </Box>
                            <Box>
                              <Typography
                                variant="subtitle2"
                                fontWeight={700}
                                sx={{ fontSize: "0.9rem" }}
                              >
                                {lang.language}
                              </Typography>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                {lang.proficiency}
                              </Typography>
                            </Box>
                          </Box>
                          <Typography
                            variant="body2"
                            fontWeight={700}
                            color="primary.main"
                            sx={{ fontSize: "0.85rem" }}
                          >
                            {lang.level}%
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={lang.level}
                          sx={{
                            height: 6,
                            borderRadius: 3,
                            bgcolor: "rgba(37, 99, 235, 0.08)",
                            "& .MuiLinearProgress-bar": {
                              borderRadius: 3,
                              bgcolor: "primary.main",
                            },
                          }}
                        />
                      </CardContent>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Education;
