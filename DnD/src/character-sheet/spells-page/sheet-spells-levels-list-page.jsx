import "./sheet-spells-page.css";

import { useState, useEffect } from "react";
import axios from "axios";

function SheetSpellsLevelsListPage({ character, class_ }) {

    const apiUrl = import.meta.env.VITE_API_URL;

    const [slots, setSlots] = useState([]);

    useEffect(() => {
        
        function getSlotsList(classData){
            let slotsList = [];
            if(classData){
                for(let i = 0; i < classData.ClassesLevelSpells.length; i++){
                    const levelSlots = [
                        classData.ClassesLevelSpells[i].spell_slots_1,
                        classData.ClassesLevelSpells[i].spell_slots_2,
                        classData.ClassesLevelSpells[i].spell_slots_3,
                        classData.ClassesLevelSpells[i].spell_slots_4,
                        classData.ClassesLevelSpells[i].spell_slots_5, 
                        classData.ClassesLevelSpells[i].spell_slots_6,
                        classData.ClassesLevelSpells[i].spell_slots_7, 
                        classData.ClassesLevelSpells[i].spell_slots_8,
                        classData.ClassesLevelSpells[i].spell_slots_9
                    ];
                    slotsList.push(levelSlots);
                }
                setSlots(slotsList);
            }
        }

        getSlotsList(class_);

    }, [class_]);

    const slotsHeaders = [
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9"
    ];

    return (
        <>
        <div className="sheet-spells-table-container">
                <table className="sheet-spells-table">
                    <thead>
                    <tr className="sheet-spells-table-header">
                        <th className="sheet-spells-table-header level-column">
                            <span>Nivel</span>
                        </th>
                        <th className="sheet-spells-table-header cantrips-column">
                            <span>Trucos</span>
                        </th>
                        <th className="sheet-spells-table-header prepared-spells-column">
                            <span>Conjuros Preparados</span>
                        </th>
                        {slotsHeaders.map((header) => (
                            <th className={`sheet-spells-table-header spell-slot-column`} key={header}>
                                <span>{header}</span>
                            </th>
                        ))}
                    </tr>
                    </thead>
                    <tbody className="sheet-spells-table-body">
                        {class_.ClassesLevelSpells.map((level) => (
                            <tr key={level.id} className={level.level === character.level ? "current-level-row" : ""}>
                                <td className={`sheet-spells-table-item${level.level === character.level ? "-current-level" : ""} level-column`}>
                                    <span>{level.level}</span>
                                </td>
                                <td className={`sheet-spells-table-item${level.level === character.level ? "-current-level" : ""} cantrips-column`}>
                                    <span>{level.cantrips}</span>
                                </td>
                                <td className={`sheet-spells-table-item${level.level === character.level ? "-current-level" : ""} prepared-spells-column`}>
                                    <span>{level.prepared_spells}</span>
                                </td>
                                {slots[level.level - 1] && slots[level.level - 1].map((slot, index) => (
                                    <td className={`sheet-spells-table-item${level.level === character.level ? "-current-level" : ""} spell-slot-column`}
                                     key={level.level + "slot" + index}>
                                        <span>{slot === 0 ? "-" : slot}</span>
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default SheetSpellsLevelsListPage;