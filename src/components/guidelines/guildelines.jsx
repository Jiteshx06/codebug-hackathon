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
    <PageWrapper className="pt-24 pb-12">
      <div className="parent-guidelines flex flex-col items-center justify-center w-full max-w-[90%] mx-auto">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="guidelines-title text-[40px] md:text-[60px] text-[#ce4df0] mb-12 text-center font-['Press_Start_2P']"
          style={{ textShadow: "4px 4px 0px #5c6eea" }}
        >
          Guidelines
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="guidelines-container w-full flex flex-col md:flex-row gap-8 justify-center items-stretch"
        >
          {/* Left Column */}
          <motion.div variants={itemVariants} className="guidelines-card bg-[#0b0b1e] border-2 border-[#5c6eea] p-6 rounded-none shadow-[4px_4px_0_#ce4df0] flex-1 min-w-[300px]">
            <ul className="space-y-6 text-[#f5deb3] leading-relaxed text-[16px] md:text-[20px] font-['VT323'] tracking-wider list-none">
              <li>1. The teams should have 4 members</li>
              <li>2. The last date for team registration is 16th February 2025. ⏰🗓️</li>
              <li>3. The last date for Round 1 submission is 24th February 2025. 📄🗓️</li>
              <li>4. The project should be unique and shouldn't have ever been published in any other journals or competitions. 🚀🔍</li>
              <li>5. The first phase is an offline presentation round where students get 10 minutes—7 minutes for the presentation and 3 minutes for technical questions and Q&A. 💬🕒</li>
              <li>6. Code of conduct is strictly monitored, and any case of uncivilized behavior will result in the whole team's disqualification. 🚫🙅‍♂️❌</li>
            </ul>
          </motion.div>

          {/* Right Column */}
          <motion.div variants={itemVariants} className="guidelines-card bg-[#0b0b1e] border-2 border-[#5c6eea] p-6 rounded-none shadow-[4px_4px_0_#ce4df0] flex-1 min-w-[300px]">
            <ul className="space-y-6 text-[#f5deb3] leading-relaxed text-[16px] md:text-[20px] font-['VT323'] tracking-wider list-none">
              <li>8. The round 1 is completely free for all teams that have registered on or before the 16th February 2025. 🆓🗓️</li>
              <li>9. The shortlisted/scrutinized teams for the finale of "CodeBug" will be announced through email.</li>
              <li>10. Only the top 10 teams will be shortlisted for Round 2. A participation fee of ₹500 per team is required for this round. 📣🏁🕐</li>
              <li>11. The finale round will be offline and held at our Sahyog College Thane, jambhli naka near by talavpali, Thane Maharashtra. 🏛️📍</li>
              <li>13. Students have to bring there own extention board and Network will be provided to all teams prior to the commencement of the event. 🔌📝</li>
              <li>14. All technical and physical requirements for the projects should be brought by the team only, and no assistance will be provided in this case. ⚙️🛠️🚫</li>
              <li>15. Teams must present their projects in a clear and organized manner during the finale, ensuring effective communication of their ideas. 🗣️📊</li>
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </PageWrapper>
  );
};

export default guidelines;
