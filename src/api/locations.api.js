import api from "./axios";

export const getProvinces = async () => {
    const res = await api.get("/locations/provinces");
    return res.data;
};

export const getDistricts = async (provinceId) => {
    const res = await api.get("/locations/districts", { params: { provinceId } });
    return res.data;
};

export const getSectors = async (districtId) => {
    const res = await api.get("/locations/sectors", { params: { districtId } });
    return res.data;
};

export const getCells = async (sectorId) => {
    const res = await api.get("/locations/cells", { params: { sectorId } });
    return res.data;
};

export const getVillages = async (cellId) => {
    const res = await api.get("/locations/villages", { params: { cellId } });
    return res.data;
};