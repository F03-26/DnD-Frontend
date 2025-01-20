import simpleWeaponsIcon from "../../assets/weapons-icons/simple-weapons.png";
import martialWeaponsIcon from "../../assets/weapons-icons/martial-weapons.png";

import d4Icon from "../../assets/dice-icons/d4.png";
import d6Icon from "../../assets/dice-icons/d6.png";
import d8Icon from "../../assets/dice-icons/d8.png";
import d10Icon from "../../assets/dice-icons/d10.png";
import d12Icon from  "../../assets/dice-icons/d12.png";
import d20Icon from "../../assets/dice-icons/d20.png";

import "./information-box.css"
import { useEffect, useState } from "react";

function WeaponData({data}){

    const [damageDie, setDamageDie] = useState('4');

    useEffect(() => {
        function separateDie(){
            let die = data.damage_die.split('d');
            setDamageDie(die[1]);
        }

        separateDie();
    }, [])

    const diceIconDict = {
        '4': d4Icon,
        '6': d6Icon,
        '8': d8Icon,
        '10': d10Icon,
        '12': d12Icon,
        '20': d20Icon
    }

    return(
        <>
        <span className="info-box-title">{data.name} (Arma)</span>
        <div className="info-box-content">
            <span className="info-box-subtitle">Tipo: </span>
            <span>{data.type}</span>
        </div>
        <div className="info-box-content">
            <span className="info-box-subtitle">Categoría: </span>
            <span>{data.category}</span>
            {data.category === 'Sencilla' && (<img src={simpleWeaponsIcon} className="info-small-image"/>)}
            {data.category === 'Marcial' && (<img src={martialWeaponsIcon} className="info-small-image"/>)}
        </div>    
        <div className="info-box-content">
            <span className="info-box-subtitle">Daño: </span>
            <span>{data.damage_die}</span>
            <img src={diceIconDict[damageDie]} className="info-small-image"/>
            <span>{data.damage_type}</span>
        </div>

        <div className="info-box-content">
            <span className="info-box-subtitle">Peso: </span>
            <span>{data.weight} lb</span>
        </div>
        <div className="info-box-content">
            <span className="info-box-subtitle">Costo: </span>
            <span>{data.cost}</span>
        </div>
        </>
    )
}

export default WeaponData;