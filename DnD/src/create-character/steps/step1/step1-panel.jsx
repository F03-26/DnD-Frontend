import axios from "axios";
import { useEffect, useState, useRef } from "react";
import SmallFeatureDisplay from "../../../common/components/small-feature-display";
import CloseCardButton from "../../../common/components/close-card-button";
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
import InformationBox from "../../../common/components/information-box";
import BigInformationBox from "../../../common/components/big-information-box";

function Step1Panel({setOverlay, title, icon, info, setCharacter, character, acceptClassSelection}){

    const [primaryAbilities, setPrimaryAbilities] = useState([1, null]);
    const [savingDice, setSavingDice] = useState([1, 2]);
    const [skillProfs, setSkillProfs] = useState([info.skill_profs]);
    const [weaponProfs, setWeaponProfs] = useState([info.weapon_profs]);
    const [armorProfs, setArmorProfs] = useState([info.armor_train]);
    const [toolProfs, setToolProfs] = useState([{tool: info.tool_profs}]);
    const [startEquip, setStartEquip] = useState([[],[]]);

    const [selectedAbilities, setSelectedAbilities] = useState([]);
    const [selectedTools, setSelectedTools] = useState([]);
    const [selectedStartEquip, setSelectedStartEquip] = useState(3);

    const [selectedEquipTool, setSelectedEquipTool] = useState({});

    const [errors, setError] = useState([]);

    const apiUrl = import.meta.env.VITE_API_URL;

    const cardRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (cardRef.current && !cardRef.current.contains(event.target)) {
                setOverlay(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);

    }, []);

    useEffect(() => {

        const fetchPrimaryAbilities = async() => {
            try {
                const response1 = await axios.get(`${apiUrl}/ability_scores/${info.primary_ability_1}`);
                let response2 = {data: null};

                if(info.primary_ability_2 != null){
                    response2 = await axios.get(`${apiUrl}/ability_scores/${info.primary_ability_2}`);
                }             

                setPrimaryAbilities([response1.data, response2.data]);
            }
            catch(error){
                console.log(`Error: ${error.message}`);
            }
        }

        const fetchSavingThrows = async() => {
            try {
                const response1 = await axios.get(`${apiUrl}/ability_scores/${info.saving_throws_1}`);
                const response2 = await axios.get(`${apiUrl}/ability_scores/${info.saving_throws_2}`);

                setSavingDice([response1.data, response2.data]);
            }
            catch(error){
                console.log(`Error: ${error.message}`);
            }
        }

        const fetchSkillProfs = async() => {
            try{
                const response = await axios.get(`${apiUrl}/classes/abilities/${info.id}`);
                const skillArray = response.data[0]["Abilities"];
                setSkillProfs(skillArray);
            }
            catch(error){
                console.log(`Error: ${error.message}`);
            }
        }

        const fetchToolProfs = async(type, prompt) => {
            try{
                const response = await axios.get(`${apiUrl}/tools/${type}/${prompt}`);
                return response.data;
            }
            catch(error){
                console.log(`Error: ${error.message}`);
            }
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

                setToolProfs(toolArray);
            }
        }

        const fetchStartEquip = async() => {
            let equipArray1 = []
            let equipArray2 = []

            try{
                const response = await axios.get(`${apiUrl}/classesarmor/${info.id}`);
                
                for(let i = 0; i < response.data.length; i++){
                    if(response.data[i].option === 1){
                        equipArray1.push(response.data[i]);
                    }
                    else if(response.data[i].option === 2){
                        equipArray2.push(response.data[i]);
                    }
                }
            }
            catch(error){
                console.log(`Error: ${error.message}`);
            }

            try{
                const response = await axios.get(`${apiUrl}/classesweapons/${info.id}`);
                
                for(let i = 0; i < response.data.length; i++){
                    if(response.data[i].option === 1){
                        equipArray1.push(response.data[i]);
                    }
                    else if(response.data[i].option === 2){
                        equipArray2.push(response.data[i]);
                    }
                }
            }
            catch(error){
                console.log(`Error: ${error.message}`);
            }

            try{
                const response = await axios.get(`${apiUrl}/classesgear/${info.id}`);
                
                for(let i = 0; i < response.data.length; i++){
                    if(response.data[i].option === 1){
                        equipArray1.push(response.data[i]);
                    }
                    else if(response.data[i].option === 2){
                        equipArray2.push(response.data[i]);
                    }
                }
            }
            catch(error){
                console.log(`Error: ${error.message}`);
            }

            try{
                const response = await axios.get(`${apiUrl}/classescoins/${info.id}`);
                
                for(let i = 0; i < response.data.length; i++){
                    if(response.data[i].option === 1){
                        equipArray1.push(response.data[i]);
                    }
                    else if(response.data[i].option === 2){
                        equipArray2.push(response.data[i]);
                    }
                }
            }
            catch(error){
                console.log(`Error: ${error.message}`);
            }

            setStartEquip([equipArray1, equipArray2])
        }

        handleToolProfs();
        fetchStartEquip();
        fetchSkillProfs();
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
            else if(prevSelected.length < parseInt(info.skill_profs.split(',')[0])){
                return [...prevSelected, item];
            }
            else{
                return prevSelected;
            }
        });
    };

    function handleChangeToolCheckbox(item){
        setSelectedTools((prevSelected) => {
            if(prevSelected.includes(item)){
                return prevSelected.filter((i) => i != item);
            }
            else if(prevSelected.length < parseInt(toolProfs[0].options)){
                return [...prevSelected, item];
            }
            else{
                return prevSelected;
            }
        })
    }

    function checkAbilityCheckbox(item){
        
        return selectedAbilities.includes(item)
    }

    function log(){
        console.log(startEquip);
    }

    function changeSelectedEquip(selection){
        if(selectedStartEquip === selection){
            setSelectedStartEquip(3);
        }
        else{
            setSelectedStartEquip(selection);
        }
    }

    function addType(list, item){
        let array = [];
        for(let i = 0; i < list.length; i++){
            array.push({data: list[i], type: item});
        }
        return array;
    }

    function changeCharacter(){
        let c = {...character};

        // Clase
        c.class = info;

        // Armadura
        let armor = startEquip[selectedStartEquip - 1].filter((equip) => equip.item === 'armor');
        console.log(armor);
        if(armor.length > 0){
            c.armor = armor[0];
            c.armor_class = armor[0].armor_class;
        }
        else{
            c.armor = null;
            c.armor_class = 15;
        }

        // Armas
        let weapons = startEquip[selectedStartEquip - 1].filter((equip) => equip.item === 'weapon');
        c.weapons = weapons;
        
        // Equipo
        let gear = startEquip[selectedStartEquip - 1].filter((equip) => equip.item === 'gear');
        c.gear = gear;

        // Herramientas
        c.tools = [selectedEquipTool];

        // Monedas
        let coins = startEquip[selectedStartEquip - 1].filter((equip) => equip.item === 'coin');
        
        c.gold_pieces = coins[0].amount;

        // Competencias
        let sd = addType(savingDice, 'saving die');

        let profs = [...sd];

        let skills = [];
        for(let i = 0; i < selectedAbilities.length; i++){
            for(let j = 0; j < skillProfs.length; j++){
                if(selectedAbilities[i] === skillProfs[j].id){
                    skills.push({data: skillProfs[j], type: 'skill'});
                }
            }
        }
        profs = profs.concat(skills);

        let wp = addType(weaponProfs, 'weapon');
        profs = profs.concat(wp);

        let ap = addType(armorProfs, 'armor');
        profs = profs.concat(ap);

        if(toolProfs[0].tool){
            profs.push({data: toolProfs[0].tool, type: 'tool'});
        }
        else{
            let tp = addType(toolProfs, 'tool');
            profs = profs.concat(tp);
        }

        c.hit_die = info.hit_point_die;
        
        c.profs = profs;
        
        setCharacter(c);
    }

    function verify(){
        let errors = [];
        if(selectedAbilities.length !== parseInt(info.skill_profs.slice(',')[0])){
            errors.push(`Debes seleccionar ${info.skill_profs.slice(',')[0]} habilidades en Competencia en Habilidades.`);
        }

        if(toolProfs[0].options > 1 && selectedTools.length !== parseInt(toolProfs[0].options)){
            errors.push(`Debes seleccionar ${toolProfs[0].options} herramientas en Entrenamiento en Herramientas.`);
        }

        if(selectedStartEquip !== 1 && selectedStartEquip !== 2){
            errors.push(`Debes seleccionar un equipamiento inicial.`);
        }
        setError(errors);

        return (errors.length > 0);
    }

    function Accept(){
        if(!verify()){
            changeCharacter();
            acceptClassSelection();
        }
    }

    return(
        <>
        <div className="overlay">
            <div className="step1-panel" ref={cardRef}>
                <CloseCardButton closeCard={() => setOverlay(false)} />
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
                    
                    <InformationBox text={primaryAbilities[0].description}>
                        <SmallFeatureDisplay icon={icon_dict[primaryAbilities[0].type]} name={primaryAbilities[0].type} />
                    </InformationBox>
                    {primaryAbilities[1] != null && (
                        <InformationBox text={primaryAbilities[1].description}>
                            <SmallFeatureDisplay icon={primaryAbilities[1] != null && (icon_dict[primaryAbilities[1].type])} name={primaryAbilities[1] != null && (primaryAbilities[1].type)} />
                        </InformationBox>
                        )} 
                </div>
                <span className="step1-panel-primaryAbilities-title">Dados de Golpe</span>
                <br></br><br></br>
                <div className="step1-panel-primaryAbilities">
                    <SmallFeatureDisplay icon={dice_icon_dict[info.hit_point_die]} name={info.hit_point_die} />    
                </div>
                <span className="step1-panel-primaryAbilities-title">Competencia en Tiradas de Salvación</span>
                <br></br><br></br>
                <div className="step1-panel-primaryAbilities">
                    <InformationBox text={savingDice[0].description}>
                        <SmallFeatureDisplay icon={icon_dict[savingDice[0].type]} name={savingDice[0].type} />
                    </InformationBox>
                    <InformationBox text={savingDice[1].description}>
                        <SmallFeatureDisplay icon={icon_dict[savingDice[1].type]} name={savingDice[1].type} />
                    </InformationBox>
                </div>
                <span className="step1-panel-primaryAbilities-title">Competencia en Habilidades</span>
                <br></br>
                <span className="step1-panel-primaryAbilities-subtitle">Elige {info.skill_profs.slice(',')[0]}:</span>
                <br></br>
                <div className="step1-panel-skilllist">
                    <ul>
                        {skillProfs.map((skill) => (
                            isNaN(skill) &&
                                <li key={parseInt(skill.id)}>
                                    <label className="custom-checkbox">
                                        <input type="checkbox" checked={checkAbilityCheckbox(skill.id)} onChange={() => handleChangeAbilityCheckbox(skill.id)} />
                                        <span className="checkmark"></span>
                                        <InformationBox text={skill.description}>
                                            <span className="step1-panel-list">{skill.name}</span>
                                        </InformationBox>
                                    </label>
                                    
                                </li>
                        ))}
                    </ul>
                </div>
                <span className="step1-panel-primaryAbilities-title">Competencia en Armas</span>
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
                        <>
                        <br></br>
                        <span className="step1-panel-primaryAbilities-subtitle">Elige {toolProfs[0].options}</span>
                        <div className="step1-panel-skilllist">
                            <ul>
                                {toolProfs[0].tools.map((tool) => (
                                    <li key={tool.name}>
                                        <label className="custom-checkbox">
                                            <input type="checkbox" checked={selectedTools.includes(tool)} onChange={() => handleChangeToolCheckbox(tool)}/>
                                            <span className="checkmark"></span>
                                            <InformationBox text={tool.utilize}>
                                                <span className="step1-panel-list">{tool.name}</span>
                                            </InformationBox>
                                        </label>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        </>
                    )}
                    
                    {toolProfs[0].tool && (
                        <div className="step1-panel-primaryAbilities">
                            <InformationBox text={toolProfs[0].tool.utilize}>
                                <span className="step1-panel-primaryAbilities-subtitle">{toolProfs[0].tool.name}</span>
                            </InformationBox>
                        </div>
                    )}
                    {toolProfs[0].tool === null && (
                        <div className="step1-panel-primaryAbilities">
                            <span className="step1-panel-primaryAbilities-subtitle">Ninguna</span>
                        </div>
                    )}
                <span className="step1-panel-primaryAbilities-title">Equipamiento inicial</span>
                <br></br>
                <span className="step1-panel-primaryAbilities-subtitle">Elige 1</span>
                <br></br><br></br><br></br>
                <div className="step1-panel-columns">
                    <div className="step1-panel-option">
                        <button type="button" className={selectedStartEquip === 1 ? "step1-panel-buttons-selected" : "step1-panel-buttons"} onClick={() => changeSelectedEquip(1)}>Opción 1</button>
                        <ul>
                            {startEquip[0].map((equip) => (
                                <li key={equip.name}>
                                    <BigInformationBox item={equip.item} data={equip}>
                                        <span className="step1-panel-list">{`${equip.amount} ${equip.name}`}</span>
                                    </BigInformationBox>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="step1-panel-option">
                        <button type="button" className={selectedStartEquip === 2 ? "step1-panel-buttons-selected" : "step1-panel-buttons"} onClick={() => changeSelectedEquip(2)}>Opción 2</button>
                        <ul>
                        {startEquip[1].map((equip) => (
                                <li key={equip.name}>
                                    <BigInformationBox item={equip.item} data={equip}>
                                        <span className="step1-panel-list">{`${equip.amount} ${equip.name}`}</span>
                                    </BigInformationBox>
                                </li>
                            ))}
                        
                        </ul>
                    </div>
                </div>
                {selectedTools.length > 0 &&
                <>
                <br></br><br></br><br></br>
                <span className="step1-panel-primaryAbilities-title">Herramientas</span>
                <br></br>
                <span className="step1-panel-primaryAbilities-subtitle">Elige 1</span>
                <div className="step1-panel-skilllist">
                    <ul>
                        {selectedTools.map((tool, index) => (
                        <li key={'tool-' + index}>
                            <label className="custom-checkbox">
                                <input type="checkbox" checked={tool.id === selectedEquipTool.id} onChange={() => setSelectedEquipTool(tool)}/>
                                <span className="checkmark"></span>
                                <InformationBox text={tool.utilize}>
                                    <span className="step1-panel-list">{tool.name}</span>
                                </InformationBox>
                            </label>
                            
                        </li>
                    ))}
                    </ul>
                </div>
                </>
                }
                <div className="step1-panel-skilllist">
                {errors.map((error, index) => (
                    <li key={'error-' + index}>
                        <span className="step1-panel-error">{error}</span>
                    </li>
                ))}
                </div>
                <div className="step1-panel-primaryAbilities">
                    <button type="button" className="step1-panel-accept" onClick={Accept}>Aceptar</button>
                    <button type="button" className="step1-panel-cancel" onClick={() => setOverlay(false)}>Volver</button>
                </div>
                <button onClick={log}>Log</button>
                <br></br><br></br>
            </div>
        </div>
        </>
    )
}

export default Step1Panel;