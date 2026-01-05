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

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  return (
    <PageWrapper className="pt-24 pb-12 min-h-screen">
      <div id="about" className="w-full max-w-7xl mx-auto px-4 md:px-8 space-y-20">

        {/* Header Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="text-center space-y-4"
        >
          <h1 className="text-4xl md:text-6xl text-[#ce4df0] font-['Press_Start_2P'] drop-shadow-[4px_4px_0_#5c6eea]">
            WHO WE ARE
          </h1>
          <div className="w-24 h-1 bg-[#a9e93f] mx-auto mt-6" />
        </motion.div>

        {/* Content Grid */}
        <motion.div
          className="grid grid-cols-1 gap-16 md:gap-24"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >

          {/* About Hackathon - Left Image/Content Style */}
          <motion.div variants={fadeIn} className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#ce4df0] to-[#5c6eea] rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative bg-[#0b0b1e]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12 overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <svg width="100" height="100" viewBox="0 0 24 24" fill="white"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
              </div>

              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-1 space-y-6">
                  <h2 className="text-2xl md:text-3xl text-[#a9e93f] font-['Press_Start_2P'] leading-tight">
                    <span className="text-white text-lg block mb-2 font-['VT323']">01. THE EVENT</span>
                    CODEBUG HACKATHON
                  </h2>
                  <p className="text-[#e0e0e0] font-['Outfit'] text-lg md:text-xl leading-relaxed">
                    CodeBug is not just a hackathon; it's a crucible for innovation. Organized by Sahyog College, this competitive coding marathon brings together the brightest minds to solve real-world problems. Participants collaborate, ideate, and build robust tech solutions within a high-pressure timeframe, fostering teamwork and technical excellence.
                  </p>
                </div>
                <div className="flex-shrink-0 w-full md:w-1/3 h-64 bg-black/50 rounded-xl border border-[#a9e93f]/30 flex items-center justify-center relative overflow-hidden group-hover:border-[#a9e93f] transition-colors">
                  <div className="absolute inset-0 bg-[url('/images/topography.svg')] opacity-20 bg-repeat"></div>
                  <span className="text-6xl">🚀</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* About Us - Right Image/Content Style */}
          <motion.div variants={fadeIn} className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-l from-[#a9e93f] to-[#5c6eea] rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative bg-[#0b0b1e]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12 overflow-hidden">
              <div className="absolute top-0 left-0 p-4 opacity-10 transform scale-x-[-1]">
                <svg width="100" height="100" viewBox="0 0 24 24" fill="white"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
              </div>

              <div className="flex flex-col md:flex-row-reverse gap-8 items-start">
                <div className="flex-1 space-y-6 text-right">
                  <h2
                    className="text-2xl md:text-3xl text-[#ce4df0] font-['Press_Start_2P'] leading-tight cursor-pointer hover:underline decoration-2 underline-offset-8"
                    onClick={() => handleWebClicks("https://sahyogcollege.com/")}
                  >
                    <span className="text-white text-lg block mb-2 font-['VT323']">02. THE ORGANIZERS</span>
                    SAHYOG COLLEGE ↗
                  </h2>
                  <p className="text-[#e0e0e0] font-['Outfit'] text-lg md:text-xl leading-relaxed">
                    Sahyog College of Management Studies is a premier institution in Thane, dedicated to excellence in IT, Hospitality, and Business Management. With top-tier infrastructure, research-oriented faculty, and a legacy of successful almuni worldwide, we empower students to become industry leaders.
                  </p>
                </div>
                <div className="flex-shrink-0 w-full md:w-1/3 h-64 bg-black/50 rounded-xl border border-[#ce4df0]/30 flex items-center justify-center relative overflow-hidden group-hover:border-[#ce4df0] transition-colors">
                  <div className="absolute inset-0 bg-[url('/images/topography.svg')] opacity-20 bg-repeat"></div>
                  <span className="text-6xl">🏛️</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* About IQAC - Centered */}
          <motion.div variants={fadeIn} className="relative group max-w-4xl mx-auto w-full">
            <div className="absolute -inset-1 bg-gradient-to-t from-[#ce4df0] via-[#5c6eea] to-[#a9e93f] rounded-2xl blur opacity-15 group-hover:opacity-30 transition duration-1000"></div>
            <div className="relative bg-[#0b0b1e]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12 text-center">
              <h2 className="text-2xl md:text-3xl text-white font-['Press_Start_2P'] mb-8">
                <span className="text-[#a9e93f]">03.</span> IQAC VISION
              </h2>
              <p className="text-[#f5deb3] font-['Outfit'] text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
                The Internal Quality Assurance Cell (IQAC) is the catalyst for our academic excellence. We strive to institutionalize quality, foster coordination, and set new benchmarks in education. Our mission is to build a platform where students can showcase their best talents and contribute significantly to nation-building.
              </p>
              <div className="mt-8 flex justify-center gap-2">
                <div className="w-2 h-2 bg-[#ce4df0] rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                <div className="w-2 h-2 bg-[#5c6eea] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-[#a9e93f] rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </PageWrapper>
  );
};

export default About;
