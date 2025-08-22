import Card from "../components/Card.jsx";
import React, {useRef, useState} from "react";
import Globe from "../components/Globe.jsx";
import CopyButton from "../components/CopyButton.jsx";
import {AnimatePresence, motion} from "motion/react";
import animationData from "/src/data/confetti.json";
import Lottie from "react-lottie";
import {FrameWorks} from "../components/FrameWorks.jsx";


const About = () => {

    const[copied, setCopied] = useState(false);
    const email = "lixx3962@mylaurier.ca";
    const [playAnimation, setPlayAnimation] = useState(false);

    const copyToClipBoard = () =>{

        navigator.clipboard.writeText(email);
        setCopied(true)
        setPlayAnimation(true);



        setTimeout(()=>{
            setCopied(false)
            setPlayAnimation(false)
        }, 4000)
    }

    const grid2Container = useRef();
    const grid4Container = useRef();
    return (
        <section className = 'c-space section-spacing' id="about">
            <h2 className = "text-heading">About Me</h2>
            <h2 className = "subtext">Who is this, again..?</h2>
            <div className = 'grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12'>
                <div className = 'flex items-end grid-default-color grid-1'>
                    <img src = "images/coding-pov.png"
                         className = "absolute scale = [1.75] -right-[5rem] -top-[1rem] md:scale-[3] md:left-50 md:inset-y-10 lg:scale-[2.5]"/>
                    <div className = "z-10">
                        <p className = "headtext">Hi, I'm Kevin <span className = "waving-hand">👋</span></p>

                        <p className ="subtext">I'm currently a second year Computer Science and Business Administration student at Wilfrid Laurier University. I am a
                            passionate programmer specializing in front/backend development. I enjoy learning and applying different computer science concepts to solve real-world
                            issues. I especially enjoy front-end development, where I've worked with several frameworks and languages. Off the clock, you'll find me in the gym, working
                            on a new project, or chilling at Lazaridis Hall with my friends. Stay a while, and learn more about me!

                        </p>
                    </div>
                    <div className = "absolute inset-x-0 pointer-events-none -bottom-4 h-1/2 sm:h-1/3 bg-gradient-to-t from-indigo"></div>
                </div>
                <div className = 'grid-default-color grid-2'>
                    <div ref = {grid2Container} className= "flex items-center justify-center w-full h-full">
                        <p className = "flex items-end text-5xl text-gray-500">John 3:16</p>
                        <Card  style = {{rotate: "75deg", top:"30%", left: "20%"}} text = "Hard Work" containerRef={grid2Container}/>
                        <Card  style ={{rotate: "-30deg", top:"60%", left: "45%"}} text = "Dedication" containerRef={grid2Container}/>
                        <Card  style ={{rotate: "90deg", bottom:"30%", left: "70%"}} text = "Communication" containerRef={grid2Container}/>
                        <Card  style ={{rotate: "-45deg", top:"55%", left: "0%"}} text = "Collabration" containerRef={grid2Container}/>
                        <Card  style ={{rotate: "20deg", top:"10%", left: "38%"}} text = "Initiative" containerRef={grid2Container}/>
                        <Card  style ={{rotate: "20deg", top:"10%", left: "38%"}}image = "images/logos/java.svg" containerRef={grid2Container}/>
                        <Card  style ={{rotate: "-45deg", top:"70%", left: "70%"}}image = "images/logos/python.svg" containerRef={grid2Container}/>
                        <Card  style ={{rotate: "-45deg", top:"70%", left: "25%"}}image = "images/logos/react.svg" containerRef={grid2Container}/>
                    </div>
                </div>

                <div className = 'grid-black-color grid-3'>
                    <div className = "z-10 w-[50%]">
                        <p className = "headtext">Time Zone</p>
                        <p className = "subtext">Although I work primarily in Canada, I'm open to any remote work worldwide! My sleep schedule is... interesting.</p>
                    </div>
                    <figure className = 'absolute left-[45%] top-[20%]'>
                        <Globe/>
                    </figure>

                </div>

                <div className = 'grid-special-color grid-4'>
                <div ref = {grid4Container}className = "flex flex-col items-center justify-center gap-4 size-full">
                    <p className = "text-center headtext">Wanna work together or reach out to me?</p>
                            <div className = "absolute">
                            <Lottie  key ={playAnimation ? 'play' : 'stop'}options ={{
                                loop: false,
                                autoplay: playAnimation,
                                animationData: animationData,
                                rendererSettings: {preserveAspectRatio: 'xMidYMid slice'}
                            }}/>
                            </div>
                    <motion.button onClick = {copyToClipBoard} whileHover = {{y:-5}} whileTap = {{scale:1.05}}className = 'relative px-1 py-4 text-sm text-center rounded-full font-extralight bg-primary w-[12rem] cursor-pointer overflow-hidden'>
                        <AnimatePresence mode = 'wait' >


                            {copied?(





                                <motion.p initial = {{opacity:0, y:-10}} animate = {{opacity:1, y:0}} exit = {{opacity: 0, y:-10}} transition = {{duration:0.1, ease:"easeInOut"}} key ="copied" className="flex items-center justify-center gap-2"><img src="images/copy-done.svg" className="w-5" alt="copy icon" />Hear from you soon!
                                </motion.p>




                            ) :(
                                <motion.p key="copy" className = "flex items-center justify-center gap-2 "initial = {{opacity:0, y:-10}} animate = {{opacity:1, y:0}} exit = {{opacity: 0, y:-10}} transition = {{duration:0.1, ease:"easeInOut"}}>
                                    <img src = "images/copy.svg" className = "w-5" alt = "copy icon" />
                                    Copy Email Address</motion.p>)}
                        </AnimatePresence>
                    </motion.button>

                </div>
                </div>

                <div className = 'grid-default-color grid-5'>
                    <div className = "z-10 w-[50%]">
                        <p className = "headtext">Tech Stack</p>
                        <p className = "subtext">Throughout my years of coding, I've developed several skills in my tech stack that help me
                            design beautiful websites, build complex applications, and thrive in my computer science courses!</p>
                    </div>
                    <div className = "absolute inset-y-0 md:inset-y-9 w-full h-full start-[50%] md:scale-125">
                <FrameWorks/>
                    </div>
                </div>


        </div>

        </section>
    )
}
export default About
