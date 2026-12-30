import React from 'react';

const PythonTutorial = () => {
  const styles = {
    body: {
      fontFamily: "'Niramit', sans-serif",
      fontSize: '14px',
      lineHeight: '1.6',
      color: '#333',
      scrollMarginTop: '60px',
    },
    header: {
      fontFamily: "'Kanit', sans-serif",
      background: 'linear-gradient(135deg, #9933cc, #6f1e99)',
      color: '#ffffff',
      padding: '1.2rem 0',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    },
    headerH1: {
      fontSize: '1.65rem',
      margin: 0,
      fontWeight: 600,
    },
    navLink: {
      fontFamily: "'Kanit', sans-serif",
      fontSize: '1.05rem',
      fontWeight: 500,
      color: '#333',
    },
    dropdownMenu: {
      fontFamily: "'Niramit', sans-serif",
      fontSize: '15px',
    },
    dropdownItem: {
      padding: '10px 20px',
    },
    mainContent: {
      minHeight: '70vh',
    },
    aside: {
      backgroundColor: '#f8f9fa',
      borderRadius: '12px',
      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)',
    },
    footer: {
      fontFamily: "'Kanit', sans-serif",
      backgroundColor: '#0099cc',
      color: '#ffffff',
      textAlign: 'center',
      padding: '1.5rem 0',
      fontSize: '18px',
      marginTop: '3rem',
    },
    cardImg: {
      width: '100%',
      height: 'auto',
      objectFit: 'cover',
    },
    customFontSarabun: {
      fontFamily: "'Sarabun', sans-serif",
      fontSize: '16px',
      color: '#ab1f81',
    },
  };

  return (
    <div id="python" style={styles.body}>
      {/* Header */}
      <header style={styles.header}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-12 text-center text-md-start">
              <h1 style={styles.headerH1}>
                เอกสารการสอน Python by Aj-Ratiwat Paresri at IT/PSRU
              </h1>
            </div>
          </div>
        </div>
      </header>

      {/* Navbar (9 บทหลัก) */}
      <nav
        className="navbar navbar-expand-lg navbar-light bg-light"
        style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)' }}
      >
        <div className="container">
          <a className="navbar-brand fw-bold text-primary" href="#python">
            คู่มือ Python
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
            aria-controls="mainNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="mainNavbar">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {/* บทที่ 1 */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#python"
                  role="button"
                  data-bs-toggle="dropdown"
                  style={styles.navLink}
                >
                  บทที่ 1 - พื้นฐาน Python
                </a>
                <ul className="dropdown-menu" style={styles.dropdownMenu}>
                  <li>
                    <a
                      className="dropdown-item"
                      href="/python/python_cmu1.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={styles.dropdownItem}
                    >
                      พื้นฐาน Python
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="/python/kmitl_python.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={styles.dropdownItem}
                    >
                      พื้นฐาน Python CMU
                    </a>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="https://github.com/neuronfuzzy/python_code/issues/1"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={styles.dropdownItem}
                    >
                      ตัวอย่างโปรแกรม
                    </a>
                  </li>
                </ul>
              </li>

              {/* บทที่ 2 */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#python"
                  role="button"
                  data-bs-toggle="dropdown"
                  style={styles.navLink}
                >
                  บทที่ 2 - Function
                </a>
                <ul className="dropdown-menu" style={styles.dropdownMenu}>
                  <li>
                    <a
                      className="dropdown-item"
                      href="/python/บทที่2_python.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={styles.dropdownItem}
                    >
                      บทที่ 2 Python Introduction
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="/python/Basic_function1.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={styles.dropdownItem}
                    >
                      Basic Function
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="/python/ProgrammingExpertwithPython.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={styles.dropdownItem}
                    >
                      คู่มือ Python ฉบับเต็ม
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="/python/ตัวแปรและข้อความ.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={styles.dropdownItem}
                    >
                      ตัวแปรและข้อความ
                    </a>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="https://github.com/neuronfuzzy/python_code/pull/27"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={styles.dropdownItem}
                    >
                      ตัวอย่าง Source Code
                    </a>
                  </li>
                </ul>
              </li>

              {/* บทที่ 3 */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#python"
                  role="button"
                  data-bs-toggle="dropdown"
                  style={styles.navLink}
                >
                  บทที่ 3 - Conditional
                </a>
                <ul className="dropdown-menu" style={styles.dropdownMenu}>
                  <li>
                    <a
                      className="dropdown-item"
                      href="/python/python_cmu1_selecton.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ ...styles.dropdownItem, ...styles.customFontSarabun }}
                    >
                      บทที่ 3.1 selection
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="/python/แบบฝึกหัดselection-condiftion1.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ ...styles.dropdownItem, ...styles.customFontSarabun }}
                    >
                      บทที่ 3.2 selection
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="https://github.com/neuronfuzzy/python_code/issues/3"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ ...styles.dropdownItem, ...styles.customFontSarabun }}
                    >
                      ตัวอย่างที่ 3.1
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="https://github.com/neuronfuzzy/python_code/blob/code_unit5_new/unit5-v01.md"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ ...styles.dropdownItem, ...styles.customFontSarabun }}
                    >
                      ตัวอย่างที่ 3.2
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="https://github.com/neuronfuzzy/python_code/blob/code_unit5_new/unit5-v02.md"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ ...styles.dropdownItem, ...styles.customFontSarabun }}
                    >
                      ตัวอย่างที่ 3.3
                    </a>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="https://github.com/neuronfuzzy/python_code/issues/5"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ ...styles.dropdownItem, ...styles.customFontSarabun }}
                    >
                      ตัวอย่างที่ 3.3 (conditional)
                    </a>
                  </li>
                </ul>
              </li>

              {/* บทที่ 4 */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#python"
                  role="button"
                  data-bs-toggle="dropdown"
                  style={styles.navLink}
                >
                  บทที่ 4 - List, Tuple, Dictionary
                </a>
                <ul className="dropdown-menu" style={styles.dropdownMenu}>
                  <li>
                    <a
                      className="dropdown-item"
                      href="/python/list_python.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ ...styles.dropdownItem, ...styles.customFontSarabun }}
                    >
                      4.1 แบบ List
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="#python"
                      style={{ ...styles.dropdownItem, ...styles.customFontSarabun }}
                    >
                      4.2 แบบ Tuple
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="/python/set_dataDictionary.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ ...styles.dropdownItem, ...styles.customFontSarabun }}
                    >
                      4.3 แบบ Dictionary
                    </a>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="https://github.com/neuronfuzzy/python_code/issues/4"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ ...styles.dropdownItem, ...styles.customFontSarabun }}
                    >
                      exam_unit4-1
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="https://github.com/neuronfuzzy/python_code/issues/4"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ ...styles.dropdownItem, ...styles.customFontSarabun }}
                    >
                      exam_unit4-2
                    </a>
                  </li>
                </ul>
              </li>

              {/* บทที่ 5 */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#python"
                  role="button"
                  data-bs-toggle="dropdown"
                  style={styles.navLink}
                >
                  บทที่ 5 - File I/O
                </a>
                <ul className="dropdown-menu" style={styles.dropdownMenu}>
                  <li>
                    <a
                      className="dropdown-item"
                      href="https://github.com/neuronfuzzy/python_code/issues/7"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={styles.dropdownItem}
                    >
                      Text File
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="https://github.com/neuronfuzzy/python_code/issues/8"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={styles.dropdownItem}
                    >
                      CSV File
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="https://github.com/neuronfuzzy/python_code/issues/9"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={styles.dropdownItem}
                    >
                      JSON File
                    </a>
                  </li>
                </ul>
              </li>

              {/* บทที่ 6 */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#python"
                  role="button"
                  data-bs-toggle="dropdown"
                  style={styles.navLink}
                >
                  บทที่ 6 - String
                </a>
                <ul className="dropdown-menu" style={styles.dropdownMenu}>
                  <li>
                    <a
                      className="dropdown-item"
                      href="/python/String1.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={styles.dropdownItem}
                    >
                      String แบบที่ 1
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="/python/String2.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={styles.dropdownItem}
                    >
                      String แบบที่ 2
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="/python/Lab-String1.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={styles.dropdownItem}
                    >
                      แบบฝึกหัด
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="/python/Basic_input-output-file.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={styles.dropdownItem}
                    >
                      6.4 Basic-Input-output
                    </a>
                  </li>
                </ul>
              </li>

              {/* บทที่ 7 */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#python"
                  role="button"
                  data-bs-toggle="dropdown"
                  style={styles.navLink}
                >
                  บทที่ 7
                </a>
                <ul className="dropdown-menu" style={styles.dropdownMenu}>
                  <li>
                    <a className="dropdown-item" href="#python" style={styles.dropdownItem}>
                      เนื้อหา 7.1
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#python" style={styles.dropdownItem}>
                      เนื้อหา 7.2
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#python" style={styles.dropdownItem}>
                      เนื้อหา 7.3
                    </a>
                  </li>
                </ul>
              </li>

              {/* บทที่ 8 */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#python"
                  role="button"
                  data-bs-toggle="dropdown"
                  style={styles.navLink}
                >
                  บทที่ 8
                </a>
                <ul className="dropdown-menu" style={styles.dropdownMenu}>
                  <li>
                    <a className="dropdown-item" href="#python" style={styles.dropdownItem}>
                      เนื้อหา 8.1
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#python" style={styles.dropdownItem}>
                      เนื้อหา 8.2
                    </a>
                  </li>
                </ul>
              </li>

              {/* บทที่ 9 */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#python"
                  role="button"
                  data-bs-toggle="dropdown"
                  style={styles.navLink}
                >
                  บทที่ 9 - GUI (Tkinter / PyQt)
                </a>
                <ul className="dropdown-menu" style={styles.dropdownMenu}>
                  <li>
                    <a
                      className="dropdown-item"
                      href="https://classroom.google.com/w/NzU2MzQ1MTgyMjgw/tc/NzU2MzQ1MTgyMjk2"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={styles.dropdownItem}
                    >
                      บทที่ 9.1
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="https://github.com/neuronfuzzy/python_code/blob/main/unit9-gui.md"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={styles.dropdownItem}
                    >
                      MD File
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="https://github.com/neuronfuzzy/python_code/issues/10"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={styles.dropdownItem}
                    >
                      ตัวอย่าง
                    </a>
                  </li>
                </ul>
              </li>
            </ul>

            <form className="d-flex" role="search" onSubmit={(e) => e.preventDefault()}>
              <input
                className="form-control me-2"
                type="search"
                placeholder="ค้นหา..."
                aria-label="Search"
              />
              <button className="btn btn-outline-primary" type="submit">
                ค้นหา
              </button>
            </form>
          </div>
        </div>
      </nav>

      <div className="container my-4">
        <div className="row">
          {/* Sidebar เมนูซ้าย */}
          <div className="col-lg-3">
            <div style={styles.aside} className="p-3">
              <h5 className="mb-3">เมนูเพิ่มเติม</h5>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <strong>บทนำเกี่ยวกับ Python</strong>
                  <ul className="list-unstyled ps-3 mt-1">
                    <li>
                      <a
                        href="/python/kmitl_python.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-decoration-none"
                      >
                        คู่มือ Python - KMITL
                      </a>
                    </li>
                    <li>
                      <a
                        href="/python/python001-lab_book-cu.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-decoration-none"
                      >
                        คู่มือ Python - CU
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://github.com/neuronfuzzy/python_code/issues/29"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-decoration-none"
                      >
                        ตัวอย่าง tkinter โจทย์ที่ 5.2
                      </a>
                    </li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>

          {/* เนื้อหาหลัก */}
          <div className="col-lg-6" style={styles.mainContent}>
            <h2 className="mb-4" style={{ color: '#1ea819' }}>
              ความหมาย Python ทั่วไป
            </h2>
            <p>Python คือ ภาษาโปรแกรมคอมพิวเตอร์ระดับสูงที่ได้รับความนิยมอย่างแพร่หลาย...</p>

            <ul>
              <li>
                <strong>สรุปสั้น ๆ:</strong>
                <div className="ps-3 mt-2">
                  <p>
                    <strong>ภาษาโปรแกรมระดับสูง:</strong> Python ถูกออกแบบมาให้เขียนและอ่านได้ง่าย ช่วยให้ผู้เริ่มต้นสามารถเรียนรู้ได้เร็ว.
                  </p>
                  <p>
                    <strong>หลากหลายการใช้งาน:</strong> Python สามารถนำไปใช้ได้ทั้งในงานเว็บ, วิทยาศาสตร์ข้อมูล, การพัฒนาซอฟต์แวร์, ปัญญาประดิษฐ์, และอื่น ๆ.
                  </p>
                  <p>
                    <strong>Open source:</strong> Python เป็นภาษาแบบเปิด ที่มีชุมชนผู้ใช้งานขนาดใหญ่คอยสนับสนุน.
                  </p>
                </div>
              </li>
              <li className="mt-3">
                <strong>รายละเอียดเพิ่มเติม:</strong>
                <div className="ps-3 mt-2">
                  <p>
                    <strong>Guido van Rossum:</strong> เป็นผู้คิดค้นภาษา Python ในปี 1989.
                  </p>
                  <p>
                    <strong>ความง่ายในการเรียนรู้:</strong> Python มีไวยากรณ์ที่เรียบง่ายและเป็นมิตรกับผู้เริ่มต้น.
                  </p>
                  <p>
                    <strong>ความยืดหยุ่น:</strong> Python สามารถทำงานได้บนหลายแพลตฟอร์ม และสามารถนำไปใช้ในงานได้หลากหลาย.
                  </p>
                  <p>
                    <strong>Library และ Frameworks:</strong> มีไลบรารีและเฟรมเวิร์กจำนวนมากที่ช่วยให้การพัฒนาโปรเจกต์ต่าง ๆ ง่ายขึ้น.
                  </p>
                  <p>
                    <strong>Community ที่แข็งแกร่ง:</strong> ชุมชนผู้ใช้งาน Python ที่ใหญ่และกระตือรือร้น ช่วยให้การเรียนรู้และการใช้งานเป็นไปได้อย่างราบรื่น.
                  </p>
                </div>
              </li>
              <li className="mt-3">
                <strong>การใช้งานจริง:</strong>
                <div className="ps-3 mt-2">
                  <p>
                    <strong>เว็บแอปพลิเคชัน:</strong> Facebook, Instagram, YouTube ใช้ Python ในการพัฒนา.
                  </p>
                  <p>
                    <strong>วิทยาศาสตร์ข้อมูล:</strong> Python เป็นภาษาหลักในการวิเคราะห์ข้อมูล, สร้างภาพข้อมูล, และสร้างแบบจำลอง.
                  </p>
                  <p>
                    <strong>ปัญญาประดิษฐ์:</strong> Python ถูกนำมาใช้ในการพัฒนาโมเดล AI และการเรียนรู้ของเครื่อง.
                  </p>
                  <p>
                    <strong>การพัฒนาซอฟต์แวร์:</strong> Python ถูกใช้ในการพัฒนาซอฟต์แวร์หลากหลายประเภท.
                  </p>
                  <p>
                    <strong>การเขียนสคริปต์อัตโนมัติ:</strong> Python สามารถใช้ในการเขียนสคริปต์เพื่อทำงานอัตโนมัติ เช่น การเปลี่ยนชื่อไฟล์จำนวนมาก.
                  </p>
                </div>
              </li>
              <li className="mt-3">
                <a
                  href="https://colab.research.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.customFontSarabun}
                >
                  codeLab Python
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/codespaces"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.customFontSarabun}
                >
                  GitHub CodeSpace Python
                </a>
              </li>
              <li>
                <a
                  href="https://aws.amazon.com/th/what-is/python/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.customFontSarabun}
                >
                  AWS python
                </a>
              </li>
            </ul>

            <h4 className="mt-4">[1-67] Objected Oriented Technologies</h4>
            <a
              href="https://classroom.google.com/c/Njc4NDE0MjExNDgy"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-primary btn-sm mb-3"
            >
              เข้าชั้นเรียน
            </a>

            <h4 className="mt-4">[1-68] Objected Oriented Technologies</h4>
            <a
              href="https://classroom.google.com/c/NzU2MzQ1MTgyMjgw"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-primary btn-sm mb-3"
            >
              เข้าชั้นเรียน
            </a>

            <h4 className="mt-4">[1-69]-Objected Oriented Technologies</h4>
            <a
              href="https://classroom.google.com/c/ODQ4MTE2Nzg1NjYy"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-primary btn-sm"
            >
              (INFO212-IT67/3) รหัสเข้าชั้นเรียน =&gt;&gt; qqr6she5
            </a>
          </div>

          {/* Sidebar ขวา (Portfolio) */}
          <div className="col-lg-3">
            <div style={styles.aside} className="p-3">
              <h5 className="text-center mb-3">Portfolio</h5>
              <div className="card mb-4">
                <img
                  src="/assets/avatar_icon/1212.jpg"
                  style={styles.cardImg}
                  className="card-img-top"
                  alt="Ratiwat Paresri"
                />
                <div className="card-body">
                  <h5 className="card-title">Ratiwat Paresri</h5>
                  <p className="card-text">ประวัติการทำงาน-วิจัยและบริการวิชาการ</p>
                  <a
                    href="/ex_Modal Scroll Example.html"
                    className="btn btn-primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ดูโปรไฟล์
                  </a>
                </div>
              </div>

              <div className="card">
                <div className="card-body">
                  <h5 className="card-title text-danger">Aj-Ratiwat Paresri</h5>
                  <p className="card-text">
                    Lecturer at IT Section in Science and Technologies
                  </p>
                  <a
                    href="/ex_Modal_Scroll2.html"
                    className="btn btn-primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    รายวิชาที่สอน
                  </a>
                </div>
                <img
                  src="./assets/avatar_icon/776688.jpg"
                  style={styles.cardImg}
                  className="card-img-bottom"
                  alt="Aj Ratiwat"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer style={styles.footer}>
        <div className="container">
          <p className="m-0">Assign &amp; Design by Aj_Ratiwat Paresri at IT of PSRU.</p>
        </div>
      </footer>
    </div>
  );
};

export default PythonTutorial;
