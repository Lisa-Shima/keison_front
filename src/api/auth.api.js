import api from "./axios";

export const login = async (data) => {
    const res = await api.post("/auth/login", data);
    return res.data;
};

export const registerPassenger = async (data) => {
    const res = await api.post("/auth/register/passenger", data);
    return res.data;
};

export const forgotPassword = async (email) => {
    const res = await api.post("/auth/forgot-password", { email });
    return res.data;
};

export const resetPassword = async (token, newPassword) => {
    const res = await api.post("/auth/reset-password", { token, newPassword });
    return res.data;
};

export const verify2FA = async (userId, code) => {
    const res = await api.post("/auth/verify-2fa", { userId, code });
    return res.data;
};
