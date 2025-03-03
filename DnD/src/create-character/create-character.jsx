import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../common/navbar/Navbar";
import Step1 from "./steps/step1/step1";
import Step2 from "./steps/step2/step2";
import "./create-character.css";
import Step3 from "./steps/step3/step3";
import Step4 from "./steps/step4/step4";
import Step5 from "./steps/step5/step5";
import Step6 from "./steps/step6/step6";
import Step7 from "./steps/step7/step7";
import Step8 from "./steps/step8/step8";

import BackIcon from "../assets/common-icons/back-icon.png"
import CharacterCard from "./character-card/character-card";

function CreateCharacter(){

    const navigate = useNavigate();

    const [character, setCharacter] = useState({
        name: "",
        gender: "",
        class: {},
        level: 1,
        xp_points: 0,
        background: {},
        race: {},
        size: '',
        alignment: {},
        strength: {type: "Fuerza", score: 0, modifier: 0},
        dexterity: {type: "Destreza", score: 0, modifier: 0},
        constitution: {type: "Constitución", score: 0, modifier: 0},
        inteligence: {type: "Inteligencia", score: 0, modifier: 0},
        wisdom: {type: "Sabiduría", score: 0, modifier: 0},
        charisma: {type: "Carisma", score: 0, modifier: 0},
        proficiency_bonus: 2,
        inspiration: 0,
        passive_perception: 0,
        armor: [],
        armor_class: 0,
        initiative: 0,
        speed: 0,
        max_hit_points: 0,
        hit_points: 0,
        temp_hit_points: 0,
        hit_die: "",
        success_saves: 0,
        failed_saves: 0,
        weapons: [],
        tools: [],
        gear: [],
        backstory: "",
        personality: "",
        appearance: "",
        feats: [],
        profs: [],
        spells: [],
        proficiencies: [],
        traits: [],
        languages: [],
        copper_pieces: 0,
        silver_pieces: 0,
        electrum_pieces: 0,
        gold_pieces: 0,
        platinum_pieces: 0,
        notes: ""
    });

    const [step, setStep] = useState(1);

    function back(){
        if(step > 1){
            setStep(step - 1);
        }
        else{
            navigate('/home');
        }
    }

    return(
        <>
        <Navbar />
        <br></br><br></br><br></br>
        <button type="button" onClick={back} className="create-character-back">
            <img src={BackIcon} className="create-character-img"/>
        </button>
        <CharacterCard character={character}/>
        <div className="create-character-body">
            {step === 1 && <Step1 character={character} setCharacter={setCharacter} setStep={setStep}/>}
            {step === 2 && <Step2 character={character} setCharacter={setCharacter} setStep={setStep}/>}
            {step === 3 && <Step3 character={character} setCharacter={setCharacter} setStep={setStep}/>}
            {step === 4 && <Step4 character={character} setCharacter={setCharacter} setStep={setStep}/>}
            {step === 5 && <Step5 character={character} setCharacter={setCharacter} setStep={setStep}/>}
            {step === 6 && <Step6 character={character} setCharacter={setCharacter} setStep={setStep}/>}
            {step === 7 && <Step7 character={character} setCharacter={setCharacter} setStep={setStep}/>}
            {step === 8 && <Step8 character={character} setCharacter={setCharacter} setStep={setStep}/>}
            <br></br><br></br>
        </div>
        </>
    )
}

export default CreateCharacter;