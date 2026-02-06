function Step2Background({info, setOverlay, changeBackground, isRecommended}){

    function onClick(){
        setOverlay(true);
        changeBackground(info);
    }

    return(
        <>
        <button type="button" className="step2-background-button" onClick={onClick}>
            <span className="step2-background-button-name">{info.name}</span>
            {isRecommended && <span className="step2-background-button-recommended">Recomendado</span>}
        </button>
        </>
    )
}

export default Step2Background;