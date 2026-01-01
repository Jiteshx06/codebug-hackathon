import React from "react";
import { ReactComponent as LaunchLink } from "../../assets/link-launch.svg";
import "./sponsors.css";
import Contact from "./contact";
import Faqs from "./faqs";
import Convener from "./convener";
import Coordinators from "./coordinators";
const sponsors = () => {
  return (
    <React.Fragment>
      <div className="parent-sponsors">
        <h1 className="sponsors-title" style={{ position: 'relative' }}>
          Sponsor
          <img src="/images/rrr.webp" alt="arrow-logo" />
          <img
            src="/gifs/dog.gif"
            alt="Pixel Dog"
            style={{
              position: 'absolute',
              top: '-100px',
              left: '180px',
              width: '150px',
              imageRendering: 'pixelated'
            }}
          />
        </h1>
        <div className="sponsors-container">
          <div className="sponsors-border">
            <h1 className="sponsor-title" style={{ fontSize: "2vw" }}>
              Sponsor Logo Here
            </h1>
            <LaunchLink className="link-launch-icon" />
          </div>
        </div>
        <Faqs />
        <Contact />
        <Convener />
        <Coordinators />
      </div>
    </React.Fragment>
  );
};

export default sponsors;
