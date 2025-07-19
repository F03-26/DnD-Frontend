function GearsBox({gear}){

    return (
        <>
        <div className="gears-page-box">
            <span className="gear-name">{gear.name}</span>
            <div><span className="gear-category">Peso:</span> {gear.weight} lb.</div>
            <div><span className="gear-category">Precio:</span> {gear.cost}</div>
            <p className="gear-info">{gear.description}</p>
        </div>
        </>
    )
}

export default GearsBox;