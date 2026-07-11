import React from "react";
import { Box, Container, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";
import SectionTitle from "../SectionTitle/SectionTitle";
import ProjectCard from "../ProjectCard/ProjectCard";
import { projects } from "../../data/projects";

const Projects = () => {
  const navigate = useNavigate();

  return (
    <Box id="projects" sx={{ py: 10 }}>
      <Container maxWidth="lg">
        <SectionTitle
          title="Featured Projects"
          subtitle="Showcasing my best work and contributions"
        />

        <Grid container spacing={4} justifyContent="center">
          {projects.map((project) => (
            <Grid item xs={12} sm={6} key={project.id}>
              <ProjectCard
                project={project}
                onClick={() => navigate(`/project/${project.slug}`)}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Projects;
