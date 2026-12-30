import React, { useState } from 'react';

const DropdownMenuExample = () => {
  // เก็บ index ของเมนูที่กำลังเปิดอยู่ (null = ปิดทั้งหมด)
  const [openIndex, setOpenIndex] = useState(null);

  // ข้อมูลเมนูหลักและเมนูย่อย
  const menuData = [
    {
      title: 'บทที่ 1 พื้นฐาน Python',
      subMenus: [
        { label: '1.1 พื้นฐาน Python', link: '/public/python/python_cmu1.pdf' },
        { label: '1.2 พื้นฐาน Python CMU', link: '/public/python/kmitl_python.pdf' },
        { label: '1.3 ตัวอย่างโปรแกรม', link: 'https://github.com/neuronfuzzy/python_code/issues/1' },
      ],
    },
    {
      title: 'บทที่ 2 Function',
      subMenus: [
        { label: '2.1 Python Introduction', link: '/public/python/บทที่2_python.pdf' },
        { label: '2.2 Basic Function', link: '/public/python/Basic_function1.pdf' },
        { label: '2.3 คู่มือ Python ฉบับเต็ม', link: './src/assets/pdf/ProgrammingExpertwithPython.pdf' },
      ],
    },
    {
      title: 'บทที่ 3 Function',
      subMenus: [
        { label: '3.1 Python Introduction', link: './src/assets/pdf/python_cmu1_selecton.pdf' },
        { label: '3.2 Basic Function', link: './python/แบบฝึกหัด' },
        { label: '3.3 คู่มือ Python ฉบับเต็ม', link: './python/ProgrammingExpertwithPython.pdf' },
      ],
    },
  ];

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light px-3">
      <ul className="navbar-nav">
        {menuData.map((menu, index) => (
          <li key={index} className="nav-item dropdown">
            {/* ปุ่มเมนูหลัก */}
            <button
              className="nav-link dropdown-toggle btn btn-link text-decoration-none"
              onClick={() => handleToggle(index)}
            >
              {menu.title}
            </button>

            {/* เมนูย่อย (แสดงเมื่อ openIndex ตรงกับ index นี้) */}
            {openIndex === index && (
              <ul className="dropdown-menu show">
                {menu.subMenus.map((sub, subIndex) => (
                  <li key={subIndex}>
                    <a
                      className="dropdown-item"
                      href={sub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {sub.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>

  );
};

export default DropdownMenuExample;
