import { useState, useEffect } from "react";

import BigInformationBox from "../../../../common/components/big-information-box";
import "./attacks-card.css";

import d4Icon from "../../../../assets/dice-icons/d4.png";
import d6Icon from "../../../../assets/dice-icons/d6.png";
import d8Icon from "../../../../assets/dice-icons/d8.png";
import d10Icon from "../../../../assets/dice-icons/d10.png";
import d12Icon from  "../../../../assets/dice-icons/d12.png";
import d20Icon from "../../../../assets/dice-icons/d20.png";

import axios from "axios";

const apiUrl = import.meta.env.VITE_API_URL;

function AttacksCard({ character, weaponsOverlay, reloadCharacter, savesOverlay, setIsLoading }){

    function getModifier(weaponType){
        let modifier = 0;
        if(weaponType === "Cuerpo a cuerpo"){
            modifier = character.strength.modifier;
        }
        else if(weaponType === "A distancia"){
            modifier = character.dexterity.modifier;
        }

        if(modifier >= 0){
            return `+${modifier}`;
        }
        else{
            return `${modifier}`;
        }
    }

    function getRange(weapon){
        if(weapon.type === "Cuerpo a cuerpo"){
            return "5 pies";
        }
        else if(weapon.type === "A distancia"){
            const properties = weapon.Properties;
            const rangeProperty = properties.find(prop => prop.name === "Alcance");
            return `(${rangeProperty.values}) pies`;
        }
    }

    function getFirstProperty(weapon){
        const properties = weapon.Properties;
        if(properties.length > 0){
            return properties[0].name + "...";
        }
        return "-";
    }

    function separateDie(data){
        let die = data.split('d');
        return die[1];
    }

    const diceIconDict = {
            '4': d4Icon,
            '6': d6Icon,
            '8': d8Icon,
            '10': d10Icon,
            '12': d12Icon,
            '20': d20Icon
        }

    async function deleteWeapon(weapon){
        try{
            await setIsLoading(true);
            await savesOverlay(true);
            const response = await axios.delete(`${apiUrl}/characterweapon/${weapon.association_id}`);
            console.log('Weapon for character deleted:', response.data);
            await reloadCharacter();
        }
        catch(error){
            console.error(error.message);
        }
        finally{
            await setIsLoading(false);
        }
    }

    return(
        <>
        <div className="attacks-card-content">
            <span className="attacks-card-title">Ataques</span>
            <table className="attacks-table">
                <thead>
                <tr className="attacks-list-header">
                    <th className="attacks-list-header names-column">
                        <span>Arma</span>
                    </th>
                    <th className="attacks-list-header ranges-column">
                        <span>Rango</span>
                    </th>
                    <th className="attacks-list-header bonus-column">
                        <span>Bonificador</span>
                    </th>
                    <th className="attacks-list-header damage-column">
                        <span>Daño / Tipo</span>
                    </th>
                    <th className="attacks-list-header properties-column">
                        <span>Propiedades</span>
                    </th>
                    <th className="attacks-list-header buttons-column">
                        <span>Eliminar</span>
                    </th>
                </tr>
                </thead>
                <tbody>
            {character.Weapons.map((weapon, index) => (
                <tr key={weapon.name + index} >
                    <td className="attacks-list-item names-column">
                        <BigInformationBox item={'weapon'} data={weapon}><span className="gear-card-item-name">{weapon.name}</span></BigInformationBox>
                    </td>
                    <td className="attacks-list-item ranges-column">
                        <span>{getRange(weapon)}</span>
                    </td>
                    <td className="attacks-list-item bonus-column">
                        <span>{getModifier(weapon.type)}</span>
                    </td>
                    <td className="attacks-list-item damage-column">
                        <div className="attacks-list-die">{weapon.damage_die} <img src={diceIconDict[separateDie(weapon.damage_die)]} className="attacks-list-img" /> {weapon.damage_type} </div>
                    </td>
                    <td className="attacks-list-item properties-column">
                        <BigInformationBox item={'properties'} data={weapon.Properties}>
                            <span>{getFirstProperty(weapon)}</span>
                        </BigInformationBox>
                    </td>
                    <td>
                        <button className="attacks-list-delete-button" onClick={() => deleteWeapon(weapon)}>Eliminar</button>
                    </td>
                </tr>
            ))}
            </tbody>
            </table>
            <br></br>
            <div className="attacks-list-buttons">
                <button type="button" className="attacks-list-add-button" onClick={() => weaponsOverlay(true)}>Añadir</button>
            </div>
            
        </div>
        </>
    )
}

export default AttacksCard;