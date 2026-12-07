import { useState, useEffect, useRef } from "react";
import "./step8.css";
import api from "../../../services/api";
import { useNavigate } from "react-router-dom";
import SavePopUp from "../../../character-sheet/components/save-pop-up";
import CharacterImageInput from "./character-image-upload";

function Step8({character}){

    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [gender, setGender] = useState('Selecciona');
    const [imageFile, setImageFile] = useState(null);
    const [isOpen, setIsOpen] = useState(false);
    const [errors, setErrors] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const [userId, setUserId] = useState(0);
    const [characterId, setCharacterId] = useState(0);

    const dropdownRef = useRef(null);

    useEffect(() => {
        setUserId(localStorage.getItem('id'));

        const handleClickOutside = (event) => {
          if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            setIsOpen(false);
          }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
      }, []);

    useEffect(() => {

        async function createCharacterAttributes(){
            if(characterId != 0){
                await setIsLoading(true);
                await createArmor();
                await createWeapons();
                await createGear();
                await createFeats();
                await createSpells();
                await createTools();
                await createTraits();
                await createLanguages();
                await createProfs();
                await setIsLoading(false);
                navigate(`/character-sheet/${characterId}`);
            }
        }

        createCharacterAttributes();
    }, [characterId]);

    function verify(){
        let error = [];
        if(name === ''){
            error.push('Debes ingresar un nombre para tu personaje');
        }
        setErrors(error);
        return (error.length > 0);
    }

    function Accept(){
        if(!verify()){
            let c = {...character};
            c.name = name;
            c.gender = gender;
            createCharacter(name, gender);
        }
    }

    function characterLog(){
        console.log(character);
    }

    function toggleDropdown(){
        let open = isOpen;
        setIsOpen(!open);
    }

    function selectGender(gender){
        if(gender === 'Hombre'){
            console.log('a');
        }
        else{
            console.log('b')
        }
        setGender(gender);
        setIsOpen(false);
    }

    async function fetchGear(id) {
        try{
            const response = await api.get(`/gears/${id}`);
            return response.data;
        }
        catch(error) {
            console.error("Error fetching gear:", error);
            return null;
        }
    }

    async function createCharacter(name, gender){

        try{
            const ability_scores_id = await createAbilityScoresAndGetIds();
            const strength_id = ability_scores_id[0];
            const dexterity_id = ability_scores_id[1];
            const constitution_id = ability_scores_id[2];
            const inteligence_id = ability_scores_id[3];
            const wisdom_id = ability_scores_id[4];
            const charisma_id = ability_scores_id[5];

            const class_id = character.class.id;
            const race_id = character.race.id;
            const alignment_id = character.alignment.id;
            const background_id = character.background.id;

            const character_data = {
                uid: userId,
                name: name,
                gender: gender,
                class_id: class_id,
                level: character.level,
                background_id: background_id,
                race_id: race_id,
                alignment_id: alignment_id,
                xp_points: character.xp_points,
                strength_id: strength_id,
                dexterity_id: dexterity_id,
                constitution_id: constitution_id,
                inteligence_id: inteligence_id,
                wisdom_id: wisdom_id,
                charisma_id: charisma_id,
                proficiency_bonus: character.proficiency_bonus,
                inspiration: character.inspiration,
                passive_perception: character.passive_perception,
                initiative: character.initiative,
                speed: character.speed,
                max_hit_points: character.max_hit_points,
                hit_points: character.hit_points,
                temporal_hit_points: character.temp_hit_points,
                backstory: character.backstory,
                appearance: character.appearance,
                personality: character.personality,
                copper_pieces: character.copper_pieces,
                silver_pieces: character.silver_pieces,
                electrum_pieces: character.electrum_pieces,
                gold_pieces: character.gold_pieces,
                platinum_pieces: character.platinum_pieces,
                notes: character.notes,
            }

            const formData = new FormData();
            formData.append('character', JSON.stringify(character_data));
            if(imageFile){
                formData.append('image', imageFile);
            }
            const response = await api.post('/character', formData);
            setCharacterId(response.data.id);
            console.log(response.data);
        }
        catch(error){
            console.log(error);
        }
    }

    function createAbilityScores(){
        const new_strength = {
            type: character.strength.type,
            description: character.strength.description,
            score: character.strength.score,
            modifier: character.strength.modifier,
            base: false
        }

        const new_dexterity = {
            type: character.dexterity.type,
            description: character.dexterity.description,
            score: character.dexterity.score,
            modifier: character.dexterity.modifier,
            base: false
        }

        const new_constitution = {
            type: character.constitution.type,
            description: character.constitution.description,
            score: character.constitution.score,
            modifier: character.constitution.modifier,
            base: false
        }

        const new_inteligence = {
            type: character.inteligence.type,
            description: character.inteligence.description,
            score: character.inteligence.score,
            modifier: character.inteligence.modifier,
            base: false
        }

        const new_wisdom = {
            type: character.wisdom.type,
            description: character.wisdom.description,
            score: character.wisdom.score,
            modifier: character.wisdom.modifier,
            base: false
        }

        const new_charisma = {
            type: character.charisma.type,
            description: character.charisma.description,
            score: character.charisma.score,
            modifier: character.charisma.modifier,
            base: false
        }

        return [new_strength, new_dexterity, new_constitution, new_inteligence, new_wisdom, new_charisma];
    }

    async function createAbilityScoresAndGetIds() {
        const ability_scores = createAbilityScores();
    
        const responses = await Promise.all(
            ability_scores.map(score => {
                const config = {
                    method: 'POST',
                    url: `/ability_scores`,
                    data: score
                };
                return api(config);
            })
        );
    
        const ability_scores_id = responses.map(response => response.data.id);
        return ability_scores_id;
    }

    function createArmor(){
        if(!character.armor) return;
        const config = {
            'method': 'POST',
            'url': `/characterarmor`,
            'data': {character_id: characterId, armor_id: character.armor.id}
        };
        api(config).then(response => {
            console.log(response.data)
        }).catch(error => {
            console.error(error);
        })
    }

    async function createWeapons(){
        const responses = await Promise.all(
            character.weapons.map(weapon => {
                const config = {
                    method: 'POST',
                    url: `/characterweapon`,
                    data: {character_id: characterId, weapon_id: weapon.id}
                };
                return api(config);
            })
        )

        const response_array = responses.map(response => response.data);
        return response_array;
    }

    async function createTools(){
        const responses = await Promise.all(
            character.tools.map(tool => {
                const config = {
                    method: 'POST',
                    url: `/charactertool`,
                    data: {character_id: characterId, tool_id: tool.id}
                };
                return api(config);
            })
        )
        const response_array = responses.map(response => response.data);
        return response_array;
    }

    async function createGear(){

        let gear = character.gear;
        for(let i = 0; i < gear.length; i++){
            let g = await fetchGear(gear[i].id);
            if(g.bundle.length > 0){
                let gears = [...gear];
                gears.splice(i, 1);
                g.bundle.map((ge) => ge.amount = ge.GearBundle.amount);
                gear = gears.concat(g.bundle)
            }
        }

        const responses = await Promise.all(
            gear.map(g => {
                const config = {
                    method: 'POST',
                    url: `/charactergear`,
                    data: {character_id: characterId, gear_id: g.id, amount: g.amount}
                };
                return api(config);
            })
        )
        const response_array = responses.map(response => response.data);
        return response_array;
    }

    async function createFeats(){
        const responses = await Promise.all(
            character.feats.map(feat => {
                const config = {
                    method: 'POST',
                    url: `/characterfeat`,
                    data: {character_id: characterId, feat_id: feat.id}
                };
                return api(config);
            })
        )
        const response_array = responses.map(response => response.data);
        return response_array;
    }

    async function createSpells(){
        const responses = await Promise.all(
            character.spells.map(spell => {
                const config = {
                    method: 'POST',
                    url: `/characterspell`,
                    data: {character_id: characterId, spell_id: spell.id}
                };
                return api(config);
            })
        )
        const response_array = responses.map(response => response.data);
        return response_array;
    }

    async function createTraits(){
        const responses = await Promise.all(
            character.traits.map(trait => {
                const config = {
                    method: 'POST',
                    url: `/charactertrait`,
                    data: {character_id: characterId, trait_id: trait.id}
                };
                return api(config);
            })
        )
        const response_array = responses.map(response => response.data);
        return response_array;
    }

    async function createLanguages(){
        const responses = await Promise.all(
            character.languages.map(language => {
                const config = {
                    method: 'POST',
                    url: `/characterlanguage`,
                    data: {character_id: characterId, language_id: language.id}
                };
                return api(config);
            })
        )
        const response_array = responses.map(response => response.data);
        return response_array;
    }

    async function createProfs(){
        await Promise.all(
            character.profs.map(prof => {
                try{
                    if(prof.type === 'skill'){
                            const config = {
                            method: 'POST',
                            url: `/proficiencies`,
                            data: {type: prof.type, data: prof.data.name, character_id: characterId}
                        };
                        return api(config);
                    }
                    else if(prof.type === 'saving die'){
                        const config = {
                            method: 'POST',
                            url: `/proficiencies`,
                            data: {type: prof.type, data: prof.data.type, character_id: characterId}
                        };
                        return api(config);
                    }
                    else if(prof.type === 'tool'){
                        const config = {
                            method: 'POST',
                            url: `/proficiencies`,
                            data: {type: prof.type, data: prof.data.name, character_id: characterId}
                        };
                        return api(config);
                    }
                    else{
                        const config = {
                            method: 'POST',
                            url: `/proficiencies`,
                            data: {type: prof.type, data: prof.data, character_id: characterId}
                        };
                        console.log({type: prof.type, data: prof.data, character_id: characterId})
                        return api(config);
                    }
                }
                catch(error){
                    console.error(error);
                    console.log("Prof:", prof.type);
                }
            })
        )
    }

    return(
        <>
        {isLoading && <SavePopUp onClose={null} isLoading={true} />} 
        <span className="mainpage-title">Crear Personaje</span>
        <br></br>
        <span className="mainpage-subtitle">Paso 8: Ponle nombre y cara a tu personaje</span>
        <br></br><br></br><br></br>
        <div className="step7">
            <div className="step6-box">
            <br></br>
                <span className="step6-instructions">Nombre del personaje:</span>
                <br></br><br></br>
                <input type="text" className="step8-field" value={name} onChange={e => setName(e.target.value)}/>
                <br></br><br></br>
                <span className="step6-instructions">Género del personaje:</span>
                <br></br>
                <button type="button" className="step8-gender-button" onClick={toggleDropdown} ref={dropdownRef}>{gender}</button>
                {isOpen && 
                    <div className="step8-dropdown-box" ref={dropdownRef}>
                        <button type="button" className="step8-dropdown-option" onClick={() => selectGender('Hombre')}>
                            Hombre
                        </button>
                        <br></br>
                        <button type="button" className="step8-dropdown-option" onClick={() => selectGender('Mujer')}>
                            Mujer
                        </button>
                    </div>
                }
                <br></br><br></br>
                <span className="step6-instructions">Imagen del personaje:</span>
                <CharacterImageInput file={imageFile} onChange={setImageFile}/>
                
                <div className="step1-panel-skilllist">
                {errors.map((error, index) => (
                    <li key={'error-' + index}>
                        <span className="step1-panel-error">{error}</span>
                    </li>
                ))}
                </div>
                <br></br>
                <div className="step8-buttons">
                    <button type="button" className="step1-panel-accept" onClick={Accept}>Crear Personaje</button>
                    <button type="button" className="step1-panel-accept" onClick={characterLog}>Personaje</button>
                </div>
                <br></br>
            </div>
            
        </div>
        
        </>
    )
}

export default Step8;