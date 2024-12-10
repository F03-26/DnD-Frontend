import { useNavigate } from "react-router-dom"

function MainPageButton({img, title, redirect}){

    const navigate = useNavigate();

    const onClick = () => {
        navigate(redirect);
    }

    return(
        <>
        <button className="mainpage-button" type="button" onClick={onClick}>
            <img src={img} className="mainpage-button-img"></img>
            <br></br><br></br>
            <span className="mainpage-button-name">{title}</span>
        </button>
        </>
    )
}

export default MainPageButton;