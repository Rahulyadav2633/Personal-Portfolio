import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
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
      rotateX: -15,
    },
    onscreen: {
      y: 0,
      opacity: 1,
      scale: 1,
      rotateX: 0,
      transition: {
        type: "spring",
        bounce: 0.5,
        duration: 1.2,
      },
    },
  };

  // ✅ FIX #3a: Added ghLink props so GitHub buttons are functional
  // ✅ FIX #3b: Fixed ChatApp description to reflect Socket.io/MERN (not Firebase)
  const projects = [
    {
      imgPath: employeeMgmt,
      title: "Government IT Employee Management System",
      description:
        "A comprehensive internal portal for managing government IT personnel. Built with React.js and Node.js, it features robust role-based access control (RBAC), attendance tracking, performance reviews, OTP-based 2FA, and secure document storage to streamline administrative workflows.",
      ghLink: "https://github.com/Rahulyadav2633",
    },
    {
      imgPath: projectMgmt,
      title: "Project Management Tool",
      description:
        "A powerful, Kanban-style project management application designed for cross-functional teams. Features include drag-and-drop task boards, real-time collaboration using Socket.io, deadline tracking, JWT authentication, and visual progress analytics.",
      ghLink: "https://github.com/Rahulyadav2633",
    },
    {
      imgPath: chatify,
      title: "ChatApp — Real-Time Messaging",
      description:
        "A real-time messaging platform built with the MERN stack and Socket.io. Supports private and group chats, instant message delivery, JWT-based authentication, and a responsive UI optimized for both desktop and mobile.",
      ghLink: "https://github.com/Rahulyadav2633",
    },
    {
      imgPath: netflixClone,
      title: "Netflix Clone using Firebase",
      description:
        "A full-stack streaming platform clone replicating the core Netflix experience. Integrates the TMDB API for dynamic movies and TV shows. Uses Firebase for seamless authentication, secure data storage, and personalized 'My List' collections.",
      ghLink: "https://github.com/Rahulyadav2633",
    },
    {
      imgPath: passwordGenerator,
      title: "Password Generator",
      description:
        "A secure, client-side utility for generating strong, cryptographically secure passwords. Users can customize length and character types (uppercase, lowercase, numbers, symbols). Built with React for instant generation and a smooth experience.",
      ghLink: "https://github.com/Rahulyadav2633",
    },
  ];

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
        {/* ✅ FIX #3c: removed hardcoded color="white", use CSS var instead */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ color: "var(--text-secondary)" }}
        >
          Here are a few projects I've worked on recently.
        </motion.p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          {projects.map((project, index) => (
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
                  ghLink={project.ghLink}
                  demoLink={project.demoLink}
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
