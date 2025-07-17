import { useEffect, useState } from "react";
import axios from "axios";
import "./step4.css";
import Step4Language from "./step4-language";
import SmallFeatureDisplay from "../../../common/components/small-feature-display";

function Step4({character, setCharacter, setStep}){

    const [languages, setLanguages] = useState([]);
    const [selected, setSelected] = useState([]);
    const [overlay, setOverlay] = useState(false);

    const apiUrl = import.meta.env.VITE_API_URL;

    useEffect(() => {

        const fetchLanguages = async() => {
            try{
                const response = await axios.get(`${apiUrl}/languages/common`);
                const validLanguages = response.data.filter((_, i) => i !== 0);
                setLanguages(validLanguages);
            }
            catch(error){
                console.log(`Error: ${error.message}`);
            }
        }

        fetchLanguages();
    }, []);

    function Log(){
        console.log(languages);
    }

    function changeSelected(item){
        let s = [...selected];
        if(s.includes(item)){
            const newS = s.filter((a) => a !== item);
            setSelected(newS);
        }
        else if(s.length < 2){
            s.push(item);
            setSelected(s);
        }
    }

    function handleLanguges(list){
        let array = [];
        for(let i = 0; i < languages.length; i++){
            for(let j = 0; j < 2; j++){
                if(languages[i].name === list[j]){
                    array.push(languages[i]);
                }
            }
        }
        return array;
    }

    function Accept(){
        setCharacter({...character, languages: handleLanguges(selected)});
        setStep(5);
    }

    return(
        <>
        <span className="mainpage-title">Crear Personaje</span>
        <br></br>
        <span className="mainpage-subtitle">Paso 4: Escoge 2 lenguajes</span>
        <br></br><br></br>
        <div className="step4">
            <div className="step4-selected">
                {selected.map((select) => (
                    <SmallFeatureDisplay name={select} key={select}/>
                ))}
            </div>
            <br></br>
            <div className="step4-selected">
                <button type="button" className="step4-panel-accept" onClick={Accept} disabled={selected.length < 2}>Aceptar</button>
            </div>
            <br></br>
            <div className="step2-ability-box">
            <br></br><br></br>
                {languages.map((language) => (
                    <div className="step2-buttons" key={language.id}>
                        <Step4Language info={language} setOverlay={setOverlay} changeSelected={changeSelected} selected={selected}/>
                        <br></br>
                    </div>
                ))}
            <br></br><br></br>
            </div>
            
        </div>
        </>
    )
}

export default Step4;