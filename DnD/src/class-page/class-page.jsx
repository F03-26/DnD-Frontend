import "./class-page.css";
import Navbar from "../common/navbar/Navbar";
import { useEffect, useState } from 'react';
import axios from 'axios';
import ClassGrid from "./class-grid";

function ClassPage(){

    const [classes, setClasses] = useState([]);
    const [abilities, setAbilities] = useState([]);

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

    return (    
        <>
        <Navbar />
        <div className="class-page">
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