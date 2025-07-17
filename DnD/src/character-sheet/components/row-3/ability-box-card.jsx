import "./ability-box-card.css";

import strengthIcon from "../../../assets/abilities-icons/strength-icon.png";
import dexterityIcon from "../../../assets/abilities-icons/dexterity-icon.png";
import constitutionIcon from "../../../assets/abilities-icons/constitution-icon.png";
import inteligenceIcon from "../../../assets/abilities-icons/inteligence-icon.png";
import wisdomIcon from "../../../assets/abilities-icons/wisdom-icon.png";
import charismaIcon from "../../../assets/abilities-icons/charisma-icon.png";

function AbilityBoxCard({ ability }){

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
        <div className="ability-card-content">
            <div className="ability-card-name">
                <img src={iconDict[ability?.type]} alt={ability?.type} className="ability-card-icon" />
                <span className="ability-card-name-text">{ability?.type}</span>
            </div>
            <div className="ability-modifier-box">
                <span className="ability-modifier-text">{ability?.modifier >= 0 ? "+" : ""}{ability?.modifier}</span>
            </div>
            <div className="ability-score-text">
                <span>{ability?.score}</span>
            </div>
        </div>
        </>
    )
}

export default AbilityBoxCard;