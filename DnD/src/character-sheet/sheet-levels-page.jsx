import { useState, useEffect } from "react"
import axios from "axios";
import "./sheet-levels-page.css";

function SheetLevelsPage({character, setCharacter, class_}){

    const apiUrl = import.meta.env.VITE_API_URL;
    const [classFeaturesList, setClassFeaturesList] = useState([]);
    const [classFeaturesValuesList, setClassFeaturesValuesList] = useState([]);

    useEffect(() => {

        function createClassFeaturesList(class_){
            let featuresList = [];
            if(class_.feature_1){
                featuresList.push(class_.feature_1);
            }
            if(class_.feature_2){
                featuresList.push(class_.feature_2);
            }
            if(class_.feature_3){
                featuresList.push(class_.feature_3);
            }

            setClassFeaturesList(featuresList);
        }

    }, []);

    function createClassFeaturesValuesList(index){
            let featuresValuesList = [];
            if(class_.ClassFeatureValues[index].feature_1){
                featuresValuesList.push(class_.ClassFeatureValues[index].feature_1);
            }
            if(class_.ClassFeatureValues[index].feature_2){
                featuresValuesList.push(class_.ClassFeatureValues[index].feature_2);
            }
            if(class_.ClassFeatureValues[index].feature_3){
                featuresValuesList.push(class_.ClassFeatureValues[index].feature_3);
            }

            return featuresValuesList;
        }

    return(
        <>
            <div className="sheet-class-table-container">
                <table className="sheet-class-table">
                    <thead>
                    <tr className="sheet-class-table-header">
                        <th className="sheet-class-table-header level-column">
                            <span>Nivel</span>
                        </th>
                        <th className="sheet-class-table-header proficiency-bonus-column">
                            <span>Bonificador por Competencia</span>
                        </th>
                        {classFeaturesList.map((feature, index) => (
                            <th className={`sheet-class-table-header feature-1-column`} key={index}>
                                <span>{feature}</span>
                            </th>
                        ))}
                    </tr>
                    </thead>
                    <tbody className="sheet-class-table-body">
                        {class_.ClassFeatureValues.map((level) => (
                            <tr key={level.id} className={level.level === character.level ? "current-level-row" : ""}>
                                <td className={`sheet-class-table-item${level.level === character.level ? "-current-level" : ""} level-column`}>
                                    <span>{level.level}</span>
                                </td>
                                <td className={`sheet-class-table-item${level.level === character.level ? "-current-level" : ""} proficiency-bonus-column`}>
                                    <span>{"+" + level.proficiency_bonus}</span>
                                </td>
                                {classFeaturesList.map((feature, index) => (
                                    <td className={`sheet-class-table-item${level.level === character.level ? "-current-level" : ""} feature-1-column`} key={feature + index}>
                                        <span>{createClassFeaturesValuesList(level.level - 1)[index]}</span>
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

export default SheetLevelsPage;