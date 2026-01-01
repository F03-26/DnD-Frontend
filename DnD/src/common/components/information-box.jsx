import { useState, useRef } from "react";
import "./information-box.css"

function InformationBox({children, text}){

    const [visible, setVisible] = useState(false);
    const [position, setPosition] = useState({x:0, y:0});
    const tooltipRef = useRef(null);

    function handleMouseEnter(e){
        setVisible(true);
    };

    function handleMouseLeave(){
        setVisible(false);
    }

    function handleMouseMove(e){
        const offset = 10;

        const x = e.clientX;
        const y = e.clientY;

        if (tooltipRef.current) {
            const tooltipHeight = tooltipRef.current.offsetHeight;
            const screenHeight = window.innerHeight;
      
            const newY =
              y + tooltipHeight + offset > screenHeight
                ? y - tooltipHeight - offset
                : y + offset;

            setPosition({x, y: newY});
        }
        else{
            setPosition({x, y})
        }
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
                    ref={tooltipRef}
                    style={{
                        position: "fixed",
                        top: position.y + 10,
                        left: position.x + 10,
                        backgroundColor: "#2781ff",
                        border: "white solid",
                        zIndex: 1000,
                        pointerEvents: "none",
                        maxWidth: "35vw",
                        minWidth: "10vw",
                        textAlign: "start",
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