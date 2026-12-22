import api from "../services/api"; 
import Close from "../common/components/close-card-button"
import Loading from "../common/loading";
import { useState } from "react";
import { useAuth } from "../auth/AuthContext"; 

function JoinCampaignCard({ close }){

    const { id } = useAuth();
    const [isLoading, setIsLoading] = useState(false);

    async function handleJoinCampaign(event){
        event.preventDefault();
        const formData = new FormData(event.target);
        const code = formData.get('code');
        try{
            setIsLoading(true);
            await api.post('/campaignmembers/join/player', {
                code,
                user_id: id
            });
        }
        catch(error){
            console.log(error.response?.data);
        }
        finally{
            setIsLoading(false);
            close();
        }
    }

    return(
        <>
        {isLoading && <Loading />}
        <div className= "overlay">
            <Close closeCard={close} />
            <div className="create-campaign-card">
                <h1>Unirse a una Campaña</h1>
                <form onSubmit={handleJoinCampaign}>
                    <label htmlFor="code">Código de la Campaña:</label><br></br>
                    <input className="campaign-name" type="text" id="code" name="code" required maxLength={8}/>
                    <br />
                    <button type="submit" >Unirse a la Campaña</button>
                </form>
            </div>
        </div>
        </>
    )
}

export default JoinCampaignCard;