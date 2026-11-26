import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../common/navbar/Navbar";
import "./main-page.css"
import MainPageButton from "./main-page-button";
import CreateCharacter from "../assets/main-page-icons/create-character-icon.png"
import ShowCharacters from "../assets/main-page-icons/show-characters-icon.png"
import ClassesIcon from "../assets/main-page-icons/classes-icon.png"
import SpellsIcon from "../assets/main-page-icons/spells-icons.png"
import GearsIcon from "../assets/main-page-icons/gear-icon.png"
import WeaponsIcon from "../assets/weapons-icons/martial-weapons.png"
import ArmorsIcon from "../assets/armor-icons/heavy-armor-icon.png"
import ToolsIcon from "../assets/main-page-icons/tools-icon.png";
import FeatsIcon from "../assets/main-page-icons/feats-icon.png"
import CloseSession from "../assets/main-page-icons/exit-export.png"

function MainPage(){

    const {username, logout} = useAuth();

    return(
        <>
            <Navbar />
            <div className="mainpage-body">
                <span className="mainpage-title">Menú Principal</span>
                <br></br>
                <span className="mainpage-subtitle">Bienvenido/a, {username}</span>
                <br></br><br></br><br></br>
                <div className="mainpage-grid">
                    <MainPageButton title={"Crear Personaje"} img={CreateCharacter} redirect={"/create-character"} />
                    <MainPageButton title={"Ver Personajes"} img={ShowCharacters} redirect={"/characters-page"} />
                    <MainPageButton title={"Ver Conjuros"} img={SpellsIcon} redirect={"/spells"} />
                    <MainPageButton title={"Ver Objetos"} img={GearsIcon} redirect={"/gears"} />
                    <MainPageButton title={"Ver Clases"} img={ClassesIcon} redirect={"/classes"} />
                    <MainPageButton title={"Ver Armas"} img={WeaponsIcon} redirect={"/weapons"} />
                    <MainPageButton title={"Ver Armaduras"} img={ArmorsIcon} redirect={"/armors"} />
                    <MainPageButton title={"Ver Herramientas"} img={ToolsIcon} redirect={"/tools"} />
                    <MainPageButton title={"Ver Dotes"} img={FeatsIcon} redirect={"/feats"} />
                    <MainPageButton title={"Cerrar Sesión"} img={CloseSession} redirect={"/"} action={logout}/>
                </div>
            </div>
            
        </>
    )
}

export default MainPage;