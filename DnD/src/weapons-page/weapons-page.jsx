import { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import BackButton from '../common/components/back-button';
import Navbar from '../common/navbar/Navbar';
import axios from 'axios';
import './weapons-page.css';
import WeaponsList from './weapons-list';

function WeaponsPage(){

    const [weapons, setWeapons] = useState([]);
    const [filteredWeapons, setFilteredWeapons] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [page, setPage] = useState(1);

    const navigate = useNavigate();

    useEffect(() => {
        const apiUrl = import.meta.env.VITE_API_URL;
        const config = {
            method: 'GET',
            url: `${apiUrl}/weapons`,
        }
        axios(config).then(response => {
            setWeapons(response.data);
            setFilteredWeapons(response.data);
            console.log(response.data);
        }).catch(error => {
            console.error(error);
        })
    }, []);

    function handleSearch(event) {
        event.preventDefault();
        const search = searchTerm.toLowerCase();
        const filteredWeapons = weapons.filter(weapon => weapon.name.toLowerCase().includes(search));
        setFilteredWeapons(filteredWeapons);
        setPage(1);
    }

    function back(){
        navigate(-1);
    }

    return(
        <>
        <Navbar />
        <div className="weapons-page">
            <BackButton back={back} />
            <span className="weapons-page-title">Armas</span>
            <br></br>
            <span>Cantidad de armas: {filteredWeapons.length}</span>
            <br></br><br></br>
            <form className="weapons-page-search-form" onSubmit={handleSearch}>
                <input type="text" placeholder="Buscar armas..." className="weapons-page-search-bar" value={searchTerm} onChange={e => setSearchTerm(e.target.value)}/>
                <button type="submit" className="weapons-page-search-button">Buscar</button>
            </form>
            <br></br>
            <WeaponsList weapons={filteredWeapons} />
        </div>
        </>
    )
}

export default WeaponsPage;