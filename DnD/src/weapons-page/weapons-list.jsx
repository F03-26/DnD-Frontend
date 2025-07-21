import MartialIcon from "../assets/weapons-icons/martial-weapons.png";
import SimpleIcon from "../assets/weapons-icons/simple-weapons.png";

function WeaponsList({weapons}){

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
                            <td className="weapons-list-item-name">{weapon.name}</td>
                            <td className="weapons-list-item">
                                <div className="weapons-list-item-category">
                                    <span>{weapon.category}</span>
                                    <img src={iconDict[weapon.category]} className="weapons-list-img"/>
                                </div>
                            </td>
                            <td className="weapons-list-item">{weapon.damage_die} {weapon.type}</td>
                            <td className="weapons-list-item">{"5 pies"}</td>
                            <td className="weapons-list-item">{weapon.cost}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        </>
    )
}

export default WeaponsList;