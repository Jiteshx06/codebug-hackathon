import React, { useEffect, useState } from "react";
import "./events.css";
import ReactGA from "react-ga";
import { motion, AnimatePresence } from "framer-motion";
import PageWrapper from "../ui/PageWrapper";

const events = () => {
  useEffect(() => {
    document.title = "Stages";
  }, []);

  const [activeStage, setActiveStage] = useState("1");

  const handleAbstract = () => {
    ReactGA.event({
      category: "Button",
      action: "click",
      label: `Abstract Reference Download`,
    });
    window.open("/docs/Abstract_Reference_Hackathon.pdf");
  };

  const handleStage = (stage) => {
    setActiveStage(stage);
    ReactGA.event({
      category: "Button",
      action: "click",
      label: `Events Stage-${stage}`,
    });
  };

  const getProgressWidth = () => {
    switch (activeStage) {
      case "1": return "0%";
      case "2": return "33%";
      case "3": return "66%";
      case "4": return "100%";
      default: return "0%";
    }
  };

  const stages = [
    { id: "1", label: "Stage 1" },
    { id: "2", label: "Stage 2" },
    { id: "3", label: "Stage 3" },
    { id: "4", label: "Stage 4" }
  ];

  return (
    <PageWrapper className="pt-24 pb-12 flex flex-col items-center justify-start min-h-screen">
      <div className="parent-events w-full max-w-6xl mx-auto px-4 flex flex-col gap-12">

        {/* Progress Bar Section */}
        <div className="events-progress-bar w-full max-w-4xl mx-auto relative mb-8">
          <div className="flex justify-between mb-4 relative z-20">
            {stages.map((stage) => (
              <motion.button
                key={stage.id}
                onClick={() => handleStage(stage.id)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`cursor-pointer font-['Press_Start_2P'] text-[10px] md:text-sm px-4 py-2 transition-colors duration-300
                                    ${activeStage === stage.id ? 'text-[#a9e93f] drop-shadow-[0_0_5px_#a9e93f]' : 'text-white/60 hover:text-white'}`}
              >
                {stage.label}
              </motion.button>
            ))}
          </div>

          <div className="h-2 bg-white/10 rounded-full relative overflow-hidden ring-1 ring-[#5c6eea]/30">
            <motion.div
              className="h-full bg-gradient-to-r from-[#5c6eea] to-[#ce4df0]"
              initial={{ width: "0%" }}
              animate={{ width: getProgressWidth() }}
              transition={{ type: "spring", stiffness: 50, damping: 15 }}
            />
          </div>
        </div>

        {/* Content Container */}
        <div className="events-container w-full min-h-[400px] relative perspective-1000">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage}
              initial={{ opacity: 0, x: 20, rotateY: -10 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              exit={{ opacity: 0, x: -20, rotateY: 10 }}
              transition={{ duration: 0.4 }}
              className="w-full bg-[#0b0b1e]/90 border-2 border-[#5c6eea] shadow-[4px_4px_0_#ce4df0] p-6 md:p-12 relative overflow-y-auto max-h-[60vh] md:max-h-none"
            >
              {/* Decorative Corner Pixel */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[#ce4df0]" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[#ce4df0]" />

              {activeStage === "1" && (
                <div className="space-y-6">
                  <h1 className="text-3xl md:text-4xl text-[#a9e93f] font-['Press_Start_2P'] mb-8 tracking-wide">Registration</h1>
                  <p className="font-['Outfit'] text-xl md:text-2xl text-white/90 leading-relaxed tracking-wide space-y-4">
                    🔗 Scan the QR in the poster or search sahyog-codebug-hackathon.vercel.app and register for the event.<br /><br />
                    1️⃣ It will redirect you to the respective registration form. Kindly fill in the requested details.<br /><br />
                    2️⃣ Our registration team will contact you further upon registration.<br /><br />
                    3️⃣ For any queries/issues, kindly check the contacts column for Point of Contact (POC).<br /><br />
                    4️⃣ Last date for registration is on or before the 16th of Feb 2025.<br /><br />
                    5️⃣ The first round is free for all the teams that register for the event.
                  </p>
                </div>
              )}

              {activeStage === "2" && (
                <div className="space-y-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <h1 className="text-3xl md:text-4xl text-[#a9e93f] font-['Press_Start_2P'] tracking-wide">PPT TEMPLATE</h1>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleAbstract}
                      className="bg-[#ce4df0] text-white font-['Outfit'] text-xl px-4 py-2 border-2 border-white shadow-[2px_2px_0_#fff] hover:bg-[#a9e93f] hover:text-black transition-colors"
                    >
                      📥 DOWNLOAD REFERENCE
                    </motion.button>
                  </div>
                  <p className="font-['Outfit'] text-xl md:text-2xl text-white/90 leading-relaxed tracking-wide">
                    📋 The problem statements are available on the home page, and it is provided at the bottom of this page as a PDF for downloading.<br /><br />
                    📝 The ppt format is given at the top right of this page as a PDF for downloading. Kindly download and use it for reference.<br /><br />
                    📄 ppt of the project must be submitted only in PDF file format.<br /><br />
                    ⏰ The last date for ppt submission is on or before the 20th of Feb 2025.
                  </p>
                </div>
              )}

              {activeStage === "3" && (
                <div className="space-y-6">
                  <h1 className="text-3xl md:text-4xl text-[#a9e93f] font-['Press_Start_2P'] mb-8 tracking-wide">Scrutinization</h1>
                  <p className="font-['Outfit'] text-xl md:text-2xl text-white/90 leading-relaxed tracking-wide">
                    🔍 The teams will be shortlisted by the judging panel on various criteria which includes the scope of the project, execution ideology, etc.<br /><br />
                    📢 The scrutinized/shortlisted teams for the final round of "CodeBug" will be announced on the 25th of Feb 2025.<br /><br />
                    💰 The Shortlisted team should proceed with their registration by completing the payment of Rs 500/- per team on or before 27th Feb 2025.<br /><br />
                    🔄 After the completion of payment, the registration team will assess you for the further procedures of the final round.
                  </p>
                </div>
              )}

              {activeStage === "4" && (
                <div className="space-y-6">
                  <h1 className="text-3xl md:text-4xl text-[#a9e93f] font-['Press_Start_2P'] mb-8 tracking-wide">The Grand Finale</h1>
                  <p className="font-['Outfit'] text-xl md:text-2xl text-white/90 leading-relaxed tracking-wide">
                    🎉 The commencement of the inaugural function is scheduled at 10:00 am on the 28th of Feb 2025.<br /><br />
                    ⏱️ The "CodeBug" event will begin at 11:00 am on the 28th of Feb 2025 and will wrap up at 5:00 pm on the 1st of March 2025.<br /><br />
                    🍔🍕 The breakfast and lunch for the 28th of Feb will be provided by the organizing committee to the participants.<br /><br />
                    🍳🍔 The breakfast and lunch for the 1st of March will be provided by the organizing committee to the participants.<br /><br />
                    🍪 Refreshments will be provided to all the participating teams at all feasible times by the organizing committee.<br /><br />
                    🏆 The event will be concluded with the announcement of the cash prize winners of the "CodeBug" event on the 1st of March 2025 by 5:00 pm.
                  </p>
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </PageWrapper>
  );
};

export default events;
