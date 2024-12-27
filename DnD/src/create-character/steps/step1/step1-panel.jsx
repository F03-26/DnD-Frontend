import axios from "axios";
import { useEffect, useState } from "react";
import SmallFeatureDisplay from "../../../common/components/small-feature-display";
import "../../create-character.css";

import strengthIcon from "../../../assets/abilities-icons/strength-icon.png";
import dexterityIcon from "../../../assets/abilities-icons/dexterity-icon.png";
import constitutionIcon from "../../../assets/abilities-icons/constitution-icon.png";
import inteligenceIcon from "../../../assets/abilities-icons/inteligence-icon.png";
import wisdomIcon from "../../../assets/abilities-icons/wisdom-icon.png";
import charismaIcon from "../../../assets/abilities-icons/charisma-icon.png";

import d6Icon from "../../../assets/dice-icons/d6.png";
import d8Icon from "../../../assets/dice-icons/d8.png";
import d10Icon from "../../../assets/dice-icons/d10.png";
import d12Icon from  "../../../assets/dice-icons/d12.png";

import simpleWeaponsIcon from "../../../assets/weapons-icons/simple-weapons.png";
import martialWeaponsIcon from "../../../assets/weapons-icons/martial-weapons.png";

import lightArmorIcon from "../../../assets/armor-icons/light-armor-icon.png";
import mediumArmorIcon from "../../../assets/armor-icons/medium-armor-icon.png";
import heavyArmorIcon from "../../../assets/armor-icons/heavy-armor-icon.png";
import shieldIcon from "../../../assets/armor-icons/shield-icon.png";

