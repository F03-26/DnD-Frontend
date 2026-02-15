import SquareButton from '../../../common/components/square-button';
import './step7.css';
import { useState, useEffect } from 'react';
import api from "../../../services/api";

import lawfulGoodIcon from '../../../assets/alignments-icons/lawful-good-icon.png';
import lawfulNeutralIcon from '../../../assets/alignments-icons/lawful-neutral-icon.png';
import lawfulEvilIcon from '../../../assets/alignments-icons/lawful-evil-icon.png';
import neutralGoodIcon from '../../../assets/alignments-icons/neutral-good-icon.png';
import neutralIcon from '../../../assets/alignments-icons/neutral-icon.png';
import neutralEvilIcon from '../../../assets/alignments-icons/neutral-evil-icon.png';
import caoticGoodIcon from '../../../assets/alignments-icons/caotic-good-icon.png';
import caoticNeutralIcon from '../../../assets/alignments-icons/caotic-neutral-icon.png';
import caoticEvilIcon from '../../../assets/alignments-icons/caotic-evil-icon.png';
import Step7Panel from './step7-panel';

function Step7({character, setCharacter, setStep}){

    const [alignments, setAlignments] = useState([{}]);
    const [selected, setSelected] = useState({});

    const [overlay, setOverlay] = useState(false);

    const apiUrl = import.meta.env.VITE_API_URL;

    useEffect(() => {

        const fetchAlignments = async() => {
            try{
                const response = await api.get(`/alignments`);
                setAlignments(response.data);
            }
            catch(error){
                console.log(`Error: ${error.message}`);
            }
        }

        fetchAlignments();
    }, []);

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

    function selectAlignment(item){
        setSelected(item);
        setOverlay(true);
    }

    return(
        <>
        {overlay && <Step7Panel setOverlay={setOverlay} img={alignmentDict[selected.name]} align={selected} character={character} setCharacter={setCharacter} setStep={setStep}/>}
        <span className="mainpage-title">Crear Personaje</span>
        <br></br>
        <span className="mainpage-subtitle">Paso 7: Escoge un alineamiento</span>
        <br></br><br></br><br></br>

        <div className='step7'>
            <div className='step7-grid'>
                {alignments.map((alignment, index) => (
                    <SquareButton title={alignment.name} img={alignmentDict[alignment.name]} action={() => selectAlignment(alignment)} key={index}/>
                ))}
            </div>
        </div>
        </>
    )
};

export default Step7;