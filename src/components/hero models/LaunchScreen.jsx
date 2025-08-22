import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import Rocket from './Rocket';

const LaunchScreen = () => {
    const [backgroundColor, setBackgroundColor] = useState('rgb(135, 206, 235)'); // Start with sky blue

    return (
        <Canvas style={{ height: '100vh', background: backgroundColor }}>
            <ambientLight />
            <directionalLight position={[5, 5, 5]} />
            <Rocket setBackgroundColor={setBackgroundColor} />
        </Canvas>
    );
};

export default LaunchScreen;