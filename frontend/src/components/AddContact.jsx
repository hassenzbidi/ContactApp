import { useState } from 'react';
import { addContact } from '../services/api';

const AddContact = ({ onContactAdded }) => {
    const [form, setForm] = useState({ name: '', email: '', phone: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        await addContact(form);
        onContactAdded(); // Rafraîchir la liste
        setForm({ name: '', email: '', phone: '' });
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Nom" value={form.name} 
                onChange={e => setForm({...form, name: e.target.value})} />
            <input type="text" placeholder="Téléphone" value={form.phone} 
                onChange={e => setForm({...form, phone: e.target.value})} />
            <button type="submit">Ajouter</button>
        </form>
    );
};