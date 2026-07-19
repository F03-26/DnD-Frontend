import "./information-box.css"
import strengthIcon from "../../assets/abilities-icons/strength-icon.png";
import dexterityIcon from "../../assets/abilities-icons/dexterity-icon.png";
import constitutionIcon from "../../assets/abilities-icons/constitution-icon.png";
import inteligenceIcon from "../../assets/abilities-icons/inteligence-icon.png";
import wisdomIcon from "../../assets/abilities-icons/wisdom-icon.png";
import charismaIcon from "../../assets/abilities-icons/charisma-icon.png";

const iconDict = {
    "Fuerza": strengthIcon,
    "Destreza": dexterityIcon,
    "Constitución": constitutionIcon,
    "Inteligencia": inteligenceIcon,
    "Sabiduría": wisdomIcon,
    "Carisma": charismaIcon
}
import { useEffect, useState } from "react";

function ToolData({data}){

    function formatCraft(craft){
        if (typeof craft !== "string") return craft;
        return craft.split(",").map(part => part.trim()).join(", ");
    }

    return(
        <>
        <span className="info-box-title">{data.name} (Herramienta)</span>
        <div className="info-box-content">
            <span className="info-box-subtitle">Profesión: </span>
            <span>{data.profesion}</span>
        </div>
        {data.Ability && (
            <div className="info-box-content">
                <span className="info-box-subtitle">Característica: </span>
                <img src={iconDict[data.Ability?.type]} className="info-small-image"/>
                <span>{data.Ability?.type}</span>
            </div>
        )}
        {data.craft && (
            <div className="info-box-content">
                <span className="info-box-subtitle">Fabricación: </span>
                <span>{formatCraft(data.craft)}</span>
            </div>
        )}
        <div className="info-box-content">
            <span className="info-box-subtitle">Utilidad: </span>
            <span>{data.utilize}</span>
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

export default ToolData;