import BigInformationBox from "../../../common/components/big-information-box";
import "./spell-selected-box.css";

function SpellSelectedBox({spell, removeSpell}) {

    return(
        <>
        <BigInformationBox item={"spell"} data={spell} >
            <button type="button" className="spell-selected-box" onClick={() => removeSpell(spell)}>
                <span className="spell-selected-box-name">{spell.name}</span>
            </button>
        </BigInformationBox>
        
        </>
    )
}

export default SpellSelectedBox;