import "./initiative-card.css";

function InitiativeCard({ character }){

    return (
        <>
        <div className="initiative-card-sheet">
            <div className="initiative-card-content">
                <span className='initiative-name-text'>Iniciativa</span>
                <span className='initiative-value-text'>{character.initiative}</span>
            </div>
        </div>
        </>
    )
}

export default InitiativeCard;