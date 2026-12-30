import React from "react";

const statsData = [
  { value: "14+", label: "Partners" },
  { value: "55+", label: "Projects Done" },
  { value: "89+", label: "Happy Clients" },
  { value: "150+", label: "Meetings" },
];

function Stats() {
  return (
    <div className="w3-container w3-row w3-center w3-dark-grey w3-padding-64">
      {statsData.map((stat, index) => (
        <div key={index} className="w3-quarter">
          <span className="w3-xxlarge">{stat.value}</span>
          <br />
          {stat.label}
        </div>
      ))}
    </div>
  );
}

export default Stats;
