import "./step4.css";

function Step4Language({info, setOverlay, changeSelected, selected}){



    return(
        <>
            <button type="button" className={selected.includes(info.name) ? "step4-button-selected" : "step4-button"} onClick={() => changeSelected(info.name)}>{info.name}</button>
        </>
    )
}

export default Step4Language;