import axios from 'axios';

// Máy ảo Android gọi máy tính qua 10.0.2.2
export const baseUrl = 'http://192.168.10.66:8000/';

export const endpoints = {
    register: 'users/',
};

export default axios.create({baseURL: baseUrl, timeout: 15000});