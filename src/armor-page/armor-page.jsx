import Navbar from "../common/navbar/Navbar";
import { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import "./armor-page.css";
import BackButton from "../common/components/back-button";
import ArmorList from "./armor-list";
import api from "../services/api";

function ArmorPage(){

    const [armor, setArmor] = useState([]);
    const [filteredArmor, setFilteredArmor] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [page, setPage] = useState(1);
    const navigate = useNavigate();
    const apiUrl = import.meta.env.VITE_API_URL;

    useEffect(() => {

        async function fetchArmor() {
            try{
                const response = await api.get('/armor');
                setArmor(response.data);
                setFilteredArmor(response.data);
                console.log(response.data);
            }
            catch(error){
                console.error(error);
            }
        };

        fetchArmor();

    }, []);

    function handleSearch(event) {
        event.preventDefault();
        const search = searchTerm.toLowerCase();
        const filtered = armor.filter(item => item.name.toLowerCase().includes(search));
        setFilteredArmor(filtered);
        setPage(1);
    }

    function back(){
        navigate(-1);
    }

    return (
        <>
        <Navbar />
        <div className="armor-page">
            <BackButton back={back} />
            <span className="armor-page-title">Armaduras</span>
            <br></br>
            <span>Cantidad de armaduras: {filteredArmor.length}</span>
            <br></br><br></br>
            <form className="armor-page-search-form" onSubmit={handleSearch}>
                <input type="text" placeholder="Buscar armaduras..." className="armor-page-search-bar" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                <button type="submit" className="armor-page-search-button">Buscar</button>
            </form>
            <br></br>
            <ArmorList armors={filteredArmor} />
        </div>
        </>
    )
}

export default ArmorPage;