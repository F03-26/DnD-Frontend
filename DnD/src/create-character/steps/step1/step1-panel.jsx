function Step1Panel({overlay, setOverlay, title, icon}){

    if(!overlay){
        return null;
    }

    return(
        <>
        <div className="overlay">
            <div className="step1-panel">
                <br></br>
                <div className="step1-panel-header">
                    <img src={icon} className="step1-panel-img"></img>
                    <span className="step1-panel-title">{title}</span>
                    <br></br>
                </div>
                <div className="step1-panel-desc">
                    Un feroz guerrero de origen primitivo que puede dejar llevarse por la furia en combate.
                </div>
                <button type="button">Aceptar</button>
                <button type="button" onClick={() => setOverlay(false)}>Volver</button>
            </div>
        </div>
        </>
    )
}

export default Step1Panel;