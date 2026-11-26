function FeatsCategoriesDropbox({ categories, changeCategory }) {

    return(
        <>
        <div className="spells-page-class-dropdown">
            <button type="button" onClick={() => changeCategory('Todas')}>Todas</button>
            {categories.map((category, index) => (
                <button type="button" key={index} onClick={() => changeCategory(category)}>
                    <span>{category}</span>
                </button>
            ))}
        </div>
        </>
    )
}

export default FeatsCategoriesDropbox;