import React, {useState} from 'react';
import SignUpForm from './SignUpForm.js';
import SignInForm from './SignInForm.js';
import ForgotPasswordForm from './ForgotPasswordForm.js';

const Log = (props) => {
  const [signUpModal, setSignUpModal] = useState(props.signup); 
  const [signInModal, setSignInModal] = useState(props.signin); 
  const [forgotModal, setForgotModal] = useState(false);

  const handleModals = (e) => {
    if (e.target.id === "register") {
      setSignUpModal(true);
      setSignInModal(false);
      setForgotModal(false);
    } else if (e.target.id === "login") {
      setSignUpModal(false);
      setSignInModal(true);
      setForgotModal(false);
    }
  }

  const showForgotPassword = () => {
    setSignUpModal(false);
    setSignInModal(false);
    setForgotModal(true);
  }

  const showLogin = () => {
    setSignUpModal(false);
    setSignInModal(true);
    setForgotModal(false);
  }

  return (
      <div className='connection-form'>
        <div className='form-container'>
          <ul className='log-nav'> 
            <li onClick={handleModals} id='register' className={signUpModal ? "active-btn":null}> S'inscrire </li>
            <li onClick={handleModals} id='login' className={(signInModal || forgotModal) ? "active-btn":null}> Se connecter </li>
          </ul>
          {signUpModal && <SignUpForm showLogin={showLogin}/>} 
          {signInModal && <SignInForm showForgotPassword={showForgotPassword} />} 
          {forgotModal && <ForgotPasswordForm onReturnToLogin={showLogin} />}
        </div>
      </div>
  )
}   

export default Log;