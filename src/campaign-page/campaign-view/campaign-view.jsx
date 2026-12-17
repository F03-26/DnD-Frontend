import "./campaign-view.css";
import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import api from "../../services/api";
import { connectSocket  } from "../../services/socket";
import PlayerConnectedIcon from "../../assets/common-icons/player-connected.png"
import PlayerNotConnectedIcon from "../../assets/common-icons/player-not-connected.png"
import BackButton from "../../common/components/back-button";

function CampaignView() {

    const { id } = useParams();
    const { token } = useAuth();
    const [campaign, setCampaign] = useState({});
    const [members, setMembers] = useState([]);
    const [logs, setLogs] = useState([]);
    const [connectedPlayers, setConnectedPlayers] = useState([]);
    const [chatInput, setChatInput] = useState("");
    const lastIdRef = useRef(0);

    const socket = connectSocket(token);

    const navigate = useNavigate();

    useEffect(() => {
        async function fetchCampaign() {
            try {
                const response = await api.get(`/campaigns/${id}`);
                setCampaign(response.data);
                console.log("Fetched campaign:", response.data);
            } catch (err) {
                console.error("Error fetching campaign:", err);
            }
        }
        fetchCampaign();
    }, []);

    useEffect(() => {
        function getPlayers(){
            if(campaign.members){
                const players = campaign.members.filter((member) => member.role == "player");
                return players;
            }
            return [];
        }
        setMembers(getPlayers());
    }, [campaign]);

    useEffect(() => {
        
        function updateLogs(event){
            addLogs([event]);
            console.log("Logs:", logs);
        }

        async function updatePresence({userId, status}){
            console.log("Updating connected player", userId, status);
        }

        async function updateConnectedPlayers(players){
            await setConnectedPlayers(players.users);
            console.log("Connected players:", connectedPlayers);
        }

        socket.on('log:new', updateLogs);
        socket.on('presence:update', updatePresence);
        socket.on('presence:list', updateConnectedPlayers);

        function joinCampaign(){
            socket.emit('campaign:join', { campaignId: id }, (res) => {
                if(!res.ok){
                    return console.error(res);
                }

                socket.emit('log:history', { campaignId: id, afterId: lastIdRef.current }, (r) => {
                    if (r.ok && r.logs.length){
                        addLogs(r.logs);
                    } 
                });
            });
            console.log("Joining campaign")
        }

        const addLogs = (newLogs) => {
            setLogs((prev) => {
                const seen = new Set(prev.map((l) => l.id));
                const fresh = newLogs.filter((l) => !seen.has(l.id));
                return fresh.length ? [...prev, ...fresh] : prev;
            });

            const maxId = Math.max(...newLogs.map((l) => Number(l.id)));
            if (maxId > lastIdRef.current) lastIdRef.current = maxId;
        };

        if(socket.connected) joinCampaign();

        return () => {
            socket.emit('campaign:leave', {campaignId: id});
            socket.off('log:new', updateLogs);
            socket.off('presence:update', updatePresence);
            socket.off('connect', joinCampaign);
            console.log("Cleaning up campaign view")
        };

    }, [campaign, token]);

    function getPlayerCount(){
        if(campaign.members){
            const players = campaign.members.filter((member) => member.role == "player");
            return players.length;
        }
    }

    function isConnected(olayer){
        return connectedPlayers.includes(olayer.user_id);
    }

    function sendChatMessage(event){
        event.preventDefault();
        socket.emit('log:chat', { campaignId: id, text: chatInput, whisperToDm: false }, (res) => {
            if(!res.ok){
                console.log(res.error)
            }
        });
        setChatInput("");
    }

    return (
        <>
        <BackButton back={() => navigate("/campaigns")} />
        <div className="campaign-view">
            <h1>{campaign.name}</h1>
            <div className="campaign-view-body">
                <div className="campaign-view-players">
                    <div className="box">
                        <p>Jugadores: {getPlayerCount()} / {campaign.maxPlayers}</p>
                        <p>Jugadores Conectados: {connectedPlayers?.length} / {getPlayerCount()}</p>
                        <p>Código de Invitación: {campaign.inviteCode}</p>
                    </div>
                    <br></br>
                    <div className="campaign-view-players-list">
                    {members.map((player) => (
                        <div key={player["User.id"]} className="campaign-view-players-box">
                            <img src={isConnected(player) ? PlayerConnectedIcon : PlayerNotConnectedIcon} />
                            <p>{player["User.username"]}</p>
                        </div>
                    ))}
                    </div>
                </div>
                <div className="campaign-view-content">
                    <div className="box">
                        <p>{campaign.description}</p>
                    </div>
                    <div className="campaign-view-logs">
                        {logs.map(log => (
                            <p key={log.id}>{log.author.username}: {log.payload.text}</p>
                        ))}
                    </div>
                    <form className="campaign-view-logs-input" onSubmit={sendChatMessage}>
                        <input type="text" placeholder="Escribe un mensaje..." id="text" onChange={e => setChatInput(e.target.value) } value={chatInput}/>
                        <button type="submit">Enviar</button>
                    </form>
                </div>
            </div>
        </div>
        </>
    )};

export default CampaignView;