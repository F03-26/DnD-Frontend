import { useEffect, useState } from "react";
import "./step3.css";
import axios from "axios";

import AasimarIcon from "../../../assets/races-icons/aasimar-icon.png";
import DragonbornIcon from "../../../assets/races-icons/dragonborn-icon.png";
import DwarfIcon from "../../../assets/races-icons/dwarf-icon.png";
import ElfIcon from "../../../assets/races-icons/elf-icon.png";
import GnomeIcon from "../../../assets/races-icons/gnome-icon.png";
import GoliatIcon from "../../../assets/races-icons/goliat-icon.png";
import HalfelfIcon from "../../../assets/races-icons/halfelf-icon.png";
import HalflingIcon from "../../../assets/races-icons/halfling-icon.png";
import HumanIcon from "../../../assets/races-icons/human-icon.png";
import OrcIcon from "../../../assets/races-icons/orc-icon.png";
import TieflingIcon from "../../../assets/races-icons/tiefling-icon.png";
import SmallFeatureDisplay from "../../../common/components/small-feature-display";
import InformationBox from "../../../common/components/information-box";
import BigInformationBox from "../../../common/components/big-information-box";

function Step3Panel({index, setOverlay, character, setCharacter, setStep}){

    const [race, setRace] = useState({Traits: []});
    const [sizes, setSizes] = useState([]);
    const [selectedSize, setSelectedSize] = useState(null);

    const [errors, setErrors] = useState([]);

    const apiUrl = import.meta.env.VITE_API_URL;

    useEffect(() => {

        const fetchRace = async() => {
            try {
                const response = await axios.get(`${apiUrl}/races/${index}`);
                setRace(response.data);
                let size = response.data.size.split(',');
                setSizes(size);
            }
            catch(error){
                console.log(`Error: ${error.message}`);
            }
        }

        fetchRace();
    }, []);



    function Log(){
        console.log(race);
    }

    function changeCharacter(){
        let c = {...character, race: race};

        c.traits = c.traits.concat(race.Traits);
        c.speed = race.speed;

        if(sizes.length > 1){
            c.size = selectedSize;
        }
        else{
            c.size = sizes[0];
        }
        setCharacter(c);
    }

    function verify(){
        let error = [];
        if(sizes.length > 1 && selectedSize === null){
            error.push('Debes seleccionar un tamaño.');
        }
        setErrors(error);
        return (error.length > 0);
    }

    function Accept(){
        if(!verify()){
            changeCharacter();
            setOverlay(false);
            setStep(4);
        }
        
    }

    const imgDict = {
        "Aasimar": AasimarIcon,
        "Dracónido": DragonbornIcon,
        "Enano": DwarfIcon,
        "Elfo": ElfIcon,
        "Gnomo": GnomeIcon,
        "Goliat": GoliatIcon,
        "Halfling": HalflingIcon,
        "Humano": HumanIcon,
        "Semielfo": HalfelfIcon,
        "Orco": OrcIcon,
        "Tiefling": TieflingIcon,
        "Semiorco": OrcIcon
    }

    return(
        <>
        <div className="overlay">
            <div className="step3-panel">
            <br></br>
            <span className="step1-panel-title">{race.name}</span>
            <div className="step3-panel-desc">
                <img src={imgDict[race.name]} className="step3-panel-icon"/>
                <p>{race.description}</p>
            </div>
            <span className="step1-panel-primaryAbilities-title">Tipo</span>
            <div className="step1-panel-primaryAbilities">
                <SmallFeatureDisplay name={race.type} />
            </div>
            <span className="step1-panel-primaryAbilities-title">Tamaño</span>
            <div className="step1-panel-primaryAbilities">
                {sizes.length > 1 && 
                <div className="step1-panel-skilllist">
                    <ul>
                       {sizes.map((size) => (
                            <li key={size}>
                                <label className="custom-checkbox">
                                    <input type="checkbox" onChange={() => setSelectedSize(size)} checked={selectedSize === size}/>
                                    <span className="checkmark"></span>
                                    <span className="step1-panel-list">{size}</span>
                                </label>
                                
                            </li>
                    ))} 
                    </ul>
                </div>
                }
                {sizes.length === 1 && 
                    <SmallFeatureDisplay name={sizes[0]} />
                }
                
            </div>
            <span className="step1-panel-primaryAbilities-title">Velocidad</span>
            <div className="step1-panel-primaryAbilities">
                <SmallFeatureDisplay name={race.speed + ' pies'} />
            </div>
            <span className="step1-panel-primaryAbilities-title">Rasgos</span>
            <div className="step1-panel-primaryAbilities">
                <div className="step3-panel-grid">
                    {race.Traits.map((trait) => (
                        <BigInformationBox data={trait} key={trait.id} item={trait.item}>
                            <SmallFeatureDisplay name={trait.name.split('(')[0]}/>
                        </BigInformationBox>
                ))}
                </div>
            </div>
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
            </div>
        </div>
        </>
    )
}

export default Step3Panel