import React, { useRef } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";

// This component runs inside <Canvas>
function FaceCube() {
    const cubeRef = useRef();

    // Animate rotation
    useFrame(() => {
        if (cubeRef.current) {
             cubeRef.current.rotation.y += 0.003;

        }
    });

    // Load textures
    const [texture1, texture2, texture3, texture4, texture5, texture6] = useLoader(
        TextureLoader,
        [
            "images/picture5.jpg",
            "images/picture2.jpg",
            "images/picture3.jpg",
            "images/picture4.jpg",
            "images/picture1.jpg",
            "images/picture6.jpg",
        ]
    );

    return (
        <mesh ref={cubeRef}>
            <boxGeometry args={[3.5, 3.5, 3.5]} />
            {[texture1, texture2, texture3, texture4, texture5, texture6].map(
                (tex, i) => (
                    <meshBasicMaterial key={i} attach={`material-${i}`} map={tex} />
                )
            )}
        </mesh>
    );
}

export default FaceCube;