import "./characters-page.css";
import Navbar from "../common/navbar/Navbar";
import CharactersBox from "./characters-box";
import { useEffect, useState } from 'react';
import axios from 'axios';

function CharactersPage() {

    const [userId, setUserId] = useState(localStorage.getItem("id"));
    const [characters, setCharacters] = useState([]);

    const apiUrl = import.meta.env.VITE_API_URL;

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

    return (
        <>
        <Navbar />
        <div className="characters-page-body">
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
        </>
        
    );
}

export default CharactersPage;