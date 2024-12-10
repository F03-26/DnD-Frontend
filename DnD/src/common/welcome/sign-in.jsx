import "../welcome/App.css"

function SignIn(){

    function handleSubmit(e){
        e.preventDefault();
    }

    return(
        <>
        <div className="signin-box">
            <span className="signin-title">Iniciar Sesión</span>
            <br></br>
            <form onSubmit={handleSubmit}>
                <div className="center">
                    <label htmlFor="email" className="signin-label">Email: </label>
                    <input type="email" id="email" name="email" placeholder="Email" className="signin-field"></input>
                </div>
                <br></br>
                <div className="center">
                    <label htmlFor="password" className="signin-label">Contraseña: </label>
                    <input type="password" id="password" name="password" placeholder="Contraseña" className="signin-field"></input>
                </div>
                <br></br><br></br>
                <div className="center">
                    <input type="submit" id="submit" className="signin-submit" value="Enviar"></input>
                </div>
            </form>
        </div>        
        </>
    )
}

export default SignIn;