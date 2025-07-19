import axios from "axios";
import "./gear-card.css";
import { useEffect, useState } from "react";
import BigInformationBox from "../../../../common/components/big-information-box";

function GearCard({character}){

    const [gear, setGear] = useState(character.Gears);
    const apiUrl = import.meta.env.VITE_API_URL;

    function getWeight(){
        let totalWeight = 0;
        gear.forEach(item => {
            totalWeight += item.weight;
        });
        return totalWeight;
    }

    useEffect(() => {

        async function setBundles(){
            for(let i = 0; i < gear.length; i++){
                let g = await fetchGear(gear[i].id);
                if(g.bundle.length > 0){
                    let gears = [...gear];
                    gears.splice(i, 1);
                    setGear(gears.concat(g.bundle));
                }
            }
        }

        async function fetchGear(id) {
            try{
                const response = await axios.get(`${apiUrl}/gears/${id}`);
                return response.data;
            }
            catch(error) {
                console.error("Error fetching gear:", error);
                return null;
            }
        }

        setBundles();

    }, []);

    return (
        <>
        <div className="gear-card-content">
            <span className="gear-card-title">Equipo</span>
            <span className="gear-card-subtitle">Peso total: {getWeight()} / {character.strength.score * 15} lb</span>
            <div className="gear-card-table-container">
            <table className="attacks-table">
                <thead>
                <tr className="attacks-list-header">
                    <th className="attacks-list-header">
                        <span>Nombre</span>
                    </th>
                    <th className="attacks-list-header ">
                        <span>Peso</span>
                    </th>
                    <th className="attacks-list-header">
                        <span>Cantidad</span>
                    </th>
                    <th className="attacks-list-header">
                        <span>Costo</span>
                    </th>
                </tr>
                </thead>
                <tbody>
            {gear.map((g, index) => (
                <tr key={g.name + index} >
                    <td className="attacks-list-item">
                        <BigInformationBox item={'gear'} data={g}><span className="gear-card-item-name">{g.name}</span></BigInformationBox>
                    </td>
                    <td className="attacks-list-item">
                        <span>{g.weight} lb.</span>
                    </td>
                    <td className="attacks-list-item">
                        <span>{1}</span>
                    </td>
                    <td className="attacks-list-item">
                        <span>{g.cost}</span>
                    </td>
                </tr>
            ))}
                </tbody>
            </table>
            </div>
            <br></br>
            <div className="attacks-card-notes">
                <span className="attacks-card-textarea-title">Notas</span>
                <textarea className="attacks-card-textarea"></textarea>
            </div>
        </div>
        </>
    )
}

export default GearCard;