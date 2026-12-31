import { useState } from "react";

function SpotLight(){
    const [position, SetPosition] = useState({
        x:0,y:0
    })

    function handleMouse(e){
        SetPosition({
            x: e.clientX,
            y: e.clientY
        });
    }
    return(
        <div className="spotlightContainer" onMouseMove={handleMouse}>
            <div className="spotlight" style={{left:position.x,top:position.y}}>
            </div>
        </div>
    );
}

export default SpotLight