import "./saving-throws.css";
import { useEffect, useState } from "react";    

function SavingThrows({character, SetCharacter}){

    const [success, setSuccess] = useState(0);
    const [failure, setFailure] = useState(0);

    const [successMarks, setSuccessMarks] = useState([false, false, false]);
    const [failureMarks, setFailureMarks] = useState([false, false, false]);

    function activateSuccessMarks(index) {
        const newSuccessMarks = [...successMarks];
        for (let i = 0; i < index + 1; i++) {
            newSuccessMarks[i] = true;
        }
        setSuccessMarks(newSuccessMarks);
    }

    function deactivateSuccessMarks(index) {
        const newSuccessMarks = [false, false, false];
        setSuccessMarks(newSuccessMarks);
    }

    function activateFailureMarks(index) {
        const newFailureMarks = [...failureMarks];
        for (let i = 0; i < index + 1; i++) {
            newFailureMarks[i] = true;
        }
        setFailureMarks(newFailureMarks);
    }

    function deactivateFailureMarks(index) {
        const newFailureMarks = [false, false, false];
        setFailureMarks(newFailureMarks);
    }

    function handleSuccessClick(index) {
        if( index + 1 != success) {
            setSuccess(index + 1);
        }
        else {
            setSuccess(0);
        }
    }

    function handleFailureClick(index) {
        if( index + 1 != failure) {
            setFailure(index + 1);
        }
        else {
            setFailure(0);
        }
    }

    return(
        <>
        <div className="saving-card-sheet">
            <div className="card-name-2">
                <span className="card-name-small-text">Tiradas de Salvación</span>
            </div>
            <div className="saving-throws-container">
                <div className="success-container" >
                    {successMarks.map((mark, index) => (
                        <div key={index} className={`success`} 
                        onMouseEnter={() => activateSuccessMarks(index)} 
                        onMouseLeave={() => deactivateSuccessMarks(index)}
                        onClick={() => handleSuccessClick(index)}>
                            {mark && success < index + 1 && <span className="mark-text-faded">X</span>}
                            {success > index && <span className="mark-text">X</span>}
                        </div>
                    ))}
                </div>
                <span>Éxitos</span>
                <div className="success-container">
                    {failureMarks.map((mark, index) => (
                        <div key={index} className={`failure`}
                        onMouseEnter={() => activateFailureMarks(index)} 
                        onMouseLeave={() => deactivateFailureMarks(index)}
                        onClick={() => handleFailureClick(index)}>
                            {mark && failure < index + 1 && <span className="mark-text-faded">X</span>}
                            {failure > index && <span className="mark-text">X</span>}
                        </div>
                    ))}
                </div>
                <span>Fracasos</span>
            </div>
        </div>
        </>
    )
}

export default SavingThrows;