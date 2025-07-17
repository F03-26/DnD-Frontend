import "./step5.css";

function Step5Button({title, description, action}){

    return(
        <>
        <button type="button" className="step5-button" onClick={action}>
            <span className="step5-title">{title}</span>
            <br></br><br></br><br></br><br></br>
            <div className="step5-text">
                <span className="step5-desc">{description}</span>
            </div>
            
        </button>
        </>
    )
}

export default Step5Button;