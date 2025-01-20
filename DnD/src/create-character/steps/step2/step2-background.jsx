function Step2Background({info, setOverlay}){

    return(
        <>
        <button type="button" className="step2-background-button" onClick={() => setOverlay(info, true)}>{info.name}</button>
        </>
    )
}

export default Step2Background;