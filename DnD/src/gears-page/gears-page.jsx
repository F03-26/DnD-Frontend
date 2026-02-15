import "./gears-page.css";
import Navbar from "../common/navbar/Navbar";
import { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import BackButton from "../common/components/back-button";
import GearsList from "./gears-list";
import ListView from "../assets/common-icons/list-view.png";
import GridView from "../assets/common-icons/grid-view.png";
import GearsGrid from "./gears-grid";
import api from "../services/api";

function GearsPage() {

    const [gears, setGears] = useState([]);
    const [page, setPage] = useState(1);
    const [pageGears, setPageGears] = useState([]);
    const [view, setView] = useState("list");
    const [searchTerm, setSearchTerm] = useState('');
    const apiUrl = import.meta.env.VITE_API_URL;

    const navigate = useNavigate();

    const pageSize = 20;

    useEffect(() => {

        async function fetchGear(){
            try{
                const response = await api.get('/gears');
                setGears(response.data);
                changePage(response.data);
                console.log(response.data);
            }
            catch(error){
                console.error(error);
            }
        }

        fetchGear();

    }, []);

    useEffect(() => {
        changePage(gears);
    }, [page]);

    function changePage(gearsList){
        const start = (page - 1) * pageSize;
        const end = start + pageSize;
        setPageGears(gearsList.slice(start, end));
    }

    function handleSearch(event) {
        event.preventDefault();
        const search = searchTerm.toLowerCase();
        const filteredGears = gears.filter(gear => gear.name.toLowerCase().includes(search));
        changePage(filteredGears);
        setPage(1);
    }

    function Log(){
        console.log("Spells: ", gears);
        console.log("Page Spells: ", pageGears);
        console.log("Page: ", page);
    }

    function back(){
        navigate(-1);
    }

    return (
        <>
        <Navbar />
        <div className="spells-page">
            <BackButton back={back} />
            <span className="spells-page-title">Objetos</span>
            <br></br>
            <span>Cantidad de objetos: {gears.length}</span>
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
            <br></br>
            <div className="spells-page-pagination">
                <button onClick={() => {
                    if(page > 1) {
                        setPage(page - 1);
                    }
                }} className="spells-paginagion-button">{"<"}</button>
                <span>Página {page}</span>
                <button onClick={() => {
                    if((page * pageSize) < gears.length) {
                        setPage(page + 1);
                    }
                }}>{">"}</button>
            </div>
            <br></br>
            {view === "list" ?
                <GearsList gears={pageGears} />
            :
                <GearsGrid gears={pageGears} />
            }
            <br></br>
            <button onClick={Log}>Log</button>
        </div>
        </>
    );
}

export default GearsPage;