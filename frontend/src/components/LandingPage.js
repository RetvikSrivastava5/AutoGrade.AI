import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ReactTyped } from "react-typed";
import "./style1.css";
import projectImg from "../components/project.jpeg";
import uitImage from "./uit.png";

const Home = () => {
  useEffect(() => {
    /* ================= Spline Loader ================= */
    const script = document.createElement("script");
    script.type = "module";
    script.src =
      "https://unpkg.com/@splinetool/viewer@1.12.18/build/spline-viewer.js";
    document.body.appendChild(script);

    /* ================= Fade In On Scroll ================= */
    const sections = document.querySelectorAll(".fade-section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    sections.forEach((section) => observer.observe(section));

    /* ================= 3D Tilt Effect ================= */
    const card = document.querySelector(".glass");

    const handleMouseMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const rotateX = ((y / rect.height) - 0.5) * 15;
      const rotateY = ((x / rect.width) - 0.5) * -15;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    const handleMouseLeave = () => {
      card.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    };

    if (card) {
      card.addEventListener("mousemove", handleMouseMove);
      card.addEventListener("mouseleave", handleMouseLeave);
    }

    /* ================= Cursor Glow Effect ================= */
    const glow = document.createElement("div");
    glow.className = "cursor-glow";
    document.body.appendChild(glow);

    const moveGlow = (e) => {
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
    };

    window.addEventListener("mousemove", moveGlow);

    /* ================= CLEANUP ================= */
    return () => {
      document.body.removeChild(script);
      sections.forEach((section) => observer.unobserve(section));

      if (card) {
        card.removeEventListener("mousemove", handleMouseMove);
        card.removeEventListener("mouseleave", handleMouseLeave);
      }

      window.removeEventListener("mousemove", moveGlow);
      document.body.removeChild(glow);
    };
  }, []);

  return (
    <>
      <img className="image-project" src={projectImg} alt="project" />
      <div className="layer-blur"></div>

      <div className="container">
        <main>
          <header>
            <h1 className="logo">AutoGrade.AI</h1>

            <nav>
              <Link to="/">Home</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/about">About</Link>
              <Link to="/features">Features</Link>
            </nav>

            <Link to="/login" className="btn-signing">
              Login
            </Link>
          </header>

          <div className="content">
            <div className="tag-box">
              <div className="tag">Introducing</div>
            </div>

            <h1>ABOUT US</h1>

            <p className="description">
              A College ERP system is an integrated digital platform that
              manages and automates academic, administrative, and financial
              processes of an educational institution.
            </p>

            <div className="buttons">
              <Link to="/documents" className="btn-get-started">
                Document &gt;
              </Link>

              <Link to="/login" className="btn-signing-main">
                Login &gt;
              </Link>
            </div>
          </div>
        </main>

        <spline-viewer
          className="brain"
          url="https://prod.spline.design/gFbFLQ89GeuLNTCh/scene.splinecode"
        ></spline-viewer>
      </div>

      {/* ===== PREMIUM PARALLAX SECTION ===== */}
      <section
        className="parallax fade-section"
        style={{
          backgroundImage: `url(${uitImage})`,
          position: "relative",
        }}
      >
        <div className="particles"></div>

        <div className="parallax-content glass">
          <h1>
            <ReactTyped
              strings={[
                "Smart College Management System",
                "Automating Campus Life",
                "Empowering Digital Education",
              ]}
              typeSpeed={60}
              backSpeed={40}
              loop
            />
          </h1>

          <h3>
            Automating Administration • Empowering Students • Simplifying Campus
            Life
          </h3>

          <p>
            Manage admissions, attendance, faculty, exams, and student records —
            all in one intelligent platform designed for modern institutions.
          </p>

          <div className="buttons">
            <Link to="/login" className="btn-signing-main">
              Get Started
            </Link>

            <Link to="/about" className="btn-get-started">
              Learn More
            </Link>
          </div>

          <div className="scroll-indicator">
            ↓ Scroll Down
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;