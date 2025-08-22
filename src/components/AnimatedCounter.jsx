import React from 'react'
import {counterItems} from "../constants/index.js";
import CountUp from 'react-countup';
import { motion } from "framer-motion";
const AnimatedCounter = () => {
    return (
        <motion.div id = "counter" className = "padding-x-lg xl:mt-0 mt-32" initial = {{opacity: 0}} animate = {{opacity: 1}} transition = {{duration: 1, ease: "easeOut"}}>
        <div className = "mx-auto grid-4-cols">
            {counterItems.map((item) => (
                <div className = "bg-zinc-900 rounded-lg p-10 flex flex-col justify-center">
                <div key = {counterItems.label} className = "counter-number text-white text-5xl font-bold mb-2">

                    <CountUp suffix = {item.suffix} end = {item.value}/>
                </div>

                    <div className = "text-white-50 text-lg">{item.label}</div>
                </div>
                ))}

        </div>

        </motion.div>
    )
}
export default AnimatedCounter
