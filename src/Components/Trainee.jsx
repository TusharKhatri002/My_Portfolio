import React from "react";
import { FaBuilding } from "react-icons/fa";
import { MdDateRange } from "react-icons/md";
import { FaLaptopCode } from "react-icons/fa";

function Trainee() {
  return (
    <div
      name="Experince"
      className="max-w-screen-2x1 container mx-auto px-4 md:px-20 my-20"
    >
      <h2 className="text-3xl font-bold  mb-10">
      <h1 className="text-3xl font-bold mb-5">Experince</h1>
        {/* <span className="underline font-semibold text-xl text-amber-500 ">Trainee</span> */}
      </h2>

      <div
        className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border 
                   border-gray-200 dark:border-gray-700 
                   hover:scale-[1.02] transition-all duration-300 
                   animate-[fadeSlide_0.8s_ease]"
      >
        {/* Company Info */}
        <div className="flex items-center gap-3 mb-4">
          <FaBuilding className="text-3xl text-amber-600" />
          <div>
            <h3 className="text-xl font-semibold text-white ">Debugshala</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Frontend Developer Trainee
            </p>
          </div>
        </div>

        {/* Duration */}
        <div className="flex items-center gap-2 mb-4">
          <MdDateRange className="text-xl text-blue-600" />
          <p className="text-gray-700 dark:text-gray-300 font-medium">
            June 2025 - Present
          </p>
        </div>

        {/* Work Description */}
        <div className="flex items-start gap-3">
          {/* <FaLaptopCode className="text-2xl text-green-600 mt-1" /> */}
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                •  Gained hands-on experience in HTML, CSS, JavaScript, ReactJS, and Tailwind CSS.
            <br />
            <span>
                •  Worked on real-world projects, implementing responsive web design and optimizing UI/UX.
            </span>
            <br />
            <span>
                •  Participated in live sessions and interactive learning, enhancing problem-solving and project development.
            </span>
            <br />
                •  Strengthened version control practices using Git and GitHub.
          </p>
        </div>
      </div>
    </div>
  );
}
// Gained hands-on experience in HTML, CSS, JavaScript, ReactJS, and Tailwind CSS.
// Worked on real-world projects, implementing responsive web design and optimizing UI/UX.
// Participated in live sessions and interactive learning, enhancing problem-solving and project development.
// Strengthened version control practices using Git and GitHub.

export default Trainee;
