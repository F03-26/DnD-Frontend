import { useState, useEffect } from "react";
import SpellsGrid from "../spells-page/spells-grid"
import axios from 'axios';
import SpellsList from "../spells-page/spells-list";
import ListView from "../assets/common-icons/list-view.png";
import GridView from "../assets/common-icons/grid-view.png";
import SpellSelectedBox from "../create-character/steps/step1/spell-selected-box";
import SpellsLevelsDropdown from "../spells-page/spell-levels-dropdown";

function SheetSpellsAdd({character, setCharacter, class_, acceptSpellSelection}) {

    const [spells, setSpells] = useState([]);
    const [levelSpells, setLevelSpells] = useState([{cantrips: 0, prepared_spells: 0}]);

    const [filteredSpells, setFilteredSpells] = useState([]);
    const [levelSearch, setLevelSearch] = useState(0);
    const [searchTerm, setSearchTerm] = useState('');

    const [selectedCantrips, setSelectedCantrips] = useState(character.Spells.filter((spell) => spell.level === 0));
    const [selectedSpells, setSelectedSpells] = useState(character.Spells.filter((spell) => spell.level !== 0));

    const [viewType, setViewType] = useState("list");
    const [isOpenLevel, setIsOpenLevel] = useState(false);

    const apiUrl = import.meta.env.VITE_API_URL;

    useEffect(() => {
        function fetchAllSpells(){
            const config = {
                method: 'GET',
                url: `${apiUrl}/spells/class/${class_.id}/`,
            }
            axios(config).then(response => {
                const filtered = filterByLevel(response.data, levelSearch);
                setSpells(response.data);
                setFilteredSpells(filtered);
            }).catch(error => {
                console.error(error);
            })
        }

        async function fetchLevelSpells(){
            try{
                const response = await axios.get(`${apiUrl}/classes/spells/levels/${class_.id}/`);
                setLevelSpells(response.data);
                console.log(response.data);
            }
            catch(error){
                console.log(error);
            }
        }

        fetchLevelSpells();
        fetchAllSpells();
    }, []);

    function filterByLevel(spellList, level){
        if(level === null) {
            return spellList;
        }
        const fspells = spellList.filter(spell => spell.level === level);
        return fspells;
    }

    function setFilteredSpellsByLevelAndName(level){
        let fspells = filterByLevel(spells, level);
        fspells = filterByName(fspells, searchTerm);
        setFilteredSpells(fspells);
        setLevelSearch(level);
    }

    function filterByName(spellList, name){
        const fspells = spellList.filter(spell => spell.name.toLowerCase().includes(name.toLowerCase()));
        return fspells;
    }

    function clickedSpell(spell){
        if(isSelected(spell)){
            removeSpell(spell);
        }
        else{
            addSpell(spell);
        }
    }

    function changeLevel(level){
        setLevelSearch(level);
        setIsOpenLevel(false);
    }

    async function reloadCharcter(){
        try{
            const response = await axios.get(`${apiUrl}/character/${character.id}`);
            setCharacter(response.data);
            console.log(`Reloaded character: ${response.data}`);
        }
        catch(error){
            console.log(error.message);
        }
    } 

    function addSpell(spell){
        if(spell.level === 0){
            if(!selectedCantrips.includes(spell) && selectedCantrips.length < levelSpells[0].cantrips){
                setSelectedCantrips([...selectedCantrips, spell]);
                console.log("Added cantrip:", spell);
            }
        }
        else if(spell.level > 0 && selectedSpells.length < levelSpells[0].prepared_spells){
            if(!selectedSpells.includes(spell)){
                setSelectedSpells([...selectedSpells, spell]);
                console.log("Added spell:", spell);
            }
        }
    }

    function removeSpell(spell){
        console.log("Removing spell with id:", spell);
        if(spell.level === 0){
            setSelectedCantrips(selectedCantrips.filter(s => s.id !== spell.id));
        }
        else{
            setSelectedSpells(selectedSpells.filter(s => s.id !== spell.id));
        }
    }

    function isSelected(spell){
        if(spell.level === 0){
            return selectedCantrips.includes(spell);
        }
        else{
            return selectedSpells.includes(spell);
        }
    }

    function submitName(e){
        e.preventDefault();
        setFilteredSpellsByLevelAndName(levelSearch);
    }

    async function submitSelectedSpells(allSelectedSpells){
        try{
            await axios.delete(`${apiUrl}/characterspell/character/${character.id}`);
            const responses = await Promise.all(
            allSelectedSpells.map(spell => {
                const config = {
                    method: 'POST',
                    url: `${apiUrl}/characterspell`,
                    data: {character_id: character.id, spell_id: spell.id}
                };
                return axios(config);
            }));
            console.log(responses);
        }
        catch(error){
            console.log(error.message);
        }
    }

    function resetSelectedSpells(){
        setSelectedCantrips(character.Spells.filter((spell) => spell.level === 0));
        setSelectedSpells(character.Spells.filter((spell) => spell.level !== 0));
    }

    async function accept(){
        const allSelectedSpells = [...selectedCantrips, ...selectedSpells];
        await submitSelectedSpells(allSelectedSpells);
        await reloadCharcter();
    }

    return(
        <>
        <div className="sheet-spells-add-page">
            <span className="step1-spells-panel-title">Edita tus Conjuros Preparados</span>
            <span className="step1-spells-panel-subtitle">Trucos Seleccionados:</span>
            <span className="step1-spells-panel-subtitle">{selectedCantrips.length} / {levelSpells[character.level - 1].cantrips}</span>
            <div className="step1-spells-panel-selected-cantrips-list">
                {selectedCantrips.map((spell, index) => (
                    <SpellSelectedBox key={index} spell={spell} removeSpell={removeSpell}/>
                ))}
            </div>
            <span className="step1-spells-panel-subtitle">Conjuros Seleccionados:</span>
            <span className="step1-spells-panel-subtitle">{selectedSpells.length} / {levelSpells[character.level - 1].prepared_spells}</span>
            <div className="step1-spells-panel-selected-cantrips-list">
                {selectedSpells.map((spell, index) => (
                    <SpellSelectedBox key={index} spell={spell} removeSpell={removeSpell}/>
                ))}
            </div>
            <br></br>
            <div className="sheet-spells-add-buttons">
                <button type="button" className="sheet-spells-add-accept-button" onClick={accept}>Aceptar Conjuros Seleccionados</button>
                <button type="button" className="sheet-spells-add-reset-button" onClick={resetSelectedSpells}>Reestablecer Conjuros Seleccionados</button>
            </div>
            <br></br>
            <div>
                <form className="spells-page-search-form" onSubmit={submitName}>
                    <input type="text" placeholder="Buscar conjuros..." className="spells-page-search-bar" value={searchTerm} onChange={e => setSearchTerm(e.target.value)}/>
                    <div style={{ position: 'relative', display: 'inline-block' }}>
                        <button type="button" className="spells-page-search-button" onClick={() => setIsOpenLevel(!isOpenLevel)}>{"Nivel: "}{levelSearch === null ? "Todos" : levelSearch}</button>
                        {isOpenLevel && (
                            <div>
                                <SpellsLevelsDropdown changeLevel={changeLevel} maxLevel={character.level}/>
                            </div>
                        )}
                    </div>
                    <button type="submit" className="spells-page-search-button">Buscar</button>
                </form>
            </div>
            <br></br>
            <span className="step1-spells-panel-subtitle">Cantidad de conjuros: {filteredSpells.length}</span>
            <div className="spells-page-view-buttons-container">
                <button onClick={() => setViewType("list")} className="spells-page-view-buttons"><img src={ListView}/></button>
                <button onClick={() => setViewType("grid")} className="spells-page-view-buttons"><img src={GridView}/></button>
            </div>
            {viewType === "grid" ?
                <SpellsGrid spells={filteredSpells} selectable={true} addSpell={clickedSpell} isSelected={isSelected} /> :
                <SpellsList spells={filteredSpells} selectable={true} addSpell={clickedSpell} isSelected={isSelected} />
            }
        </div>
        </>
    )
}

export default SheetSpellsAdd;