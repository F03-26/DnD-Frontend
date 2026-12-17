import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../auth/AuthContext";
import AuthLoading from './auth-loading';

function SignUp(){
    const { login, register } = useAuth();

    const [username, setUser] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassWord] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [error, setError] = useState('');

    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    async function handleSubmit(event) {
        event.preventDefault();
        setIsLoading(true);
        if(!validateForm()){
            setIsLoading(false);
            return;
        } 
        await handleSignup();
    };

    async function handleSignup(){
        try{
            await register({username: username, email: email, password: password});
            setError('');
            await handleLogin();
        }
        catch(error){
            setError(getErrorMessage(error));
        }
        finally{
            setIsLoading(false);
        }
    }

    async function handleLogin() {
        login({ email: email, password: password });
        navigate('/home');
    }

    function validateForm() {
        if (password !== confirmPassword) {
            setError("Las contraseñas no coinciden");
            return false;
        }
        if (password.length < 6) {
            setError("La contraseña debe tener al menos 6 caracteres");
            return false;
        }
        if (!email.includes('@')) {
            setError("El email debe ser válido");
            return false;
        }
        if (username.trim() === '') {
            setError("El nombre de usuario no puede estar vacío");
            return false;
        }
        return true;
    }

    function getErrorMessage(error) {
        if(error.message){
            if(error.message === "Network Error"){
                return "Error de red. Por favor, verifica tu conexión.";
            }
            else if(error.response?.data?.message === "The user already exists."){
                return "El usuario ya existe. Por favor, elige otro nombre de usuario.";
            }
            else{
                return "Error al crear la cuenta. Por favor, inténtalo de nuevo más tarde.";
            }
        }
    }

    return(
        <>
        {isLoading && <AuthLoading status="Creando cuenta..."/>}
        <div className='signin-container'>
            <div className="signin-box">
                <span className="signin-title">Crear Cuenta</span>
                <br></br>
                <form onSubmit={handleSubmit}>
                    <div className="center">
                        <div>
                            <label htmlFor="username" className="signin-label">Nombre de Usuario: </label>
                            <br></br>
                            <input type="text" id="username" name="username" value={username} onChange={e => setUser(e.target.value)} className="signin-field"></input>
                        </div>
                        <br></br>
                        <div>
                            <label htmlFor="email" className="signin-label">Email: </label>
                            <br></br>
                            <input type="email" id="email" name="email" value={email} onChange={e => setEmail(e.target.value)} className="signin-field"></input>
                        </div>
                        <br></br>
                        <div>
                            <label htmlFor="password" className="signin-label">Contraseña: </label>
                            <br></br>
                            <input type="password" id="password" name="password" value={password} onChange={e => setPassWord(e.target.value)} className="signin-field" maxLength="16" minLength="6"></input>
                        </div>
                        <br></br>
                        <div>
                            <label htmlFor="confirmPassword" className="signin-label">Confirmar Contraseña: </label>
                            <br></br>
                            <input type="password" id="confirmPassword" name="confirmPassword" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="signin-field" maxLength="16" minLength="6"></input>
                        </div>
                    </div>
                    <br></br>
                    {error !== '' &&
                        <div className="signin-error">
                            <span>{error}</span>
                        </div> 
                    }
                    <div className="center">
                        <input type="submit" id="submit" className="signin-submit" value="Crear"></input>
                    </div>
                    <br></br>
                </form>
            </div>
        </div>
        <br></br>
        <div className='welcome-foot'>
            <span className='welcome-foot'>¿Ya tienes cuenta?</span>
            <a href='/' className='sign-up-link'>Inicia sesión</a>
        </div>
        
        </>
    )
}

export default SignUp;