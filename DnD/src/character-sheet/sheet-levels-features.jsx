import { useEffect } from "react";

function SheetLevelsFeatures({ character, classFeaturesList, createClassFeaturesValuesList, class_ }) {

    const levels = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];

    useEffect(() => {

        console.log("Class:", class_);

    }, []);

    function renderDescription(text) {
        if (!text) return null;
        if (!text.includes("-")) return <p className="sheet-levels-feature-description">{text}</p>;

        const parts = text.split("-").map(s => s.trim()).filter(Boolean);
        const hasLeadingDash = text.trim().startsWith("-");
        const header = hasLeadingDash ? null : parts.shift();

        return (
            <div className="sheet-levels-feature-description">
                {header ? <p>{header}</p> : null}
                <ul className="sheet-levels-feature-list">
                    {parts.map((item, i) => {
                        const idx = item.indexOf(":");
                        let before = null;
                        let after = item;
                        if (idx >= 0) {
                            // include the ':' in the "before" part
                            before = item.slice(0, idx + 1).trim();
                            after = item.slice(idx + 1).trim();
                        }
                        return (
                            <li key={i}>
                                {before ? <strong className="sheet-levels-feature-list-strong">{before}</strong> : null}{before ? " " : null}{after}
                            </li>
                        );
                    })}
                </ul>
            </div>
        );
    }

    return (
        <div>
            {levels.map((level) => (
                <div className={level <= character.level ? "sheet-levels-feature-group-active" : "sheet-levels-feature-group"} key={`level-${level}`}>
                    <span className="sheet-levels-feature-level-header">Nivel {level}</span>
                    {(class_?.Features || [])
                        .filter((feature) => feature.level === level)
                        .map((feature) => (
                            <div key={feature.id ?? feature.name} className="sheet-levels-feature-item">
                                <span>{feature.name}</span>
                                <br></br>
                                <p className="sheet-levels-feature-description">{renderDescription(feature.description)}</p>
                            </div>
                        ))}
                </div>
            ))}
        </div>
    );
}

export default SheetLevelsFeatures;