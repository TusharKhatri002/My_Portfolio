// import React from "react";
// import reactjs from "../../public/reactjs.png";
// import javascript from "../../public/javascript.png";

// function Portfolio() {
//   const cardItems = [
//     {
//       id: 1,
//       logo: reactjs,
//       name: "react",
//     },
//     {
//       id: 2,
//       logo: javascript,
//       name: "javascript",
//     },
//   ];
//   return (
//     <div name="Portfolio" className="max-w-screen-2x1 container mx-auto px-4 md:px-20 my-20">
//       <div>
//         <h1 className="text-3xl font-bold mb-5">PortFolio</h1>
//         <span className="underline font-semibold">Featred Projects</span>

//         <div className="grid grid-cols-1 md:grid-cols-3 md:gap-40 gap-9 my-5">
//           {cardItems.map(({ id, logo, name }) => (
//             <div className="md:w-[300px] md:h-[300px] border-[2px]-white rounded-2lg shadow-lg p-1 cursor-pointer hover:scale-110 duration-300" key={id}>
//               <img src={logo} className="w-[120px] h-[120px] p-1 rounded-full border-[2px]-white" alt="" />
//               <div>
//                 <div className="px-2 font-bold text-xl mb-2">{name}</div>
//                 <p className="px-2 text-gray-700">
//                   Lorem ipsum, dolor sit amet consectetur adipisi, dolorum?
//                 </p>
//               </div>
//               <div className=" px-4 py-4 space-x-2 justify-around">
//                 <button  className="bg-blue-500 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded">Video</button>
//                 <button className="bg-green-500 hover:bg-green-700 text-white font-bold px-4 py-2 rounded">source code </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Portfolio;












import React from "react";
// import reactjs from "../../public/reactjs.png";
import pizza from "../../public/pizza.png";
import portfolio from "../../public/portfolio.png";
import hotel from "../../public/hotel.png";

function Portfolio() {
  const cardItems = [
    {
      id: 1,
      logo: pizza,
      name: "Pizza Web App",
      description: "A React.js based pizza ordering website with interactive UI and real-time updates.",
      technologies: ["React.js", "Tailwind CSS", "Vite"],
      liveLink: "https://pizza-web-eta-ten.vercel.app",
      codeLink: "https://github.com/TusharKhatri002/pizza_web.git",
    },
    {
      id: 2,
      logo: portfolio,
      name: "My Portfolio Website",
      description: "A personal portfolio built with React and Tailwind CSS to showcase my projects.",
      technologies: ["React.js", "Tailwind CSS", "Vite"],
      liveLink: "./",
      codeLink: "https://github.com/yourusername/portfolio",

    },
    {
      id: 3,
      logo: hotel,
      name: "Hotel Booking Web",
      description: "A hotel booking website built using JavaScript to browse rooms, check availability, and make reservations.",
      technologies: ["JavaScript", "HTML5", "CSS3"],
      liveLink: "https://hotelbooking-peach.vercel.app/",
      codeLink: "https://github.com/TusharKhatri002/hotelbooking.git",
    },
    
  ];

  return (
    <div name="Projects" className="max-w-screen-2x1 container mx-auto px-4 md:px-20 my-20">
      <div>
        <h1 className="text-3xl font-bold mb-5">Projects</h1>
        <span className="underline font-semibold text-amber-500">Learning Projects</span>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-9 my-5">
          {cardItems.map(({ id, logo, name, description, technologies, liveLink, codeLink }) => (
            <div
              key={id}
              className="md:w-[300px] md:h-[400px] border-2 border-gray-200 rounded-xl shadow-lg p-4 cursor-pointer hover:scale-105 duration-300 flex flex-col items-center text-center bg-white"
            >
              <img
                src={logo}
                className="w-[120px] h-[120px] p-1 rounded-full border-2 border-gray-300 mb-3"
                alt={name}
              />
              <h2 className="font-bold text-xl mb-2">{name}</h2>
              <p className="text-gray-700 text-sm mb-3">{description}</p>

              {/* Technologies Section */}
              <div className="mb-3">
                <h3 className="text-gray-800 font-semibold text-sm mb-1">Technologies Used:</h3>
                <div className="flex flex-wrap justify-center gap-2">
                  {technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="bg-amber-100 text-amber-800 px-2 py-1 text-xs font-medium rounded-full border border-amber-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex space-x-3 mt-auto">
                <a href={liveLink} target="_blank" rel="noopener noreferrer">
                  <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded">
                    Live Demo
                  </button>
                </a>
                <a href={codeLink} target="_blank" rel="noopener noreferrer">
                  <button className="bg-green-500 hover:bg-green-700 text-white font-bold px-4 py-2 rounded">
                    Source Code
                  </button>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Portfolio;
