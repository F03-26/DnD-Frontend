import React, { useState, useRef } from "react";
import ArmorData from "./armor-data";
import WeaponData from "./weapon-data";
import GearData from "./gear-data";
import CoinData from "./coin-data";
import FeatData from "./feat-data";
import TraitData from "./trait-data";
import SpellData from "./spell-data";
import ToolData from "./tool-data";
import PropertiesData from "./properties-data";

function BigInformationBox({children, item, data}){

    const [visible, setVisible] = useState(false);
    const [position, setPosition] = useState({x:0, y:0});
    const tooltipRef = useRef(null);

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
                    ref={tooltipRef}
                    style={{
                        position: "fixed",
                        top: position.y,
                        left: position.x + 10,
                        backgroundColor: "#2781ff",
                        border: "white solid",
                        zIndex: 1000,
                        pointerEvents: "none",
                        maxWidth: "35vw",
                        minWidth: "23vw",
                        textAlign: "justify",
                        padding: "2vh",
                    }}
                >
                    {item === 'armor' && (
                        <ArmorData data={data}/>
                    )}
                    {item === 'weapon' && (
                        <WeaponData data={data}/>
                    )}
                    {item === 'gear' && (
                        <GearData data={data} />
                    )}
                    {item === 'coin' && (
                        <CoinData data={data} />
                    )}
                    {item === 'feat' && (
                        <FeatData data={data} />
                    )}
                    {item === 'trait' && (
                        <TraitData data={data} />
                    )}
                    {item === 'spell' && (
                        <SpellData spell={data} />
                    )}
                    {item === 'properties' && (
                        <PropertiesData data={data} />
                    )}
                    {item === 'tool' && (
                        <ToolData data={data} />
                    )}
                </div>
            }
        </div>
    )
}

export default BigInformationBox;