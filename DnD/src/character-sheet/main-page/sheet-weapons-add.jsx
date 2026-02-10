import { useState, useEffect } from "react";
import WeaponsList from "../../weapons-page/weapons-list";
import "./sheet-weapons-add.css";
import axios from "axios";

function SheetWeaponsAdd({ character, weaponsOverlay, setAddWeapons, reloadCharacter, savesOverlay, setIsLoading }){

    const [weapons, setWeapons] = useState([]);
    const [selectedWeapons, setSelectedWeapons] = useState([]);
    const [filteredWeapons, setFilteredWeapons] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    const apiUrl = import.meta.env.VITE_API_URL;

    useEffect(() => {

        async function fetchWeapons(){
            try{
                const response = await axios.get(`${apiUrl}/weapons`);
                filterWeapons(response.data);
            }
            catch(error){
                console.log(error.message);
            }
        }

        function filterWeapons(weaponsArray){
            const filteredWeapons = weaponsArray.filter((weapon) => isWeaponInCharacter(weapon));
            setWeapons(filteredWeapons);
            setFilteredWeapons(filteredWeapons);
        }

        function isWeaponInCharacter(weapon){
            for(let j = 0; j < character.Weapons.length; j++){
                if(weapon.id === character.Weapons[j].id){
                    return false;
                }
            }
            return true;
        }

        fetchWeapons();
    }, []);

    async function submitSelectedWeapons(){
        try{
            await setAddWeapons(false);
            await savesOverlay(true);
            await setIsLoading(true);
            const responses = await Promise.all(
            selectedWeapons.map(weapon => {
                const config = {
                    method: 'POST',
                    url: `${apiUrl}/characterweapon`,
                    data: {character_id: character.id, weapon_id: weapon.id}
                };
                return axios(config);
            }));
            console.log(responses);
            await reloadCharacter();
        }
        catch(error){
            console.log(error.message);
        }
        finally{
            await setIsLoading(false);
        }
    }

    function selectWeapon(weapon){
        if(!selectedWeapons.includes(weapon)){
            setSelectedWeapons([...selectedWeapons, weapon]);
            console.log(`Added weapon: ${weapon}`);
        }
        else{
            const deletedWeaponArray = selectedWeapons.filter((w) => w.id !== weapon.id);
            setSelectedWeapons(deletedWeaponArray);
            console.log(`Removed weapon: ${weapon}`);
        }
    }

    function removeWeapon(weapon){
        setSelectedWeapons(selectedWeapons.filter((w) => w.id !== weapon.id));
    }

    function isSelected(weapon){
        return selectedWeapons.includes(weapon);
    }

    function clickedWeapon(weapon){
        if(isSelected(weapon)){
            removeWeapon(weapon);
        }
        else{
            selectWeapon(weapon);
        }
    }

    function handleSearch(event) {
        event.preventDefault();
        const search = searchTerm.toLowerCase();
        const filteredWeapons = weapons.filter(weapon => weapon.name.toLowerCase().includes(search));
        setFilteredWeapons(filteredWeapons);
    }

    return(
        <>
        <div className="overlay">
            <div className="sheet-weapons-add">
                <span className="sheet-weapons-add-title">Selecciona Armas para Añadir</span>
                <br></br>
                <form className="weapons-page-search-form" onSubmit={handleSearch}>
                    <input type="text" placeholder="Buscar armas..." className="weapons-page-search-bar" value={searchTerm} onChange={e => setSearchTerm(e.target.value)}/>
                    <button type="submit" className="weapons-page-search-button">Buscar</button>
                </form>
                <div>
                    <WeaponsList weapons={filteredWeapons} selectable={true} addWeapon={clickedWeapon} isSelected={isSelected}/>
                </div>
                <br></br>
                <div className="sheet-weapons-buttons">
                    <button className="sheet-weapons-add-accept" onClick={submitSelectedWeapons}>Añadir Armas</button>
                    <button className="sheet-weapons-add-cancel" onClick={() => weaponsOverlay(false)} >Cancelar</button>
                </div>
            </div>
        </div>
        </>
    )
}

export default SheetWeaponsAdd;