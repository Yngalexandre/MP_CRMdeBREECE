import React, { useState } from 'react';
import axios from 'axios';
import { GoogleLogin } from '@react-oauth/google';

const SignUpForm = ({ showLogin }) => {
  const [pseudo, setPseudo] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [controlPassword, setControlPassword] = useState('');
  const [error, setError] = useState('');

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');

    if (password !== controlPassword) {
      setError('Les mots de passe ne correspondent pas');
      return;
    }

    axios({
      method: "post",
      url: `${process.env.REACT_APP_API_URL}api/user/register`,
      withCredentials: true,
      data: {
        pseudo,
        email,
        password,
      },
    })
    .then((res) => {
      if (res.data.errors) {
        setError(res.data.errors.pseudo || res.data.errors.email || res.data.errors.password || 'Erreur lors de l\'inscription');
      } else {
        // Success: Switch to login or directly log user in.
        showLogin();
      }
    })
    .catch((err) => {
      console.log(err);
      setError('Serveur indisponible');
    });
  };

  const handleGoogleSuccess = (credentialResponse) => {
    axios({
      method: "post",
      url: `${process.env.REACT_APP_API_URL}api/user/google-auth`,
      withCredentials: true,
      data: {
        token: credentialResponse.credential,
      },
    })
    .then((res) => {
      window.location = '/'; 
    })
    .catch((err) => {
      console.log(err);
      setError('Erreur d\'authentification Google coté serveur');
    });
  };

  const handleGoogleError = () => {
    console.log("Google Auth Failed");
    setError('Erreur lors de l\'inscription Google');
  };

  return (
    <form action="" onSubmit={handleRegister} id="sign-up-form">
      <label htmlFor="pseudo">Nom d'utilisateur</label>
      <br />
      <input
        type="text"
        name="pseudo"
        id="pseudo"
        onChange={(e) => setPseudo(e.target.value)}
        value={pseudo}
        required
      />
      <br />

      <label htmlFor="email">Email</label>
      <br />
      <input
        type="email"
        name="email"
        id="email"
        onChange={(e) => setEmail(e.target.value)}
        value={email}
        required
      />
      <br />

      <label htmlFor="password">Mot de passe</label>
      <br />
      <input
        type="password"
        name="password"
        id="password"
        onChange={(e) => setPassword(e.target.value)}
        value={password}
        required
      />
      <br />

      <label htmlFor="password-conf">Confirmer mot de passe</label>
      <br />
      <input
        type="password"
        name="password"
        id="password-conf"
        onChange={(e) => setControlPassword(e.target.value)}
        value={controlPassword}
        required
      />

      <div className="error">{error}</div>
      <br />

      <input type="submit" value="S'inscrire" />

      <div className="divider">ou</div>

      <div className="google-btn-wrapper" style={{ display: 'flex', justifyContent: 'center', marginTop: '10px' }}>
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={handleGoogleError}
            theme="filled_black"
            shape="pill"
            text="signup_with"
          />
      </div>
    </form>
  )
}

export default SignUpForm;