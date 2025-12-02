import BackIcon from "../../assets/common-icons/back-icon.png";

function BackButton({ back }){

    return(
        <>
        <button type="button" onClick={back} className="create-character-back">
            <img src={BackIcon} className="create-character-img"/>
        </button>
        </>
    )
}

export default BackButton;