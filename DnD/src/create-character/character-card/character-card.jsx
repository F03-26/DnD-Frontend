import { useState, useRef, useEffect } from "react";
import CharacterIcon from "../../assets/main-page-icons/create-character-icon.png";
import heartIcon from "../../assets/common-icons/heart.png";
import "./character-card.css";

import BarbarianIcon from "../../assets/classes-icons/barbarian-icon.png"
import BardIcon from "../../assets/classes-icons/bard-icon.png"
import ClericIcon from "../../assets/classes-icons/cleric-icon.png"
import DruidIcon from "../../assets/classes-icons/druid-icon.png"
import FighterIcon from "../../assets/classes-icons/fighter-icon.png"
import MonkIcon from "../../assets/classes-icons/monk-icon.png"
import PaladinIcon from "../../assets/classes-icons/paladin-icon.png"
import RangerIcon from "../../assets/classes-icons/ranger-icon.png"
import RogueIcon from "../../assets/classes-icons/rogue-icon.png"
import SorcererIcon from "../../assets/classes-icons/sorcerer-icon.png"
import WarlockIcon from "../../assets/classes-icons/warlock-icon.png"
import WizardIcon from "../../assets/classes-icons/wizard-icon.png"

import lawfulGoodIcon from '../../assets/alignments-icons/lawful-good-icon.png';
import lawfulNeutralIcon from '../../assets/alignments-icons/lawful-neutral-icon.png';
import lawfulEvilIcon from '../../assets/alignments-icons/lawful-evil-icon.png';
import neutralGoodIcon from '../../assets/alignments-icons/neutral-good-icon.png';
import neutralIcon from '../../assets/alignments-icons/neutral-icon.png';
import neutralEvilIcon from '../../assets/alignments-icons/neutral-evil-icon.png';
import caoticGoodIcon from '../../assets/alignments-icons/caotic-good-icon.png';
import caoticNeutralIcon from '../../assets/alignments-icons/caotic-neutral-icon.png';
import caoticEvilIcon from '../../assets/alignments-icons/caotic-evil-icon.png';

import strengthIcon from "../../assets/abilities-icons/strength-icon.png";
import dexterityIcon from "../../assets/abilities-icons/dexterity-icon.png";
import constitutionIcon from "../../assets/abilities-icons/constitution-icon.png";
import inteligenceIcon from "../../assets/abilities-icons/inteligence-icon.png";
import wisdomIcon from "../../assets/abilities-icons/wisdom-icon.png";
import charismaIcon from "../../assets/abilities-icons/charisma-icon.png";

import lightArmorIcon from "../../assets/armor-icons/light-armor-icon.png";
import mediumArmorIcon from "../../assets/armor-icons/medium-armor-icon.png";
import heavyArmorIcon from "../../assets/armor-icons/heavy-armor-icon.png";
import shieldIcon from "../../assets/armor-icons/shield-icon.png";

import coperPiece from "../../assets/coins-icons/copper-piece.png";
import silverPiece from "../../assets/coins-icons/silver-piece.png";
import goldPiece from "../../assets/coins-icons/gold-piece.png";
import platinumPiece from "../../assets/coins-icons/platinum-piece.png";
import electrumPiece from "../../assets/coins-icons/electrum-piece.png";

import InformationBox from "../../common/components/information-box";
import BigInformationBox from "../../common/components/big-information-box";
import SmallFeatureDisplay from "../../common/components/small-feature-display";

