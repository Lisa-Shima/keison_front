import api from "./axios";

export const login = async (data) => {
    const res = await api.post("/auth/login", data);
    return res.data;
};

export const registerPassenger = async (data) => {
    const res = await api.post("/auth/register/passenger", data);
    return res.data;
};
