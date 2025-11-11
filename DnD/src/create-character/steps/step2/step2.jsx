import { useEffect, useState } from "react";
import axios from "axios";
import Step2Panel from "./step2-panel";
import "./step2.css";
import Step2Background from "./step2-background.jsx";

function Step2({character, setCharacter, setStep}){

    const [backgrounds, setBackgrounds] = useState([{}]);
    const [abilities, setAbilities] = useState([{id: 1}, {id: 2}]);

    const [overlay, setOverlay] = useState(false);

    const [selectedBackground, setSelectedBackground] = useState({});

    const apiUrl = import.meta.env.VITE_API_URL;

    useEffect(() => {

        const fetchBackgrounds = async() => {
            try{
                const response = await axios.get(`${apiUrl}/backgrounds/`);
                setBackgrounds(response.data);
            }
            catch(error){
                console.log(`Error: ${error.message}`);
            }
        }

        const fetchAbilities = async() => {
            try{
                const response = await axios.get(`${apiUrl}/ability_scores/`);
                setAbilities(response.data);
            }
            catch(error){
                console.log(`Error: ${error.message}`);
            }
        }

        fetchBackgrounds();
        fetchAbilities();
    }, []);

    function changeSelectedBackground(background){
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
            <br></br><br></br>
            <div className="step2">
                <div className="step2-ability-box">
                    {backgrounds.map((background, index) => (
                        <Step2Background info={background} setOverlay={setOverlay} key={index} changeBackground={changeSelectedBackground}/>
                    ))}
                </div>
            </div>
        </>
    )
}

export default Step2;