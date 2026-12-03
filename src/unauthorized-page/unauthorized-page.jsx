import "./unauthorized-page.css";

function UnauthorizedPage(){

    return(
        <>
        <div className="unauthorized-page">
            <h1 className="title">401</h1>
            <h2 className="subtitle">Inicia sesión para acceder</h2>
            <a href='/' className='sign-up-link'>Inicia sesión</a>
        </div>
        </>
    )
}

export default UnauthorizedPage;