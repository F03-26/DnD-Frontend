import { useEffect, useState } from "react";
import "./hit-dice-card.css"

function HitDiceCard({usedDice, maxDice, character, setCharacter}){

    const [usedDiceTemp, setUsedDiceTemp] = useState(usedDice);
    const [useDice, setUseDice] = useState(0);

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

    useEffect(() => {

        setCharacter({...character, hit_dice_used: usedDiceTemp});

    }, [usedDiceTemp]);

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
                    <input type="text" className="health-input-field" onChange={e => changeUseDice(e.target.value)}></input>
                </div>
                <button type="button" className="recover-dice-button" onClick={recoverHitDice}>Recuperar Dados</button>
            </div>
        </div>
        </>
    )
}

export default HitDiceCard;