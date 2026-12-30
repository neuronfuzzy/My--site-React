import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import myLogo from './assets/account-cowboy-hat.svg'
import cyberLogo from './assets/cyb1.png'
import './App.css'
{/* import Navbar Header About Pythontutorial DropdownmenuExample Footer*/}
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import About from "./components/About";
import PythonTutorial from "./components/python";


import Footer from "./components/Footer";

{/* import Promo from "./components/Promo";
import Team from "./components/Team";
import Stats from "./components/Stats";
import Work from "./components/Work";
import Skills from "./components/Skills";
import Pricing from "./components/Pricing"; 
import Contact from "./components/Contact"; 
import PythonTutorial2 from "./components/Rowmenu";
import DropdownMenuExample from "./components/testmenu";*/}




function App() {
  // State สำหรับควบคุมการเปิด-ปิด Sidebar บนหน้าจอมือถือ
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <>
      {/* แถบเมนูด้านบน และ Sidebar */}
      <Navbar
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        closeSidebar={closeSidebar}
      />
      {/* ส่วนหัวเว็บ (Hero Image) */}
      <Header />
      {/* เนื้อหาหลักแต่ละ Section */}
      <About />
{/*   <Promo />
      <Team />
      <Stats />
      <Work /> 
      <Skills />
      <Pricing /> 
      <Contact />
      <PythonTutorial2 />
      <DropdownMenuExample />
      */} 

      <PythonTutorial />


    {/* ส่วนติดต่อ */}

      

      {/* ส่วนท้ายเว็บ */}

      <Footer />
    </>
  )
}

export default App

  //  const [count, setCount] = useState(0)


{/* THis Old Source Code */}  
//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Aj@Ratiwat Paresri</h1>
//           <p>
//             *Edit <code>src/App.jsx</code> and save to test <code>HMR</code> */ 
//             Web Long Learning  <code>By aj@Ratiwat Paresri</code> long life together  <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Site About Me</h2>
//           <p>ติดต่อสอบถาม, ชีวิตยังคงก้าวไป</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//             <li>
//               <a href="https://ajratiwat-frihost.firebaseapp.com/" target="_blank">
//                 <img className="logo" src={cyberLogo} alt="" />
//                 Web Learning ajRatiwat
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>ช่องทางการติดต่อ</h2>
//           <p>มาร่วมกันshare Knowleage community</p>
//           <ul>
//             <li>
//              {/*<a href="https://github.com/vitejs/vite" target="_blank"> */}
//              <a href="https://github.com/neuronfuzzy" target="_blank"> 
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#account-cowboy-hat"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// } */ }
  
// export default App
