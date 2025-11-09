import axios from 'axios';

const category = axios.create({
    baseURL: 'http://127.0.0.1:8000/api/categories'
})

export const getCategory = async() => category.get()