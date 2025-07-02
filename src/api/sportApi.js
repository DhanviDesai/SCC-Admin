import apiClient from "./apiClient";

export const getSports = async (page_no, page_size) => {
    const response = await apiClient.get(`/api/sport/list?page=${page_no}&page_size=${page_size}`);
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

export const getPresignedUrl = async ({filename, filetype}) => {
    const response = await apiClient.get(`/api/sport/presigned-url?filename=${filename}&filetype=${filetype}`);
    return response.data;
};