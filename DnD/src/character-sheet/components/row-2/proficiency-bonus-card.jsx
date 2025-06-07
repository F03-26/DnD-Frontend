import "./proficiency-bonus-card.css";

function ProficiencyBonusCard({ character }) {
  return (

    <>
    <div className="proficiency-card-sheet">
      <div className="proficiency-card-content">
        <span className="proficiency-name-text">Bonificación por Competencia</span>
        <span className="proficiency-bonus-text">+{character.proficiency_bonus}</span>
      </div>
    </div>
    </>
  );
}

export default ProficiencyBonusCard;