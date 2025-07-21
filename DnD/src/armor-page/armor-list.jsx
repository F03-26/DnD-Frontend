import lightArmorIcon from "../assets/armor-icons/light-armor-icon.png";
import mediumArmorIcon from "../assets/armor-icons/medium-armor-icon.png";
import heavyArmorIcon from "../assets/armor-icons/heavy-armor-icon.png";
import shieldIcon from "../assets/armor-icons/shield-icon.png";

function ArmorList({ armors }) {

    const armorIcons = {
        "Ligera": lightArmorIcon,
        "Media": mediumArmorIcon,
        "Pesada": heavyArmorIcon,
        "Escudo": shieldIcon
    };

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
                            <td className="armor-list-item-name">{armor.name}</td>
                            <td className="armor-list-item">
                                <div className="armor-list-item-category">
                                    <span>{armor.category}</span>
                                    <img src={armorIcons[armor.category]} alt={`${armor.category} icon`} className="armor-list-img" />
                                </div>
                            </td>
                            <td className="armor-list-item"><span className="armor-list-class">{armor.armor_class}</span></td>
                            <td className="armor-list-item">{armor.stealth_dis ? 'Sí' : 'No'}</td>
                            <td className="armor-list-item">{armor.cost}</td>
                            <td className="armor-list-item">{armor.weight} lb.</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {armors.length === 0 && <p>No se encontraron armaduras.</p>}
        </div>
    );
}

export default ArmorList;