import React, { useEffect, useState } from "react";
import "./projects.css";
import ReactGA from "react-ga";
import { motion, AnimatePresence } from "framer-motion";
import PageWrapper from "../ui/PageWrapper";
import { ReactComponent as ArrowRightWhite } from "../../assets/arrow-right-white.svg";

const ProjectCard = ({ title, description, isOpen, onClick }) => {
  return (
    <motion.div
      layout
      onClick={onClick}
      className={`cursor-pointer overflow-hidden border-2 transition-all duration-300 relative
                ${isOpen
          ? 'border-[#ce4df0] bg-[#0b0b1e] shadow-[4px_4px_0_#ce4df0] col-span-1 md:col-span-2 row-span-2'
          : 'border-[#5c6eea] bg-[#0b0b1e]/60 hover:bg-[#0b0b1e] hover:shadow-[2px_2px_0_#5c6eea]'}
            `}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={!isOpen ? { scale: 1.02 } : {}}
    >
      <div className="p-6 flex flex-col h-full justify-between gap-4">
        <div className="flex justify-between items-start">
          <h2 className={`font-['Outfit'] uppercase tracking-wider leading-none transition-all duration-300
                        ${isOpen ? 'text-3xl text-[#a9e93f]' : 'text-2xl text-white'}`}>
            {title}
          </h2>
          <motion.div
            animate={{ rotate: isOpen ? 90 : 0 }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={isOpen ? "#a9e93f" : "#5c6eea"} strokeWidth="2" strokeLinecap="square">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </motion.div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="text-[#f5deb3] font-['Outfit'] text-xl leading-relaxed border-t border-white/10 pt-4"
            >
              {description}
            </motion.div>
          )}
        </AnimatePresence>

        {!isOpen && (
          <p className="text-white/40 font-['Outfit'] text-sm uppercase tracking-widest mt-2">
            Click to expand
          </p>
        )}
      </div>

      {/* Decorative Corner Pixel */}
      {isOpen && (
        <div className="absolute bottom-0 right-0 w-4 h-4 bg-[#ce4df0]" />
      )}
    </motion.div>
  );
};

const Set2 = () => {
  useEffect(() => {
    document.title = "Projects - Set 2";
  }, []);

  const [activeId, setActiveId] = useState(null);

  const handleCardClick = (id) => {
    ReactGA.event({
      category: "Button",
      action: "click",
      label: `Projects - set 2 - ${id}`,
    });
    setActiveId(activeId === id ? null : id);
  };

  const projects = [
    {
      id: 1,
      title: "Sustainable Urban Mobility",
      description: "Develop an application or system that addresses the challenges of urban transportation, promoting sustainable alternatives such as cycling, walking, or public transport."
    },
    {
      id: 2,
      title: "AI Healthcare Triage",
      description: "Create an AI-powered platform that can assess and prioritize patient symptoms to help healthcare professionals manage the patient load efficiently during emergencies."
    },
    {
      id: 3,
      title: "Inclusive Education Tool",
      description: "Design an educational tool or application that makes learning more accessible to differently-abled individuals or those with learning difficulties."
    },
    {
      id: 4,
      title: "Waste & Recycling Opt",
      description: "Develop an intelligent system that optimizes waste collection and recycling processes in urban areas, optimizing routes and incentivizing citizens."
    },
    {
      id: 5,
      title: "IoT Security Solution",
      description: "Build a security solution to protect Internet of Things (IoT) devices from potential threats and vulnerabilities, ensuring data privacy and integrity."
    },
    {
      id: 6,
      title: "Disaster Response Platform",
      description: "Create a platform that enhances disaster preparedness and response efforts, enabling efficient coordination between emergency responders and affected communities."
    },
    {
      id: 7,
      title: "Personalized Mental Health",
      description: "Design an app or service that offers personalized mental health support based on individual needs, providing resources and access to professional help."
    },
    {
      id: 8,
      title: "Fake News Detection",
      description: "Develop an AI system capable of detecting and classifying fake news articles or misinformation spread across social media, providing reliable fact-checking."
    },
    {
      id: 9,
      title: "Food Waste Reduction",
      description: "Create a solution that helps reduce food waste in households or businesses, such as a smart inventory system or a donation platform."
    },
    {
      id: 10,
      title: "Eco Smart Home",
      description: "Design a smart home automation system that minimizes energy consumption and promotes sustainable practices through intelligent control of appliances."
    },
    {
      id: 11,
      title: "Tech-Driven Education",
      description: "Create an innovative educational platform that offers personalized learning experiences, interactive content, and tools for virtual classrooms."
    },
    {
      id: 12,
      title: "MentalWellness App",
      description: "Develop a mental health app that provides users with resources for stress management, mindfulness exercises, and access to virtual therapy sessions."
    },
    {
      id: 13,
      title: "IoT Privacy Platform",
      description: "Build a security platform that safeguards IoT devices from cyber threats, ensuring data privacy and secure communication."
    },
    {
      id: 14,
      title: "Voice Prescription",
      description: "Design an app to write formatted prescriptions based on doctor dictation, ensuring HIPAA compliance and direct patient sharing."
    },
    {
      id: 15,
      title: "AI Crop Identifier",
      description: "Develop a mobile app that identifies crops from field photos, storing geolocation data for export or analysis."
    },
    {
      id: 16,
      title: "Portable RCS Measure",
      description: "Develop a portable Radar Cross Section measuring device capable of independent operation from multiple platforms (Ship, UAV, etc)."
    },
    {
      id: 17,
      title: "Interactive Learning",
      description: "Create an innovative educational platform that offers personalized learning experiences, interactive content, and tools for teachers."
    }
  ];

  return (
    <PageWrapper className="pt-24 pb-12">
      <div className="parent-software max-w-[90%] mx-auto flex flex-col gap-8">
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center"
        >
          <h1 className="text-[35px] md:text-[50px] text-[#ce4df0] font-['Press_Start_2P'] drop-shadow-[4px_4px_0_#5c6eea] mb-4">
            Projects - Set 2
          </h1>
          <p className="projects-disclaimer text-[#a9e93f] font-['Outfit'] text-xl tracking-wider">
            OWN/UNIQUE PROBLEM STATEMENTS ARE ALSO WELCOMED
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          layout
        >
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              isOpen={activeId === project.id}
              onClick={() => handleCardClick(project.id)}
            />
          ))}
        </motion.div>
      </div>
    </PageWrapper>
  );
};

export default Set2;
