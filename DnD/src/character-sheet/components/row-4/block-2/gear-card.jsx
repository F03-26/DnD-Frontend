import axios from "axios";
import "./gear-card.css";
import { useEffect, useState } from "react";
import BigInformationBox from "../../../../common/components/big-information-box";

function GearCard({ character, gearsOverlay, reloadCharacter, savesOverlay, setIsLoading }) {

    const [currentGear, setCurrentGear] = useState(character.Gears);
    const apiUrl = import.meta.env.VITE_API_URL;

    useEffect(() => {
        setCurrentGear(character.Gears);
    }, [character]);

    function getWeight(){
        let totalWeight = 0;
        character.Gears.forEach(item => {
            totalWeight += item.weight;
        });
        return totalWeight;
    }

    async function deleteGear(gear){
        try{
            await setIsLoading(true);
            await savesOverlay(true);
            const response = await axios.delete(`${apiUrl}/charactergear/${gear.association_id}`);
            console.log("Equipo eliminado:", response.data);
            await reloadCharacter();
        }
        catch(error){
            console.log("Error deleting gear:", error);
        }
        finally{
            setIsLoading(false);
        }
    }

    function getCurrentAmount(gear){
        const foundGear = character.Gears.find(g => g.id === gear.id);
        return foundGear ? foundGear.amount : 0;
    }

    function changeAmount(gear, newAmount){
        setCurrentGear(prev => prev.map(g => g.id === gear.id ? {...g, amount: newAmount} : g));
    }

    async function submitNewAmount(gear, newAmount){
        if(newAmount !== getCurrentAmount(gear)){
            if(newAmount === 0){
                await deleteGear(gear);
                return;
            }
            await updateGear(gear, newAmount);
            return;
        }
        console.log("No changes to submit for gear:", gear);
    }

    async function updateGear(gear, newAmount) {
        try {
            await setIsLoading(true);
            await savesOverlay(true);
            const response = await axios.patch(`${apiUrl}/charactergear/${gear.association_id}`, { amount: newAmount });
            console.log("Equipo actualizado:", response.data);
            await reloadCharacter();
        } catch (error) {
            console.log("Error updating gear:", error);
        }
        finally {
            setIsLoading(false);
        }
    }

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
                    <th className="attacks-list-header">
                        <span>Eliminar</span>
                    </th>
                </tr>
                </thead>
                <tbody>
            {currentGear.map((g, index) => (
                <tr key={g.name + index} >
                    <td className="attacks-list-item names-column" >
                        <BigInformationBox item={'gear'} data={g}><span className="gear-card-item-name">{g.name}</span></BigInformationBox>
                    </td>
                    <td className="attacks-list-item weight-column">
                        <span>{g.weight} lb.</span>
                    </td>
                    <td className="attacks-list-item quantity-column">
                        <input type="number" value={g.amount} onChange={(e) => changeAmount(g, parseInt(e.target.value))} className="gear-amount-input" min={0} max={99}></input>
                    </td>
                    <td className="attacks-list-item cost-column">
                        <span>{g.cost}</span>
                    </td>
                    <td className="gear-card-item">
                        {getCurrentAmount(g) !== g.amount ? 
                        <button className="gear-card-update-button" onClick={() => submitNewAmount(g, g.amount)}>Actualizar</button>
                        :
                        <button className="gear-card-delete-button" onClick={() => deleteGear(g)}>Eliminar</button>}
                    </td>
                </tr>
            ))}
                </tbody>
            </table>
            </div>
            <br></br>
            <div className="attacks-list-buttons">
                <button type="button" className="attacks-list-add-button" onClick={() => { if (typeof gearsOverlay === 'function') gearsOverlay(true); else console.warn('gearsOverlay is not a function', gearsOverlay); }}>Añadir</button>
            </div>
        </div>
        </>
    )
}

export default GearCard;