import React from "react";
import { Col, Row } from "react-bootstrap";
import { motion } from "framer-motion";
import { SiOpenai, SiTensorflow, SiPytorch, SiKeras } from "react-icons/si";
import { FaRobot, FaBrain } from "react-icons/fa";

const aiTools = [
  { icon: SiOpenai, label: "ChatGPT" },
  { icon: FaRobot, label: "GitHub Copilot" },
  { icon: FaBrain, label: "Claude AI" },
  { icon: SiTensorflow, label: "TensorFlow" },
  { icon: SiPytorch, label: "PyTorch" },
  { icon: SiKeras, label: "Keras" },
];

function AIToolstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {aiTools.map((tool, index) => (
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
          whileHover={{ scale: 1.15, rotate: 5 }}
        >
          <tool.icon fontSize={"36px"} />
          <div className="tech-icons-text" style={{ marginTop: "10px", fontSize: "16px" }}>{tool.label}</div>
        </Col>
      ))}
    </Row>
  );
}

export default AIToolstack;
