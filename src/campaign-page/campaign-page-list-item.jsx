import { useNavigate } from "react-router-dom";

function CampaignPageListItem({campaign}){

    const navigate = useNavigate();

    const roles = {
        'dm': 'Dungeon Master',
        'player': 'Jugador',
        'co_dm': 'Co-DM',
        'spectator': 'Espectador'
    }

    const rolesClass = {
        'dm': 'campaign-page-list-item-role-dm',
        'player': 'Jugador',
        'co_dm': 'Co-DM',
        'spectator': 'Espectador'
    }

    const state = {
        'active': 'Activa',
        'inactive': 'Inactiva',
        'finished': 'Finalizada'
    }

    function handleJoinCampaign() {
        navigate(`/campaign-view/${campaign.id}`);
    }

    return(
        <div className="campaign-page-list-item">
            <div className="campaign-page-list-item-header">
                <h2 className="campaign-page-list-item-name">{campaign.name}</h2>
                <span>Estado: {state[campaign.status]}</span>
                <span className={rolesClass[campaign.members[0].role]}>Rol: {roles[campaign.members[0].role]}</span>
                <span>{`${campaign.members.length} / ${campaign.maxPlayers}`}</span>
            </div>
            <div className="campaign-page-list-item-body">
                <p>{campaign.description}</p>
            </div>
            <div className="campaign-page-list-item-footer">
                <button className="campaign-page-list-item-button" onClick={handleJoinCampaign}>Unirse</button>
            </div>            
        </div>
    )
}

export default CampaignPageListItem;