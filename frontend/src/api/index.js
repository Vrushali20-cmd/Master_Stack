import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api',
    withCredentials: true, // CRITICAL: Allows browser to send/receive HttpOnly cookies
});

// Request Interceptor: Har request ke sath Access Token bhejta hai
API.interceptors.request.use((req) => {
    const accessToken = localStorage.getItem('accessToken');
    if (accessToken) {
        req.headers.Authorization = `Bearer ${accessToken}`;
    }
    return req;
});

// Response Interceptor: Token Rotation logic
API.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // 401 means Access Token expired
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            
            try {
                // Humne backend mein /auth/refresh route banaya hai
                // Note: Hum body mein token nahi bhej rahe kyunki wo Cookie mein hai!
                const { data } = await axios.get('http://localhost:5000/api/auth/refresh', {
                    withCredentials: true 
                });
                
                // Naya Access Token save karo
                localStorage.setItem('accessToken', data.accessToken);
                
                // Purani request ko naye token ke sath repeat karo
                originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
                return API(originalRequest);
                
            } catch (err) {
                // Agar Refresh Token bhi expire ho gaya (catch block), toh seedha login phenko
                console.error("Session expired. Logging out...");
                localStorage.clear();
                window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    }
);

export default API;