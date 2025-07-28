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
import SmallFeatureDisplay from "../common/components/small-feature-display"

import strengthIcon from "../assets/abilities-icons/strength-icon.png";
import dexterityIcon from "../assets/abilities-icons/dexterity-icon.png";
import constitutionIcon from "../assets/abilities-icons/constitution-icon.png";
import inteligenceIcon from "../assets/abilities-icons/inteligence-icon.png";
import wisdomIcon from "../assets/abilities-icons/wisdom-icon.png";
import charismaIcon from "../assets/abilities-icons/charisma-icon.png";

function ClassBox({class_, abilityScores}){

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

    const iconDict = {
            "Fuerza": strengthIcon,
            "Destreza": dexterityIcon,
            "Constitución": constitutionIcon,
            "Inteligencia": inteligenceIcon,
            "Sabiduría": wisdomIcon,
            "Carisma": charismaIcon
        }

    function getAbilityScore(id) {
        const ability = abilityScores.find((score) => score.id === id);
        return ability;
    }

    return(
        <div className="class-page-box">
            <div className="class-title">
                <span className="class-name">{class_.name}</span>
                <img src={icon_dict[class_.name]} alt={`${class_.name} icon`} className="class-icon" />
            </div>
            <div className="class-primary-abilities">
                <SmallFeatureDisplay style={{width: "10%", height: "auto"}} name={getAbilityScore(class_.primary_ability_1).type} icon={iconDict[getAbilityScore(class_.primary_ability_1).type]}></SmallFeatureDisplay>
                { class_.primary_ability_2 &&
                    <SmallFeatureDisplay name={getAbilityScore(class_.primary_ability_2).type} icon={iconDict[getAbilityScore(class_.primary_ability_2).type]}></SmallFeatureDisplay>
                }
                
            </div>
            <p>{class_.description}</p>            
        </div>
    )
}

export default ClassBox;