import apiClient from "./apiClient";

export const getCompanies = async (page_no) => {
    const response = await apiClient.get(`/api/company/list?page=${page_no}`)
    return response.data;
};

export const getPresignedUrl = async ({filename, filetype}) => {
    const response = await apiClient.get(`/api/company/presigned-url?filename=${filename}&filetype=${filetype}`);
    return response.data;
};

export const postComapny = async (newCompany) => {
    const response = await apiClient.post("/api/company/add", newCompany);
    return response.data;
};

export const deleteComapny = async (company_id) => {
    const response = await apiClient.delete(`/api/company/${company_id}`);
    return response.data;
};

export const getCompanyPage = async (url) => {
    const response = await apiClient.get(url);
    return response.data;
};