import BarbarianIcon from "../assets/classes-icons/barbarian-icon.png"
import BardIcon from "../assets/classes-icons/bard-icon.png"
import ClericIcon from "../assets/classes-icons/cleric-icon.png"
import DruidIcon from "../assets/classes-icons/druid-icon.png"
import FighterIcon from "../assets/classes-icons/fighter-icon.png"
import MonkIcon from "../assets/classes-icons/monk-icon.png"
import PaladinIcon from "../assets/classes-icons/paladin-icon.png"
import RangerIcon from "../assets/classes-icons/ranger-icon.png"
import RogueIcon from "../assets/classes-icons/rogue-icon.png"
import SorcererIcon from "../assets/classes-icons/sorcerer-icon.png"
import WarlockIcon from "../assets/classes-icons/warlock-icon.png"
import WizardIcon from "../assets/classes-icons/wizard-icon.png"


function SpellsClassesDropbox({classes, changeClass}){

    const icon_dict = {
        "Guerrero": FighterIcon,
        "Pícaro": RogueIcon,
        "Mago": WizardIcon,
        "Clérigo": ClericIcon,
        "Bárbaro": BarbarianIcon,
        "Explorador": RangerIcon,
        "Hechicero": SorcererIcon,
        "Monje": MonkIcon,
        "Paladín": PaladinIcon,
        "Druida": DruidIcon,
        "Brujo": WarlockIcon,
        "Bardo": BardIcon
    }

    return(
        <>
        <div className="spells-page-class-dropdown">
            <button type="button" onClick={() => changeClass(null)}>Todas</button>
            {classes.map((spellClass, index) => (
                <button type="button" key={index} onClick={() => changeClass(spellClass.id)}>
                    <span>{spellClass.name}</span>
                    <img src={icon_dict[spellClass.name]} alt={spellClass.name} />
                </button>
            ))}
        </div>
        </>
    )
}

export default SpellsClassesDropbox;