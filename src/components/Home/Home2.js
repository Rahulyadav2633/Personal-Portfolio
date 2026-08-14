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
        delayChildren: 0.1,
      },
    },
  };

  const revealItem = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 70, damping: 15 },
    },
  };

  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row className="align-items-center">
          <Col xs={12} md={8} className="home-about-description">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
            >
              <motion.h1 variants={revealItem} className="responsive-title">
                LET ME <span className="purple"> INTRODUCE </span> MYSELF
              </motion.h1>

              <motion.p variants={revealItem} className="home-about-body">
                I'm a <span className="purple">Full Stack Developer</span> who
                enjoys turning ideas into{" "}
                <span className="purple">
                  secure, scalable, and reliable web applications
                </span>
                . I specialize in the{" "}
                <span className="purple">MERN stack</span> and have hands-on
                experience building full-stack applications, RESTful APIs,
                authentication systems, role-based access control, and
                real-time features.

                <br />
                <br />

                My interests lie in building{" "}
                <i>
                  <b className="purple">modern web technologies and products</b>
                </i>{" "}
                that solve real-world problems while delivering intuitive and
                responsive user experiences.

                <br />
                <br />

                I have worked with technologies including{" "}
                <b className="purple">
                  React.js, Node.js, Express.js, MongoDB, JavaScript, and
                  Socket.io
                </b>
                , along with tools and practices such as{" "}
                <b className="purple">
                  JWT authentication, OTP-based 2FA, RBAC, REST APIs, and Git
                </b>
                .

                <br />
                <br />

                {/* ✅ FIX #9: Restored internship paragraph */}
                During my internship with the{" "}
                <b className="purple">Government of NCT of Delhi</b>, I
                contributed to a production-grade IT Employee Management System
                involving employee lifecycle management, multi-level approval
                workflows, authentication, authorization, and analytics
                dashboards.
              </motion.p>
            </motion.div>
          </Col>

          <Col xs={12} md={4} className="myAvtar">
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.8,
                type: "spring",
                stiffness: 80,
                damping: 15,
              }}
            >
              <Tilt>
                <img
                  src={myImg}
                  className="img-fluid home-avatar"
                  alt="avatar"
                />
              </Tilt>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;