function CharacterCard({character}){

    const [isOpen, setIsOpen] = useState(false);
    const [abilities, setAbilities] = useState([
        character.strength,
        character.dexterity,
        character.constitution,
        character.inteligence,
        character.wisdom,
        character.charisma
    ]);

    const [abilitiesMods, setAbilitiesMods] = useState([{id: 1, name: '', description: ''}]);
    const [armorClass, setArmorClass] = useState(0);
    const [armorTrain, setArmorTrain] = useState([]);

    const cardRef = useRef(null);
    
    useEffect(() => {
        
        setAbilities([
            character.strength,
            character.dexterity,
            character.constitution,
            character.inteligence,
            character.wisdom,
            character.charisma
        ])

        function changeAbilities(){
            let abilityList = [];
            for(let i = 0; i < abilities.length; i++){
                abilityList = abilityList.concat(abilities[i].Abilities);
            }
            if(abilityList.length > 0){
                setAbilitiesMods(abilityList);
            }
            else{
                setAbilitiesMods([{description: ''}])
            }
            
        }
        changeAbilities();

        const handleClickOutside = (event) => {
            if (cardRef.current && !cardRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);

    }, []);

    useEffect(() => {
        setAbilities([
            character.strength,
            character.dexterity,
            character.constitution,
            character.inteligence,
            character.wisdom,
            character.charisma
        ])

        function changeArmorTrain(){
            let array = [];
            for(let i = 0; i < character.profs.length; i++){
                if(character.profs[i].type === 'armor'){
                    array.push(character.profs[i].data);
                }
            }
            setArmorTrain(array);
        }
        changeArmorTrain();

    }, [character]);

    useEffect(() => {

        function changeAbilities(){
            let abilityList = [];
            for(let i = 0; i < abilities.length; i++){
                abilityList = abilityList.concat(abilities[i].Abilities);
            }
            if(abilityList.length > 0){
                setAbilitiesMods(abilityList);
            }
            else{
                setAbilitiesMods([{description: ''}])
            }
            
        }
        changeAbilities();

    }, [abilities]);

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

    const alignmentDict = {
        "Legal bueno": lawfulGoodIcon,
        "Legal neutral": lawfulNeutralIcon,
        "Legal malvado": lawfulEvilIcon,
        "Neutral bueno": neutralGoodIcon,
        "Neutral": neutralIcon,
        "Neutral malvado": neutralEvilIcon,
        "Caótico bueno": caoticGoodIcon,
        "Caótico neutral": caoticNeutralIcon,
        "Caótico malvado": caoticEvilIcon
    }

    const iconDict2 = {
        "Fuerza": strengthIcon,
        "Destreza": dexterityIcon,
        "Constitución": constitutionIcon,
        "Inteligencia": inteligenceIcon,
        "Sabiduría": wisdomIcon,
        "Carisma": charismaIcon
    }

    const abilitiesArray = [
        "Atletismo",
        "Acrobacias",
        "Juego de Manos",
        "Sigilo",
        "Conocimiento arcano",
        "Historia",
        "Investigación",
        "Naturaleza",
        "Religión",
        "Medicina",
        "Percepción",
        "Perspicacia",
        "Trato con animales",
        "Supervivencia",
        "Engaño",
        "Interpretación",
        "Intimidación",
        "Persuación"
    ]

    const armorDict = {
        "Ligera": lightArmorIcon,
        "Media": mediumArmorIcon,
        "Pesada": heavyArmorIcon,
        "Escudo": shieldIcon
    }

    function checkSkillProf(skill){
        if(character.profs.length > 0){
            for(let i = 0; i < character.profs.length; i++){
                const prof = character.profs[i]
                if(prof.type === 'skill' && prof.data.name === skill){
                    return true;
                }
            }
            return false;
        }
        else{
            return false;
        }
    }

    function checkAttackBonus(weapon){
        let bonus = 0;
        for(let i = 0; i < character.profs.length; i++){
            if(character.profs[i].type === 'weapon'){
                if((character.profs[i].data === 'Marciales' && weapon.category === 'Marcial') || 
                    (character.profs[i].data === 'Sencillas' && weapon.category === 'Sencilla')){
                    bonus += character.proficiency_bonus;
                }
            }
        }

        if(weapon.type === 'Cuerpo a cuerpo'){
            bonus += parseInt(character.strength.modifier);
        }
        else{
            bonus += parseInt(character.dexterity.modifier);
        }

        return bonus;
    }

    function toggleOpen(){
        setIsOpen(!isOpen);
    }

    function Log(){
        console.log(character);
    }

    return(
        <>
        <div className={`card-character ${isOpen ? 'open' : 'close'}`}>
            <div className="character-card" ref={cardRef}>
                <div className="character-card-header">
                    <br></br>
                    <div className="character-card-title-box">
                        <span className="character-card-title"> Tu Personaje Hasta Ahora</span>
                    </div>
                    <br></br>
                </div>

                <div className="character-card-content">
                    <span className="character-card-subtitle">Nombre: {character.name !== "" ? character.name : "---------"}</span>
                    <br></br>
                    <span className="character-card-subtitle">Género: {character.gender !== "" ? character.gender : "---------"}</span>
                    <br></br>
                    <span className="character-card-subtitle">Clase: {character.class.name} 
                        {character.class.name !== null && <img src={icon_dict[character.class.name]} className="character-card-img" />}
                    </span>
                    <br></br>
                    <span className="character-card-subtitle">Trasfondo: {character.background.name}</span>
                    <br></br>
                    <span className="character-card-subtitle">Raza: {character.race.name}</span>
                    <br></br>
                    <span className="character-card-subtitle">Tamaño: {character.size}</span>
                    <br></br>
                    <span className="character-card-subtitle">Alineamiento: {character.alignment.name}
                        <img src={alignmentDict[character.alignment.name]} className="character-card-img" />
                    </span>
                    <br></br>
                    <span className="character-card-subtitle">Clase de Armadura: {character.armor_class}</span>
                    <br></br>
                    <span className="character-card-subtitle">Velocidad: {character.speed} pies</span>
                    <br></br>
                    <span className="character-card-subtitle">Iniciativa: {character.initiative}</span>
                    <br></br>
                    <span className="character-card-subtitle">Puntos de Golpe: {character.max_hit_points} <img src={heartIcon} className="character-card-img" /></span>
                    <br></br>
                    <span className="character-card-subtitle">Puntuaciones de característica:</span>
                    <br />
                    <div className="character-card-abilities">
                        {abilities.map((ability) => (
                            <div className="character-card-ability" key={ability.type}>
                                <InformationBox text={ability.description}>
                                    <span className="character-card-ability-name">{ability.type}</span>
                                </InformationBox>
                                
                                <img src={iconDict2[ability.type]} style={{height: "8vh", width: "auto"}}/>
                                <span className="character-card-ability-score">{ability.modifier >= 0 ? '+' : ''}{ability.modifier}</span>
                                <span className="character-card-ability-name">{ability.score}</span>
                            </div>
                        ))}
                    </div>
                    <br></br>
                    <span className="character-card-subtitle">Percepción pasiva: {character.passive_perception}</span>
                    <br></br>
                    <span className="character-card-subtitle">Habilidades:</span>
                    <div className="character-card-ability-list">
                        <ul>
                            {abilitiesMods[0] !== undefined && abilitiesMods.map((ab, index) => (
                                <li key={ab.id}>
                                    <InformationBox text={ab.description}>
                                        <span className="character-card-ability-item" style={{color: `${checkSkillProf(ab.name) ? 'yellow' : 'white'}`}}>{ab.name}: {ab.modifier}</span>
                                    </InformationBox>
                                </li>
                            ))}
                            {abilitiesMods[0] == undefined && abilitiesArray.map((ab, index) => (
                                <li key={index}>
                                    <span className="character-card-ability-item">{ab}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <span style={{color: 'yellow'}}>*Las habilidades en amarillo indican que eres competente para ellas. Debes sumarles el Bonificador por Competencia.</span>
                    <br></br>

                    <span className="character-card-subtitle">Armas:</span>
                    <table className="character-card-weapons-table">
                        <thead><tr>
                            <td>
                                <span className="character-card-ability-item">Nombre</span>
                            </td>
                            <td>
                                <span className="character-card-ability-item">Bonificador</span>
                            </td>
                            <td>
                                <span className="character-card-ability-item">Daño / Tipo</span>
                            </td>
                        </tr></thead>
                        {character.weapons.map((weapon, index) => (
                            <tbody key={'weapons-' + index}>
                                <tr>
                                <td className="character-card-weapons-element">
                                    <BigInformationBox item={'weapon'} data={weapon}>
                                        <span className="character-card-ability-item">{weapon.name}</span>
                                    </BigInformationBox>
                                </td>

                                <td className="character-card-weapons-element">
                                    <span className="character-card-ability-item">+{checkAttackBonus(weapon)}</span>
                                </td>

                                <td className="character-card-weapons-element">
                                    <span className="character-card-ability-item">{weapon.damage_die} {weapon.damage_type}</span>
                                </td>
                            </tr>
                            </tbody>
                        ))}
                    </table>
                    <br></br><br></br>
                    <span className="character-card-subtitle">Entrenamiento en Armaduras:</span>
                    {armorTrain.length > 0 && 
                        <div className="character-card-center">
                            <div className="character-card-armortrain">
                                {armorTrain.map((armor, index) => (
                                    <SmallFeatureDisplay icon={armorDict[armor]} name={armor} key={'armor-' + index}/>
                                ))}
                            </div>
                        </div>
                        
                    }
                    {armorTrain.length <= 0 && 
                        <span style={{fontSize: '3vh'}}>Ninguna</span>
                    }
                    <br></br>
                    <span style={{color: 'yellow'}}>*Ponerte armadura con la que no tengas entrenamiento te da desventaja en tiradas de habilidad, salvación, ataques que usen Fuerza o Destreza y no te permite lazar Conjuros.</span>
                    <br></br>
                    <span className="character-card-subtitle">Equipo:</span>
                    <div className="character-card-ability-list">
                        <ul>
                            {character.gear.map((g, index) => (
                                <li key={'gear-'+index}>
                                    <BigInformationBox item={'gear'} data={g}>
                                        <span className="character-card-ability-item">{g.name}</span>
                                    </BigInformationBox>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <br></br>
                    <span className="character-card-subtitle">Dinero:</span>
                    <div className="character-card-pieces">
                        <div className="character-card-pieces-item">
                            <span>Cobre</span>
                            <img src={coperPiece} className="character-card-pieces-img"></img>
                            <span className="character-card-pieces-amount">{character.copper_pieces}</span>
                        </div>
                        <div className="character-card-pieces-item">
                            <span>Plata</span>
                            <img src={silverPiece} className="character-card-pieces-img"></img>
                            <span className="character-card-pieces-amount">{character.silver_pieces}</span>
                        </div>
                        <div className="character-card-pieces-item">
                            <span>Eletro</span>
                            <img src={electrumPiece} className="character-card-pieces-img"></img>
                            <span className="character-card-pieces-amount">{character.electrum_pieces}</span>
                        </div>
                        <div className="character-card-pieces-item">
                            <span>Oro</span>
                            <img src={goldPiece} className="character-card-pieces-img"></img>
                            <span className="character-card-pieces-amount">{character.gold_pieces}</span>
                        </div>
                        <div className="character-card-pieces-item">
                            <span>Platino</span>
                            <img src={platinumPiece} className="character-card-pieces-img"></img>
                            <span className="character-card-pieces-amount">{character.platinum_pieces}</span>
                        </div>
                    </div>
                    <br></br>
                    <span className="character-card-subtitle">Dotes:</span>
                    <div className="character-card-ability-list">
                        <ul>
                            {character.feats.map((feat, index) => (
                                <li key={'feat-'+index}>
                                    <BigInformationBox item={'feat'} data={feat}>
                                        <span className="character-card-ability-item">{feat.name}</span>
                                    </BigInformationBox>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <br></br>
                    <span className="character-card-subtitle">Rasgos:</span>
                    <div className="character-card-ability-list">
                        <ul>
                            {character.traits.map((trait, index) => (
                                <li key={'trait-'+index}>
                                    <BigInformationBox item={'trait'} data={trait}>
                                        <span className="character-card-ability-item">{trait.name}</span>
                                    </BigInformationBox>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <br></br>
                    <span className="character-card-subtitle">Idiomas:</span>
                    <div className="character-card-ability-list">
                        <ul>
                            {character.languages.map((language, index) => (
                                <li key={'language-'+index}>
                                    <span className="character-card-ability-item">{language.name}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <br></br>
                    <span className="character-card-subtitle">Otras competencias:</span>
                    <div className="character-card-ability-list">
                        <ul>
                            {character.profs.map((prof, index) => (
                                prof.type !== 'skill' && prof.type !== 'armor' && (
                                    (prof.type === 'weapon' && 
                                        <li key={'prof-' + index}>
                                            <span>Armas {prof.data}</span>
                                        </li>
                                    ) || (
                                        prof.type === 'tool' && prof.data.name &&
                                        <li key={'prof-' + index}>
                                            <span>Herramienta: {prof.data.name}</span>
                                        </li>
                                    ) || (
                                        prof.type === 'saving die' &&
                                        <li key={'prof-' + index}>
                                            <span>Tiradas de salvación: {prof.data.type}</span>
                                        </li>
                                    )
                                )
                            ))}
                        </ul>
                    </div>
                    <span style={{color: 'yellow'}}>*A las tiradas que involucren competencias que tengas en esta lista se suma el Bonificador por Competencia.</span>
                    <br></br>
                    <button type="button" onClick={Log}>Log</button>
                    <br></br><br></br>

                </div>
            </div>
            <button type="button" className="character-card-button" onClick={toggleOpen}>
                <img className="character-card-icon" src={CharacterIcon} />
            </button>
        </div>
        </>
    )
}

export default CharacterCard;