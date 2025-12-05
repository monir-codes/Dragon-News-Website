import React from 'react';
import { NavLink } from 'react-router';
import icon from "../assets/user.png"

const Navbar = () => {
    return (
        <div className='flex justify-between items-center w-11/12 mx-auto'>
            <div></div>
            <div className='nav ml-28 space-x-4 text-center'>
                <NavLink className="text-accent" to="/">Home</NavLink>
                <NavLink className="text-accent" to="/about">About</NavLink>
                <NavLink className="text-accent" to="/career">Career</NavLink>
            </div>
            <div className='login-btn flex gap-2'>
            <img src={icon} alt="" />
            <button className='btn btn-primary'>Login</button>
            </div>
        </div>
    );
};

export default Navbar;