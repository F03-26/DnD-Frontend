import lightArmorIcon from "../assets/armor-icons/light-armor-icon.png";
import mediumArmorIcon from "../assets/armor-icons/medium-armor-icon.png";
import heavyArmorIcon from "../assets/armor-icons/heavy-armor-icon.png";
import shieldIcon from "../assets/armor-icons/shield-icon.png";

function ArmorList({ armors, selectable, onSelect, selectedArmor }) {

    const armorIcons = {
        "Ligera": lightArmorIcon,
        "Media": mediumArmorIcon,
        "Pesada": heavyArmorIcon,
        "Escudo": shieldIcon
    };

    function getDexterityModifier(armor){
        if(armor.category === 'Ligera'){
            return ' + mod. por Destreza'
        }
        else if(armor.category === 'Media'){
            return ' + mod. por Destreza (max 2)'
        }
        else{
            return ''
        }
    }

    return (
        <div className="armor-list">
            <table className="armor-table">
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Categoría</th>
                        <th>Clase de Armadura</th>
                        <th>Desventaja de Sigilo</th>
                        <th>Precio</th>
                        <th>Peso</th>
                    </tr>
                </thead>
                <tbody>
                    {armors.map((armor, index) => (
                        <tr key={index}>
                            <td className={selectable && selectedArmor && selectedArmor.id === armor.id ? "armor-list-item-name armor-list-item-name-selected" : "armor-list-item-name"} onClick={() => onSelect(armor)}>{armor.name}</td>
                            <td className={selectable && selectedArmor && selectedArmor.id === armor.id ? "armor-list-item armor-list-item-selected" : "armor-list-item"}  onClick={() => onSelect(armor)}>
                                <div className="armor-list-item-category">
                                    <span>{armor.category}</span>
                                    {armorIcons[armor.category] && <img src={armorIcons[armor.category]} alt={`${armor.category} icon`} className="armor-list-img" />}
                                </div>
                            </td>
                            <td className={selectable && selectedArmor && selectedArmor.id === armor.id ?
                                        "armor-list-item armor-list-item-selected" : "armor-list-item"}
                                onClick={() => onSelect(armor)}>
                                <span className="armor-list-class">{armor.armor_class + getDexterityModifier(armor)}</span>
                            </td>
                            <td className={selectable && selectedArmor && selectedArmor.id === armor.id ?
                                        "armor-list-item armor-list-item-selected" : "armor-list-item"}
                                onClick={() => onSelect(armor)}>{armor.stealth_dis ? 'Sí' : 'No'}
                            </td>
                            <td className={selectable && selectedArmor && selectedArmor.id === armor.id ?
                                        "armor-list-item armor-list-item-selected" : "armor-list-item"}
                                onClick={() => onSelect(armor)}>{armor.cost}
                            </td>
                            <td className={selectable && selectedArmor && selectedArmor.id === armor.id ?
                                        "armor-list-item armor-list-item-selected" : "armor-list-item"}
                                onClick={() => onSelect(armor)}>{armor.weight} lb.
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {armors.length === 0 && <p>No se encontraron armaduras.</p>}
        </div>
    );
}

export default ArmorList;