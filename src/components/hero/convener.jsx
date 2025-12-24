import React from "react";
import { conveners } from "./teamDetails";
import "./convener.css";
const convener = () => {
  return (
    <React.Fragment>
      <div className="parent-convener">
        <div className="convener-title">
          <img src="/images/rrr.webp" alt="" className="convener-logo" />
          <h1 className="convener-title-name">Convener</h1>
        </div>

        <div className="convener-container">
          {conveners.map((convener, index) => (
            <div className="convener-card" key={index}>
              <img
                className="convener-card-image"
                src={convener.image}
                alt={convener.name}
              />
              <h1 className="convener-name"> {convener.name}</h1>
              <h1 className="convener-position">{convener.position}</h1>
            </div>
          ))}
        </div>
      </div>
    </React.Fragment>
  );
};

export default convener;
