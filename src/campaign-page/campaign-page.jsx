import "./campaign-page.css";
import JoinCampaignIcon from "../assets/common-icons/join-icon.png";
import CreateCampaignIcon from "../assets/common-icons/create-icon.png";

import CreateCampaignCard from "./create-campaign-card";
import JoinCampaignCard from "./join-campaign-card";
import CampaignPageListItem from "./campaign-page-list-item";
import { useState, useEffect } from "react";
import api from "../services/api";

function CampaignPage(){

    const [createCampaignModalOpen, setCreateCampaignModalOpen] = useState(false);
    const [joinCampaignModalOpen, setJoinCampaignModalOpen] = useState(false);
    const [campaigns, setCampaigns] = useState([]);

    useEffect(() => {

        async function fetchCampaigns() {
            try{
                const response = await api.get('/campaigns/member/all');
                setCampaigns(response.data);
                console.log("Fetched campaigns:", response.data);
            }
            catch(err){
                console.error("Error fetching campaigns:", err);
            }
        }

        fetchCampaigns();
    }, []);

    return(
        <>
        {createCampaignModalOpen && <CreateCampaignCard close={() => setCreateCampaignModalOpen(false)}/>}
        {joinCampaignModalOpen && <JoinCampaignCard close={() => setJoinCampaignModalOpen(false)}/>}
        <div className="campaign-page">
            <span className="campaign-page-title">Campañas</span>
            <div className="campaign-page-buttons-container">
                <button className="campaign-page-button" onClick={() => setCreateCampaignModalOpen(true)}>
                    <img src={CreateCampaignIcon} alt="Crear Campaña" />
                    <span>Crear Campaña</span>
                </button>
                <button className="campaign-page-button" onClick={() => setJoinCampaignModalOpen(true)}>
                    <img src={JoinCampaignIcon} alt="Unirse a Campaña" />
                    <span>Unirse a Campaña</span>
                </button>
            </div>
            <li className="campaign-page-list">
                {campaigns.map(campaign => (
                    <CampaignPageListItem key={campaign.id} campaign={campaign} />
                ))}
            </li>
        </div>
        
        </>
    )
}

export default CampaignPage;