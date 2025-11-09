import axios from "axios"

const products = axios.create({
    baseURL: 'http://127.0.0.1:8000/api/products',
})

export const getProducts = async () => await products.get()

export const getProduct = async (id) => await products.get(`/${id}`);

export const addProduct = async (product) => await products.post('',product);

export const updateProduct = async (id, product) => await products.put(`/${id}`, product);

export const deleteProduct = async (id) => await products.delete(`/${id}`);

export const getProductByName = async (name) => await products.get(`/getByName/${name}`)
