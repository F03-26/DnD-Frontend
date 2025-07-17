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
import leftArrow from "../../../assets/common-icons/arrow-left.png"
import downArrow from "../../../assets/common-icons/arrow-down.png"

import { useEffect, useState } from "react";

import axios from "axios";
import InformationBox from "../../../common/components/information-box";

function Step5Panel3({setOverlay, character, setCharacter, setStep, abilities}){

    const [open, setOpen] = useState([false, false, false, false, false, false]);

    const [points, setPoints] = useState(27);
    const [scores, setScores] = useState([8, 8, 8, 8, 8, 8]);
    const [scorePrices, setScorePrices] = useState([1, 1, 1, 1, 1, 1]);
    const [ready, setReady] = useState(false);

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

    function Accept(){
        asignScores();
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

    function changePrice(score, adding){
        if(adding){
            if(score < 13){
                return 1;
            }
            else{
                return 2;
            }
        }
        else{
            if(score > 13){
                return 2;
            }
            else{
                return 1;
            }
        }
    }

    function addPoints(index){
        let score = scores[index];
        let price = scorePrices[index];
        let scoreList = [...scores];
        let priceList = [...scorePrices];

        if(price <= points){
            let p = points;
            p -= price;
            setPoints(p);

            score++;

            scoreList[index] = score;
            priceList[index] = changePrice(score, true);
            
            setScores(scoreList);
            setScorePrices(priceList);
        }
    }

    function subtractPoints(index){
        let score = scores[index];
        let price = scorePrices[index];
        let scoreList = [...scores];
        let priceList = [...scorePrices];

        let p = points;
        p += price;
        setPoints(p);

        score--;

        scoreList[index] = score;
        priceList[index] = changePrice(score, false);
        
        setScores(scoreList);
        setScorePrices(priceList);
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
            list[i].score = scores[i];
            list[i].modifier = setModifier(scores[i]);
            for(let j = 0; j < list[i].Abilities.length; j++){
                list[i].Abilities[j].modifier = setModifier(scores[i]);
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
                    Asigna puntos a las características.
                </div>
                <div className="step1-panel-skilllist">
                    <span className="step1-panel-desc">Puntos: {points}</span>
                    <table className="step5-table">
                        {abilities.map((ability, index) => (
                            <tr key={ability.id}>

                                <td>
                                    <InformationBox text={ability.description} >
                                        <img src={iconDict2[ability.type]} className="step5-img" />
                                        <span className="step1-panel-list">{ability.type}: </span>
                                    </InformationBox>
                                    {ready &&
                                    <button type="button" onClick={() => toggleList(index)} className="step5-panel-expand">
                                        <img src={open[index] ? downArrow : rightArrow} className="step5-panel-expand-img"/>
                                    </button>}
                                    <ul>
                                        {open[index] &&
                                        ability.Abilities.map((ab) => (
                                            <li>
                                                <InformationBox text={ab.description}>
                                                    <span className="step5-panel-sublist">{ab.name}: {setModifier(scores[index])}</span>
                                                </InformationBox>
                                            </li>
                                        ))
                                    }
                                </ul>
                                </td>

                                <td className="step5-table-cell">
                                    <span style={{fontSize: "3vh", marginLeft: '1vw'}}>
                                        {!ready && scores[index] > 8 && <button type="button" className="step5-panel-expand" onClick={() => subtractPoints(index)}>
                                            <img src={leftArrow} className="step5-panel-expand-img"/>
                                        </button>}
                                        {scores[index]}
                                        {!ready && scores[index] < 15 && <button type="button" className="step5-panel-expand" onClick={() => addPoints(index)}>
                                            <img src={rightArrow} className="step5-panel-expand-img"/>
                                        </button>}
                                    </span>
                                </td>

                                <td className="step5-table-cell">
                                    <span className="step5-panel-price">Costo: {scorePrices[index]}</span>
                                </td>
                            </tr>
                        ))}
                    </table>
                    <button type="button" onClick={() => setReady(true)} className="step5-panel-roll" disabled={ready}>Listo</button>
                </div>
                <div className="step1-panel-primaryAbilities">
                    <button type="button" className="step1-panel-accept" disabled={!ready} onClick={Accept}>Aceptar</button>
                    <button type="button" className="step1-panel-cancel" onClick={() => setOverlay(false)}>Volver</button>
                </div>
                
            </div>
        </div>
        </>
    )
}

export default Step5Panel3;