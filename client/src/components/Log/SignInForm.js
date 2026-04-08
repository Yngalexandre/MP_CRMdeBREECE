import React, { useState } from 'react';
import axios from 'axios';
import { GoogleLogin } from '@react-oauth/google';

const SignInForm = ({ showForgotPassword }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    axios({
      method: "post",
      url: `${process.env.REACT_APP_API_URL}api/user/login`,
      withCredentials: true,
      data: {
        email,
        password,
      },
    })
    .then((res) => {
      if (res.data.errors) {
        setError(res.data.errors.email || res.data.errors.password || 'Erreur de connexion');
      } else {
        window.location = '/'; 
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
    setError('Erreur lors de la connexion Google');
  };

  return (
      <form action="" onSubmit={handleLogin} id="sign-in-form">
        
        <label htmlFor="email">Email</label>
        <br/>
        <input type='email'
         name='email'
         id='email'
         onChange={(e) => setEmail(e.target.value)} 
         value={email}
         required />
        
        <br/>

        <label htmlFor="password">Mot de passe</label>
        <br/>
        <input type='password'
         name='password'
         id='password'
         onChange={(e) => setPassword(e.target.value)} 
         value={password}
         required />
         
        <div className='error'>{error}</div>
        
        <button 
          type="button" 
          className="text-link-btn" 
          onClick={showForgotPassword}
        >
          Mot de passe oublié ?
        </button>

        <input type="submit" value="Se connecter" />

        <div className="divider">ou</div>

        <div className="google-btn-wrapper" style={{ display: 'flex', justifyContent: 'center', marginTop: '10px' }}>
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleError}
              theme="filled_black"
              shape="pill"
            />
        </div>

      </form>
  )
}   

export default SignInForm;