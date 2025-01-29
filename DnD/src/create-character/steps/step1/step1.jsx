import SquareButton from "../../../common/components/square-button";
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
import { useEffect, useState } from "react";
import axios from "axios";
import Step1Panel from "./step1-panel";

function Step1({character, setCharacter, setStep}){

    const [class_, setClass] = useState(character.class);
    const [overlay, setOverlay] = useState(false);

    const [classesInfo, setClassesInfo] = useState([]);

    useEffect(() => {
        const fetchClasses = async() => {
            try {
                const response = await axios.get(`http://localhost:3000/classes/`);
                setClassesInfo(response.data);
            }
            catch(error){
                console.log(`Error: ${error.message}`);
            }
        }
        fetchClasses();
    }, [])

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

    const class_dict = {
        "Guerrero": 0,
        "Pícaro": 1,
        "Mago": 2,
        "Clérigo": 3,
        "Bárbaro": 4,
        "Explorador": 5,
        "Hechicero": 6,
        "Monje": 7,
        "Paladín": 8,
        "Druida": 9,
        "Brujo": 10,
        "Bardo": 11
    }

    function changeClass(c){
        setClass(c);
        setOverlay(true);    
    }

    function changeCharClass(){
        let char = {...character, class: classesInfo[class_dict[class_]]};
        setCharacter(char);
    }

    return(
        <>
        {overlay && <Step1Panel setOverlay={setOverlay} title={class_} icon={icon_dict[class_]} 
                                info={classesInfo[class_dict[class_]]} setStep={setStep} 
                                setCharacter={changeCharClass}/>}
        
        <span className="mainpage-title">Crear Personaje</span>
        <br></br>
        <span className="mainpage-subtitle">Paso 1: Escoge una clase</span>
        <br></br><br></br>

        <div className="step1-grid">
            <SquareButton title={"Guerrero"} img={FighterIcon} selected={class_ === "Guerrero"} action={changeClass} />
            <SquareButton title={"Pícaro"} img={RogueIcon} selected={class_ === "Pícaro"} action={changeClass} />
            <SquareButton title={"Mago"} img={WizardIcon} selected={class_ === "Mago"} action={changeClass} />
            <SquareButton title={"Clérigo"} img={ClericIcon} selected={class_ === "Clérigo"} action={changeClass} />

            <SquareButton title={"Bárbaro"} img={BarbarianIcon} selected={class_ === "Bárbaro"} action={changeClass} />
            <SquareButton title={"Explorador"} img={RangerIcon} selected={class_ === "Explorador"} action={changeClass} />
            <SquareButton title={"Hechicero"} img={SorcererIcon} selected={class_ === "Hechicero"} action={changeClass} />
            <SquareButton title={"Monje"} img={MonkIcon} selected={class_ === "Monje"} action={changeClass} />

            <SquareButton title={"Paladín"} img={PaladinIcon} selected={class_ === "Paladín"} action={changeClass} />
            <SquareButton title={"Druida"} img={DruidIcon} selected={class_ === "Druida"} action={changeClass} />
            <SquareButton title={"Brujo"} img={WarlockIcon} selected={class_ === "Brujo"} action={changeClass} />
            <SquareButton title={"Bardo"} img={BardIcon} selected={class_ === "Bardo"} action={changeClass} /> 
        </div>
        </>
    )
}

export default Step1;