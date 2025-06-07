import "./health-card.css";
import heart from "../../../assets/common-icons/heart.png";
import { useEffect, useState } from "react";

function HealthCard({hp, max_hp, character, setCharacter}){

    const [currentHp, setCurrentHp] = useState(hp);
    const [hpAdder, setHpAdder] = useState(0);

    function addHp(e){
        if(e < 1000){
            setHpAdder(e);
        }
    }

    function heal(){
        const new_hp = parseInt(currentHp) + parseInt(hpAdder);

        if(new_hp >= 0 && new_hp <= max_hp){
            setCurrentHp(parseInt(new_hp));
        }
        else if(new_hp < 0){
            setCurrentHp(0);
        }
        else if(new_hp > max_hp){
            setCurrentHp(max_hp);
        }
    }

    function damage(){
        const new_hp = currentHp - hpAdder;

        if(new_hp >= 0 && new_hp <= max_hp){
            setCurrentHp(parseInt(new_hp));
        }
        else if(new_hp < 0){
            setCurrentHp(0);
        }
        else if(new_hp > max_hp){
            setCurrentHp(max_hp);
        }
    }

    useEffect(() => {

        setCharacter({...character, hit_points: currentHp});

    }, [currentHp])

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
                        <span className="current-health"> {hp} </span>
                    </div>
                    <span className="card-health-text">/</span>
                    <span className="card-health-text">{max_hp}</span>
                </div>
                
                <input type="text" className="temp-health-input"></input>
            </div>

            <div className="health-bottom-text">
                <div className="health-absolute-bottom-text">
                    <span>Actuales</span>
                    <span>Máximos</span>
                </div>
                <span>Temporales</span>
            </div>
            <div className="health-bottom-buttons">
                <button type="button" className="health-heal-button" onClick={heal}>Curar</button>
                <input type="text" className="health-input-field" onChange={e => addHp(e.target.value)} value={hpAdder} />
                <button type="button" className="health-damage-button" onClick={damage}>Dañar</button>
            </div>
        </div>
        </>
    )
}

export default HealthCard;