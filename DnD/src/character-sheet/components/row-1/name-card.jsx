import "./name-card.css";
import { useState, useEffect } from "react";
import axios from "axios";
import api from "../../../services/api";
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
import XPBar from "./xp-bar";

function NameCard({character, name, class_, race, level, xp, reloadCharacter, savesOverlay, setIsLoading}) {

    const [levelsData, setLevelsData] = useState([]);

    const [currentXp, setCurrentXp] = useState(xp);
    const [currentMaxXp, setCurrentMaxXp] = useState(0);
    const [currentLevel, setCurrentLevel] = useState(level);

    const [xpToUpdate, setXpToUpdate] = useState(100);

    const apiUrl = import.meta.env.VITE_API_URL;

    useEffect(() => {

        async function fetchLevels(){
            try{
                const response = await api.get('/levels');
                setLevelsData(response.data);
                setCurrentMaxXp(response.data[level].xp_start);
            }
            catch(error){
                console.error("Error fetching level data:", error);
            }
        }

        fetchLevels();

    }, []);

    useEffect(() => {
        if(levelsData.length > 0){
            setCurrentMaxXp(levelsData[currentLevel].xp_start);
        }
    }, [currentLevel]);

    const iconDict = {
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

    function addXp(amount){
        const newXp = currentXp + amount;
        if(newXp >= levelsData[currentLevel].xp_start){
            console.log("Level Up!");
            let level = currentLevel;
            let xp = newXp;
            while(xp >= levelsData[level].xp_start){
                level += 1;
                xp -= levelsData[level - 1].xp_start;
            }
            setCurrentXp(xp);
            setCurrentLevel(level);
        }
        else{
            setCurrentXp(newXp);
        }
    }

    function subtractXp(amount){
        let newXp = currentXp - amount;
        let level = currentLevel;

        if(newXp < 0 && level > 1){
            console.log("Level Down!");
            while(newXp < 0 && level > 1){
                level -= 1;
                newXp += levelsData[level].xp_start;
            }
        }

        setCurrentXp(Math.max(0, newXp));
        setCurrentLevel(level);
    }

    async function updateCharacter(){
        try{
            await setIsLoading(true);
            await savesOverlay(true);
            const body = {
                level: currentLevel,
                xp_points: currentXp
            };
            const response = await api.patch(`/character/${character.id}`, body);
            reloadCharacter();
            console.log('Updated character:', response.data);
            savesOverlay(true);
        }
        catch(error){
            console.log(error.message);
        }
        finally{
            setIsLoading(false);
        }
    }

    function restoreXp(){
        setCurrentXp(xp);
        setCurrentLevel(level);
    }

    function disableButtons(){
        return currentXp === xp && currentLevel === level;
    }

    return(
        <>
        <div className="card-sheet">
            <div className="card-name">
                <span className="card-name-text">{name}</span>
            </div>
            <div className="card-race-class" >
                <span className="card-race-class">{race} {class_}</span>
                <img src={iconDict[class_]} className="card-class-img"/>
            </div>
            <div className="xp-container">
                <div className="xp-bar">
                <XPBar xp={currentXp} minXp={0} maxXp={currentMaxXp} current_level={currentLevel} next_level={currentLevel + 1}/>
                </div>
                <div className="xp-buttons">
                    <button className="xp-add-button" onClick={() => addXp(xpToUpdate)}>Añadir XP</button>
                    <input type="number" className="xp-input-field" value={xpToUpdate} onChange={(e) => setXpToUpdate(parseInt(e.target.value))} min={0} max={100000}></input>
                    <button className="xp-subtract-button" onClick={() => subtractXp(xpToUpdate)}>Restar XP</button>
                </div>
                <div className="xp-save-container">
                    <button type="button" className="xp-save-button" onClick={updateCharacter} disabled={disableButtons()}>Guardar</button>
                    <button type="button" className="xp-restore-button" onClick={restoreXp} disabled={disableButtons()}>Restaurar</button>
                </div>
            </div>
            <br></br>
        </div>
        </>
    )
}

export default NameCard