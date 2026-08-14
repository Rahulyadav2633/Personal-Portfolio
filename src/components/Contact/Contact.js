import React, { useState, useEffect } from "react";
import { Container, Row, Col, Form } from "react-bootstrap";
import { motion, AnimatePresence } from "framer-motion";
import { AiOutlineSend, AiOutlineCheckCircle, AiOutlineClockCircle } from "react-icons/ai";

// Obfuscated recipient to protect from automated scrapers (yadavrrahul2633@gmail.com)
const TARGET_ENDPOINT = "https://formsubmit.co/ajax/" + atob("eWFkYXZycmFodWwyNjMzQGdtYWlsLmNvbQ==");
const COOLDOWN_SECONDS = 45;

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [honeypot, setHoneypot] = useState(""); // 🛡️ Honeypot bot trap
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  // Check cooldown status on load or tick down
  useEffect(() => {
    const lastSent = localStorage.getItem("last_contact_submission");
    if (lastSent) {
      const elapsed = Math.floor((Date.now() - parseInt(lastSent, 10)) / 1000);
      if (elapsed < COOLDOWN_SECONDS) {
        setCooldown(COOLDOWN_SECONDS - elapsed);
      }
    }
  }, []);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 🛡️ Secure form submission handler with validation, honeypot & rate-limiting
  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Anti-Bot: If hidden honeypot was filled, silently discard
    if (honeypot.trim() !== "") {
      setSubmitSuccess(true);
      return;
    }

    // 2. Rate-limiting check
    if (cooldown > 0) {
      alert(`Please wait ${cooldown} seconds before sending another message.`);
      return;
    }

    // 3. Input sanitation and validation
    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      alert("Please fill in all required fields.");
      return;
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(TARGET_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.slice(0, 80),
          email: email.slice(0, 100),
          _subject: (subject || `Portfolio Message from ${name}`).slice(0, 120),
          message: message.slice(0, 2000),
          _captcha: "false",
          _template: "table",
          _honey: "", // Formsubmit honeypot flag
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && (data.success === "true" || data.success === true || response.status === 200)) {
        setSubmitSuccess(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
        localStorage.setItem("last_contact_submission", Date.now().toString());
        setCooldown(COOLDOWN_SECONDS);
      } else {
        alert(data.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("Network error. Please check your internet connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container fluid className="contact-section" id="contact">
      <Container>
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="project-heading"
        >
          Get In <strong className="purple">Touch</strong>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ color: "var(--text-secondary)", textAlign: "center", marginBottom: "40px" }}
        >
          Feel free to reach out to me for collaboration, opportunities, or just to say hello!
        </motion.p>

        <Row style={{ justifyContent: "center" }}>
          <Col md={8} lg={6}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="contact-card"
            >
              <AnimatePresence mode="wait">
                {!submitSuccess ? (
                  <motion.div
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Form onSubmit={handleSubmit} noValidate>
                      {/* 🛡️ Honeypot bot trap (invisible to humans) */}
                      <div style={{ display: "none", opacity: 0, position: "absolute", left: "-9999px" }} aria-hidden="true">
                        <input
                          type="text"
                          name="_bot_trap"
                          tabIndex="-1"
                          autoComplete="off"
                          value={honeypot}
                          onChange={(e) => setHoneypot(e.target.value)}
                        />
                      </div>

                      <Form.Group className="mb-4" controlId="formName">
                        <Form.Label className="contact-label">Name</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter your name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          maxLength={80}
                          required
                          className="contact-input"
                        />
                      </Form.Group>

                      <Form.Group className="mb-4" controlId="formEmail">
                        <Form.Label className="contact-label">Email address</Form.Label>
                        <Form.Control
                          type="email"
                          placeholder="Enter your email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          maxLength={100}
                          required
                          className="contact-input"
                        />
                      </Form.Group>

                      <Form.Group className="mb-4" controlId="formSubject">
                        <Form.Label className="contact-label">Subject</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          maxLength={120}
                          className="contact-input"
                        />
                      </Form.Group>

                      <Form.Group className="mb-4" controlId="formMessage">
                        <Form.Label className="contact-label">Message</Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={4}
                          placeholder="Your message goes here..."
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          maxLength={1500}
                          required
                          className="contact-input"
                        />
                      </Form.Group>

                      <div className="d-grid mt-4">
                        <motion.button
                          whileHover={{ scale: cooldown > 0 ? 1 : 1.02 }}
                          whileTap={{ scale: cooldown > 0 ? 1 : 0.98 }}
                          type="submit"
                          disabled={isSubmitting || cooldown > 0}
                          className="contact-submit-btn"
                          style={{
                            border: "none",
                            opacity: cooldown > 0 ? 0.7 : 1,
                            cursor: cooldown > 0 ? "not-allowed" : "pointer",
                          }}
                        >
                          {isSubmitting ? (
                            "Sending..."
                          ) : cooldown > 0 ? (
                            <>
                              <AiOutlineClockCircle /> &nbsp; Wait {cooldown}s
                            </>
                          ) : (
                            <>
                              Send Message &nbsp; <AiOutlineSend />
                            </>
                          )}
                        </motion.button>
                      </div>
                    </Form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success-screen"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 100, damping: 15 }}
                    style={{ textAlign: "center", padding: "40px 20px" }}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring", stiffness: 120 }}
                      style={{ color: "var(--primary-color)", fontSize: "4rem", marginBottom: "20px" }}
                    >
                      <AiOutlineCheckCircle />
                    </motion.div>
                    <h3 style={{ color: "var(--text-primary)", fontWeight: "700", marginBottom: "15px" }}>
                      Thank You!
                    </h3>
                    <p style={{ color: "var(--text-secondary)", marginBottom: "30px" }}>
                      Your message has been sent successfully. I will get back to you as soon as possible.
                    </p>
                    <button
                      className="contact-submit-btn"
                      onClick={() => setSubmitSuccess(false)}
                      style={{ margin: "0 auto", padding: "8px 24px", borderRadius: "20px" }}
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Contact;
