import React from "react";

const teamMembers = [
  {
    name: "Assisnt Professor Dr. Thongrup Augsorn",
    role: "President Section IT",
    image: "./src/assets/avatar_icon/muay thai.png",
    description:
      "IOT, Embedded System, Cloud Computing, etc.",
  },
  {
    name: "Aj-Ratiwat Paresri",
    role: "Lecturer",
    image: "./src/assets/avatar_icon/avatar-me.jpg",
    description:
      "Teacher OOT Subject, Information Security , e-commerce , etc .",
  },
  {
    name: "Pavinee Inthong",
    role: "Leacturer",
    image: "./src/assets/avatar_icon/stock-photo-woman-icon-35407.jpg",
    description:
      "Graphic Designer, UI/UX Designer, Web Designer, etc.",
  },
  {
    name: "Assisnt Professor Dr. Pawat Chinlex",
    role: "Leacturer",
    image: "./src/assets/avatar_icon/stock-photo-man-icon-35040.jpg",
    description:
      "Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales pellentesque elementum.",
  },
];

function Team() {
  return (
    <div
      className="w3-container"
      style={{ padding: "128px 16px" }}
      id="team"
    >
      <h3 className="w3-center">THE TEAM</h3>
      <p className="w3-center w3-large">The ones who runs this company</p>

      <div
        className="w3-row-padding w3-grayscale"
        style={{ marginTop: "64px" }}
      >
        {teamMembers.map((member, index) => (
          <div key={index} className="w3-col l3 m6 w3-margin-bottom">
            <div className="w3-card">
              <img
                src={member.image}
                alt={member.name}
                style={{ width: "100%" }}
              />
              <div className="w3-container">
                <h3>{member.name}</h3>
                <p className="w3-opacity">{member.role}</p>
                <p>{member.description}</p>
                <p>
                  <button
                    type="button"
                    className="w3-button w3-light-grey w3-block"
                  >
                    <i className="fa fa-envelope"></i> Contact
                  </button>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Team;
