function SpellLevelsDropdown({changeLevel, maxLevel = 9}){

    const numberList = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

    return(
        <>
        <div className="spells-page-class-dropdown">
            <button type="button" onClick={() => changeLevel(null)}>Todos</button>
            {numberList.map((number, index) => (
                number <= maxLevel &&
                <button type="button" key={index} onClick={() => changeLevel(number)}>
                    <span>{number}</span>
                </button>
            ))}
        </div>
        </>
    )
}

export default SpellLevelsDropdown;