import CustomCursor from "./components/CustomCursor"
import ParticlesBackground from "./components/ParticlesBackground";
import Navbar from "./components/Navbar";
import Home from "./sections/Home";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import About from "./sections/About";
import Testimonial from "./sections/Testimonials";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import React from "react";
import IntroAnimation from "./components/IntroAnimation";


export default function App(){
  const [introDone , setIntroDone] = React.useState(false);
  return(
    //import introAnimation
    <>
    {!introDone && <IntroAnimation onFinish={() => setIntroDone(true)} />}
    {introDone && ( 
     <div className="relative gradient text-white">
      <CustomCursor />
      {/* <ParticlesBackground /> */}
      <Navbar/>
      <Home/>
      <About/>
      <Skills/>
      <Projects/>
      <Testimonial />
      <Contact />
      <Footer />

        
     </div>
     )}
     </>
  );
}