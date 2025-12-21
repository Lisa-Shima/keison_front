import api from "./axios";

export const adminCreateFlight = async (payload) => {
    const res = await api.post("/admin/flights", payload);
    return res.data;
};

export const adminGenerateSeats = async ({ flightId, payload }) => {
    const res = await api.post(`/admin/flights/${flightId}/seats/generate`, payload);
    return res.data;
};

export const adminUpdateSeatPrice = async ({ seatId, payload }) => {
    const res = await api.put(`/admin/flights/seats/${seatId}/price`, payload);
    return res.data;
};

export const adminUpdateSeatStatus = async ({ seatId, payload }) => {
    const res = await api.put(`/admin/flights/seats/${seatId}/status`, payload);
    return res.data;
};

export const adminGetFlights = async () => {
    const res = await api.get("/admin/flights");
    return res.data;
};
