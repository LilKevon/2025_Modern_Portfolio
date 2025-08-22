import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

import Earth from "./Earth.jsx";

import React from "react";
import {useMediaQuery} from "react-responsive";

const ContactExperience = () => {
    const isTablet = useMediaQuery({query: '(max-width: 1024'});
    const isMobile = useMediaQuery({query: '(max-width: 768px'});
    return (

        <Canvas camera = {{position: [0,0,15], fov:45}}>

            <ambientLight intensity = {0.2} color = "#1a1a40"/>
            <directionalLight position={[5,5,5]} intensity ={1}/>

            <OrbitControls
                enablePan ={false}
                enableZoom = {false}
                maxDistance = {10}
                minDistance ={1}
                minPolarAngle={Math.PI/10}
                maxPolarAngle = {Math.PI/1}/>
            <group scale = {isMobile ? 0.5:4}
                   position = {[0,0,0]}
                   >

                <Earth/>


            </group>
            {/*<mesh>*/}
            {/*    <boxGeometry args = {[1,1,1]}/>*/}
            {/*    <meshStandardMaterial color="blue"/>*/}

            {/*</mesh>*/}


        </Canvas>
    )
};

export default ContactExperience;