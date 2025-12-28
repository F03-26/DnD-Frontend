import coperPiece from "../../../../assets/coins-icons/copper-piece.png";
import silverPiece from "../../../../assets/coins-icons/silver-piece.png";
import goldPiece from "../../../../assets/coins-icons/gold-piece.png";
import platinumPiece from "../../../../assets/coins-icons/platinum-piece.png";
import electrumPiece from "../../../../assets/coins-icons/electrum-piece.png";
import { useState, useEffect } from "react";
import axios from "axios";
import "./coins-cards.css";

function CoinCards({ character, reloadCharacter }) {

    const apiUrl = import.meta.env.VITE_API_URL;

    const [currentCoins, setCurrentCoins] = useState({
        copper_pieces: character.copper_pieces,
        silver_pieces: character.silver_pieces,
        gold_pieces: character.gold_pieces,
        electrum_pieces: character.electrum_pieces,
        platinum_pieces: character.platinum_pieces
    });

    function handleCopperChange(amount){
        let value = parseInt(amount);
        setCurrentCoins({...currentCoins, copper_pieces: value});
    }

    function handleSilverChange(amount){
        let value = parseInt(amount);
        setCurrentCoins({...currentCoins, silver_pieces: value});
    }

    function handleGoldChange(amount){
        let value = parseInt(amount);
        setCurrentCoins({...currentCoins, gold_pieces: value});
    }

    function handleElectrumChange(amount){
        let value = parseInt(amount);
        setCurrentCoins({...currentCoins, electrum_pieces: value});
    }

    function handlePlatinumChange(amount){
        let value = parseInt(amount);
        setCurrentCoins({...currentCoins, platinum_pieces: value});
    }

    function resetCoins(){
        setCurrentCoins({
            copper_pieces: character.copper_pieces,
            silver_pieces: character.silver_pieces,
            gold_pieces: character.gold_pieces,
            electrum_pieces: character.electrum_pieces,
            platinum_pieces: character.platinum_pieces
        });
    }

    function addOneCoin(type){
        setCurrentCoins({...currentCoins, [type]: currentCoins[type] + 1});
    }

    function takeOneCoin(type){
        if(currentCoins[type] > 0){
            setCurrentCoins({...currentCoins, [type]: currentCoins[type] - 1});
        }
    }

    function canSave(){
        return currentCoins.copper_pieces !== character.copper_pieces ||
               currentCoins.silver_pieces !== character.silver_pieces ||
               currentCoins.gold_pieces !== character.gold_pieces ||
               currentCoins.electrum_pieces !== character.electrum_pieces ||
               currentCoins.platinum_pieces !== character.platinum_pieces;
    }

    async function saveCoins(){
        try {
            const response = await axios.patch(`${apiUrl}/character/${character.id}`, currentCoins);
            console.log("Coins saved successfully:", response.data);
            reloadCharacter();
        } catch (error) {
            console.error("Error saving coins:", error);
        }
    }

    return (
        <div className="attacks-card-content">
        <span className="attacks-card-title">Piezas</span>
        <div className="coins-cards">
            <div className="coins-card-container">
                <span className="coins-card-container title">Cobre</span>
                <img src={coperPiece} alt="Cobre" className="coins-card-icon"/>
                <input type="number" value={currentCoins.copper_pieces} onChange={(e) => handleCopperChange(e.target.value)} className="gear-amount-input" min={0} max={99}></input>
                <div className="coins-card-change-buttons-container">
                    <button className="add-coin-button" onClick={() => addOneCoin('copper_pieces')}>+</button>
                    <button className="take-coin-button" onClick={() => takeOneCoin('copper_pieces')}>-</button>
                </div>
            </div>
            <div className="coins-card-container">
                <span className="coins-card-container title">Plata</span>
                <img src={silverPiece} alt="Plata" className="coins-card-icon"/>
                <input type="number" value={currentCoins.silver_pieces} onChange={(e) => handleSilverChange(e.target.value)} className="gear-amount-input" min={0} max={99}></input>
                <div className="coins-card-change-buttons-container">
                    <button className="add-coin-button" onClick={() => addOneCoin('silver_pieces')}>+</button>
                    <button className="take-coin-button" onClick={() => takeOneCoin('silver_pieces')}>-</button>
                </div>
            </div>
            <div className="coins-card-container">
                <span className="coins-card-container title">Oro</span>
                <img src={goldPiece} alt="Oro" className="coins-card-icon"/>
                <input type="number" value={currentCoins.gold_pieces} onChange={(e) => handleGoldChange(e.target.value)} className="gear-amount-input" min={0} max={99}></input>
                <div className="coins-card-change-buttons-container">
                    <button className="add-coin-button" onClick={() => addOneCoin('gold_pieces')}>+</button>
                    <button className="take-coin-button" onClick={() => takeOneCoin('gold_pieces')}>-</button>
                </div>
            </div>
            <div className="coins-card-container">
                <span className="coins-card-container title">Electro</span>
                <img src={electrumPiece} alt="Electro" className="coins-card-icon"/>
                <input type="number" value={currentCoins.electrum_pieces} onChange={(e) => handleElectrumChange(e.target.value)} className="gear-amount-input" min={0} max={99}></input>
                <div className="coins-card-change-buttons-container">
                    <button className="add-coin-button" onClick={() => addOneCoin('electrum_pieces')}>+</button>
                    <button className="take-coin-button" onClick={() => takeOneCoin('electrum_pieces')}>-</button>
                </div>
            </div>
            <div className="coins-card-container">
                <span className="coins-card-container title">Platino</span>
                <img src={platinumPiece} alt="Platino" className="coins-card-icon"/>
                <input type="number" value={currentCoins.platinum_pieces} onChange={(e) => handlePlatinumChange(e.target.value)} className="gear-amount-input" min={0} max={99}></input>
                <div className="coins-card-change-buttons-container">
                    <button className="add-coin-button" onClick={() => addOneCoin('platinum_pieces')}>+</button>
                    <button className="take-coin-button" onClick={() => takeOneCoin('platinum_pieces')}>-</button>
                </div>
            </div>
        </div>
        <br></br>
        <div className="coins-card-buttons-container">
            <button className="save-coins-button" onClick={saveCoins} disabled={!canSave()}>Guardar</button>
            <button className="restart-coins-button" disabled={!canSave()} onClick={resetCoins}>Reestablecer</button>
        </div>
        
        </div>
        
    );
}

export default CoinCards;