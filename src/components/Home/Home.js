import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import homeLogo from "../../Assets/full-stack.png";
import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";
import { AiFillGithub } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";

function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  const socialContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const socialItemVariants = {
    hidden: { opacity: 0, scale: 0.5, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring", stiffness: 120, damping: 10 }
    }
  };

  return (
    <section style={{ position: "relative", overflow: "hidden" }}>
      {/* Ambient Radial Background Glow Blobs */}
      <motion.div
        animate={{
          y: [0, 40, -40, 0],
          x: [0, 30, -30, 0],
          scale: [1, 1.1, 0.95, 1]
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          position: "absolute",
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, rgba(199,112,240,0.15) 0%, rgba(138,73,168,0) 70%)",
          top: "10%",
          left: "2%",
          filter: "blur(80px)",
          zIndex: 0,
          pointerEvents: "none"
        }}
      />
      <motion.div
        animate={{
          y: [0, -45, 45, 0],
          x: [0, -25, 25, 0],
          scale: [1, 0.95, 1.1, 1]
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          position: "absolute",
          width: "450px",
          height: "450px",
          background: "radial-gradient(circle, rgba(138,73,168,0.12) 0%, rgba(199,112,240,0) 70%)",
          bottom: "15%",
          right: "4%",
          filter: "blur(90px)",
          zIndex: 0,
          pointerEvents: "none"
        }}
      />

      <Container fluid className="home-section" id="home">
        <Particle />
        <Container className="home-content">
          <Row>
            <Col md={7} className="home-header">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.h1
                  variants={itemVariants}
                  style={{ paddingBottom: 15 }}
                  className="heading"
                >
                  Hi There!{" "}
                  <span className="wave" role="img" aria-labelledby="wave">
                    👋🏻
                  </span>
                </motion.h1>

                <motion.h1
                  variants={itemVariants}
                  className="heading-name"
                >
                  I'M
                  <strong className="main-name"> Rahul Yadav</strong>
                </motion.h1>

                <motion.div
                  variants={itemVariants}
                  className="typewriter-container"
                  style={{ textAlign: "left" }}
                >
                  <Type />
                </motion.div>

                {/* Staggered Glassmorphic CTA Buttons Row */}
                <motion.div 
                  variants={itemVariants} 
                  className="cta-buttons"
                  style={{ paddingLeft: "45px", marginTop: "15px" }}
                >
                  <motion.a 
                    href="/project"
                    whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(199, 112, 240, 0.6)" }}
                    whileTap={{ scale: 0.95 }}
                    className="btn btn-primary main-cta-btn"
                    style={{ 
                      padding: "12px 28px", 
                      fontSize: "1.1rem", 
                      borderRadius: "30px", 
                      border: "none",
                      fontWeight: "600",
                      background: "linear-gradient(135deg, #c770f0, #8a49a8)",
                      boxShadow: "0 4px 15px rgba(199, 112, 240, 0.3)",
                      marginRight: "15px",
                      color: "#fff",
                      textDecoration: "none"
                    }}
                  >
                    View Projects
                  </motion.a>
                  <motion.a 
                    href="#about"
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(199, 112, 240, 0.15)", borderColor: "#c770f0" }}
                    whileTap={{ scale: 0.95 }}
                    className="btn btn-outline-light secondary-cta-btn"
                    style={{ 
                      padding: "12px 28px", 
                      fontSize: "1.1rem", 
                      borderRadius: "30px", 
                      fontWeight: "600",
                      border: "1px solid rgba(199, 112, 240, 0.4)",
                      background: "rgba(255, 255, 255, 0.03)",
                      backdropFilter: "blur(5px)",
                      color: "#fff",
                      textDecoration: "none"
                    }}
                  >
                    Introduce Myself
                  </motion.a>
                </motion.div>
              </motion.div>
            </Col>

            <Col md={5} style={{ paddingBottom: 20, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.5,
                  scale: { type: "spring", damping: 10, stiffness: 100 }
                }}
                style={{ position: "relative", display: "inline-block", width: "100%", maxWidth: "380px" }}
              >
                <Tilt
                  perspective={1200}
                  glareEnable={true}
                  glareMaxOpacity={0.2}
                  glareColor="#c770f0"
                  glarePosition="all"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div className="floating-image" style={{ transform: "translateZ(30px)" }}>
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
                      }} 
                    />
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
                  </div>
                </Tilt>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </Container>
      
      <Home2 />

      <Container>
        <Row style={{ paddingTop: "50px", paddingBottom: "80px" }}>
          <Col md={12} className="home-about-social">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8 }}
            >
              <h1>Find Me On</h1>
              <p>
                Feel free to <span className="purple">connect </span>with me
              </p>
            </motion.div>
            
            <motion.ul 
              variants={socialContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              className="home-about-social-links"
            >
              <motion.li variants={socialItemVariants} className="social-icons">
                <a
                  href="https://github.com/Rahulyadav2633"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </motion.li>

              <motion.li variants={socialItemVariants} className="social-icons">
                <a
                  href="https://www.linkedin.com/in/rahul-yadav-4144a022b"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </motion.li>
            </motion.ul>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Home;
