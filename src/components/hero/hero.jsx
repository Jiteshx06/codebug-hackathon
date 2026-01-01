import "./hero.css";
import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import ReactGA from "react-ga";
import KeyboardDoubleArrowRightSharpIcon from "@mui/icons-material/KeyboardDoubleArrowRightSharp";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import VanillaTilt from "vanilla-tilt";
import Agenda from "./agenda";
import Schedule from "./schedule";
import Sponsors from "./sponsors";
import Coordinators from "./coordinators"; // Importing the new component
import PixelSnow from "../ui/PixelSnow";
import { Footer } from "../";
import { ReactComponent as Calender } from "../../assets/calender.svg";
import { ReactComponent as Info } from "../../assets/info.svg";
import { ReactComponent as Location } from "../../assets/location.svg";
import { ReactComponent as ArrowRightWhite } from "../../assets/arrow-right-white.svg";
import { ReactComponent as ArrowRightBlack } from "../../assets/arrow-right-black.svg";

const Hero = () => {
  const navigate = useNavigate();
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);

  const handleRegisterClick = () => {
    ReactGA.event({
      category: "Button",
      action: "click",
      label: "register",
    });
    navigate("/register");
  };
  const handleCardClicks = (card) => {
    ReactGA.event({
      category: "Button",
      action: "click",
      label: `${card}`,
    });
    window.open(`${card}`, "_self");
  };
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const handleCountdown = () => {
    const countDate = new Date("februray 28, 2026 10:00:00").getTime();
    const now = new Date().getTime();
    const diff = countDate - now;

    if (diff < 0) return;

    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;

    var textDay = Math.floor(diff / day);
    var textHour = Math.floor((diff % day) / hour);
    var textMinute = Math.floor((diff % hour) / minute);
    var textSecond = Math.floor((diff % minute) / second);

    const pad = (num) => num.toString().padStart(2, "0");

    setCountdown({
      days: pad(textDay),
      hours: pad(textHour),
      minutes: pad(textMinute),
      seconds: pad(textSecond),
    });
  };

  useEffect(() => {
    const tilt = VanillaTilt.init(
      document.querySelectorAll(".anim"),
      {
        max: 10,
        speed: 400,
      },
      []
    );
    const interval = setInterval(() => handleCountdown(), 1000);
    return () => {
      clearInterval(interval);
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    <React.Fragment>
      <div className="parent_hero overflow-hidden relative">
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: -1,
          }}
        >
          <PixelSnow color="#5c6eea" />
        </div>

        {/* Decorative GIFs */}
        <img
          src="/gifs/rabbit.gif"
          alt="Pixel Rabbit"
          style={{
            position: 'absolute',
            top: '8%',
            left: '25%',
            width: '150px',
            zIndex: 10,
            imageRendering: 'pixelated',
            transform: 'scaleX(-1)'
          }}
        />



        <div className="tag-hero-mobile" style={{ opacity: 0, pointerEvents: 'none' }}>
          <img
            src="/images/codebug.jpg"
            alt="codebug logo"
            width="40vw"
            className="hero-srm-logo"
          />
          <div className="tag">
            <div></div>
            Sahyog College
          </div>
          <img
            src="/images/sayog.png"
            alt="sahyog logo"
            width="60vw"
            className="hero-srmvec-logo"
          />
        </div>

        {/* ----------------------- Page 1 ------------------------- */}
        <section className="column relative z-10">
          <div className="left_side">
            <motion.div
              style={{ y: y1 }}
              className="curve absolute z-[-1]"
            ></motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="title1"
            >
              <motion.span variants={itemVariants} className="hackathon">
                {"CODEBUG Hackathon"}
              </motion.span>
              <br />
              <motion.p variants={itemVariants} className="description">
                Inter-College <span> 16 hour Hackathon </span>
                showcasing innovative solutions
                <br /> and tech talents from across the country
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ delay: 0.5, type: "spring" }}
              className="register_now"
              onClick={handleRegisterClick}
            >
              <div>
                <a>REGISTER NOW </a>
              </div>
              <div>
                <KeyboardDoubleArrowRightSharpIcon style={{ fontSize: 35 }} />
              </div>
            </motion.div>

            <div className="countdown-main">
              <div className="countdown anim">
                <div className="day-card anim">
                  <h3 className="day">{countdown.days}</h3>
                  <h3>Days</h3>
                </div>
                <div className="sep">:</div>
                <div className="hour-card anim">
                  <h3 className="hours">{countdown.hours}</h3>
                  <h3>Hours</h3>
                </div>
                <div className="sep">:</div>
                <div className="min-card anim">
                  <h3 className="minutes">{countdown.minutes}</h3>
                  <h3>Minutes</h3>
                </div>
                <div className="sep">:</div>
                <div className="sec-card anim">
                  <h3 className="seconds">{countdown.seconds}</h3>
                  <h3>Seconds</h3>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="right_side"
          >
            {/* -------------------------- Column 1 * ---------------------------------- */}

            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              className="col1"
            >
              <h3 className="text">
                <div>
                  <div>
                    <div> 8</div> <div> th</div>{" "}
                  </div>{" "}
                  September
                </div>
                <Calender className="calender-icon" />
              </h3>
              <p
                className="text2"
                onClick={() => handleCardClicks("/guidelines")}
              >
                Guidelines <ArrowRightWhite className="arrow-right-icon" />
              </p>
              <p className="text3" onClick={() => handleCardClicks("/events")}>
                Events <ArrowRightWhite className="arrow-right-icon" />
              </p>
            </motion.div>

            {/* -------------------------- Column 2 * ---------------------------------- */}
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              className="col2"
            >
              <h3 className="text4">
                Information Details <Info className="info-icon" />
              </h3>
              <p className="text5" onClick={() => handleCardClicks("/about")}>
                About
                <ArrowRightWhite className="arrow-right-icon" />
              </p>
              <p className="text6" onClick={() => handleCardClicks("/judges")}>
                Judge Panel
                <ArrowRightWhite className="arrow-right-icon" />
              </p>
            </motion.div>
            {/* -------------------------- Column 3 * ---------------------------------- */}
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              className="col3"
            >
              <div className="flex justify-items-start">
                <h3 className="text7">Problem Statements</h3>
              </div>
              <p className="text8" onClick={() => handleCardClicks("/set1")}>
                Collection 1 <ArrowRightBlack className="arrow-right-icon" />
              </p>
              <p className="text9" onClick={() => handleCardClicks("/set2")}>
                Collection 2 <ArrowRightBlack className="arrow-right-icon" />
              </p>
            </motion.div>
            {/* -------------------------- Column 4  ---------------------------------- */}
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              className="col4"
              onClick={() =>
                window.open(
                  "https://www.google.com/maps/place/Sahyog+College+of+Hotel+%26+Tourism+Management+College+in+Thane+%7C+Tourism+%26+Aviation+Management+%7C+BA+Travel+%26+Tourism+College/@19.1944192,72.9751948,828m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3be7b93b00000001:0xdb2b2d6c931de5d4!8m2!3d19.1944142!4d72.9777697!16s%2Fg%2F11t_ltm3f1?entry=tts&g_ep=EgoyMDI1MDEyOS4xIPu8ASoASAFQAw%3D%3D"
                )
              }
            >
              <h3 className="text10">
                Venue <Location className="location-icon" />
              </h3>
              <div className="flex flex-col ">
                <p className="text-white pt-[2vh] text-[1vw] venue-text-mobile">
                  Sahyog College of Management Studies
                </p>
                <div className="round"></div>
              </div>
            </motion.div>
            {/* -------------------------- Column 5  ---------------------------------- */}
            <div className="col5 "></div>
            {/* -------------------------- Column 6  ---------------------------------- */}
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              className="col6"
            >
              <h3 className="text13">
                Organized By
                <div className="flex justify-center items-center gap-1"></div>
              </h3>
              <div className="flex items-start justify-between flex-col">
                <p className="text14">Sahyog College</p>
                <p className="text15">Cultural Committee</p>
                <div className="round2"></div>
              </div>
            </motion.div>
          </motion.div>
        </section>
        {/* -------------------------- Page 2 -------------------------- */}
      </div>
      <div className="content-background">
        <Agenda />
        <div className="bg-sep"></div>
        <Schedule />
        <div className="bg-sep"></div>
        <Sponsors />
        <div className="bg-sep"></div>
        <Footer />
      </div>
    </React.Fragment>
  );
};

export default Hero;
