import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import icon from "../assets/user.png"
import { AuthContext } from '../AuthProvider/AuthProvider';

const Navbar = () => {
    const {user, logOut} = use(AuthContext)
    
    const handleLogOut = ()=>{
        logOut().then(()=>{
            alert("logged out")
        }).catch((error)=>{
            alert(error.message)
        })
    }

    return (
        <div className='flex justify-between items-center w-11/12 mx-auto'>
            <div>
            {user && user.email}
            </div>
            <div className='nav space-x-4 text-center '>
                <NavLink className="text-accent" to="/">Home</NavLink>
                <NavLink className="text-accent" to="/about">About</NavLink>
                <NavLink className="text-accent" to="/career">Career</NavLink>
            </div>
            <div className='login-btn flex gap-2 items-center'>
            <img className="rounded-full w-12 h-12 object-cover" src={`${user ? user.photoURL : icon}`} alt="" />
            {
                user ? (
                    <button onClick={handleLogOut} className='btn btn-primary'>LogOut</button>
                ) :  (<Link to="/auth/login" className='btn btn-primary'>Login</Link>)
            }

            </div>
        </div>
    );
};

export default Navbar;