import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // ป้องกันหน้าเว็บรีเฟรช
    console.log("ข้อมูลที่ส่ง:", formData);
    alert(`ขอบคุณคุณ ${formData.name} เราได้รับข้อความของคุณเรียบร้อยแล้ว!`);
    
    // ล้างค่าในฟอร์มหลังส่งเสร็จ
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div
      className="w3-container w3-light-grey"
      style={{ padding: "128px 16px" }}
      id="contact"
    >
      <h3 className="w3-center">ติดต่อ</h3>
      <p className="w3-center w3-large">Click Link ที่ต้องการติดต่อ. ส่งข้อความถึงฉันได้:</p>

      <div style={{ marginTop: "48px" }}>
        <p>
          <i className="fa fa-map-marker fa-fw w3-xxlarge w3-margin-right"></i>{" "}
          มรพส(ม.ราชภัฏพิบูลสงคราม), พิษณุโลก, ประเทศไทย
        </p>
        <p>
          <i className="fa fa-phone fa-fw w3-xxlarge w3-margin-right"></i>{" "}
          Phone: +66 055258584
        </p>
        <p>
          <i className="fa fa-envelope fa-fw w3-xxlarge w3-margin-right"></i>{" "}
          Email: ratiwat@psru.ac.th
        </p>
        <br />

        {/* ฟอร์มติดต่อ */}
        <form onSubmit={handleSubmit}>
          <p>
            <input
              className="w3-input w3-border"
              type="text"
              placeholder="Name"
              required
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
          </p>
          <p>
            <input
              className="w3-input w3-border"
              type="email"
              placeholder="Email"
              required
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </p>
          <p>
            <input
              className="w3-input w3-border"
              type="text"
              placeholder="Subject"
              required
              name="subject"
              value={formData.subject}
              onChange={handleChange}
            />
          </p>
          <p>
            <input
              className="w3-input w3-border"
              type="text"
              placeholder="Message"
              required
              name="message"
              value={formData.message}
              onChange={handleChange}
            />
          </p>
          <p>
            <button className="w3-button w3-black" type="submit">
              <i className="fa fa-paper-plane"></i> ส่งข้อความถึงฉัน
            </button>
          </p>
        </form>

        {/* รูปภาพแผนที่/สถานที่ */}
        <img
          src="https://www.w3schools.com/w3images/map.jpg"
          className="w3-image w3-greyscale"
          alt="Map"
          style={{ width: "100%", marginTop: "48px" }}
        />
      </div>
    </div>
  );
}

export default Contact;
