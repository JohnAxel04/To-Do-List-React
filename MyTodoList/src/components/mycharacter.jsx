import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";

function Cube() {

    const meshRef = useRef();

    useFrame((state, delta) => {
        meshRef.current.rotation.z += delta * 1;
        meshRef.current.rotation.y += delta * .5;
        meshRef.current.rotation.x += delta * 0.8;

        meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 1;
    });

    const insideRef = useRef();

    useFrame((state, delta) => {
        insideRef.current.rotation.y += delta * .5;

        insideRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 1;
    })
    return (
        <>
            <mesh ref={meshRef}>
                <boxGeometry args={[2,2,2]} />
                <meshStandardMaterial color="#f5f0dc" roughness={1}  metalness={1.5} transparent={true} opacity={.6} />
                
            </mesh>

            <mesh ref={insideRef}>
                <sphereGeometry args={[.5, 32, 32]} />
                <meshStandardMaterial color="black" />
            </mesh>
        </>
        
    );
}

function MyFirst3D() {
    return (
        <Canvas>
            <ambientLight intensity={4} />
            
            <Cube />
        </Canvas>
    );
}

export default MyFirst3D