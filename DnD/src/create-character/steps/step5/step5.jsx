import "./step5.css";
import Step5Button from "./step5-button";
import Step5Panel1 from "./step5-panel1";
import Step5Panel2 from "./step5-panel2";
import Step5Panel3 from "./step5-panel3";
import { useState, useEffect } from "react";
import api from "../../../services/api";

function Step5({character, setCharacter, setStep}){

    const [overlay, setOverlay] = useState(false);
    const [overlay2, setOverlay2] = useState(false);
    const [overlay3, setOverlay3] = useState(false);

    const [abilities, setAbilities] = useState([{}]);

    const apiUrl = import.meta.env.VITE_API_URL;
    
    useEffect(() => {

        const fetchAbilities = async() => {
            try{
                const response = await api.get(`/ability_scores/abilities`);
                setAbilities(response.data);
            }
            catch(error){
                console.log(`Error: ${error.message}`);
            }
        }

        fetchAbilities();

    }, []);

    function showOverlay(){
        setOverlay(true);
    }

    function showOverlay2(){
        setOverlay2(true);
    }

    function showOverlay3(){
        setOverlay3(true);
    }

    return(
        <>
        {overlay && <Step5Panel1 setOverlay={setOverlay} character={character} setCharacter={setCharacter} setStep={setStep} abilities={abilities}/>}
        {overlay2 && <Step5Panel2 setOverlay={setOverlay2} character={character} setCharacter={setCharacter} setStep={setStep} abilities={abilities}/>}
        {overlay3 && <Step5Panel3 setOverlay={setOverlay3} character={character} setCharacter={setCharacter} setStep={setStep} abilities={abilities}/>}
        <span className="mainpage-title">Crear Personaje</span>
        <br></br>
        <span className="mainpage-subtitle">Paso 5: Asignar puntuaciones de característica</span>
        <br></br><br></br><br></br><br></br>
        <div className="step5">
            <Step5Button title={"Método 1: Arreglo Estándar"} description={"Se asignan números predeterminados por tu clase a cada característica."} action={showOverlay}/>
            <Step5Button title={"Método 2: Generación Aleatoria"} description={"Se tiran D6 para determinar las puntuaciones de cada característica."} action={showOverlay2}/>
            <Step5Button title={"Método 3: Costo de puntos"} description={"Se te otorgan 27 puntos para aumentar tus características."} action={showOverlay3}/>
        </div>
        </>
    )
}

export default Step5;