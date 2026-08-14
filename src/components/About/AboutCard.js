import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I'm <span className="purple">Rahul Yadav</span>{" "}
            from <span className="purple">Sohna, Gurugram</span>.
            <br />
            I am currently pursuing Bachelor of Technology (B.Tech) in{" "}
            <span className="purple">Computer Science Engineering</span> from{" "}
            <span className="purple">Apeejay Stya University</span>.
            <br />
            <br />
            I completed an internship with the{" "}
            <span className="purple">Government of NCT of Delhi</span>, where I
            contributed to a production-grade IT Employee Management System
            involving employee lifecycle management, multi-level approval
            workflows, authentication, authorization, and analytics dashboards.
            <br />
            <br />
            Outside of coding, I love engaging in activities that keep me
            creative and inspired:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Watching Cricket 🏏
            </li>
            {/* ✅ FIX #7: Restored Tech Blogs hobby */}
            <li className="about-activity">
              <ImPointRight /> Writing Tech Blogs ✍️
            </li>
            <li className="about-activity">
              <ImPointRight /> Traveling and Exploring New Places 🌍
            </li>
          </ul>

          {/* ✅ FIX #6 & #7: Replaced hardcoded color with CSS variable */}
          <p style={{ color: "var(--text-secondary)" }}>
            "Strive to build things that make a difference!"{" "}
          </p>
          <footer className="blockquote-footer">Rahul</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
