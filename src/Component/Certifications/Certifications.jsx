import React from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  useTheme,
} from "@mui/material";
import { Verified, OpenInNew, Download } from "@mui/icons-material";
import { motion } from "framer-motion";
import SectionTitle from "../SectionTitle/SectionTitle";
import { certificates } from "../../data/certificates";

const Certifications = () => {
  const theme = useTheme();

  if (!certificates || certificates.length === 0) return null;

  return (
    <Box
      id="certifications"
      sx={{
        py: 10,
        background:
          theme.palette.mode === "light"
            ? "linear-gradient(135deg, #f0f9ff 0%, #f0fdf4 100%)"
            : "background.default",
      }}
    >
      <Container maxWidth="lg">
        <SectionTitle
          title="Certifications"
          subtitle="Professional certifications and credentials"
        />

        <Grid container spacing={3} justifyContent="center">
          {certificates.map((cert, index) => (
            <Grid item xs={12} sm={6} md={4} key={cert.id}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <Card
                  sx={{
                    height: "100%",
                    background:
                      theme.palette.mode === "light"
                        ? "rgba(255, 255, 255, 0.9)"
                        : "rgba(30, 41, 59, 0.9)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid",
                    borderColor: "divider",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-5px)",
                      boxShadow: "0 20px 60px rgba(37, 99, 235, 0.2)",
                    },
                  }}
                >
                  <CardContent sx={{ p: 4, textAlign: "center" }}>
                    <Verified
                      sx={{
                        fontSize: 60,
                        color: "primary.main",
                        mb: 2,
                      }}
                    />
                    <Typography variant="h6" fontWeight={700} gutterBottom>
                      {cert.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      paragraph
                    >
                      {cert.issuer}
                    </Typography>
                    <Typography
                      variant="caption"
                      color="primary"
                      display="block"
                      mb={2}
                    >
                      {cert.year} • Credential ID: {cert.credential}
                    </Typography>
                    <Box
                      sx={{ display: "flex", gap: 1, justifyContent: "center" }}
                    >
                      <Button
                        variant="contained"
                        size="small"
                        endIcon={<OpenInNew />}
                        href={cert.link}
                        target="_blank"
                        rel="noopener"
                        sx={{
                          background:
                            "linear-gradient(45deg, #2563eb 30%, #0d9488 90%)",
                        }}
                      >
                        View Certificate
                      </Button>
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

export default Certifications;
