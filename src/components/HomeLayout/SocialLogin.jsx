import React from 'react';
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";



const SocialLogin = () => {
    return (
        <div>
           <h2 className='font-bold mb-3'>login with </h2>

           <div className='space-y-4'>
            <button className='btn btn-outline btn-secondary w-full  font-semibold'>
             <FcGoogle size={22}/> Login with Google</button>
            <button className='btn btn-outline btn-primary w-full'>
             <FaGithub size={21}/> Login with Google</button>
            </div> 
        </div>
    );
};

export default SocialLogin;