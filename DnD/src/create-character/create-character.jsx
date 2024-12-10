import { useState } from "react";
import Navbar from "../common/navbar/Navbar";
import Step1 from "./steps/step1/step1";
import "./create-character.css";

function CreateCharacter(){

    const [subtitle, setSubtitle] = useState("Paso 1: Escoge una clase");

    const [character, setCharacter] = useState({
        name: "",
        class: "",
        level: 1,
        xp_points: 0,
        background: "",
        race: "",
        alignment: "",
        strength: "",
        dexterity: "",
        constitution: "",
        inteligence: "",
        wisdom: "",
        proficiency_bonus: "",
        inspiration: 0,
        pasive_wisdom: 0,
        armor: "",
        armor_class: 0,
        initiative: 0,
        speed: 0,
        max_hit_points: 0,
        hit_points: 0,
        temp_hit_points: 0,
        hit_die: "",
        success_saves: 0,
        failed_saves: 0,
        shield: false,
        light_armor_train: false,
        medium_armor_train: false,
        heavy_armor_train: false,
        weapons: "",
        tools: "",
        backstory: "",
        personality: "",
        feats: "",
        spells: "",
        copper_pieces: 0,
        silver_pieces: 0,
        electrum_pieces: 0,
        gold_pieces: 0,
        platinum_pieces: 0,
        notes: ""
    });

    return(
        <>
        <Navbar />
        <div className="mainpage-body">
            <span className="mainpage-title">Crear Personaje</span>
            <br></br>
            <span className="mainpage-subtitle">{subtitle}</span>
            <br></br><br></br>
            <Step1 character={character} setCharacter={setCharacter}/>
        </div>
        </>
    )
}

export default CreateCharacter;