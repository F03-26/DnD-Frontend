import React from "react";
import SpellsList from "../../spells-page/spells-list";
import SpellsGrid from "../../spells-page/spells-grid";
import { useState, useEffect } from "react";

function SheetSpellsListPage({spells, view}) {

    const [orderedSpells, setOrderedSpells] = useState([]);

    useEffect(() => {

        setOrderedSpells(spells);

    }, []);

    return(
        <>
        {view === "grid" &&
                (orderedSpells.cantrips && orderedSpells.cantrips.length > 0) && 
                (
                    <div>
                        <span className="sheet-spells-subtitle">Trucos</span>
                        <SpellsGrid spells={orderedSpells.cantrips} />
                    </div>
                )}
        {view === "grid" && (orderedSpells.level_1 && orderedSpells.level_1.length > 0) && 
                (
                    <div>
                        <span className="sheet-spells-subtitle">Conjuros de Nivel 1</span>
                        <SpellsGrid spells={orderedSpells.level_1} />
                    </div>
                )}
        {view === "grid" && (orderedSpells.level_2 && orderedSpells.level_2.length > 0) && 
                (
                    <div>
                        <span className="sheet-spells-subtitle">Conjuros de Nivel 2</span>
                        <SpellsGrid spells={orderedSpells.level_2} />
                    </div>
                )}
        {view === "grid" && (orderedSpells.level_3 && orderedSpells.level_3.length > 0) && 
                (
                    <div>
                        <span className="sheet-spells-subtitle">Conjuros de Nivel 3</span>
                        <SpellsGrid spells={orderedSpells.level_3} />
                    </div>
                )
        }
        {view === "list" && (orderedSpells.cantrips && orderedSpells.cantrips.length > 0) &&
            (
                <div>
                    <span className="sheet-spells-subtitle">Trucos</span>
                    <SpellsList spells={orderedSpells.cantrips? orderedSpells.cantrips : []} />
                </div>
            )
        }
        {view === "list" && (orderedSpells.level_1 && orderedSpells.level_1.length > 0) &&
            (
                <div>
                    <span className="sheet-spells-subtitle">Conjuros de Nivel 1</span>
                    <SpellsList spells={orderedSpells.level_1? orderedSpells.level_1 : []} />
                </div>
            )
        }
        {view === "list" && (orderedSpells.level_2 && orderedSpells.level_2.length > 0) &&
            (
                <div>
                    <span className="sheet-spells-subtitle">Conjuros de Nivel 2</span>
                    <SpellsList spells={orderedSpells.level_2? orderedSpells.level_2 : []} />
                </div>
            )
        }
        {view === "list" && (orderedSpells.level_3 && orderedSpells.level_3.length > 0) &&
            (
                <div>
                    <span className="sheet-spells-subtitle">Conjuros de Nivel 3</span>
                    <SpellsList spells={orderedSpells.level_3? orderedSpells.level_3 : []} />
                </div>
            )
        } 
        </>
        
    )
}

export default SheetSpellsListPage;