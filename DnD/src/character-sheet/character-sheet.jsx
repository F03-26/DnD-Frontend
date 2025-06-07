import Navbar from "../common/navbar/Navbar";
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import GridBox from "./components/grid-box";
import NameCard from "./components/row-1/name-card";
import "./character-sheet.css"
import HealthCard from "./components/row-1/health-card";
import HitDiceCard from "./components/row-1/hit-dice-card";
import SavingThrows from "./components/row-1/saving-throws";
import ArmorClassCard from "./components/row-2/armor-class-card";
import SpeedCard from "./components/row-2/speed-card";
import ProficiencyBonusCard from "./components/row-2/proficiency-bonus-card";
import PassivePerceptionCard from "./components/row-2/passive-perception-card";
import InitiativeCard from "./components/row-2/initiative-card";
import AbilityBoxCard from "./components/row-3/ability-box-card";
import SavingThrowsCard from "./components/block-1/saving-throws-card";

function CharacterSheet(){

    const { id } = useParams();
    const [character, setCharacter] = useState(null);
    const [abilities, setAbilities] = useState([]);

    useEffect(() => {

        const config = {
            'method': 'GET',
            'url': `http://localhost:3000/character/${id}`,
        }

        axios(config).then(response => {
            setCharacter(response.data);
            console.log(response.data);
        }).catch(error => {
            console.error(error);
        })

    }, [id])

    useEffect(() => {

        setAbilities([
            character?.strength,
            character?.dexterity, 
            character?.constitution, 
            character?.inteligence, 
            character?.wisdom, 
            character?.charisma
        ]);

    }, [character]);

    if(!character) return <p>Loading...</p>;

    function Log(){
        console.log(character);
        console.log(abilities);
    }

    return(
        <>
        <Navbar />
        <div className="sheet-container">
            <div className="sheet-grid">
                <GridBox span={7}><NameCard name={character.name} class_={character.Class.name} race={character.Race.name} level={character.level} xp={character.xp_points}/></GridBox>
                <GridBox span={7}><HealthCard hp={character.hit_points} max_hp={character.max_hit_points} character={character} setCharacter={setCharacter}/></GridBox>
                <GridBox span={6}><HitDiceCard usedDice={character.hit_dice_used} maxDice={character.level} character={character} setCharacter={setCharacter}/></GridBox>
                <GridBox span={4}><SavingThrows character={character} setCharacter={setCharacter}/></GridBox>
            </div>
            <br></br>
            <div className="sheet-grid">
                <GridBox span={6}><ArmorClassCard character={character} setCharacter={setCharacter}/></GridBox>
                <GridBox span={3}><SpeedCard character={character}/></GridBox>
                <GridBox span={6}><ProficiencyBonusCard character={character}/></GridBox>
                <GridBox span={6}><PassivePerceptionCard character={character}/></GridBox>
                <GridBox span={3}><InitiativeCard character={character}/></GridBox>
            </div>
            <br></br>
            <div className="sheet-grid">
                {abilities.map((ability, index) => (
                    <GridBox span={4} key={index}>
                        <AbilityBoxCard ability={ability} />
                    </GridBox>
                ))}
            </div>
            <br></br>
            <div className="sheet-grid">
                <GridBox span={8}><SavingThrowsCard character={character} abilities={abilities}/></GridBox>
            </div>
        </div>
        <button onClick={Log}>Log</button>
        </>
    )
}

export default CharacterSheet;