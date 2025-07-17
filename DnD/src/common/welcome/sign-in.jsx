import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import "../welcome/App.css"
import axios from 'axios';
import AuthContext from "../../auth/AuthContext"

function SignIn(){

    const {token, setToken, setUsername, setId} = useContext(AuthContext);
    const [email, setEmail] = useState('');
    const [password, setPassWord] = useState('');

    const [error, setError] = useState('');

    const navigate = useNavigate();

    const apiUrl = import.meta.env.VITE_API_URL;

    const handleSubmit = async(e) => {
        e.preventDefault();

        axios.post(`${apiUrl}/login`, {
            email,
            password
        }).then((response) => {
            console.log(response);
            setError('');
            const access_token = response.data.access_token;
            setToken(access_token);
            setId(response.data.id);
            setUsername(response.data.username);
            navigate('/home');
        }).catch((error) => {
            console.log(error);
            setError(error.response.data.error)
        })
    };

    return(
        <>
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
                    <input type="password" id="password" name="password" placeholder="Contraseña" value={password} onChange={e => setPassWord(e.target.value)} className="signin-field"></input>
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