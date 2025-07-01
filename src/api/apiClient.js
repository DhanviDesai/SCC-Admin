import axios from "axios";
import { auth, getToken } from "../firebase";

const apiClient = axios.create({
    "baseURL": "http://localhost:8000"
});

apiClient.interceptors.request.use(
    async (config) => {
        const token = await getToken();
        if(token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config;
    }, (error) => {
        return Promise.reject(error);
    }
);

export default apiClient;