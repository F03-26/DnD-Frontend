import ToolsBox from "./tools.box";

function ToolsGrid({tools, selectable=false, addTool=null, isSelected=null}) {

    return(
        <>
        <div className="tools-grid">
            {tools.map((tool, index) => (
                <ToolsBox
                    key={tool.name + index}
                    tool={tool}
                    selectable={selectable}
                    addTool={addTool}
                    isSelected={isSelected} />
            ))}
        </div>
        </>
        
    )
}

export default ToolsGrid;