import React, { useEffect, useState } from "react";
import "./projects.css";
import ReactGA from "react-ga";
import { motion, AnimatePresence } from "framer-motion";
import PageWrapper from "../ui/PageWrapper";
import { ReactComponent as ArrowRightWhite } from "../../assets/arrow-right-white.svg"; // Assuming you have this accessible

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

const Set1 = () => {
  useEffect(() => {
    document.title = "Projects - Set 1";
  }, []);

  const [activeId, setActiveId] = useState(null);

  const handleCardClick = (id) => {
    ReactGA.event({
      category: "Button",
      action: "click",
      label: `Projects - set 1 - ${id}`,
    });
    setActiveId(activeId === id ? null : id);
  };

  const projects = [
    {
      id: 1,
      title: "Elderly Care",
      description: "Develop a user-friendly device or system that helps elderly individuals with medication reminders, fall detection, activity tracking, and social interaction."
    },
    {
      id: 2,
      title: "Energy Conservation",
      description: "Develop a smart energy monitoring and management system for homes or businesses that optimizes power consumption, identifies wastage, and encourages energy-saving behaviour."
    },
    {
      id: 3,
      title: "Traffic Management",
      description: "Design a smart traffic management system that uses real-time data from cameras, sensors, and vehicle-to-vehicle communication to optimize traffic flow and reduce congestion."
    },
    {
      id: 4,
      title: "Waste Management and Recycling",
      description: "Develop an intelligent system that optimizes waste collection and recycling processes in urban areas. The solution could include real-time data analysis, route optimization, and incentivizing citizens."
    },
    {
      id: 5,
      title: "Cybersecurity for IoT",
      description: "Build a security solution to protect Internet of Things (IoT) devices from potential threats and vulnerabilities. The solution should ensure data privacy, integrity, and device authentication."
    },
    {
      id: 6,
      title: "Smart Home Innovation",
      description: "Develop a cost-effective and energy-efficient smart home system that integrates various devices (lights, thermostat, security, etc.) and can be controlled through a single platform or using voice commands."
    },
    {
      id: 7,
      title: "Healthcare Tech",
      description: "Design a wearable device that monitors vital signs (heart rate, blood pressure, oxygen levels) accurately and in real-time, transmitting data to healthcare professionals or loved ones."
    },
    {
      id: 8,
      title: "Agricultural Automation",
      description: "Build an automated system that optimizes irrigation, fertilization, and pest control in a greenhouse or field, utilizing sensors and actuators for better crop yield and resource efficiency."
    },
    {
      id: 9,
      title: "Assistive Technology",
      description: "Develop a device or solution that aids individuals with disabilities, such as a wearable for visually impaired people that provides realtime navigation assistance or a device that enhances communication."
    },
    {
      id: 10,
      title: "Transportation & Logistics",
      description: "Prototype of a Solar Powered IOT Device with the ability to connect to a smart network to be used in Geo Tagging of Physical Assets Created under CSR."
    },
    {
      id: 11,
      title: "Mental Health Support",
      description: "Develop a mental health device that provides users with resources for stress management, mindfulness exercises, and access to virtual therapy sessions."
    },
    {
      id: 12,
      title: "Disaster Management",
      description: "Suggest and develop an innovative approach for redeveloping the centralized sewage treatment plants and help the city managers to better adopt decentralized approaches and ensure water resources through reuse."
    },
    {
      id: 13,
      title: "Fire suppressant",
      description: "A material which can be installed in the confined spaces of a submarine there by suppressing a fire in the initial stages only. The material should be available in multiple options such as pads."
    },
    {
      id: 14,
      title: "Urban Mobility",
      description: "Develop an application or system that addresses the challenges of urban transportation, promoting sustainable alternatives such as cycling, walking, or public transport."
    },
    {
      id: 15,
      title: "Smart Firefighting",
      description: "Design add-on smart features to the existing Breathing Apparatus (BA) sets to monitor parameters such as pressure, breathing rate and time remaining."
    },
    {
      id: 16,
      title: "Wildlife Conservation",
      description: "Build a wildlife tracking and monitoring system using GPS, sensors, and cameras to gather data on animal behaviour and habitat, aiding in conservation efforts."
    },
    {
      id: 17,
      title: "Sustainable Transportation",
      description: "Make a prototype for an efficient and eco-friendly transportation system, like a solar-powered electric vehicle charging station or an electric bike charge sharing technique."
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
            Projects - Set 1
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

export default Set1;
