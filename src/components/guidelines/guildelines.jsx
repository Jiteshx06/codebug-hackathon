import React, { useEffect } from "react";
import "./guidelines.css";
import { motion } from "framer-motion";
import PageWrapper from "../ui/PageWrapper";

const guidelines = () => {
  useEffect(() => {
    document.title = "Guidelines";
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 50, damping: 15 },
    },
  };

  const guidelinePoints = [
    {
      title: "Team Structure",
      icon: "👥",
      points: [
        "The teams should have exactly 4 members.",
        "Code of conduct is strictly monitored. Uncivilized behavior leads to immediate team disqualification. 🚫"
      ]
    },
    {
      title: "Deadlines",
      icon: "⏰",
      points: [
        "Last date for team registration: 16th February 2025.",
        "Last date for Round 1 submission: 24th February 2025.",
        "PPT submission deadline: 20th Feb 2025."
      ]
    },
    {
      title: "Project Rules",
      icon: "🚀",
      points: [
        "The project must be unique and unpublished in any journals or competitions.",
        "Technical and physical requirements must be brought by the team. No assistance provided. ⚙️"
      ]
    },
    {
      title: "Rounds & Fees",
      icon: "🏆",
      points: [
        "Round 1: Offline presentation (7 min present + 3 min Q&A). Free for registered teams.",
        "Top 10 teams shortlisted for Round 2. Participation fee: ₹500 per team.",
        "Shortlisted teams announced via email."
      ]
    },
    {
      title: "The Finale",
      icon: "📍",
      points: [
        "Finale held at Sahyog College, Thane (near Talavpali).",
        "Teams must present clearly and organized. 🗣️",
        "Bring your own extension boads. Network will be provided. 🔌"
      ]
    }
  ];

  return (
    <PageWrapper className="pt-24 pb-12 min-h-screen">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl text-[#ce4df0] font-['Press_Start_2P'] drop-shadow-[4px_4px_0_#5c6eea] mb-4">
            MISSION GUIDELINES
          </h1>
          <p className="text-[#a9e93f] font-['VT323'] text-xl md:text-2xl tracking-widest uppercase">
            // Read Carefully Before Proceeding
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {guidelinePoints.map((section, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-[#0b0b1e]/80 backdrop-blur-md border border-[#5c6eea] p-6 lg:p-8 relative group hover:border-[#a9e93f] transition-all duration-300 shadow-[0_4px_20px_rgba(92,110,234,0.15)] hover:shadow-[0_8px_30px_rgba(169,233,63,0.2)]"
            >
              {/* Pixel Corners */}
              <div className="absolute top-0 left-0 w-2 h-2 bg-[#5c6eea] group-hover:bg-[#a9e93f] transition-colors" />
              <div className="absolute top-0 right-0 w-2 h-2 bg-[#5c6eea] group-hover:bg-[#a9e93f] transition-colors" />
              <div className="absolute bottom-0 left-0 w-2 h-2 bg-[#5c6eea] group-hover:bg-[#a9e93f] transition-colors" />
              <div className="absolute bottom-0 right-0 w-2 h-2 bg-[#5c6eea] group-hover:bg-[#a9e93f] transition-colors" />

              <div className="flex items-center gap-4 mb-6 border-b border-white/10 pb-4">
                <span className="text-3xl filter drop-shadow-md">{section.icon}</span>
                <h2 className="text-2xl text-white font-['VT323'] tracking-wide group-hover:text-[#a9e93f] transition-colors">
                  {section.title}
                </h2>
              </div>

              <ul className="space-y-4">
                {section.points.map((point, idx) => (
                  <li key={idx} className="flex gap-3 text-[#e0e0e0] font-['Outfit'] text-md leading-relaxed">
                    <span className="text-[#ce4df0] mt-1.5 text-xs">➤</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </PageWrapper>
  );
};

export default guidelines;
