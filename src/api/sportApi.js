import apiClient from "./apiClient";

export const getSports = async () => {
    const response = await apiClient.get("/api/sport/list");
    return response.data;
};

export const getSportType = async () => {
    const response = await apiClient.get("/api/type/list");
    return response.data;
};

export const postSport = async (newSport) => {
    const response = await apiClient.post("/api/sport/add", newSport);
    return response.data;
};

export const deleteSport = async (id) => {
    const response = await apiClient.delete(`/api/sport/${id}`);
    return response.data;
};