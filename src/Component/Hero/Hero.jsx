import React, { useState } from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Avatar,
  IconButton,
  useTheme,
  useMediaQuery,
  Tooltip,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import {
  Download,
  ArrowForward,
  GitHub,
  LinkedIn,
  Email,
  Description,
  Menu as MenuIcon,
  Close as CloseIcon,
  Brightness4,
  Brightness7,
} from "@mui/icons-material";
import { motion } from "framer-motion";
import { personalInfo } from "../../data/personal";
import {
  PiChartLineUpFill,
  PiBracketsCurlyFill,
  PiCubeFocusFill,
  PiRocketLaunchFill,
} from "react-icons/pi";

// Animated text component
const AnimatedText = ({ text, color = "#2563eb" }) => (
  <Box component="span" sx={{ position: "relative", display: "inline-block" }}>
    <Typography
      component="span"
      sx={{
        fontWeight: 700,
        position: "relative",
        display: "inline-block",
        "&::after": {
          content: '""',
          position: "absolute",
          bottom: -2,
          left: 0,
          width: "100%",
          height: 2,
          bgcolor: color,
          borderRadius: 1,
          transform: "scaleX(0)",
          transformOrigin: "left",
          animation: "underlineIn 0.5s ease forwards",
          "@keyframes underlineIn": {
            to: { transform: "scaleX(1)" },
          },
        },
      }}
    >
      {text}
    </Typography>
  </Box>
);

const techStack = [
  { name: "React.js", color: "#61DAFB" },
  { name: "JavaScript", color: "#F7DF1E" },
  { name: "Tailwind CSS", color: "#06B6D4" },
  { name: "Material UI", color: "#007FFF" },
  { name: "HTML5", color: "#E34F26" },
  { name: "CSS3", color: "#1572B6" },
  { name: "REST APIs", color: "#10B981" },
  { name: "Axios", color: "#5A29E4" },
  // Backend — Learning / Basic
  { name: "Node.js", color: "#68A063" },
  { name: "Express.js", color: "#9CA3AF" },
  { name: "MongoDB", color: "#47A248" },
];

const stats = [
  {
    value: "1.8+",
    label: "Years Experience",
    icon: <PiChartLineUpFill />,
    color: "#2563eb",
  },
  {
    value: "40+",
    label: "REST APIs",
    icon: <PiBracketsCurlyFill />,
    color: "#8b5cf6",
  },
  {
    value: "40+",
    label: "Reusable Components",
    icon: <PiCubeFocusFill />,
    color: "#f97316",
  },
  {
    value: "2",
    label: "Production Projects",
    icon: <PiRocketLaunchFill />,
    color: "#0d9488",
  },
];

const socialLinks = [
  {
    icon: <GitHub />,
    label: "GitHub",
    link: personalInfo.github || "#",
    color: "#333",
  },
  {
    icon: <LinkedIn />,
    label: "LinkedIn",
    link: personalInfo.linkedin,
    color: "#0077B5",
  },
  {
    icon: <Email />,
    label: "Email",
    link: `mailto:${personalInfo.email}`,
    color: "#EA4335",
  },
  { icon: <Description />, label: "Resume", link: "/resume", color: "#2563eb" },
];

const navItems = [
  "Home",
  "About",
  "Experience",
  "Projects",
  "Skills",
  "Achievements",
  "Education",
  "Contact",
];

