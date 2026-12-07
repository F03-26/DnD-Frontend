import "./sheet-levels-traits.css";

function SheetLevelsTraits({character}){

    return(
        <>
        <div className="sheet-levels-trait-list">
           {character.Traits.length > 0 && character.Traits.map((trait) => (
            <div key={trait.id} className="sheet-levels-trait-item">
                <span className="sheet-levels-trait-name">{trait.name}</span>
                <p className="sheet-levels-trait-description">{trait.description}</p>
            </div>
           ))} 
        </div>
        
        </>
    )
}

export default SheetLevelsTraits;