import "./save-pop-up.css";

function SavePopUp({onClose, isLoading}) {

    return(
        <div className="overlay">
            <div className="save-pop-up-container">
                {isLoading ?
                <div>
                    <span className="save-pop-up-title">Guardando cambios...</span>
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
                    :<span className="save-pop-up-title">Cambios guardados</span>}
                {!isLoading && <button type="button" className="save-pop-up-close-button" onClick={onClose}>Cerrar</button>}
            </div>
        </div>
    );
}

export default SavePopUp;