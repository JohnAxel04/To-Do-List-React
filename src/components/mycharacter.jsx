import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import * as THREE from "three";
function Cube({ setQuote}) {

    const quotes = [
        "Small steps still move you forward.",
        "Every expert was once a beginner.",
        "Code, learn, break, fix, repeat.",
        "Your future is built by what you do today.",
        "Mistakes are proof that you are trying.",
        "Don't wait for the perfect moment. Create it.",
        "The best way to learn programming is by building something.",
        "You don't have to be perfect to make progress.",
        "Sometimes, slowing down is part of moving forward.",
        "Focus on the goal, not the obstacles."
    ];
    
    const meshRef = useRef();

    const [color,setColor] = useState("grey") 

    const [isRotating, setIsRotating] = useState(false);

    const rotationAmount = useRef(0);
    
    const [isBig, setIsBig] = useState(false);

    const [showQuote, setShowQuote] = useState(false);

    function handleMove(){
        setIsRotating(true);
        setIsBig(prev => !prev);
        setShowQuote(prev => !prev);
        
        setColor(prev =>
            prev === "#f5f0dc" ? "grey" : "#f5f0dc"
        );

        const randomQuote =
            quotes[Math.floor(Math.random() * quotes.length)];

        setQuote(randomQuote);
        // setColor("hotpink");
    }

    useFrame((state, delta) => {
        
        if(isRotating){
            const speed = delta * 5;

            meshRef.current.rotation.y += speed;
            rotationAmount.current += speed;
            meshRef.current.rotation.x += speed;

            if(rotationAmount.current >= Math.PI * 3){
                rotationAmount.current = 0;
                setIsRotating(false);
            }
        }
        const mouseX = state.pointer.x;
        const mouseY = state.pointer.y;

        meshRef.current.position.x = THREE.MathUtils.lerp(
            meshRef.current.position.x,
            mouseX,
            delta * 3
        );

        meshRef.current.position.y = THREE.MathUtils.lerp(
            meshRef.current.position.y,
            mouseY,
            delta * 3
        );
        
        const targetScale = isBig ? 1.25 : 1;

        meshRef.current.scale.x = THREE.MathUtils.lerp(
            meshRef.current.scale.x,
            targetScale,
            delta * 3
        );

        meshRef.current.scale.y = THREE.MathUtils.lerp(
            meshRef.current.scale.y,
            targetScale,
            delta * 3
        );

        meshRef.current.scale.z = THREE.MathUtils.lerp(
            meshRef.current.scale.z,
            targetScale,
            delta * 3
        );

        meshRef.current.rotation.z += delta * 1;
        meshRef.current.rotation.y += delta * .5;
        meshRef.current.rotation.x += delta * 0.8;

        meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 1;
    });

    const insideRef = useRef();

    useFrame((state, delta) => {
        const mouseX = state.pointer.x;
        const mouseY = state.pointer.y;
        const targetScale = isBig ? 1.25 : 1;

        insideRef.current.scale.x = THREE.MathUtils.lerp(
            insideRef.current.scale.x,
            targetScale,
            delta * 3
        );

        insideRef.current.scale.y = THREE.MathUtils.lerp(
            insideRef.current.scale.y,
            targetScale,
            delta * 3
        );

        insideRef.current.scale.z = THREE.MathUtils.lerp(
            insideRef.current.scale.z,
            targetScale,
            delta * 3
        );

        insideRef.current.position.x = THREE.MathUtils.lerp(
            insideRef.current.position.x,
            mouseX,
            delta * 3
        );

        insideRef.current.position.y = THREE.MathUtils.lerp(
            insideRef.current.position.y,
            mouseY,
            delta * 3
        );

        insideRef.current.rotation.y += delta * .5;

        insideRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 1;
    })
    return (
        <>
            <mesh ref={meshRef} onClick={handleMove}>
                <boxGeometry args={[2,2,2]} />
                <meshStandardMaterial color={color} roughness={1}  metalness={1.5} transparent={true} opacity={.6} />
                
            </mesh>

            <mesh ref={insideRef}>
                <sphereGeometry args={[.5, 32, 32]} />
                <meshStandardMaterial color="black" />
            </mesh>
        </>
        
    );
}

function MyFirst3D() {
    const [quote, setQuote] = useState("");

    function speakQuote() {
        if (!quote) return;

        const speech = new SpeechSynthesisUtterance(quote);

        speech.lang = "en-US";
        speech.rate = 1.15;
        speech.pitch = 50.1;

        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(speech);
    }

    return (
        <div id="myCube">
            <Canvas> 
                <ambientLight intensity={4} />

                <Cube setQuote={setQuote} />
            </Canvas>
            <h2>{quote}</h2>
            <button id="speakBtn" onClick={speakQuote} disabled={!quote}>Speak</button>
        </div>
        
    );
}

export default MyFirst3D