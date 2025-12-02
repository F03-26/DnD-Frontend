function SpellBox({ spell, selectable, addSpell=null, isSelected=null }) {
    return (
        <div className={"spell-box" + (isSelected && isSelected(spell) ? "-selected" : "")}>
            <span className="spell-name">{spell.name}</span>
            <div><span className="spell-category">Nivel:</span> {spell.level} {spell.level === 0 ? "(Truco)" : ""}</div>
            <div><span className="spell-category">Escuela:</span> {spell.school}</div>
            <div><span className="spell-category">Tiempo de lanzamiento:</span> {spell.casting_time}</div>
            <div><span className="spell-category">Rango:</span> {spell.range}</div>
            <div><span className="spell-category">Componentes:</span> {spell.components}</div>
            <div><span className="spell-category">Duración:</span> {spell.duration}</div>
            <br></br>
            <span className="spell-info">{spell.description}</span>
            {selectable &&
                <>
                    <br></br>
                    <button className={isSelected && isSelected(spell) ? "spell-box-deselect-button" : "spell-box-select-button"} onClick={() => addSpell(spell)}>{isSelected && isSelected(spell) ? "Quitar Conjuro" : "Seleccionar Conjuro"}</button>
                </>
            }
        </div>
    );
}

export default SpellBox;