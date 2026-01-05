import React from "react";
import { motion } from "framer-motion";

const GlobalLoader = () => {
    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030402] text-white">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
                className="flex flex-col items-center gap-8"
            >
                <img
                    src="/gifs/roadmap_cat.gif"
                    alt="Loading..."
                    className="w-32 h-32 image-pixelated"
                    style={{ imageRendering: 'pixelated' }}
                />
                <h2 className="text-2xl font-['Press_Start_2P'] text-[#ce4df0] animate-pulse">
                    LOADING...
                </h2>
                <div className="w-64 h-4 border-2 border-[#5c6eea] p-1">
                    <motion.div
                        className="h-full bg-[#a9e93f]"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    />
                </div>
            </motion.div>
        </div>
    );
};

export default GlobalLoader;
