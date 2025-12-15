import MartialIcon from "../assets/weapons-icons/martial-weapons.png";
import SimpleIcon from "../assets/weapons-icons/simple-weapons.png";

function WeaponsList({weapons, selectable=false, addWeapon=null, isSelected=null}){

    const iconDict = {
        "Marcial": MartialIcon,
        "Sencilla": SimpleIcon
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
                        <th>Costo</th>
                    </tr>
                </thead>
                <tbody>
                    {weapons.map((weapon, index) => (
                        <tr key={index}>
                            <td className={isSelected && isSelected(weapon) ? "weapons-list-item-name-selected" : "weapons-list-item-name"}  onClick={selectable ? () => addWeapon(weapon) : null}>{weapon.name}</td>
                            <td className={isSelected && isSelected(weapon) ? "weapons-list-item-selected" : "weapons-list-item"}  onClick={selectable ? () => addWeapon(weapon) : null}>
                                <div className="weapons-list-item-category">
                                    <span>{weapon.category}</span>
                                    <img src={iconDict[weapon.category]} className="weapons-list-img"/>
                                </div>
                            </td>
                            <td className={isSelected && isSelected(weapon) ? "weapons-list-item-selected" : "weapons-list-item"} onClick={selectable ? () => addWeapon(weapon) : null}>{weapon.damage_die} {weapon.type}</td>
                            <td className={isSelected && isSelected(weapon) ? "weapons-list-item-selected" : "weapons-list-item"} onClick={selectable ? () => addWeapon(weapon) : null}>{"5 pies"}</td>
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