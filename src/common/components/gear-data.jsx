import "./information-box.css"

function GearData({data}){

    return(
        <>
        <span className="info-box-title">{data.name} (Equipo)</span>
        <br></br>
        <div className="info-box-content">
            <span className="info-box-text">{data.description}</span>
        </div>
        <div className="info-box-content">
            <span className="info-box-subtitle">Peso: </span>
            <span>{data.weight} lb</span>
        </div>
        <div className="info-box-content">
            <span className="info-box-subtitle">Costo: </span>
            <span>{data.cost}</span>
        </div>
        </>
    )
}

export default GearData;