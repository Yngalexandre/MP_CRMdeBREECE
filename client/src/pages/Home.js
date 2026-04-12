import React, { useContext } from 'react';
import { UidContext } from '../components/AppContext';
import Profil from './Profil';
import ContactList from '../components/Contacts/ContactList';
import ContactForm from '../components/Contacts/ContactForm';

const Home = () => {
  const uid = useContext(UidContext);
  console.log("Etat UID dans Home :", uid);

  return uid ? (
    <div className="home-dashboard">
      <header className="dashboard-header">
        <div className="header-text">
          <h1>Dashboard CRM</h1>
          <p>Bienvenue dans votre outil de gestion de contacts partagé.</p>
        </div>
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