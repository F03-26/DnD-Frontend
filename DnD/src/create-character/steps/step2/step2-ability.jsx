import { useEffect, useState } from "react";
import "./step2.css";
import Step2Background from "./step2-background";

function Step2Ability({id, title, backgrounds, setOverlay, class_}){

    const [validBackgrounds, setValidBackgrounds] = useState(backgrounds);
    const [recommended, setRecommended] = useState(false);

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

    useEffect(() => {

        function selectAbilities(){
            if(class_.primary_ability_1 === id || class_.primary_ability_2 === id){
                setRecommended(true);
            }
        }

        selectAbilities();
    }, [class_])

    function Log(){
        console.log(validBackgrounds);
    }

    return(
        <>
        <div className="step2-ability-box">
            <br></br>
            <div className="step2-header">
                <span className="step2-title">{title}</span>
                {recommended && <span className="step2-note">Recomendado</span>}
            </div>
            
            <br></br><br></br>
            {validBackgrounds.map((background, index) => (
                <div className="step2-buttons" key={background.id || `background-${index}`}>
                    <Step2Background info={background} setOverlay={setOverlay}/>
                    <br></br>
                </div>
            ))}
        </div>
        </>
    )
}

export default Step2Ability;