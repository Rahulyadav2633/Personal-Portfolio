import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/Rahul.jpeg";
import Tilt from "react-parallax-tilt";

import { motion } from "framer-motion";

function Home2() {
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const revealItem = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 70, damping: 15 }
    }
  };

  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
            >
              <motion.h1 
                variants={revealItem}
                style={{ fontSize: "2.6em", textAlign: "center" }} 
                className="responsive-title"
              >
                LET ME <span className="purple"> INTRODUCE </span> MYSELF
              </motion.h1>
              <motion.p 
                variants={revealItem}
                className="home-about-body"
              >
                I’m a <span className="purple">Software Engineer</span> who loves transforming ideas into
                reliable, <span className="purple">scalable products</span>. Over time, I’ve explored several
                technologies and found my passion in building high-performance
                systems and intuitive user experiences.
                <br />
                <br />
                My field of Interest's are building new &nbsp;
                <i>
                  <b className="purple">Web Technologies and Products </b> and
                  also in areas related to{" "}
                  <b className="purple">
                    Blockchain.
                  </b>
                </i>
                <br />
                <br />
                I apply my passion for developing products
                with <b className="purple">Node.js</b> and
                <i>
                  <b className="purple">
                    {" "}
                    Modern Javascript Library and Frameworks
                  </b>
                </i>
                &nbsp; like
                <i>
                  <b className="purple"> React.js and Next.js</b>
                </i>
              </motion.p>
            </motion.div>
          </Col>
          <Col md={4} className="myAvtar">
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, type: "spring", stiffness: 80, damping: 15 }}
            >
              <Tilt>
                <img src={myImg} className="img-fluid" alt="avatar" />
              </Tilt>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
