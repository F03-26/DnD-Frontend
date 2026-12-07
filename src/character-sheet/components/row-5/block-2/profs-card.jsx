import "./profs-card.css";
import simpleWeaponsIcon from "../../../../assets/weapons-icons/simple-weapons.png";
import martialWeaponsIcon from "../../../../assets/weapons-icons/martial-weapons.png";

import lightArmorIcon from "../../../../assets/armor-icons/light-armor-icon.png";
import mediumArmorIcon from "../../../../assets/armor-icons/medium-armor-icon.png";
import heavyArmorIcon from "../../../../assets/armor-icons/heavy-armor-icon.png";
import shieldIcon from "../../../../assets/armor-icons/shield-icon.png";

function ProfsCard({character}){

    const weaponsDict = {
        "Sencillas": simpleWeaponsIcon,
        "Marciales": martialWeaponsIcon,
    }

    const armorDict = {
        "Ligera": lightArmorIcon,
        "Media": mediumArmorIcon,
        "Pesada": heavyArmorIcon,
        "Escudo": shieldIcon,
    }

    return (
        <>
        <div className="profs-card">
            <span className="profs-card-title">Competencias</span>
            <ul>
                {character.profs.map((proficiency, index) => (
                    proficiency.type === "weapon" && (
                        <li key={index}>
                            <span className="profs-card-item-name">Armas {proficiency.data}
                                <img className="profs-card-item-icon" src={weaponsDict[proficiency.data]} alt={proficiency.data} />
                            </span>
                        </li>
                    )
                    ||
                    proficiency.type === "armor" &&(
                        <li key={index}>
                            <span className="profs-card-item-name">{proficiency.data !== "Escudo" && "Armadura "}{proficiency.data}
                                <img className="profs-card-item-icon" src={armorDict[proficiency.data]} alt={proficiency.data} />
                            </span>
                        </li>
                    )
                ))}
            </ul>
        </div>
        </>
    )
}

export default ProfsCard;