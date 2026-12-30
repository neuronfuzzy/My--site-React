import React from "react";

const features = [
  {
    icon: "fa-desktop",
    title: "Responsive",
    description:
      "เพื่อการใช้งานแบบ Responsive.",
  },
  {
    icon: "fa-heart",
    title: "Passion",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
  },
  {
    icon: "fa-diamond",
    title: "Design",
    description:
      "ออกแบบ เพื่อการเรียนรู้ และใช้เป็นสื่อการสอน",
  },
  {
    icon: "fa-cog",
    title: "ตำแหน่งที่ผ่านผ่าน",
    description:
      "หัวหน้าภาควิชาคอมพิวเตอร์ ,หัวหน้าภาควิชาเทคโนโลยีสารสนเทศ. Programmer DataMat Co,.LTD , Assistant Manager SIAM TMI Co.,LTD } Assistant Suppervisor SAHAVIRIYA OA Group,  Faculty of Science and Technology, Rajabhat PibulsongKharm University",
  },
];

function About() {
  return (
    <div
      className="w3-container"
      style={{ padding: "128px 16px" }}
      id="about"
    >
      <h3 className="w3-center">รายวิชาที่สอน ผ่านมา</h3>
      <p className="w3-center w3-large">ประสบการณ์การทำงาน และ การวิจัย</p>

      <div className="w3-row-padding w3-center" style={{ marginTop: "64px" }}>
        {features.map((item, index) => (
          <div key={index} className="w3-quarter">
            <i
              className={`fa ${item.icon} w3-margin-bottom w3-jumbo w3-center`}
            ></i>
            <p className="w3-large">{item.title}</p>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About;
