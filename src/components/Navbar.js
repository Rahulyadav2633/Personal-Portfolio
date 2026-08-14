import React, { useState, useEffect } from "react";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import logo from "../Assets/image.png";
import Button from "react-bootstrap/Button";
import { CgGitFork } from "react-icons/cg";
import {
  AiFillStar,
  AiOutlineHome,
  AiOutlineFundProjectionScreen,
  AiOutlineUser,
  AiOutlineMail,
} from "react-icons/ai";
import { BsSun, BsMoon } from "react-icons/bs";
import { CgFileDocument } from "react-icons/cg";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

function NavBar() {
  const [expand, updateExpanded] = useState(false);
  const [navColour, updateNavbar] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // ✅ FIX #1: moved scroll listener into useEffect to prevent memory leak
  useEffect(() => {
    function scrollHandler() {
      if (window.scrollY >= 20) {
        updateNavbar(true);
      } else {
        updateNavbar(false);
      }
    }
    window.addEventListener("scroll", scrollHandler);
    return () => window.removeEventListener("scroll", scrollHandler); // cleanup
  }, []);

  return (
    <Navbar
      expanded={expand}
      fixed="top"
      expand="md"
      className={navColour ? "sticky" : "navbar"}
    >
      <motion.div
        className="progress-bar"
        style={{
          scaleX,
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "4px",
          background: "var(--primary-color)",
          transformOrigin: "0%",
          zIndex: 9999,
        }}
      />
      <Container>
        <Navbar.Brand href="#home" className="d-flex">
          <img src={logo} className="img-fluid logo" alt="brand" />
        </Navbar.Brand>
        <Navbar.Toggle
          aria-controls="responsive-navbar-nav"
          onClick={() => {
            updateExpanded(expand ? false : "expanded");
          }}
        >
          <span></span>
          <span></span>
          <span></span>
        </Navbar.Toggle>
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto" defaultActiveKey="#home">
            <Nav.Item>
              <Nav.Link
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
                  updateExpanded(false);
                }}
              >
                <motion.div whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }} style={{ display: "flex", alignItems: "center" }}>
                  <AiOutlineHome style={{ marginBottom: "2px", marginRight: "5px" }} /> Home
                </motion.div>
              </Nav.Link>
            </Nav.Item>

            <Nav.Item>
              <Nav.Link
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
                  updateExpanded(false);
                }}
              >
                <motion.div whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }} style={{ display: "flex", alignItems: "center" }}>
                  <AiOutlineUser style={{ marginBottom: "2px", marginRight: "5px" }} /> About
                </motion.div>
              </Nav.Link>
            </Nav.Item>

            <Nav.Item>
              <Nav.Link
                href="#project"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("project")?.scrollIntoView({ behavior: "smooth" });
                  updateExpanded(false);
                }}
              >
                <motion.div whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }} style={{ display: "flex", alignItems: "center" }}>
                  <AiOutlineFundProjectionScreen style={{ marginBottom: "2px", marginRight: "5px" }} /> Projects
                </motion.div>
              </Nav.Link>
            </Nav.Item>

            <Nav.Item>
              <Nav.Link
                href="#resume"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("resume")?.scrollIntoView({ behavior: "smooth" });
                  updateExpanded(false);
                }}
              >
                <motion.div whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }} style={{ display: "flex", alignItems: "center" }}>
                  <CgFileDocument style={{ marginBottom: "2px", marginRight: "5px" }} /> Resume
                </motion.div>
              </Nav.Link>
            </Nav.Item>

            <Nav.Item>
              <Nav.Link
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                  updateExpanded(false);
                }}
              >
                <motion.div whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }} style={{ display: "flex", alignItems: "center" }}>
                  <AiOutlineMail style={{ marginBottom: "2px", marginRight: "5px" }} /> Contact
                </motion.div>
              </Nav.Link>
            </Nav.Item>

            {/* ── Theme Toggle ── */}
            <Nav.Item className="d-flex align-items-center" style={{ paddingLeft: "10px" }}>
              <motion.button
                id="theme-toggle-btn"
                onClick={toggleTheme}
                whileHover={{ scale: 1.12, rotate: theme === "dark" ? 15 : -15 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Toggle dark/twilight mode"
                style={{
                  background: "rgba(199, 112, 240, 0.12)",
                  border: "1px solid rgba(199, 112, 240, 0.4)",
                  borderRadius: "50%",
                  width: "40px",
                  height: "40px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  color: "var(--primary-color)",
                  fontSize: "1.1rem",
                  backdropFilter: "blur(8px)",
                  transition: "background 0.3s ease, border-color 0.3s ease",
                  outline: "none",
                }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {theme === "dark" ? (
                    <motion.span
                      key="sun"
                      initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                      transition={{ duration: 0.25 }}
                      style={{ display: "flex" }}
                    >
                      <BsSun />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="moon"
                      initial={{ opacity: 0, rotate: 90, scale: 0.5 }}
                      animate={{ opacity: 1, rotate: 0, scale: 1 }}
                      exit={{ opacity: 0, rotate: -90, scale: 0.5 }}
                      transition={{ duration: 0.25 }}
                      style={{ display: "flex" }}
                    >
                      <BsMoon />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </Nav.Item>

            <Nav.Item className="fork-btn">
              <motion.div whileHover={{ scale: 1.1, rotate: 5 }} whileTap={{ scale: 0.95 }}>
                <Button
                  href="https://github.com/Rahulyadav2633"
                  target="_blank"
                  rel="noreferrer"
                  className="fork-btn-inner"
                >
                  <CgGitFork style={{ fontSize: "1.2em" }} />{" "}
                  <AiFillStar style={{ fontSize: "1.1em" }} />
                </Button>
              </motion.div>
            </Nav.Item>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
