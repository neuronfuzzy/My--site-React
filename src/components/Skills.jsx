import React from "react";

const skillsData = [
  { name: "Photography", icon: "fa-camera", percent: "90%" },
  { name: "Web Design", icon: "fa-desktop", percent: "85%" },
  { name: "Photoshop", icon: "fa-photo", percent: "75%" },
];

function Skills() {
  return (
    <div className="w3-container w3-light-grey w3-padding-64">
      <div className="w3-row-padding">
        {/* คอลัมน์ซ้าย: ข้อความอธิบาย */}
        <div className="w3-col m6">
          <h3>Our Skills.</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod
            <br />
            tempor incididunt ut labore et dolore.
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod
            <br />
            tempor incididunt ut labore et dolore.
          </p>
        </div>

        {/* คอลัมน์ขวา: แถบเปอร์เซ็นต์ทักษะ */}
        <div className="w3-col m6">
          {skillsData.map((skill, index) => (
            <div key={index}>
              <p className="w3-wide">
                <i className={`fa ${skill.icon} w3-margin-right`}></i>
                {skill.name}
              </p>
              <div className="w3-grey">
                <div
                  className="w3-container w3-dark-grey w3-center"
                  style={{ width: skill.percent }}
                >
                  {skill.percent}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Skills;
