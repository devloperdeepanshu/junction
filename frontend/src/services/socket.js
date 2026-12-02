import { io } from "socket.io-client";

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL;

function connectCustomerSocket(orderId, trackingToken) {
  return io(SOCKET_URL, {
    auth: {
      orderId,
      trackingToken,
    },
    transports: ["websocket"],
  });
}

export {
  connectCustomerSocket,
};
