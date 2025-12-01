import Navbar from "../common/navbar/Navbar";
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import BackButton from "../common/components/back-button";
import PlayerOptions from "./player-options";
import DiceRollCard from "./dice-roll-card";
import SheetMainPage from "./sheet-main-page";
import SheetLevelsPage from "./sheet-levels-page";
import SheetSpellsPage from "./sheet-spells-page";
import "./character-sheet.css";
import SheetSpellsListPage from "./sheet-spells-list-page";

function CharacterSheet(){

    const { id } = useParams();
    const [character, setCharacter] = useState(null);
    const [class_, setClass] = useState({ClassesLevelSpells: [], ClassFeatureValues: []});
    const [abilities, setAbilities] = useState([]);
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
                const response = await axios.get(`${apiUrl}/classes/${character.Class.id}`);
                console.log(response.data);
                setClass(response.data);
            }
            catch(error){
                console.log(error);
            }
        }

        fetchClass();

    }, [character]);

    if(!character || !character.strength) return <p>Loading...</p>;

    function changePage(pageName){
        setPage(pageName);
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
        <BackButton back={back} />
        {rollDice && <DiceRollCard die={dieSelected} closeCard={() => setRollDice(false)}/>}
        <div className="sheet-pages-buttons">
            {pagesList.map((p, index) => (
                <button type="button"
                 className={page === p ? "sheet-pages-button-selected" : "sheet-pages-button"}
                 onClick={() => changePage(p)} key={index}>
                    {p}
                </button>
            ))}
        </div>
        <div className="sheet-container">
            {page === "Principal" && 
                <SheetMainPage character={character} setCharacter={setCharacter} abilities={abilities} />
            }
            {page === "Niveles" && 
                <SheetLevelsPage character={character} setCharacter={setCharacter} class_={class_}/>
            }
            {page === "Conjuros" && 
                <SheetSpellsListPage character={character} />
                //<SheetSpellsPage character={character} class_={class_}/>
            }
        </div>
        <PlayerOptions setDieSelected={setDieSelected} setGeneralRollDice={setRollDice}/>
        <br /><br />
        </>
    )
}

export default CharacterSheet;