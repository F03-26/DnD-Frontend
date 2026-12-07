import React from "react";
import { useState, useEffect } from "react";
import "./sheet-personality-page.css";
import api from "../../services/api";
import lawfulGoodIcon from '../../assets/alignments-icons/lawful-good-icon.png';
import lawfulNeutralIcon from '../../assets/alignments-icons/lawful-neutral-icon.png';
import lawfulEvilIcon from '../../assets/alignments-icons/lawful-evil-icon.png';
import neutralGoodIcon from '../../assets/alignments-icons/neutral-good-icon.png';
import neutralIcon from '../../assets/alignments-icons/neutral-icon.png';
import neutralEvilIcon from '../../assets/alignments-icons/neutral-evil-icon.png';
import caoticGoodIcon from '../../assets/alignments-icons/caotic-good-icon.png';
import caoticNeutralIcon from '../../assets/alignments-icons/caotic-neutral-icon.png';
import caoticEvilIcon from '../../assets/alignments-icons/caotic-evil-icon.png';

function SheetPersonalityPage({character, setCharacter}) {

    const [alignment, setAlignment] = useState({});

    function handleChange(event){
        const {name, value} = event.target;
        setCharacter({...character, [name]: value});
    }

    const alignmentDict = {
            "Legal bueno": lawfulGoodIcon,
            "Legal neutral": lawfulNeutralIcon,
            "Legal malvado": lawfulEvilIcon,
            "Neutral bueno": neutralGoodIcon,
            "Neutral": neutralIcon,
            "Neutral malvado": neutralEvilIcon,
            "Caótico bueno": caoticGoodIcon,
            "Caótico neutral": caoticNeutralIcon,
            "Caótico malvado": caoticEvilIcon
        }

    useEffect(() => {

        async function fetchAlignment(){
            try{
                const response = await api.get(`/alignments/${character.alignment_id}`);
                setAlignment(response.data);
            }
            catch(error){
                console.log(`Error: ${error.message}`);
            }
        }

        fetchAlignment();
        console.log(character);

    }, []);

    return(
        <div className="sheet-personality-page">
            <div className="sheet-personality-section">
                <label className="sheet-personality-label">Alineamiento:</label>
                <div className="sheet-personality-alignment-display">
                    <span>{alignment.name || "No definido"}</span>
                    <img src={alignmentDict[alignment.name]} alt={alignment.name} className="sheet-personality-alignment-icon"/>
                </div>
            </div>
            <div className="sheet-personality-section">
                <label className="sheet-personality-label">Personalidad:</label>
                <p className="sheet-personality">{character.personality || "No definido"}</p>
            </div>
            <div className="sheet-personality-section">
                <label className="sheet-personality-label">Apariencia:</label>
                <div className="sheet-personality-appearance-container">
                    <img src={character.image_url} alt="Imagen del personaje" className="sheet-personality-image"/>
                    <p className="sheet-personality">{character.appearance || "No definido"}</p>
                    
                </div>
            </div>
            <div className="sheet-personality-section">
                <label className="sheet-personality-label">Historia:</label>
                <p className="sheet-personality">{character.backstory || "No definido"}</p>
            </div>
        </div>
    );
}

export default SheetPersonalityPage;