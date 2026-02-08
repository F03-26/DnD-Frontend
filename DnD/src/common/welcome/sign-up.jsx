import axios from 'axios';
import Navbar from '../navbar/Navbar'
import { useNavigate } from "react-router-dom";
import { useState, useContext } from "react";
import AuthContext from "../../auth/AuthContext"
import AuthLoading from './auth-loading';

function SignUp(){

    const {token, setToken, setUsername, setId} = useContext(AuthContext);

    const [username, setUser] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassWord] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [error, setError] = useState('');

    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    const apiUrl = import.meta.env.VITE_API_URL;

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
            const response = await axios.post(`${apiUrl}/signup`, {
                username,
                email,
                password,
                role: "client"
            });
            console.log(response);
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
        try{
            const response = await axios.post(`${apiUrl}/login`, {
                email,
                password
            });
            const access_token = response.data.access_token;
            setToken(access_token);
            setId(response.data.id);
            setUsername(response.data.username);
            navigate('/home');
        }
        catch(error){
            console.error(error);
            setError(getErrorMessage(error));
        }
        finally{
            setIsLoading(false);
        }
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
            else{
                return "Error al crear la cuenta";
            }
        }
    }

    return(
        <>
        <Navbar />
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
                            <input type="password" id="password" name="password" value={password} onChange={e => setPassWord(e.target.value)} className="signin-field"></input>
                        </div>
                        <br></br>
                        <div>
                            <label htmlFor="confirmPassword" className="signin-label">Confirmar Contraseña: </label>
                            <br></br>
                            <input type="password" id="confirmPassword" name="confirmPassword" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="signin-field"></input>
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