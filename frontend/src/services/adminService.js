
import api from "./api";

async function getAdminOrders({ view = "active", status = "", brandId = "", page = 1 } = {}) {
  const response = await api.get("/admin/orders", {
    params: { view, status, brandId, page }
  });

  return response.data;
}

async function updateAdminOrderStatus(orderId, status, note = "") {
  const response = await api.patch(`/admin/orders/${orderId}/status`, {
    status,
    note
  });

  return response.data;
}

async function markCashCollected(orderId) {
  const response = await api.patch(
    `/admin/orders/${orderId}/collect-cash`
  );

  return response.data;
}

async function getDailyReport(date) {
  const response = await api.get("/admin/orders/reports/daily", {
    params: { date }
  });

  return response.data;
}

async function downloadDailyExcel(date) {
  const response = await api.get("/admin/orders/reports/daily/excel", {
    params: { date },
    responseType: "blob"
  });

  const fileUrl = window.URL.createObjectURL(
    new Blob([response.data], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    })
  );

  const link = document.createElement("a");
  link.href = fileUrl;
  link.download = `restaurant-report-${date}.xlsx`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  window.URL.revokeObjectURL(fileUrl);
}

export {
  getAdminOrders,
  updateAdminOrderStatus,
  markCashCollected,
  getDailyReport,
  downloadDailyExcel
};
