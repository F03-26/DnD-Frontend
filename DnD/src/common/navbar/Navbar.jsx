import "../navbar/Navbar.css"
import Icon from "../../assets/page-icon/icon.png";

function Navbar(){

    return(
        <div className="navbar-background">
            <a href={"/home"} className="navbar-left">
                <img src={Icon} className="navbar-logo"></img>
                <span className="navbar-title">Dungeons & Dragons</span>
            </a>
        </div>
    )
}

export default Navbar;