import "./feats-page.css";
import FeatsBox from "./feats-box.jsx";

function FeatsGrid({feats}){

    return(
        <div className="feats-grid">
            {feats.map((feat) => {
                const benefitsList = feat.benefits
                    ? feat.benefits.split(";").map(s => s.trim()).filter(Boolean)
                    : [];

                return (
                    <FeatsBox key={feat.id} feat={feat} benefitsList={benefitsList} />
                )
            })}
        </div>
    )
}

export default FeatsGrid;