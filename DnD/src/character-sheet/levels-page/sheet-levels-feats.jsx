import FeatBox from "../../feats-page/feats-box.jsx"
import axios from "axios"

function SheetLevelsFeats({character, setFeatsOverlay, reloadCharacter, savesOverlay, setIsLoading}){

    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000"

    async function deleteFeat(feat) {
        try{
            await setIsLoading(true);
            await savesOverlay(true);
            await axios.delete(`${apiUrl}/characterfeat/${feat.association_id}`);
            await reloadCharacter();
            await setIsLoading(false);
        }
        catch(error){
            console.error(error);
            await setIsLoading(false);
        }
    }

    function openFeatsOverlay() {
        setFeatsOverlay(true);
    }

    return(
        <>
        <div>
            <button type="button" className="sheet-levels-feats-add-button" onClick={openFeatsOverlay}>Añadir Dotes</button>
        </div>
        <br></br>
        {character.Feats.length > 0 && character.Feats.map((feat) => {
            return (
            <div>
              <FeatBox key={feat.id} feat={feat}
                    benefitsList={feat.benefits
                    ? feat.benefits.split(";").map(s => s.trim()).filter(Boolean) : []}
                    isDeletable={true} isSelectable={false} onDelete={deleteFeat} /> 
                    <br></br>
            </div>
            
            )
        })}
        </>
    )
}

export default SheetLevelsFeats;