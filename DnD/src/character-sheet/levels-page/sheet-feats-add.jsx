import FeatsGrid from "../../feats-page/feats-grid.jsx";
import axios from "axios";
import { useState, useEffect } from "react";
import "./sheet-feats-add.css";

function SheetFeatsAdd({ character, setOverlay, savesOverlay, setIsLoading, reloadCharacter }) {

    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";

    const [featsList, setFeatsList] = useState([]);

    const [selectedFeats, setSelectedFeats] = useState([]);

    useEffect(() => {
        async function fetchFeats() {
            try {
                const response = await axios.get(`${apiUrl}/feats`);
                const availableFeats = filterAvailableFeats(response.data);
                setFeatsList(availableFeats);
            } catch (error) {
                console.error("Error fetching feats:", error);
            }
        }

        fetchFeats();
    }, []);

    async function submitSelectedFeats(){
        try{
            await setOverlay(false);
            await setIsLoading(true);
            await savesOverlay(true);
            const responses = await Promise.all(
                selectedFeats.map(feat => {
                    return axios.post(`${apiUrl}/characterfeat`, {
                        character_id: character.id,
                        feat_id: feat.id
                    })
                })
            )
            await reloadCharacter();
        }
        catch(error){
            console.log(error.message);
        }
        finally{
            await setIsLoading(false);
        }
    }

    function filterAvailableFeats(feats) {
        const characterFeatIds = new Set(character.Feats.map(f => f.id));
        return feats.filter(feat => !characterFeatIds.has(feat.id));
    }

    function deSelectFeat(feat){
        const newFeatsList = selectedFeats.filter((f) => f.id !== feat.id);
        setSelectedFeats(newFeatsList);
    }

    function isSelected(feat){
        return selectedFeats.includes(feat);
    }

    function onSelect(feat){
        if(isSelected(feat)){
            deSelectFeat(feat)
        }
        else{
            setSelectedFeats(prev => [...prev, feat])
        }
    }

    function closeOverlay() {
        setOverlay(false);
    }

    return(
        <>
        <div className="overlay">
            <div className="sheet-levels-feats-add-container">
                <span className="sheet-levels-feats-add-title">Selecciona Dotes para Añadir</span>
                <span className="sheet-levels-feats-add-subtitle">Dotes seleccionadas: {selectedFeats.length}</span>
                <FeatsGrid character={character} savesOverlay={savesOverlay} setIsLoading={setIsLoading} feats={featsList}
                           isSelectable={true} onSelect={onSelect} isSelected={isSelected} />
                <div className="sheet-levels-feats-add-buttons">
                    <button type="button" className="sheet-levels-feats-add-accept" onClick={submitSelectedFeats}>Añadir</button>
                    <button type="button" className="sheet-levels-feats-add-cancel" onClick={closeOverlay}>Cancelar</button>
                </div>
            </div>    
        </div>
        </>
    )
}

export default SheetFeatsAdd;