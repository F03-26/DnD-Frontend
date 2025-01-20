import CopperCoin from "../../assets/coins-icons/copper-piece.png";
import SilverCoin from "../../assets/coins-icons/silver-piece.png";
import ElectrumCoin from "../../assets/coins-icons/electrum-piece.png";
import GoldCoin from "../../assets/coins-icons/gold-piece.png";
import PlatinumCoin from "../../assets/coins-icons/platinum-piece.png";

import "./information-box.css"

function CoinData({data}){

    const img_dict = {
        'CP': CopperCoin,
        'SP': SilverCoin,
        'EP': ElectrumCoin,
        'GP': GoldCoin,
        'PP': PlatinumCoin
    }

    return(
        <>
        <div className="info-box-content">
            <span className="info-box-title">{data.name}</span>
            <img src={img_dict[data.name]} className="info-small-image" />
        </div>
        <div className="info-box-content">
            <span>Valor en GP: </span>
            <span>{data.value_string}</span>
        </div>
        </>
    )
}

export default CoinData;