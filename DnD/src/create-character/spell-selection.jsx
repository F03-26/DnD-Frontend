import { useState, useEffect } from "react";
import SpellsGrid from "../spells-page/spells-grid"
import axios from 'axios';
import SpellsList from "../spells-page/spells-list";
import ListView from "../assets/common-icons/list-view.png";
import GridView from "../assets/common-icons/grid-view.png";
import CloseCardButton from "../common/components/close-card-button";
import SpellSelectedBox from "./spell-selected-box";

function SpellSelection({class_, setOverlay, acceptSpellSelection}) {

    const [spells, setSpells] = useState([]);
    const [levelSpells, setLevelSpells] = useState([{cantrips: 0, prepared_spells: 0}]);

    const [filteredSpells, setFilteredSpells] = useState([]);
    const [levelSearch, setLevelSearch] = useState(0);
    const [searchTerm, setSearchTerm] = useState('');

    const [selectedCantrips, setSelectedCantrips] = useState([]);
    const [selectedSpells, setSelectedSpells] = useState([]);

    const [viewType, setViewType] = useState("list");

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

    function addSpellForCharacter(spell){
        console.log("Adding spell to character:", spell);

    }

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

    function closeOverlay(){
        setOverlay(false);
    }

    function clickedSpell(spell){
        if(isSelected(spell)){
            removeSpell(spell);
        }
        else{
            addSpell(spell);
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

    function accept(){
        const allSelectedSpells = [...selectedCantrips, ...selectedSpells];
        acceptSpellSelection(allSelectedSpells);
    }

    return(
        <>
        <div className="overlay">
            
            <div className="step1-spells-panel">
                <CloseCardButton closeCard={closeOverlay} />
                <span className="step1-spells-panel-title">Selecciona tus Conjuros Iniciales</span>
                <span className="step1-spells-panel-subtitle">Trucos Seleccionados:</span>
                <span className="step1-spells-panel-subtitle">{selectedCantrips.length} / {levelSpells[0].cantrips}</span>
                <div className="step1-spells-panel-selected-cantrips-list">
                    {selectedCantrips.map((spell, index) => (
                        <SpellSelectedBox key={index} spell={spell} removeSpell={removeSpell}/>
                    ))}
                </div>
                <br></br>
                <span className="step1-spells-panel-subtitle">Conjuros Seleccionados:</span>
                <span className="step1-spells-panel-subtitle">{selectedSpells.length} / {levelSpells[0].prepared_spells}</span>
                <div className="step1-spells-panel-selected-cantrips-list">
                    {selectedSpells.map((spell, index) => (
                        <SpellSelectedBox key={index} spell={spell} removeSpell={removeSpell}/>
                    ))}
                </div>
                <br></br>
                <div>
                    <label className="step1-spells-panel-subtitle">Nivel de Conjuro: </label>
                    <div className="step1-spells-panel-selected-cantrips-list">
                        <button type="button" className={(levelSearch === 0 ? " spell-select-level-button-selected" : "spell-select-level-button")} onClick={() => setFilteredSpellsByLevelAndName(0)}>Truco</button>
                        <button type="button" className={(levelSearch === 1 ? " spell-select-level-button-selected" : "spell-select-level-button")} onClick={() => setFilteredSpellsByLevelAndName(1)}>1</button>
                    </div>
                    <br></br>
                    <form className="spells-page-search-form" onSubmit={submitName}>
                        <input type="text" placeholder="Buscar conjuros..." className="spells-page-search-bar" value={searchTerm} onChange={e => setSearchTerm(e.target.value)}/>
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
                <br></br><br></br>
                <div className="step1-spells-panel-buttons-container">
                    <button type="button" className="step1-spells-panel-submit-button" onClick={accept}>Aceptar Conjuros Seleccionados</button>
                    <button type="button" className="step1-spells-panel-cancel-button" onClick={closeOverlay}>Cancelar</button>
                </div>
            </div>
        </div>
        </>
    )
}

export default SpellSelection;