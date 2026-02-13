import Navbar from "../common/navbar/Navbar";
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import PlayerOptions from "./main-page/player-options";
import SheetMainPage from "./main-page/sheet-main-page";
import SheetPersonalityPage from "./personality-page/sheet-personality-page";
import SheetLevelsPage from "./levels-page/sheet-levels-page";
import SheetSpellsPage from "./spells-page/sheet-spells-page";
import DiceRollCard from "./main-page/dice-roll-card";
import "./character-sheet.css";
import SheetWeaponsAdd from "./main-page/sheet-weapons-add";
import SheetGearsAdd from "./main-page/sheet-gears-add";
import SheetArmorAdd from "./main-page/sheet-armor-add";
import Loading from "../common/loading";
import SavePopUp from "./components/save-pop-up";

function CharacterSheet(){

    const { id } = useParams();
    const [character, setCharacter] = useState(null);
    const [class_, setClass] = useState({ClassesLevelSpells: [], ClassFeatureValues: []});
    const [abilities, setAbilities] = useState([]);
    const [addWeapons, setAddWeapons] = useState(false);
    const [addGears, setAddGears] = useState(false);
    const [changeArmor, setChangeArmor] = useState(false);
    const [rollDice, setRollDice] = useState(false);
    const [dieSelected, setDieSelected] = useState(null);
    const [savePopUp, setSavePopUp] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const [page, setPage] = useState("Principal");

    const pagesList = ["Principal", "Personalidad", "Niveles", "Conjuros"];

    const navigate = useNavigate();

    const apiUrl = import.meta.env.VITE_API_URL;

    useEffect(() => {

        const config = {
            'method': 'GET',
            'url': `${apiUrl}/character/${id}`,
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

        async function fetchClass(){
            try{
                if(character){
                    const response = await axios.get(`${apiUrl}/classes/${character.Class.id}`);
                    setClass(response.data)
                };
            }
            catch(error){
                console.log(error);
            }
        }

        fetchClass();

    }, [character]);

    if(!character || !character.strength) return <Loading />;

    async function reloadCharacter(){
        try{
            const response = await axios.get(`${apiUrl}/character/${character.id}`);
            setCharacter(response.data);
            console.log('Reloaded character:', response.data);
        }
        catch(error){
            console.log(error.message);
        }
    }

    function changePage(pageName){
        setPage(pageName);
        window.scrollTo(0, 0);
    }

    function Log(){
        console.log(character);
        console.log(abilities);
    }

    function back(){
        navigate(-1);
    }

    return(
        <>
        <Navbar />
        {savePopUp && <SavePopUp onClose={() => setSavePopUp(false)} isLoading={isLoading}/>}
        {addWeapons && <SheetWeaponsAdd character={character} weaponsOverlay={setAddWeapons} setAddWeapons={setAddWeapons}
            reloadCharacter={reloadCharacter} setIsLoading={setIsLoading} savesOverlay={setSavePopUp}/>}
        {addGears && <SheetGearsAdd character={character} gearsOverlay={setAddGears} reloadCharacter={reloadCharacter}
            savesOverlay={setSavePopUp} isLoading={isLoading} setIsLoading={setIsLoading}/>}
        {changeArmor && <SheetArmorAdd character={character} armorOverlay={setChangeArmor} reloadCharacter={reloadCharacter}
            isLoading={isLoading} setIsLoading={setIsLoading} savesOverlay={setSavePopUp}/>}
        {rollDice && <DiceRollCard die={dieSelected} closeCard={() => setRollDice(false)}/>}
        <div className="sheet-container">
            {page === "Principal" && 
                <SheetMainPage character={character} setCharacter={setCharacter} reloadCharacter={reloadCharacter}
                 abilities={abilities} weaponsOverlay={setAddWeapons} gearsOverlay={setAddGears} armorOverlay={setChangeArmor}
                 savesOverlay={setSavePopUp} isLoading={isLoading} setIsLoading={setIsLoading}/>
            }
            {page === "Personalidad" && 
                <SheetPersonalityPage character={character} setCharacter={setCharacter}/>
            }
            {page === "Niveles" && 
                <SheetLevelsPage character={character} class_={class_} reloadCharacter={reloadCharacter} savesOverlay={setSavePopUp} setIsLoading={setIsLoading}/>
            }
            {page === "Conjuros" &&
                <SheetSpellsPage character={character} reloadCharacter={reloadCharacter} class_={class_}/>
            }

        </div>
        <PlayerOptions setDieSelected={setDieSelected} setGeneralRollDice={setRollDice} page={page} changePage={changePage}/>
        <br /><br />
        </>
    )
}

export default CharacterSheet;