import api from "../services/api";
import Close from "../common/components/close-card-button"
import Loading from "../common/loading";
import { useState } from "react";

function CreateCampaignCard({ close }){

    const [isLoading, setIsLoading] = useState(false);

    async function handleCreateCampaign(event) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const campaignData = {
            name: formData.get('name'),
            description: formData.get('description'),
            maxPlayers: parseInt(formData.get('maxPlayers'), 10)
        };

        try{
            setIsLoading(true);
            const response = await api.post('/campaigns', campaignData);
            console.log("Campaign created:", response.data);
            close();
        }
        catch(err){
            console.error("Error creating campaign:", err);
        }
        finally{
            setIsLoading(false);
        }
    }

    return(
        <>
        {isLoading && <Loading />}
        <div className= "overlay">
            <Close closeCard={close} />
            <div className="create-campaign-card">
                <h1>Crear Campaña</h1>
                <form onSubmit={handleCreateCampaign}>
                    <label htmlFor="name">Nombre de la Campaña:</label><br></br>
                    <input className="campaign-name" type="text" id="name" name="name" required />
                    <br />
                    <label htmlFor="description">Descripción:</label><br></br>
                    <textarea id="description" name="description" required></textarea>
                    <br />
                    <label htmlFor="maxPlayers">Número máximo de jugadores:</label><br></br>
                    <input className="campaign-max-players" type="number" id="maxPlayers" name="maxPlayers" min="1" max="10" defaultValue="4" required />
                    <br />
                    <button type="submit" >Crear Campaña</button>
                </form>
            </div>
        </div>
        </>
    )
}

export default CreateCampaignCard;