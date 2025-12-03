// import React, { useState, useEffect } from "react";
// import pic from "../../public/photo.png";
// import { FiMenu } from "react-icons/fi";
// import { IoClose } from "react-icons/io5";
// import { Link } from "react-scroll";

// // import { BsMoonStarsFill } from "react-icons/bs";
// // import { BsSunFill } from "react-icons/bs";

// function Navbar() {
//   const [menu, setmenu] = useState(false);
//   const [theme, setTheme] = useState("light");

//   // ✅ Load theme from localStorage
//   // useEffect(() => {
//   //   const savedTheme = localStorage.getItem("theme");
//   //   if (savedTheme) {
//   //     setTheme(savedTheme);
//   //     document.documentElement.classList.toggle("dark", savedTheme === "dark");
//   //   }
//   // }, []);

//   // ✅ Toggle theme
//   // const toggleTheme = () => {
//   //   const newTheme = theme === "light" ? "dark" : "light";
//   //   setTheme(newTheme);
//   //   localStorage.setItem("theme", newTheme);
//   //   document.documentElement.classList.toggle("dark", newTheme === "dark");
//   // };

//   const navItems = [
//     { id: 1, text: "Home" },
//     { id: 2, text: "About" },
//     { id: 3, text: "Projects" },
//     { id: 4, text: "Experince"},
//     { id: 5, text: "Skills" },
//     { id: 6, text: "Contact" },
//   ];

//   return (
//     <>
//       <div
//         className="
//         w-full bg-white dark:bg-gray-800 text-black dark:text-white 
//         px-4 md:px-20 shadow-md fixed 
//         top-0 left-0 right-0 z-50 h-16
//         animate-[fadeSlide_0.6s_ease]
//         "
//       >
//         <div className="flex justify-between items-center h-16">
          
//           {/* Logo */}
//           <div className="flex space-x-2 items-center">
//             <img
//               src={pic}
//               className="h-12 w-12 rounded-full hover:scale-110 transition-all duration-300"
//               alt=""
//             />
//             <h1 className="font-semibold text-xl cursor-pointer">
//               Tushar <span className="text-amber-600">Khatri</span>
//               <p className="text-sm">Frontend Developer</p>
//             </h1>
//           </div>

//           {/* Navbar Items + Theme Toggle */}
//           <div className="flex items-center space-x-5">

//             {/* Desktop Navbar */}
//             <ul className="hidden md:flex space-x-8">
//               {navItems.map(({ id, text }) => (
//                 <li
//                   key={id}
//                   className="hover:scale-110 hover:text-amber-600 transition-all duration-300 cursor-pointer"
//                 >
//                   <Link
//                     to={text}
//                     smooth={true}
//                     duration={500}
//                     offset={-70}
//                   >
//                     {text}
//                   </Link>
//                 </li>
//               ))}
//             </ul>

//             {/* ✅ Theme Toggle Button */}
//             {/* <button
//               onClick={toggleTheme}
//               className="text-2xl p-2 rounded-full bg-gray-200 dark:bg-gray-700 transition-all duration-300"
//             >
//               {theme === "light" ? (
//                 <BsMoonStarsFill className="text-gray-900" />
//               ) : (
//                 <BsSunFill className="text-yellow-400" />
//               )}
//             </button> */}

//             {/* Mobile Icon */}
//             <div onClick={() => setmenu(!menu)} className="md:hidden cursor-pointer">
//               {menu ? <IoClose size={28} /> : <FiMenu size={28} />}
//             </div>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {menu && (
//           <div className="bg-white dark:bg-gray-800 animate-slideIn">
//             <ul className="md:hidden flex flex-col h-screen items-center justify-center space-y-6 text-xl font-semibold">
//               {navItems.map(({ id, text }) => (
//                 <li
//                   key={id}
//                   className="hover:scale-110 hover:text-amber-600 transition-all duration-300 cursor-pointer"
//                 >
//                   <Link
//                     onClick={() => setmenu(false)}
//                     to={text}
//                     smooth={true}
//                     duration={500}
//                     offset={-70}
//                   >
//                     {text}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}
//       </div>
//     </>
//   );
// }

// export default Navbar;





import React, { useState } from "react";
import pic from "../../public/photo.png";
import { FiMenu } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import { Link } from "react-scroll";

function Navbar() {
  const [menu, setmenu] = useState(false);

  const navItems = [
    { id: 1, text: "Home" },
    { id: 2, text: "About" },
    { id: 3, text: "Projects" },
    { id: 4, text: "Experince" },
    { id: 5, text: "Skills" },
    { id: 6, text: "Contact" },
  ];

  return (
    <>
      <div
        className="
        w-full bg-white dark:bg-gray-800 text-black dark:text-white 
        px-4 md:px-20 shadow-md fixed 
        top-0 left-0 right-0 z-50 h-16
        animate-[fadeSlide_0.6s_ease]
        "
      >
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <div className="flex space-x-2 items-center">
            <img
              src={pic}
              className="h-12 w-12 rounded-full hover:scale-110 transition-all duration-300"
              alt=""
            />
            <h1 className="font-semibold text-xl cursor-pointer">
              Tushar <span className="text-amber-600">Khatri</span>
              <p className="text-sm">Frontend Developer</p>
            </h1>
          </div>

          {/* Navbar Items */}
          <div className="flex items-center space-x-5">

            {/* Desktop Navbar */}
            <ul className="hidden md:flex space-x-8">
              {navItems.map(({ id, text }) => (
                <li
                  key={id}
                  className="hover:scale-110 hover:text-amber-600 transition-all duration-300 cursor-pointer"
                >
                  <Link
                    to={text}
                    smooth={true}
                    duration={500}
                    offset={-70}
                  >
                    {text}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Mobile Icon */}
            <div onClick={() => setmenu(!menu)} className="md:hidden cursor-pointer">
              {menu ? <IoClose size={28} /> : <FiMenu size={28} />}
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {menu && (
          <div className="bg-white dark:bg-gray-800 animate-slideIn">
            <ul className="md:hidden flex flex-col h-screen items-center justify-center space-y-6 text-xl font-semibold">
              {navItems.map(({ id, text }) => (
                <li
                  key={id}
                  className="hover:scale-110 hover:text-amber-600 transition-all duration-300 cursor-pointer"
                >
                  <Link
                    onClick={() => setmenu(false)}
                    to={text}
                    smooth={true}
                    duration={500}
                    offset={-70}
                  >
                    {text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
}

export default Navbar;
