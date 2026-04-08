import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { UidContext } from '../AppContext';
import ContactCard from './ContactCard';

const ContactList = () => {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const uid = useContext(UidContext);

  useEffect(() => {
    if (uid) {
      axios({
        method: "get",
        url: `${process.env.REACT_APP_API_URL}api/contact/${uid}`,
        withCredentials: true
      })
      .then((res) => setContacts(res.data))
      .catch((err) => console.log(err));
    }
  }, [uid]);

  const filteredContacts = contacts.filter(contact => {
    const fullName = `${contact.firstname} ${contact.lastname}`.toLowerCase();
    return (
      fullName.includes(search.toLowerCase()) &&
      (filterCategory === '' || contact.category === filterCategory) &&
      (filterStatus === '' || contact.status === filterStatus)
    );
  });

  return (
    <div className="contact-list-container">
      <div className="filters-bar">
        <input 
          type="text" 
          placeholder="Rechercher un contact..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select 
          value={filterCategory} 
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="">Toutes les catégories</option>
          <option value="Pro">Pro</option>
          <option value="Perso">Perso</option>
          <option value="Réseau">Réseau</option>
        </select>
        <select 
          value={filterStatus} 
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="">Tous les statuts</option>
          <option value="actif">Actif</option>
          <option value="inactif">Inactif</option>
          <option value="à recontacter">À recontacter</option>
        </select>
      </div>

      <div className="contacts-grid">
        {filteredContacts.length > 0 ? (
          filteredContacts.map((contact) => (
            <ContactCard key={contact._id} contact={contact} />
          ))
        ) : (
          <p className="no-result">Aucun contact trouvé.</p>
        )}
      </div>
    </div>
  );
};

export default ContactList;
