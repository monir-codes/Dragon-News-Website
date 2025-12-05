import React from 'react';
import logo from "../assets/logo.png"
import { format } from 'date-fns'

const Header = () => {
    return (
        <div className='flex justify-center flex-col p-6 w-11/12 mx-auto'>
           <img className='w-[350px] mx-auto' src={logo} alt="logo" />
           <p className='text-md my-2 mx-auto text-accent'>Journalism Without Fear or Favour</p>
           <p className='text-accent font-medium text-md mx-auto'><span className='text-black'>{format(new Date(), "EEEE")}</span>, {format(new Date(), "MMMM MM, RRRR")}</p>


        </div>
    );
};

export default Header;