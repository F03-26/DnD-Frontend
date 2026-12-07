import "./tools-page.css";

function ToolsBox({ tool, selectable, addTool=null, isSelected=null }) {

    function formatCraft(craft){
        if(craft === null || craft === undefined || craft === ""){
            return "-";
        }

        return craft.split(",").map(part => part.trim()).join("\n");
    }

    return (
        <>
        <div className={"tool-box" + (isSelected && isSelected(tool) ? "-selected" : "")}>
            <span className="tool-name">{tool.name}</span>
            <div><span className="tool-category">Profesión:</span> {tool.profesion}</div>
            <div><span className="tool-category">Característica: </span>{tool.Ability?.type}</div>
            <div><span className="tool-category">Fabricación: </span></div>
            {tool.craft && <ul className="tool-craft-list">
                {formatCraft(tool.craft).split("\n").map((part, index) => (
                    <li key={index}>{part}</li>
                ))}
            </ul>}
            {tool.craft === null && <span>-</span>}
            <div><span className="tool-category">Utilidad:</span> {tool.utilize}</div>
            <div><span className="tool-category">Costo:</span> {tool.cost}</div>
            <div><span className="tool-category">Peso:</span> {tool.weight} lb.</div>
            
            <br></br>
            <span className="tool-info">{tool.description}</span>
            {selectable &&
                <>
                    <br></br>
                    <button className={isSelected && isSelected(tool) ? "tool-box-deselect-button" : "tool-box-select-button"} onClick={() => addTool(tool)}>{isSelected && isSelected(tool) ? "Quitar Herramienta" : "Seleccionar Herramienta"}</button>
                </>
            }
        </div>
        </>
    )
}

export default ToolsBox