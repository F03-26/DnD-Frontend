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

import AasimarIcon from "../assets/races-icons/aasimar-icon.png";
import DragonbornIcon from "../assets/races-icons/dragonborn-icon.png";
import DwarfIcon from "../assets/races-icons/dwarf-icon.png";
import ElfIcon from "../assets/races-icons/elf-icon.png";
import GnomeIcon from "../assets/races-icons/gnome-icon.png";
import GoliatIcon from "../assets/races-icons/goliat-icon.png";
import HalfelfIcon from "../assets/races-icons/halfelf-icon.png";
import HalflingIcon from "../assets/races-icons/halfling-icon.png";
import HumanIcon from "../assets/races-icons/human-icon.png";
import OrcIcon from "../assets/races-icons/orc-icon.png";
import TieflingIcon from "../assets/races-icons/tiefling-icon.png";


import { useNavigate } from "react-router-dom";
import axios from "axios";

function CharactersBox({ character }){

    const navigate = useNavigate();
    const apiUrl = import.meta.env.VITE_API_URL;

    function onClick() {
        navigate(`/character-sheet/${character.id}`);
    }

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

    async function deleteCharacter(){
        try{
            const response = await axios.delete(`${apiUrl}/character/${character.id}`);
            console.log(response.status);
        }
        catch(error){
            console.log(error);
        }
    }

    return(
        <>
        <div className="characters-box-button">
            <div className="characters-box-content">
                
                <div className="characters-box-button-content-text">
                    <span className="characters-box-button-title">
                        {character.name}
                    </span>
                    <span className="characters-box-button-subtitle">Nivel {character.level}</span>
                    <span className="characters-box-button-subtitle">{character.Race.name}</span>
                    <div className="characters-box-button-subtitle">{character.Class.name}
                        <img src={icon_dict[character.Class.name]} className="characters-box-button-image"/>
                    </div>
                </div>
                <img src={imgDict[character.Race.name]} className="characters-box-image"></img>
            </div>
            
            <br></br>
            <div className="characters-box-buttons-container">
                <button className="characters-box-button-view" onClick={onClick}>Ver</button>
                <button className="characters-box-button-edit">Editar</button>
                <button className="characters-box-button-delete" onClick={deleteCharacter}>Eliminar</button>
            </div>
        </div>
        </>
    )
}

export default CharactersBox;