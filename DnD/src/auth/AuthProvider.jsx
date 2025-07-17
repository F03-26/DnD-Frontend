import { useState, useEffect } from "react";
import AuthContext from "./AuthContext";

function AuthProvider({children}){
    const [token, setToken] = useState(localStorage.getItem('token') || null);
    const [username, setUsername] = useState(localStorage.getItem('username') || null);
    const [id, setId] = useState(localStorage.getItem('id') || null);

    useEffect(() => {
        localStorage.setItem('token', token);
        localStorage.setItem('username', username);
        localStorage.setItem('id', id);
    }, [token, username, id])

    function logout(){
        console.log('Logged out')
        setToken(null);
        setUsername(null);
        setId(null);
    }

    return(
        <AuthContext.Provider value={{token, setToken, logout, username, setUsername, id, setId}}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider;