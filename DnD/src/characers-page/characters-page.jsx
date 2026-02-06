import "./characters-page.css";
import Navbar from "../common/navbar/Navbar";
import BackButton from "../common/components/back-button";
import CharactersBox from "./characters-box";
import { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import Loading from "../common/loading";

function CharactersPage() {

    const [userId, setUserId] = useState(localStorage.getItem("id"));
    const [characters, setCharacters] = useState([]);

    const apiUrl = import.meta.env.VITE_API_URL;

    const navigate = useNavigate();

    useEffect(() => {

        const config = {
            method: 'GET',
            url: `${apiUrl}/character/user/${userId}`,
        }

        axios(config).then(response => {
            setCharacters(response.data);
            console.log(response.data);
        }).catch(error => {
            console.error(error);
        })

    }, []);

    function back(){
        navigate(-1);
    }

    if(!characters) return <Loading />;

    return (
        <>
        <Navbar />
        <div className="characters-page-body">
            <BackButton back={back} />
            <br></br>
            <span className="characters-page-title">Tus Personajes</span>
            <div className="characters-box-grid">
            {characters.length > 0 ? (
                characters.map((character, index) => (
                    <CharactersBox
                        key={character.name + index}
                        character={character} />
                ))
            ) : (
                <span>No tienes personajes creados</span>
            )}
            </div>
            
        </div>
        <br></br>
        </>
        
    );
}

export default CharactersPage;