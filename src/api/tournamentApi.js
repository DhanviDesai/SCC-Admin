import apiClient from "./apiClient";

export const getCities = async () => {
    const response = await apiClient.get("/api/city/list");
    return response.data;
};

export const getTournamentType = async () => {
    const response = await apiClient.get("/api/tournament/type");
    return response.data;
};

export const getSeasons = async () => {
    const response = await apiClient.get("/api/season/list");
    return response.data;
};

export const getTournaments = async (page_no, season_id) => {
    const response = await apiClient.get(`/api/tournament/list?page=${page_no}&season_id=${season_id}`);
    return response.data;
};

export const postTournament = async (newTournament) => {
    const response = await apiClient.post("/api/tournament/add", newTournament);
    return response.data;
};

export const deleteTournament = async (id) => {
    const response = await apiClient.delete(`/api/tournament/delete/${id}`);
    return response.data;
};

export const putTournament = async ({ tournament_id, tournament }) => {
    const response = await apiClient.put(`/api/tournament/${tournament_id}`, tournament);
    return response.data;
}