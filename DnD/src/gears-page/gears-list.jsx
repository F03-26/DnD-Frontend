import "./gears-page.css";
import BigInformationBox from "../common/components/big-information-box.jsx";

function GearsList({gears, selectable=false, addGear=null, isSelected=null, changeAmount=null}){

    return(
        <>
        <div className="gear-list">
            <table>
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Precio</th>
                        <th>Peso</th>
                        {selectable && (
                            <th>Cantidad</th>
                        )}
                    </tr>
                </thead>
                <tbody>
                    {gears.map((gear, index) => (
                        <tr key={index}>
                            <td className={isSelected && isSelected(gear) ? "gear-list-item-selected" : "gear-list-item"} onClick={selectable ? () => addGear(gear) : null}>
                                <BigInformationBox item={"gear"} data={gear}><span>{gear.name}</span></BigInformationBox>
                            </td>
                            <td className={isSelected && isSelected(gear) ? "gear-list-item-selected" : "gear-list-item"} onClick={selectable ? () => addGear(gear) : null}>{gear.cost}</td>
                            <td className={isSelected && isSelected(gear) ? "gear-list-item-selected" : "gear-list-item"} onClick={selectable ? () => addGear(gear) : null}>{gear.weight} lb.</td>
                            {selectable && (
                                <td className={isSelected && isSelected(gear) ? "gear-list-item-selected" : "gear-list-item"}>
                                    <input type="number" value={gear.amount} className="gear-amount-input" onChange={(e) => changeAmount(gear, e.target.value)} min={0} max={99}></input>
                                </td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        </>
    )
}

export default GearsList;