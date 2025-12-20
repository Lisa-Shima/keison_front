import api from "./axios";

export const payBooking = async (payload) => {
    const res = await api.post("/payments/pay-booking", payload);
    return res.data;
};
