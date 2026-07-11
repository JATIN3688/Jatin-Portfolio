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
import CountUp from "react-countup";
import SectionTitle from "../SectionTitle/SectionTitle";
import { achievements, keyAchievements } from "../../data/achievements";
import {
  PiCheckCircleFill,
  PiTargetFill,
  PiCubeFocusFill,
  PiBracketsCurlyFill,
  PiChartLineUpFill,
  PiDevicesFill,
  PiBugBeetleFill,
  PiStarFill,
  PiRocketLaunchFill,
  PiLightningFill,
} from "react-icons/pi";

// Colorful icon mapping with colors
const achievementIcons = {
  1: { icon: <PiChartLineUpFill />, color: "#2563eb" }, // Years Experience - Blue
  2: { icon: <PiTargetFill />, color: "#0d9488" }, // Production Projects - Teal
  3: { icon: <PiBracketsCurlyFill />, color: "#8b5cf6" }, // REST APIs - Purple
  4: { icon: <PiCubeFocusFill />, color: "#f97316" }, // Reusable Components - Orange
  5: { icon: <PiBugBeetleFill />, color: "#ef4444" }, // Bug Reduction - Red
  6: { icon: <PiDevicesFill />, color: "#10b981" }, // Responsive - Green
};

// Category icons with colors
const categoryIcons = [
  { icon: <PiCubeFocusFill />, color: "#2563eb" }, // Component Architecture - Blue
  { icon: <PiRocketLaunchFill />, color: "#0d9488" }, // Enterprise Solutions - Teal
  { icon: <PiLightningFill />, color: "#f59e0b" }, // Performance - Amber
  { icon: <PiStarFill />, color: "#8b5cf6" }, // Collaboration - Purple
];

const AchievementCard = ({ achievement, index }) => {
  const theme = useTheme();
  const iconData = achievementIcons[achievement.id] || {
    icon: <PiCheckCircleFill />,
    color: "#2563eb",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      style={{ height: "100%" }}
    >
      <Card
        sx={{
          height: "100%",
          textAlign: "center",
          background: theme.palette.background.paper,
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 2,
          boxShadow: "none",
          transition: "all 0.25s ease",
          "&:hover": {
            borderColor: iconData.color,
            transform: "translateY(-4px)",
            boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
          },
        }}
      >
        <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
          {/* Icon in colored box */}
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 2,
              bgcolor: `${iconData.color}15`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: iconData.color,
              fontSize: "1.5rem",
              mx: "auto",
              mb: 1.5,
            }}
          >
            {iconData.icon}
          </Box>

          {/* Value with CountUp */}
          <Typography
            sx={{
              fontWeight: 800,
              fontSize: { xs: "1.8rem", md: "2rem" },
              color: iconData.color,
              lineHeight: 1.1,
              mb: 0.5,
            }}
          >
            <CountUp
              end={parseFloat(achievement.value)}
              duration={2}
              delay={index * 0.1}
            />
            {achievement.value.includes("+") ? "+" : ""}
            {achievement.value.includes("%") ? "%" : ""}
          </Typography>

          {/* Title */}
          <Typography
            variant="subtitle2"
            fontWeight={700}
            sx={{ mb: 0.5, fontSize: "0.85rem" }}
          >
            {achievement.title}
          </Typography>

          {/* Description */}
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ fontSize: "0.72rem", lineHeight: 1.4 }}
          >
            {achievement.description}
          </Typography>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const Achievements = () => {
  const theme = useTheme();

  return (
    <Box
      id="achievements"
      sx={{
        py: { xs: 8, md: 12 },
        background: theme.palette.background.default,
        borderTop: "1px solid",
        borderColor: "divider",
      }}
    >
      <Container maxWidth="lg">
        <SectionTitle
          title="Achievements & Impact"
          subtitle="Key metrics and accomplishments from my journey"
        />

        {/* Stats Cards */}
        <Grid container spacing={2} sx={{ mb: 5 }}>
          {achievements.map((achievement, index) => (
            <Grid item xs={6} sm={4} md={2} key={achievement.id}>
              <AchievementCard achievement={achievement} index={index} />
            </Grid>
          ))}
        </Grid>

        {/* Key Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Grid container spacing={2}>
            {keyAchievements.map((category, index) => {
              const catIcon = categoryIcons[index] || {
                icon: <PiCheckCircleFill />,
                color: "#2563eb",
              };
              return (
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
                        borderColor: catIcon.color,
                        boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                      },
                    }}
                  >
                    <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
                      {/* Category Title with colorful icon */}
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          mb: 2,
                          pb: 1.5,
                          borderBottom: "1px solid",
                          borderColor: "divider",
                        }}
                      >
                        <Box
                          sx={{
                            width: 32,
                            height: 32,
                            borderRadius: 1.5,
                            bgcolor: `${catIcon.color}15`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: catIcon.color,
                            fontSize: "1rem",
                          }}
                        >
                          {catIcon.icon}
                        </Box>
                        <Typography
                          variant="subtitle2"
                          fontWeight={700}
                          sx={{ fontSize: "0.9rem" }}
                        >
                          {category.title}
                        </Typography>
                      </Box>

                      {/* Items */}
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 1.5,
                        }}
                      >
                        {category.items.map((item, idx) => (
                          <Box
                            key={idx}
                            sx={{
                              display: "flex",
                              alignItems: "flex-start",
                              gap: 1.5,
                            }}
                          >
                            <Box
                              sx={{
                                width: 6,
                                height: 6,
                                borderRadius: "50%",
                                bgcolor: catIcon.color,
                                mt: 0.7,
                                flexShrink: 0,
                              }}
                            />
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              sx={{ fontSize: "0.82rem", lineHeight: 1.7 }}
                            >
                              {item}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </motion.div>

        {/* Bottom Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card
            sx={{
              mt: 3,
              background:
                theme.palette.mode === "light"
                  ? "rgba(37, 99, 235, 0.03)"
                  : "rgba(37, 99, 235, 0.06)",
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 2,
              boxShadow: "none",
            }}
          >
            <CardContent sx={{ p: 3, textAlign: "center" }}>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ fontSize: "0.85rem", lineHeight: 1.7 }}
              >
                <Box component="span" sx={{ mr: 1 }}>
                  🎯
                </Box>
                <strong>Impact Summary:</strong> Delivered 2 production-grade
                React applications, built 40+ reusable components, integrated
                40+ REST APIs, achieved 25% bug reduction through clean
                architecture, and maintained 100% responsive design across all
                projects.
              </Typography>
            </CardContent>
          </Card>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Achievements;
