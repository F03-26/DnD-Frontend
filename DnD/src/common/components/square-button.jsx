import "./square-button.css"

function SquareButton({img, title, action, selected}){

    const onClick = () => {
        action(title);
    }

    return(
        <>
        <button className={selected ? "square-button-selected" : "square-button"} type="button" onClick={onClick}>
            <img src={img} className="square-button-img"></img>
            <br></br><br></br>
            <span className="square-button-name">{title}</span>
        </button>
        </>
    )
}

export default SquareButton;