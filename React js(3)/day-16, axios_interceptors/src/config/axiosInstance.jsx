import axios from 'axios';

const axiosInstance = axios.create({
    baseURL: "https://fakestoreapi.com",
    
});

axiosInstance.interceptors.response.use(
    (response) => {
        console.log("API response  is ->", response);
        return response;
    },
    (error) => {
        console.error("API Error:", error);
        
    }
);



export default axiosInstance;