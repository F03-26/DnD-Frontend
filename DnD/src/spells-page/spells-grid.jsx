import SpellBox from "./spell-box";

function SpellsList({spells}){

    return(
        <>
        <div className="spells-grid">
            {spells.map((spell, index) => (
                <SpellBox
                    key={spell.name + index}
                    spell={spell} />
            ))}
        </div>
        </>
        
    )
}

export default SpellsList;