import "./dice-roll-card.css";

import { useEffect, useState } from "react";

import D20Icon from "../../assets/dice-icons/d20.png";
import D12Icon from "../../assets/dice-icons/d12.png";
import D10Icon from "../../assets/dice-icons/d10.png";
import D8Icon from "../../assets/dice-icons/d8.png";
import D6Icon from "../../assets/dice-icons/d6.png";
import D4Icon from "../../assets/dice-icons/d4.png";

import CloseCardButton from "../../common/components/close-card-button";

function DiceRollCard({ die, closeCard }) {

    const [rolling, setRolling] = useState(false);
    const [result, setResult] = useState(null);
    const [specialResult, setSpecialResult] = useState(null);

    const diceIcons = {
        20: D20Icon,
        12: D12Icon,
        10: D10Icon,
        8: D8Icon,
        6: D6Icon,
        4: D4Icon
    };

    useEffect(() => {

        if(die === 20){
            if(result === die) {
                setSpecialResult("¡Éxito Crítico!");
            }
            else if(result === 1) {
                setSpecialResult("¡Fallo Crítico!");
            }
            else{
                setSpecialResult(null);
            }
        }
    }, [result])

    function handleRoll() {
        console.log(`Rolling D${die}`);
        setRolling(true);
        setTimeout(() => 
            setRolling(false), 1000);
        setTimeout(() => {
            setResult(getRandomRoll());
        }, 1000);
    };

    function getRandomRoll() {
        return Math.floor(Math.random() * die) + 1;
    }   

    return (
        <div className="overlay">
            <div className="dice-roll-card">
                <CloseCardButton closeCard={closeCard} />
                <span className="dice-roll-result">{result}</span>
                <br></br>
                
                <img src={diceIcons[die]} alt={`D${die}`} className={`dice-icon${rolling ? " rolling" : ""}`} />
                <br></br>
                <span className={`dice-roll-special-result-${specialResult === "¡Éxito Crítico!" ? "success" : "failure"}`}>{specialResult}</span>
                <br></br>
                <button className="roll-button" onClick={handleRoll} disabled={rolling}>Tirar D{die}</button>
            </div>
        </div>
        
    );
}

export default DiceRollCard;