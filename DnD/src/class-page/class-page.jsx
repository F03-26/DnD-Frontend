import "./class-page.css";
import Navbar from "../common/navbar/Navbar";
import { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import ClassGrid from "./class-grid";
import BackButton from "../common/components/back-button";

function ClassPage(){

    const [classes, setClasses] = useState([]);
    const [abilities, setAbilities] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {
        const apiUrl = import.meta.env.VITE_API_URL;
        const config = {
            method: 'GET',
            url: `${apiUrl}/classes`,
        }
        axios(config).then(response => {
            setClasses(response.data);
            console.log(response.data);
        }).catch(error => {
            console.error(error);
        })

        const abilitiesConfig = {
            method: 'GET',
            url: `${apiUrl}/ability_scores`,
        }
        axios(abilitiesConfig).then(response => {
            setAbilities(response.data);
            console.log(response.data);
        }).catch(error => {
            console.error(error);
        })
    }, []);

    function back(){
        navigate(-1);
    }

    if(classes.length === 0 || abilities.length === 0) return <p>Loading...</p>;

    return (    
        <>
        <Navbar />
        <div className="class-page">
            <BackButton back={back} />
            <span className="class-page-title">Clases</span>
            <br></br>
            <span>Cantidad de clases: {classes.length}</span>
            <br></br><br></br>
            <ClassGrid classes={classes} abilityScores={abilities}/>
            <br></br>
        </div>
        </>
    )
}

export default ClassPage;