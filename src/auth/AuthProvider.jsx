import { useState, useEffect, useRef } from "react";
import AuthContext from "./AuthContext";
import api from "../services/api";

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
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        localStorage.removeItem('id');
        setToken(null);
        setUsername(null);
        setId(null);
    }

    function decodeJwtPayload(token){
        try{
            const parts = token.split('.');
            if(parts.length !== 3) return null;
            const payload = parts[1];
            const pad = payload.length % 4;
            const padded = payload + (pad ? '='.repeat(4 - pad) : '');
            const json = atob(padded);
            return JSON.parse(json);
        }
        catch(error){
            console.error(error);
            return null;
        }
    }

    const logoutTimer = useRef(null);

    function scheduleAutoLogout(t){
        if(logoutTimer.current){
            clearTimeout(logoutTimer.current);
            logoutTimer.current = null;
        }
        if(!t) return;
        const payload = decodeJwtPayload(t);
        if(!payload || !payload.exp) return;
        const expMs = payload.exp * 1000;
        const delay = expMs - Date.now();
        if(delay <= 0){
            logout();
            return;
        }
        logoutTimer.current = setTimeout(() => {
            logout();
            console.warn('Sesión expirada, cerrando sesión...')
        }, delay);
    };

    function setSesion(t, u, i){
        if(t) localStorage.setItem('token', t);
        if(u) localStorage.setItem('username', JSON.stringify(u));
        if(i) localStorage.setItem('id', i);
        setUsername(u || null);
        setId(i || null);
        setToken(t || null);
        scheduleAutoLogout(t);
    }

    async function login(credentials){
        const res = await api.post('/login', credentials);
        const t = res.data?.token;
        const u = res.data?.username;
        const i = res.data?.id;
        setSesion(t, u, i);
        return res;
    }

    async function register(credentials){
        const res = await api.post('/signup', credentials);
        let t = res.data?.token;
        let u = res.data?.user;
        let i = res.data?.id;
        setSesion(t, u, i);
        return res;
    }

    return(
        <AuthContext.Provider value={{logout, login, register, username, id, token}}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider;