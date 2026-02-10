import FeatBox from "../../feats-page/feats-box.jsx"

function SheetLevelsFeats({character}){

    return(
        <>
        {character.Feats.length > 0 && character.Feats.map((feat) => {
            return <FeatBox key={feat.id} feat={feat} benefitsList={feat.benefits
                    ? feat.benefits.split(";").map(s => s.trim()).filter(Boolean) : []} />
        })}
        </>
    )
}

export default SheetLevelsFeats;