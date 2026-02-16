import { useState, useEffect } from "react";
import api from "../../../services/api";

function Step6Assistant({character, field, setOverlay, setIsLoading, setPersonality, setAppearance, setBackstory}){

    const [result, setResult] = useState('');
    const [notes, setNotes] = useState('');

    const fieldDict = {
        "la personalidad": "personality",
        "la apariencia": "appearance",
        "la historia": "backstory"
    }

    const actionDict = {
        "la personalidad": setPersonality,
        "la apariencia": setAppearance,
        "la historia": setBackstory,
    }

    async function generateText(){
        try{
            const body = {
                class: character.class.name,
                race: character.race.name,
                background: character.background.name,
                notes: notes,
            }
            await setIsLoading(true);
            await setOverlay(false);
            const response = await api.post(`/ai-agent/${fieldDict[field]}`, body);
            await setResult(response.data.text);
            await actionDict[field](response.data.text);
        }
        catch(error){
            console.log(error);
        }
        finally{
            await setIsLoading(false);
        }
    }

    return(
        <>
        <div className="overlay">
            <div className="step6-assistant">
                <span className="step6-instructions">
                    Se entrega la clase, raza, trasfondo y alineamiento de tu personaje para generar {field} de tu personaje.
                    Ingresa notas adicionales para que se tengan en cuenta en el texto generado.
                </span>
                <br></br>
                <textarea className="step6-textarea" value={notes} onChange={(e) => setNotes(e.target.value)}></textarea>
                <br></br>
                <div className="step6-generation-buttons">
                    <button className="step6-generate-button" onClick={generateText}>Generar</button>
                    <button className="step6-close-button" onClick={() => setOverlay(false)}>Cerrar</button>
                </div>
                
            </div>
        </div>
        </>
    )
}

export default Step6Assistant;