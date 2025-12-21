import api from "./axios";

export const adminCreateStaff = async (payload) => {
    const res = await api.post("/admin/users/staff", payload);
    return res.data;
};

export const adminGetUsers = async () => {
    const res = await api.get("/admin/users");
    return res.data;
};
