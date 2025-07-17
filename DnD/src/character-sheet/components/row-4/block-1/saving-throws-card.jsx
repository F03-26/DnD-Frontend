import "./saving-throws-card.css";
import { useEffect, useState } from 'react';

import strengthIcon from "../../../../assets/abilities-icons/strength-icon.png";
import dexterityIcon from "../../../../assets/abilities-icons/dexterity-icon.png";
import constitutionIcon from "../../../../assets/abilities-icons/constitution-icon.png";
import inteligenceIcon from "../../../../assets/abilities-icons/inteligence-icon.png";
import wisdomIcon from "../../../../assets/abilities-icons/wisdom-icon.png";
import charismaIcon from "../../../../assets/abilities-icons/charisma-icon.png";

function SavingThrowsCard({ character, abilities }){

    const [hasProficiency, setHasProficiency] = useState([false, false, false, false, false, false]);

    useEffect(() => {
        if (abilities[0]) {
            let newHasProficiency = [...hasProficiency];
            for (let i = 0; i < abilities.length; i++) {
                for (let j = 0; j < character.profs.length; j++) {
                    if(abilities[i].type === character.profs[j].data){
                        newHasProficiency[i] = true;
                    }
                }
            }
            setHasProficiency(newHasProficiency);
        }
    }, [abilities]);

    const iconDict = {
        "Fuerza": strengthIcon,
        "Destreza": dexterityIcon,
        "Constitución": constitutionIcon,
        "Inteligencia": inteligenceIcon,
        "Sabiduría": wisdomIcon,
        "Carisma": charismaIcon
    }

    return (
        <>
        <div className="saving-throws-card-content">
            <span className="saving-throws-card-title">Bonificaciones para Tiradas de Salvación</span>
            {abilities.map((ability, index) => (
                <div className="saving-throws-list-item" key={index}>
                    <div className={`saving-throws-bonus-box${hasProficiency[index] ? "-filled" : ""}`} />
                    <span>{`+${hasProficiency[index] ? character.proficiency_bonus : 0}`}</span>
                    <img src={iconDict[ability?.type]} alt={ability?.type} className="saving-throws-icon" />
                    <span>{ability?.type}</span>
                </div>
            ))}
        </div>
        </>
    )
}

export default SavingThrowsCard;