const Hero = ({ mode, toggleColorMode }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box
      sx={{
        textAlign: "center",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: 2,
          py: 1.5,
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Typography
          sx={{
            fontWeight: 800,
            fontSize: "1.2rem",
            letterSpacing: 2,
            color: "primary.main",
          }}
        >
          JATIN
        </Typography>
        <IconButton onClick={handleDrawerToggle} size="small">
          <CloseIcon />
        </IconButton>
      </Box>

      <List sx={{ flex: 1, pt: 1 }}>
        {navItems.map((item) => (
          <ListItem key={item} disablePadding>
            <ListItemButton
              onClick={() => scrollToSection(item.toLowerCase())}
              sx={{
                py: 1.5,
                px: 3,
                mx: 1,
                borderRadius: 2,
                mb: 0.5,
                "&:hover": { bgcolor: "rgba(37, 99, 235, 0.05)" },
              }}
            >
              <ListItemText
                primary={item}
                primaryTypographyProps={{ fontWeight: 500, fontSize: "1rem" }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Box
        sx={{
          p: 2,
          borderTop: "1px solid",
          borderColor: "divider",
          display: "flex",
          flexDirection: "column",
          gap: 1,
        }}
      >
        <Button
          variant="contained"
          fullWidth
          startIcon={<Download />}
          href="/resume"
          sx={{
            py: 1.2,
            borderRadius: 2,
            bgcolor: "#2563eb",
            fontWeight: 600,
            textTransform: "none",
            "&:hover": { bgcolor: "#1d4ed8" },
          }}
        >
          Download Resume
        </Button>
        <Button
          variant="outlined"
          fullWidth
          startIcon={mode === "dark" ? <Brightness7 /> : <Brightness4 />}
          onClick={toggleColorMode}
          sx={{
            py: 1.2,
            borderRadius: 2,
            borderColor: "divider",
            color: "text.primary",
            fontWeight: 500,
            textTransform: "none",
            "&:hover": {
              borderColor: "primary.main",
              bgcolor: "rgba(37, 99, 235, 0.04)",
            },
          }}
        >
          {mode === "dark" ? "Light Mode" : "Dark Mode"}
        </Button>
      </Box>
    </Box>
  );

  return (
    <Box
      id="home"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        background:
          theme.palette.mode === "light"
            ? "linear-gradient(180deg, #f0f4ff 0%, #f8fafc 30%, #ffffff 100%)"
            : "linear-gradient(180deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)",
        position: "relative",
        overflow: "hidden",
        pt: { xs: 4, md: 12 },
        pb: { xs: 6, md: 8 },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: -100,
            right: -100,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(37,99,235,0.06) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: -50,
            left: -50,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(20,184,166,0.05) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "30%",
            width: 200,
            height: 200,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(139,92,246,0.04) 0%, transparent 70%)",
            filter: "blur(30px)",
          }}
        />
      </Box>

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: "center",
              justifyContent: "space-between",
              mb: 6,
              gap: 4,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 3,
                width: { xs: "100%", md: "auto" },
              }}
            >
              {isMobile && (
                <Box
                  sx={{
                    position: "absolute",
                    top: -20,
                    right: 16,
                    zIndex: 10,
                    display: "flex",
                    gap: 1,
                  }}
                >
                  <IconButton
                    onClick={toggleColorMode}
                    sx={{
                      border: "1px solid",
                      borderColor: "divider",
                      borderRadius: 2,
                      color: "text.primary",
                    }}
                  >
                    {mode === "dark" ? (
                      <Brightness7 fontSize="small" />
                    ) : (
                      <Brightness4 fontSize="small" />
                    )}
                  </IconButton>
                  <IconButton
                    onClick={handleDrawerToggle}
                    sx={{
                      border: "1px solid",
                      borderColor: "divider",
                      borderRadius: 2,
                      color: "text.primary",
                    }}
                  >
                    <MenuIcon />
                  </IconButton>
                </Box>
              )}
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Avatar
                  src={personalInfo.profileImage}
                  sx={{
                    width: { xs: 80, md: 130 },
                    height: { xs: 80, md: 130 },
                    boxShadow:
                      "0 0 0 3px rgba(37, 99, 235, 0.15), 0 8px 32px rgba(0,0,0,0.08)",
                  }}
                />
              </motion.div>
              <Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Typography
                    sx={{
                      fontWeight: 800,
                      fontSize: { xs: "1.5rem", md: "2.2rem" },
                      color: "text.primary",
                      letterSpacing: 2,
                      lineHeight: 1.2,
                    }}
                  >
                    JATIN SHARMA
                  </Typography>
                  {!isMobile && (
                    <IconButton
                      onClick={toggleColorMode}
                      size="small"
                      sx={{
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 2,
                        color: "text.primary",
                        ml: 1,
                        "&:hover": { bgcolor: "rgba(37, 99, 235, 0.05)" },
                      }}
                    >
                      {mode === "dark" ? (
                        <Brightness7 fontSize="small" />
                      ) : (
                        <Brightness4 fontSize="small" />
                      )}
                    </IconButton>
                  )}
                </Box>
                <Box
                  sx={{
                    width: 110,
                    height: 3,
                    bgcolor: "primary.main",
                    borderRadius: 1,
                    mt: 0.5,
                    animation: "widthGrow 0.8s ease forwards",
                    "@keyframes widthGrow": {
                      from: { width: 0 },
                      to: { width: 110 },
                    },
                  }}
                />
                {!isMobile && (
                  <Box
                    sx={{
                      display: "flex",
                      gap: 0.5,
                      mt: 1.5,
                      flexWrap: "wrap",
                    }}
                  >
                    {navItems.map((item) => (
                      <Button
                        disableRipple
                        key={item}
                        onClick={() => scrollToSection(item.toLowerCase())}
                        sx={{
                          color: "text.secondary",
                          fontWeight: 600,
                          fontSize: "0.8rem",
                          textTransform: "none",
                          py: 0.3,
                          px: 1.5,
                          "&:first-of-type": { pl: 0 },
                          borderRadius: 2,
                          minWidth: "auto",
                          "&:hover": {
                            color: "primary.main",
                            backgroundColor: "transparent",
                          },
                        }}
                      >
                        {item}
                      </Button>
                    ))}
                  </Box>
                )}
              </Box>
            </Box>
          </Box>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <Box
            sx={{
              background:
                theme.palette.mode === "light"
                  ? "rgba(255, 255, 255, 0.7)"
                  : "rgba(30, 41, 59, 0.6)",
              backdropFilter: "blur(20px)",
              borderRadius: { xs: 3, md: 4 },
              border: "1px solid",
              borderColor: "divider",
              boxShadow: "0 8px 40px rgba(0,0,0,0.06)",
              p: { xs: 3, md: 4 },
              maxWidth: 1100,
            }}
          >
            <Grid container spacing={4} alignItems="center">
              <Grid item xs={12} md={8}>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <Typography
                    sx={{
                      fontSize: { xs: "1rem", md: "1.2rem" },
                      color: "text.secondary",
                      mb: 1,
                      fontWeight: 500,
                    }}
                  >
                    Hello, I'm
                  </Typography>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <Typography
                    sx={{
                      fontWeight: 800,
                      fontSize: { xs: "2rem", sm: "3rem", md: "3.5rem" },
                      lineHeight: 1.15,
                      color: "text.primary",
                      mb: 1,
                    }}
                  >
                    Frontend Developer
                  </Typography>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <Typography
                    sx={{
                      fontSize: { xs: "0.9rem", md: "1.05rem" },
                      color: "text.secondary",
                      lineHeight: 2,
                      mb: 3,
                    }}
                  >
                    I build scalable, responsive and production-ready web
                    applications using{" "}
                    {techStack.map((tech, index) => (
                      <React.Fragment key={tech.name}>
                        <AnimatedText text={tech.name} color={tech.color} />
                        {index < techStack.length - 2 ? ", " : ""}
                        {index === techStack.length - 2 ? " & " : ""}
                      </React.Fragment>
                    ))}
                    .
                  </Typography>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 1 }}
                >
                  <Box sx={{ display: "flex", gap: 1, mt: 4 }}>
                    {socialLinks.map((social) => (
                      <Tooltip key={social.label} title={social.label} arrow>
                        <IconButton
                          href={social.link}
                          target={
                            social.label !== "Resume" ? "_blank" : undefined
                          }
                          rel="noopener"
                          sx={{
                            border: "1px solid",
                            borderColor: "divider",
                            borderRadius: 2,
                            color: "text.secondary",
                            "&:hover": {
                              color: social.color,
                              borderColor: social.color,
                              bgcolor: `${social.color}10`,
                            },
                            transition: "all 0.2s ease",
                          }}
                        >
                          {social.icon}
                        </IconButton>
                      </Tooltip>
                    ))}
                  </Box>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: { xs: "center", md: "space-between" },
                      gap: { xs: 1, md: 2 },
                      flexWrap: "wrap",
                      mt: 4,
                    }}
                  >
                    <Button
                      href="/resume"
                      disableRipple
                      disableElevation
                      startIcon={<Download />}
                      sx={{
                        p: 0,
                        minWidth: "auto",
                        bgcolor: "transparent",
                        color: "primary.main",
                        fontWeight: 600,
                        fontSize: { xs: "1rem", md: "0.8rem" },
                        textTransform: "none",
                        borderRadius: 0,
                        boxShadow: "none",
                        "&:hover": {
                          bgcolor: "transparent",
                          boxShadow: "none",
                          color: "primary.main",
                        },
                        "&:active": {
                          bgcolor: "transparent",
                          boxShadow: "none",
                        },
                        "&.Mui-focusVisible": { bgcolor: "transparent" },
                      }}
                    >
                      Resume
                    </Button>
                    <Button
                      disableRipple
                      disableElevation
                      endIcon={<ArrowForward />}
                      onClick={() => scrollToSection("projects")}
                      sx={{
                        p: 0,
                        minWidth: "auto",
                        bgcolor: "transparent",
                        color: "primary.main",
                        fontWeight: 600,
                        fontSize: { xs: "1rem", md: "0.8rem" },
                        textTransform: "none",
                        borderRadius: 0,
                        boxShadow: "none",
                        "&:hover": {
                          bgcolor: "transparent",
                          boxShadow: "none",
                          color: "primary.main",
                        },
                        "&:active": {
                          bgcolor: "transparent",
                          boxShadow: "none",
                        },
                        "&.Mui-focusVisible": { bgcolor: "transparent" },
                      }}
                    >
                      Projects
                    </Button>
                    <Button
                      disableRipple
                      disableElevation
                      endIcon={<ArrowForward />}
                      onClick={() => scrollToSection("contact")}
                      sx={{
                        p: 0,
                        minWidth: "auto",
                        bgcolor: "transparent",
                        color: "primary.main",
                        fontWeight: 600,
                        fontSize: { xs: "1rem", md: "0.8rem" },
                        textTransform: "none",
                        borderRadius: 0,
                        boxShadow: "none",
                        "&:hover": {
                          bgcolor: "transparent",
                          boxShadow: "none",
                          color: "primary.main",
                        },
                        "&:active": {
                          bgcolor: "transparent",
                          boxShadow: "none",
                        },
                        "&.Mui-focusVisible": { bgcolor: "transparent" },
                      }}
                    >
                      Hire Me
                    </Button>
                  </Box>
                </motion.div>
              </Grid>
              {!isMobile && (
                <Grid item md={4}>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                  >
                    <Box
                      sx={{
                        borderLeft: "2px solid",
                        borderColor: "divider",
                        pl: 3,
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: "0.85rem",
                          color: "text.secondary",
                          lineHeight: 1.8,
                          mb: 2,
                        }}
                      >
                        I am a Frontend Developer with 1.7+ years of
                        professional experience currently working at
                        SainiCollection. I specialize in building scalable React
                        applications, responsive interfaces, reusable
                        components, authentication systems, REST API
                        integrations, and enterprise dashboards. Currently
                        working on production applications including an HR
                        Management Portal and the SainiCollection website, with
                        a focus on reusable components, responsive UI, API
                        integration, and frontend performance.
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: "0.85rem",
                          color: "text.secondary",
                          lineHeight: 1.8,
                        }}
                      >
                        Currently working on production applications including
                        an <strong>HR Management Portal</strong> and the
                        official <strong>SainiCollection website</strong>.
                        Passionate about creating clean user interfaces, writing
                        maintainable code, optimizing performance, and
                        continuously learning modern frontend technologies.
                      </Typography>
                    </Box>
                  </motion.div>
                </Grid>
              )}
            </Grid>
          </Box>
        </motion.div>

        {isMobile && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <Box sx={{ mt: 4, px: 1 }}>
              <Typography
                sx={{
                  fontSize: "0.9rem",
                  color: "text.secondary",
                  lineHeight: 1.8,
                  mb: 2,
                }}
              >
                I am a Frontend Developer with <strong>1.7+ years</strong> of
                professional experience currently working at{" "}
                <strong>SainiCollection</strong>.
              </Typography>
              <Typography
                sx={{
                  fontSize: "0.9rem",
                  color: "text.secondary",
                  lineHeight: 1.8,
                }}
              >
                Currently working on production applications including an{" "}
                <strong>HR Management Portal</strong> and the official{" "}
                <strong>SainiCollection website</strong>.
              </Typography>
            </Box>
          </motion.div>
        )}

        {/* Statistics Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <Box sx={{ mt: 6 }}>
            <Grid container spacing={1}>
              {stats.map((stat, index) => (
                <Grid item xs={6} sm={3} key={index}>
                  <motion.div transition={{ type: "spring", stiffness: 300 }}>
                    <Box
                      sx={{
                        textAlign: "center",
                        p: { xs: 2, md: 2 },
                        borderRadius: 3,
                        background:
                          theme.palette.mode === "light"
                            ? "rgba(255, 255, 255, 0.7)"
                            : "rgba(30, 41, 59, 0.6)",
                        backdropFilter: "blur(10px)",
                        border: "1px solid",
                        borderColor: "divider",
                        transition: "all 0.3s ease",
                        width: "80%",
                        "&:hover": { borderColor: stat.color },
                      }}
                    >
                      <Box
                        sx={{
                          color: stat.color,
                          mb: 1,
                          fontSize: "1.8rem",
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >
                        {stat.icon}
                      </Box>
                      <Typography
                        sx={{
                          fontWeight: 800,
                          fontSize: { xs: "1.5rem", md: "2rem" },
                          color: stat.color,
                          mb: 0.5,
                        }}
                      >
                        {stat.value}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: "0.75rem",
                          color: "text.secondary",
                          fontWeight: 500,
                        }}
                      >
                        {stat.label}
                      </Typography>
                    </Box>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </Box>
        </motion.div>
      </Container>

      <Drawer
        variant="temporary"
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{ "& .MuiDrawer-paper": { boxSizing: "border-box", width: 280 } }}
      >
        {drawer}
      </Drawer>
    </Box>
  );
};

export default Hero;
