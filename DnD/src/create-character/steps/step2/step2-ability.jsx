import { useEffect, useState } from "react";
import "./step2.css";
import Step2Background from "./step2-background";

function Step2Ability({id, title, backgrounds, setOverlay}){

    const [validBackgrounds, setValidBackgrounds] = useState(backgrounds);

    useEffect(() => {

        function filterBackgrounds(){
            let b  = [];
            for(let i = 0; i < backgrounds.length; i++){
                if(backgrounds[i].ability_score_1 === id || backgrounds[i].ability_score_2 === id || backgrounds[i].ability_score_3 === id){
                    
                    b.push(backgrounds[i])
                }
            }
            setValidBackgrounds(b);
        }

        filterBackgrounds();
    }, [backgrounds]);

    function Log(){
        console.log(id);
        console.log(validBackgrounds);
    }

    return(
        <>
        <div className="step2-ability-box">
            <br></br>
            <span className="step2-title">{title}</span>
            <br></br><br></br>
            {validBackgrounds.map((background) => (
                <div className="step2-buttons">
                    <Step2Background info={background} key={background.id} setOverlay={setOverlay}/>
                    <br></br>
                </div>
            ))}
        </div>
        </>
    )
}

export default Step2Ability;