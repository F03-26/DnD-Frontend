import React from "react";
import SpellsList from "../spells-page/spells-grid";

function SheetSpellsListPage({character}) {

    return(
        <>
        <span className="mainpage-title">Conjuros</span>
        <SpellsList spells={character.Spells} />
        </>
    )
}

export default SheetSpellsListPage;