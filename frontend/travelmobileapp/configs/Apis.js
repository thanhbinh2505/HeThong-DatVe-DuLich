import axios from 'axios';

// Máy ảo Android gọi máy tính qua 10.0.2.2
export const baseUrl = 'http://192.168.10.69:8000/';
export const clientId = 'travel-mobile-public';

export const endpoints = {
    register: 'users/',
    token: 'o/token/',
    currentUser: 'users/current-user/',
};

// Gắn access token cho request cần đăng nhập
export const authApis = token => axios.create({
    baseURL: baseUrl,
    timeout: 15000,
    headers: {Authorization: `Bearer ${token}`},
});

export default axios.create({baseURL: baseUrl, timeout: 15000});