import React, { useEffect } from "react";
import ReactGA from "react-ga";
import { motion } from "framer-motion";
import "./about.css";

const About = () => {
  const handleWebClicks = (webLink) => {
    ReactGA.event({
      category: "Button",
      action: "click",
      label: webLink,
    });
    window.open(webLink);
  };

  useEffect(() => {
    document.title = "About Us";
  }, []);

  const slideLeft = {
    hidden: { x: -100, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.8, type: "spring", bounce: 0.4 },
    },
  };

  const slideRight = {
    hidden: { x: 100, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.8, type: "spring", bounce: 0.4 },
    },
  };

  return (
    <React.Fragment>
      <div id="about" className="parent-about overflow-x-hidden">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="about-title"
        >
          About Us
        </motion.h1>

        <div className="foundation">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideRight}
            className="foundation-title"
          >
            ABOUT HACKATHON
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideLeft}
            className="foundation-description"
          >
            Sahyog College organizes CodeBug Hackathon, a competitive coding and
            development event where students showcase their problem-solving skills,
            creativity, and teamwork. Participants collaborate to build
            innovative tech solutions within a set timeframe, competing for
            prizes and recognition. The event fosters learning, networking, and
            hands-on experience in real-world coding challenges.
          </motion.div>
        </div>

        <div className="srmvec">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideLeft}
            className="about-srmvec-title"
            onClick={() => handleWebClicks("https://sahyogcollege.com/")}
          >
            ABOUT US
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideRight}
            className="about-srmvec-description"
          >
            Sahyog College of Management Studies is a leading Hospitality,
            Information Technology and Business Management College with over
            20,000 students graduated and today are successful professionals in
            their fields worldwide! Affiliated to the University of Mumbai
            University. • Excellent placement records in world-class hotels. •
            Academically inclined & research oriented & qualified faculty. •
            Well-equipped computer labs & library. • Centrally located in Thane
            vicinity. 10 minutes walking from the station. • Air-conditioned
            classrooms with comfortable seating & audio-visual aids. •
            Well-equipped kitchen for bakery & confectionary lab. • Awarded as
            Best 'Hotel Management College' in Thane city by Retail in thane
            (2018). • Sahyog College of Management Studies ranked 2nd, as the
            best College in Thane city in Digithane event, December 2018. • Top
            in Placement, Domestic and International.
          </motion.div>
        </div>
        <div className="csi">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideRight}
            className="about-csi-title"
          >
            ABOUT COLLEGE
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideLeft}
            className="about-csi-description"
          >
            IQAC Channelizes and encourages institutions to make efforts for
            academic excellence by internalizing and institutionalizing quality
            enhancement. It lays more emphasis on the participation and
            coordination among the constituents of an institution. Further, IQAC
            provides an opportunity for an institution to realize its strengths
            and weakness, along with opportunities and avenues. With the prime
            objective of Total Quality Management, IQAC enables the institution
            to constantly evaluate the performance, growth, and development, and
            to establish new benchmarks to scale up the excellence in quality
            education. Hence, our institute, through IQAC is trying to
            disseminate knowledge to the rural masses by providing a good
            academic and educational environment. True to our goal, we are
            working hard to inculcate social and civic responsibilities among
            the students, as well as to provide a platform for them, to display
            and utilize the best of their abilities and talent in nation-building.
            In this endeavor, IQAC plays the role of a 'Torch-Bearer'.
          </motion.div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default About;
