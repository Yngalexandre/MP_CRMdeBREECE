import React, { useState } from 'react';

import axios from 'axios';

const ForgotPasswordForm = ({ onReturnToLogin }) => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleForgotPassword = (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!email) {
      setError('Veuillez entrer une adresse email valide.');
      return;
    }

    axios({
      method: "post",
      url: `${process.env.REACT_APP_API_URL}api/user/forgot-password`,
      data: { email }
    })
    .then((res) => {
      setMessage(res.data.message);
    })
    .catch((err) => {
      setError('Erreur serveur: impossible d\'envoyer le mail.');
    });
  };

  return (
    <form action="" onSubmit={handleForgotPassword} id="forgot-password-form">
      <label htmlFor="email">Adresse Email</label>
      <br />
      <input
        type="email"
        name="email"
        id="email"
        onChange={(e) => setEmail(e.target.value)}
        value={email}
        required
      />
      <div className="email error">{error}</div>
      <div className="success-message" style={{ color: 'green', marginTop: '10px' }}>{message}</div>
      <br />
      <input type="submit" value="Envoyer le lien" />
      <button 
        type="button" 
        className="text-link-btn" 
        onClick={onReturnToLogin}
        style={{ marginTop: '15px', display: 'block', background: 'none', border: 'none', color: '#1876f2', cursor: 'pointer', textDecoration: 'underline' }}
      >
        Retour à la connexion
      </button>
    </form>
  );
};

export default ForgotPasswordForm;
