import React from "react";

function About() {
  return (
    <>
      <div
        name="About"
        className="max-w-screen-2x1 container mx-auto px-4 md:px-20 my-20"
      >
        <h1 className="text-3xl font-bold mb-5">About</h1>

        <p>
          I am seeking opportunities to join a company that can help me in
          enhancing my skills, strengthening my knowledge and realising my
          potential. I am willing to explore a wide variety of opportunities
          that can help me gain perspective.
        </p>
        <br />

        <div>
          <h1 className="text-amber-500 font-semibold text-xl">
            Education
          </h1>
          <span>
            <span className="font-bold">
              {" "}
             • Mahakal Institute of Technology, Ujjain{" "}
            </span>
            <br />
            Bachelor of Technology in Information technology (August 2020 - July
            2024)
            <br />
            CGPA: 8.22/10
          </span>

          <br />
          <br />

          <h1 className="text-amber-500 font-semibold text-xl">
            Skills and Experties
          </h1>
          <span>
            <span onCanPlaylassName="font-bold">• Programming Languages: </span> HTML,
            CSS, JavaScript, ReactJS, TailwindCSS, Bootstrap 
            <br />
            <span className="font-bold">• Soft Skills:</span> Communication,
            Teamwork
            <br />
            <span className="font-bold">• Others:</span> MSWord, PowerPoint,
            GitHub, VScode
          </span>

          <br />
          <br />

          <h1 className="text-amber-500 font-semibold text-xl">
            Trainee
          </h1>
          <span>
            <span cassName="font-bold text-gray-800">• Debugshala </span>
            <br />
            Frontend developer | June 2025 - Present
            <br />
            Collaborated with the development team to build and optimize responsive web
            interfaces using React.js, HTML, CSS, and JavaScript, improving user
            performance.
          </span>

          <br />
          <br />

          <h1 className="text-amber-500 font-semibold text-xl">
            Achievements and Awards
          </h1>
          <span>
            <span>• Microsoft Azure - </span> Fundamentals AZ-900
            <br />
            <span>• Universal Informatics — </span>Web Developer Trainee Learn to Develop front-end code for website and web application.
          </span>

          <br />
          <br />

          {/* <h1 className="text-amber-500 font-semibold text-xl">
            Mission Statement
          </h1>
          <span>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Id minima
            fugiat consectetur pariatur quas, molestiae explicabo sequi quasi
            accusamus quam temporibus aut itaque, cupiditate modi quis ratione?
          </span> */}
        </div>
      </div>
    </>
  );
}

export default About;
