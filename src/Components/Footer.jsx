import React from 'react'
import { FaLinkedin } from "react-icons/fa";
// import { FaSquareFacebook } from "react-icons/fa6";
import { IoLogoYoutube } from "react-icons/io";
import { FaTelegram } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";

function Footer() {
  return (
    <>
    <hr />
     
        <footer className=' py-12'>
            <div className="max-w-screen-2x1 container mx-auto px-4 md:px-20 my-20">
                <div className='flex flex-col items-center justify-center'>
                    <div className=' flex space-x-5'>
                        <FaLinkedin size={24}/>
                        {/* <FaSquareFacebook size={24}/> */}
                        <IoLogoYoutube size={24}/>
                        <FaTelegram size={24}/>
                        <FaGithub size={24}/>
                    </div>
                    <div className='mt-8 border-t border-gray-700 pt-8 flex flex-col items-center'>
                        <p className='text-sm'> &copy; 2025 your company. All right reserved.</p> 
                        <p className='text-sm'> Supportive Partner XYZ</p>
                    </div>
                </div>
            </div>
        </footer>
      
    </>
  )
}

export default Footer
