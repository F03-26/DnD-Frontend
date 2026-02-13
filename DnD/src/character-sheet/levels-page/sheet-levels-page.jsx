import { useState, useEffect } from "react"
import axios from "axios";
import "./sheet-levels-page.css";
import SheetLevelsTable from "./sheet-levels-table";
import SheetLevelsFeatures from "./sheet-levels-features";
import SheetLevelsFeats from "./sheet-levels-feats";
import SheetLevelsTraits from "./sheet-levels-traits";
import SheetFeatsAdd from "./sheet-feats-add";

function SheetLevelsPage({character, class_, reloadCharacter, savesOverlay, setIsLoading}){

    const [classFeaturesList, setClassFeaturesList] = useState([]);
    const [classFeaturesValuesList, setClassFeaturesValuesList] = useState([]);
    const [page, setPage] = useState("Bonificadores por Competencia");
    const [featsOverlay, setFeatsOverlay] = useState(false);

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
        {featsOverlay && <SheetFeatsAdd character={character} setOverlay={setFeatsOverlay} savesOverlay={savesOverlay}
                                        setIsLoading={setIsLoading} reloadCharacter={reloadCharacter}/>}
        <div className="sheet-levels-page">
            <div className="sheet-levels-page-options">
                <button className={`sheet-spells-page-option-button${page === "Bonificadores por Competencia" ? "-selected" : ""}`}
                        onClick={() => setPage("Bonificadores por Competencia")}>
                    Bonificadores por Competencia
                </button>
                <button className={`sheet-spells-page-option-button${page === "Rasgos de Clase" ? "-selected" : ""}`}
                        onClick={() => setPage("Rasgos de Clase")}>
                    Rasgos de Clase
                </button>
                <button className={`sheet-spells-page-option-button${page === "Dotes" ? "-selected" : ""}`}
                        onClick={() => setPage("Dotes")}>
                    Dotes
                </button>
                <button className={`sheet-spells-page-option-button${page === "Atributos de Especie" ? "-selected" : ""}`}
                        onClick={() => setPage("Atributos de Especie")}>
                    Atributos de Especie
                </button>

            </div>
            <div className="sheet-levels-page-content">
                {page === "Bonificadores por Competencia" &&
                    <SheetLevelsTable character={character} classFeaturesList={classFeaturesList} createClassFeaturesValuesList={createClassFeaturesValuesList} class_={class_}/>
                }
                {page === "Rasgos de Clase" &&
                    <SheetLevelsFeatures character={character} classFeaturesList={classFeaturesList} createClassFeaturesValuesList={createClassFeaturesValuesList} class_={class_}/>
                }
                {page === "Dotes" &&
                    <SheetLevelsFeats character={character} setFeatsOverlay={setFeatsOverlay} reloadCharacter={reloadCharacter} savesOverlay={savesOverlay} setIsLoading={setIsLoading}/>
                }
                {page === "Atributos de Especie" &&
                    <SheetLevelsTraits character={character} />
                }
            </div>
            
        </div>
            
        </>
    )
}

export default SheetLevelsPage;