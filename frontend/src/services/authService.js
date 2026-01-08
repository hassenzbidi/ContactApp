import axios from 'axios';

const API_URL = 'http://localhost:3000/api/users';

export const login = async (credentials) => {
    const response = await axios.post(`${API_URL}/login`, credentials);
    if (response.data.token) {
        // Sauvegarder le token dans le localStorage (Semaine 9)
        localStorage.setItem('userToken', response.data.token);
    }
    return response.data;
};

export const logout = () => {
    localStorage.removeItem('userToken');
};