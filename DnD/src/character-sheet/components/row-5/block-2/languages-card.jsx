import "./languages-card.css";

function LanguagesCard({ character }) {
    return (
        <div className="languages-card">
            <span className="languages-card-title">Idiomas</span>
            <ul>
                {character.Languages.map((language, index) => (
                    <li key={index}>
                        <span className="languages-card-name">{language.name}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default LanguagesCard;