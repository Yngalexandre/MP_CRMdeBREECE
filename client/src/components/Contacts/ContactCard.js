import React, { useState } from 'react';
import axios from 'axios';

const ContactCard = ({ contact }) => {
  const [isDeleted, setIsDeleted] = useState(false);

  const handleDelete = () => {
    if (window.confirm("Voulez-vous vraiment supprimer ce contact ?")) {
      axios({
        method: "delete",
        url: `${process.env.REACT_APP_API_URL}api/contact/${contact._id}`,
        withCredentials: true
      })
      .then(() => setIsDeleted(true))
      .catch((err) => console.log(err));
    }
  };

  if (isDeleted) return null;

  return (
    <div className="contact-card">
      <div className="card-actions">
        <button onClick={() => alert("Edition à venir")} title="Modifier">
          <i className="fas fa-edit"></i>
        </button>
        <button onClick={handleDelete} className="delete-btn" title="Supprimer">
          <i className="fas fa-trash"></i>
        </button>
      </div>

      <div className="card-header">
        <div className="avatar">
          {contact.firstname[0]}{contact.lastname[0]}
        </div>
        <div className="info">
          <h3>{contact.firstname} {contact.lastname}</h3>
          <p>{contact.jobTitle} @ {contact.company}</p>
        </div>
      </div>

      <div className="card-body">
        <div className="item">
          <i className="fas fa-envelope"></i> {contact.email || 'N/A'}
        </div>
        <div className="item">
          <i className="fas fa-phone"></i> {contact.phone || 'N/A'}
        </div>
        <div className="item">
          <i className="fas fa-map-marker-alt"></i> {contact.meetLocation}
        </div>
        <div className="item">
          <i className="fas fa-calendar-alt"></i> {new Date(contact.meetDate).toLocaleDateString()}
        </div>
        
        <div className="tags">
          <span className="tag-category">{contact.category}</span>
          <span className={`tag-status ${contact.status.replace(/\s+/g, '-')}`}>{contact.status}</span>
        </div>

        {contact.socialLink && (
          <div className="item" style={{ marginTop: '15px' }}>
            <a href={contact.socialLink} target="_blank" rel="noopener noreferrer" style={{ color: '#3fad5d', fontWeight: 'bold' }}>
              <i className="fab fa-linkedin"></i> Voir le profil
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactCard;
