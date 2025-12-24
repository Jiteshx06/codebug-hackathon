import React, { useEffect } from "react";
import "./judges.css";

const judges = () => {
  useEffect(() => {
    document.title = "Judge Panel | Hack a Tank";
  }, []);

  return (
    <div className="parent-judges">
      <section className="bg-judges">
        <img src="/images/bg4.webp" alt="background" className="bg_img" />
        <div className="bg_img-overlay"></div>
      </section>

      <div className="flex flex-col items-center justify-center h-full w-full z-10 gap-10">
        <h1 className="text-[40px] md:text-[60px] font-bold tracking-widest text-[#f5deb3] font-[mars] uppercase text-center">
          Judging Panel
        </h1>
        <h2 className="text-[30px] md:text-[50px] font-bold tracking-[0.5em] text-[#f5deb3] font-[mars] uppercase text-center animate-pulse">
          Disclose Soon
        </h2>
      </div>
    </div>
  );
};

export default judges;
