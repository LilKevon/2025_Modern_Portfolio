import React from 'react'
import {expCards} from "../constants/index.js";
import GlowCard from "../components/GlowCard.jsx";
import gsap from "gsap";
import {useGSAP} from "@gsap/react";
import {ScrollTrigger} from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);



const Experience = () => {
    useGSAP(() => {

        gsap.utils.toArray(".expText").forEach((text) => {

            gsap.from(text, {

                xPercent: 0,

                opacity: 0,


                duration: 1,

                ease: "power2.inOut",

                scrollTrigger: {

                    trigger: text,

                    start: "top 50%",
                }
            })
        })

        gsap.utils.toArray(".timeline-card").forEach((card) => {

            gsap.from(card, {

                xPercent: -100,

                opacity: 0,

                transformOrigin: "left left",

                duration: 1,

                ease: "power2.inOut",

                scrollTrigger: {

                    trigger: card,

                    start: "top 80%",
                }
            })
        })
        gsap.to('.timeline', {
            transformOrigin: 'bottom bottom',
            ease: "power1.inOut",
            scrollTrigger: {
                trigger: '.timeline',
                start: 'top center',
                end: '53% center',
                onUpdate:(self) =>{
                    gsap.to(".timeline",{
                        scaleY: 1-self.progress
                    })
                }
            }

        })



    });
    return (
        <section className = 'c-space section-spacing' id="experiences">
            <h2 className = "text-heading">My Professional Work Experience</h2>
            <h2 className = "subtext">I've worked ALOT. Here are the places I've been.</h2>


                <div className="mt-32 relative">
                    <div className="relative z-50 xl:space-y-32 space-y-10">
                        {expCards.map((card) => (
                            <div key={card.title} className="exp-card-wrapper">
                                <div className="xl:w-2/6">
                                    <GlowCard card={card}>
                                        <div>

                                        </div>
                                    </GlowCard>
                                </div>
                                <div className="xl:w-4/6">
                                    <div className="flex items-start">
                                        <div className="timeline-wrapper">
                                            <div className="timeline" />
                                            <div className="gradient-line w-1 h-full" />
                                        </div>
                                        <div className="expText flex xl:gap-20 md:gap-10 gap-5 relative z-20">
                                            <div className="timeline-logo">
                                                <img src={card.logoPath} alt="logo" />
                                            </div>
                                            <div>
                                                <h1 className="font-semibold text-3xl">{card.title}</h1>
                                                <p className="my-5 text-white-50">
                                                    🗓️&nbsp;{card.date} |📍&nbsp;{card.location}
                                                </p>


                                                <p className="text-[#839CB5] italic">
                                                    Responsibilities
                                                </p>
                                                <ul className="list-disc ms-5 mt-5 flex flex-col gap-5 text-white-50">
                                                    {card.responsibilities.map(
                                                        (responsibility, index) => (
                                                            <li key={index} className="text-lg">
                                                                {responsibility}
                                                            </li>
                                                        )
                                                    )}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

        </section>


    )
}
export default Experience
