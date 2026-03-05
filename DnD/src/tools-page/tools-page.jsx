import "./tools-page.css";
import { useNavigate } from "react-router-dom";
import Navbar from "../common/navbar/Navbar";
import BackButton from "../common/components/back-button";
import { useState, useEffect } from "react";

function ToolsPage() {

    const [tools, setTools] = useState([]);
    const [filteredTools, setFilteredTools] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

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
            <span>En desarrollo</span>
        </div>
        </>
    )
}

export default ToolsPage;