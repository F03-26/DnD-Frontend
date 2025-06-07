import './armor-class-card.css';
import {useEffect, useState} from 'react';
import heavyArmor from '../../../assets/armor-icons/heavy-armor-icon.png';
import mediumArmor from '../../../assets/armor-icons/medium-armor-icon.png';
import lightArmor from '../../../assets/armor-icons/light-armor-icon.png';

function ArmorClassCard({character, setCharacter}) {
    
    const [hasArmor, setHasArmor] = useState(false);
    const [armorClass, setArmorClass] = useState(10);
    const [armorType, setArmorType] = useState('');

    useEffect(() => {
        if(character.Armors.length > 0){
            setArmorClass(character.Armors[0].armor_class);
            setArmorType(character.Armors[0].category);
            setHasArmor(true);
        }

    }, []);

    const armorDict = {
        'Ligera': lightArmor,
        'Media': mediumArmor,
        'Pesada': heavyArmor
    };

    return (
        <>
        <div className="armor-card-sheet">
            <div className="speed-card-content">
                <span className='armor-name-text'>Clase de Armadura</span>
                <div className='armor-class-content'>
                    {hasArmor && <img src={armorDict[armorType]} className='armor-icon'/>}
                    <span className='armor-class-text'>{armorClass}</span>
                </div>
            </div>
        </div>
        </>
    )
}

export default ArmorClassCard;