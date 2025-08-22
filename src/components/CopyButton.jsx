import React, {useState} from 'react'
import {AnimatePresence, motion} from 'motion/react';
import Lottie from "react-lottie";
import animationData from "/src/data/confetti.json";

const CopyButton = ({containerRef}) => {

    const[copied, setCopied] = useState(false);
    const email = "lixx3962@mylaurier.ca";

    const copyToClipBoard = () =>{
        navigator.clipboard.writeText(email);
        setCopied(true)


        setTimeout(()=>{
            setCopied(false)
        }, 2000)
    }


    return (
        <>
        <Lottie options ={{
            loop: copied,
            autoplay: copied,
            animationData: animationData
        }}/>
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
        </>
    )

}
export default CopyButton
