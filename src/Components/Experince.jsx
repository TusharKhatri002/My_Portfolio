import React from 'react'
import html from "../../public/html.png"
import css from "../../public/css.jpg"
import javascript from "../../public/javascript.png"
import react from "../../public/reactjs.png"
import java from "../../public/tailwind.png"

function Experince() {
  const cardItems = [
      {
        id: 1,
        logo: html,
        name: "HTML",
      },
      {
        id: 2,
        logo: css,
        name: "CSS",
      },
      {
        id: 3,
        logo: javascript,
        name: "Javascript",
      },
      {
        id: 4,
        logo: react,
        name: "ReactJs",
      },
      {
        id: 5,
        logo: java,
        name: "TailwindCSS",
      },
    ];
    return (
      <div name="Skills" className="max-w-screen-2x1 container mx-auto px-4 md:px-20 my-20">
        <div>
          <h1 className="text-3xl font-bold mb-5">Skills</h1>
          <p className=" font-semibold">
            I've more than 6 month of experiance in below technology.
          </p>
  
          <div className="grid grid-cols-2 md:grid-cols-5 mt-18 gap-9 my-3">
            {cardItems.map(({ id, logo, name }) => (
              <div className=" flex flex-col items-center justify-center   border-[2px]-white rounded-full shadow-lg p-1 cursor-pointer hover:scale-110 duration-300" 
              key={id}>

                <img src={logo} className="w-[120px]  p-1 rounded-full border-[2px]-white" alt="" />
                
                <div>
                  <div className="px-2 font-bold text-xl mb-2">{name}</div>
                 
                </div>
               
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
  

export default Experince
