import "./name-card.css";
import BarbarianIcon from "../../../assets/classes-icons/barbarian-icon.png"
import BardIcon from "../../../assets/classes-icons/bard-icon.png"
import ClericIcon from "../../../assets/classes-icons/cleric-icon.png"
import DruidIcon from "../../../assets/classes-icons/druid-icon.png"
import FighterIcon from "../../../assets/classes-icons/fighter-icon.png"
import MonkIcon from "../../../assets/classes-icons/monk-icon.png"
import PaladinIcon from "../../../assets/classes-icons/paladin-icon.png"
import RangerIcon from "../../../assets/classes-icons/ranger-icon.png"
import RogueIcon from "../../../assets/classes-icons/rogue-icon.png"
import SorcererIcon from "../../../assets/classes-icons/sorcerer-icon.png"
import WarlockIcon from "../../../assets/classes-icons/warlock-icon.png"
import WizardIcon from "../../../assets/classes-icons/wizard-icon.png"
import XPBar from "./xp-bar";

function NameCard({name, class_, race, level, xp}){

    const iconDict = {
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
        <div className="card-sheet">
            <div className="card-name">
                <span className="card-name-text">{name}</span>
            </div>
            <div className="card-race-class" >
                <span className="card-race-class">{race} {class_}</span>
                <img src={iconDict[class_]} className="card-class-img"/>
            </div>
            <div className="xp-bar">
                <XPBar xp={xp} minXp={0} maxXp={200} current_level={level} next_level={level + 1}/>
            </div>
        </div>
        </>
    )
}

export default NameCard