import React, { useState } from 'react';

const PythonTutorial2 = () => {
  const [openMenu, setOpenMenu] = useState(null);

  // ข้อมูลเมนูบทที่ 1 - 9 และเมนูย่อยทั้งหมด
  const chapters = [
    {
      id: 1,
      label: 'บทที่ 1',
      title: 'บทที่ 1 พื้นฐาน Python',
      items: [
        { label: '1.1 พื้นฐาน python', href: './python/python_cmu1.pdf' },
        { label: '1.2 พื้นฐาน Python CMU', href: './python/kmitl_python.pdf' },
        { divider: true },
        { label: '1.3 ตัวอย่างโปรแกรม', href: 'https://github.com/neuronfuzzy/python_code/issues/1' },
      ],
    },
    {
      id: 2,
      label: 'บทที่ 2',
      title: 'บทที่ 2 Function',
      items: [
        { label: '2.1 Python Introduction', href: './python/บทที่2_python.pdf' },
        { label: '2.2 Basic Function', href: './python/Basic_function1.pdf' },
        { label: '2.3 คู่มือ Python ฉบับเต็ม', href: './python/ProgrammingExpertwithPython.pdf' },
        { label: '2.4 ตัวแปรและข้อความ', href: './python/ตัวแปรและข้อความ.pdf' },
        { divider: true },
        { label: '2.5 ตัวอย่าง Source Code', href: 'https://github.com/neuronfuzzy/python_code/pull/27' },
      ],
    },
    {
      id: 3,
      label: 'บทที่ 3',
      title: 'บทที่ 3 Conditional',
      useSarabun: true,
      items: [
        { label: '3.1 Selection แบบที่ 1', href: './python/python_cmu1_selecton.pdf' },
        { label: '3.2 Selection แบบที่ 2', href: './python/แบบฝึกหัดselection-condiftion1.pdf' },
        { divider: true },
        { label: '3.3 ตัวอย่างที่ 3.1', href: 'https://github.com/neuronfuzzy/python_code/issues/3' },
        { label: 'ตัวอย่างที่ 3.2', href: 'https://github.com/neuronfuzzy/python_code/blob/code_unit5_new/unit5-v01.md' },
        { label: 'ตัวอย่างที่ 3.3', href: 'https://github.com/neuronfuzzy/python_code/blob/code_unit5_new/unit5-v02.md' },
      ],
    },
    {
      id: 4,
      label: 'บทที่ 4',
      title: 'บทที่ 4 List Tuple Dictionary',
      useSarabun: true,
      items: [
        { label: '4.1 แบบ List', href: './python/list_python.pdf' },
        { label: '4.2 แบบ Tuple', href: '#' },
        { label: '4.3 แบบ Dictionary', href: './python/set_dataDictionary.pdf' },
        { divider: true },
        { label: '4.4 ตัวอย่างที่ 4.1', href: 'https://github.com/neuronfuzzy/python_code/issues/4' },
        { label: '4.5 ตัวอย่างที่ 4.2', href: 'https://github.com/neuronfuzzy/python_code/issues/4' },
      ],
    },
    {
      id: 5,
      label: 'บทที่ 5',
      title: 'บทที่ 5 File I/O',
      items: [
        { label: 'Text File', href: 'https://github.com/neuronfuzzy/python_code/issues/7' },
        { label: 'CSV File', href: 'https://github.com/neuronfuzzy/python_code/issues/8' },
        { label: 'JSON File', href: 'https://github.com/neuronfuzzy/python_code/issues/9' },
      ],
    },
    {
      id: 6,
      label: 'บทที่ 6',
      title: 'บทที่ 6 - String',
      items: [
        { label: 'String แบบที่ 1', href: './python/String1.pdf' },
        { label: 'String แบบที่ 2', href: './python/String2.pdf' },
        { label: 'แบบฝึกหัด', href: './python/Lab-String1.pdf' },
        { label: '6.4 Basic-Input-output', href: './python/Basic_input-output-file.pdf' },
      ],
    },
    {
      id: 7,
      label: 'บทที่ 7',
      title: 'บทที่ 7',
      items: [
        { label: 'เนื้อหา 7.1', href: '#' },
        { label: 'เนื้อหา 7.2', href: '#' },
        { label: 'เนื้อหา 7.3', href: '#' },
      ],
    },
    {
      id: 8,
      label: 'บทที่ 8',
      title: 'บทที่ 8',
      items: [
        { label: 'เนื้อหา 8.1', href: '#' },
        { label: 'เนื้อหา 8.2', href: '#' },
      ],
    },
    {
      id: 9,
      label: 'บทที่ 9',
      title: 'บทที่ 9 - GUI (Tkinter / PyQt)',
      items: [
        { label: 'บทที่ 9.1', href: 'https://classroom.google.com/w/NzU2MzQ1MTgyMjgw/tc/NzU2MzQ1MTgyMjk2' },
        { label: 'MD File', href: 'https://github.com/neuronfuzzy/python_code/blob/main/unit9-gui.md' },
        { label: 'ตัวอย่าง', href: 'https://github.com/neuronfuzzy/python_code/issues/10' },
      ],
    },
  ];

  // สไตล์ภายใน (Inline Styles)
  const styles = {
    body: {
      fontFamily: "'Niramit', sans-serif",
      fontSize: '14px',
      lineHeight: '1.6',
      color: '#333',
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
    navbar: {
      backgroundColor: '#f8f9fa',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      padding: '0.5rem 0',
    },
    navContainer: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: '10px',
    },
    navList: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      listStyle: 'none',
      margin: 0,
      padding: 0,
      gap: '4px',
      flexWrap: 'wrap',
    },
    navItem: {
      position: 'relative',
    },
    navLink: {
      fontFamily: "'Kanit', sans-serif",
      fontSize: '0.98rem',
      fontWeight: 500,
      color: '#333',
      textDecoration: 'none',
      padding: '8px 12px',
      borderRadius: '6px',
      display: 'inline-block',
      cursor: 'pointer',
      whiteSpace: 'nowrap',
      backgroundColor: 'transparent',
      border: 'none',
    },
    navLinkActive: {
      backgroundColor: '#e9ecef',
      color: '#6f1e99',
    },
    dropdownMenu: {
      position: 'absolute',
      top: '100%',
      left: 0,
      minWidth: '230px',
      backgroundColor: '#ffffff',
      border: '1px solid rgba(0,0,0,0.12)',
      borderRadius: '8px',
      boxShadow: '0 6px 16px rgba(0, 0, 0, 0.12)',
      listStyle: 'none',
      margin: 0,
      padding: '6px 0',
      zIndex: 1050,
      fontFamily: "'Niramit', sans-serif",
      fontSize: '15px',
    },
    dropdownHeader: {
      fontFamily: "'Kanit', sans-serif",
      fontSize: '13px',
      fontWeight: 600,
      color: '#6f1e99',
      padding: '6px 16px',
      borderBottom: '1px solid #eee',
      marginBottom: '4px',
    },
    dropdownItem: {
      display: 'block',
      padding: '8px 18px',
      color: '#333',
      textDecoration: 'none',
      whiteSpace: 'nowrap',
    },
    divider: {
      height: '1px',
      backgroundColor: '#e9ecef',
      margin: '6px 0',
      border: 'none',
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
    <div style={styles.body}>
      {/* Header */}
      <header style={styles.header}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-12 text-center text-md-start">
              <h1 style={styles.headerH1}>เอกสารการสอน Python by Aj-Ratiwat Paresri at IT/PSRU</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Navbar แนวนอน (เมนูบทที่ 1 - 9 พร้อมเมนูย่อย) */}
      <nav style={styles.navbar}>
        <div className="container" style={styles.navContainer}>
          <a
            className="navbar-brand fw-bold text-primary"
            href="#"
            style={{ textDecoration: 'none', fontFamily: "'Kanit', sans-serif", fontSize: '1.1rem', whiteSpace: 'nowrap' }}
          >
            คู่มือ Python
          </a>

          <ul style={styles.navList}>
            {chapters.map((chapter) => {
              const isOpen = openMenu === chapter.id;
              return (
                <li
                  key={chapter.id}
                  style={styles.navItem}
                  onMouseEnter={() => setOpenMenu(chapter.id)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <button
                    type="button"
                    style={{
                      ...styles.navLink,
                      ...(isOpen ? styles.navLinkActive : {}),
                    }}
                    onClick={() => setOpenMenu(isOpen ? null : chapter.id)}
                  >
                    {chapter.label} ▾
                  </button>

                  {isOpen && (
                    <ul style={styles.dropdownMenu}>
                      <li style={styles.dropdownHeader}>{chapter.title}</li>
                      {chapter.items.map((item, idx) =>
                        item.divider ? (
                          <li key={idx}>
                            <hr style={styles.divider} />
                          </li>
                        ) : (
                          <li key={idx}>
                            <a
                              href={item.href}
                              target={item.href !== '#' ? '_blank' : undefined}
                              rel={item.href !== '#' ? 'noopener noreferrer' : undefined}
                              style={{
                                ...styles.dropdownItem,
                                ...(chapter.useSarabun ? styles.customFontSarabun : {}),
                              }}
                              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f1f3f5')}
                              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                            >
                              {item.label}
                            </a>
                          </li>
                        )
                      )}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>

          <form className="d-flex" role="search" onSubmit={(e) => e.preventDefault()}>
            <input
              className="form-control form-control-sm me-2"
              type="search"
              placeholder="ค้นหา..."
              aria-label="Search"
              style={{ width: '140px' }}
            />
            <button className="btn btn-outline-primary btn-sm" type="submit">
              ค้นหา
            </button>
          </form>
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
                    <li><a href="./python/kmitl_python.pdf" target="_blank" rel="noopener noreferrer" className="text-decoration-none">คู่มือ Python - KMITL</a></li>
                    <li><a href="./python/python001-lab_book-cu.pdf" target="_blank" rel="noopener noreferrer" className="text-decoration-none">คู่มือ Python - CU</a></li>
                    <li><a href="https://github.com/neuronfuzzy/python_code/issues/29" target="_blank" rel="noopener noreferrer" className="text-decoration-none">ต้วอย่าง tkinter โจทย์ที่ 5.2</a></li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>

          {/* เนื้อหาหลัก */}
          <div className="col-lg-6" style={styles.mainContent}>
            <h2 className="mb-4" style={{ color: '#1ea819' }}>ความหมาย Python ทั่วไป</h2>
            <p>Python คือ ภาษาโปรแกรมคอมพิวเตอร์ระดับสูงที่ได้รับความนิยมอย่างแพร่หลาย...</p>

            <ul>
              <li>
                <strong>สรุปสั้น ๆ:</strong>
                <div className="ps-3 mt-2">
                  <p><strong>ภาษาโปรแกรมระดับสูง:</strong> Python ถูกออกแบบมาให้เขียนและอ่านได้ง่าย ช่วยให้ผู้เริ่มต้นสามารถเรียนรู้ได้เร็ว.</p>
                  <p><strong>หลากหลายการใช้งาน:</strong> Python สามารถนำไปใช้ได้ทั้งในงานเว็บ, วิทยาศาสตร์ข้อมูล, การพัฒนาซอฟต์แวร์, ปัญญาประดิษฐ์, และอื่น ๆ.</p>
                  <p><strong>Open source:</strong> Python เป็นภาษาแบบเปิด ที่มีชุมชนผู้ใช้งานขนาดใหญ่คอยสนับสนุน.</p>
                </div>
              </li>
              <li className="mt-3">
                <strong>รายละเอียดเพิ่มเติม:</strong>
                <div className="ps-3 mt-2">
                  <p><strong>Guido van Rossum:</strong> เป็นผู้คิดค้นภาษา Python ในปี 1989.</p>
                  <p><strong>ความง่ายในการเรียนรู้:</strong> Python มีไวยากรณ์ที่เรียบง่ายและเป็นมิตรกับผู้เริ่มต้น.</p>
                  <p><strong>ความยืดหยุ่น:</strong> Python สามารถทำงานได้บนหลายแพลตฟอร์ม และสามารถนำไปใช้ในงานได้หลากหลาย.</p>
                  <p><strong>Library และ Frameworks:</strong> มีไลบรารีและเฟรมเวิร์กจำนวนมากที่ช่วยให้การพัฒนาโปรเจกต์ต่าง ๆ ง่ายขึ้น.</p>
                  <p><strong>Community ที่แข็งแกร่ง:</strong> ชุมชนผู้ใช้งาน Python ที่ใหญ่และกระตือรือร้น ช่วยให้การเรียนรู้และการใช้งานเป็นไปได้อย่างราบรื่น.</p>
                </div>
              </li>
              <li className="mt-3">
                <strong>การใช้งานจริง:</strong>
                <div className="ps-3 mt-2">
                  <p><strong>เว็บแอปพลิเคชัน:</strong> Facebook, Instagram, YouTube ใช้ Python ในการพัฒนา.</p>
                  <p><strong>วิทยาศาสตร์ข้อมูล:</strong> Python เป็นภาษาหลักในการวิเคราะห์ข้อมูล, สร้างภาพข้อมูล, และสร้างแบบจำลอง.</p>
                  <p><strong>ปัญญาประดิษฐ์:</strong> Python ถูกนำมาใช้ในการพัฒนาโมเดล AI และการเรียนรู้ของเครื่อง.</p>
                  <p><strong>การพัฒนาซอฟต์แวร์:</strong> Python ถูกใช้ในการพัฒนาซอฟต์แวร์หลากหลายประเภท.</p>
                  <p><strong>การเขียนสคริปต์อัตโนมัติ:</strong> Python สามารถใช้ในการเขียนสคริปต์เพื่อทำงานอัตโนมัติ เช่น การเปลี่ยนชื่อไฟล์จำนวนมาก.</p>
                </div>
              </li>
              <li className="mt-3">
                <a href="https://colab.research.google.com/" target="_blank" rel="noopener noreferrer" style={styles.customFontSarabun}>codeLab Python</a>
              </li>
              <li>
                <a href="https://github.com/codespaces" target="_blank" rel="noopener noreferrer" style={styles.customFontSarabun}>GitHub CodeSpace Python</a>
              </li>
              <li>
                <a href="https://aws.amazon.com/th/what-is/python/" target="_blank" rel="noopener noreferrer" style={styles.customFontSarabun}>AWS python</a>
              </li>
            </ul>

            <h4 className="mt-4">[1-67] Objected Oriented Technologies</h4>
            <a href="https://classroom.google.com/c/Njc4NDE0MjExNDgy" target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary btn-sm mb-3">เข้าชั้นเรียน</a>

            <h4 className="mt-4">[1-68] Objected Oriented Technologies</h4>
            <a href="https://classroom.google.com/c/NzU2MzQ1MTgyMjgw" target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary btn-sm mb-3">เข้าชั้นเรียน</a>

            <h4 className="mt-4">[1-69]-Objected Oriented Technologies</h4>
            <a href="https://classroom.google.com/c/ODQ4MTE2Nzg1NjYy" target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary btn-sm">
              (INFO212-IT67/3) รหัสเข้าชั้นเรียน =&gt;&gt; qqr6she5
            </a>
          </div>

          {/* Sidebar ขวา (Portfolio) */}
          <div className="col-lg-3">
            <div style={styles.aside} className="p-3">
              <h5 className="text-center mb-3">Portfolio</h5>
              <div className="card mb-4">
                <img src="./assets/avatar_icon/1212.jpg" style={styles.cardImg} className="card-img-top" alt="Ratiwat Paresri" />
                <div className="card-body">
                  <h5 className="card-title">Ratiwat Paresri</h5>
                  <p className="card-text">ประวัติการทำงาน-วิจัยและบริการวิชาการ</p>
                  <a href="./ex_Modal Scroll Example.html" className="btn btn-primary" target="_blank" rel="noopener noreferrer">ดูโปรไฟล์</a>
                </div>
              </div>

              <div className="card">
                <div className="card-body">
                  <h5 className="card-title text-danger">Aj-Ratiwat Paresri</h5>
                  <p className="card-text">Lecturer at IT Section in Science and Technologies</p>
                  <a href="./ex_Modal_Scroll2.html" className="btn btn-primary" target="_blank" rel="noopener noreferrer">รายวิชาที่สอน</a>
                </div>
                <img src="./assets/avatar_icon/776688.jpg" style={styles.cardImg} className="card-img-bottom" alt="Aj Ratiwat" />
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

export default PythonTutorial2;
