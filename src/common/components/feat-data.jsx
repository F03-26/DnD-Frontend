import { useEffect, useState } from "react";

function FeatData({data}){

    const [benefits, setBenefits] = useState([]);

    useEffect(() => {

        function separateBenefits(){
            
            let b = data.benefits;
            if(data.benefits.length > 600){
                b = data.benefits.slice(0, 600) + "...(Haz click para ver más)"
            }

            const benefitsArray = b.split(";");
            
            setBenefits(benefitsArray);
        }

        separateBenefits();
    }, [data])

    return(
        <>
        <span className="info-box-title">{data.name} (Dote)</span>
        <div className="info-box-content">
            <span className="info-box-subtitle">Categoría: </span>
            <span>{data.category}</span>
        </div>
        <div className="info-box-content">
            <span className="info-box-subtitle">Prerrequisitos: </span>
            {data.prerequisite !== null ? (
                <span>{data.prerequisite}</span>
            ):(
                <span>Ninguno</span>
            )}
        </div>
        <div className="info-box-content">
            <span className="info-box-subtitle">Beneficios: </span>
        </div>
            <ul>
            {benefits.map((benefit) => (
                <li key={benefit}>
                    <span>{benefit}</span>
                </li>
            ))}
            </ul>
        
        <div className="info-box-content">
            <span className="info-box-subtitle">Repetible: </span>
            {data.repeatable ? (
                <span>Si</span>
            ):(
                <span>No</span>
            )}
        </div>
        </>
    )
}

export default FeatData;