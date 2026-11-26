import AbjurationIcon from "../assets/spells-icons/abjuration-icon.png";
import ConjurationIcon from "../assets/spells-icons/conjuration-icon.png";
import DivinationIcon from "../assets/spells-icons/divination-icon.png";
import EnchantmentIcon from "../assets/spells-icons/enchantment-icon.png";
import EvocationIcon from "../assets/spells-icons/evocation-icon.png";
import IllusionIcon from "../assets/spells-icons/illusion-icon.png";
import NecromancyIcon from "../assets/spells-icons/necromancy-icon.png";
import TransmutationIcon from "../assets/spells-icons/transmutation-icon.png";

function SpellBox({ spell, selectable, addSpell=null, isSelected=null }) {

    const iconDict = {
            "Abjuration": AbjurationIcon,
            "Conjuration": ConjurationIcon,
            "Divination": DivinationIcon,
            "Enchantment": EnchantmentIcon,
            "Evocation": EvocationIcon,
            "Illusion": IllusionIcon,
            "Necromancy": NecromancyIcon,
            "Transmutation": TransmutationIcon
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

    return (
        <div className={"spell-box" + (isSelected && isSelected(spell) ? "-selected" : "")}>
            <span className="spell-name">{spell.name}</span>
            <div><span className="spell-category">Nivel:</span> {spell.level} {spell.level === 0 ? "(Truco)" : ""}</div>
            <div className="spell-category-school">
                <span className="spell-category">Escuela:</span>
                <span>{spell.school}</span>
                <img src={schoolIcon(spell.school)} />
            </div>
            <div><span className="spell-category">Tiempo de lanzamiento:</span> {spell.casting_time}</div>
            <div><span className="spell-category">Rango:</span> {spell.range}</div>
            <div><span className="spell-category">Componentes:</span> {spell.components}</div>
            <div><span className="spell-category">Duración:</span> {spell.duration}</div>
            <br></br>
            <span className="spell-info">{spell.description}</span>
            {selectable &&
                <>
                    <br></br>
                    <button className={isSelected && isSelected(spell) ? "spell-box-deselect-button" : "spell-box-select-button"} onClick={() => addSpell(spell)}>{isSelected && isSelected(spell) ? "Quitar Conjuro" : "Seleccionar Conjuro"}</button>
                </>
            }
        </div>
    );
}

export default SpellBox;