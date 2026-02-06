import { useEffect, useState } from "react";
import axios from "axios";
import "./hit-dice-card.css";
import d4Icon from "../../../assets/dice-icons/d4.png";
import d6Icon from "../../../assets/dice-icons/d6.png";
import d8Icon from "../../../assets/dice-icons/d8.png";
import d10Icon from "../../../assets/dice-icons/d10.png";
import d12Icon from  "../../../assets/dice-icons/d12.png";
import d20Icon from "../../../assets/dice-icons/d20.png";

function HitDiceCard({usedDice, maxDice, character, reloadCharacter, savesOverlay, isLoading, setIsLoading}) {

    const [usedDiceTemp, setUsedDiceTemp] = useState(usedDice);
    const [useDice, setUseDice] = useState(1);

    const apiUrl = import.meta.env.VITE_API_URL;

    function changeUseDice(e){
        if(e < 1000){
            setUseDice(e);
        }
    }

    function useHitDice(){
        const new_used_dice = parseInt(usedDiceTemp) + parseInt(useDice);

        if(new_used_dice <= maxDice){
            setUsedDiceTemp(new_used_dice);
        }
        else if(new_used_dice > maxDice){
            setUsedDiceTemp(maxDice);
        }
        else if(new_used_dice < 0){
            setUsedDiceTemp(0);
        }
    }

    function recoverHitDice(){
        setUsedDiceTemp(0);
    }

    function getHitDieIcon(){
        let die = character.Class.hit_point_die.substring(1);
        return diceIconDict[die];
    }

    const diceIconDict = {
        '4': d4Icon,
        '6': d6Icon,
        '8': d8Icon,
        '10': d10Icon,
        '12': d12Icon,
        '20': d20Icon
    };

    function disableButtons(){
        return usedDiceTemp === usedDice;
    }

    async function updateCharacter(){
        try{
            await setIsLoading(true);
            await savesOverlay(true);
            const body = { hit_dice_used: usedDiceTemp };
            const response = await axios.patch(`${apiUrl}/character/${character.id}`, body);
            console.log("Character Hit Dice updated:", response.data);
            await reloadCharacter();
            await savesOverlay(true);
        }
        catch(error){
            console.log(error.message);
        }
        finally{
            setIsLoading(false);
        }
    }

    function restoreUsedDice(){
        setUsedDiceTemp(usedDice);
    }

    return(
        <>
        <div>
            <div className="card-health">
                <span className="card-health-text">Dados de Golpe</span>
                <div className="hit-dice-card-content">
                    <div className="hit-dice-content">
                        <span className="hit-dice-number">{usedDiceTemp}</span>
                        <span>Usados</span>
                    </div>
                    <span style={{fontSize: "8vh"}}>/</span>
                    <div className="hit-dice-content">
                        <span className="hit-dice-number">{maxDice}</span>
                        <span>Máximos</span>
                    </div>
                </div>
            </div>
            <div className="hit-dice-buttons">
                <div className="hit-dice-use">
                    <button type="button" className="use-die-button" onClick={useHitDice}>Usar Dados</button>
                    <input type="text" className="health-input-field" onChange={e => changeUseDice(e.target.value)} value={useDice}></input>
                    <button type="button" className="recover-dice-button" onClick={recoverHitDice}>Recuperar Dados</button>
                </div>
                <div className="hit-die-container">
                    <span className="hit-die-type-text">Tipo de Dado:</span>
                    <img src={getHitDieIcon()} alt="Hit Die Icon" className="hit-die-icon"></img>
                    <span className="hit-die-type-text">{character.Class.hit_point_die}</span>
                </div>
                <br></br>
                <div className="xp-save-container">
                    <button type="button" className="xp-save-button" onClick={updateCharacter} disabled={disableButtons()}>Guardar</button>
                    <button type="button" className="xp-restore-button" onClick={restoreUsedDice} disabled={disableButtons()}>Restaurar</button>
                </div>
            </div>
        </div>
        </>
    )
}

export default HitDiceCard;