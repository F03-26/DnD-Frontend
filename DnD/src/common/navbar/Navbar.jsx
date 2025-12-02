import "../navbar/Navbar.css"
import Icon from "../../assets/page-icon/icon.png";
import { useContext } from "react";
import AuthContext from "../../auth/AuthContext";

function Navbar(){

    const {token, logout, username} = useContext(AuthContext);

    return(
        <div className="navbar-background">
            <a href={"/home"} className="navbar-left">
                <img src={Icon} className="navbar-logo"></img>
                <span className="navbar-title">Dungeons & Dragons</span>
            </a>
            {username && (
                <div className="navbar-right">
                    <a href={"/create-character"}>Crear Personaje</a>
                    <a href={"/characters-page"}>Ver Personajes</a>
                    <a href={"/"} onClick={logout}>Cerrar Sesión</a>
                </div>
            )}
            
        </div>
    )
}

export default Navbar;