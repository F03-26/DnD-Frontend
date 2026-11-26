function Step7Panel({character, setCharacter, setStep, setOverlay, img, align}){

    function changeCharacter(){

        let c = {...character};
        c.alignment = align;
        setCharacter(c);
    }

    function Accept(){
        changeCharacter();
        setOverlay(false);
        setStep(8);
    }

    return(
        <>
        <div className="overlay">
            <div className="step7-panel">
            <br></br>
                <div className="step1-panel-header">
                    <img src={img} className="step1-panel-img"/>
                    <span className="step1-panel-title">{align.name}</span>
                </div>
                <div className="step1-panel-desc">
                    {align.description}
                </div>
                <div className="step1-panel-primaryAbilities">
                    <button type="button" className="step1-panel-accept" onClick={Accept}>Aceptar</button>
                    <button type="button" className="step1-panel-cancel" onClick={() => setOverlay(false)}>Volver</button>
                </div>
            </div>
        </div>
        </>
    )
}

export default Step7Panel;