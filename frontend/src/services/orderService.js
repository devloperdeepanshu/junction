
import api from "./api";

async function placeOrder(orderData) {
  const response = await api.post("/orders", orderData);
  return response.data;
}

async function trackOrder(orderNumber, trackingToken) {
  const response = await api.post("/track-order", {
    orderNumber,
    trackingToken,
  });

  return response.data;
}

export { placeOrder, trackOrder };