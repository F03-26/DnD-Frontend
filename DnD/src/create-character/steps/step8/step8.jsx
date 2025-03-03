import { useState, useEffect, useRef } from "react";
import "./step8.css"

function Step8({character, setCharacter}){

    const [name, setName] = useState('');
    const [gender, setGender] = useState('Selecciona');
    const [isOpen, setIsOpen] = useState(false);
    const [errors, setErrors] = useState([]);

    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
          if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            setIsOpen(false);
          }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
      }, []);
    

    function verify(){
        let error = [];
        if(name === ''){
            error.push('Debes ingresar un nombre para tu personaje');
        }
        setErrors(error);
        return (error.length > 0);
    }

    function Accept(){
        if(!verify()){
            let c = {...character};
            c.name = name;
            c.gender = gender;
            setCharacter(c);
        }
    }

    function characterLog(){
        console.log(character);
    }

    function toggleDropdown(){
        let open = isOpen;
        setIsOpen(!open);
    }

    function selectGender(gender){
        if(gender === 'Hombre'){
            console.log('a');
        }
        else{
            console.log('b')
        }
        setGender(gender);
        setIsOpen(false);
    }

    return(
        <>
        <span className="mainpage-title">Crear Personaje</span>
        <br></br>
        <span className="mainpage-subtitle">Paso 8: Ponle nombre y cara a tu personaje</span>
        <br></br><br></br><br></br>
        <div className="step7">
            <div className="step6-box">
            <br></br>
                <span className="step6-instructions">Nombre del personaje:</span>
                <br></br><br></br>
                <input type="text" className="step8-field" value={name} onChange={e => setName(e.target.value)}/>
                <br></br><br></br>
                <span className="step6-instructions">Género del personaje:</span>
                <br></br>
                <button type="button" className="step8-gender-button" onClick={toggleDropdown} ref={dropdownRef}>{gender}</button>
                {isOpen && 
                    <div className="step8-dropdown-box" ref={dropdownRef}>
                        <button type="button" className="step8-dropdown-option" onClick={() => selectGender('Hombre')}>
                            Hombre
                        </button>
                        <br></br>
                        <button type="button" className="step8-dropdown-option" onClick={() => selectGender('Mujer')}>
                            Mujer
                        </button>
                    </div>
                }
                <br></br><br></br>
                <span className="step6-instructions">Imagen del personaje:</span>
                <br></br><br></br>
                <input type="file" style={{marginLeft: '2vw'}}/>
                <br></br><br></br>
                <span style={{color: 'red', fontSize: '3vh', marginLeft: '2vw'}}>(Aún no disponible)</span>
                <br></br><br></br><br></br>
                
                <div className="step1-panel-skilllist">
                {errors.map((error, index) => (
                    <li key={'error-' + index}>
                        <span className="step1-panel-error">{error}</span>
                    </li>
                ))}
                </div>
                <br></br>
                <div className="step8-buttons">
                    <button type="button" className="step1-panel-accept" onClick={Accept}>Crear Personaje</button>
                    <button type="button" className="step1-panel-accept" onClick={characterLog}>Personaje</button>
                </div>
                <br></br>
            </div>
            
        </div>
        
        </>
    )
}

export default Step8;