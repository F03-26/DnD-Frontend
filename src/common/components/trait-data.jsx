import { useEffect, useState } from "react";
import "./information-box.css"

function TraitData({data}){

    const [description, setDescription] = useState(data.description.split(';'));
    const [list, setList] = useState([]);

    useEffect(() => {

        function handleList(){
            let l = [];
            for(let i = 0; i < description.length; i++){
                if(i !== 0){
                    l.push(description[i]);
                }
            }
            setList(l);
        }

        handleList();
    }, [description]);

    return(
        <>
        <span className="info-box-title">{data.name} (Atributo)</span>
        <br></br>
        <div className="info-box-content">
            <span className="info-box-text">{description[0]}</span>
            
        </div>
        {description.length > 1 && 
            <ul>
                {list.map((text) => (
                    <li key={text}>
                        <span>{text}</span>
                    </li>
                ))} 
            </ul>
        }
        </>
    )
}

export default TraitData;