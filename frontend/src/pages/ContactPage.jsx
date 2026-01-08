import { useEffect, useState } from 'react';
import { fetchContacts, removeContact, addContact, updateContact } from '../services/api';

const ContactList = () => {
  const [contacts, setContacts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newContact, setNewContact] = useState({ name: '', phone: '', email: '' });
  
  // ÉTATS POUR LA MODIFICATION (Semaine 8 - Travail pratique)
  const [editingId, setEditingId] = useState(null); 
  const [editForm, setEditForm] = useState({ name: '', phone: '', email: '' });

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    try {
      const { data } = await fetchContacts();
      setContacts(data.contacts || data);
    } catch (err) { console.error(err); }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await addContact(newContact);
      setShowForm(false);
      setNewContact({ name: '', phone: '', email: '' });
      loadContacts();
    } catch { alert("Erreur lors de l'ajout"); }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Supprimer ce contact ?")) {
      await removeContact(id);
      setContacts(contacts.filter(c => c._id !== id));
    }
  };

  // --- LOGIQUE DE MODIFICATION ---

  // 1. Activer le mode édition pour une ligne
  const startEdit = (contact) => {
    setEditingId(contact._id);
    setEditForm({ name: contact.name, phone: contact.phone, email: contact.email });
  };

  // 2. Annuler l'édition
  const cancelEdit = () => {
    setEditingId(null);
  };

  // 3. Sauvegarder la modification vers le Backend (Semaine 10)
  const handleUpdate = async (id) => {
    try {
      await updateContact(id, editForm);
      setEditingId(null); // Sortir du mode édition
      loadContacts();    // Rafraîchir les données depuis MongoDB
    } catch (err) {
      alert("Erreur lors de la modification");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div className="header">
          <h1>📇 MyContacts</h1>
          <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Fermer' : '+ Nouveau'}
          </button>
        </div>

        {showForm && (
          <form className="form" onSubmit={handleAdd}>
            <input type="text" placeholder="Nom" required value={newContact.name} onChange={e => setNewContact({ ...newContact, name: e.target.value })} />
            <input type="text" placeholder="Téléphone" required value={newContact.phone} onChange={e => setNewContact({ ...newContact, phone: e.target.value })} />
            <input type="email" placeholder="Email" required value={newContact.email} onChange={e => setNewContact({ ...newContact, email: e.target.value })} />
            <button className="btn-submit">Ajouter</button>
          </form>
        )}

        <table className="table">
          <thead>
            <tr>
              <th>Nom</th><th>Téléphone</th><th>Email</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map(c => (
              <tr key={c._id}>
                {editingId === c._id ? (
                  /* --- MODE ÉDITION (Input au lieu du texte) --- */
                  <>
                    <td><input type="text" value={editForm.name} onChange={e => setEditForm({...editForm, name: e.target.value})} /></td>
                    <td><input type="text" value={editForm.phone} onChange={e => setEditForm({...editForm, phone: e.target.value})} /></td>
                    <td><input type="text" value={editForm.email} onChange={e => setEditForm({...editForm, email: e.target.value})} /></td>
                    <td className="actions">
                      <button className="btn-save" onClick={() => handleUpdate(c._id)}>💾</button>
                      <button className="btn-cancel" onClick={cancelEdit}>❌</button>
                    </td>
                  </>
                ) : (
                  /* --- MODE AFFICHAGE NORMAL --- */
                  <>
                    <td className="bold">{c.name}</td>
                    <td>{c.phone}</td>
                    <td>{c.email}</td>
                    <td className="actions">
                      <button className="btn-edit" onClick={() => startEdit(c)}>✏️</button>
                      <button className="btn-delete" onClick={() => handleDelete(c._id)}>🗑️</button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ContactList;