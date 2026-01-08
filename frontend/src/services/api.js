import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:3000/api'
});
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('userToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});



// Vérifiez bien que c'est '/contacts' (avec un 's') et non '/contact'
export const fetchContacts = () => API.get('/contacts'); 
export const addContact = (contactData) => API.post('/contacts', contactData);
export const removeContact = (id) => API.delete(`/contacts/${id}`);
export const updateContact = (id, data) => API.put(`/contacts/${id}`, data);