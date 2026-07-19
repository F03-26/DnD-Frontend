import { useState, useEffect } from "react";
import "./sheet-tools-add.css";
import ListView from "../../assets/common-icons/list-view.png";
import GridView from "../../assets/common-icons/grid-view.png";
import ToolsList from "../../tools-page/tools-list";
import ToolsGrid from "../../tools-page/tools-grid";
import api from "../../services/api";

function SheetToolsAdd({ character, toolsOverlay, reloadCharacter, savesOverlay, setIsLoading }) {

    const [tools, setTools] = useState([]);
    const [selectedTools, setSelectedTools] = useState([]);
    const [filteredTools, setFilteredTools] = useState([]);
    const [view, setView] = useState("grid");

    useEffect(() => {

        async function fetchTools(){
            try{
                const response = await api.get(`/tools`);
                filterTools(response.data);
            }
            catch(error){
                console.log(error.message);
            }
        }

        function filterTools(toolsArray){
            const filteredTools = toolsArray.filter((tool) => isToolInCharacter(tool));
            setTools(filteredTools);
            setFilteredTools(filteredTools);
        }

        function isToolInCharacter(tool){
            for(let j = 0; j < character.Tools.length; j++){
                if(tool.id === character.Tools[j].id){
                    return false;
                }
            }
            return true;
        }

        fetchTools();
    }, []);

    async function submitSelectedTools(){
        try{
            await toolsOverlay(false);
            await savesOverlay(true);
            await setIsLoading(true);
            const responses = await Promise.all(
            selectedTools.map(tool => {
                const config = {
                    method: 'POST',
                    url: `/charactertool`,
                    data: {character_id: character.id, tool_id: tool.id}
                };
                return api(config);
            }));
            await reloadCharacter();
        }
        catch(error){
            console.log(error.message);
        }
        finally{
            await setIsLoading(false);
        }
    }

    function isSelected(tool){
        return selectedTools.some(selectedTool => selectedTool.id === tool.id);
    }

    function toggleSelect(tool){
        if(isSelected(tool)){
            setSelectedTools(selectedTools.filter(selectedTool => selectedTool.id !== tool.id));
        }
        else{
            setSelectedTools([...selectedTools, tool]);
        }
    }

    return (
        <>
        <div className="overlay">
            <div className="sheet-tools-add">
                <span className="sheet-tools-add-title">Agregar herramientas</span>
                <div className="spells-page-view-buttons-container">
                    <button onClick={() => setView("list")} className="spells-page-view-buttons"><img src={ListView}/></button>
                    <button onClick={() => setView("grid")} className="spells-page-view-buttons"><img src={GridView}/></button>
                </div>
                <br></br>
                <div className="sheet-tools-add-list">
                {view === "list" ? (
                    <ToolsList tools={filteredTools} addTool={toggleSelect} isSelected={isSelected} selectable={true}/>)
                    :
                    (<ToolsGrid tools={filteredTools} addTool={toggleSelect} isSelected={isSelected} selectable={true}/>
                )}
                </div>
                <br></br>
                <div className="sheet-tools-buttons">
                    <button className="sheet-tools-add-accept" onClick={submitSelectedTools}>Añadir Herramientas</button>
                    <button className="sheet-tools-add-cancel" onClick={() => toolsOverlay(false)} >Cancelar</button>
                </div>
            </div>
        </div>
        </>
    )
}

export default SheetToolsAdd;