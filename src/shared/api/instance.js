import axios from "axios";

const backendInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL
});

backendInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('persist:root');
        if (token) {
            try {
                const parsedToken = JSON.parse(token);
                const authData = JSON.parse(parsedToken.auth);
                if (authData.token) {
                    config.headers.Authorization = `Bearer ${authData.token}`;
                }
            } catch (error) {
                console.error('Error parsing token:', error);
            }
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default backendInstance;