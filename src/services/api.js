import axios from "axios";

const API = "https://peliculas-backend.onrender.com/api";

// GENERO
export const getGeneros = () => axios.get(`${API}/genero`);
export const createGenero = (data) => axios.post(`${API}/genero`, data);
export const updateGenero = (id, data) => axios.put(`${API}/genero/${id}`, data);
export const deleteGenero = (id) => axios.delete(`${API}/genero/${id}`);

// DIRECTORES
export const getDirectores = () => axios.get(`${API}/director`);

// PRODUCTORAS
export const getProductoras = () => axios.get(`${API}/productora`);

// TIPOS
export const getTipos = () => axios.get(`${API}/tipo`);

// MEDIA
export const getMedia = () => axios.get(`${API}/media`);
export const getMediaById = (id) => axios.get(`${API}/media/${id}`);
export const updateMedia = (id, data) => axios.put(`${API}/media/${id}`, data);
export const deleteMedia = (id) => axios.delete(`${API}/media/${id}`);