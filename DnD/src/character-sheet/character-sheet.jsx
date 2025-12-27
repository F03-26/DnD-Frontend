import Navbar from "../common/navbar/Navbar";
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import PlayerOptions from "./player-options";
import SheetMainPage from "./sheet-main-page";
import SheetPersonalityPage from "./sheet-personality-page";
import SheetLevelsPage from "./sheet-levels-page";
import SheetSpellsPage from "./sheet-spells-page";
import DiceRollCard from "./dice-roll-card";
import "./character-sheet.css";
import SheetWeaponsAdd from "./sheet-weapons-add";
import SheetGearsAdd from "./sheet-gears-add";

function CharacterSheet(){

    const { id } = useParams();
    const [character, setCharacter] = useState(null);
    const [class_, setClass] = useState({ClassesLevelSpells: [], ClassFeatureValues: []});
    const [abilities, setAbilities] = useState([]);
    const [addWeapons, setAddWeapons] = useState(false);
    const [addGears, setAddGears] = useState(false);
    const [rollDice, setRollDice] = useState(false);
    const [dieSelected, setDieSelected] = useState(null);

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

    if(!character || !character.strength) return <p>Loading...</p>;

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
        {addWeapons && <SheetWeaponsAdd character={character} weaponsOverlay={setAddWeapons} setAddWeapons={setAddWeapons} reloadCharacter={reloadCharacter}/>}
        {addGears && <SheetGearsAdd character={character} gearsOverlay={setAddGears} reloadCharacter={reloadCharacter}/>}
        {rollDice && <DiceRollCard die={dieSelected} closeCard={() => setRollDice(false)}/>}
        <div className="sheet-container">
            {page === "Principal" && 
                <SheetMainPage character={character} setCharacter={setCharacter} reloadCharacter={reloadCharacter} abilities={abilities} weaponsOverlay={setAddWeapons} gearsOverlay={setAddGears}/>
            }
            {page === "Personalidad" && 
                <SheetPersonalityPage character={character} setCharacter={setCharacter}/>
            }
            {page === "Niveles" && 
                <SheetLevelsPage character={character} setCharacter={setCharacter} class_={class_}/>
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