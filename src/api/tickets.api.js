import api from "./axios";

export const myTickets = async (passengerId) => {
    const res = await api.get("/tickets/by-passenger", { params: { passengerId } });
    return res.data;
};
