import "./health-card.css";
import heart from "../../../assets/common-icons/heart.png";
import { useEffect, useState } from "react";
import axios from "axios";

function HealthCard({character, savesOverlay, reloadCharacter, isLoading, setIsLoading}) {

    const [currentHp, setCurrentHp] = useState(parseInt(character.hit_points));
    const [maxHp, setMaxHp] = useState(parseInt(character.max_hit_points));

    const apiUrl = import.meta.env.VITE_API_URL;

    async function updateCharacter(){
        try{
            await setIsLoading(true);
            await savesOverlay(true);
            const body = { hit_points: currentHp, max_hit_points: maxHp };
            const response = await axios.patch(`${apiUrl}/character/${character.id}`, body);
            console.log("Character HP updated:", response.data);
            await reloadCharacter();
        }
        catch(error){
            console.log(error.message);
        }
        finally{
            setIsLoading(false);
        }
    }
    

    function restoreHp(){
        setCurrentHp(parseInt(character.hit_points));
    }

    function disableButtons(){
        return isLoading
            || (currentHp === parseInt(character.hit_points)
                && maxHp === parseInt(character.max_hit_points))
            || currentHp < 0 
            || currentHp > maxHp;
    }

    return(
        <>
        <div>
            <div className="card-health">
                <span className="card-health-text">Puntos de Golpe</span>
            </div>
            <div className="health-content-container">
                <div className="absolute-health-content">
                    <div className="health-content">
                        <img src={heart} alt="Heart" className="heart-icon" />
                        <input type="number" className="current-health" value={currentHp} onChange={(e) => setCurrentHp(parseInt(e.target.value))}></input>
                    </div>
                    <span className="card-health-text">/</span>
                    <input type="number" className="max-health-input" value={maxHp} onChange={(e) => setMaxHp(parseInt(e.target.value))}></input>
                </div>

                <input type="number" className="temp-health-input"></input>
            </div>

            <div className="health-bottom-text">
                <div className="health-absolute-bottom-text">
                    <span>Actuales</span>
                    <span>Máximos</span>
                </div>
                <span>Temporales</span>
            </div>
            <br></br>
            <br></br>
            <div className="xp-save-container">
                <button type="button" className="xp-save-button" onClick={updateCharacter} disabled={disableButtons()}>Guardar</button>
                <button type="button" className="xp-restore-button" onClick={restoreHp} disabled={disableButtons()}>Restaurar</button>
            </div>
        </div>
        </>
    )
}

export default HealthCard;