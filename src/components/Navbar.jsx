import React from "react";

function Navbar({ isSidebarOpen, toggleSidebar, closeSidebar }) {
  return (
    <>
      {/* Navbar (sit on top) */}
      <div className="w3-top">
        <div className="w3-bar w3-white w3-card" id="myNavbar">
          <a href="#home" className="w3-bar-item w3-button w3-wide">
            LOGO
          </a>

          {/* Right-sided navbar links */}
          <div className="w3-right w3-hide-small">
            <a href="#about" className="w3-bar-item w3-button">
              ABOUT
            </a>
{/* เพิ่มเมนู PYTHON ตรงนี้ */}
            <a href="#python" className="w3-bar-item w3-button">
              <i className="fa fa-code"></i> PYTHON
            </a>   
{/* เพิ่มเมนู Rowmenu ตรงนี้
            <a href="#Rowmenu" className="w3-bar-item w3-button">
              <i className="fa fa-code"></i> ROW MENU
            </a>             */}

{/*        <a href="#team" className="w3-bar-item w3-button">
              <i className="fa fa-user"></i> TEAM
            </a> 
           <a href="#work" className="w3-bar-item w3-button">
              <i className="fa fa-th"></i> WORK
            </a>
            <a href="#pricing" onClick={closeSidebar} className="w3-bar-item w3-button">
             <i className="fa fa-th"></i> PRICING  
            </a>  */ }
           
           {/* <a href="#testmenu" onClick={closeSidebar} className="w3-bar-item w3-button">
              <i className="fa fa-th"></i> Test Menu </a> */}
            
            <a href="#contact" className="w3-bar-item w3-button">
              <i className="fa fa-envelope"></i> CONTACT
            </a>
          </div>

          {/* Hide right-floated links on small screens and replace them with a menu icon */}
          <button
            type="button"
            className="w3-bar-item w3-button w3-right w3-hide-large w3-hide-medium"
            onClick={toggleSidebar}
            aria-label="Open menu"
          >
            <i className="fa fa-bars"></i>
          </button>
        </div>
      </div>

      {/* Sidebar on small screens when clicking the menu icon */}
      <nav
        className="w3-sidebar w3-bar-block w3-black w3-card w3-animate-left w3-hide-medium w3-hide-large"
        style={{ display: isSidebarOpen ? "block" : "none" }}
        id="mySidebar"
      >
        <button
          type="button"
          onClick={closeSidebar}
          className="w3-bar-item w3-button w3-large w3-padding-16"
        >
        </button>
        <a href="#about" onClick={closeSidebar} className="w3-bar-item w3-button">
          ABOUT
        </a>
{/* ปรับการแสดงผลใหม่
        <a href="#team" onClick={closeSidebar} className="w3-bar-item w3-button">
          TEAM
        </a>
                <a href="#work" onClick={closeSidebar} className="w3-bar-item w3-button">
          WORK
        </a>
        <a href="#pricing" onClick={closeSidebar} className="w3-bar-item w3-button">
          PRICING
        </a>  */}

        {/* เพิ่มเมนู PYTHON ตรงนี้ */}
        <a href="#python" onClick={closeSidebar} className="w3-bar-item w3-button">PYTHON</a>
        {/* <a href="#Rowmenu" onClick={closeSidebar} className="w3-bar-item w3-button">ROW MENU</a>
        <a href="#testmenu" onClick={closeSidebar} className="w3-bar-item w3-button">TEST MENU</a> */}
        <a href="#contact" onClick={closeSidebar} className="w3-bar-item w3-button">CONTACT</a>
      </nav>
    </>
  );
}

export default Navbar;