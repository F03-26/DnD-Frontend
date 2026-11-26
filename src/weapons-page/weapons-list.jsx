import MartialIcon from "../assets/weapons-icons/martial-weapons.png";
import SimpleIcon from "../assets/weapons-icons/simple-weapons.png";
import BigInformationBox from "../common/components/big-information-box";

function WeaponsList({weapons, selectable=false, addWeapon=null, isSelected=null}){

    const iconDict = {
        "Marcial": MartialIcon,
        "Sencilla": SimpleIcon
    }

    function getRange(weapon){
        if(weapon.type === "Cuerpo a cuerpo"){
            return "5 pies";
        }
        else if(weapon.type === "A distancia"){
            const properties = weapon.Properties;
            const rangeProperty = properties.find(prop => prop.name === "Alcance");
            console.log(weapon.name, rangeProperty);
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

    return(
        <>
        <div className="weapons-list">
            <table>
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Categoría</th>
                        <th>Daño y Tipo</th>
                        <th>Alcance</th>
                        <th>Propiedades</th>
                        <th>Costo</th>
                    </tr>
                </thead>
                <tbody>
                    {weapons.map((weapon, index) => (
                        <tr key={index}>
                            <td className={isSelected && isSelected(weapon) ? "weapons-list-item-name-selected" : "weapons-list-item-name"}  onClick={selectable ? () => addWeapon(weapon) : null}>
                                <BigInformationBox item={'weapon'} data={weapon}>
                                    <span>{weapon.name}</span>
                                </BigInformationBox>
                            </td>
                            <td className={isSelected && isSelected(weapon) ? "weapons-list-item-selected" : "weapons-list-item"}  onClick={selectable ? () => addWeapon(weapon) : null}>
                                <div className="weapons-list-item-category">
                                    <span>{weapon.category}</span>
                                    <img src={iconDict[weapon.category]} className="weapons-list-img"/>
                                </div>
                            </td>
                            <td className={isSelected && isSelected(weapon) ? "weapons-list-item-selected" : "weapons-list-item"} onClick={selectable ? () => addWeapon(weapon) : null}>{weapon.damage_die} {weapon.type}</td>
                            <td className={isSelected && isSelected(weapon) ? "weapons-list-item-selected" : "weapons-list-item"} onClick={selectable ? () => addWeapon(weapon) : null}>{getRange(weapon)}</td>
                            <td className={isSelected && isSelected(weapon) ? "weapons-list-item-selected" : "weapons-list-item"} onClick={selectable ? () => addWeapon(weapon) : null}>
                                <BigInformationBox item={'properties'} data={weapon.Properties}>
                                    <span>{getFirstProperty(weapon)}</span>
                                </BigInformationBox>
                            </td>
                            <td className={isSelected && isSelected(weapon) ? "weapons-list-item-selected" : "weapons-list-item"} onClick={selectable ? () => addWeapon(weapon) : null}>{weapon.cost}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        </>
    )
}

export default WeaponsList;