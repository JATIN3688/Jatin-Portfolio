import React from "react";
import { Box, Container, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Home } from "@mui/icons-material";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}
    >
      <Container maxWidth="sm" sx={{ textAlign: "center", color: "white" }}>
        <Typography
          variant="h1"
          fontWeight={800}
          sx={{ fontSize: "8rem", mb: 2 }}
        >
          404
        </Typography>
        <Typography variant="h4" gutterBottom fontWeight={600}>
          Page Not Found
        </Typography>
        <Typography variant="body1" sx={{ mb: 4, opacity: 0.9 }}>
          The page you're looking for doesn't exist or has been moved.
        </Typography>
        <Button
          variant="contained"
          size="large"
          startIcon={<Home />}
          onClick={() => navigate("/")}
          sx={{
            bgcolor: "white",
            color: "#667eea",
            "&:hover": {
              bgcolor: "rgba(255,255,255,0.9)",
            },
          }}
        >
          Back to Home
        </Button>
      </Container>
    </Box>
  );
};

export default NotFound;
