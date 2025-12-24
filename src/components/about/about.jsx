import React, { useEffect } from "react";
import ReactGA from "react-ga";
import "./about.css";

const about = () => {
  const handleWebClicks = (webLink) => {
    ReactGA.event({
      category: "Button",
      action: "click",
      label: webLink,
    });
    window.open(webLink);
  };
  useEffect(() => {
    document.title = "About Us";
    const observer = new IntersectionObserver(
      (entryies) => {
        entryies.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.id == "about-left")
              entry.target.classList.add("aboutScrollAnimateLeft");
            if (entry.target.id == "about-right")
              entry.target.classList.add("aboutScrollAnimateRight");
          }
        });
      },
      {
        threshold: 1,
      }
    );
    const divs = document.querySelectorAll(
      ".foundation-title,.foundation-description,.about-srmvec-title,.about-srmvec-description,.about-csi-title,.about-csi-description,.about-whitehatians-title,.about-whitehatians-description"
    );
    divs.forEach((div) => observer.observe(div));
  });

  return (
    <React.Fragment>
      <div id="about" className="parent-about">
        <h1 className="about-title">About Us</h1>
        <div className="foundation">
          <div className="foundation-title " id="about-right">
            {/* <img
              src="/images/srm.webp"
              alt="srm logo"
              className="about-srm-logo"
            /> */}
            ABOUT HACKATHON
            {/* <img
              src="/images/srmvec.webp"
              alt="srmvec logo"
              className="about-srmvec-logo"
            /> */}
          </div>
          <div className="foundation-description" id="about-left">
            Sahyog College organizes CodeBug Hackathon, a competitive coding and
            development event where students showcase their problem-solving skills,
            creativity, and teamwork. Participants collaborate to build
            innovative tech solutions within a set timeframe, competing for
            prizes and recognition. The event fosters learning, networking, and
            hands-on experience in real-world coding challenges.
          </div>
        </div>

        <div className="srmvec">
          <div
            className="about-srmvec-title "
            id="about-left"
            onClick={() => handleWebClicks("https://sahyogcollege.com/")}
          >
            {/* <img
              className="about-srmvec-logo"
              src="/images/srmvec.webp"
              alt="srmvec logo"
            /> */}
            ABOUT US
          </div>
          <div className="about-srmvec-description" id="about-right">
            Sahyog College of Management Studies is a leading Hospitality,
            Information Technology and Business Management College with over
            20,000 students graduated and today are successful professionals in
            their fields worldwide! Affiliated to the University of Mumbai
            University. • Excellent placement records in world-class hotels. •
            Academically inclined & research oriented & qualified faculty. •
            Well-equipped computer labs & library. • Centrally located in Thane
            vicinity. 10 minutes walking from the station. • Air-conditioned
            classrooms with comfortable seating & audio-visual aids. •
            Well-equipped kitchen for bakery & confectionary lab. • Awarded as
            Best 'Hotel Management College' in Thane city by Retail in thane
            (2018). • Sahyog College of Management Studies ranked 2nd, as the
            best College in Thane city in Digithane event, December 2018. • Top
            in Placement, Domestic and International.
          </div>
        </div>
        <div className="csi">
          <div
            className="about-csi-title"
            id="about-right"
          // onClick={() => handleWebClicks("http://www.csi-kancheepuram.org/")}
          >
            {/* <img
              className="about-csi-logo"
              src="/images/csi1.webp"
              alt="csi logo"
            /> */}
            ABOUT COLLEGE
          </div>
          <div className="about-csi-description" id="about-left">
            IQAC Channelizes and encourages institutions to make efforts for
            academic excellence by internalizing and institutionalizing quality
            enhancement. It lays more emphasis on the participation and
            coordination among the constituents of an institution. Further, IQAC
            provides an opportunity for an institution to realize its strengths
            and weakness, along with opportunities and avenues. With the prime
            objective of Total Quality Management, IQAC enables the institution
            to constantly evaluate the performance, growth, and development, and
            to establish new benchmarks to scale up the excellence in quality
            education. Hence, our institute, through IQAC is trying to
            disseminate knowledge to the rural masses by providing a good
            academic and educational environment. True to our goal, we are
            working hard to inculcate social and civic responsibilities among
            the students, as well as to provide a platform for them, to display
            and utilize the best of their abilities and talent in nation-building.
            In this endeavor, IQAC plays the role of a 'Torch-Bearer'.
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default about;
