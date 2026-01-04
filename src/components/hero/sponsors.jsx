import React, { useState, useEffect } from "react";
import { ReactComponent as LaunchLink } from "../../assets/link-launch.svg";
import "./sponsors.css";
import Contact from "./contact";
import Faqs from "./faqs";
import Convener from "./convener";
import Coordinators from "./coordinators";

const Sponsors = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch('https://codebug-backend.vercel.app/api/website-data/section/get-all', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ section: "sponsors" })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) setItems(data.data);
      })
      .catch(err => console.error(err));
  }, []);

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
          {items.length > 0 ? items.map(item => (
            <div className="sponsors-border" key={item._id} onClick={() => window.open(item.details, "_blank")}>
              {item.photo_url ? (
                <img src={item.photo_url} alt={item.name} style={{ maxWidth: '100%', maxHeight: '50px' }} />
              ) : (
                <h1 className="sponsor-title" style={{ fontSize: "2vw" }}>
                  {item.name}
                </h1>
              )}
              <LaunchLink className="link-launch-icon" />
            </div>
          )) : (
            <div className="sponsors-border">
              <h1 className="sponsor-title" style={{ fontSize: "2vw" }}>
                Sponsor Logo Here
              </h1>
              <LaunchLink className="link-launch-icon" />
            </div>
          )}
        </div>
        <Faqs />
        <Contact />
        <Convener />
        <Coordinators />
      </div>
    </React.Fragment>
  );
};

export default Sponsors;
