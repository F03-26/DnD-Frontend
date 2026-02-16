import { useState } from 'react';
import './step6.css';
import Step6Assistant from './step6-assistant';
import GeneratingLoading from './generating-loading';

function Step6({character, setCharacter, setStep}){

    const [assistantOverlay, setAssistantOverlay] = useState(false);
    const [selectedField, setSelectedField] = useState('');

    const [loadingOverlay, setLoadingOverlay] = useState(false);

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

    function clickGenerate(field){
        setSelectedField(field);
        setAssistantOverlay(true);
    }

    return(
        <>
        {loadingOverlay && <GeneratingLoading />}
        {assistantOverlay && <Step6Assistant character={character} field={selectedField} setOverlay={setAssistantOverlay}
                                             setIsLoading={setLoadingOverlay} setPersonality={setPersonality} setAppearance={setAppearance}
                                             setBackstory={setBackstory}/>}
        <span className="mainpage-title">Crear Personaje</span>
        <br></br>
        <span className="mainpage-subtitle">Paso 6: Define una personalidad y apariencia a tu personaje</span>
        <br></br><br></br>

        <div className='step6'>
            <div className='step6-box'>
                <div className='step6-box-header'>
                    <span className="step6-instructions">Describe la personalidad de tu personaje:</span>
                    <button className='step6-button' onClick={() => clickGenerate('la personalidad')}>Generar con IA</button>
                </div>
                <br></br>
                <textarea className='step6-textarea' value={personality} onChange={e => setPersonality(e.target.value)}></textarea>

                <br></br><br></br>

                <br></br>
                <div className='step6-box-header'>
                    <span className="step6-instructions">Describe la apariencia de tu personaje:</span>
                    <button className='step6-button' onClick={() => clickGenerate('la apariencia')}>Generar con IA</button>
                </div>
                <br></br>
                <textarea className='step6-textarea' value={appearance} onChange={e => setAppearance(e.target.value)}></textarea>

                <br></br><br></br>

                <br></br>
                <div className='step6-box-header'>
                    <span className="step6-instructions">Describe la historia de tu personaje:</span>
                    <button className='step6-button' onClick={() => clickGenerate('la historia')}>Generar con IA</button>
                </div>
                <br></br>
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