import React from "react";

function Footer() {
  return (
    <footer className="w3-center w3-black w3-padding-64">
      <a href="#home" className="w3-button w3-light-grey">
        <i className="fa fa-arrow-up w3-margin-right"></i>To the top
      </a>

      <div className="w3-xlarge w3-section">
        <i className="fa fa-facebook-official w3-hover-opacity w3-margin-right"></i>
        <i className="fa fa-instagram w3-hover-opacity w3-margin-right"></i>
        <i className="fa fa-snapchat w3-hover-opacity w3-margin-right"></i>
        <i className="fa fa-pinterest-p w3-hover-opacity w3-margin-right"></i>
        <i className="fa fa-twitter w3-hover-opacity w3-margin-right"></i>
        <i className="fa fa-linkedin w3-hover-opacity"></i>
      </div>

      <p>
        Powered by{" "}
        <a
          href="https://ajratiwat-frihost.firebaseapp.com/"
          title="designed by aj@Ratiwat"
          target="_blank"
          rel="noopener noreferrer"
          className="w3-hover-text-green"
        >
          firebase Hosting by Aj@Ratiwat
        </a>
      </p>
    </footer>
  );
}

export default Footer;
