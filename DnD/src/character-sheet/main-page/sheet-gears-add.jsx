import { useState, useEffect } from "react";
import GearsList from "../../gears-page/gears-list";
import "./sheet-gears-add.css";
import axios from "axios";

function SheetGearsAdd({ character, gearsOverlay, reloadCharacter, savesOverlay, isLoading, setIsLoading }){

    const [gears, setGears] = useState([]);
    const [selectedGears, setSelectedGears] = useState([]);
    const [pageGears, setPageGears] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const apiUrl = import.meta.env.VITE_API_URL;

    useEffect(() => {

        async function fetchGear(){
            try{
                const response = await axios.get(`${apiUrl}/gears`);
                filterGears(response.data);
            }
            catch(error){
                console.log("Error:", error.message);
            }
        }

        function filterGears(gearsArray){
            let filteredGears = gearsArray.filter((g) => isGearInCharacter(g));
            filteredGears.map((gear) => gear.amount = 0);
            setGears(filteredGears);
            setPageGears(filteredGears);
        }

        function isGearInCharacter(gear){
            for(let i = 0; i < character.Gears.length; i++){
                if(gear.id === character.Gears[i].id){
                    return false;
                }
            }
            return true;
        }

        fetchGear();
    }, []);

    function isSelected(gear){
        return selectedGears.some(g => g.id === gear.id);
    }

    useEffect(() => {
        const search = searchTerm.toLowerCase();
        const filteredGears = gears.filter(gear => gear.name.toLowerCase().includes(search));
        setPageGears(filteredGears);
    }, [gears, searchTerm]);

    function selectGear(gear){
        if(!isSelected(gear)){
            setGears(prev => prev.map(g => g.id === gear.id ? {...g, amount: 1} : g));
            setSelectedGears(prev => {
                const exists = prev.some(g => g.id === gear.id);
                if(exists){
                    return prev.map(g => g.id === gear.id ? {...g, amount: 1} : g);
                }
                return [...prev, {...gear, amount: 1}];
            });
            console.log("Added gear:", gear);
        }
        else{
            setGears(prev => prev.map(g => g.id === gear.id ? {...g, amount: 0} : g));
            setSelectedGears(prev => prev.filter((g) => g.id !== gear.id));
            console.log("Removed Gear:", gear);
        }
    }

    function applyAmountChange(gear, amount){
        const parsed = parseInt(amount) || 0;
        setGears(prev => prev.map(g => g.id === gear.id ? {...g, amount: parsed} : g));
        setSelectedGears(prev => {
            if(parsed === 0){
                return prev.filter(g => g.id !== gear.id);
            }
            const exists = prev.some(g => g.id === gear.id);
            if(exists){
                return prev.map(g => g.id === gear.id ? {...g, amount: parsed} : g);
            }
            return [...prev, {...gear, amount: parsed}];
        });
    }

    async function submitSelectedGear(){
        try{
            await gearsOverlay(false);
            await setIsLoading(true);
            await savesOverlay(true);
            const responses = await Promise.all(
            selectedGears.map(gear => {
                const config = {
                    method: 'POST',
                    url: `${apiUrl}/charactergear`,
                    data: {character_id: character.id, gear_id: gear.id, amount: gear.amount}
                };
                return axios(config);
            }));
            await reloadCharacter();
        }
        catch(error){
            console.log(error.message);
        }
        finally{
            await setIsLoading(false);
        }
    }

    function handleSearch(event) {
        event.preventDefault();
        const search = searchTerm.toLowerCase();
        const filteredGears = gears.filter(gear => gear.name.toLowerCase().includes(search));
        setPageGears(filteredGears);
    }

    return(
        <>
        <div className="overlay">
            <div className="sheet-weapons-add">
                <span className="sheet-weapons-add-title">Selecciona Equipo para Añadir</span>
                <br></br>
                <form className="gears-page-search-form" onSubmit={handleSearch}>
                    <input type="text" placeholder="Buscar objetos..." className="spells-page-search-bar" value={searchTerm} onChange={e => setSearchTerm(e.target.value)}/>
                    <button type="submit" className="spells-page-search-button">Buscar</button>
                </form>
                <div>
                    <GearsList gears={pageGears} selectable={true} addGear={selectGear} isSelected={isSelected} changeAmount={applyAmountChange}/>
                </div>
                <br></br>
                <div className="sheet-weapons-buttons">
                    <button className="sheet-weapons-add-accept" onClick={submitSelectedGear}>Añadir Equipo</button>
                    <button className="sheet-weapons-add-cancel" onClick={() => gearsOverlay(false)} >Cancelar</button>
                </div>
            </div>
        </div>
        </>
    )
}

export default SheetGearsAdd;