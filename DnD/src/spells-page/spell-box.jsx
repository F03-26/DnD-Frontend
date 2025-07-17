function SpellBox({ spell }) {
    return (
        <div className="spell-box">
            <span className="spell-name">{spell.name}</span>
            <div><span className="spell-category">Nivel:</span> {spell.level}</div>
            <div><span className="spell-category">Escuela:</span> {spell.school}</div>
            <div><span className="spell-category">Tiempo de lanzamiento:</span> {spell.casting_time}</div>
            <div><span className="spell-category">Rango:</span> {spell.range}</div>
            <div><span className="spell-category">Componentes:</span> {spell.components}</div>
            <div><span className="spell-category">Duración:</span> {spell.duration}</div>
            <br></br>
            <span className="spell-info">{spell.description}</span>
        </div>
    );
}

export default SpellBox;