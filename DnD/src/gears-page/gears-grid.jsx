import GearsBox from "./gears-box";

function GearsGrid({gears}){

    return (
        <div className="gears-grid">
            {gears.map((gear, index) => (
                <GearsBox key={index} gear={gear} />
            ))}
        </div>
    );
}

export default GearsGrid;