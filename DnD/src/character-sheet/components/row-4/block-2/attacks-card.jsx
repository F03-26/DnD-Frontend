import BigInformationBox from "../../../../common/components/big-information-box";
import "./attacks-card.css";

import d4Icon from "../../../../assets/dice-icons/d4.png";
import d6Icon from "../../../../assets/dice-icons/d6.png";
import d8Icon from "../../../../assets/dice-icons/d8.png";
import d10Icon from "../../../../assets/dice-icons/d10.png";
import d12Icon from  "../../../../assets/dice-icons/d12.png";
import d20Icon from "../../../../assets/dice-icons/d20.png";

function AttacksCard({ character, weapons }){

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

    return(
        <>
        <div className="attacks-card-content">
            <span className="attacks-card-title">Ataques y Conjuros</span>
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
                </tr>
                </thead>
                <tbody>
            {weapons.map((weapon, index) => (
                <tr key={weapon.name + index} >
                    <td className="attacks-list-item names-column">
                        <BigInformationBox item={'weapon'} data={weapon}><span className="gear-card-item-name">{weapon.name}</span></BigInformationBox>
                    </td>
                    <td className="attacks-list-item ranges-column">
                        <span>{"5 pies"}</span>
                    </td>
                    <td className="attacks-list-item bonus-column">
                        <span>{getModifier(weapon.type)}</span>
                    </td>
                    <td className="attacks-list-item damage-column">
                        <div className="attacks-list-die">{weapon.damage_die} <img src={diceIconDict[separateDie(weapon.damage_die)]} className="attacks-list-img" /> {weapon.damage_type} </div>
                    </td>
                </tr>
                
            ))}
            </tbody>
            </table>
            <br></br>
            <div className="attacks-card-notes">
                <span className="attacks-card-textarea-title">Notas</span>
                <textarea className="attacks-card-textarea"></textarea>
            </div>
            
        </div>
        </>
    )
}

export default AttacksCard;