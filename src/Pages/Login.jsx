import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../AuthProvider/AuthProvider';

const Login = () => { 
  const location = useLocation()
  const navigate = useNavigate()
  const [error , setError] = useState("")

  const {logIn} = use(AuthContext)
  const handleSignIn = (e)=>{

    e.preventDefault()
    const form = e.target
    const email = form.email.value;
    const password = form.password.value;
    logIn(email, password)
    .then((result)=>{console.log(result.user)
      navigate(`${location.state? location.state : "/"}`)
    }).catch((error)=>{
      // alert(error)
     setError(error.code)
    })
  }

    return (
        <div className='flex justify-center items-center min-h-screen'>
       <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <h2 className='font-semibold text-center mt-8'>Login your account</h2>
      <div className="card-body">
        <form onSubmit={handleSignIn} className="fieldset">
          {/* email */}
          <label className="label">Email</label>
          <input name='email' type="email" className="input" placeholder="Enter your email address" required/>

          {/* password */}
          <label className="label">Password</label>
          <input name='password' type="password" className="input" placeholder="Enter your password" required/>
          <div><a className="link link-hover">Forgot password?</a></div>
          {
            error && <p className='text-red-600'>{error}</p>
          }
          <button type='submit' className="btn btn-neutral mt-4">Login</button>
          <p className='mt-4 font-semibold text-center'>Dont’t Have An Account ? <Link to="/auth/registration" className='text-secondary'>Register</Link></p>
        </form>
      </div>
    </div>
        </div>
    );
};

export default Login;