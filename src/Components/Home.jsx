import React from "react";

import pic from "../../public/photo.png";

import { FaSquareFacebook } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io";
import { FaTelegram } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";

import { IoLogoHtml5 } from "react-icons/io5";
import { IoLogoCss3 } from "react-icons/io5";
import { IoLogoJavascript } from "react-icons/io5";
import { FaReact } from "react-icons/fa";

import { ReactTyped } from "react-typed";

function Home() {
  return (
    <>
      <div
        name="Home"
        className="max-w-screen-2x1 container mx-auto px-4 md:px-20 my-20"
      >
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/2 mt-12 md:mt-24 space-y-2 order-2 md:order-1">
            <span className="text-xl ">Welcome In My Feed </span>
            <div className="flex space-x-1 text-2xl md:text-4xl">
              <h1>Hello, I'm a </h1>
              {/* <span className="text-red-700 font-bold">Developer</span> */}
              <ReactTyped
                className="text-red-700 font-bold"
                strings={["Developer", "Programmer", "Codder"]}
                typeSpeed={40}
                backSpeed={50}
                loop={true}
              />
            </div>
            <br />
            <p className="text-sm md:text-md text-justify">
              I am a passionate Frontend Developer with a strong focus on
              creating responsive, user-friendly, and visually appealing web
              applications. I enjoy turning ideas into interactive experiences
              using modern technologies like React.js, JavaScript, and Tailwind
              CSS, while constantly learning and improving my skills to build
              clean and efficient interfaces.
            </p>
            <br />
            {/* Social media icons */}
            <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
              <div className="space-y-1">
                <h1 className=" font-bold text-center md:text-left">
                  Available on
                </h1>
                <ul className=" flex space-x-2">
                  <li>
                    <a href="https://www.facebook.com/" target="blank">
                      <FaSquareFacebook className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.linkedin.com/in/tushar-khatri-01545b262/"
                      target="blank"
                    >
                      <FaLinkedin className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                  <li>
                    <a href="https://youtube.com/" target="blank">
                      <IoLogoYoutube className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                  <li>
                    <a href="https://web.telegram.org/" target="blank">
                      <FaTelegram className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                  <li>
                    <a href="https://github.com/TusharKhatri002" target="blank">
                      <FaGithub className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-1">
                <h1 className=" font-bold"> Currently Working on </h1>
                <div className=" flex space-x-5">
                  <IoLogoHtml5 className="text-2xl md:ext-3xl hover:scale-110 duration-200 rounded-full " />
                  <IoLogoCss3 className="text-2xl md:ext-3xl hover:scale-110 duration-200 rounded-full " />
                  <IoLogoJavascript className="text-2xl md:ext-3xl hover:scale-110 duration-200 rounded-full " />
                  <FaReact className="text-2xl md:ext-3xl hover:scale-110 duration-200 rounded-full " />
                </div>
              </div>
            </div>
          </div>

          <div className="md:w-1/2 md:ml-48 md:mt-13 mt-8 order-1">
            <img
              src={pic}
              className="rounded-full md:w-[450px] md:h-[450px]"
              alt=""
            />
          </div>
        </div>
      </div>
      <hr />
    </>
  );
}

export default Home;
