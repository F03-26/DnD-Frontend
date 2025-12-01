import SpellBox from "./spell-box";

function SpellsList({spells, selectable=false, addSpell=null, isSelected=null}) {

    return(
        <>
        <div className="spells-grid">
            {spells.map((spell, index) => (
                <SpellBox
                    key={spell.name + index}
                    spell={spell}
                    selectable={selectable}
                    addSpell={addSpell}
                    isSelected={isSelected} />
            ))}
        </div>
        </>
        
    )
}

export default SpellsList;