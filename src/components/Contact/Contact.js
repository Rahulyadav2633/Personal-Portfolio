import React, { useState } from "react";
import { Container, Row, Col, Form } from "react-bootstrap";
import { motion, AnimatePresence } from "framer-motion";
import { AiOutlineSend, AiOutlineCheckCircle } from "react-icons/ai";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Fully functional email submission using FormSubmit AJAX API
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("https://formsubmit.co/ajax/yadavrrahul2633@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: formData.subject || `Portfolio Message from ${formData.name}`,
          message: formData.message,
          _captcha: "false",
          _template: "table",
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && (data.success === "true" || data.success === true || response.status === 200)) {
        setSubmitSuccess(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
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
                    <Form onSubmit={handleSubmit}>
                      <Form.Group className="mb-4" controlId="formName">
                        <Form.Label className="contact-label">Name</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Enter your name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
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
                          required
                          className="contact-input"
                        />
                      </Form.Group>

                      <div className="d-grid mt-4">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          type="submit"
                          disabled={isSubmitting}
                          className="contact-submit-btn"
                          style={{ border: "none" }}
                        >
                          {isSubmitting ? (
                            "Sending..."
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
