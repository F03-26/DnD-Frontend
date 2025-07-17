import AbjurationIcon from "../assets/spells-icons/abjuration-icon.png";
import ConjurationIcon from "../assets/spells-icons/conjuration-icon.png";
import DivinationIcon from "../assets/spells-icons/divination-icon.png";
import EnchantmentIcon from "../assets/spells-icons/enchantment-icon.png";
import EvocationIcon from "../assets/spells-icons/evocation-icon.png";
import IllusionIcon from "../assets/spells-icons/illusion-icon.png";
import NecromancyIcon from "../assets/spells-icons/necromancy-icon.png";
import TransmutationIcon from "../assets/spells-icons/transmutation-icon.png";


function SpellsList({spells}){

    const iconDict = {
        "Abjuración": AbjurationIcon,
        "Conjuración": ConjurationIcon,
        "Adivinación": DivinationIcon,
        "Encantamiento": EnchantmentIcon,
        "Evocación": EvocationIcon,
        "Ilusión": IllusionIcon,
        "Nigromancia": NecromancyIcon,
        "Transmutación": TransmutationIcon
    }

    function schoolIcon(school){
        let name = school;
        for(const key in iconDict) {
            if (name.includes(key)) {
                return iconDict[key];
            }
        }
        return null;
    }

    return(
        <>
        <div className="spells-list">
            <table>
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Nivel</th>
                        <th>Escuela</th>
                        <th>Tiempo de lanzamiento</th>
                        <th>Rango</th>
                        <th>Componentes</th>
                        <th>Duración</th>
                    </tr>
                </thead>
                <tbody>
                    {spells.map((spell, index) => (
                        <tr key={index}>
                            <td className="spells-list-item">{spell.name}</td>
                            <td className="spells-list-item">{spell.level}</td>
                            <td className="spells-list-item">
                                <div className="spell-list-item-school">
                                    <span>{spell.school}</span>
                                    <img src={schoolIcon(spell.school)} />
                                </div>
                            </td>
                            <td className="spells-list-item">{spell.casting_time}</td>
                            <td className="spells-list-item">{spell.range}</td>
                            <td className="spells-list-item">{spell.components}</td>
                            <td className="spells-list-item">{spell.duration}</td>
                        </tr>
                        
                    ))}
                </tbody>
            </table>
        </div>
        </>
    )
}

export default SpellsList;