import BigInformationBox from "../common/components/big-information-box";
import strengthIcon from "../assets/abilities-icons/strength-icon.png";
import dexterityIcon from "../assets/abilities-icons/dexterity-icon.png";
import constitutionIcon from "../assets/abilities-icons/constitution-icon.png";
import inteligenceIcon from "../assets/abilities-icons/inteligence-icon.png";
import wisdomIcon from "../assets/abilities-icons/wisdom-icon.png";
import charismaIcon from "../assets/abilities-icons/charisma-icon.png";
import "./tools-page.css";
import api from "../services/api";
import { useState, useEffect } from "react";

function ToolsList({tools, selectable=false, addTool=null, isSelected=null}){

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
        <div className="tools-list">
            <table>
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Profesión</th>
                        <th>Característica</th>
                        <th>Costo</th>
                        <th>Peso</th>
                    </tr>
                </thead>
                <tbody>
                    {tools.map((tool, index) => (
                        <tr key={index}>
                            <td className={isSelected && isSelected(tool) ? "tools-list-item-name-selected" : "tools-list-item-name"}  onClick={selectable ? () => addTool(tool) : null}>
                                <BigInformationBox item={'tool'} data={tool}>
                                    <span>{tool.name}</span>
                                </BigInformationBox>
                            </td>
                            <td  className={isSelected && isSelected(tool) ? "tools-list-item-selected" : "tools-list-item"} onClick={selectable ? () => addTool(tool) : null}>{tool.profesion ? tool.profesion : "-"}</td>
                            <td className={isSelected && isSelected(tool) ? "tools-list-item-selected" : "tools-list-item"}  onClick={selectable ? () => addTool(tool) : null}>
                                <div className="tools-list-item-category">
                                    <span>{tool.Ability ? tool.Ability.type : "-"}</span>
                                    {tool.Ability && <img src={iconDict[tool.Ability.type]} alt={tool.Ability.type} />}
                                </div>
                            </td>
                            <td className={isSelected && isSelected(tool) ? "tools-list-item-selected" : "tools-list-item"} onClick={selectable ? () => addTool(tool) : null}>{tool.cost ? tool.cost : "-"}</td>
                            <td className={isSelected && isSelected(tool) ? "tools-list-item-selected" : "tools-list-item"} onClick={selectable ? () => addTool(tool) : null}>{tool.weight ? tool.weight + " lb." : "-"}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        </>
    )
}

export default ToolsList;