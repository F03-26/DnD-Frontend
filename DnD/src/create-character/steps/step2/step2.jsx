import { useEffect, useState } from "react";
import axios from "axios";
import Step2Ability from "./step2-ability";
import Step2Panel from "./step2-panel";
import "./step2.css"

function Step2({character, setCharacter, setStep}){

    const [backgrounds, setBackgrounds] = useState([{}]);
    const [abilities, setAbilities] = useState([{id: 1}, {id: 2}]);

    const [overlay, setOverlay] = useState(false);

    const [selectedBackground, setSelectedBackground] = useState({});

    useEffect(() => {

        const fetchBackgrounds = async() => {
            try{
                const response = await axios.get(`http://localhost:3000/backgrounds/`);
                setBackgrounds(response.data);
            }
            catch(error){
                console.log(`Error: ${error.message}`);
            }
        }

        const fetchAbilities = async() => {
            try{
                const response = await axios.get(`http://localhost:3000/ability_scores/`);
                setAbilities(response.data);
            }
            catch(error){
                console.log(`Error: ${error.message}`);
            }
        }

        fetchBackgrounds();
        fetchAbilities();
    }, []);

    function changeSelectedBackground(background, overlay){
        setOverlay(overlay);
        setSelectedBackground(background)
    }

    function Log(){
        console.log(character);
    }

    return(
        <>
            {overlay && <Step2Panel info={selectedBackground} setOverlay={setOverlay} abilities={abilities} setStep={setStep} character={character} setCharacter={setCharacter}/>}
            
            <span className="mainpage-title">Crear Personaje</span>
            <br></br>
            <span className="mainpage-subtitle">Paso 2: Escoge un Trasfondo</span>
            <button type="button" onClick={Log}>Log</button>
            <br></br><br></br>
            <div className="step2">
                {abilities.map((ability) => (
                    <Step2Ability title={ability.type} key={ability.id} id={ability.id} backgrounds={backgrounds} setOverlay={changeSelectedBackground} class_={character.class}/>
            ))}
            </div>
        </>
    )
}

export default Step2;