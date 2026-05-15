import React from "react";
import { Col, Row } from "react-bootstrap";
import { SiNextdotjs } from "react-icons/si";
import C from "../../Assets/TechIcons/C++.svg";
import Javascript from "../../Assets/TechIcons/Javascript.svg";
import Node from "../../Assets/TechIcons/Node.svg";
import ReactIcon from "../../Assets/TechIcons/React.svg";
import Python from "../../Assets/TechIcons/Python.svg";
import Git from "../../Assets/TechIcons/Git.svg";
import Firebase from "../../Assets/TechIcons/Firebase.svg";
import Docker from "../../Assets/TechIcons/Docker.svg";
import Mongo from "../../Assets/TechIcons/Mongo.svg";
import SQL from "../../Assets/TechIcons/SQL.svg";
import Kubernates from "../../Assets/TechIcons/Kubernates.svg";
import Redux from "../../Assets/TechIcons/Redux.svg";
import Tailwind from "../../Assets/TechIcons/Tailwind.svg";

import { motion } from "framer-motion";

const techs = [
  { src: C, alt: "C++", label: "C++" },
  { src: Javascript, alt: "javascript", label: "Javascript" },
  { src: Node, alt: "node", label: "Node.Js" },
  { src: ReactIcon, alt: "react", label: "React.Js" },
  { src: Mongo, alt: "mongoDb", label: "Mongo DB" },
  { src: Redux, alt: "redux", label: "Redux" },
  { icon: SiNextdotjs, alt: "nextjs", label: "Next.js" },
  { src: Git, alt: "git", label: "Git" },
  { src: Firebase, alt: "firebase", label: "Firebase" },
  { src: Docker, alt: "docker", label: "Docker" },
  { src: Kubernates, alt: "kubernetes", label: "Kubernetes" },
  { src: SQL, alt: "SQL", label: "MySQL" },
  { src: Python, alt: "Python", label: "Python" },
  { src: Tailwind, alt: "tailwind", label: "Tailwind CSS" },
];

function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {techs.map((tech, index) => (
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
            delay: index * 0.07,
            type: "spring",
            stiffness: 100,
          }}
          whileHover={{ scale: 1.15, rotate: 5 }}
        >
          {tech.icon ? (
            <tech.icon fontSize={"24px"} />
          ) : (
            <img src={tech.src} alt={tech.alt} />
          )}
          <div className="tech-icons-text">{tech.label}</div>
        </Col>
      ))}
    </Row>
  );
}

export default Techstack;
