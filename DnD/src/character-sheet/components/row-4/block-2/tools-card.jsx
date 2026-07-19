import "./tools-card.css"
import api from "../../../../services/api";
import { useEffect, useState } from "react";

import strengthIcon from "../../../../assets/abilities-icons/strength-icon.png";
import dexterityIcon from "../../../../assets/abilities-icons/dexterity-icon.png";
import constitutionIcon from "../../../../assets/abilities-icons/constitution-icon.png";
import inteligenceIcon from "../../../../assets/abilities-icons/inteligence-icon.png";
import wisdomIcon from "../../../../assets/abilities-icons/wisdom-icon.png";
import charismaIcon from "../../../../assets/abilities-icons/charisma-icon.png";
import InformationBox from "../../../../common/components/information-box";
import BigInformationBox from "../../../../common/components/big-information-box";

function ToolsCard({ character, toolsOverlay, reloadCharacter, savesOverlay, setIsLoading }){

    const [abilities, setAbilities] = useState([]);

    useEffect(() => {

        async function fetchAbilities(){
            try{
                const response = await api.get('/ability_scores');
                setAbilities(response.data);
                console.log(response.data)
            }
            catch(error){
                console.log(error);
            }
        }

        fetchAbilities();

    }, []);

    async function deleteTool(toolId){
        try{
            setIsLoading(true);
            await savesOverlay(true);
            await api.delete(`/charactertool/${toolId}`);
            await reloadCharacter();
        }
        catch(error){
            console.log(error);
        }
        finally{
            setIsLoading(false);
            await savesOverlay(false);
        }
    }

    const iconDict = {
        'Fuerza': strengthIcon,
        'Destreza': dexterityIcon,
        'Constitución': constitutionIcon,
        'Inteligencia': inteligenceIcon,
        'Sabiduría': wisdomIcon,
        'Carisma': charismaIcon,
    }

    return(
        <>
        <div className="tools-card">
            <span className="tools-card-title">Herramientas</span>
            <table className="tools-table" style={{ tableLayout: 'fixed', width: '100%' }}>
                <colgroup>
                    <col style={{ width: '28%' }} />
                    <col style={{ width: '18%' }} />
                    <col style={{ width: '22%' }} />
                    <col style={{ width: '10%' }} />
                    <col style={{ width: '10%' }} />
                    <col style={{ width: '10%' }} />
                </colgroup>
                <thead>
                    <tr className="tools-list-header">
                        <th>Herramienta</th>
                        <th>Característica</th>
                        <th>Profesión</th>
                        <th>Peso</th>
                        <th>Costo</th>
                        <th>Eliminar</th>
                    </tr>
                </thead>
                <tbody>
                    {character.Tools.map((tool, index) => (
                        <tr key={tool.name + index}>
                            <td className="tools-card-list-item names-column">
                                <BigInformationBox item={'tool'} data={tool}>
                                    <span>{tool.name}</span>
                                </BigInformationBox>
                            </td>
                            <td className="tools-card-list-item">
                                <span className="tools-list-item-ability">{abilities[tool.ability_id - 1]?.type}
                                    <img className="tools-list-icon" src={iconDict[abilities[tool.ability_id - 1]?.type]} />
                                </span>
                                
                            </td>
                            <td className="tools-card-list-item">
                                <span>{tool.profesion ? tool.profesion : ''}</span>
                            </td>
                            <td className="tools-card-list-item">
                                <span>{tool.weight} lb.</span>
                            </td>
                            <td className="tools-card-list-item">
                                <span>{tool.cost}</span>
                            </td>
                            <td>
                                <button className="attacks-list-delete-button" onClick={() => deleteTool(tool.association_id)}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <br></br>
            <div className="attacks-list-buttons">
                <button type="button" onClick={() => toolsOverlay(true)} className="attacks-list-add-button">Añadir</button>
            </div>
        </div>
        </>
    )
}

export default ToolsCard;