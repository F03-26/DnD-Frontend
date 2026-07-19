import "./tools-page.css";
import { useNavigate } from "react-router-dom";
import Navbar from "../common/navbar/Navbar";
import BackButton from "../common/components/back-button";
import ToolsList from "./tools-list";
import ToolsGrid from "./tools-grid";
import ListView from "../assets/common-icons/list-view.png";
import GridView from "../assets/common-icons/grid-view.png";
import api from "../services/api";
import { useState, useEffect } from "react";

function ToolsPage() {

    const [tools, setTools] = useState([]);
    const [filteredTools, setFilteredTools] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [view, setView] = useState('list');

    const navigate = useNavigate();

    function back(){
        navigate("/home");
    }

    useEffect(() => {

        async function fetchTools(){
            try{
                const response = await api.get('/tools');
                setTools(response.data);
                setFilteredTools(response.data);
                console.log(response.data);
            }
            catch(error){
                console.error(error);
            }
        }

        fetchTools();

    }, []);

    return(
        <>
        <Navbar />
        <div className="tools-page">
            <BackButton back={back} />
            <span className="tools-page-title">Herramientas</span>
            <br></br>
            <span>Cantidad de herramientas: {filteredTools.length}</span>
            <br></br><br></br>
            <form className="tools-page-search-form" onSubmit={(e) => {
                e.preventDefault();
                const search = searchTerm.toLowerCase();
                const filteredTools = tools.filter(tool => tool.name.toLowerCase().includes(search));
                setFilteredTools(filteredTools);
            }}>
                <input type="text" placeholder="Buscar herramientas..." className="tools-page-search-bar" value={searchTerm} onChange={e => setSearchTerm(e.target.value)}/>
                <button type="submit" className="tools-page-search-button">Buscar</button>
            </form>
            <div className="spells-page-view-buttons-container">
                <button onClick={() => setView("list")} className="spells-page-view-buttons"><img src={ListView}/></button>
                <button onClick={() => setView("grid")} className="spells-page-view-buttons"><img src={GridView}/></button>
            </div>
            <br></br>
            {view === 'grid' ? (
                <ToolsGrid tools={filteredTools}/>
            ) : (
                <ToolsList tools={filteredTools} />
            )}
        </div>
        </>
    )
}

export default ToolsPage;