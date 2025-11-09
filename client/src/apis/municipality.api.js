import axios from 'axios';

const municipalities = axios.create({
    baseURL: 'http://127.0.0.1:8000/api/municipality'
})

export const getMunicipalities = async() => municipalities.get();

export const addMunicipality = async (department) => municipalities.post(department);