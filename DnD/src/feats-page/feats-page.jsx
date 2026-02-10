import "./feats-page.css";
import axios from "axios";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../common/navbar/Navbar";
import BackButton from "../common/components/back-button";
import FeatsGrid from "./feats-grid";
import FeatsCategoriesDropbox from "./feats-categories-dropbox";

function FeatsPage(){

    const [feats, setFeats] = useState([]);
    const [filteredFeats, setFilteredFeats] = useState([]);

    const [searchTerm, setSearchTerm] = useState('');
    const [categorySearch, setCategorySearch] = useState('Todas');
    const [isOpenCategory, setIsOpenCategory] = useState(false);

    const dropdownRef = useRef(null);
    const dropdownButtonRef = useRef(null);

    const apiUrl = import.meta.env.VITE_API_URL;

    const navigate = useNavigate();

    useEffect(() => {
        function fetchFeats(){
            const config = {
                method: 'GET',
                url: `${apiUrl}/feats/`,
            }
            axios(config).then(response => {
                setFeats(response.data);
                setFilteredFeats(response.data);
                console.log(response.data);
            }).catch(error => {
                console.error(error);
            })
        }

        fetchFeats();

        const handleClickOutside = (event) => {
          if (dropdownRef.current && dropdownButtonRef.current
             && !dropdownRef.current.contains(event.target) && !dropdownButtonRef.current.contains(event.target)) {
            setIsOpenCategory(false);
          }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
          document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    function handleSearch(e){
        e.preventDefault();
        let category = categorySearch === 'Todas' ? '' : categorySearch;
        const filtered = feats.filter(feat =>
            feat.name.toLowerCase().includes(searchTerm.toLowerCase()) 
            && feat.category.toLowerCase().includes(category.toLowerCase())
        );
        setFilteredFeats(filtered);
    }

    function goBack(){
        navigate('/home');
    }

    function changeCategory(category){
        setCategorySearch(category);
        setIsOpenCategory(false);
    }

    const categories = [...new Set(feats.map(feat => feat.category))];

    return(
        <>
        <Navbar />
        <div className="feats-page">
            <BackButton back={goBack}/>
            <span className="feats-page-title">Dotes</span>
            <br></br>
            <span>Cantidad de dotes: {filteredFeats.length}</span>
            <br></br><br></br>
            <form className="feat-page-form">
                <input type="text" placeholder="Buscar por nombre..." className="feat-search-bar" value={searchTerm}
                    onChange={(e) => {setSearchTerm(e.target.value)}} />
                <div style={{ position: 'relative', display: 'inline-block' }}>
                  <button type="button" className="feat-search-button" onClick={() => setIsOpenCategory(!isOpenCategory)} ref={dropdownButtonRef}>Categoría: {categorySearch}</button>
                  {isOpenCategory && (
                        <div ref={dropdownRef}>
                            <FeatsCategoriesDropbox categories={categories} changeCategory={changeCategory}/>
                        </div>
                  )}
                </div>
                
                <button type="submit" value="Buscar" className="feat-search-button" onClick={(e) => {handleSearch(e)}}>Buscar</button>
            </form>
            <FeatsGrid feats={filteredFeats} />
        </div>
        </>
    )
}

export default FeatsPage;