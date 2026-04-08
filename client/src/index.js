import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/index.scss';

import { GoogleOAuthProvider } from '@react-oauth/google';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <GoogleOAuthProvider clientId="1070590205959-mdog55erfdvr37657o1c5jsfho1lhong.apps.googleusercontent.com">
    <App />
  </GoogleOAuthProvider>
);
