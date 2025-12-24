import React, { useEffect } from "react";
import "./guidelines.css";

const guildelines = () => {
  useEffect(() => {
    document.title = "Guidelines";
  });
  return (
    <React.Fragment>
      <div className="parent-guidelines">
        <div className="guidelines-title">Guidelines</div>
        <div className="guidelines-container">
          <div className="guidelines-content">
            <div className="guidelines-1">
              1. The teams should have 4 members
              <br /> <br />
              2. The last date for team registration is 16th February 2025. ⏰🗓️
              <br />
              <br />
              3. The last date for Round 1 submission is 24th February 2025.
              📄🗓️
              <br />
              <br />
              4. The project should be unique and shouldn't have ever been
              published in any other journals or competitions. 🚀🔍 <br />
              <br />
              5. The first phase is an offline presentation round where students
              get 10 minutes—7 minutes for the presentation and 3 minutes for
              technical questions and Q&A. 💬🕒
              <br />
              <br />
              6. Code of conduct is strictly monitored, and any case of
              uncivilized behavior will result in the whole team's
              disqualification. 🚫🙅‍♂️❌ <br />
              <br />
            </div>
            <div className="guidelines-2">
              8. The round 1 is completely free for all teams that have
              registered on or before the 16th February 2025. 🆓🗓️
              <br />
              <br />
              9. The shortlisted/scrutinized teams for the finale of "CodeBug"
              will be announced through email.
              <br />
              <br />
              10. Only the top 10 teams will be shortlisted for Round 2. A
              participation fee of ₹500 per team is required for this round.
              📣🏁🕐
              <br />
              <br />
              11. The finale round will be offline and held at our Sahyog
              College Thane, jambhli naka near by talavpali, Thane Maharashtra.
              🏛️📍 <br />
              <br />
              13. Students have to bring there own extention board and Network
              will be provided to all teams prior to the commencement of the
              event. 🔌📝 <br />
              <br />
              14. All technical and physical requirements for the projects
              should be brought by the team only, and no assistance will be
              provided in this case. ⚙️🛠️🚫
              <br /> <br />
              15. Teams must present their projects in a clear and organized
              manner during the finale, ensuring effective communication of
              their ideas. 🗣️📊
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default guildelines;
