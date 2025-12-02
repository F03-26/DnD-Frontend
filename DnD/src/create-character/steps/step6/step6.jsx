import { useEffect, useState } from 'react';
import axios from 'axios';
import './step6.css';
import Step6Assistant from './step6-assistant';

function Step6({character, setCharacter, setStep}){

    const [personality, setPersonality] = useState('');
    const [appearance, setAppearance] = useState('');
    const [backstory, setBackstory] = useState('');

    function Accept(){
        let c = {...character};
        c.personality = personality;
        c.appearance = appearance;
        c.backstory = backstory;
        setCharacter(c);
        setStep(7);
    }

    return(
        <>
        <span className="mainpage-title">Crear Personaje</span>
        <br></br>
        <span className="mainpage-subtitle">Paso 6: Define una personalidad y apariencia a tu personaje</span>
        <br></br><br></br>

        <div className='step6'>
            <div className='step6-box'>
                <br></br>
                <span className="step6-instructions">Describe la personalidad de tu personaje:</span>
                <br></br><br></br>
                <textarea className='step6-textarea' value={personality} onChange={e => setPersonality(e.target.value)}></textarea>

                <br></br><br></br>

                <br></br>
                <span className="step6-instructions">Describe la apariencia de tu personaje:</span>
                <br></br><br></br>
                <textarea className='step6-textarea' value={appearance} onChange={e => setAppearance(e.target.value)}></textarea>

                <br></br><br></br>

                <br></br>
                <span className="step6-instructions">Describe la historia de tu personaje:</span>
                <br></br><br></br>
                <textarea className='step6-textarea' value={backstory} onChange={e => setBackstory(e.target.value)}></textarea>


                <br></br><br></br>

            </div>
        </div>
        <br></br><br></br>
        <div className='step6'>
            <button type="button" className="step1-panel-accept" onClick={Accept}>Aceptar</button>
        </div>
        </>
    )
}

export default Step6;