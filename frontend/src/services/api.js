import axios from 'axios';

const API = axios.create({ baseURL: 'http://127.0.0.1:8000/api' });

export const getLibros = () => API.get('/libros/');
export const createLibro = (data) => API.post('/libros/', data);
export const updateLibro = (id, data) => API.put(`/libros/${id}/`, data);
export const deleteLibro = (id) => API.delete(`/libros/${id}/`);