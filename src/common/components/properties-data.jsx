import "./information-box.css"

function PropertiesData({data}){

    return(
        <>
        <span className="info-box-title">Propiedades</span>
        <br></br>
        {data.map((property, index) => (
            <div key={property.name + index} className="info-box-content">
                <span className="info-box-subtitle">{property.name} {property.values ? `(${property.values})` : null} </span>
            </div>
        ))}
        </>
    )
}

export default PropertiesData;