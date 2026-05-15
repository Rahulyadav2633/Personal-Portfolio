import React from "react";
import { Col, Row } from "react-bootstrap";
import { SiGooglecolab, SiGooglechrome, SiVisualstudiocode, SiIntellijidea } from "react-icons/si";
import { motion } from "framer-motion";

const tools = [
  { icon: SiGooglecolab, alt: "macOs", label: "Google Collab" },
  { icon: SiGooglechrome, alt: "Chrome", label: "Google Chrome" },
  { icon: SiVisualstudiocode, alt: "vsCode", label: "VS Code" },
  { icon: SiIntellijidea, alt: "intelliJ", label: "IntelliJ" },
];

function Toolstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {tools.map((tool, index) => (
        <Col
          key={index}
          xs={4}
          md={2}
          className="tech-icons"
          as={motion.div}
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.5,
            delay: index * 0.1,
            type: "spring",
            stiffness: 100,
          }}
          whileHover={{ scale: 1.15, rotate: -5 }}
        >
          <tool.icon fontSize={"24px"} />
          <div className="tech-icons-text">{tool.label}</div>
        </Col>
      ))}
    </Row>
  );
}

export default Toolstack;
