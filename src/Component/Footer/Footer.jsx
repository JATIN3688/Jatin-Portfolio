import React from "react";
import { Box, Container, Typography, Divider, useTheme } from "@mui/material";
import { motion } from "framer-motion";
import { SiReact, SiMui, SiFramer, SiVercel } from "react-icons/si";

const techStack = [
  {
    name: "React",
    icon: <SiReact />,
    color: "#61DAFB",
    link: "https://react.dev",
  },
  {
    name: "Material UI",
    icon: <SiMui />,
    color: "#007FFF",
    link: "https://mui.com",
  },
  {
    name: "Framer Motion",
    icon: <SiFramer />,
    color: "#FF4D8D",
    link: "https://framer.com/motion",
  },
  {
    name: "Vercel",
    icon: <SiVercel />,
    color: "#000000",
    link: "https://vercel.com",
  },
];

const Footer = () => {
  const theme = useTheme();
  const year = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        py: { xs: 4, md: 5 },
        background: theme.palette.background.default,
      }}
    >
      <Container maxWidth="lg">
        {/* Top Divider */}
        <Divider sx={{ mb: 4, opacity: 0.6 }} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              justifyContent: "space-between",
              alignItems: { xs: "center", md: "center" },
              gap: { xs: 1.5, md: 0 },
            }}
          >
            {/* Left Side */}
            <Box sx={{ textAlign: { xs: "center", md: "left" } }}>
              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  fontSize: "0.85rem",
                  fontWeight: 400,
                }}
              >
                © {year} Jatin Sharma
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  fontSize: "0.78rem",
                  fontWeight: 400,
                  mt: 0.3,
                }}
              >
                Frontend Developer | React Developer
              </Typography>
            </Box>

            {/* Right Side - Built with tech icons */}
            <Box sx={{ textAlign: { xs: "center", md: "right" } }}>
              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  fontSize: "0.78rem",
                  fontWeight: 400,
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "wrap",
                  justifyContent: { xs: "center", md: "flex-end" },
                  gap: 0.5,
                }}
              >
                Built with
                {techStack.map((tech, index) => (
                  <React.Fragment key={tech.name}>
                    <Box
                      component="a"
                      href={tech.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 0.4,
                        color: tech.color,
                        fontWeight: 500,
                        textDecoration: "none",
                        cursor: "pointer",
                        transition: "opacity 0.2s ease",
                        mx: 0.3,
                        "&:hover": {
                          opacity: 0.8,
                        },
                      }}
                    >
                      <Box
                        sx={{
                          fontSize: "0.85rem",
                          display: "flex",
                          alignItems: "center",
                        }}
                      >
                        {tech.icon}
                      </Box>
                      <Box component="span">{tech.name}</Box>
                    </Box>
                    {index < techStack.length - 2 && (
                      <Box component="span" sx={{ color: "text.secondary" }}>
                        ,
                      </Box>
                    )}
                    {index === techStack.length - 2 && (
                      <Box component="span" sx={{ color: "text.secondary" }}>
                        &
                      </Box>
                    )}
                  </React.Fragment>
                ))}
                <Box component="span" sx={{ color: "text.secondary" }}>
                  .
                </Box>
              </Typography>
            </Box>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Footer;
