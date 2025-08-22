import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';

const Rocket = ({ setBackgroundColor }) => {
    const ref = useRef();
    const [positionY, setPositionY] = React.useState(-10); // Start below the view
    const [speed, setSpeed] = React.useState(0.1); // Initial speed

    useFrame(() => {
        if (positionY < 5) {
            // Increase speed gradually for a smoother ascent
            setSpeed((prev) => Math.min(prev + 0.005, 0.5)); // Limit max speed

            const newY = positionY + speed; // Update position with speed
            setPositionY(newY);

            // Change background color based on position
            const color = `rgb(0, ${Math.max(0, 255 - newY * 50)}, ${Math.max(0, 255 - newY * 50)})`;
            setBackgroundColor(color);
        }
        if (ref.current) {
            ref.current.position.y = positionY; // Update rocket position
        }
    });

    return (
        <mesh ref={ref} position={[0, positionY, 0]}>
            <cylinderGeometry args={[0.5, 0.5, 2]} />
            <meshStandardMaterial color="red" />
        </mesh>
    );
};

export default Rocket;