function SpellData({spell}) {
    return (
        <>
        <span className="info-box-title">{spell.name} (Conjuro)</span>
        <div className="info-box-content">
            <span className="info-box-subtitle">Nivel: </span>
            <span>{spell.level}</span>
        </div>
        <div className="info-box-content">
            <span className="info-box-subtitle">Escuela: </span>
            <span>{spell.school}</span>
        </div>
        <div className="info-box-content">
            <span className="info-box-subtitle">Tiempo de lanzamiento: </span>
            <span>{spell.casting_time}</span>
        </div>
        <div className="info-box-content">
            <span className="info-box-subtitle">Rango: </span>
            <span>{spell.range}</span>
        </div>
        <div className="info-box-content">
            <span className="info-box-subtitle">Componentes: </span>
            <span>{spell.components}</span>
        </div>
        <div className="info-box-content">
            <span>{spell.description}</span>
        </div>
        </>
    )
}

export default SpellData;