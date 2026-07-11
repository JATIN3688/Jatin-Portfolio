import React from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion";
import SectionTitle from "../SectionTitle/SectionTitle";
import { skills } from "../../data/skills";

const SkillCard = ({ data, index }) => {
  const theme = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      style={{ height: "100%" }}
    >
      <Card
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: theme.palette.background.paper,
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 2,
          boxShadow: "none",
          transition: "all 0.2s ease",
          "&:hover": {
            borderColor: "primary.main",
            boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
          },
        }}
      >
        <CardContent sx={{ p: 3, flexGrow: 1 }}>
          {/* Category Title */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              mb: 2.5,
              pb: 2,
              borderBottom: "1px solid",
              borderColor: "divider",
            }}
          >
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 1.5,
                bgcolor: "rgba(37, 99, 235, 0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.2rem",
              }}
            >
              {data.icon}
            </Box>
            <Box>
              <Typography
                variant="subtitle1"
                fontWeight={700}
                sx={{ fontSize: "0.95rem", lineHeight: 1.2 }}
              >
                {data.title}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {data.skills.length} technologies
              </Typography>
            </Box>
          </Box>

          {/* Skills List */}
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
            {data.skills.map((skill) => (
              <Box
                key={skill.name}
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.6,
                  fontSize: "0.75rem",
                  fontWeight: 500,
                  color: "text.secondary",
                  bgcolor:
                    theme.palette.mode === "light" ? "#f8fafc" : "#0f172a",
                  px: 1.2,
                  py: 0.5,
                  borderRadius: 1.5,
                  border: "1px solid",
                  borderColor: "divider",
                  transition: "all 0.2s ease",
                  cursor: "default",
                  whiteSpace: "nowrap",
                  "&:hover": {
                    color: "primary.main",
                    borderColor: "primary.main",
                    bgcolor:
                      theme.palette.mode === "light" ? "#eff6ff" : "#1e293b",
                    transform: "translateY(-1px)",
                    boxShadow: "0 2px 8px rgba(37, 99, 235, 0.1)",
                  },
                }}
              >
                <Box
                  sx={{
                    fontSize: "0.9rem",
                    display: "flex",
                    alignItems: "center",
                    flexShrink: 0,
                  }}
                >
                  {skill.icon}
                </Box>
                <Typography sx={{ fontSize: "0.75rem", fontWeight: 500 }}>
                  {skill.name}
                </Typography>
              </Box>
            ))}
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const Skills = () => {
  const theme = useTheme();

  return (
    <Box
      id="skills"
      sx={{
        py: { xs: 8, md: 12 },
        background: theme.palette.background.default,
        borderTop: "1px solid",
        borderColor: "divider",
      }}
    >
      <Container maxWidth="lg">
        <SectionTitle
          title="Technical Skills"
          subtitle="Technologies and tools I work with on a daily basis"
        />

        <Grid container spacing={2.5} alignItems="stretch">
          {Object.entries(skills).map(([key, data], index) => (
            <Grid item xs={12} sm={6} md={4} key={key}>
              <SkillCard data={data} index={index} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Skills;
