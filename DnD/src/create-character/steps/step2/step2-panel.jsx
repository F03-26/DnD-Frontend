import { useEffect, useState } from "react";
import axios from "axios";
import InformationBox from "../../../common/components/information-box";
import SmallFeatureDisplay from "../../../common/components/small-feature-display";

import strengthIcon from "../../../assets/abilities-icons/strength-icon.png";
import dexterityIcon from "../../../assets/abilities-icons/dexterity-icon.png";
import constitutionIcon from "../../../assets/abilities-icons/constitution-icon.png";
import inteligenceIcon from "../../../assets/abilities-icons/inteligence-icon.png";
import wisdomIcon from "../../../assets/abilities-icons/wisdom-icon.png";
import charismaIcon from "../../../assets/abilities-icons/charisma-icon.png";
import BigInformationBox from "../../../common/components/big-information-box";

function Step2Panel({info, setOverlay, abilities, setStep, character, setCharacter}){

    const [validAbilities, setValidAbilities] = useState([]);
    const [feat, setFeat] = useState({});
    const [abs, setAbs] = useState([{}, {}]);
    const [selectedTools, setSelectedTools] = useState([]);

    const [toolProfs, setToolProfs] = useState([]);

    const [errors, setErrors] = useState([]);

    const apiUrl = import.meta.env.VITE_API_URL;

    const icon_dict = {
        "Fuerza": strengthIcon,
        "Destreza": dexterityIcon,
        "Constitución": constitutionIcon,
        "Inteligencia": inteligenceIcon,
        "Sabiduría": wisdomIcon,
        "Carisma": charismaIcon
    }

    useEffect(() => {
        function selectAbilities(){
            let abilityArray = [];
            for(let i = 0; i < abilities.length; i++){
                if(abilities[i].id === info.ability_score_1 || abilities[i].id === info.ability_score_2 || abilities[i].id === info.ability_score_3){
                    abilityArray.push(abilities[i]);
                };
            };
            setValidAbilities(abilityArray);
        }

        selectAbilities();
    }, [abilities]);

    useEffect(() => {

        const fetchFeat = async(ctx) => {
            try{
                const response = await axios.get(`${apiUrl}/feats/${info.feat_id}`);
                setFeat(response.data);
            }
            catch(error){
                console.log(`Error: ${error.message}`);
            }
        }

        const fetchAbilities = async(ctx) => {
            try {
                const response1 = await axios.get(`${apiUrl}/abilities/${info.skill_prof_1}`);
                const response2 = await axios.get(`${apiUrl}/abilities/${info.skill_prof_2}`);
                setAbs([response1.data, response2.data]);
            }
            catch(error){
                console.log(`Error: ${error.message}`);
            }
        }

        const fetchToolProfs = async(ctx) => {
            try {
                let tools = info.tool_profs.split(',');
                if(tools.length > 1){
                    const response = await axios.get(`${apiUrl}/tools/profesion/${tools[1]}`);
                    setToolProfs(response.data);
                }
                else{
                    const response = await axios.get(`${apiUrl}/tools/name/${tools[0]}`);
                    setToolProfs([response.data]);
                }                
            }
            catch(error){
                console.log(`Error: ${error.message}`);
            }
        }

        fetchFeat();
        fetchAbilities();
        fetchToolProfs();
    }, [info]);

    function changeStep(){
        setStep(3)
    }

    function handleChangeToolCheckbox(item){
        setSelectedTools((prevSelected) => {
            if(prevSelected.includes(item)){
                return prevSelected.filter((i) => i != item);
            }
            else if(prevSelected.length < parseInt(info.tool_profs.split(',')[0])){
                return [...prevSelected, item];
            }
            else{
                return prevSelected;
            }
        })
    }

    function verify(){
        let error = [];
        if(info.tool_profs.split(',').length > 1 && selectedTools.length !== parseInt(info.tool_profs.split(',')[0])){
            error.push(`Debes seleccionar ${info.tool_profs.split(',')[0]} herramientas en Competencia en Herramientas`);
        }
        setErrors(error);
        return error.length > 0;
    }

    function addType(list, item){
        let array = [];
        for(let i = 0; i < list.length; i++){
            array.push({data: list[i], type: item});
        }
        return array;
    }

    function changeCharacter(){
            let char = {...character, background: info};
            char.feats = [feat];

            // Skill profs
            char.profs = char.profs.concat(addType(abs, 'skill'));
            
            if(info.tool_profs.split(',').length > 1){
                char.profs = char.profs.concat(addType(selectedTools, 'tool'));
            }
            setCharacter(char);
    }

    function Accept(){
        if(!verify()){
            changeCharacter();
            setOverlay(false);
            changeStep();
        }
    }

    return(
        <>
        <div className="overlay">
            <div className="step2-panel">
                <br></br>
                <span className="step1-panel-title">{info.name}</span>
                <div className="step1-panel-desc">
                    {info.description}
                </div>
                <span className="step1-panel-primaryAbilities-title">Características Principales</span>
                <br></br><br></br>
                
                <div className="step1-panel-primaryAbilities">
                    {validAbilities.map((ability) => (
                        <InformationBox text={ability.description} key={ability.id}>
                            <SmallFeatureDisplay icon={icon_dict[ability.type]} name={ability.type} />
                        </InformationBox>
                    ))}
                </div>
                <span className="step1-panel-primaryAbilities-title">Dote</span>
                <br></br><br></br>
                <div className="step1-panel-primaryAbilities">
                    <BigInformationBox item={feat.item} data={feat}>
                        <SmallFeatureDisplay name={feat.name} />
                    </BigInformationBox>
                </div>
                <span className="step1-panel-primaryAbilities-title">Competencia en Habilidades</span>
                <br></br><br></br>
                <div className="step1-panel-primaryAbilities">
                    <InformationBox text={abs[0].description}>
                        <SmallFeatureDisplay name={abs[0].name} />
                    </InformationBox>
                    <InformationBox text={abs[1].description}>
                        <SmallFeatureDisplay name={abs[1].name} />
                    </InformationBox>
                </div>
                <span className="step1-panel-primaryAbilities-title">Competencia en Herramientas</span>
                <br></br><br></br>                
                    {info.tool_profs.split(',').length > 1 && (
                        <div className="step1-panel-skilllist">
                        <ul>
                            {toolProfs.map((tool) => (
                                <li key={tool.id}>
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
                    )}
                
                    {info.tool_profs.split(',').length === 1 && 
                        <div className="step1-panel-primaryAbilities">
                        {toolProfs.map((tool) => (
                            <InformationBox text={tool.utilize} key={tool.id}>
                                <SmallFeatureDisplay name={tool.name} key={tool.id}/>
                            </InformationBox>
                        
                    ))}
                </div>}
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
                    
                <br></br><br></br>
            </div>
        </div>
        </>
    )
}

export default Step2Panel;