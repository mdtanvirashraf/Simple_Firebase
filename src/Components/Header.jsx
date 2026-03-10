import React from 'react';
import { NavLink } from 'react-router';

const Header = () => {
    return (
        <nav>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/login">Loin</NavLink>
            
        </nav>
    );
};

export default Header;