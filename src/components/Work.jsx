import React, { useState } from "react";

const workImages = [
  { src: "https://www.w3schools.com/w3images/tech_mic.jpg", alt: "A microphone" },
  { src: "https://www.w3schools.com/w3images/tech_phone.jpg", alt: "A phone" },
  { src: "https://www.w3schools.com/w3images/tech_drone.jpg", alt: "A drone" },
  { src: "https://www.w3schools.com/w3images/tech_sound.jpg", alt: "Soundbox" },
  { src: "https://www.w3schools.com/w3images/tech_tablet.jpg", alt: "A tablet" },
  { src: "https://www.w3schools.com/w3images/tech_camera.jpg", alt: "A camera" },
  { src: "https://www.w3schools.com/w3images/tech_typewriter.jpg", alt: "A typewriter" },
  { src: "https://www.w3schools.com/w3images/tech_tableturner.jpg", alt: "A tableturner" },
];

function Work() {
  // เก็บข้อมูลรูปภาพที่ถูกคลิก (ถ้าเป็น null แสดงว่าปิด Modal อยู่)
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="w3-container" style={{ padding: "128px 16px" }} id="work">
      <h3 className="w3-center">OUR WORK</h3>
      <p className="w3-center w3-large">What we've done for people</p>

      {/* แถวที่ 1 (รูปที่ 1 - 4) */}
      <div className="w3-row-padding" style={{ marginTop: "64px" }}>
        {workImages.slice(0, 4).map((img, index) => (
          <div key={index} className="w3-col l3 m6">
            <img
              src={img.src}
              alt={img.alt}
              style={{ width: "100%", cursor: "pointer" }}
              onClick={() => setSelectedImage(img)}
              className="w3-hover-opacity"
            />
          </div>
        ))}
      </div>

      {/* แถวที่ 2 (รูปที่ 5 - 8) */}
      <div className="w3-row-padding w3-section">
        {workImages.slice(4, 8).map((img, index) => (
          <div key={index} className="w3-col l3 m6">
            <img
              src={img.src}
              alt={img.alt}
              style={{ width: "100%", cursor: "pointer" }}
              onClick={() => setSelectedImage(img)}
              className="w3-hover-opacity"
            />
          </div>
        ))}
      </div>

      {/* Modal สำหรับขยายรูปภาพเมื่อถูกคลิก */}
      {selectedImage && (
        <div
          id="modal01"
          className="w3-modal w3-black"
          style={{ display: "block" }}
          onClick={() => setSelectedImage(null)}
        >
          <span
            className="w3-button w3-xxlarge w3-black w3-padding-large w3-display-topright"
            title="Close Modal Image"
          >
            ×
          </span>
          <div className="w3-modal-content w3-animate-zoom w3-center w3-transparent w3-padding-64">
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="w3-image"
            />
            <p id="caption" className="w3-opacity w3-large">
              {selectedImage.alt}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Work;
