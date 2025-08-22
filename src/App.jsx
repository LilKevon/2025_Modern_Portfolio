import React from 'react'
import Hero from "./sections/Hero.jsx";
import Projects from "./sections/Projects.jsx";
import StarsCanvas from "./components/StarBackground.js";
import NavBar from "./components/NavBar.jsx";
import LaunchScreen from "./components/hero models/LaunchScreen.jsx";
import About from "./sections/About.jsx";
import Experience from "./sections/Experience.jsx";
import Skills from "./sections/Skills.jsx";
import {SmoothCursor} from "./components/SmoothMouse.js";
import Contact from "./sections/Contact.jsx";
import {Footer} from "./sections/Footer.jsx";

const App = () => {
    return (
    <>

        {/*<LaunchScreen/>*/}
        {/*<SmoothCursor/>*/}
        <StarsCanvas/>


        <Hero/>
        <NavBar/>
        <About/>
        <Projects/>
        <Experience/>
        <Skills/>
        <Contact/>
        <Footer/>
    </>
        )
}
export default App
