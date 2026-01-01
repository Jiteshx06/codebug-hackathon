import React from "react";
import { motion } from "framer-motion";
import "./agenda.css";

const Agenda = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Stagger effect
      },
    },
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <React.Fragment>
      <div className="section2">
        <div className="agenda" id="agenda">
          <div className="title2" style={{ position: "relative" }}>
            <img src="/images/rrr.webp" alt="arrow-logo" />
            <h1 className="title-name">Agenda</h1>
            <img
              src="/gifs/owl.gif"
              alt="Pixel Owl"
              style={{
                position: "absolute",
                top: "40px",
                right: "-5px",
                width: "150px",
                imageRendering: "pixelated",
                transform: "scaleX(-1)",
              }}
            />
          </div>

          <motion.div
            className="agenda-cards-row"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div
              className="agenda-card"
              variants={cardVariants}
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
            >
              <div className="agenda-card-title">What is CodeBug?</div>
              <div className="agenda-card-text">
                A hackathon is an event where individuals or teams come together
                to collaboratively work on solving specific problems or challenges
                within a limited timeframe, usually ranging from a few hours to a
                couple of days. It is a great platform for programmers, designers,
                entrepreneurs, and other creative minds to showcase their skills,
                creativity, and problem-solving abilities.
              </div>
            </motion.div>

            <motion.div
              className="agenda-card"
              variants={cardVariants}
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
            >
              <div className="agenda-card-title">Vision</div>
              <div className="agenda-card-text">
                Empowering Innovators to Transform Tomorrow. Our hackathon envisions
                a world where creative minds converge to tackle pressing challenges,
                forging solutions that redefine possibilities. Through dynamic
                collaboration, cutting-edge technology, and unwavering determination,
                we ignite a spark that sparks real change. Join us to hack a brighter
                future.
              </div>
            </motion.div>

            <motion.div
              className="agenda-card"
              variants={cardVariants}
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
            >
              <div className="agenda-card-title">Mission</div>
              <div className="agenda-card-text">
                Fueling innovation, our hackathon is a nexus of minds reimagining
                solutions for a dynamic world. Through tech-driven teamwork, we
                catalyze change, pushing boundaries and shaping the future. Join
                us to ideate, collaborate, and leave an indelible mark on the
                tapestry of progress.
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default Agenda;
