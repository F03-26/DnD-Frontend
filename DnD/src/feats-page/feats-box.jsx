function FeatsBox({ feat, benefitsList }) {
    return (
        <>
        <div key={feat.id} className="feats-box">
            <span className="feat-name">{feat.name}</span>
            <div className="feat-attribute">
                <span className="feat-prefix">Prerrequisitos:</span>
                <span className="feat-prerrequisites"> {feat.prerequisite ? feat.prerequisite : "Ninguno"}</span>
            </div>
            <div className="feat-attribute">
                <span className="feat-prefix">Categoría:</span>
                <span className="feat-type"> {feat.category}</span>
            </div>
            <div className="feat-attribute">
                <span className="feat-prefix">Repetible:</span>
                <span className="feat-type"> {feat.repeatable ? "Sí" : "No"}</span>
            </div>
            <div className="feat-attribute">
                <span className="feat-prefix">Beneficios:</span>
            </div>
            <div className="feat-description">
                <ul>
                    {benefitsList.map((b, i) => {
                        const idx = b.indexOf(":");
                        if (idx === -1) {
                            return <li key={i}>{b}</li>;
                        }

                        const prefix = b.slice(0, idx).trim();
                        const remainder = b.slice(idx + 1).trim();

                        return (
                            <li key={i} className="feat-benefit-item">
                                <span className="feat-benefit-prefix">{prefix}:</span>
                                <span className="feat-benefit-text"> {remainder}</span>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
        </>
    );
}

export default FeatsBox;