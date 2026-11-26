

function AuthLoading({status}) {

    return(
        <>
        <div className="overlay">
            <div className="save-pop-up-container">
                <span className="save-pop-up-title">{status}</span>
                    <br></br>
                    <br></br>
                    <div className="loading-container">
                        <div className="spinner">
                            <div className="dot dot-1"></div>
                            <div className="dot dot-2"></div>
                            <div className="dot dot-3"></div>
                            <div className="dot dot-4"></div>
                            <div className="dot dot-5"></div>
                            <div className="dot dot-6"></div>
                            <div className="dot dot-7"></div>
                            <div className="dot dot-8"></div>
                        </div>
                        <p>Cargando...</p>
                    </div>
            </div>
        </div>
        </>
    )
}

export default AuthLoading;