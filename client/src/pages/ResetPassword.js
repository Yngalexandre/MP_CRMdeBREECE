import React, { useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const ResetPassword = () => {
    const { token } = useParams();
    const navigate = useNavigate();
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const handleReset = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMessage('');

        if (newPassword !== confirmPassword) {
            setError("Les mots de passe ne correspondent pas.");
            return;
        }

        if (newPassword.length < 6) {
            setError("Le mot de passe doit contenir au moins 6 caractères.");
            return;
        }

        try {
            const res = await axios({
                method: "post",
                url: `${process.env.REACT_APP_API_URL}api/user/reset-password`,
                data: {
                    token,
                    newPassword
                }
            });

            setSuccessMessage(res.data.message);
            
            // Redirect after 3 seconds
            setTimeout(() => {
                navigate('/');
            }, 3000);
            
        } catch (err) {
            if (err.response && err.response.data && err.response.data.message) {
                setError(err.response.data.message);
            } else {
                setError("Une erreur est survenue lors de la réinitialisation.");
            }
        }
    };

    return (
        <div className='profil-page'>
            <div className='log-container'>
                <div className='connection-form'>
                    <div className='form-container'>
                        <h3 style={{ textAlign: 'center', margin: '20px 0', color: '#555' }}>Nouveau mot de passe</h3>
                        
                        {successMessage ? (
                            <div style={{ textAlign: 'center', margin: '20px 0' }}>
                                <p style={{ color: 'green', fontWeight: 'bold' }}>{successMessage}</p>
                                <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '10px' }}>Redirection vers l'accueil...</p>
                            </div>
                        ) : (
                            <form onSubmit={handleReset} id="sign-in-form">
                                <label htmlFor="newPassword">Nouveau mot de passe</label>
                                <br />
                                <input
                                    type="password"
                                    name="newPassword"
                                    id="newPassword"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    required
                                />
                                <br />
                                
                                <label htmlFor="confirmPassword">Confirmer le mot de passe</label>
                                <br />
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    id="confirmPassword"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                />
                                
                                <div className='error' style={{ marginTop: '5px' }}>{error}</div>

                                <input type="submit" value="Enregistrer" />
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResetPassword;
