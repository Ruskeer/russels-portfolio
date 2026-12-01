import React from "react";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Services from "./components/sections/Services";
import Certifications from "./components/sections/Certifications";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer"
import Hobbies from "./components/sections/Hobbies";
import Story from "./components/sections/Story";

const App = () => {
  return (
    <div className="min-h-screen bg-black">
    <Navbar /> 

    <main>
      <Hero />
      <Story />
      <About />
      <Skills />
      <Projects />
      <Services />
      <Certifications />
      <Hobbies />
      <Contact />

    </main>

    <Footer />
    </div>
  )
}

export default App