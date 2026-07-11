import React from "react";
import Hero from "../Component/Hero/Hero";
import About from "../Component/About/About";
import Experience from "../Component/Experience/Experience";
import Projects from "../Component/Projects/Projects";
import Skills from "../Component/Skills/Skills";
import Achievements from "../Component/Achievements/Achievements";
import Education from "../Component/Education/Education";
import Contact from "../Component/Contact/Contact";

const Home = ({ mode, toggleColorMode }) => {
  return (
    <>
      <Hero mode={mode} toggleColorMode={toggleColorMode} />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Achievements />
      <Education />
      <Contact />
    </>
  );
};

export default Home;
