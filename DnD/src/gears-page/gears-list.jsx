import "./gears-page.css";
import BigInformationBox from "../common/components/big-information-box.jsx";

function GearsList({gears}){

    return(
        <>
        <div className="spells-list">
            <table>
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Precio</th>
                        <th>Peso</th>
                    </tr>
                </thead>
                <tbody>
                    {gears.map((gear, index) => (
                        <tr key={index}>
                            <td className="gear-list-item">
                                <BigInformationBox item={"gear"} data={gear}><span>{gear.name}</span></BigInformationBox>
                            </td>
                            <td className="spells-list-item">{gear.cost}</td>
                            <td className="spells-list-item">{gear.weight}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        </>
    )
}

export default GearsList;