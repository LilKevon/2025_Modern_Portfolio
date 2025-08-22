import React, {useState} from 'react'
import {myProjects} from "../constants/index.js";
import Project from "../components/Project.jsx";
import {motion, useMotionValue,useSpring}from "motion/react";


const Projects = () => {
    const x = useMotionValue(0)
    const y = useMotionValue(0)
    const springX = useSpring(x, {damping:25, stiffness: 50});
    const springY = useSpring(y, {damping:25, stiffness: 50});

    const handleMouseMove = (e) =>{
        x.set(e.clientX + 20);
        y.set(e.clientY + 20);

    }
    const[preview, setPreview ] = useState(null);


    return (
        < section onMouseMove = {handleMouseMove} className = "relative c-space section-spacing" id = "projects">

            <div className = "z-[500]">
            <h2 className = "text-heading">My Projects</h2>
                <p className = "subtext">Check out some of my work, I'm sure you'll be impressed!(I love myself some popup windows)</p>
            <div className = 'bg-gradient-to-r from-transparent via-neutral-700 to-transparent mt-12 h-[1px] w-full'/>
            {myProjects.map((project)=>
                (<Project key = {project.id} {...project} setPreview = {setPreview}/>
                ))}
            {preview && (<motion.img
                    className="fixed top-0 left-0 z-[80] object-cover h-56 rounded-lg shadow-lg pointer-events-none w-80"
                    src={preview} style={{x: springX, y: springY}} />
            )}

            </div></section>
    )
}
export default Projects
