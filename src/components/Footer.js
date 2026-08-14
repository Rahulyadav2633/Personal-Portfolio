import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";

function Footer() {
  let date = new Date();
  let year = date.getFullYear();
  return (
    <Container fluid className="footer">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <Row className="align-items-center justify-content-center">
          <Col
            md="12"
            className="footer-copywright text-center"
            style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          >
            <motion.h3
              whileHover={{ scale: 1.05 }}
              className="main-name"
              style={{ fontSize: "1.6em", margin: "0 auto", cursor: "pointer" }}
            >
              Developed with ❤️ by Rahul Yadav
            </motion.h3>
            {/* ✅ FIX #6: Replaced hardcoded rgba(255,255,255,0.7) with CSS variable */}
            <h3 style={{ color: "var(--text-secondary)", fontSize: "1.1em", margin: "0 auto" }}>
              Copyright © {year} RY
            </h3>
          </Col>
        </Row>
      </motion.div>
    </Container>
  );
}

export default Footer;
