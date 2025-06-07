import "./passive-perception-card.css";

function PassivePerceptionCard({ character }) {

  return (
    <div className="perception-card-sheet">
      <div className="perception-card-content">
        <span className="perception-name-text">Percepción Pasiva</span>
        <span className="perception-text">{character.passive_perception}</span>
      </div>
    </div>
  );
}

export default PassivePerceptionCard;