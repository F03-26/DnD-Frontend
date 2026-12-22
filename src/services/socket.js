import { io } from 'socket.io-client';

let socket = null;
let currentToken = null;

function connectSocket(token) {
    if (socket && currentToken === token) return socket;

    if(socket){
        socket.removeAllListeners();
        socket.disconnect();
    }

    currentToken = token;
    socket = io(import.meta.env.VITE_API_URL, {
        transports: ['websocket'],
        auth: { token },
    });
    return socket;
}

function getSocket() {
    return socket;
}

function disconnectSocket() {
    if(socket){
        socket.removeAllListeners();
        socket.disconnect();
    }
    
    socket = null;
    currentToken = null;
}

export { connectSocket, getSocket, disconnectSocket };