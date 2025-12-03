import React from 'react'
import { useForm } from "react-hook-form";
import axios from "axios";



function Contact() {

    const { register, handleSubmit, watch, formState: { errors } } = useForm();
    const onSubmit = async(data) => {
        const userInfo ={
            Name:data.Name,
            Email:data.Email,
            Message:data.Message
        }
        try {
            await axios.post("https://getform.io/f/bgdjrkna" , userInfo);
            alert("Your message has been sent")
        } catch (error) {
            console.log(error);
        }
    };
    
  return (
    <>
      <div name="Contact" 
        className="max-w-screen-2x1 container mx-auto px-4 md:px-20 my-20">
        <h1 className=' text-3xl font-bold mb-4'>Contact me</h1>
        <span>
            Please fill out this form below the contact me 
        </span>
        <div className='flex flex-col items-center justify-center mt-5'>
            <form onSubmit={handleSubmit(onSubmit)}
            //  action="https://getform.io/f/bgdjrkna"
            //  method="POST" 
             className='bg-slate-200 w-96 px-8 py-6 rounded-xl'> 
                <h1 className='text-xl font-semibold mb-4'>Send Your Message</h1>
                <div className='flex flex-col mb-4 '>
                    <label htmlFor=" " className=' block text-gray-700'> Full Name </label>
                    <input
                    {...register("Name", { required: true })}
                    type="text" 
                    className='shadow rounded-lg appearance-none border py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                    id='Name'
                    name='Name'
                    typeof="text"
                    placeholder='Enter Your Full Name'
                    />
                    {errors.Name && <span>This field is required</span>}
                </div>
                <div className='flex flex-col mb-4 '>
                    <label htmlFor=" " className=' block text-gray-700'> Email Address </label>
                    <input 
                    {...register("Email", { required: true })}
                    type="text" 
                    className='shadow rounded-lg appearance-none border py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                    id='Name'
                    name='Email'
                    typeof="text"
                    placeholder='Enter Your Email Address'
                    />
                    {errors.Email && <span>This field is required</span>}
                </div>
                <div className='flex flex-col mb-4 '>
                    <label htmlFor=" " className=' block text-gray-700'> Message </label>
                    <textarea 
                    {...register("Message", { required: true })}
                    type="text" 
                    className='shadow rounded-lg appearance-none border py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                    id='Name'
                    name='Message'
                    typeof="text"
                    placeholder='Drop Your Message here'
                    />
                    {errors.Message && <span>This field is required</span>}
                </div>

                <button type='submit' className=' bg-black text-white rounded-xl px-3 py-2 hover:bg-slate-700 duration-700 '>Send</button>
            </form>
        </div>
      </div>
    </>
  )
}


export default Contact
