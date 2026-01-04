import React, { useEffect } from "react";
import ReactGA from "react-ga";
import { motion } from "framer-motion";
import PageWrapper from "../ui/PageWrapper";
import "./about.css"; // Keeping original CSS for specific utility classes if needed, though we override most with Tailwind

const About = () => {
  const handleWebClicks = (webLink) => {
    ReactGA.event({
      category: "Button",
      action: "click",
      label: webLink,
    });
    window.open(webLink, "_blank");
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
    <PageWrapper className="pt-24 pb-12">
      <div id="about" className="parent-about w-full max-w-[90%] mx-auto flex flex-col gap-20">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="about-title text-[40px] md:text-[60px] text-[#ce4df0] text-center font-['Press_Start_2P'] drop-shadow-[4px_4px_0_#5c6eea]"
        >
          About Us
        </motion.h1>

        {/* Section 1: About Hackathon */}
        <div className="foundation flex flex-col md:flex-row items-center gap-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideRight}
            className="foundation-title flex-1 text-right md:text-right"
          >
            <h2 className="text-2xl md:text-4xl text-[#a9e93f] font-['Press_Start_2P'] border-b-4 border-[#ce4df0] inline-block pb-2 mb-4">
              ABOUT HACKATHON
            </h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideLeft}
            className="foundation-description flex-[2] bg-[#0b0b1e]/90 border-2 border-[#5c6eea] p-6 shadow-[4px_4px_0_#ce4df0]"
          >
            <p className="text-[#f5deb3] font-['VT323'] text-xl md:text-2xl leading-relaxed tracking-wide text-justify">
              Sahyog College organizes CodeBug Hackathon, a competitive coding and
              development event where students showcase their problem-solving skills,
              creativity, and teamwork. Participants collaborate to build
              innovative tech solutions within a set timeframe, competing for
              prizes and recognition. The event fosters learning, networking, and
              hands-on experience in real-world coding challenges.
            </p>
          </motion.div>
        </div>

        {/* Section 2: About Us (Link) */}
        <div className="srmvec flex flex-col md:flex-row-reverse items-center gap-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideLeft}
            className="about-srmvec-title flex-1 text-left"
            onClick={() => handleWebClicks("https://sahyogcollege.com/")}
          >
            <h2 className="text-2xl md:text-4xl text-[#ce4df0] font-['Press_Start_2P'] border-b-4 border-[#a9e93f] inline-block pb-2 mb-4 cursor-pointer hover:scale-105 transition-transform">
              ABOUT US ↗
            </h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideRight}
            className="about-srmvec-description flex-[2] bg-[#0b0b1e]/90 border-2 border-[#5c6eea] p-6 shadow-[-4px_4px_0_#a9e93f]"
          >
            <p className="text-[#f5deb3] font-['VT323'] text-xl md:text-2xl leading-relaxed tracking-wide text-justify">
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
            </p>
          </motion.div>
        </div>

        {/* Section 3: About College */}
        <div className="csi flex flex-col md:flex-row items-center gap-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideRight}
            className="about-csi-title flex-1 text-right"
          >
            <h2 className="text-2xl md:text-4xl text-[#a9e93f] font-['Press_Start_2P'] border-b-4 border-[#ce4df0] inline-block pb-2 mb-4">
              ABOUT COLLEGE
            </h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideLeft}
            className="about-csi-description flex-[2] bg-[#0b0b1e]/90 border-2 border-[#5c6eea] p-6 shadow-[4px_4px_0_#ce4df0]"
          >
            <p className="text-[#f5deb3] font-['VT323'] text-xl md:text-2xl leading-relaxed tracking-wide text-justify">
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
            </p>
          </motion.div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default About;
