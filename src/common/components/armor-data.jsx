import lightArmorIcon from "../../assets/armor-icons/light-armor-icon.png";
import mediumArmorIcon from "../../assets/armor-icons/medium-armor-icon.png";
import heavyArmorIcon from "../../assets/armor-icons/heavy-armor-icon.png";
import shieldIcon from "../../assets/armor-icons/shield-icon.png";
import "./information-box.css"

function ArmorData({data}){

    return(
        <>
        <span className="info-box-title">{data.name} (Armadura)</span>
        <div className="info-box-content">
            <span className="info-box-subtitle">Categoría: </span>
            <span>{data.category}</span>
            {data.category === 'Ligera' && (<img src={lightArmorIcon} className="info-small-image"/>)}
            {data.category === 'Media' && (<img src={mediumArmorIcon} className="info-small-image"/>)}
            {data.category === 'Pesada' && (<img src={heavyArmorIcon} className="info-small-image"/>)}
            {data.category === 'Escudo' && (<img src={shieldIcon} className="info-small-image"/>)}
        </div>    
        <div className="info-box-content">
            <span className="info-box-subtitle">Clase de armadura: </span>
            <span>{data.armor_class}</span>
            {(data.category === 'Media' || data.category === 'Ligera') && (
                <span> + mod. por Destreza</span>
            )}
        </div>
        <div className="info-box-content">
            <span className="info-box-subtitle">Peso: </span>
            <span>{data.weight} lb</span>
        </div>
        <div className="info-box-content">
            <span className="info-box-subtitle">Costo: </span>
            <span>{data.cost}</span>
        </div>
        </>
    )
}

export default ArmorData;