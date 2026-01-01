import React, { useEffect, useRef, useState } from "react";
import Lottie from "lottie-react";
import "./agenda.css";
import animationData from "../../assets/mic.json";

const section2 = () => {
  useEffect(() => {
    const callback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (entry.target.id == "agenda-left")
            entry.target.classList.add("agendaScrollAnimateLeft");
          if (entry.target.id == "agenda-right")
            entry.target.classList.add("agendaScrollAnimateRight");
        }
      });
    };

    const options = {
      threshold: 0.5,
    };
    const observer = new IntersectionObserver(callback, options);
    const divs = document.querySelectorAll(
      ".about-vision-title,.about-vision-description,.about-mission-title,.about-mission-description"
    );
    divs.forEach((div) => observer.observe(div));
  });

  const ref = useRef();
  return (
    <React.Fragment>
      <div className="section2">
        <div className="agenda" id="agenda">
          <div className="title2" style={{ position: 'relative' }}>
            <img src="/images/rrr.webp" alt="arrow-logo" />
            <h1 className="title-name">Agenda</h1>
            <img
              src="/gifs/owl.gif"
              alt="Pixel Owl"
              style={{
                position: 'absolute',
                top: '40px',
                right: '-5px',
                width: '150px',
                imageRendering: 'pixelated',
                transform: 'scaleX(-1)'
              }}
            />
          </div>
          <div className="agenda-cards-row">
            <div className="agenda-card">
              <div className="agenda-card-title">What is CodeBug?</div>
              <div className="agenda-card-text">
                A hackathon is an event where individuals or teams come together
                to collaboratively work on solving specific problems or challenges
                within a limited timeframe, usually ranging from a few hours to a
                couple of days. It is a great platform for programmers, designers,
                entrepreneurs, and other creative minds to showcase their skills,
                creativity, and problem-solving abilities.
              </div>
            </div>
            <div className="agenda-card">
              <div className="agenda-card-title">Vision</div>
              <div className="agenda-card-text">
                Empowering Innovators to Transform Tomorrow. Our hackathon envisions
                a world where creative minds converge to tackle pressing challenges,
                forging solutions that redefine possibilities. Through dynamic
                collaboration, cutting-edge technology, and unwavering determination,
                we ignite a spark that sparks real change. Join us to hack a brighter
                future.
              </div>
            </div>
            <div className="agenda-card">
              <div className="agenda-card-title">Mission</div>
              <div className="agenda-card-text">
                Fueling innovation, our hackathon is a nexus of minds reimagining
                solutions for a dynamic world. Through tech-driven teamwork, we
                catalyze change, pushing boundaries and shaping the future. Join
                us to ideate, collaborate, and leave an indelible mark on the
                tapestry of progress.
              </div>
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default section2;
