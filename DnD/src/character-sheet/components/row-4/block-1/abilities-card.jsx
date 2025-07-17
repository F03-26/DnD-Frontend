import "./abilities-card.css";
import { useEffect, useState } from 'react';
import axios from 'axios';

import strengthIcon from "../../../../assets/abilities-icons/strength-icon.png";
import dexterityIcon from "../../../../assets/abilities-icons/dexterity-icon.png";
import constitutionIcon from "../../../../assets/abilities-icons/constitution-icon.png";
import inteligenceIcon from "../../../../assets/abilities-icons/inteligence-icon.png";
import wisdomIcon from "../../../../assets/abilities-icons/wisdom-icon.png";
import charismaIcon from "../../../../assets/abilities-icons/charisma-icon.png";
import InformationBox from "../../../../common/components/information-box";

function AbilitiesCard({ character }){

    const [abilities, setAbilities] = useState([{}]);
    const [abilitiesProficiency, setAbilitiesProficiency] = useState([
        false, false, false, false, false, false,
        false, false, false, false, false, false,
        false, false, false, false, false, false
    ]);

    const apiUrl = import.meta.env.VITE_API_URL;

    useEffect(() => {

        const config = {
            'method': 'GET',
            'url': `${apiUrl}/abilities/`,
        }

        axios(config).then(response => {
            setAbilities(response.data);
        }).catch(error => {
            console.error(error);
        })

    }, [])

    useEffect(() => {

        let newAbilitiesProficiency = [...abilitiesProficiency];
        for (let i = 0; i < abilities.length; i++) {
            for (let j = 0; j < character.profs.length; j++) {
                if(abilities[i].name === character.profs[j].data){
                    newAbilitiesProficiency[i] = true;
                }
            }
        }
        setAbilitiesProficiency(newAbilitiesProficiency);

    }, [abilities]);

    const iconDict = {
            1: strengthIcon,
            2: dexterityIcon,
            3: constitutionIcon,
            4: inteligenceIcon,
            5: wisdomIcon,
            6: charismaIcon
        }

    return (
        <>
        <div className="abilities-card-content">
            <span className="abilities-card-title">Habilidades</span>
            {abilities.map((ability, index) => (
                <div className="abilities-list-item" key={index}>
                    <div className={`abilities-bonus-box${abilitiesProficiency[index] ? "-filled" : ""}`} />
                    <span>{`+${abilitiesProficiency[index] ? character.proficiency_bonus : 0}`}</span>
                    <img src={iconDict[ability?.ability_id]} alt={ability?.ability_id} className="abilities-icon" />
                    <InformationBox text={ability.description}><span>{ability?.name}</span></InformationBox>
                </div>
            ))}
        </div>
        </>
    )
}

export default AbilitiesCard;