import { useState } from "react";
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

import SquareButton from "../../../common/components/square-button";
import Step3Panel from "./step3-panel";

function Step3({character, setCharacter, setStep}){

    const [overlay, setOverlay] = useState(false);
    const [raceIndex, setRaceIndex] = useState(null);

    function changeRace(index){
        setRaceIndex(index);
        setOverlay(true);
    }

    function Log(){
        console.log(character);
    }

    return(
        <>
        {overlay && <Step3Panel setOverlay={setOverlay} index={raceIndex} character={character} setCharacter={setCharacter} setStep={setStep}/>}
        <span className="mainpage-title">Crear Personaje</span>
        <br></br>
        <span className="mainpage-subtitle">Paso 3: Escoge una Raza</span>
        <br></br><br></br>

        <div className="step1-grid">
            <SquareButton title={'Aasimar'} img={AasimarIcon} action={() => changeRace(1)}/>
            <SquareButton title={'Dracónido'} img={DragonbornIcon} action={() => changeRace(2)}/>
            <SquareButton title={'Enano'} img={DwarfIcon} action={() => changeRace(3)}/>
            <SquareButton title={'Elfo'} img={ElfIcon} action={() => changeRace(4)}/>

            <SquareButton title={'Gnomo'} img={GnomeIcon} action={() => changeRace(5)}/>
            <SquareButton title={'Goliat'} img={GoliatIcon} action={() => changeRace(6)}/>
            <SquareButton title={'Halfling'} img={HalflingIcon} action={() => changeRace(7)}/>
            <SquareButton title={'Humano'} img={HumanIcon} action={() => changeRace(8)}/>

            <SquareButton title={'Orco'} img={OrcIcon} action={() => changeRace(9)}/>
            <SquareButton title={'Tiefling'} img={TieflingIcon} action={() => changeRace(10)}/>
            <SquareButton title={'Semielfo'} img={HalfelfIcon} action={() => changeRace(11)}/>
            <SquareButton title={'Semiorco'} img={OrcIcon} action={() => changeRace(12)}/>
        </div>
        </>
    )
}

export default Step3;