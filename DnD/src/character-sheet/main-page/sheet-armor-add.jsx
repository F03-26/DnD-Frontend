import "./sheet-armor-add.css";
import axios from "axios";
import { useState, useEffect } from "react";
import ArmorList from "../../armor-page/armor-list.jsx";

function SheetArmorAdd({character, reloadCharacter, armorOverlay, savesOverlay, setIsLoading}){

    const apiUrl = import.meta.env.VITE_API_URL;

    const [armors, setArmors] = useState([]);
    const [selectedArmor, setSelectedArmor] = useState(character.Armors[0] || null);

    useEffect(() => {
        function fetchArmors(){
            const config = {
                method: 'GET',
                url: `${apiUrl}/armor/`,
            }
            axios(config).then(response => {
                console.log(response.data);
                const armorsList = response.data.filter((armor) => armor.name !== "Escudo");
                setArmors(armorsList);
            }).catch(error => {
                console.error(error);
            })
        }

        fetchArmors();
    }, []);

    async function submitSelectedArmor(){
        try{
            const response = await axios.post(`${apiUrl}/characterarmor/`, {
                armor_id: selectedArmor.id,
                character_id: character.id
            });
            console.log(response.data);
            reloadCharacter();
            armorOverlay(false);
        }
        catch(error){
            console.error(error);
        }
    }

    async function deletePreviousArmor(){
        try{
            const response = await axios.delete(`${apiUrl}/characterarmor/${character.Armors[0].association_id}`);
            console.log(response.data);
        }
        catch(error){
            console.error(error);
        }
    }

    async function handleAccept() {
        await armorOverlay(false);
        await savesOverlay(true);
        await setIsLoading(true);
        if(selectedArmor.id === character.Armors[0]?.id){
            await setIsLoading(false);
            return;
        }
        if(character.Armors.length > 0){
            await deletePreviousArmor();
        }

        await submitSelectedArmor();
        await reloadCharacter();
        await setIsLoading(false);
    }

    return (
        <div className="overlay">
            <div className="sheet-armor-add">
                <span className="sheet-armor-add-title">Selecciona una Armadura para Llevar</span>
                <br></br>
                <ArmorList armors={armors} selectable={true} onSelect={setSelectedArmor} selectedArmor={selectedArmor} />
                <div className="sheet-weapons-buttons">
                    <button className="sheet-weapons-add-accept" onClick={handleAccept}>Aceptar</button>
                    <button className="sheet-weapons-add-cancel" onClick={() => armorOverlay(false)} >Cancelar</button>
                </div>
            </div>
        </div>
    );
}

export default SheetArmorAdd;