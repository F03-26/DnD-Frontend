function GeneratingLoading(){
    return(
        <div className="overlay-2">
            <div className="save-pop-up-container">
                <div>
                    <span className="save-pop-up-title">Generando texto...</span>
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
        </div>
    )
}

export default GeneratingLoading;