import React, { useState, useContext } from 'react';
import axios from 'axios';
import { UidContext } from '../AppContext';

const ContactForm = () => {
    const [lastname, setLastname] = useState('');
    const [firstname, setFirstname] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [company, setCompany] = useState('');
    const [jobTitle, setJobTitle] = useState('');
    const [meetLocation, setMeetLocation] = useState('');
    const [meetDate, setMeetDate] = useState('');
    const [socialLink, setSocialLink] = useState('');
    const [category, setCategory] = useState('Pro');
    const [status, setStatus] = useState('actif');
    const [notes, setNotes] = useState('');
    const [showForm, setShowForm] = useState(false);
    const uid = useContext(UidContext);

    const handlePost = async (e) => {
        e.preventDefault();

        if (lastname && firstname) {
            const data = {
                userId: uid,
                lastname,
                firstname,
                email,
                phone,
                company,
                jobTitle,
                meetLocation,
                meetDate: meetDate || new Date(),
                socialLink,
                category,
                status,
                notes
            };

            await axios({
                method: "post",
                url: `${process.env.REACT_APP_API_URL}api/contact`,
                data: data,
                withCredentials: true
            })
            .then((res) => {
                window.location.reload(); // Recharger pour voir le nouveau contact (simple pour l'instant)
            })
            .catch((err) => console.log(err));
        } else {
            alert("Veuillez remplir au moins le nom et le prénom.");
        }
    };

    const handleCancel = () => {
        setShowForm(false);
    };
    return (
        <div className="contact-form-container">
            {!showForm ? (
                <button 
                  className="add-contact-btn"
                  onClick={() => setShowForm(true)}
                >
                  ➕ Ajouter un nouveau contact
                </button>
            ) : (
                <form action="" onSubmit={handlePost}>
                    <h3>Nouveau Contact</h3>
                    
                    <div className="input-group">
                        <label>Prénom *</label>
                        <input type="text" value={firstname} onChange={(e) => setFirstname(e.target.value)} required />
                    </div>
                    <div className="input-group">
                        <label>Nom *</label>
                        <input type="text" value={lastname} onChange={(e) => setLastname(e.target.value)} required />
                    </div>
                    <div className="input-group">
                        <label>Email</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className="input-group">
                        <label>Téléphone</label>
                        <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} />
                    </div>
                    <div className="input-group">
                        <label>Entreprise</label>
                        <input type="text" value={company} onChange={(e) => setCompany(e.target.value)} />
                    </div>
                    <div className="input-group">
                        <label>Poste</label>
                        <input type="text" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} />
                    </div>
                    <div className="input-group">
                        <label>Lieu de rencontre</label>
                        <input type="text" value={meetLocation} onChange={(e) => setMeetLocation(e.target.value)} />
                    </div>
                    <div className="input-group">
                        <label>Date de rencontre</label>
                        <input type="date" value={meetDate} onChange={(e) => setMeetDate(e.target.value)} />
                    </div>
                    <div className="input-group">
                        <label>Lien Réseau Social</label>
                        <input type="text" placeholder="LinkedIn, Instagram..." value={socialLink} onChange={(e) => setSocialLink(e.target.value)} />
                    </div>
                    <div className="input-group">
                        <label>Catégorie</label>
                        <select value={category} onChange={(e) => setCategory(e.target.value)}>
                            <option value="Pro">Pro</option>
                            <option value="Perso">Perso</option>
                            <option value="Réseau">Réseau</option>
                        </select>
                    </div>
                    <div className="input-group">
                        <label>Statut de la relation</label>
                        <select value={status} onChange={(e) => setStatus(e.target.value)}>
                            <option value="actif">Actif</option>
                            <option value="inactif">Inactif</option>
                            <option value="à recontacter">À recontacter</option>
                        </select>
                    </div>
                    <div className="input-group full-width">
                        <label>Notes libres</label>
                        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} />
                    </div>

                    <div className="btn-group">
                        <button type="submit">Valider</button>
                        <button type="button" className="cancel-btn" onClick={handleCancel}>Annuler</button>
                    </div>
                </form>
            )}
        </div>
    );
};

export default ContactForm;
