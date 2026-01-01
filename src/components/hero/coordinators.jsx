import React from "react";
import "./convener.css";
const coordinators = () => {
  return (
    <React.Fragment>
      <div className="parent-convener">
        <div className="convener-title">
          <img src="/images/rrr.webp" alt="" className="convener-logo" />
          <h1 className="convener-title-name">Meet The Developer</h1>
        </div>

        <div className="convener-container">
          <div className="convener-card">
            <img
              className="convener-card-image"
              src="/images/"
              alt="Jitesh Patil"
            />
            <h1 className="convener-name">Jitesh Patil</h1>
            <h1 className="convener-position">
              Developer
            </h1>
          </div>
          <div className="convener-card">
            <img
              className="convener-card-image"
              src="/images/"
              alt="Developer Name"
            />
            <h1 className="convener-name">Saniya Khan</h1>
            <h1 className="convener-position">
              Designer
            </h1>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default coordinators;
