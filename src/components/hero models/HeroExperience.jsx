import React, {useRef} from 'react'
import {Canvas, useFrame, useLoader} from "@react-three/fiber";
import {OrbitControls} from "@react-three/drei";
import {useMediaQuery} from "react-responsive";
import {Penguin} from "./Penguin.jsx";
import FaceCube from "./FaceCube.jsx";
import {TextureLoader} from "three";


const HeroExperience = () => {
    const isTablet = useMediaQuery({query: '(max-width: 1024'});
    const isMobile = useMediaQuery({query: '(max-width: 768px'});


    const [texture1, texture2,texture3,texture4,texture5,texture6] = useLoader(TextureLoader, ['images/picture5.jpg', 'images/picture2.jpg', 'images/picture3.jpg', 'images/picture4.jpg', 'images/picture1.jpg','images/picture6.jpg'])
    return (

        <Canvas camera = {{position: [0,0,15], fov:45}}>

            <ambientLight intensity = {0.2} color = "#1a1a40"/>
            <directionalLight position={[5,5,5]} intensity ={5}/>
            <directionalLight position={[-5,-5,-5]} intensity ={5}/>
            <directionalLight position={[0,0,0]} intensity ={5}/>

            <OrbitControls
            enablePan ={false}
            enableZoom = {false}
            maxDistance = {10}
            minDistance ={1}
            minPolarAngle={Math.PI / 10}
            maxPolarAngle = {(Math.PI) / 1}/>

            <group scale = {isMobile ? 0.5:0.8}
                   position = {isMobile ? [0,-3,0]: [1,0,0]}
                   rotation = {[0,0, 0]}>


                {/*<Penguin/>*/}
                <FaceCube/>
            </group>



        </Canvas>
    )
}
export default HeroExperience
