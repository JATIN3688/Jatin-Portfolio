import React from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Chip,
  Button,
  CardActions,
} from "@mui/material";
import { motion } from "framer-motion";
import { ArrowForward, OpenInNew } from "@mui/icons-material";
import { useTheme } from "@mui/material";

const ProjectCard = ({ project, onClick }) => {
  const theme = useTheme();

  return (
    <motion.div
      transition={{ type: "spring", stiffness: 300 }}
      style={{ height: "100%" }}
    >
      <Card
        onClick={onClick}
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          cursor: "pointer",
          borderRadius: 3,
          overflow: "hidden",
          background:
            theme.palette.mode === "light"
              ? "rgba(255, 255, 255, 0.95)"
              : "rgba(30, 41, 59, 0.85)",
          backdropFilter: "blur(10px)",
          border: "1px solid",
          borderColor: "divider",
          "&:hover": {
           borderColor: theme.palette.primary.main,
          },
        }}
      >
        {/* Project Thumbnail Image */}
        <Box sx={{ position: "relative", overflow: "hidden", height: 200 }}>
          <CardMedia
            component="img"
            height="200"
            image={project.thumbnail}
            alt={project.title}
            sx={{
              objectFit: "cover",
              transition: "transform 0.5s ease",
              "&:hover": {
                transform: "scale(1.05)",
              },
            }}
          />

          {/* Gradient Overlay */}
          <Box
            sx={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "50%",
              background: "linear-gradient(transparent, rgba(0,0,0,0.6))",
            }}
          />

          {/* Status Badge */}
          <Chip
            label={project.status}
            size="small"
            sx={{
              position: "absolute",
              top: 12,
              right: 12,
              bgcolor: project.status === "Live" ? "#10b981" : "#f59e0b",
              color: "white",
              fontWeight: 700,
              fontSize: "0.7rem",
              borderRadius: 1.5,
            }}
          />
        </Box>

        {/* Content */}
        <CardContent sx={{ flexGrow: 1, p: 3 }}>
          {/* Title & External Link */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
            <Typography
              variant="h6"
              fontWeight={700}
              sx={{ fontSize: "1.1rem" }}
            >
              {project.title}
            </Typography>
            {project.link && (
              <Button
                size="small"
                href={project.link}
                target="_blank"
                rel="noopener"
                onClick={(e) => e.stopPropagation()}
                sx={{
                  minWidth: "auto",
                  p: 0.3,
                  color: "#10b981",
                  "&:hover": { bgcolor: "rgba(16, 185, 129, 0.1)" },
                }}
              >
                <OpenInNew sx={{ fontSize: 14 }} />
              </Button>
            )}
          </Box>

          {/* Status Text */}
          {project.link ? (
            <Typography
              variant="caption"
              sx={{
                color: "#10b981",
                fontWeight: 600,
                display: "block",
                mb: 1,
              }}
            >
              🟢 Live Project
            </Typography>
          ) : (
            <Typography
              variant="caption"
              sx={{
                color: "#f59e0b",
                fontWeight: 600,
                display: "block",
                mb: 1,
              }}
            >
              🚧 Company Project - In Development
            </Typography>
          )}

          {/* Short Description */}
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 2, lineHeight: 1.6, fontSize: "0.85rem" }}
          >
            {project.shortDescription}
          </Typography>

          {/* Tech Stack */}
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8, mb: 2 }}>
            {project.technologies.slice(0, 5).map((tech) => (
              <Chip
                key={tech}
                label={tech}
                size="small"
                sx={{
                  borderRadius: 1,
                  fontSize: "0.7rem",
                  fontWeight: 500,
                  bgcolor: "rgba(37, 99, 235, 0.08)",
                  color: "primary.main",
                  border: "1px solid",
                  borderColor: "rgba(37, 99, 235, 0.15)",
                }}
              />
            ))}
            {project.technologies.length > 5 && (
              <Chip
                label={`+${project.technologies.length - 5}`}
                size="small"
                variant="outlined"
                sx={{ borderRadius: 1, fontSize: "0.7rem" }}
              />
            )}
          </Box>

          {/* Role & Duration */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Box>
              <Typography variant="caption" color="text.secondary">
                Role:{" "}
              </Typography>
              <Typography
                variant="caption"
                color="primary.main"
                fontWeight={700}
              >
                {project.role}
              </Typography>
            </Box>
            <Typography variant="caption" color="text.secondary">
              {project.duration}
            </Typography>
          </Box>
        </CardContent>

        {/* Action */}
        <CardActions sx={{ px: 3, pb: 2, pt: 0 }}>
          <Button
            size="small"
            endIcon={<ArrowForward />}
            sx={{
              ml: "auto",
              fontWeight: 600,
              fontSize: "0.85rem",
              textTransform: "none",
              color: "primary.main",
              "&:hover": { bgcolor: "rgba(37, 99, 235, 0.06)" },
            }}
          >
            View Case Study
          </Button>
        </CardActions>
      </Card>
    </motion.div>
  );
};

export default ProjectCard;
