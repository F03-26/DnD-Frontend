import "./characters-page.css";
import Navbar from "../common/navbar/Navbar";
import BackButton from "../common/components/back-button";
import CharactersBox from "./characters-box";
import { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import api from "../services/api"
import Loading from "../common/loading";

function CharactersPage() {

    const { id } = useAuth();
    const [characters, setCharacters] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {

        async function fetchCharacters(){
            try{
                const response = await api.get(`/character/user/${id}`);
                setCharacters(response.data);
                console.log(response.data);
            }
            catch(error){
                console.error(error);
            }
        }

        fetchCharacters();

    }, []);

    function back(){
        navigate('/home');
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