import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
// import Particle from "../Particle";
import employeeMgmt from "../../Assets/Projects/employee_management.png";
import projectMgmt from "../../Assets/Projects/project_management.png";
import chatify from "../../Assets/Projects/chatify.png";
import netflixClone from "../../Assets/Projects/netflix_clone.png";
import passwordGenerator from "../../Assets/Projects/password_generator.png";

import { motion } from "framer-motion";

function Projects() {
  const cardVariants = {
    offscreen: {
      y: 100,
      opacity: 0,
      scale: 0.8,
      rotateX: -15
    },
    onscreen: {
      y: 0,
      opacity: 1,
      scale: 1,
      rotateX: 0,
      transition: {
        type: "spring",
        bounce: 0.5,
        duration: 1.2
      }
    }
  };

  return (
    <Container fluid className="project-section">
      <Container>
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="project-heading"
        >
          My Recent <strong className="purple">Works </strong>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ color: "white" }}
        >
          Here are a few projects I've worked on recently.
        </motion.p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          {[
            {
              imgPath: employeeMgmt,
              title: "Government IT Employee Management System",
              description: "A comprehensive internal portal for managing government IT personnel. Built with React.js and Node.js, it features robust role-based access control (RBAC), attendance tracking, performance reviews, and secure document storage to streamline administrative workflows."
            },
            {
              imgPath: projectMgmt,
              title: "Project Management Tool",
              description: "A powerful, Kanban-style project management application designed for cross-functional teams. Features include drag-and-drop task boards, real-time collaboration, deadline tracking, and visual progress analytics to keep projects on schedule."
            },
            {
              imgPath: chatify,
              title: "ChatApp",
              description: "A real-time messaging platform built with React and Firebase. It supports private and group chat rooms, instant message delivery, multimedia sharing, and read receipts. Features a sleek, responsive UI optimized for both desktop and mobile use."
            },
            {
              imgPath: netflixClone,
              title: "Netflix Clone using Firebase",
              description: "A full-stack streaming platform clone replicating the core Netflix experience. Integrates the TMDB API for fetching movies and TV shows dynamically. Uses Firebase for seamless user authentication, secure data storage, and managing personalized 'My List' collections."
            },
            {
              imgPath: passwordGenerator,
              title: "Password Generator",
              description: "A secure, client-side utility for generating strong, cryptographically secure passwords. Users can customize password length and specify character types (uppercase, lowercase, numbers, symbols). Built with React to ensure instant generation and a smooth user experience."
            }
          ].map((project, index) => (
            <Col key={index} md={6} lg={4} className="project-card">
              <motion.div
                initial="offscreen"
                whileInView="onscreen"
                viewport={{ once: true, amount: 0.2 }}
                variants={cardVariants}
              >
                <ProjectCard
                  imgPath={project.imgPath}
                  isBlog={false}
                  title={project.title}
                  description={project.description}
                />
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
