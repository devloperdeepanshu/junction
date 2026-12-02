import { io } from "socket.io-client";

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL;

function connectOwnerSocket(token) {
  return io(SOCKET_URL, {
    auth: { token },
    transports: ["websocket"],
  });
}

export { connectOwnerSocket };
