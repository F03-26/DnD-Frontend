import "./small-feature-display.css"

function SmallFeatureDisplay({icon, name}){

    return(
        <>
        <div className="small-display-box">
            <img src={icon} className="small-display-icon"></img>
            <span className="small-display-name">{name}</span>
        </div>
        </>
    )
}

export default SmallFeatureDisplay;