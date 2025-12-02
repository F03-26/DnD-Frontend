function Step2Background({info, setOverlay, changeBackground}){

    function onClick(){
        setOverlay(true);
        changeBackground(info);
    }

    return(
        <>
        <button type="button" className="step2-background-button" onClick={onClick}>
            <span className="step2-background-button-name">{info.name}</span>
            <span className="step2-background-button-recommended">Recomendado</span>
        </button>
        </>
    )
}

export default Step2Background;