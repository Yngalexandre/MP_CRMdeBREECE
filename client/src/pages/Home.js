import React, { useContext } from 'react';
import { UidContext } from '../components/AppContext';
import Profil from './Profil';
import axios from 'axios';
import ContactList from '../components/Contacts/ContactList';
import ContactForm from '../components/Contacts/ContactForm';

const Home = () => {
  const uid = useContext(UidContext);

  const handleLogout = () => {
    axios({
      method: "get",
      url: `${process.env.REACT_APP_API_URL}api/user/logout`,
      withCredentials: true,
    })
    .then(() => {
      window.location = '/';
    })
    .catch((err) => console.log(err));
  };

  return uid ? (
    <div className="home-dashboard">
      <header className="dashboard-header">
        <div className="header-text">
          <h1>Dashboard CRM</h1>
          <p>Bienvenue dans votre outil de gestion de contacts personnel.</p>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          Déconnexion
        </button>
      </header>
      
      <main className="dashboard-content">
        <ContactForm />
        <ContactList />
      </main>
    </div>
  ) : (
    <Profil />
  )
}   

export default Home;