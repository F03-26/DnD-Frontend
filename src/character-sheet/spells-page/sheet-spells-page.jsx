import React from "react";
import { useState, useEffect } from "react";
import SheetSpellsLevelsListPage from "./sheet-spells-levels-list-page";
import SheetSpellsListPage from "./sheet-spells-list-page";
import SheetSpellsAdd from "./sheet-spells-add";

function SheetSpellsPage({character, reloadCharacter, class_, savesOverlay, setIsLoading}) {

    const [page, setPage] = useState("Niveles de Conjuros");
    const [spells, setSpells] = useState([]);

    function orderSpells(spellsList){
        const orderedSpells = {
            cantrips: [],
            level_1: [],
            level_2: [],
            level_3: [],
            level_4: [],
            level_5: [],
            level_6: [],
            level_7: [],
            level_8: [],
            level_9: []
        };

        spellsList.forEach(spell => {
            if(spell.level === 0){
                orderedSpells.cantrips.push(spell);
            }
            else if(spell.level === 1){
                orderedSpells.level_1.push(spell);
            }
            else if(spell.level === 2){
                orderedSpells.level_2.push(spell);
            }
            else if(spell.level === 3){
                orderedSpells.level_3.push(spell);
            }
            else if(spell.level === 4){
                orderedSpells.level_4.push(spell);
            }
            else if(spell.level === 5){
                orderedSpells.level_5.push(spell);
            }
            else if(spell.level === 6){
                orderedSpells.level_6.push(spell);
            }
            else if(spell.level === 7){
                orderedSpells.level_7.push(spell);
            }
            else if(spell.level === 8){
                orderedSpells.level_8.push(spell);
            }
            else if(spell.level === 9){
                orderedSpells.level_9.push(spell);
            }
        });

        return orderedSpells;
    }

    useEffect(() => {
        if(character && character.Spells){
            const ordered = orderSpells(character.Spells);
            setSpells(ordered);
            console.log("Ordered spells:", ordered);
        }
    }, [character]);

    function acceptSpellSelection(newSpells){
        console.log("Accepted spell selection:", newSpells);
        console.log(reloadCharacter);
    }

    return(
        <>
        <div className="sheet-spells-page">
            <div className="sheet-spells-page-options">
                <button className={`sheet-spells-page-option-button${page === "Niveles de Conjuros" ? "-selected" : ""}`}
                        onClick={() => setPage("Niveles de Conjuros")}>
                    Niveles de Conjuros
                </button>
                <button className={`sheet-spells-page-option-button${page === "Lista de Conjuros" ? "-selected" : ""}`}
                        onClick={() => setPage("Lista de Conjuros")}>
                    Lista de Conjuros Preparados
                </button>
                <button className={`sheet-spells-page-option-button${page === "Cartas de Conjuros" ? "-selected" : ""}`}
                        onClick={() => setPage("Cartas de Conjuros")}>
                    Cartas de Conjuros Preparados
                </button>
                <button className={`sheet-spells-page-option-button${page === "Añadir Conjuros" ? "-selected" : ""}`}
                        onClick={() => setPage("Añadir Conjuros")}>
                    Cambiar Conjuros Preparados
                </button>
            </div>
            {class_.ClassesLevelSpells.length > 0 ?
            <div className="sheet-spells-page-content">
                {page === "Niveles de Conjuros" && 
                    <SheetSpellsLevelsListPage character={character} class_={class_}/>
                }
                {page === "Lista de Conjuros" && 
                    <SheetSpellsListPage spells={spells} view={"list"} />
                }
                {page === "Cartas de Conjuros" &&
                    <SheetSpellsListPage spells={spells} view={"grid"} />
                }
                {page == "Añadir Conjuros" &&
                    <SheetSpellsAdd character={character} class_= {class_} reloadCharcter={reloadCharacter}
                     acceptSpellSelection={acceptSpellSelection} savesOverlay={savesOverlay} setIsLoading={setIsLoading}/>
                }
            </div>
            :
            <div className="sheet-spells-page-no-spells">
                <span>La clase {character.Class.name} no usa conjuros</span>
            </div>
            }
        </div>
        </>
    )
}

export default SheetSpellsPage;