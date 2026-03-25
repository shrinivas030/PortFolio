import { useState } from "react"
import CustomCursor from "./Components/CustomCursor"

import Navbar from "./Components/Navbar"
import About from "./Section/About"
import Contact from "./Section/Contact"
import Experience from "./Section/Experience"
import Footer from "./Section/Footer"
import Home from "./Section/Home"
import Projects from "./Section/Projects"
import Skills from "./Section/Skills"
import IntroAnimation from "./Components/introAnimation"


function App() {
 
  const [introDone, setintroDone]= useState(false);


  return (
    <>
    {
      !introDone&& <IntroAnimation onFinish={()=>setintroDone(true)}/>
    }

    {
      introDone &&(
    
     <div className="relative gradient  text-white">
      <CustomCursor/>
      <Navbar/>
      <Home/>
      <About/>
      <Skills/>
      <Projects/>
      <Experience/>
      <Contact/>
      <Footer/>
      </div>
      )
    }
    </>
    
  )
}

export default App
