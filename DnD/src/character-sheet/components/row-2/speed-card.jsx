import './speed-card.css';
function SpeedCard({character}){

    return(
        <>
        <div className="speed-card-content">
            <div className="card-name-3">
                <span className='speed-name-text'>Velocidad</span>
                <span className='speed-text'>{character.speed} pies</span>
            </div>
        </div>
        </>
    )
}

export default SpeedCard;