import React from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  useTheme,
  LinearProgress,
} from "@mui/material";
import { Translate } from "@mui/icons-material";
import { motion } from "framer-motion";
import SectionTitle from "../SectionTitle/SectionTitle";
import { languages } from "../../data/languages";

const Languages = () => {
  const theme = useTheme();

  return (
    <Box
      id="languages"
      sx={{
        py: 10,
        background:
          theme.palette.mode === "light" ? "#ffffff" : "background.default",
      }}
    >
      <Container maxWidth="md">
        <SectionTitle
          title="Languages"
          subtitle="Languages I speak and understand"
        />

        <Grid container spacing={3}>
          {languages.map((lang, index) => (
            <Grid item xs={12} sm={6} key={index}>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <Card
                  sx={{
                    background:
                      theme.palette.mode === "light"
                        ? "rgba(255, 255, 255, 0.9)"
                        : "rgba(30, 41, 59, 0.9)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                        mb: 3,
                      }}
                    >
                      <Box
                        sx={{
                          width: 50,
                          height: 50,
                          borderRadius: 2,
                          background:
                            "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "white",
                        }}
                      >
                        <Translate />
                      </Box>
                      <Box>
                        <Typography variant="h6" fontWeight={700}>
                          {lang.language}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {lang.proficiency}
                        </Typography>
                      </Box>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <LinearProgress
                        variant="determinate"
                        value={lang.level}
                        sx={{
                          flex: 1,
                          height: 8,
                          borderRadius: 4,
                          bgcolor: "rgba(37, 99, 235, 0.1)",
                          "& .MuiLinearProgress-bar": {
                            borderRadius: 4,
                            background:
                              "linear-gradient(45deg, #2563eb 30%, #0d9488 90%)",
                          },
                        }}
                      />
                      <Typography
                        variant="body2"
                        fontWeight={600}
                        color="primary"
                      >
                        {lang.level}%
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Languages;
