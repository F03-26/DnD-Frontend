import "./spell-selected-box.css";

function SpellSelectedBox({spell, removeSpell}) {

    return(
        <>
        <button type="button" className="spell-selected-box" onClick={() => removeSpell(spell)}>
            <span className="spell-selected-box-name">{spell.name}</span>
        </button>
        </>
    )
}

export default SpellSelectedBox;