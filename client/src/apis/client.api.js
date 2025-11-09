import axios from "axios"

const clients = axios.create({
    baseURL: 'http://127.0.0.1:8000/api/clients',
})

export const getClients = async() => await clients.get()

export const getClient = async(id) => await clients.get(`/${id}`);

export const addClient = async(Client) => await clients.post('',Client);

export const updateClient = async(id, Client) => await clients.put(`/${id}`, Client);

export const getClientByName = async(name) => await clients.get(`/getByName/${name}`)
