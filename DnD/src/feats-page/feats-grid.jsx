import "./feats-page.css";
import FeatsBox from "./feats-box.jsx";

function FeatsGrid({feats, isSelectable=false, onSelect=null, isSelected=false}) {

    return(
        <div className="feats-grid">
            {feats.map((feat) => {
                const benefitsList = feat.benefits
                    ? feat.benefits.split(";").map(s => s.trim()).filter(Boolean)
                    : [];

                return (
                    <FeatsBox key={feat.id} feat={feat} benefitsList={benefitsList} isSelectable={isSelectable} onSelect={onSelect}
                         isSelected={isSelected(feat)} />
                )
            })}
        </div>
    )
}

export default FeatsGrid;