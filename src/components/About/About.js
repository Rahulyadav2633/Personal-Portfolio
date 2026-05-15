import React from "react";
import { Container, Row, Col } from "react-bootstrap";
// import Particle from "../Particle";
// import Github from "./Github";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import laptopImg from "../../Assets/about.png";
import Toolstack from "./Toolstack";
import AIToolstack from "./AIToolstack";

import { motion } from "framer-motion";

function About() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: { duration: 1, type: "spring", bounce: 0.4 }
    }
  };

  return (
    <>
      <Container fluid className="about-section">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionVariants}
          >
            <Row style={{ justifyContent: "center", padding: "10px" }}>
              <Col
                md={7}
                style={{
                  justifyContent: "center",
                  paddingTop: "30px",
                  paddingBottom: "50px",
                }}
              >
                <h1 style={{ fontSize: "2.1em", paddingBottom: "20px" }}>
                  Know Who <strong className="purple">I'M</strong>
                </h1>
                <Aboutcard />
              </Col>
              <Col md={5} className="about-img">
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  src={laptopImg} 
                  alt="about" 
                  className="img-fluid" 
                  loading="lazy"
                />
              </Col>
            </Row>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionVariants}
          >
            <h1 className="project-heading">
              Professional <strong className="purple">Skillset </strong>
            </h1>
            <Techstack />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionVariants}
          >
            <h1 className="project-heading">
              <strong className="purple">Tools</strong> I use
            </h1>
            <Toolstack />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionVariants}
          >
            <h1 className="project-heading">
              <strong className="purple">AI Tools</strong> I use
            </h1>
            <AIToolstack />
          </motion.div>
        </Container>
      </Container>
    </>
  );
}

export default About;
