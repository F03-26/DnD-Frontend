import React, { useState } from "react";
import "./information-box.css"

function InformationBox({children, text}){

    const [visible, setVisible] = useState(false);
    const [position, setPosition] = useState({x:0, y:0});

    function handleMouseMove(e){
        setPosition({x: e.clientX, y: e.clientY});
    }

    function handleMouseEnter(e){
        setVisible(true);
    };

    function handleMouseLeave(){
        setVisible(false);
    }

    return(
        <div
            style={{display: "inline-block", position: "relative"}}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {children}
            {visible && 
                <div
                    style={{
                        position: "fixed",
                        top: position.y + 10,
                        left: position.x + 10,
                        backgroundColor: "#2781ff",
                        border: "white solid",
                        zIndex: 1000,
                        pointerEvents: "none",
                        width: "20vw",
                        textAlign: "justify",
                        padding: "2vh"
                    }}
                >
                    <span className="info-box-content">{text}</span>
                </div>
            }
        </div>
    )
}

export default InformationBox;