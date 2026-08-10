import React, { useState } from "react";
import axios from "axios";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
  IconButton,
  Snackbar,
  Alert,
  useTheme,
} from "@mui/material";
import {
  Email,
  Phone,
  LocationOn,
  LinkedIn,
  GitHub,
  Send,
} from "@mui/icons-material";
import { motion } from "framer-motion";
import SectionTitle from "../SectionTitle/SectionTitle";
import { personalInfo } from "../../data/personal";

const contactDetails = [
  {
    icon: <Email fontSize="small" />,
    label: "Email",
    value: personalInfo.email,
    link: `mailto:${personalInfo.email}`,
    color: "#EA4335",
  },
  {
    icon: <Phone fontSize="small" />,
    label: "Phone",
    value: personalInfo.phone,
    link: `tel:${personalInfo.phone}`,
    color: "#10B981",
  },
  {
    icon: <LocationOn fontSize="small" />,
    label: "Location",
    value: personalInfo.address,
    link: null,
    color: "#F97316",
  },
  {
    icon: <LinkedIn fontSize="small" />,
    label: "LinkedIn",
    value: "Connect with me",
    link: personalInfo.linkedin,
    color: "#0077B5",
  },
];

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const theme = useTheme();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleSubmit = async (e) => {
    console.log("Submit Clicked");
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    try {
      setLoading(true);
      const response = await axios.post(
        "https://jatin-portfolio-backend-mhur.onrender.com/contact",
        // "http://localhost:5000/contact",
        formData,
      );
      setSnackbar({
        open: true,
        message: response.data.message,
        severity: "success",
      });
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
      console.log("data submit successfully", response.data);
    } catch (error) {
      setSnackbar({
        open: true,
        message: error.response?.data?.message || "Something went wrong",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      id="contact"
      sx={{
        py: { xs: 8, md: 12 },
        background: theme.palette.background.default,
        borderTop: "1px solid",
        borderColor: "divider",
      }}
    >
      <Container maxWidth="md">
        <SectionTitle
          title="Get In Touch"
          subtitle="Have a project in mind? Let's work together!"
        />

        <Grid container spacing={4}>
          {/* Contact Info - Left */}
          <Grid item xs={12} md={5}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 3 }}>
                Contact Information
              </Typography>

              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {contactDetails.map((detail, index) => (
                  <Box
                    key={index}
                    onClick={() =>
                      detail.link && window.open(detail.link, "_blank")
                    }
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      p: 2,
                      borderRadius: 1,
                      bgcolor: theme.palette.background.paper,
                      border: "1px solid",
                      borderColor: "divider",
                      cursor: detail.link ? "pointer" : "default",
                      transition: "all 0.2s ease",
                      "&:hover": {
                        borderColor: detail.color,
                        bgcolor: `${detail.color}08`,
                      },
                    }}
                  >
                    <Box sx={{ color: detail.color, display: "flex" }}>
                      {detail.icon}
                    </Box>
                    <Box>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{
                          fontSize: "0.7rem",
                          textTransform: "uppercase",
                          letterSpacing: 1,
                        }}
                      >
                        {detail.label}
                      </Typography>
                      <Typography
                        variant="body2"
                        fontWeight={600}
                        sx={{ fontSize: "0.85rem" }}
                      >
                        {detail.value}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>

              {/* Social Links */}
              <Box sx={{ display: "flex", gap: 1, mt: 3 }}>
                <IconButton
                  href={personalInfo.linkedin}
                  target="_blank"
                  sx={{
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 1,
                    color: "#0077B5",
                    "&:hover": { bgcolor: "#0077B510", borderColor: "#0077B5" },
                  }}
                >
                  <LinkedIn fontSize="small" />
                </IconButton>
                <IconButton
                  href={personalInfo.github || "#"}
                  target="_blank"
                  sx={{
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 1,
                    color: "#333",
                    "&:hover": { bgcolor: "#33333310", borderColor: "#333" },
                  }}
                >
                  <GitHub fontSize="small" />
                </IconButton>
                <IconButton
                  href={`mailto:${personalInfo.email}`}
                  sx={{
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 1,
                    color: "#EA4335",
                    "&:hover": { bgcolor: "#EA433510", borderColor: "#EA4335" },
                  }}
                >
                  <Email fontSize="small" />
                </IconButton>
              </Box>
            </motion.div>
          </Grid>

          {/* Contact Form - Right */}
          <Grid item xs={12} md={7}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 3 }}>
                Send Me a Message
              </Typography>

              <Card
                sx={{
                  background: theme.palette.background.paper,
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 2,
                  boxShadow: "none",
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <form onSubmit={handleSubmit}>
                    <Grid container spacing={2.5}>
                      <Grid item xs={12} sm={6}>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ mb: 0.5, display: "block", fontWeight: 500 }}
                        >
                          Full Name
                        </Typography>
                        <TextField
                          fullWidth
                          name="name"
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={handleChange}
                          error={!!errors.name}
                          helperText={errors.name}
                          size="small"
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 1,
                              bgcolor:
                                theme.palette.mode === "light"
                                  ? "#f8fafc"
                                  : "#0f172a",
                              "& fieldset": { borderColor: "divider" },
                            },
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ mb: 0.5, display: "block", fontWeight: 500 }}
                        >
                          Email
                        </Typography>
                        <TextField
                          fullWidth
                          name="email"
                          type="email"
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          error={!!errors.email}
                          helperText={errors.email}
                          size="small"
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 1,
                              bgcolor:
                                theme.palette.mode === "light"
                                  ? "#f8fafc"
                                  : "#0f172a",
                              "& fieldset": { borderColor: "divider" },
                            },
                          }}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ mb: 0.5, display: "block", fontWeight: 500 }}
                        >
                          Subject
                        </Typography>
                        <TextField
                          fullWidth
                          name="subject"
                          placeholder="Project Discussion"
                          value={formData.subject}
                          onChange={handleChange}
                          error={!!errors.subject}
                          helperText={errors.subject}
                          size="small"
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 1,
                              bgcolor:
                                theme.palette.mode === "light"
                                  ? "#f8fafc"
                                  : "#0f172a",
                              "& fieldset": { borderColor: "divider" },
                            },
                          }}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ mb: 0.5, display: "block", fontWeight: 500 }}
                        >
                          Message
                        </Typography>
                        <TextField
                          fullWidth
                          name="message"
                          multiline
                          rows={4}
                          placeholder="Tell me about your project..."
                          value={formData.message}
                          onChange={handleChange}
                          error={!!errors.message}
                          helperText={errors.message}
                          size="small"
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 1,
                              bgcolor:
                                theme.palette.mode === "light"
                                  ? "#f8fafc"
                                  : "#0f172a",
                              "& fieldset": { borderColor: "divider" },
                            },
                          }}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <Button
                          disabled={loading}
                          type="submit"
                          variant="contained"
                          size="large"
                          endIcon={<Send />}
                          sx={{
                            py: 1.5,
                            px: 4,
                            bgcolor: "primary.main",
                            fontWeight: 600,
                            fontSize: "0.9rem",
                            textTransform: "none",
                            borderRadius: 1,
                            boxShadow: "none",
                            "&:hover": {
                              bgcolor: "#1d4ed8",
                              boxShadow: "none",
                            },
                          }}
                        >
                          {loading ? "Sending..." : "Send Message"}
                        </Button>
                      </Grid>
                    </Grid>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        </Grid>
      </Container>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Contact;
