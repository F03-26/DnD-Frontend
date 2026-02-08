import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import "../welcome/App.css"
import axios from 'axios';
import AuthContext from "../../auth/AuthContext"
import AuthLoading from "./auth-loading.jsx";

function SignIn(){

    const {token, setToken, setUsername, setId} = useContext(AuthContext);
    const [email, setEmail] = useState('');
    const [password, setPassWord] = useState('');

    const [error, setError] = useState('');

    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    const apiUrl = import.meta.env.VITE_API_URL;

    const handleSubmit = async(e) => {
        e.preventDefault();
        await handleLogin();
    };

    async function handleLogin(){
        try{
            setIsLoading(true);
            const response = await axios.post(`${apiUrl}/login`, {
                email,
                password
            });
            setError('');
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

    function getErrorMessage(error) {
        if (error.response) {
            const errorMessage = error.response.data.error;
            if(errorMessage === "Invalid password."){
                return "Contraseña incorrecta";
            }
            else if(errorMessage === `User with email '${email}' not found.`){
                return "No existe una cuenta con ese email";
            }
            else{
                return "Error al iniciar sesión";
            }
        }
        else if(error.message){
            if(error.message === "Network Error"){
                return "Error de red. Por favor, verifica tu conexión.";
            }
            else{
                return "Error al iniciar sesión";
            }
        }
        return "Error al iniciar sesión";
    }

    return(
        <>
        {isLoading && <AuthLoading status="Iniciando sesión..."/>}
        <div className="signin-box">
            <span className="signin-title">Iniciar Sesión</span>
            <br></br>
            <form onSubmit={handleSubmit}>
                <div className="center">
                    <label htmlFor="email" className="signin-label">Email: </label>
                    <input type="email" id="email" name="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="signin-field"></input>
                </div>
                <br></br>
                <div className="center">
                    <label htmlFor="password" className="signin-label">Contraseña: </label>
                    <input type="password" id="password" name="password" value={password} onChange={e => setPassWord(e.target.value)} className="signin-field"></input>
                </div>
                <br></br>
                {error !== '' &&
                    <div className="signin-error">
                        <span>{error}</span>
                    </div> 
                }
                <br></br>
                <div className="center">
                    <input type="submit" id="submit" className="signin-submit" value="Enviar"></input>
                </div>
            </form>
        </div>        
        </>
    )
}

export default SignIn;