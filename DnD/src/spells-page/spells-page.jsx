import Navbar from "../common/navbar/Navbar";
import "./spells-page.css";
import { useEffect, useState } from 'react';
import SpellsList from "./spells-list";
import SpellsGrid from "./spells-grid";
import axios from 'axios';

import ListView from "../assets/common-icons/list-view.png";
import GridView from "../assets/common-icons/grid-view.png";

function SpellsPage(){

    const [spells, setSpells] = useState([]);
    const [filteredSpells, setFilteredSpells] = useState([]);
    const [view, setView] = useState("list");

    const [page, setPage] = useState(1);
    const [pageSpells, setPageSpells] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    const apiUrl = import.meta.env.VITE_API_URL;

    const pageSize = 20;

    useEffect(() => {
        const config = {
            method: 'GET',
            url: `${apiUrl}/spells`,
        }
        axios(config).then(response => {
            setSpells(response.data);
            setFilteredSpells(response.data);
            changePage(response.data);
            console.log(response.data);
        }).catch(error => {
            console.error(error);
        })
    }, []);

    useEffect(() => {
        changePage(filteredSpells);
    }, [page]);

    function changePage(spellList){
        const start = (page - 1) * pageSize;
        const end = start + pageSize;
        setPageSpells(spellList.slice(start, end));
    }

    function handleSearch(event) {
        event.preventDefault();
        const search = searchTerm.toLowerCase();
        const filteredSpells = spells.filter(spell => spell.name.toLowerCase().includes(search));
        setFilteredSpells(filteredSpells);
        changePage(filteredSpells);
        setPage(1);
    }
    

    function Log(){
        console.log("Spells: ", spells);
        console.log("Page Spells: ", pageSpells);
        console.log("Page: ", page);
    }

    return(
        <>
        <Navbar />
        <div className="spells-page">
            <span className="spells-page-title">Conjuros</span>
            <br></br>
            <span>Cantidad de conjuros: {filteredSpells.length}</span>
            <br></br><br></br>
            <form className="gears-page-search-form" onSubmit={handleSearch}>
                <input type="text" placeholder="Buscar objetos..." className="spells-page-search-bar" value={searchTerm} onChange={e => setSearchTerm(e.target.value)}/>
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
                }} className="spells-paginagion-button">{"<"}</button>
                <span>Página {page}</span>
                <button onClick={() => {
                    if((page * pageSize) < spells.length) {
                        setPage(page + 1);
                    }
                }}>{">"}</button>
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