function Step1Panel({setOverlay, title, icon, info}){

    const [primaryAbilities, setPrimaryAbilities] = useState([1, null]);
    const [savingDice, setSavingDice] = useState([1, 2]);
    const [skillProfs, setSkillProfs] = useState([info.skill_profs]);
    const [weaponProfs, setWeaponProfs] = useState([info.weapon_profs]);
    const [armorProfs, setArmorProfs] = useState([info.armor_train]);
    const [toolProfs, setToolProfs] = useState([{tool: info.tool_profs}]);

    const [selectedAbilities, setSelectedAbilities] = useState([]);

    useEffect(() => {

        const fetchPrimaryAbilities = async() => {
            try {
                const response1 = await axios.get(`http://localhost:3000/ability_scores/${info.primary_ability_1}`);
                let response2 = {data: null};

                if(info.primary_ability_2 != null){
                    response2 = await axios.get(`http://localhost:3000/ability_scores/${info.primary_ability_2}`);
                }             

                setPrimaryAbilities([response1.data, response2.data]);
            }
            catch(error){
                console.log(`Error: ${error.message}`);
            }
        }

        const fetchSavingThrows = async() => {
            try {
                const response1 = await axios.get(`http://localhost:3000/ability_scores/${info.saving_throws_1}`);
                const response2 = await axios.get(`http://localhost:3000/ability_scores/${info.saving_throws_2}`);

                setSavingDice([response1.data, response2.data]);
            }
            catch(error){
                console.log(`Error: ${error.message}`);
            }
        }

        const fetchToolProfs = async(type, prompt) => {
            try{
                const response = await axios.get(`http://localhost:3000/tools/${type}/${prompt}`);
                return response.data;
            }
            catch(error){
                console.log(`Error: ${error.message}`);
            }
        }

        function separateSkillProfs(){
            const skillArray = info.skill_profs.split(',');
            setSkillProfs(skillArray);
        }

        function separateWeaponProfs(){
            const weaponArray = info.weapon_profs.split(',');
            setWeaponProfs(weaponArray);
        }

        function separateArmorProfs(){
            const armorArray = info.armor_train ? info.armor_train.split(',') : [];
            setArmorProfs(armorArray);
        }

        function handleToolProfs(){
            if(info.tool_profs !== null){
                let toolArray = info.tool_profs.split(';');
                let nOptions = toolArray.length;

                for(let i = 0; i < nOptions; i++){
                    let tool_ = toolArray[i].split(',');
                    if(tool_[1] === "Instrumento musical"){
                        fetchToolProfs("profesion", "Instrumento").then((response) => {
                            toolArray[i] = {tools: response, options: tool_[0]};
                        }).catch((error) => {
                            console.error('Error fetching tool:', error);
                        });
                    }
                    else if(tool_[1] === "Herramientas de artesano"){
                        fetchToolProfs("profesion", "Artesano").then((response) => {
                            toolArray[i] = {tools: response, options: tool_[0]};
                        }).catch((error) => {
                            console.error('Error fetching tool:', error);
                        });
                    }
                    else{
                        fetchToolProfs("name", tool_[1]).then((response) => {
                            toolArray[i] = {tool: response, options: tool_[0]};
                        }).catch((error) => {
                            console.error('Error fetching tool:', error);
                        });
                    }
                }

                //console.log(toolArray);
                setToolProfs(toolArray);
            }
        }

        handleToolProfs();
        separateSkillProfs();
        separateWeaponProfs();
        separateArmorProfs();
        fetchPrimaryAbilities();
        fetchSavingThrows();

    }, [info]);

    const icon_dict = {
        "Fuerza": strengthIcon,
        "Destreza": dexterityIcon,
        "Constitución": constitutionIcon,
        "Inteligencia": inteligenceIcon,
        "Sabiduría": wisdomIcon,
        "Carisma": charismaIcon
    }

    const dice_icon_dict = {
        "D6": d6Icon,
        "D8": d8Icon,
        "D10": d10Icon,
        "D12": d12Icon
    }

    function handleChangeAbilityCheckbox(item){
        setSelectedAbilities((prevSelected) => {
            if(prevSelected.includes(item)){
                return prevSelected.filter((i) => i !== item);
            }
            else if(prevSelected.length < skillProfs[0]){
                return [...prevSelected, item];
            }
            else{
                return prevSelected;
            }
        });
    };

    function checkAbilityCheckbox(item){
        
        return selectedAbilities.includes(item)
    }

    function log(){
        console.log(toolProfs);
    }

    return(
        <>
        <div className="overlay">
            <div className="step1-panel">
                <br></br>
                <div className="step1-panel-header">
                    <img src={icon} className="step1-panel-img"></img>
                    <span className="step1-panel-title">{title}</span>
                    <br></br>
                </div>
                <div className="step1-panel-desc">
                    {info.description}
                </div>
                <span className="step1-panel-primaryAbilities-title">Características Principales</span>
                <br></br><br></br>
                <div className="step1-panel-primaryAbilities">
                    <SmallFeatureDisplay icon={icon_dict[primaryAbilities[0].type]} name={primaryAbilities[0].type} />
                    {primaryAbilities[1] != null && (<SmallFeatureDisplay icon={primaryAbilities[1] != null && (icon_dict[primaryAbilities[1].type])} name={primaryAbilities[1] != null && (primaryAbilities[1].type)} />)} 
                </div>
                <span className="step1-panel-primaryAbilities-title">Dados de Golpe</span>
                <br></br><br></br>
                <div className="step1-panel-primaryAbilities">
                    <SmallFeatureDisplay icon={dice_icon_dict[info.hit_point_die]} name={info.hit_point_die} />    
                </div>
                <span className="step1-panel-primaryAbilities-title">Tiradas de Salvación</span>
                <br></br><br></br>
                <div className="step1-panel-primaryAbilities">
                    <SmallFeatureDisplay icon={icon_dict[savingDice[0].type]} name={savingDice[0].type} />
                    <SmallFeatureDisplay icon={icon_dict[savingDice[1].type]} name={savingDice[1].type} /> 
                </div>
                <span className="step1-panel-primaryAbilities-title">Habilidades</span>
                <br></br>
                <span className="step1-panel-primaryAbilities-subtitle">Elige {skillProfs[0]}:</span>
                <br></br>
                <div className="step1-panel-skilllist">
                    <ul>
                        {skillProfs.map((skill) => (
                            isNaN(skill) &&
                                <li key={skill}>
                                    <input type="checkbox" checked={checkAbilityCheckbox(skill)} onChange={() => handleChangeAbilityCheckbox(skill)} />
                                    <span className="step1-panel-list">{skill}</span>
                                </li>
                        ))}
                    </ul>
                </div>
                <span className="step1-panel-primaryAbilities-title">Armas</span>
                <div className="step1-panel-primaryAbilities">
                    {weaponProfs.includes('Sencillas') && (
                        <SmallFeatureDisplay icon={simpleWeaponsIcon} name={'Sencillas'} />
                    )}
                    {weaponProfs.includes('Marciales') && (
                        <SmallFeatureDisplay icon={martialWeaponsIcon} name={'Marciales'} />
                    )}
                </div>
                <span className="step1-panel-primaryAbilities-title">Entrenamiento en Armaduras</span>
                <div className="step1-panel-primaryAbilities">
                    {armorProfs.includes('Ligera') && (
                        <SmallFeatureDisplay icon={lightArmorIcon} name={'Ligera'}/>
                    )}
                    {armorProfs.includes('Media') && (
                        <SmallFeatureDisplay icon={mediumArmorIcon} name={'Media'}/>
                    )}
                    {armorProfs.includes('Pesada') && (
                        <SmallFeatureDisplay icon={heavyArmorIcon} name={'Pesada'}/>
                    )}
                    {armorProfs.includes('Escudo') && (
                        <SmallFeatureDisplay icon={shieldIcon} name={'Escudo'}/>
                    )}
                    {armorProfs.length === 0 && (
                        <span className="step1-panel-list">Ninguna</span>
                    )}
                </div>
                <span className="step1-panel-primaryAbilities-title">Entrenamiento en Herramientas</span>
                
                    {toolProfs[0].tools && (
                        <div className="step1-panel-skilllist">
                            <ul>
                                {toolProfs[0].tools.map((tool) => (
                                    <li key={tool.name}>
                                        <input type="checkbox" />
                                        <span className="step1-panel-list">{tool.name}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                    
                    {toolProfs[0].tool && (
                        <div className="step1-panel-primaryAbilities">
                            <span className="step1-panel-primaryAbilities-subtitle">{toolProfs[0].tool.name}</span>
                        </div>
                    )}
                    {toolProfs[0].tool === null && (
                        <div className="step1-panel-primaryAbilities">
                            <span className="step1-panel-primaryAbilities-subtitle">Ninguna</span>
                        </div>
                    )}
                <div className="step1-panel-primaryAbilities">
                    <button type="button" className="step1-panel-accept" onClick={log}>Aceptar</button>
                    <button type="button" className="step1-panel-cancel" onClick={() => setOverlay(false)}>Volver</button>
                </div>
                <br></br><br></br>
            </div>
        </div>
        </>
    )
}

export default Step1Panel;