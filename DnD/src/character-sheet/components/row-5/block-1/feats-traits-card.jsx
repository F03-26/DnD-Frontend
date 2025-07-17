import BigInformationBox from "../../../../common/components/big-information-box";
import "./feats-traits-card.css";

function FeatsTraitsCard({ character }) {
    return (
        <div className="feats-traits-card">
            <span className="feats-traits-card-title">Dotes y Atributos</span>
            <ul>
                {character.Feats.map((feat, index) => (
                    <li key={index}>
                        <BigInformationBox item={"feat"} data={feat}><span className="feats-traits-feat-name">{feat.name}: </span></BigInformationBox>
                        <span className="feats-traits-feat-benefits"> {feat.benefits}</span>
                    </li>
                ))}
                {character.Traits.map((trait, index) => (
                    <li key={index}>
                        <BigInformationBox item={"trait"} data={trait}><span className="feats-traits-trait-name">{trait.name}: </span></BigInformationBox>
                        <span className="feats-traits-trait-description"> {trait.description}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default FeatsTraitsCard;