import "./schedule.css";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const Schedule = () => {
  const desktopRef = useRef(null);
  const mobileRef = useRef(null);

  const { scrollYProgress: desktopScroll } = useScroll({
    target: desktopRef,
    offset: ["start center", "end center"],
  });

  const { scrollYProgress: mobileScroll } = useScroll({
    target: mobileRef,
    offset: ["start center", "end center"],
  });

  const desktopLineScale = useTransform(desktopScroll, [0, 1], [0, 1]);
  const mobileLineScale = useTransform(mobileScroll, [0, 1], [0, 1]);

  return (
    <React.Fragment>
      <div className="mainSchedule" id="schedule">
        <div className="parent-schedule">
          <div className="schedule-title">
            <img src="/images/rrr.webp" alt="arrow-logo" />
            Schedule
            <img
              src="/gifs/roadmap_cat.gif"
              alt="Pixel Cat"
              style={{
                position: 'absolute',
                top: '67vh',
                left: '20vw',
                width: '150px',
                imageRendering: 'pixelated'
              }}
            />
          </div>
          <div className="timeline" id="timeline" ref={desktopRef}>
            {/* Static Track Line */}
            <div className="timeline-track" />

            {/* Animated Progress Line */}
            <motion.div
              className="timeline-progress"
              style={{ scaleY: desktopLineScale }}
            />

            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="container"
              id="timeline-container"
            >
              <h2 className="date">
                <div>
                  Feb
                  <div>
                    <div> 5</div> <div>th</div>
                  </div>
                </div>
              </h2>
              <h2 className="container-title">Registration opens</h2>
              <p className="container-description">
                Registration is open for tech enthusiasts, developers, and
                problem solvers from all backgrounds. Join us for an
                exhilarating 18 hours of coding, collaboration, and competition
                as we tackle real-world challenges and develop cutting-edge
                solutions
              </p>
              <span className="circle"></span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="container "
            >
              <h2 className="container-title">PPT Submission</h2>
              <h1 className="date">
                <div>
                  Feb
                  <div>
                    <div>21</div> <div>-</div>
                  </div>
                  Feb
                  <div>
                    <div>24</div> <div>th</div>
                  </div>
                </div>
              </h1>
              <p className="container-description">
                Submit your ppt and be a part of the forefront of innovation! We
                invite you to share your groundbreaking ideas and research at
                our esteemed hackathon event. This is your opportunity to
                present your unique insights and solutions 🚀👩‍💻
              </p>
              <span className="circle"></span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="container "
            >
              <h1 className="date">
                <div>
                  Feb
                  <div>
                    <div>25</div> <div>th</div>
                  </div>
                </div>
              </h1>
              <h2 className="container-title">Round 1</h2>
              <p className="container-description">
                The team has to present their idea in front of the judging
                panel. They will get 10 minutes—7 minutes for the explanation
                and 3 minutes for Q&A. Judging will be based on the level of
                creativity and innovation in the chosen topic. Round 1 will be
                held at Shayog College, and the detailed schedule will be sent 2
                days prior.
              </p>
              <span className="circle"></span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="container "
            >
              <h2 className="container-title">Finalists Announcements</h2>
              <h1 className="date">
                <div>
                  Feb
                  <div>
                    <div>26</div> <div>th</div>
                  </div>
                </div>
              </h1>
              <p className="container-description">
                Step into the limelight – the moment we've all been waiting for
                is here! We're thrilled to announce the finalists of our highly
                competitive hackathon event. After meticulous evaluation and
                deliberation, we've handpicked the most promising and innovative
                teams to move forward to the final round
              </p>
              <span className="circle"></span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="container "
            >
              <h2 className="container-title">Hackathon Finale</h2> <br />
              <h1 className="date">
                <div>
                  Feb
                  <div>
                    <div>28</div> <div>th</div>
                  </div>
                  - Mar
                  <div>
                    <div>1</div> <div>st</div>
                  </div>
                </div>
              </h1>
              <p className="container-description">
                Get ready for the moment of triumph – the Hackathon Finale is
                just around the corner! After an intense and exhilarating
                journey, we've arrived at the grand finale, where the most
                ingenious minds will showcase their remarkable solutions.
              </p>
              <span className="circle"></span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="container "
            >
              <h2 className="container-title">Award Ceremony</h2>
              <h1 className="date">
                <div>
                  Mar
                  <div>
                    <div>1</div> <div>st</div>
                  </div>
                </div>
              </h1>
              <p className="container-description">
                The judges deliberate, and winners are announced in various
                categories, celebrating outstanding projects, creativity, and
                teamwork. The successful conclusion of the hackathon is
                commemorated with an awards ceremony and well-deserved
                celebrations.
              </p>
              <span className="circle"></span>
            </motion.div>
          </div>
        </div>
      </div>
      <div className="mainSchedule" id="schedule">
        <div className="parent-schedule-mobile">
          <div className="schedule-title-mobile">
            <img src="/images/rrr.webp" alt="arrow-logo" />
            Schedule
          </div>
          <div className="timeline-mobile" id="timeline" ref={mobileRef}>
            {/* Static Track Line Mobile */}
            <div className="timeline-track-mobile" />

            {/* Animated Progress Line Mobile */}
            <motion.div
              className="timeline-progress-mobile"
              style={{ scaleY: mobileLineScale }}
            />

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="container-mobile"
              id="timeline-container"
            >
              <h2 className="container-title-mobile">Registration opens</h2>{" "}
              <h2 className="date-mobile">
                <div>
                  Feb
                  <div>
                    <div>5</div> <div>th</div>
                  </div>
                </div>
              </h2>
              <p className="container-description-mobile">
                Registration is open for tech enthusiasts, developers, and
                problem solvers from all backgrounds. Join us for an
                exhilarating 18 hours of coding, collaboration, and competition
                as we tackle real-world challenges and develop cutting-edge
                solutions
              </p>
              <span className="circle-mobile"></span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="container-mobile"
              id="timeline-container"
            >
              <h2 className="container-title-mobile">PPT Submission</h2>
              <h1 className="date-mobile">
                {" "}
                <div>
                  Feb
                  <div>
                    <div>21</div> <div>-</div>
                  </div>
                  Feb
                  <div>
                    <div>24</div> <div>th</div>
                  </div>
                </div>
              </h1>
              <p className="container-description-mobile">
                Submit your ppt and be a part of the forefront of innovation! We
                invite you to share your groundbreaking ideas and research at
                our esteemed hackathon event. This is your opportunity to
                present your unique insights and solutions 🚀👩‍💻
              </p>
              <span className="circle-mobile "></span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="container-mobile "
            >
              <h2 className="container-title-mobile">Round 1</h2>
              <h1 className="date-mobile">
                <div>
                  Feb
                  <div>
                    <div>25</div> <div>th</div>
                  </div>
                </div>
              </h1>
              <p className="container-description-mobile">
                The team has to present their idea in front of the judging
                panel. They will get 10 minutes—7 minutes for the explanation
                and 3 minutes for Q&A. Judging will be based on the level of
                creativity and innovation in the chosen topic. Round 1 will be
                held at Shayog College, and the detailed schedule will be sent 2
                days prior.
              </p>
              <span className="circle-mobile"></span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="container-mobile"
            >
              <h2 className="container-title-mobile">Finalists Announcements</h2>
              <h1 className="date-mobile">
                <div>
                  Feb
                  <div>
                    <div>26</div> <div>th</div>
                  </div>
                </div>
              </h1>
              <p className="container-description-mobile">
                Step into the limelight – the moment we've all been waiting for
                is here! We're thrilled to announce the finalists of our highly
                competitive hackathon event. After meticulous evaluation and
                deliberation, we've handpicked the most promising and innovative
                teams to move forward to the final round
              </p>
              <span className="circle-mobile"></span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="container-mobile "
            >
              <h2 className="container-title-mobile">Hackathon Finale</h2>{" "}
              <br />
              <h1 className="date-mobile">
                <div>
                  Feb
                  <div>
                    <div>28</div> <div>th</div>
                  </div>
                  - Mar
                  <div>
                    <div>1</div> <div>st</div>
                  </div>
                </div>
              </h1>
              <p className="container-description-mobile">
                Get ready for the moment of triumph – the Hackathon Finale is
                just around the corner! After an intense and exhilarating
                journey, we've arrived at the grand finale, where the most
                ingenious minds will showcase their remarkable solutions.
              </p>
              <span className="circle-mobile"></span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="container-mobile "
            >
              <h2 className="container-title-mobile">Award Ceremony</h2>
              <h1 className="date-mobile">
                <div>
                  Mar
                  <div>
                    <div>1</div> <div>st</div>
                  </div>
                </div>
              </h1>
              <p className="container-description-mobile">
                The judges deliberate, and winners are announced in various
                categories, celebrating outstanding projects, creativity, and
                teamwork. The successful conclusion of the hackathon is
                commemorated with an awards ceremony and well-deserved
                celebrations.
              </p>
              <span className="circle-mobile"></span>
            </motion.div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default Schedule;
