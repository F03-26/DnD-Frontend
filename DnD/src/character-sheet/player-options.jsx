import "./player-options.css";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import D20Icon from "../assets/dice-icons/d20.png";
import D12Icon from "../assets/dice-icons/d12.png";
import D10Icon from "../assets/dice-icons/d10.png";
import D8Icon from "../assets/dice-icons/d8.png";
import D6Icon from "../assets/dice-icons/d6.png";
import D4Icon from "../assets/dice-icons/d4.png";

function PlayerOptions({setDieSelected, setGeneralRollDice}) {

    const [rollDice, setRollDice] = useState(false);
    const diceIcons = [D20Icon, D12Icon, D10Icon, D8Icon, D6Icon, D4Icon];
    const rollDiceRef = useRef(null);
    const buttonRef = useRef(null);

    const navigate = useNavigate();

    const handleClickOutside = (event) => {
        if (rollDiceRef.current && !rollDiceRef.current.contains(event.target) && !buttonRef.current.contains(event.target)) {
            setRollDice(false);
        }
    };

    function handleDiceClick(die) {
        setDieSelected(die);
        setGeneralRollDice(true);
        setRollDice(false);
    }

    function handleExit() {
        navigate("/characters-page");
        window.scrollTo(0, 0);
    }

    useEffect(() => {
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return(
        <>
        <div className="player-options">
            {rollDice && (
                <div className="roll-dice-modal" ref={rollDiceRef}>
                    <span>Selecciona un dado:</span>
                    <div className="roll-dice-modal-buttons">
                    {diceIcons.map((icon, index) => (
                        <button key={index} className="dice-button" onClick={() => handleDiceClick([20, 12, 10, 8, 6, 4][index])}>
                            <img src={icon} alt={`D${[20, 12, 10, 8, 6, 4][index]}`} />
                            D{[20, 12, 10, 8, 6, 4][index]}
                        </button>
                    ))}
                    </div>
                </div>
            )}
            <div className="player-options-banner">
                <button className="roll-dice-button" ref={buttonRef} onClick={() => setRollDice(!rollDice)}>Tirar Dados

                    
                </button>
                <button className="exit-button" onClick={handleExit}>Salir</button>
            </div>
            
        </div>
        </>
    )
}

export default PlayerOptions;