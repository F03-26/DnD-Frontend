import Navbar from "../common/navbar/Navbar";
import "./spells-page.css";
import { useEffect, useState, useRef } from 'react';
import { useNavigate } from "react-router-dom";
import SpellsList from "./spells-list";
import SpellsGrid from "./spells-grid";
import axios from 'axios';

import ListView from "../assets/common-icons/list-view.png";
import GridView from "../assets/common-icons/grid-view.png";
import SpellsClassesDropbox from "./spells-classes-dropbox";
import SpellsLevelsDropdown from "./spell-levels-dropdown";
import BackButton from "../common/components/back-button";

function SpellsPage(){

    const [spells, setSpells] = useState([]);
    const [classes, setClasses] = useState([]);
    const [filteredSpells, setFilteredSpells] = useState([]);
    const [classSearch, setClassSearch] = useState(null);
    const [levelSearch, setLevelSearch] = useState(null);
    const [isOpenClass, setIsOpenClass] = useState(false);
    const [isOpenLevel, setIsOpenLevel] = useState(false);
    const [view, setView] = useState("list");

    const [page, setPage] = useState(1);
    const [pageSpells, setPageSpells] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    const navigate = useNavigate();

    const apiUrl = import.meta.env.VITE_API_URL;

    const pageSize = 20;

    const dropdownRef = useRef(null);

    const dropdownButtonRef = useRef(null);

    const class_dict = {
        1: "Guerrero",
        2: "Pícaro",
        3: "Mago",
        4: "Clérigo",
        5: "Bárbaro",
        6: "Explorador",
        7: "Hechicero",
        8: "Monje",
        9: "Paladín",
        10: "Druida",
        11: "Brujo",
        12: "Bardo"
    }

    useEffect(() => {
        fetchAllSpells();
        fetchClasses();

        const handleClickOutside = (event) => {
          if (dropdownRef.current && !dropdownRef.current.contains(event.target) && !dropdownButtonRef.current.contains(event.target)) {
            setIsOpenClass(false);
          }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        changePage(filteredSpells);
    }, [page]);

    useEffect(() => {

        if(classSearch) {
            fetchClassSpells(classSearch);
        } else {
            fetchAllSpells();
        }

    }, [classSearch])

    function changePage(spellList){
        const start = (page - 1) * pageSize;
        const end = start + pageSize;
        setPageSpells(spellList.slice(start, end));
    }

    function handleSearch(event) {
        event.preventDefault();
        filterSpells(spells);
    }

    function fetchAllSpells(){
        const config = {
            method: 'GET',
            url: `${apiUrl}/spells`,
        }
        axios(config).then(response => {
            setSpells(response.data);
            setFilteredSpells(response.data);
            changePage(response.data);
        }).catch(error => {
            console.error(error);
        })
    }

    function fetchClasses(){
        const config = {
            method: 'GET',
            url: `${apiUrl}/classes/spells/all`,
        }
        axios(config).then(response => {
            setClasses(response.data);
        }).catch(error => {
            if(error.response && error.response.status === 404) {
                return null;
            }
            console.error(error);
        })
    }
    
    function fetchClassSpells(classId){
        const config = {
            method: 'GET',
            url: `${apiUrl}/spells/class/${classId}`,
        }
        axios(config).then(response => {
            setSpells(response.data);
            setFilteredSpells(response.data);
            changePage(response.data);
            console.log(response.data);
        }).catch(error => {
            if(error.response && error.response.status === 404) {
                console.error(error);
                return null;
            }
            console.error(error);
        })
    }

    function filterByName(spellList, name){
        const fspells = spellList.filter(spell => spell.name.toLowerCase().includes(name.toLowerCase()));
        return fspells;
    }

    function filterByLevel(spellList, level){
        if(level === null) {
            return spellList;
        }
        const fspells = spellList.filter(spell => spell.level === level);
        return fspells;
    }

    function filterSpells(fspells){
        fspells = filterByName(fspells, searchTerm);
        fspells = filterByLevel(fspells, levelSearch);
        setFilteredSpells(fspells);
        changePage(fspells);
        setPage(1);
    }

    function filterByClass(classId){
        setClassSearch(classId);
        setIsOpenClass(false);
        if(classId) {
            fetchClassSpells(classId);
        } else {
            fetchAllSpells();
        }
    }

    function changeLevel(level){
        setLevelSearch(level);
        setIsOpenLevel(false);
    }

    function Log(){
        console.log("Spells: ", spells);
        console.log("Page Spells: ", pageSpells);
        console.log("Class Search: ", classSearch);
        console.log("Classes: ", classes);
        console.log("Page: ", page);
    }

    function back(){
        navigate(-1);
    }

    return(
        <>
        <Navbar />
        <div className="spells-page">
            <BackButton back={back} />
            <span className="spells-page-title">Conjuros</span>
            <br></br>
            <span>Cantidad de conjuros: {filteredSpells.length}</span>
            <br></br><br></br>
            <form className="spells-page-search-form" onSubmit={handleSearch}>
                <input type="text" placeholder="Buscar conjuros..." className="spells-page-search-bar" value={searchTerm} onChange={e => setSearchTerm(e.target.value)}/>
                <div style={{ position: 'relative', display: 'inline-block' }}>
                  <button type="button" className="spells-page-search-button" onClick={() => setIsOpenClass(!isOpenClass)} ref={dropdownButtonRef}>{"Clase: "}{classSearch ? class_dict[classSearch] : "Todas"}</button>
                  {isOpenClass && (
                        <div ref={dropdownRef}>
                            <SpellsClassesDropbox classes={classes} changeClass={filterByClass}/>
                        </div>
                  )}
                </div>
                <div style={{ position: 'relative', display: 'inline-block' }}>
                  <button type="button" className="spells-page-search-button" onClick={() => setIsOpenLevel(!isOpenLevel)}>{"Nivel: "}{levelSearch === null ? "Todos" : levelSearch}</button>
                  {isOpenLevel && (
                        <div>
                            <SpellsLevelsDropdown changeLevel={changeLevel}/>
                        </div>
                  )}
                </div>
                <button type="submit" className="spells-page-search-button">Buscar</button>
            </form>
            <br></br><br></br>
            <div className="spells-page-view-buttons-container">
                <button onClick={() => setView("list")} className="spells-page-view-buttons"><img src={ListView}/></button>
                <button onClick={() => setView("grid")} className="spells-page-view-buttons"><img src={GridView}/></button>
            </div>
            <br></br><br></br><br></br>
            <div className="spells-page-pagination">
                <button onClick={() => {
                    if(page > 1) {
                        setPage(page - 1);
                    }
                }} className="spells-pagination-button">{"<"}</button>
                <span>Página {page}</span>
                <button onClick={() => {
                    if((page * pageSize) < spells.length) {
                        setPage(page + 1);
                    }
                }} className="spells-pagination-button">{">"}</button>
            </div>
            
            <br></br><br></br>
            {view === "list" ? (
                <SpellsList spells={pageSpells} />
            ):(
                <SpellsGrid spells={pageSpells} />
            )}
            
        </div>
        <button onClick={Log}>Log</button>
        </>
    )
}

export default SpellsPage;