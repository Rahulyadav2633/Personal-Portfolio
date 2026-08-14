import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BsChatDotsFill, BsX, BsSendFill } from "react-icons/bs";

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi! I'm Rahul's AI Assistant. You can ask me about his skills, projects, or experience!", sender: "ai" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = input.trim().toLowerCase();
    setMessages(prev => [...prev, { text: input, sender: "user" }]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      let aiResponse = "I'm still learning! You can reach out to Rahul directly via the contact links for more details.";

      if (userMessage.includes("hello") || userMessage.includes("hi") || userMessage.includes("hey")) {
        aiResponse = "Hello! How can I help you explore Rahul's portfolio today?";
      } else if (userMessage.includes("skill") || userMessage.includes("tech")) {
        aiResponse = "Rahul is skilled in React.js, Node.js, JavaScript, and modern web development. You can check out the 'About' section for a full list of tools!";
      } else if (userMessage.includes("project") || userMessage.includes("work")) {
        aiResponse = "Rahul has built some amazing projects including a Government IT Employee Management System, a ChatApp, and a Netflix Clone. Scroll to the Projects section to see them!";
      } else if (userMessage.includes("contact") || userMessage.includes("hire") || userMessage.includes("email")) {
        aiResponse = "You can contact Rahul through his LinkedIn or GitHub links at the bottom of the page!";
      } else if (userMessage.includes("resume") || userMessage.includes("cv")) {
        aiResponse = "You can view and download his resume by clicking the 'Resume' button in the navigation bar or scrolling to the bottom of the page.";
      } else if (userMessage.includes("experience")) {
        aiResponse = "Rahul has practical experience building full-stack applications with a focus on seamless user interfaces and robust backends.";
      }

      setMessages(prev => [...prev, { text: aiResponse, sender: "ai" }]);
      setIsTyping(false);
    }, 1200);
  };

  // ✅ FIX #5: Replaced deprecated onKeyPress with onKeyDown
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <>
      <div style={styles.floatingBtnContainer}>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(!isOpen)}
          style={styles.chatButton}
          aria-label="Open AI Assistant"
        >
          {isOpen ? <BsX size={28} /> : <BsChatDotsFill size={24} />}
        </motion.button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            style={styles.chatWindow}
          >
            <div style={styles.chatHeader}>
              <div style={styles.headerTitle}>
                <span style={styles.onlineDot}></span> AI Assistant
              </div>
              <button onClick={() => setIsOpen(false)} style={styles.closeButton}>
                <BsX size={20} />
              </button>
            </div>

            <div style={styles.chatBody}>
              {messages.map((msg, index) => (
                <div
                  key={index}
                  style={{
                    ...styles.messageContainer,
                    justifyContent: msg.sender === "user" ? "flex-end" : "flex-start",
                  }}
                >
                  <div
                    style={{
                      ...styles.messageBubble,
                      background: msg.sender === "user" ? "linear-gradient(135deg, #c770f0, #8a49a8)" : "rgba(255, 255, 255, 0.1)",
                      color: "#fff",
                      borderBottomRightRadius: msg.sender === "user" ? "4px" : "16px",
                      borderBottomLeftRadius: msg.sender === "ai" ? "4px" : "16px",
                    }}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div style={{ ...styles.messageContainer, justifyContent: "flex-start" }}>
                  <div style={{ ...styles.messageBubble, background: "rgba(255, 255, 255, 0.1)", padding: "12px 16px" }}>
                    <motion.div style={styles.typingIndicator}>
                      <motion.span animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} style={styles.dot} />
                      <motion.span animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} style={styles.dot} />
                      <motion.span animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} style={styles.dot} />
                    </motion.div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div style={styles.chatFooter}>
              <input
                type="text"
                placeholder="Ask something..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                style={styles.input}
              />
              <button onClick={handleSend} style={styles.sendButton} aria-label="Send message">
                <BsSendFill size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const styles = {
  floatingBtnContainer: {
    position: "fixed",
    bottom: "30px",
    right: "30px",
    zIndex: 9999,
  },
  chatButton: {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #c770f0, #8a49a8)",
    border: "none",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 8px 25px rgba(199, 112, 240, 0.5)",
    cursor: "pointer",
    outline: "none",
  },
  chatWindow: {
    position: "fixed",
    bottom: "100px",
    right: "30px",
    width: "350px",
    height: "500px",
    background: "rgba(12, 8, 24, 0.85)",
    backdropFilter: "blur(15px)",
    WebkitBackdropFilter: "blur(15px)",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    borderRadius: "20px",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    boxShadow: "0 10px 40px rgba(0, 0, 0, 0.5), 0 0 20px rgba(199, 112, 240, 0.2)",
    zIndex: 9998,
  },
  chatHeader: {
    padding: "15px 20px",
    background: "rgba(255, 255, 255, 0.05)",
    borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    color: "#fff",
    fontSize: "1rem",
    fontWeight: "600",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  onlineDot: {
    width: "10px",
    height: "10px",
    backgroundColor: "#4caf50",
    borderRadius: "50%",
    boxShadow: "0 0 8px #4caf50",
  },
  closeButton: {
    background: "transparent",
    border: "none",
    color: "rgba(255, 255, 255, 0.6)",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  chatBody: {
    flex: 1,
    padding: "20px",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    scrollBehavior: "smooth",
  },
  messageContainer: {
    display: "flex",
    width: "100%",
  },
  messageBubble: {
    maxWidth: "85%",
    padding: "12px 16px",
    borderRadius: "16px",
    fontSize: "0.95rem",
    lineHeight: "1.4",
    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
  },
  typingIndicator: {
    display: "flex",
    gap: "4px",
    alignItems: "center",
  },
  dot: {
    width: "6px",
    height: "6px",
    backgroundColor: "rgba(255, 255, 255, 0.7)",
    borderRadius: "50%",
  },
  chatFooter: {
    padding: "15px",
    background: "rgba(0, 0, 0, 0.2)",
    borderTop: "1px solid rgba(255, 255, 255, 0.1)",
    display: "flex",
    gap: "10px",
  },
  input: {
    flex: 1,
    background: "rgba(255, 255, 255, 0.05)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    borderRadius: "20px",
    padding: "10px 15px",
    color: "#fff",
    fontSize: "0.95rem",
    outline: "none",
  },
  sendButton: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #c770f0, #8a49a8)",
    border: "none",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
  }
};

export default AIAssistant;
