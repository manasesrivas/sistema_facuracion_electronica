import axios from 'axios';

const brand = axios.create({
    baseURL: 'http://127.0.0.1:8000/api/brands'
})

export const getBrands = async() => brand.get();