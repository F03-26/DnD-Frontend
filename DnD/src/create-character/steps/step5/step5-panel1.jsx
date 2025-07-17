import strengthIcon from "../../../assets/abilities-icons/strength-icon.png";
import dexterityIcon from "../../../assets/abilities-icons/dexterity-icon.png";
import constitutionIcon from "../../../assets/abilities-icons/constitution-icon.png";
import inteligenceIcon from "../../../assets/abilities-icons/inteligence-icon.png";
import wisdomIcon from "../../../assets/abilities-icons/wisdom-icon.png";
import charismaIcon from "../../../assets/abilities-icons/charisma-icon.png";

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

import rightArrow from "../../../assets/common-icons/arrow-right.png"
import downArrow from "../../../assets/common-icons/arrow-down.png"

import { useEffect, useState } from "react";

import axios from "axios";
import InformationBox from "../../../common/components/information-box";

function Step5Panel1({setOverlay, character, setCharacter, setStep, abilities}){

    const [open, setOpen] = useState([false, false, false, false, false, false]);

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

    const iconDict2 = {
        "Fuerza": strengthIcon,
        "Destreza": dexterityIcon,
        "Constitución": constitutionIcon,
        "Inteligencia": inteligenceIcon,
        "Sabiduría": wisdomIcon,
        "Carisma": charismaIcon
    }

    const arrayDict = {
        "Guerrero": [15, 14, 13, 8, 10, 12],
        "Pícaro": [12, 15, 13, 14, 10, 8],
        "Mago": [8, 12, 13, 15, 14, 10],
        "Clérigo": [14, 8, 13, 10, 15, 12],
        "Bárbaro": [15, 13, 14, 10, 12, 8],
        "Explorador": [12, 15, 13, 8, 14, 10],
        "Hechicero": [10, 13, 14, 8, 12, 15],
        "Monje": [12, 15, 13, 10, 14, 8],
        "Paladín": [15, 10, 13, 8, 12, 14],
        "Druida": [8, 12, 14, 13, 15, 10],
        "Brujo": [8, 14, 13, 12, 10, 15],
        "Bardo": [8, 14, 12, 13, 10, 15]
    };

    function Accept(){
        asignScores();
        setOverlay(false);
        setStep(6);
    }

    function setModifier(score){
        if(score === 1){
            return -5;
        }
        else if(score === 2 || score === 3){
            return -4;
        }
        else if(score === 4 || score === 5){
            return -3;
        }
        else if(score === 6 || score === 7){
            return -2;
        }
        else if(score === 8 || score === 9){
            return -1;
        }
        else if(score === 10 || score === 11){
            return 0;
        }
        else if(score === 11 || score === 12){
            return 1;
        }
        else if(score === 13 || score === 14){
            return 2;
        }
        else if(score === 15 || score === 16){
            return 3;
        }
        else if(score === 17 || score === 18){
            return 4;
        }
        else if(score === 19 || score === 20){
            return 5;
        }
    }

    function toggleList(index){
        let list = [...open];
        list[index] = !list[index];
        setOpen(list);
    }

    function asignScores(){
        let strength = {...abilities[0]};
        let dexterity = {...abilities[1]};
        let constitution = {...abilities[2]};
        let inteligence = {...abilities[3]};
        let wisdom = {...abilities[4]};
        let charisma = {...abilities[5]};

        let list = [strength, dexterity, constitution, inteligence, wisdom, charisma];

        for(let i = 0; i < 6; i++){
            list[i].score = arrayDict[character.class.name][i];
            list[i].modifier = setModifier(arrayDict[character.class.name][i]);
            for(let j = 0; j < list[i].Abilities.length; j++){
                list[i].Abilities[j].modifier = setModifier(arrayDict[character.class.name][i]);
            }
        }

        let c = {...character}

        c.strength = list[0];
        c.dexterity = list[1];
        c.constitution = list[2];
        c.inteligence = list[3];
        c.wisdom = list[4];
        c.charisma = list[5];

        c.passive_perception = 10 + c.wisdom.modifier;

        // Max Hit points
        if(c.class.name === 'Bárbaro'){
            c.max_hit_points = 12 + c.constitution.modifier;
        }
        else if(c.class.name === 'Guerrero' || c.class.name === 'Paladín' || c.class.name === 'Explorador'){
            c.max_hit_points = 10 + c.constitution.modifier;
        }
        else if(c.class.name === 'Bardo' || c.class.name === 'Clérigo' || c.class.name === 'Druida' 
                || c.class.name === 'Monje'|| c.class.name === 'Pícaro'|| c.class.name === 'Brujo'){
            c.max_hit_points = 8 + c.constitution.modifier;
        }
        else if(c.class.name === 'Mago'|| c.class.name === 'Hechicero'){
            c.max_hit_points = 6 + c.constitution.modifier;
        }
        else{
            c.max_hit_points = 'error';
        }

        c.hit_points = c.max_hit_points;

        // Initiative
        c.initiative = c.dexterity.modifier;

        setCharacter(c);
    }

    return(
        <>
        <div className="overlay">
            <div className="step2-panel">
                <br></br>
                <div className="step1-panel-header">
                    <img src={icon_dict[character.class.name]} className="step1-panel-img"></img>
                    <span className="step1-panel-title">{character.class.name}</span>
                    <br></br>
                </div>
                <div className="step1-panel-desc">
                    Tu arreglo estándar es:
                </div>
                <div className="step1-panel-skilllist">
                    <ul>
                        {abilities.map((ability, index) => (
                            <li key={ability.id}>
                                <InformationBox text={ability.description} >
                                    <img src={iconDict2[ability.type]} className="step5-img" />
                                    <span className="step1-panel-list">{ability.type}: {arrayDict[character.class.name][index]}</span>
                                    <button type="button" onClick={() => toggleList(index)} className="step5-panel-expand">
                                        <img src={open[index] ? downArrow : rightArrow} className="step5-panel-expand-img"/>
                                    </button>
                                </InformationBox>
                                <ul>
                                    {open[index] &&
                                    ability.Abilities.map((ab, i) => (
                                        <li key={'ability-' + i}>
                                            <InformationBox text={ab.description}>
                                                <span className="step5-panel-sublist">{ab.name}: {setModifier(arrayDict[character.class.name][index])}</span>
                                            </InformationBox>
                                        </li>
                                    ))
                                }
                                </ul>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="step1-panel-primaryAbilities">
                    <button type="button" className="step1-panel-accept" onClick={Accept}>Aceptar</button>
                    <button type="button" className="step1-panel-cancel" onClick={() => setOverlay(false)}>Volver</button>
                </div>
                
            </div>
        </div>
        </>
    )
}

export default Step5Panel1;