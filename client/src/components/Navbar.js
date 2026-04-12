import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { UidContext } from './AppContext';
import axios from 'axios';

const Navbar = () => {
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

    return (
        <nav className="main-navbar">
            <div className="nav-container">
                <div className="logo">
                    <NavLink to="/">
                        <span className="green-text">BREECE</span> CRM
                    </NavLink>
                </div>
                
                {uid && (
                    <div className="nav-links">
                        <ul>
                            <li>
                                <NavLink to="/" className={(nav) => (nav.isActive ? "active-link" : "")} end>
                                    <i className="fas fa-users"></i> Contacts
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/stats" className={(nav) => (nav.isActive ? "active-link" : "")}>
                                    <i className="fas fa-chart-line"></i> Statistiques
                                </NavLink>
                            </li>
                        </ul>
                        <div className="logout-section">
                            <button onClick={handleLogout} className="logout-nav-link">
                                <i className="fas fa-sign-out-alt"></i> Déconnexion
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
