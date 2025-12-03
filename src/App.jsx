import React from 'react'
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import About from './Components/About'
import Portfolio from './Components/Portfolio'
import Experince from './Components/Experince'
import Footer from './Components/Footer'
import Contact from './Components/Contact'
import Trainee from './Components/Trainee'

function App() {
  return (
    <>
      <Navbar/>
      <Home/>
      <About/>
      <Trainee/>
      <Portfolio/>
      <Experince/>
      <Contact/>
      <Footer/>
      {/* <Trainee/> */}
    </>
  )
}

export default App
