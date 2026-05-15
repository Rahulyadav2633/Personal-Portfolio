import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import homeLogo from "../../Assets/full-stack.png";
import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";
import { AiFillGithub } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

import { motion } from "framer-motion";

function Home() {
  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Particle />
        <Container className="home-content">
          <Row>
            <Col md={7} className="home-header">
              <motion.h1
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                style={{ paddingBottom: 15 }}
                className="heading"
              >
                Hi There!{" "}
                <span className="wave" role="img" aria-labelledby="wave">
                  👋🏻
                </span>
              </motion.h1>

              <motion.h1
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="heading-name"
              >
                I'M
                <strong className="main-name"> Rahul Yadav</strong>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="typewriter-container"
                style={{ textAlign: "left" }}
              >
                <Type />
              </motion.div>
            </Col>

            <Col md={5} style={{ paddingBottom: 20, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.6,
                  scale: { type: "spring", damping: 10, stiffness: 100 }
                }}
                style={{ position: "relative", display: "inline-block", width: "100%", maxWidth: "380px" }}
                className="floating-image"
              >
                {/* Glow ring */}
                <div 
                  className="blob-shape"
                  style={{
                  position: "absolute",
                  inset: "-8px",
                  background: "conic-gradient(from 0deg, #c770f0, #8a49a8, #c770f0, #4e1472, #c770f0)",
                  zIndex: 0,
                  opacity: 0.8,
                  filter: "blur(6px)"
                }} />
                {/* Morphing blob image container */}
                <div
                  className="blob-shape"
                  style={{
                    position: "relative",
                    zIndex: 1,
                    width: "100%",
                    aspectRatio: "1 / 1",
                    overflow: "hidden",
                    border: "3px solid rgba(199, 112, 240, 0.4)",
                    backgroundColor: "rgba(12, 5, 19, 0.5)",
                    boxShadow: "0 0 25px rgba(199, 112, 240, 0.3)"
                  }}
                >
                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    src={homeLogo}
                    alt="home pic"
                    style={{ 
                      width: "100%", 
                      height: "100%", 
                      objectFit: "cover",
                      objectPosition: "center top",
                      display: "block"
                    }}
                  />
                </div>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </Container>
      <Home2 />

      <Container>
        <Row style={{ paddingTop: "50px", paddingBottom: "80px" }}>
          <Col md={12} className="home-about-social">
            <h1>Find Me On</h1>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/Rahulyadav2633"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>

              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/rahul-yadav-4144a022b"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
              
            </ul>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Home;
